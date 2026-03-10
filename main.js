const SUPPORTED_IMAGE_EXTENSIONS = ['png', 'jpg', 'jpeg', 'webp'];
const PROJECT_IMAGE_BASES = ['render', 'preview', 'wireframe'];

const yearElement = document.getElementById('year');
if (yearElement) {
  yearElement.textContent = new Date().getFullYear().toString();
}

addGlobalLinks();

initProjectCardThumbnails();

const projectPanel = document.querySelector('[data-project-folder]');
if (projectPanel) {
  initProjectGallery(projectPanel);
}

async function initProjectGallery(panel) {
  const folder = panel.dataset.projectFolder;
  const gallery = document.getElementById('projectGallery');
  const status = document.getElementById('viewerStatus');

  if (!folder || !gallery) {
    return;
  }

  setStatus(status, '');

  const existingImages = await detectExistingImages(folder);

  if (existingImages.length === 0) {
    gallery.className = 'project-gallery project-gallery--missing';
    gallery.innerHTML =
      '<p class="gallery-empty">Add at least projects/' + folder + '/render.(png|jpg|jpeg|webp)</p>';
    setStatus(status, 'No images found for this project.', true);
    return;
  }

  renderGallery(gallery, existingImages);
  setupLightbox();
  setStatus(status, '');
}

async function detectExistingImages(folder) {
  const images = [];

  for (const baseName of PROJECT_IMAGE_BASES) {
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
  const normalized = baseName || 'image';
  return normalized.charAt(0).toUpperCase() + normalized.slice(1);
}

function renderGallery(container, images) {
  if (images.length === 1) {
    container.className = 'project-gallery project-gallery--single';
    container.innerHTML =
      '<button class="gallery-item" type="button" data-lightbox-src="' +
      images[0].src +
      '" data-lightbox-alt="' +
      images[0].alt +
      '"><img src="' +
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
    '<button class="gallery-item gallery-item--carousel" type="button"><img src="" alt="" loading="lazy" /></button>' +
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
    .map((_, dotIndex) => '<button class="gallery-dot" type="button" data-dot-index="' + dotIndex + '" aria-label="Go to image ' + (dotIndex + 1) + '"></button>')
    .join('');

  const dotButtons = Array.from(dots.querySelectorAll('.gallery-dot'));

  const renderCurrent = () => {
    const current = images[index];
    imageTag.src = current.src;
    imageTag.alt = current.alt;
    imageButton.dataset.lightboxSrc = current.src;
    imageButton.dataset.lightboxAlt = current.alt;
    counter.textContent = (index + 1) + ' / ' + images.length;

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
      if (Number.isNaN(dotIndex)) {
        return;
      }

      index = dotIndex;
      renderCurrent();
    });
  });

  renderCurrent();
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

  bindLightboxItems(modal, modalImage);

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
      }
    });
  }

  function closeLightbox() {
    modal.classList.remove('is-open');
    document.body.classList.remove('modal-open');
  }
}

function bindLightboxItems(modal, modalImage) {
  document.querySelectorAll('[data-lightbox-src]').forEach((item) => {
    if (item.dataset.lightboxBound === 'true') {
      return;
    }

    item.addEventListener('click', () => {
      modalImage.src = item.dataset.lightboxSrc || '';
      modalImage.alt = item.dataset.lightboxAlt || 'Project image';
      modal.classList.add('is-open');
      document.body.classList.add('modal-open');
    });

    item.dataset.lightboxBound = 'true';
  });
}

function createLightboxModal() {
  const modal = document.createElement('div');
  modal.id = 'lightboxModal';
  modal.className = 'lightbox-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.innerHTML =
    '<div class="lightbox-content"><button class="lightbox-close" type="button" aria-label="Close image">×</button><img class="lightbox-image" src="" alt="Project image" /></div>';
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

      if (link.image) {
        const image = document.createElement('img');
        image.src = link.image;
        image.alt = link.label;
        image.loading = 'lazy';
        anchor.appendChild(image);
      } else {
        anchor.innerHTML = link.icon;
      }

      wrapper.appendChild(anchor);
    });

    section.appendChild(title);
    section.appendChild(wrapper);
    footerContainer.appendChild(section);
  }
}
