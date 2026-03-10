const SUPPORTED_IMAGE_EXTENSIONS = ['png', 'jpg', 'jpeg', 'webp'];
const PROJECT_IMAGE_BASES = ['render', 'preview', 'wireframe'];
const PROCESS_IMAGE_BASES = [
  { key: 'final', label: 'Final Render' },
  { key: 'clay', label: 'Clay Render' },
  { key: 'wireframe', label: 'Wireframe' },
];
const PROJECT_ORDER = ['war-atmosphere', 'mountain', 'jupiter', 'forest', 'garden', 'ocean', 'waves', 'saturn'];

const yearElement = document.getElementById('year');
if (yearElement) {
  yearElement.textContent = new Date().getFullYear().toString();
}

addGlobalLinks();
initProjectCardThumbnails();
initPageTransitions();

const projectPanel = document.querySelector('[data-project-folder]');
if (projectPanel) {
  initProjectPage(projectPanel);
}

async function initProjectPage(panel) {
  const slug = panel.dataset.projectFolder;
  if (!slug) {
    return;
  }

  await initProjectGallery(panel, slug);
  await initProcessSection(slug);
  ensureStructuredProjectInfo();
  renderProjectNavigation(slug);
}

async function initProjectGallery(panel, folder) {
  const gallery = panel.querySelector('.project-gallery');
  const status = document.getElementById('viewerStatus');

  if (!gallery) {
    return;
  }

  setStatus(status, '');
  const existingImages = await detectExistingImages(folder, PROJECT_IMAGE_BASES);

  if (existingImages.length === 0) {
    gallery.className = 'project-gallery project-gallery--missing';
    gallery.innerHTML =
      '<p class="gallery-empty">Add at least projects/' + folder + '/render.(png|jpg|jpeg|webp)</p>';
    setStatus(status, 'No images found for this project.', true);
    return;
  }

  renderGallery(gallery, existingImages, 'gallery-' + folder);
  setupLightbox();
  setStatus(status, '');
}

async function initProcessSection(folder) {
  const projectMain = document.querySelector('.project-main');
  if (!projectMain) {
    return;
  }

  const processImages = await detectExistingImages(
    folder,
    PROCESS_IMAGE_BASES.map((entry) => entry.key)
  );

  if (processImages.length === 0) {
    return;
  }

  let section = document.querySelector('.process-panel');
  if (!section) {
    section = document.createElement('section');
    section.className = 'process-panel';
    section.innerHTML =
      '<h2>Process</h2><div class="process-grid" id="processGallery" aria-label="Process images"></div>';
    projectMain.appendChild(section);
  }

  const processGrid = section.querySelector('.process-grid');
  if (!processGrid) {
    return;
  }

  processGrid.innerHTML = processImages
    .map(
      (image, index) =>
        '<button class="process-item" type="button" data-lightbox-src="' +
        image.src +
        '" data-lightbox-alt="' +
        image.alt +
        '" data-lightbox-group="process-' +
        folder +
        '" data-lightbox-index="' +
        index +
        '"><img src="' +
        image.src +
        '" alt="' +
        image.alt +
        '" loading="lazy" /><span>' +
        image.alt +
        '</span></button>'
    )
    .join('');

  setupLightbox();
}

async function detectExistingImages(folder, baseNames) {
  const images = [];

  for (const baseName of baseNames) {
    const src = await findFirstExistingImage(folder, baseName);
    if (src) {
      images.push({ src, alt: buildAltText(baseName) });
    }
  }

  return images;
}

async function findFirstExistingImage(folder, baseName) {
  for (const ext of SUPPORTED_IMAGE_EXTENSIONS) {
    const path = folder + '/' + baseName + '.' + ext;
    if (await checkImageExists(path)) {
      return path;
    }
  }

  return null;
}

function checkImageExists(src) {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => resolve(true);
    image.onerror = () => resolve(false);
    image.src = src;
  });
}

function buildAltText(baseName) {
  const processMap = {
    final: 'Final Render',
    clay: 'Clay Render',
    wireframe: 'Wireframe',
    render: 'Main Render',
    preview: 'Preview',
  };

  return processMap[baseName] || toTitle(baseName || 'image');
}

function renderGallery(container, images, groupName) {
  if (images.length === 1) {
    container.className = 'project-gallery project-gallery--single';
    container.innerHTML =
      '<button class="gallery-item" type="button" data-lightbox-src="' +
      images[0].src +
      '" data-lightbox-alt="' +
      images[0].alt +
      '" data-lightbox-group="' +
      groupName +
      '" data-lightbox-index="0"><img src="' +
      images[0].src +
      '" alt="' +
      images[0].alt +
      '" loading="lazy" /></button>';
    return;
  }

  container.className = 'project-gallery project-gallery--carousel';
  container.innerHTML =
    '<div class="gallery-carousel">' +
    '<button class="gallery-arrow gallery-arrow--prev" type="button" aria-label="Previous image">‹</button>' +
    '<button class="gallery-item gallery-item--carousel" type="button" data-lightbox-src="" data-lightbox-alt="" data-lightbox-group="' +
    groupName +
    '" data-lightbox-index="0" data-lightbox-items=""><img src="" alt="" loading="lazy" /></button>' +
    '<button class="gallery-arrow gallery-arrow--next" type="button" aria-label="Next image">›</button>' +
    '</div>' +
    '<div class="gallery-pagination">' +
    '<span class="gallery-counter"></span>' +
    '<div class="gallery-dots"></div>' +
    '</div>';

  setupCarousel(container, images);
}

function setupCarousel(container, images) {
  const imageButton = container.querySelector('.gallery-item--carousel');
  const imageTag = imageButton?.querySelector('img');
  const prevButton = container.querySelector('.gallery-arrow--prev');
  const nextButton = container.querySelector('.gallery-arrow--next');
  const counter = container.querySelector('.gallery-counter');
  const dots = container.querySelector('.gallery-dots');

  if (!imageButton || !imageTag || !prevButton || !nextButton || !counter || !dots) {
    return;
  }

  let index = 0;

  dots.innerHTML = images
    .map(
      (_, dotIndex) =>
        '<button class="gallery-dot" type="button" data-dot-index="' +
        dotIndex +
        '" aria-label="Go to image ' +
        (dotIndex + 1) +
        '"></button>'
    )
    .join('');

  const dotButtons = Array.from(dots.querySelectorAll('.gallery-dot'));

  const renderCurrent = () => {
    const current = images[index];
    updateCarouselImage(imageTag, current, index !== 0);
    imageButton.dataset.lightboxSrc = current.src;
    imageButton.dataset.lightboxAlt = current.alt;
    imageButton.dataset.lightboxIndex = String(index);
    imageButton.dataset.lightboxItems = JSON.stringify(images);
    counter.textContent = index + 1 + '/' + images.length;

    dotButtons.forEach((dotButton, dotIndex) => {
      dotButton.classList.toggle('is-active', dotIndex === index);
    });
  };

  prevButton.addEventListener('click', () => {
    index = index === 0 ? images.length - 1 : index - 1;
    renderCurrent();
  });

  nextButton.addEventListener('click', () => {
    index = index === images.length - 1 ? 0 : index + 1;
    renderCurrent();
  });

  dotButtons.forEach((dotButton) => {
    dotButton.addEventListener('click', () => {
      const dotIndex = Number(dotButton.dataset.dotIndex);
      if (!Number.isNaN(dotIndex)) {
        index = dotIndex;
        renderCurrent();
      }
    });
  });

  renderCurrent();
}

function updateCarouselImage(imageTag, current, animate) {
  if (!animate) {
    imageTag.src = current.src;
    imageTag.alt = current.alt;
    return;
  }

  imageTag.classList.add('is-fade-out');
  window.setTimeout(() => {
    imageTag.src = current.src;
    imageTag.alt = current.alt;
    window.requestAnimationFrame(() => {
      imageTag.classList.remove('is-fade-out');
    });
  }, 120);
}

let lightboxItems = [];
let lightboxIndex = 0;

function ensureStructuredProjectInfo() {
  const metaList = document.querySelector('.project-info .meta-list');
  if (!metaList) {
    return;
  }

  const requiredRows = [
    ['Software', 'Blender'],
    ['Engine', 'Cycles'],
    ['Type', 'Environment / Study / Model'],
  ];

  const existingLabels = Array.from(metaList.querySelectorAll('strong')).map((node) =>
    node.textContent?.replace(':', '').trim().toLowerCase()
  );

  requiredRows.forEach(([label, value]) => {
    if (existingLabels.includes(label.toLowerCase())) {
      return;
    }

    const item = document.createElement('li');
    item.innerHTML = '<strong>' + label + ':</strong> ' + value;
    metaList.appendChild(item);
  });
}

function renderProjectNavigation(slug) {
  const projectMain = document.querySelector('.project-main');
  if (!projectMain) {
    return;
  }

  const currentIndex = PROJECT_ORDER.indexOf(slug);
  if (currentIndex === -1) {
    return;
  }

  const prevSlug = PROJECT_ORDER[(currentIndex - 1 + PROJECT_ORDER.length) % PROJECT_ORDER.length];
  const nextSlug = PROJECT_ORDER[(currentIndex + 1) % PROJECT_ORDER.length];

  let nav = projectMain.querySelector('.project-bottom-nav');
  if (!nav) {
    nav = document.createElement('nav');
    nav.className = 'project-bottom-nav';
    projectMain.appendChild(nav);
  }

  nav.innerHTML =
    '<a class="project-nav-link" href="' +
    prevSlug +
    '.html">← Previous Project <span>' +
    toTitle(prevSlug) +
    '</span></a>' +
    '<a class="project-nav-link" href="' +
    nextSlug +
    '.html">Next Project → <span>' +
    toTitle(nextSlug) +
    '</span></a>';
}

function setupLightbox() {
  let modal = document.getElementById('lightboxModal');
  const isNewModal = !modal;
  if (!modal) {
    modal = createLightboxModal();
    document.body.appendChild(modal);
  }

  const modalImage = modal.querySelector('.lightbox-image');
  const closeButton = modal.querySelector('.lightbox-close');
  const prevButton = modal.querySelector('.lightbox-prev');
  const nextButton = modal.querySelector('.lightbox-next');

  bindLightboxItems(modal, modalImage, prevButton, nextButton);

  if (isNewModal) {
    closeButton.addEventListener('click', closeLightbox);
    modal.addEventListener('click', (event) => {
      if (event.target === modal) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && modal.classList.contains('is-open')) {
        closeLightbox();
      } else if (event.key === 'ArrowLeft' && modal.classList.contains('is-open')) {
        navigateLightbox(-1, modalImage, prevButton, nextButton);
      } else if (event.key === 'ArrowRight' && modal.classList.contains('is-open')) {
        navigateLightbox(1, modalImage, prevButton, nextButton);
      }
    });

    prevButton?.addEventListener('click', () => navigateLightbox(-1, modalImage, prevButton, nextButton));
    nextButton?.addEventListener('click', () => navigateLightbox(1, modalImage, prevButton, nextButton));
  }

  function closeLightbox() {
    modal.classList.remove('is-open');
    document.body.classList.remove('modal-open');
  }
}

function bindLightboxItems(modal, modalImage, prevButton, nextButton) {
  document.querySelectorAll('[data-lightbox-src]').forEach((item) => {
    if (item.dataset.lightboxBound === 'true') {
      return;
    }

    item.addEventListener('click', () => {
      const itemCollection = item.dataset.lightboxItems;
      if (itemCollection) {
        try {
          lightboxItems = JSON.parse(itemCollection);
        } catch {
          lightboxItems = [{ src: item.dataset.lightboxSrc || '', alt: item.dataset.lightboxAlt || 'Project image' }];
        }
      } else {
        const group = item.dataset.lightboxGroup || '';
        lightboxItems = collectLightboxGroupItems(group);
      }

      lightboxIndex = Number(item.dataset.lightboxIndex || '0');
      if (!Array.isArray(lightboxItems) || lightboxItems.length === 0) {
        lightboxItems = [{ src: item.dataset.lightboxSrc || '', alt: item.dataset.lightboxAlt || 'Project image' }];
        lightboxIndex = 0;
      }

      renderLightboxSlide(modalImage, prevButton, nextButton);
      modal.classList.add('is-open');
      document.body.classList.add('modal-open');
    });

    item.dataset.lightboxBound = 'true';
  });
}

function collectLightboxGroupItems(group) {
  const items = Array.from(document.querySelectorAll('[data-lightbox-group="' + group + '"]'));
  return items
    .sort((a, b) => Number(a.dataset.lightboxIndex || 0) - Number(b.dataset.lightboxIndex || 0))
    .map((item) => ({ src: item.dataset.lightboxSrc || '', alt: item.dataset.lightboxAlt || 'Project image' }))
    .filter((item) => item.src);
}

function navigateLightbox(step, modalImage, prevButton, nextButton) {
  if (!lightboxItems.length) {
    return;
  }

  lightboxIndex = (lightboxIndex + step + lightboxItems.length) % lightboxItems.length;
  renderLightboxSlide(modalImage, prevButton, nextButton);
}

function renderLightboxSlide(modalImage, prevButton, nextButton) {
  const current = lightboxItems[lightboxIndex] || lightboxItems[0];
  if (!current) {
    return;
  }

  modalImage.src = current.src;
  modalImage.alt = current.alt || 'Project image';

  const showArrows = lightboxItems.length > 1;
  if (prevButton && nextButton) {
    prevButton.style.display = showArrows ? 'inline-flex' : 'none';
    nextButton.style.display = showArrows ? 'inline-flex' : 'none';
  }
}

function createLightboxModal() {
  const modal = document.createElement('div');
  modal.id = 'lightboxModal';
  modal.className = 'lightbox-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.innerHTML =
    '<div class="lightbox-content"><button class="lightbox-close" type="button" aria-label="Close image">×</button><button class="lightbox-nav lightbox-prev" type="button" aria-label="Previous image">‹</button><img class="lightbox-image" src="" alt="Project image" /><button class="lightbox-nav lightbox-next" type="button" aria-label="Next image">›</button></div>';
  return modal;
}

function setStatus(statusElement, message, isError = false) {
  if (!statusElement) {
    return;
  }

  statusElement.textContent = message;
  statusElement.style.color = isError ? '#ff9a9a' : '';
}

async function initProjectCardThumbnails() {
  const thumbnailImages = Array.from(document.querySelectorAll('[data-project-thumbnail]'));
  if (thumbnailImages.length === 0) {
    return;
  }

  for (const image of thumbnailImages) {
    const projectSlug = image.dataset.projectThumbnail;
    if (!projectSlug) {
      continue;
    }

    const src = await findFirstExistingImage('projects/' + projectSlug, 'render');
    if (src) {
      image.src = src;
      image.style.display = '';
      image.parentElement?.classList.remove('card-image--placeholder');
    } else {
      image.style.display = 'none';
      image.parentElement?.classList.add('card-image--placeholder');
    }
  }
}

function addGlobalLinks() {
  const isProjectPage = window.location.pathname.includes('/projects/');
  const imageBasePath = isProjectPage ? '../images/' : 'images/';
  const cultsLogoPath = imageBasePath + 'cults.png';
  const linkedinLogoPath = imageBasePath + 'linkedin.png';
  const githubLogoPath = imageBasePath + 'github.png';

  const mainLinks = [{ href: 'https://gguevara.dev', label: 'gguevara.dev' }];
  const socialLinks = [
    {
      href: 'https://www.linkedin.com/in/gabriel-guevara-g/',
      label: 'LinkedIn',
      image: linkedinLogoPath,
    },
    {
      href: 'https://github.com/watefa1',
      label: 'GitHub',
      image: githubLogoPath,
    },
    {
      href: 'https://cults3d.com/es/usuarios/watefa/modelos-3d',
      label: 'Cults3D',
      image: cultsLogoPath,
    },
  ];

  const nav = document.querySelector('.nav nav');
  if (nav && !nav.querySelector('[data-global-link="true"]')) {
    mainLinks.forEach((link) => {
      const anchor = document.createElement('a');
      anchor.href = link.href;
      anchor.textContent = link.label;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      anchor.className = 'nav-external-link';
      anchor.dataset.globalLink = 'true';
      nav.appendChild(anchor);
    });
  }

  const footerContainer = document.querySelector('.site-footer .container');
  if (footerContainer && !footerContainer.querySelector('[data-footer-links="true"]')) {
    const section = document.createElement('div');
    section.className = 'social-section';
    section.dataset.footerLinks = 'true';

    const title = document.createElement('p');
    title.className = 'social-title';
    title.textContent = 'You can also find me on:';

    const wrapper = document.createElement('div');
    wrapper.className = 'social-links';

    socialLinks.forEach((link) => {
      const anchor = document.createElement('a');
      anchor.href = link.href;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      anchor.className = 'social-link';
      anchor.setAttribute('aria-label', link.label);

      const image = document.createElement('img');
      image.src = link.image;
      image.alt = link.label;
      image.loading = 'lazy';
      anchor.appendChild(image);

      wrapper.appendChild(anchor);
    });

    section.appendChild(title);
    section.appendChild(wrapper);
    footerContainer.appendChild(section);
  }
}

function initPageTransitions() {
  document.body.classList.add('page-transition');
  window.requestAnimationFrame(() => {
    document.body.classList.add('is-visible');
  });

  document.querySelectorAll('a[href$=".html"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      if (anchor.target === '_blank') {
        return;
      }

      const href = anchor.getAttribute('href');
      if (!href || href.startsWith('http')) {
        return;
      }

      event.preventDefault();
      document.body.classList.remove('is-visible');
      window.setTimeout(() => {
        window.location.href = href;
      }, 170);
    });
  });
}

function toTitle(value) {
  return value
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}
