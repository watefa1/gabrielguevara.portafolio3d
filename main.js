/* ============================================================
   Mockup v2 — Gabriel Guevara · 3D Portfolio
   Data + behavior: grid, filters, project page, lightbox,
   lazy video embeds, scroll reveals, hero parallax.
   ============================================================ */

/* ---------- Project data (all image paths verified on disk) ---------- */

const ROOT = document.body.dataset.root || "";

const IMG = (slug, file) => `${ROOT}projects/${slug}/${file}`;

const PROJECTS = [
  {
    slug: 'war-atmosphere',
    title: 'War Atmosphere',
    category: 'Environments',
    type: 'Environment · Mood Scene',
    card: 'Cinematic environment project created in Blender.',
    description:
      'A cinematic environment piece focused on heavy atmosphere, lighting contrast, and dramatic composition. Smoke, dust and low sunset light build a tense, quiet mood across the scene.',
    images: [
      { src: IMG('war-atmosphere', 'render.png'), alt: 'War Atmosphere — main render' },
      { src: IMG('war-atmosphere', 'preview.png'), alt: 'War Atmosphere — alternate angle' },
      { src: IMG('war-atmosphere', 'wireframe.png'), alt: 'War Atmosphere — wireframe' },
    ],
    video: null,
  },
  {
    slug: 'jupiter',
    title: 'Jupiter',
    category: 'Space',
    type: 'Space Study',
    card: 'Space study with cinematic mood and lighting.',
    description:
      'Jupiter concept project focused on planetary mood, color and lighting in a cinematic style. A desert canyon under a deep blue sky sets the scale for the planet on the horizon.',
    images: [
      { src: IMG('jupiter', 'render.png'), alt: 'Jupiter — main render' },
      { src: IMG('jupiter', 'preview.png'), alt: 'Jupiter — preview render' },
      { src: IMG('jupiter', 'jupiter1.png'), alt: 'Jupiter — alternate angle 1' },
      { src: IMG('jupiter', 'jupiter2.png'), alt: 'Jupiter — alternate angle 2' },
      { src: IMG('jupiter', 'jupiter3.png'), alt: 'Jupiter — alternate angle 3' },
      { src: IMG('jupiter', 'wireframe.png'), alt: 'Jupiter — wireframe' },
    ],
    video: null,
  },
  {
    slug: 'forest',
    title: 'Forest',
    category: 'Environments',
    type: 'Environment Study',
    card: 'Natural environment project with multiple views.',
    description:
      'Forest project featuring multiple render views and natural atmosphere exploration, from wide establishing shots to close detail passes.',
    images: [
      { src: IMG('forest', 'render.png'), alt: 'Forest — main render' },
      { src: IMG('forest', 'preview.png'), alt: 'Forest — preview render' },
      { src: IMG('forest', 'forest1.png'), alt: 'Forest — alternate angle 1' },
      { src: IMG('forest', 'forest2.png'), alt: 'Forest — alternate angle 2' },
      { src: IMG('forest', 'forest3.png'), alt: 'Forest — alternate angle 3' },
      { src: IMG('forest', 'wireframe.png'), alt: 'Forest — wireframe' },
    ],
    video: null,
  },
  {
    slug: 'mountain',
    title: 'Mountain',
    category: 'Environments',
    type: 'Environment Study',
    card: 'Environment concept with multiple still renders.',
    description:
      'Mountain environment project with multiple still renders and atmospheric composition studies.',
    images: [
      { src: IMG('mountain', 'render.png'), alt: 'Mountain — main render' },
      { src: IMG('mountain', 'preview.png'), alt: 'Mountain — preview render' },
      { src: IMG('mountain', 'mountain1.png'), alt: 'Mountain — alternate angle 1' },
      { src: IMG('mountain', 'mountain2.png'), alt: 'Mountain — alternate angle 2' },
      { src: IMG('mountain', 'mountain3.png'), alt: 'Mountain — alternate angle 3' },
      { src: IMG('mountain', 'wireframe.png'), alt: 'Mountain — wireframe' },
    ],
    video: null,
  },
  {
    slug: 'garden',
    title: 'Garden',
    category: 'Environments',
    type: 'Environment · Peaceful Mood',
    card: 'Blender environment with still renders and a looping atmosphere video.',
    description:
      'A calm garden environment built in Blender, presented with still renders and a dedicated looping video clip for atmosphere.',
    images: [
      { src: IMG('garden', 'render.png'), alt: 'Garden — main render' },
      { src: IMG('garden', 'preview.png'), alt: 'Garden — preview render' },
      { src: IMG('garden', 'jardin.png'), alt: 'Garden — alternate angle 1' },
      { src: IMG('garden', 'jardin2.png'), alt: 'Garden — alternate angle 2' },
    ],
    video: { id: 'vriQzU8h2qI', title: 'Garden atmosphere loop' },
  },
  {
    slug: 'ocean',
    title: 'Ocean',
    category: 'Water',
    type: 'Environment · Ocean Mood',
    card: 'Blender ocean environment with looping showcase.',
    description:
      'Ocean environment project focused on cinematic mood, water motion, and atmospheric lighting — a beacon holding its light against a dark, moving sea.',
    images: [
      { src: IMG('ocean', 'render.png'), alt: 'Ocean — main render' },
      { src: IMG('ocean', 'ocean.png'), alt: 'Ocean — alternate angle' },
    ],
    video: { id: '81RYwKita8A', title: 'Ocean atmosphere loop' },
  },
  {
    slug: 'waves',
    title: 'Waves',
    category: 'Water',
    type: 'Water · Simulation Study',
    card: 'Water simulation study with video loop and still render.',
    description:
      'Waves project exploring water movement and shoreline rhythm, with a looping process video plus a still image gallery for presentation.',
    images: [
      { src: IMG('waves', 'render.png'), alt: 'Waves — main render' },
      { src: IMG('waves', 'preview.png'), alt: 'Waves — preview render' },
      { src: IMG('waves', 'waves.png'), alt: 'Waves — alternate angle' },
    ],
    video: { id: 'du2dfGTZsrA', title: 'Waves simulation loop' },
  },
  {
    slug: 'saturn',
    title: 'Saturn',
    category: 'Space',
    type: 'Space · Environment Study',
    card: 'Space environment concept created in Blender.',
    description:
      'Saturn project focused on atmospheric space composition and cinematic lighting, presented with multiple still renders.',
    images: [
      { src: IMG('saturn', 'render.png'), alt: 'Saturn — main render' },
      { src: IMG('saturn', 'preview.png'), alt: 'Saturn — preview render' },
      { src: IMG('saturn', 'saturn1.png'), alt: 'Saturn — alternate angle 1' },
      { src: IMG('saturn', 'saturno2.png'), alt: 'Saturn — alternate angle 2' },
      { src: IMG('saturn', 'saturn3.png'), alt: 'Saturn — alternate angle 3' },
      { src: IMG('saturn', 'wireframe.png'), alt: 'Saturn — wireframe' },
    ],
    video: null,
  },
];

const MODELS = [
  { src: ROOT + 'images/fox_render.png', alt: 'Fox model render' },
  { src: ROOT + 'images/robot_render.png', alt: 'Robot model render' },
  { src: ROOT + 'images/penguin_render.png', alt: 'Penguin model render' },
];

const SOCIALS = [
  { href: 'https://www.linkedin.com/in/gabriel-guevara-g/', label: 'LinkedIn', img: ROOT + 'images/linkedin.png' },
  { href: 'https://github.com/watefa1', label: 'GitHub', img: ROOT + 'images/github.png' },
  { href: 'https://cults3d.com/es/usuarios/watefa/modelos-3d', label: 'Cults3D', img: ROOT + 'images/cults.png' },
  { href: 'https://gguevara.dev', label: 'gguevara.dev', img: null },
];

const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Year ---------- */

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear().toString();

/* ---------- Index: build project grid ---------- */

const grid = document.getElementById('projectGrid');
if (grid) {
  grid.innerHTML = PROJECTS.map((p, i) => projectCard(p, i)).join('');
  initFilters();
}

function projectCard(p, i) {
  const featured = i < 2 ? ' card--featured' : '';
  return `
    <a class="card reveal${featured}" href="${ROOT}projects/${p.slug}.html" data-category="${p.category}" style="--d:${(i % 4) * 70}ms">
      <figure class="card-media">
        <img src="${p.images[0].src}" alt="${p.images[0].alt}" loading="lazy" />
        <span class="card-index">${String(i + 1).padStart(2, '0')}</span>
        <span class="card-category">${p.category}</span>
        ${p.video ? '<span class="card-badge">▶ Loop</span>' : ''}
      </figure>
      <div class="card-body">
        <div>
          <h3 class="card-title">${p.title}</h3>
          <p class="card-desc">${p.card}</p>
        </div>
        <span class="card-arrow" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M9 7h8v8"/></svg>
        </span>
      </div>
    </a>`;
}

/* ---------- Filters ---------- */

function initFilters() {
  const bar = document.querySelector('.filters');
  if (!bar) return;

  bar.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-filter]');
    if (!btn) return;

    bar.querySelectorAll('button').forEach((b) => b.classList.toggle('is-active', b === btn));
    const filter = btn.dataset.filter;

    grid.querySelectorAll('.card').forEach((card) => {
      const show = filter === 'All' || card.dataset.category === filter;
      card.classList.toggle('is-hidden', !show);
      if (show) {
        card.classList.remove('revealed'); // replay the entrance
        requestAnimationFrame(() => card.classList.add('revealed'));
      }
    });
  });
}

/* ---------- Models strip ---------- */

const modelsSection = document.getElementById('models');
const modelsRow = document.getElementById('modelsRow');
if (modelsSection && modelsRow) {
  const tiles = MODELS.map(
    (m) => `
      <figure class="model-tile reveal">
        <img src="${m.src}" alt="${m.alt}" loading="lazy" />
      </figure>`
  ).join('');

  // The source images may be empty placeholders; only show the strip if at
  // least one model render actually loads.
  const loaded = await Promise.all(
    MODELS.map(
      (m) =>
        new Promise((resolve) => {
          const probe = new Image();
          probe.onload = () => resolve(probe.naturalWidth > 0);
          probe.onerror = () => resolve(false);
          probe.src = m.src;
        })
    )
  );

  if (loaded.some(Boolean)) {
    modelsRow.innerHTML = tiles;
  } else {
    modelsSection.remove();
    document.querySelector('.nav-links a[href="#models"]')?.remove();
  }
}

/* ---------- Socials ---------- */

const socialsSlot = document.getElementById('socialLinks');
if (socialsSlot) {
  socialsSlot.innerHTML = SOCIALS.map((s) => {
    const icon = s.img
      ? `<img src="${s.img}" alt="" loading="lazy" />`
      : `<span class="social-dot" aria-hidden="true"></span>`;
    return `<a class="social-link" href="${s.href}" target="_blank" rel="noopener noreferrer">${icon}<span>${s.label}</span></a>`;
  }).join('');
}

/* ---------- Project page (project.html?p=<slug>) ---------- */

const detailRoot = document.getElementById('projectDetail');
if (detailRoot) initProjectPage();

function initProjectPage() {
  const slug =
    document.querySelector('[data-project-slug]')?.dataset.projectSlug ||
    new URLSearchParams(window.location.search).get('p');
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const project = index >= 0 ? PROJECTS[index] : PROJECTS[0];

  document.title = `${project.title} | Gabriel Guevara`;
  renderProject(project);
  renderNeighbors(index < 0 ? 0 : index);
  initVideoFrame();
}

function renderProject(p) {
  const videoBlock = p.video
    ? `
    <section class="detail-section reveal">
      <header class="section-head"><span class="section-kicker">Motion</span><h2>Atmosphere loop</h2></header>
      <div class="video-frame" data-yt="${p.video.id}">
        <img src="https://i.ytimg.com/vi/${p.video.id}/hqdefault.jpg" alt="${p.video.title} thumbnail" loading="lazy" />
        <button class="video-play" type="button" aria-label="Play ${p.video.title}">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
        </button>
      </div>
    </section>`
    : '';

  const gallery = p.images
    .map(
      (img, i) => `
      <button class="shot reveal" type="button" data-index="${i}" style="--d:${(i % 3) * 60}ms">
        <img src="${img.src}" alt="${img.alt}" loading="lazy" />
      </button>`
    )
    .join('');

  detailRoot.innerHTML = `
    <a class="back-link reveal" href="index.html">
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5m7-7l-7 7 7 7"/></svg>
      All projects
    </a>

    <header class="detail-hero">
      <div class="detail-copy reveal">
        <p class="detail-kicker">${p.category} · Blender</p>
        <h1 class="detail-title">${p.title}</h1>
        <p class="detail-desc">${p.description}</p>
        <ul class="detail-meta">
          <li><span>Software</span><strong>Blender</strong></li>
          <li><span>Type</span><strong>${p.type}</strong></li>
          <li><span>Gallery</span><strong>${p.images.length} images${p.video ? ' + loop' : ''}</strong></li>
        </ul>
      </div>
      <figure class="detail-cover reveal" style="--d:120ms">
        <img src="${p.images[0].src}" alt="${p.images[0].alt}" />
      </figure>
    </header>

    ${videoBlock}

    <section class="detail-section">
      <header class="section-head reveal"><span class="section-kicker">Gallery</span><h2>Still frames</h2><span class="section-hint">Click any frame to enlarge</span></header>
      <div class="shot-grid" id="shotGrid">${gallery}</div>
    </section>`;

  detailRoot.querySelector('#shotGrid').addEventListener('click', (e) => {
    const shot = e.target.closest('.shot');
    if (shot) openLightbox(p.images, Number(shot.dataset.index));
  });
}

function renderNeighbors(index) {
  const slot = document.getElementById('projectNav');
  if (!slot) return;

  const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  slot.innerHTML = [prev, next]
    .map(
      (p, i) => `
      <a class="neighbor reveal" href="${ROOT}projects/${p.slug}.html" data-dir="${i === 0 ? 'prev' : 'next'}">
        <span class="neighbor-dir">${i === 0 ? '← Previous' : 'Next →'}</span>
        <span class="neighbor-title">${p.title}</span>
        <span class="neighbor-cat">${p.category}</span>
      </a>`
    )
    .join('');
}

/* ---------- Lazy YouTube: swap thumbnail for iframe on click ---------- */

function initVideoFrame() {
  document.querySelectorAll('.video-frame').forEach((frame) => {
    const button = frame.querySelector('.video-play');
    if (!button) return;
    button.addEventListener('click', () => {
      const id = frame.dataset.yt;
      frame.innerHTML =
        `<iframe src="https://www.youtube.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&rel=0" ` +
        `title="Project atmosphere loop" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" ` +
        `referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
      frame.classList.add('is-playing');
    });
  });
}

/* ---------- Lightbox ---------- */

const lightbox = buildLightbox();

function buildLightbox() {
  const el = document.createElement('div');
  el.className = 'lightbox';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.setAttribute('aria-label', 'Image viewer');
  el.innerHTML = `
    <button class="lb-btn lb-close" type="button" aria-label="Close">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
    </button>
    <button class="lb-btn lb-prev" type="button" aria-label="Previous image">
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
    </button>
    <figure class="lb-figure"><img src="" alt="" /></figure>
    <button class="lb-btn lb-next" type="button" aria-label="Next image">
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>
    </button>
    <div class="lb-counter"></div>`;
  document.body.appendChild(el);

  const state = { items: [], index: 0 };
  const img = el.querySelector('img');
  const counter = el.querySelector('.lb-counter');

  function render() {
    const item = state.items[state.index];
    img.src = item.src;
    img.alt = item.alt;
    counter.textContent = `${state.index + 1} / ${state.items.length}`;
    el.querySelector('.lb-prev').style.visibility = state.items.length > 1 ? 'visible' : 'hidden';
    el.querySelector('.lb-next').style.visibility = state.items.length > 1 ? 'visible' : 'hidden';
  }

  function open(items, index) {
    state.items = items;
    state.index = index;
    render();
    el.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    el.querySelector('.lb-close').focus();
  }

  function close() {
    el.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function step(dir) {
    state.index = (state.index + dir + state.items.length) % state.items.length;
    render();
  }

  el.addEventListener('click', (e) => {
    if (e.target === el || e.target.closest('.lb-figure')) close();
    else if (e.target.closest('.lb-close')) close();
    else if (e.target.closest('.lb-prev')) step(-1);
    else if (e.target.closest('.lb-next')) step(1);
  });

  document.addEventListener('keydown', (e) => {
    if (!el.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') step(-1);
    else if (e.key === 'ArrowRight') step(1);
  });

  return { open };
}

function openLightbox(items, index) {
  lightbox.open(items, index);
}

/* ---------- Scroll reveals ---------- */

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

/* ---------- Hero parallax (mouse) ---------- */

const heroStage = document.querySelector('.hero-stage');
if (heroStage && !REDUCED_MOTION) {
  const layers = heroStage.querySelectorAll('[data-depth]');
  let raf = null;

  window.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;
    if (raf) return;
    raf = requestAnimationFrame(() => {
      layers.forEach((layer) => {
        const depth = Number(layer.dataset.depth) || 0;
        layer.style.transform = `translate3d(${x * depth}px, ${y * depth}px, 0)`;
      });
      raf = null;
    });
  });
}

/* ---------- Header shadow on scroll ---------- */

const header = document.querySelector('.site-header');
if (header) {
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}
