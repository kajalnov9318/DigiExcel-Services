import { CLIENT_MARKS } from './data.js';

const CLIENT_SVG_MARKS = {
  'TP-Link': {
    color: '#00a0e9',
    svg: '<svg viewBox="0 0 28 28" class="marquee-svg-mark" aria-hidden="true"><path d="M5 12c0-4.4 3.6-8 8-8h7v6h-7a2 2 0 0 0-2 2v11H5V12z" fill="#00a0e9"/><path d="M13 13h7v6a6 6 0 0 1-6 6h-1v-6h1a1 1 0 0 0 1-1v-5z" fill="#0f0366"/></svg>',
  },
  Kioxia: {
    color: '#0f0366',
    svg: '<svg viewBox="0 0 28 28" class="marquee-svg-mark" aria-hidden="true"><rect x="4" y="5" width="5" height="18" rx="1" fill="#0f0366"/><path d="M11 14 21 5h5L15.5 14 26 23h-5L11 14z" fill="#ff5821"/></svg>',
  },
  'Stride One': {
    color: '#1b0c82',
    svg: '<svg viewBox="0 0 28 28" class="marquee-svg-mark" aria-hidden="true"><path d="M4 19 12 7h5L9 19H4z" fill="#1b0c82"/><path d="M12 21 20 7h5l-8 14h-5z" fill="#ff5821"/></svg>',
  },
  PerfectID: {
    color: '#0f0366',
    svg: '<svg viewBox="0 0 28 28" class="marquee-svg-mark" aria-hidden="true"><circle cx="14" cy="14" r="9.5" stroke="#0f0366" stroke-width="2.6" fill="none"/><path d="M10 14.5 13 17.5 19 11" stroke="#ff5821" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>',
  },
  BitsProof: {
    color: '#0f0366',
    svg: '<svg viewBox="0 0 28 28" class="marquee-svg-mark" aria-hidden="true"><path d="M14 3 23 7v7c0 5.5-3.8 9.6-9 11-5.2-1.4-9-5.5-9-11V7l9-4z" stroke="#0f0366" stroke-width="2.2" fill="none"/><circle cx="14" cy="13.5" r="3.2" fill="#ff5821"/></svg>',
  },
  'Startup Pedia': {
    color: '#d13808',
    svg: '<svg viewBox="0 0 28 28" class="marquee-svg-mark" aria-hidden="true"><path d="M6 21V7h10a5 5 0 0 1 0 10H10v4H6z" fill="#0f0366"/><circle cx="21" cy="20" r="3" fill="#ff5821"/></svg>',
  },
  Avook: {
    color: '#0f0366',
    svg: '<svg viewBox="0 0 28 28" class="marquee-svg-mark" aria-hidden="true"><path d="M14 4 24 23h-4.5l-2-4H10.5l-2 4H4L14 4zm0 7-2.2 4.5h4.4L14 11z" fill="#0f0366"/><circle cx="14" cy="4.5" r="2" fill="#ff5821"/></svg>',
  },
  SpecX: {
    color: '#0f0366',
    svg: '<svg viewBox="0 0 28 28" class="marquee-svg-mark" aria-hidden="true"><path d="M5 6h5l4 5.8L18 6h5l-6.5 8.5L23 23h-5l-4-5.8L10 23H5l6.5-8.5L5 6z" fill="#0f0366"/><circle cx="22.5" cy="5.5" r="2.2" fill="#ff5821"/></svg>',
  },
};

const CLIENT_CASE_LINKS = {
  'TP-Link': '/work/tp-link-partner-portal',
  BitsProof: '/work/bitsproof-digital-identity',
  'College Option': '/work/college-option-platform',
};

const CLIENT_SECTOR_KEYS = {
  Wigzo: ['technology', 'commerce'],
  Bitxia: ['technology'],
  'Sutraa Techno': ['technology'],
  'College Option': ['education'],
  Way2Writers: ['education'],
  'BTB Digital': ['commerce'],
  'TP-Link': ['electronics'],
  Kioxia: ['electronics'],
  'Stride One': ['fintech'],
  PerfectID: ['electronics', 'technology'],
  BitsProof: ['technology'],
  'Startup Pedia': ['commerce', 'technology'],
  Avook: ['electronics'],
  SpecX: ['technology', 'commerce'],
};

const BASE_SPEED_PX = 56;

export function renderClientMarqueeHtml() {
  const renderCard = (client, isDup) => {
    const targetRoute = CLIENT_CASE_LINKS[client.name] || '/work';
    const svgMark = CLIENT_SVG_MARKS[client.name];
    const sectors = (CLIENT_SECTOR_KEYS[client.name] || []).join(' ');
    const visualHtml = client.logo
      ? `<img src="${client.logo}" alt="${client.name}" class="marquee-logo-img" loading="lazy" decoding="async" />`
      : `
        <span class="marquee-wordmark-wrap">
          ${svgMark ? svgMark.svg : ''}
          <span class="marquee-client-name">${client.name}</span>
        </span>
      `;

    return `
      <button
        type="button"
        class="marquee-card"
        data-marquee-route="${targetRoute}"
        data-client-name="${client.name}"
        data-client-sector="${client.sector}"
        data-sectors="${sectors}"
        title="${client.name} — ${client.sector}"
        aria-label="${client.name} (${client.sector})"
        ${isDup ? 'tabindex="-1"' : ''}
      >
        <span class="marquee-card-inner">${visualHtml}</span>
        <span class="marquee-card-caption">${client.sector}</span>
      </button>
    `;
  };

  const cardsPrimary = CLIENT_MARKS.map((c) => renderCard(c, false)).join('');
  const cardsDuplicate = CLIENT_MARKS.map((c) => renderCard(c, true)).join('');

  return `
    <div class="marquee-block" id="client-marquee-root">
      <div class="container">
        <div class="marquee-header">
          <div class="marquee-headline-row">
            <span class="marquee-accent-bar" aria-hidden="true"></span>
            <p class="marquee-headline">Trusted across</p>
          </div>
          <div class="marquee-sector-list" role="group" aria-label="Filter client logos by industry">
            <button type="button" class="marquee-sector-trigger" data-sector-filter="technology">Technology</button>
            <span class="marquee-sector-sep" aria-hidden="true"></span>
            <button type="button" class="marquee-sector-trigger" data-sector-filter="electronics">Electronics</button>
            <span class="marquee-sector-sep" aria-hidden="true"></span>
            <button type="button" class="marquee-sector-trigger" data-sector-filter="fintech">Fintech</button>
            <span class="marquee-sector-sep" aria-hidden="true"></span>
            <button type="button" class="marquee-sector-trigger" data-sector-filter="commerce">Commerce</button>
            <span class="marquee-sector-sep" aria-hidden="true"></span>
            <button type="button" class="marquee-sector-trigger" data-sector-filter="education">Education</button>
          </div>
        </div>
      </div>

      <div class="marquee-viewport" data-marquee-viewport>
        <div class="marquee-bg-mesh" aria-hidden="true"></div>
        <div class="marquee-bg-orb is-coral" aria-hidden="true"></div>
        <div class="marquee-bg-orb is-indigo" aria-hidden="true"></div>
        <div class="marquee-bg-orb is-amber" aria-hidden="true"></div>
        <svg class="marquee-bg-wave" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="marquee-ribbon-grad-1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#ff5821" stop-opacity="0.06" />
              <stop offset="28%" stop-color="#ff5821" stop-opacity="0.52" />
              <stop offset="62%" stop-color="#1b0c82" stop-opacity="0.42" />
              <stop offset="100%" stop-color="#ff5821" stop-opacity="0.06" />
            </linearGradient>
            <linearGradient id="marquee-ribbon-grad-2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#1b0c82" stop-opacity="0.05" />
              <stop offset="40%" stop-color="#2614a0" stop-opacity="0.38" />
              <stop offset="76%" stop-color="#ff5821" stop-opacity="0.48" />
              <stop offset="100%" stop-color="#1b0c82" stop-opacity="0.05" />
            </linearGradient>
            <linearGradient id="marquee-ribbon-grad-3" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#ff8c61" stop-opacity="0" />
              <stop offset="50%" stop-color="#ff5821" stop-opacity="0.34" />
              <stop offset="100%" stop-color="#1b0c82" stop-opacity="0" />
            </linearGradient>
          </defs>
          <path class="marquee-wave-path is-primary" d="M0,104 C220,24 460,148 720,82 C980,16 1210,140 1440,66" fill="none" stroke="url(#marquee-ribbon-grad-1)" stroke-width="2.5" />
          <path class="marquee-wave-path is-secondary" d="M0,56 C270,136 550,18 830,96 C1100,152 1270,36 1440,92" fill="none" stroke="url(#marquee-ribbon-grad-2)" stroke-width="2" />
          <path class="marquee-wave-path is-tertiary" d="M0,82 C360,118 520,42 880,78 C1140,104 1300,52 1440,78" fill="none" stroke="url(#marquee-ribbon-grad-3)" stroke-width="1.5" stroke-dasharray="6 8" />
        </svg>
        <div class="marquee-rail-beam is-top" aria-hidden="true"></div>
        <div class="marquee-rail-beam is-bottom" aria-hidden="true"></div>
        <div class="marquee-bg-sweep" aria-hidden="true"></div>
        <div class="marquee-bg-spotlight" aria-hidden="true"></div>

        <div class="marquee-fade-left" aria-hidden="true"></div>
        <div class="marquee-fade-right" aria-hidden="true"></div>

        <div class="marquee-track" data-marquee-track>
          <div class="marquee-half" data-marquee-half>${cardsPrimary}</div>
          <div class="marquee-half" aria-hidden="true">${cardsDuplicate}</div>
        </div>
      </div>
    </div>
  `;
}

export function mountClientMarquee(container, navigate, prefersReducedMotion = false) {
  const root = container.querySelector('#client-marquee-root');
  if (!root) return () => {};

  const viewport = root.querySelector('[data-marquee-viewport]');
  const track = root.querySelector('[data-marquee-track]');
  const firstHalf = root.querySelector('[data-marquee-half]');
  const sectorButtons = Array.from(root.querySelectorAll('[data-sector-filter]'));

  if (!viewport || !track || !firstHalf) return () => {};

  const cards = Array.from(track.querySelectorAll('.marquee-card'));

  let offset = 0;
  let loopWidth = 0;
  let velocity = prefersReducedMotion ? 0 : BASE_SPEED_PX;
  let isHovered = false;
  let pointerClientX = null;
  let pointerRatio = 0;
  let isDragging = false;
  let dragMoved = false;
  let dragStartX = 0;
  let dragStartOffset = 0;
  let dragVelocity = 0;
  let lastDragTime = 0;
  let lastDragX = 0;
  let pinnedSector = '';
  let hoveredSector = '';

  const applySectorFilter = () => {
    const activeSector = hoveredSector || pinnedSector;
    sectorButtons.forEach((btn) => {
      const val = btn.getAttribute('data-sector-filter');
      btn.classList.toggle('is-active', val === activeSector);
      btn.setAttribute('aria-pressed', val === pinnedSector ? 'true' : 'false');
    });

    cards.forEach((card) => {
      if (!activeSector) {
        card.classList.remove('is-highlighted', 'is-dimmed');
        return;
      }
      const list = (card.getAttribute('data-sectors') || '').split(/\s+/);
      const matched = list.includes(activeSector);
      card.classList.toggle('is-highlighted', matched);
      card.classList.toggle('is-dimmed', !matched);
    });
  };

  const resetProximityWave = () => {
    cards.forEach((card) => {
      card.style.setProperty('--wave-lift', '0px');
      card.style.setProperty('--wave-scale', '1');
    });
  };

  const updateProximityWave = () => {
    if (prefersReducedMotion || pointerClientX === null) {
      resetProximityWave();
      return;
    }
    const maxRadius = 210;
    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      const center = rect.left + rect.width / 2;
      const dist = Math.abs(pointerClientX - center);
      const influence = Math.max(0, 1 - dist / maxRadius);
      const eased = influence * influence;
      card.style.setProperty('--wave-lift', `${(-7 * eased).toFixed(2)}px`);
      card.style.setProperty('--wave-scale', `${(1 + 0.1 * eased).toFixed(3)}`);
    });
  };

  const measure = () => {
    loopWidth = firstHalf.getBoundingClientRect().width;
  };
  measure();

  const resizeObserver = new ResizeObserver(measure);
  resizeObserver.observe(firstHalf);

  const wrapOffset = (val, w) => {
    if (w <= 0) return 0;
    const mod = val % w;
    return mod < 0 ? mod + w : mod;
  };

  let rafId = 0;
  let lastTime = performance.now();
  let tabHidden = false;
  let disposed = false;

  const tick = (now) => {
    if (disposed) return;
    const dt = tabHidden ? 0 : Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    if (loopWidth > 0) {
      if (!isDragging) {
        let targetVel = 0;
        if (!prefersReducedMotion) {
          if (!isHovered) {
            targetVel = BASE_SPEED_PX;
          } else if (Math.abs(pointerRatio) > 0.35) {
            const steer = (Math.abs(pointerRatio) - 0.35) / 0.65;
            targetVel = Math.sign(pointerRatio) * BASE_SPEED_PX * 1.6 * steer;
          }
        }
        const damping = 1 - Math.exp(-6.5 * dt);
        velocity += (targetVel - velocity) * damping;

        if (Math.abs(velocity) > 0.05) {
          offset = wrapOffset(offset + velocity * dt, loopWidth);
        }
      }
      track.style.transform = `translate3d(${-offset}px, 0, 0)`;
      if (isHovered && !isDragging) {
        updateProximityWave();
      }
    }
    rafId = requestAnimationFrame(tick);
  };

  const onVisibility = () => {
    tabHidden = document.hidden;
    lastTime = performance.now();
  };
  document.addEventListener('visibilitychange', onVisibility);
  rafId = requestAnimationFrame(tick);

  const updatePointerSpotlight = (clientX, clientY) => {
    const rect = viewport.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    pointerRatio = ((clientX - rect.left) / rect.width - 0.5) * 2;
    viewport.style.setProperty('--mx', `${(clientX - rect.left).toFixed(1)}px`);
    viewport.style.setProperty('--my', `${(clientY - rect.top).toFixed(1)}px`);
  };

  const onMouseEnter = (e) => {
    isHovered = true;
    viewport.classList.add('is-pointer-active');
    pointerClientX = e.clientX;
    updatePointerSpotlight(e.clientX, e.clientY);
    updateProximityWave();
  };

  const onMouseLeave = () => {
    isHovered = false;
    viewport.classList.remove('is-pointer-active');
    pointerClientX = null;
    pointerRatio = 0;
    resetProximityWave();
    endDrag();
  };

  const onFocusIn = () => { isHovered = true; };
  const onFocusOut = () => { isHovered = false; };

  const onPointerDown = (e) => {
    if (e.button !== 0) return;
    isDragging = true;
    dragMoved = false;
    dragStartX = e.clientX;
    lastDragX = e.clientX;
    dragStartOffset = offset;
    dragVelocity = 0;
    lastDragTime = performance.now();
  };

  const onPointerMove = (e) => {
    pointerClientX = e.clientX;
    updatePointerSpotlight(e.clientX, e.clientY);

    if (!isDragging) {
      updateProximityWave();
      return;
    }

    const dx = e.clientX - dragStartX;
    if (Math.abs(dx) > 5) dragMoved = true;

    const now = performance.now();
    const dt = Math.max((now - lastDragTime) / 1000, 0.008);
    const stepDx = e.clientX - lastDragX;
    dragVelocity = -stepDx / dt;
    lastDragX = e.clientX;
    lastDragTime = now;

    if (loopWidth > 0) {
      offset = wrapOffset(dragStartOffset - dx, loopWidth);
    }
  };

  const endDrag = () => {
    if (!isDragging) return;
    isDragging = false;
    velocity = Math.max(-420, Math.min(420, dragVelocity));
    window.setTimeout(() => {
      dragMoved = false;
    }, 80);
  };

  const onWheel = (e) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && loopWidth > 0) {
      e.preventDefault();
      offset = wrapOffset(offset + e.deltaX, loopWidth);
      velocity = e.deltaX * 2.5;
    }
  };

  viewport.addEventListener('mouseenter', onMouseEnter);
  viewport.addEventListener('mouseleave', onMouseLeave);
  viewport.addEventListener('focusin', onFocusIn);
  viewport.addEventListener('focusout', onFocusOut);
  viewport.addEventListener('pointerdown', onPointerDown);
  viewport.addEventListener('pointermove', onPointerMove);
  viewport.addEventListener('pointerup', endDrag);
  viewport.addEventListener('pointercancel', endDrag);
  viewport.addEventListener('wheel', onWheel, { passive: false });

  const onCardClick = (e) => {
    const btn = e.target.closest('[data-marquee-route]');
    if (!btn || dragMoved) return;
    navigate(btn.getAttribute('data-marquee-route'));
  };
  track.addEventListener('click', onCardClick);

  const sectorCleanups = sectorButtons.map((btn) => {
    const sector = btn.getAttribute('data-sector-filter') || '';
    const onEnter = () => {
      hoveredSector = sector;
      applySectorFilter();
    };
    const onLeave = () => {
      hoveredSector = '';
      applySectorFilter();
    };
    const onClick = () => {
      pinnedSector = pinnedSector === sector ? '' : sector;
      hoveredSector = '';
      applySectorFilter();
    };
    btn.addEventListener('mouseenter', onEnter);
    btn.addEventListener('mouseleave', onLeave);
    btn.addEventListener('click', onClick);
    return () => {
      btn.removeEventListener('mouseenter', onEnter);
      btn.removeEventListener('mouseleave', onLeave);
      btn.removeEventListener('click', onClick);
    };
  });

  return () => {
    disposed = true;
    cancelAnimationFrame(rafId);
    resizeObserver.disconnect();
    document.removeEventListener('visibilitychange', onVisibility);
    viewport.removeEventListener('mouseenter', onMouseEnter);
    viewport.removeEventListener('mouseleave', onMouseLeave);
    viewport.removeEventListener('focusin', onFocusIn);
    viewport.removeEventListener('focusout', onFocusOut);
    viewport.removeEventListener('pointerdown', onPointerDown);
    viewport.removeEventListener('pointermove', onPointerMove);
    viewport.removeEventListener('pointerup', endDrag);
    viewport.removeEventListener('pointercancel', endDrag);
    viewport.removeEventListener('wheel', onWheel);
    track.removeEventListener('click', onCardClick);
    sectorCleanups.forEach((fn) => fn());
  };
}
