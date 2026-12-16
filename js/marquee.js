import { CLIENT_MARKS } from './data.js';
import { ICONS } from './icons.js';

const CLIENT_MONOGRAMS = {
  'TP-Link': 'TP',
  Kioxia: 'KX',
  'Stride One': 'S1',
  PerfectID: 'PI',
  BitsProof: 'BP',
  Bitxia: 'BX',
  Wigzo: 'WG',
  'Startup Pedia': 'SP',
  Avook: 'AV',
  'Sutraa Techno': 'ST',
  SpecX: 'SX',
  'College Option': 'CO',
};

const CLIENT_CASE_LINKS = {
  'TP-Link': '/work/tp-link-partner-portal',
  BitsProof: '/work/bitsproof-digital-identity',
  'College Option': '/work/college-option-platform',
};

const BASE_SPEED_PX = 54;

export function renderClientMarqueeHtml() {
  const renderCard = (client, isDup) => {
    const monogram = CLIENT_MONOGRAMS[client.name] || client.name.slice(0, 2).toUpperCase();
    const targetRoute = CLIENT_CASE_LINKS[client.name] || '/work';
    return `
      <button
        type="button"
        class="marquee-card"
        data-marquee-route="${targetRoute}"
        ${isDup ? 'tabindex="-1"' : ''}
      >
        <span class="marquee-monogram" aria-hidden="true">
          <span>${monogram}</span>
          <span class="marquee-monogram-notch"></span>
        </span>
        <span>
          <span class="marquee-client-name" style="display:block">${client.name}</span>
          <span class="marquee-client-sector" style="display:block">${client.sector}</span>
        </span>
      </button>
    `;
  };

  const cardsPrimary = CLIENT_MARKS.map((c) => renderCard(c, false)).join('');
  const cardsDuplicate = CLIENT_MARKS.map((c) => renderCard(c, true)).join('');

  return `
    <div class="marquee-block" id="client-marquee-root">
      <div class="marquee-header">
        <div class="eyebrow-with-bar" style="margin-bottom:0">
          <span class="eyebrow-bar-sm" aria-hidden="true"></span>
          <p style="font-family:var(--font-mono);font-size:0.75rem;color:var(--slate-600)">
            Trusted across technology, electronics, fintech, commerce &amp; education
          </p>
        </div>

        <div class="marquee-controls">
          <div class="marquee-btn-group">
            <button type="button" class="marquee-ctrl-btn" data-marquee-action="prev" aria-label="Scroll clients backward">
              ${ICONS.arrowLeft('w-3-5 h-3-5')}
            </button>
            <button type="button" class="marquee-ctrl-btn" data-marquee-action="toggle" aria-label="Pause client marquee">
              <span data-marquee-toggle-icon>${ICONS.pause('w-3-5 h-3-5')}</span>
            </button>
            <button type="button" class="marquee-ctrl-btn" data-marquee-action="next" aria-label="Scroll clients forward">
              ${ICONS.arrowRight('w-3-5 h-3-5')}
            </button>
          </div>
          <a href="/work" data-nav="/work" class="link-coral" style="font-size:0.75rem;margin-left:0.5rem">
            <span>View Client Portfolio</span>
            ${ICONS.arrowRight('w-3-5 h-3-5')}
          </a>
        </div>
      </div>

      <div class="marquee-viewport" data-marquee-viewport>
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
  const toggleBtn = root.querySelector('[data-marquee-action="toggle"]');
  const toggleIconWrap = root.querySelector('[data-marquee-toggle-icon]');
  const prevBtn = root.querySelector('[data-marquee-action="prev"]');
  const nextBtn = root.querySelector('[data-marquee-action="next"]');

  if (!viewport || !track || !firstHalf) return () => {};

  let isPaused = prefersReducedMotion;
  let direction = 1;
  let offset = 0;
  let loopWidth = 0;
  let velocity = isPaused ? 0 : BASE_SPEED_PX;
  let isHovered = false;
  let isDragging = false;
  let dragMoved = false;
  let dragStartX = 0;
  let dragStartOffset = 0;
  let dragVelocity = 0;
  let lastDragTime = 0;
  let lastDragX = 0;

  const updateToggleUi = () => {
    if (toggleBtn) {
      toggleBtn.setAttribute(
        'aria-label',
        isPaused ? 'Play client marquee' : 'Pause client marquee'
      );
    }
    if (toggleIconWrap) {
      toggleIconWrap.innerHTML = isPaused
        ? ICONS.play('w-3-5 h-3-5')
        : ICONS.pause('w-3-5 h-3-5');
    }
  };
  updateToggleUi();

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
        const shouldRun = !prefersReducedMotion && !isPaused && !isHovered;
        const targetVel = shouldRun ? BASE_SPEED_PX * direction : 0;
        const damping = 1 - Math.exp(-6.5 * dt);
        velocity += (targetVel - velocity) * damping;

        if (Math.abs(velocity) > 0.05) {
          offset = wrapOffset(offset + velocity * dt, loopWidth);
        }
      }
      track.style.transform = `translate3d(${-offset}px, 0, 0)`;
    }
    rafId = requestAnimationFrame(tick);
  };

  const onVisibility = () => {
    tabHidden = document.hidden;
    lastTime = performance.now();
  };
  document.addEventListener('visibilitychange', onVisibility);
  rafId = requestAnimationFrame(tick);

  const onMouseEnter = () => { isHovered = true; };
  const onMouseLeave = () => {
    isHovered = false;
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
    if (!isDragging) return;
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

  viewport.addEventListener('mouseenter', onMouseEnter);
  viewport.addEventListener('mouseleave', onMouseLeave);
  viewport.addEventListener('focusin', onFocusIn);
  viewport.addEventListener('focusout', onFocusOut);
  viewport.addEventListener('pointerdown', onPointerDown);
  viewport.addEventListener('pointermove', onPointerMove);
  viewport.addEventListener('pointerup', endDrag);
  viewport.addEventListener('pointercancel', endDrag);

  const onCardClick = (e) => {
    const btn = e.target.closest('[data-marquee-route]');
    if (!btn || dragMoved) return;
    navigate(btn.getAttribute('data-marquee-route'));
  };
  track.addEventListener('click', onCardClick);

  const onToggleClick = () => {
    isPaused = !isPaused;
    updateToggleUi();
  };
  const onPrevClick = () => {
    direction = -1;
    velocity = -160 * 3.2;
  };
  const onNextClick = () => {
    direction = 1;
    velocity = 160 * 3.2;
  };

  toggleBtn?.addEventListener('click', onToggleClick);
  prevBtn?.addEventListener('click', onPrevClick);
  nextBtn?.addEventListener('click', onNextClick);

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
    track.removeEventListener('click', onCardClick);
    toggleBtn?.removeEventListener('click', onToggleClick);
    prevBtn?.removeEventListener('click', onPrevClick);
    nextBtn?.removeEventListener('click', onNextClick);
  };
}
