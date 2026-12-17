import {
  CASE_STUDIES,
  CLIENT_MARKS,
  COMPANY_INFO,
  ENGAGEMENT_MODELS,
  HOMEPAGE_PROCESS_FLOW,
  INDUSTRIES,
  INSIGHTS_CATEGORIES,
  INSIGHTS_UPCOMING,
  SERVICES,
  TECH_STACK,
  TESTIMONIALS,
  WHY_DIGIEXCEL,
} from './data.js';
import { ICONS } from './icons.js';
import { initHeroDataStream, initHeroRobot } from './heroEffects.js';
import { renderClientMarqueeHtml, mountClientMarquee } from './marquee.js';
import { renderServiceVisualizer, mountServiceVisualizer } from './visualizers.js';

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getServiceIcon(slug, cls = 'w-4 h-4') {
  switch (slug) {
    case 'product-engineering':
      return ICONS.code2(cls);
    case 'ai-automation':
      return ICONS.cpu(cls);
    case 'creative-studio':
      return ICONS.layers(cls);
    case 'commerce-growth':
      return ICONS.shoppingBag(cls);
    case 'digital-growth-seo-aeo':
      return ICONS.search(cls);
    default:
      return ICONS.code2(cls);
  }
}

export function renderEditorialImage(src, alt, aspectClass = 'aspect-16-10') {
  return `
    <div class="editorial-frame ${aspectClass}">
      <img
        src="${escapeHtml(src)}"
        alt="${escapeHtml(alt)}"
        loading="lazy"
        decoding="async"
        referrerpolicy="no-referrer"
        onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"
      />
      <div style="display:none;position:absolute;inset:0;align-items:center;justify-content:center;padding:1.5rem;text-align:center;color:#c7d2fe;font-family:var(--font-mono);font-size:0.75rem;background:linear-gradient(135deg,#020030,#0f0366)">
        <span>${escapeHtml(alt)}</span>
      </div>
    </div>
  `;
}

export function renderBottomCta({
  eyebrow = 'Start a Conversation',
  title = 'Ready to build, modernise, or scale your digital operations?',
  description = 'Speak directly with our engineering and strategy leads about your product roadmap, AI workflows, marketplace channel, or search foundation.',
  primaryLabel = 'Book a Discovery Call',
  secondaryLabel = 'Send a Project Brief',
  secondaryHref = '/contact#enquiry',
  preselectedService = '',
} = {}) {
  return `
    <section class="dark-bg architectural-grid-dark section-pad border-t-indigo">
      <div class="container">
        <div class="grid-12 items-center">
          <div class="lg-span-8">
            <p class="eyebrow-mono-dark">${escapeHtml(eyebrow)}</p>
            <h2 class="heading-lg" style="color:#ffffff">${escapeHtml(title)}</h2>
            <p class="lead-copy-dark" style="margin-top:1rem;font-size:1rem">${escapeHtml(description)}</p>
          </div>
          <div class="lg-span-4" style="display:flex;flex-wrap:wrap;gap:0.75rem;justify-content:flex-start">
            <button
              type="button"
              class="digi-cta-gradient"
              data-open-discovery="${escapeHtml(preselectedService)}"
            >
              <span>${escapeHtml(primaryLabel)}</span>
              ${ICONS.arrowRight('w-4 h-4')}
            </button>
            <a href="${escapeHtml(secondaryHref)}" data-nav="${escapeHtml(secondaryHref)}" class="btn-outline-dark">
              <span>${escapeHtml(secondaryLabel)}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  `;
}

/* ==========================================================================
   Shared Enquiry Form (HTML + JS submission to /api/enquiries)
   ========================================================================== */
export function renderEnquiryForm({
  source = 'contact-page',
  preselectedService = '',
  compact = false,
} = {}) {
  const serviceOptions = [
    ...SERVICES.map((s) => s.title),
    'Multiple Practices / Full Partner',
    'Other / Not Sure Yet',
  ];
  const uid = `enq-${source}-${Math.random().toString(36).slice(2, 7)}`;

  return `
    <div data-enquiry-root="${escapeHtml(uid)}" data-source="${escapeHtml(source)}" data-compact="${compact ? 'true' : 'false'}">
      <form data-enquiry-form novalidate style="display:flex;flex-direction:column;gap:1rem">
        <!-- Honeypot -->
        <div class="sr-only" aria-hidden="true">
          <label for="${uid}-website">Website</label>
          <input id="${uid}-website" name="website" type="text" tabindex="-1" autocomplete="off" value="" />
        </div>

        <div data-form-server-error></div>

        <div class="form-grid-2">
          <div>
            <label for="${uid}-name" class="form-label">Full Name <span style="color:var(--coral-700)">*</span></label>
            <input id="${uid}-name" name="name" type="text" class="form-input" placeholder="Your full name" />
            <div data-field-error="name"></div>
          </div>
          <div>
            <label for="${uid}-email" class="form-label">Work Email <span style="color:var(--coral-700)">*</span></label>
            <input id="${uid}-email" name="email" type="email" class="form-input" placeholder="you@company.com" />
            <div data-field-error="email"></div>
          </div>
        </div>

        <div class="form-grid-2">
          <div>
            <label for="${uid}-company" class="form-label">Company / Organisation</label>
            <input id="${uid}-company" name="company" type="text" class="form-input" placeholder="Company name" />
          </div>
          <div>
            <label for="${uid}-phone" class="form-label">Phone / WhatsApp</label>
            <input id="${uid}-phone" name="phone" type="tel" class="form-input" placeholder="+91 ..." />
          </div>
        </div>

        <div class="${compact ? '' : 'form-grid-2'}" style="display:grid;gap:1rem">
          <div>
            <label for="${uid}-service" class="form-label">Primary Area of Interest <span style="color:var(--coral-700)">*</span></label>
            <select id="${uid}-service" name="service" class="form-select">
              <option value="">Select a capability...</option>
              ${serviceOptions
                .map(
                  (opt) =>
                    `<option value="${escapeHtml(opt)}"${
                      preselectedService === opt ? ' selected' : ''
                    }>${escapeHtml(opt)}</option>`
                )
                .join('')}
            </select>
            <div data-field-error="service"></div>
          </div>

          ${
            compact
              ? ''
              : `<div>
                  <label for="${uid}-timeline" class="form-label">Target Timeline</label>
                  <select id="${uid}-timeline" name="timeline" class="form-select">
                    <option value="">Select timeline...</option>
                    <option value="Immediate (Within 2–4 weeks)">Immediate (Within 2–4 weeks)</option>
                    <option value="This Quarter (1–3 months)">This Quarter (1–3 months)</option>
                    <option value="Planning / Scoping Phase">Planning / Scoping Phase</option>
                    <option value="Ongoing Partnership">Ongoing Partnership</option>
                  </select>
                </div>`
          }
        </div>

        ${
          compact
            ? ''
            : `<div>
                <label for="${uid}-budget" class="form-label">Estimated Engagement Scope / Budget (Optional)</label>
                <select id="${uid}-budget" name="budget" class="form-select">
                  <option value="">Prefer to discuss on discovery call</option>
                  <option value="Focused Audit / PoC ($2k–$5k)">Focused Audit / PoC ($2k–$5k)</option>
                  <option value="Defined Product / Platform Build ($5k–$20k)">Defined Product / Platform Build ($5k–$20k)</option>
                  <option value="Multi-Quarter / Enterprise System ($20k+)">Multi-Quarter / Enterprise System ($20k+)</option>
                  <option value="Ongoing Monthly Retainer / Dedicated Team">Ongoing Monthly Retainer / Dedicated Team</option>
                </select>
              </div>`
        }

        <div>
          <label for="${uid}-description" class="form-label">Project Brief &amp; Objectives <span style="color:var(--coral-700)">*</span></label>
          <textarea
            id="${uid}-description"
            name="description"
            rows="${compact ? '3' : '4'}"
            class="form-textarea"
            placeholder="Describe what you are building, modernising, or optimising..."
          ></textarea>
          <div data-field-error="description"></div>
        </div>

        <div style="display:flex;flex-direction:column;gap:0.75rem;padding-top:0.25rem">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem">
            <p style="font-size:0.75rem;color:var(--slate-500)">
              Sent directly to <span style="font-weight:600;color:var(--slate-700)">${escapeHtml(COMPANY_INFO.email)}</span>
            </p>
            <button type="submit" data-submit-btn class="btn-primary btn-primary-md">
              <span>${compact ? 'Request Discovery Call' : 'Submit Project Brief'}</span>
              ${ICONS.arrowRight('w-4 h-4')}
            </button>
          </div>
        </div>
      </form>
    </div>
  `;
}

export function mountEnquiryForm(container, { onSubmitted } = {}) {
  const roots = container.querySelectorAll('[data-enquiry-root]');
  const cleanups = [];

  roots.forEach((root) => {
    const source = root.getAttribute('data-source') || 'contact-page';
    const compact = root.getAttribute('data-compact') === 'true';
    const initialHtml = root.innerHTML;

    const bindForm = () => {
      const form = root.querySelector('[data-enquiry-form]');
      if (!form) return;

      const setFieldErrors = (errors) => {
        ['name', 'email', 'service', 'description'].forEach((field) => {
          const input = form.querySelector(`[name="${field}"]`);
          const errBox = form.querySelector(`[data-field-error="${field}"]`);
          const msg = errors[field];
          if (input) input.classList.toggle('is-error', Boolean(msg));
          if (errBox) {
            errBox.innerHTML = msg
              ? `<p class="form-error-text">${escapeHtml(msg)}</p>`
              : '';
          }
        });
      };

      const onInput = (e) => {
        const name = e.target?.name;
        if (!name) return;
        e.target.classList.remove('is-error');
        const errBox = form.querySelector(`[data-field-error="${name}"]`);
        if (errBox) errBox.innerHTML = '';
      };

      const onSubmit = async (e) => {
        e.preventDefault();
        const fd = new FormData(form);
        const payload = {
          name: String(fd.get('name') || '').trim(),
          email: String(fd.get('email') || '').trim(),
          company: String(fd.get('company') || '').trim(),
          phone: String(fd.get('phone') || '').trim(),
          service: String(fd.get('service') || '').trim(),
          timeline: String(fd.get('timeline') || '').trim(),
          budget: String(fd.get('budget') || '').trim(),
          description: String(fd.get('description') || '').trim(),
          website: String(fd.get('website') || '').trim(),
          source,
        };

        const errors = {};
        if (payload.name.length < 2) {
          errors.name = 'Please enter your name.';
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(payload.email)) {
          errors.email = 'Please enter a valid work email.';
        }
        if (!payload.service) {
          errors.service = 'Please select an area of interest.';
        }
        if (payload.description.length < 10) {
          errors.description = 'Please share a short description (minimum 10 characters).';
        }

        setFieldErrors(errors);
        if (Object.keys(errors).length > 0) return;

        const submitBtn = form.querySelector('[data-submit-btn]');
        const serverErrBox = form.querySelector('[data-form-server-error]');
        if (serverErrBox) serverErrBox.innerHTML = '';
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.innerHTML = `<span class="spinner" aria-hidden="true"></span><span>Preparing Brief...</span>`;
        }

        const referenceId = payload.website
          ? 'DE-VERIFIED'
          : `DE-${Date.now().toString(36).toUpperCase()}`;

        if (!payload.website) {
          try {
            const saved = JSON.parse(localStorage.getItem('digiexcel_enquiries') || '[]');
            saved.push({
              referenceId,
              receivedAt: new Date().toISOString(),
              name: payload.name,
              email: payload.email,
              company: payload.company || null,
              phone: payload.phone || null,
              service: payload.service,
              timeline: payload.timeline || null,
              budget: payload.budget || null,
              description: payload.description,
              source: payload.source,
            });
            localStorage.setItem('digiexcel_enquiries', JSON.stringify(saved));
          } catch {
            // Ignore localStorage quota restrictions
          }
        }

        const mailSubject = encodeURIComponent(
          `[${referenceId}] Project Enquiry: ${payload.service} — ${payload.name}`
        );
        const mailBody = encodeURIComponent(
          [
            `Reference: ${referenceId}`,
            `Name: ${payload.name}`,
            `Email: ${payload.email}`,
            payload.company ? `Company: ${payload.company}` : '',
            payload.phone ? `Phone: ${payload.phone}` : '',
            `Service: ${payload.service}`,
            payload.timeline ? `Timeline: ${payload.timeline}` : '',
            payload.budget ? `Budget: ${payload.budget}` : '',
            '',
            'Project Brief:',
            payload.description,
          ]
            .filter(Boolean)
            .join('\n')
        );
        const mailtoHref = `mailto:${COMPANY_INFO.email}?subject=${mailSubject}&body=${mailBody}`;

        root.innerHTML = `
          <div class="alert-success">
            <div style="display:flex;align-items:flex-start;gap:0.75rem">
              <span style="color:#047857;margin-top:0.125rem">${ICONS.checkCircle('w-6 h-6')}</span>
              <div>
                <p style="font-family:var(--font-mono);font-size:0.75rem;color:#047857;text-transform:uppercase;letter-spacing:0.06em">
                  Brief Prepared · Reference ${escapeHtml(referenceId)}
                </p>
                <h4 style="font-size:1.25rem;font-weight:700;color:var(--slate-950);margin-top:0.25rem">
                  Thank you, ${escapeHtml(payload.name)}
                </h4>
                <p style="font-size:0.875rem;color:var(--slate-700);margin-top:0.5rem;line-height:1.65">
                  Your project details have been saved in your browser. Click below to send this brief directly in your email client or reach us at <strong>${escapeHtml(
                    COMPANY_INFO.email
                  )}</strong>.
                </p>
                <div style="margin-top:1.25rem;display:flex;flex-wrap:wrap;gap:0.75rem">
                  <a href="${mailtoHref}" class="btn-primary btn-primary-sm" style="font-size:0.75rem">
                    <span>Email Brief to DigiExcel</span>
                    ${ICONS.arrowUpRight('w-3-5 h-3-5')}
                  </a>
                  <button type="button" data-reset-form class="btn-outline-light" style="font-size:0.75rem">
                    Send Another Enquiry
                  </button>
                  ${
                    onSubmitted
                      ? `<button type="button" data-close-after-submit class="btn-navy" style="font-size:0.75rem">Done</button>`
                      : ''
                  }
                </div>
              </div>
            </div>
          </div>
        `;

        root.querySelector('[data-reset-form]')?.addEventListener('click', () => {
          root.innerHTML = initialHtml;
          bindForm();
        });
        root.querySelector('[data-close-after-submit]')?.addEventListener('click', () => {
          if (onSubmitted) onSubmitted();
        });
      };

      form.addEventListener('input', onInput);
      form.addEventListener('submit', onSubmit);
    };

    bindForm();
    cleanups.push(() => {});
  });

  return () => cleanups.forEach((fn) => fn());
}

/* ==========================================================================
   1. HOME PAGE (Hero Stream + In-Place Robot + Single-Line JS Marquee + Practices + Work)
   ========================================================================== */
export function renderHomePage() {
  const initialPractice = SERVICES[0];
  const featuredStudies = CASE_STUDIES.filter((cs) => cs.featured);

  return `
    <div class="page-enter">
      <!-- 1. HERO SECTION -->
      <section class="hero-section dark-bg architectural-grid-dark border-b-indigo">
        <canvas id="hero-stream-canvas" class="hero-stream-canvas" aria-hidden="true"></canvas>
        <div class="hero-layer hero-scrim"></div>
        <div class="hero-glow-orb" aria-hidden="true"></div>

        <svg class="hero-trace-svg" viewBox="0 0 1200 680" fill="none" preserveAspectRatio="none" aria-hidden="true">
          <path d="M 80 140 H 460 L 520 200 H 1120" stroke="#312e81" stroke-width="1" stroke-opacity="0.32" />
          <path d="M 120 490 H 380 L 440 430 H 980" stroke="#312e81" stroke-width="1" stroke-opacity="0.28" />
          <path d="M 80 140 H 460 L 520 200 H 1120" stroke="#ff5821" stroke-width="1.5" stroke-opacity="0.65" class="hero-trace-pulse" />
        </svg>

        <div class="container hero-container">
          <div class="hero-grid">
            <!-- Enhanced Left Copy Column -->
            <div class="hero-copy-col">
              <div>
                <div class="eyebrow-with-bar">
                  <span class="eyebrow-bar" aria-hidden="true"></span>
                  <p class="hero-eyebrow-text">
                    Unified Digital Engineering, AI &amp; Growth Partner
                  </p>
                </div>

                <h1 class="heading-xl heading-hero" style="color:#ffffff">
                  <span style="display:block">Engineering Is</span>
                  <span style="display:block;color:#eef2ff">Where We Start.</span>
                  <span class="hero-gradient-accent" style="margin-top:0.25rem">
                    <span class="hero-gradient-text">Not Where We Stop.</span>
                    <svg viewBox="0 0 380 10" fill="none" class="hero-underline-svg" aria-hidden="true">
                      <path
                        d="M2 7 C 100 2, 260 2, 378 6"
                        stroke="url(#heroUnderlineGrad)"
                        stroke-width="2.75"
                        stroke-linecap="round"
                      />
                      <defs>
                        <linearGradient id="heroUnderlineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stop-color="#ff750c" />
                          <stop offset="100%" stop-color="#ef192d" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </span>
                </h1>

                <p class="hero-subcopy">
                  We unite full-stack software engineering, practical AI automation, clear design systems, marketplace commerce, and technical SEO/AEO—so ambitious teams build once and scale everywhere.
                </p>

                <div class="hero-pillars">
                  <div>
                    <p class="hero-pillar-label">01 · BUILD</p>
                    <p class="hero-pillar-text">SaaS, Portals &amp; Cloud APIs</p>
                  </div>
                  <div>
                    <p class="hero-pillar-label">02 · AUTOMATE</p>
                    <p class="hero-pillar-text">RAG, OCR &amp; AI Workflows</p>
                  </div>
                  <div>
                    <p class="hero-pillar-label">03 · GROW</p>
                    <p class="hero-pillar-text">UI/UX, Commerce &amp; SEO/AEO</p>
                  </div>
                </div>

                <div class="hero-cta-row">
                  <a href="/services" data-nav="/services" class="digi-cta-gradient">
                    <span>Explore Capabilities</span>
                    ${ICONS.arrowRight('w-4 h-4')}
                  </a>
                  <button type="button" class="btn-outline-dark" data-open-discovery="">
                    Book a Discovery Call
                  </button>
                </div>
              </div>
            </div>

            <!-- Right Column: Unboxed Animated Robot in Place (Transparent Canvas) -->
            <div class="hero-visual-col">
              <div class="hero-robot-stage">
                <canvas
                  id="hero-robot-canvas"
                  class="hero-robot-canvas"
                  aria-label="Interactive animated DigiExcel robot mascot"
                ></canvas>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. WHO WE ARE + SINGLE-LINE JS CLIENT MARQUEE -->
      <section class="light-tint section-pad border-b-slate">
        <div class="container">
          <div class="grid-12 items-start">
            <div class="lg-span-5">
              <p class="eyebrow-mono">Who We Are</p>
              <h2 class="heading-lg">Technology built to solve real operational bottlenecks.</h2>
            </div>
            <div class="lg-span-7">
              <p class="body-copy">
                Founded in ${COMPANY_INFO.foundedYear} and headquartered in New Delhi, DigiExcel operates remote-first across global markets. We combine engineering discipline with applied AI, product design, marketplace execution, and search visibility under one accountable team.
              </p>
              <div style="margin-top:1.5rem">
                <a href="/about" data-nav="/about" class="link-coral">
                  <span>About Our Delivery Philosophy</span>
                  ${ICONS.arrowRight('w-4 h-4')}
                </a>
              </div>
            </div>
          </div>
        </div>

        ${renderClientMarqueeHtml()}
      </section>

      <!-- 3. INTERACTIVE 5-PRACTICE SHOWCASE -->
      <section class="bg-white section-pad border-b-slate">
        <div class="container">
          <div class="practice-section-head">
            <div>
              <p class="eyebrow-mono">What We Do</p>
              <h2 class="heading-lg">Five practices built to ship together.</h2>
            </div>
            <a href="/services" data-nav="/services" class="link-subtle">
              <span>Full Services Directory</span>
              ${ICONS.arrowRight('w-4 h-4')}
            </a>
          </div>

          <div class="practice-showcase-shell">
            <div class="practice-rail" data-practice-list>
              ${SERVICES.map((service, idx) => {
                const meta = PRACTICE_VISUALS[service.slug] || PRACTICE_VISUALS['product-engineering'];
                return `
                <button
                  type="button"
                  class="practice-tab-btn${idx === 0 ? ' is-active' : ''}"
                  data-practice-slug="${escapeHtml(service.slug)}"
                >
                  <div class="practice-tab-main">
                    <span class="practice-num">${escapeHtml(service.number)}</span>
                    <div class="practice-tab-copy">
                      <span class="practice-tab-title">${escapeHtml(service.title)}</span>
                      <span class="practice-tab-hint">${escapeHtml(meta.hint)}</span>
                    </div>
                  </div>
                  <span class="practice-arrow">${ICONS.arrowRight('w-4 h-4')}</span>
                </button>`;
              }).join('')}
            </div>

            <div class="practice-preview-panel" id="home-practice-preview">
              ${renderHomePracticeDetail(initialPractice)}
            </div>
          </div>
        </div>
      </section>

      <!-- 4. FEATURED WORK + VERIFIED TESTIMONIALS -->
      <section class="light-tint-2 section-pad border-b-slate">
        <div class="container">
          <div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:1.5rem;margin-bottom:3rem">
            <div style="max-width:40rem">
              <p class="eyebrow-mono">Selected Work</p>
              <h2 class="heading-lg">Delivered platforms and client outcomes.</h2>
            </div>
            <a href="/work" data-nav="/work" class="link-subtle">
              <span>Explore All Case Studies</span>
              ${ICONS.arrowRight('w-4 h-4')}
            </a>
          </div>

          <div class="grid-2" style="gap:2rem">
            ${featuredStudies
              .map(
                (cs) => `
              <a href="/work/${escapeHtml(cs.slug)}" data-nav="/work/${escapeHtml(cs.slug)}" class="case-card">
                <div>
                  ${renderEditorialImage(cs.image, `${cs.client} — ${cs.headline}`, 'aspect-16-10')}
                  <div class="case-card-body">
                    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.5rem 1rem;margin-bottom:0.75rem">
                      <span style="font-family:var(--font-mono);font-size:0.75rem;color:var(--coral-700);text-transform:uppercase;letter-spacing:0.06em">${escapeHtml(
                        cs.category
                      )}</span>
                      <span style="font-family:var(--font-mono);font-size:0.75rem;color:var(--slate-500)">${escapeHtml(
                        cs.client
                      )}</span>
                    </div>
                    <h3 class="case-card-title" style="font-size:1.25rem;font-weight:700;color:var(--slate-950);line-height:1.3">${escapeHtml(
                      cs.headline
                    )}</h3>
                    <p style="font-size:0.875rem;color:var(--slate-600);margin-top:0.75rem;line-height:1.65">${escapeHtml(
                      cs.summary
                    )}</p>
                  </div>
                </div>
                <div class="case-card-footer">
                  <div style="padding-top:1rem;border-top:1px solid var(--slate-100);display:flex;align-items:center;justify-content:space-between;font-size:0.75rem;font-weight:600;color:var(--slate-900)">
                    <span>Read Case Study</span>
                    <span style="color:var(--coral-700)">${ICONS.arrowUpRight('w-4 h-4')}</span>
                  </div>
                </div>
              </a>`
              )
              .join('')}
          </div>

          <div class="grid-2" style="gap:1.5rem;margin-top:3rem">
            ${TESTIMONIALS.map(
              (t) => `
              <div class="quote-card">
                <div>
                  <div style="color:var(--coral-500);margin-bottom:1rem">${ICONS.quote('w-5 h-5')}</div>
                  <p style="font-size:0.9375rem;color:var(--slate-800);line-height:1.65">“${escapeHtml(t.quote)}”</p>
                </div>
                <div style="margin-top:1.5rem;padding-top:1rem;border-top:1px solid var(--slate-100)">
                  <p style="font-family:var(--font-display);font-size:0.875rem;font-weight:700;color:var(--slate-950)">${escapeHtml(
                    t.author
                  )}</p>
                  <p style="font-size:0.75rem;color:var(--slate-500);margin-top:0.125rem">${escapeHtml(
                    t.role
                  )} · ${escapeHtml(t.organization)}</p>
                </div>
              </div>`
            ).join('')}
          </div>
        </div>
      </section>

      ${renderBottomCta()}
    </div>
  `;
}

const PRACTICE_VISUALS = {
  'product-engineering': {
    image: '/src/assets/images/engineering_blueprint_gold_1797312687387.jpg',
    hint: 'SaaS · Portals · APIs',
    takeaway: 'Scalable SaaS platforms, enterprise portals, and cloud APIs.',
  },
  'ai-automation': {
    image: '/src/assets/images/practice_ai_automation_1797493409312.jpg',
    hint: 'Agents · RAG · OCR',
    takeaway: 'Production AI agents, document workflows, and private RAG.',
  },
  'creative-studio': {
    image: '/src/assets/images/creative_studio_gold_1797311030243.jpg',
    hint: 'UI/UX · Design Systems',
    takeaway: 'Conversion-ready interfaces, design systems, and product visuals.',
  },
  'commerce-growth': {
    image: '/src/assets/images/practice_commerce_growth_1797493409003.jpg',
    hint: 'Marketplaces · A+ · Ads',
    takeaway: 'Marketplace storefronts, catalog ops, and profitable ad growth.',
  },
  'digital-growth-seo-aeo': {
    image: '/src/assets/images/practice_seo_aeo_1797493408933.jpg',
    hint: 'SEO · Schema · AEO',
    takeaway: 'Technical SEO, schema depth, and AI answer visibility.',
  },
};

function renderHomePracticeDetail(practice) {
  const visual = PRACTICE_VISUALS[practice.slug] || PRACTICE_VISUALS['product-engineering'];

  return `
    <div class="practice-stage-enter">
      <div class="practice-visual-stage" data-practice-stage>
        <img
          src="${escapeHtml(visual.image)}"
          alt="${escapeHtml(practice.title)}"
          class="practice-visual-img"
          loading="lazy"
          decoding="async"
          referrerpolicy="no-referrer"
        />
        <div class="practice-visual-scrim" aria-hidden="true"></div>
        <div class="practice-visual-grid" aria-hidden="true"></div>
        <div class="practice-scan-beam" aria-hidden="true"></div>

        <svg class="practice-orbit-svg" viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <circle cx="60" cy="60" r="46" stroke="rgba(199,210,254,0.22)" stroke-width="1" stroke-dasharray="4 6" class="practice-orbit-outer" />
          <circle cx="60" cy="60" r="30" stroke="rgba(255,88,33,0.45)" stroke-width="1.25" stroke-dasharray="14 8" class="practice-orbit-inner" />
          <circle cx="60" cy="14" r="3.2" fill="#ff5821" class="practice-orbit-node" />
          <circle cx="60" cy="60" r="4" fill="rgba(255,255,255,0.85)" />
        </svg>

        <div class="practice-stage-topline">
          <span class="practice-live-badge">
            <span class="practice-live-dot" aria-hidden="true"></span>
            <span>${escapeHtml(practice.number)} · ${escapeHtml(practice.shortTitle)}</span>
          </span>
          <span class="practice-stage-icon" aria-hidden="true">
            ${getServiceIcon(practice.slug, 'w-4 h-4')}
          </span>
        </div>
      </div>

      <div class="practice-stage-footer">
        <div class="practice-stage-copy">
          <h3 class="practice-stage-title">${escapeHtml(practice.title)}</h3>
          <p class="practice-stage-summary">${escapeHtml(visual.takeaway)}</p>
        </div>
        <div class="practice-stage-actions">
          <a
            href="/services/${escapeHtml(practice.slug)}"
            data-nav="/services/${escapeHtml(practice.slug)}"
            class="digi-cta-gradient practice-cta-btn"
          >
            <span>Explore</span>
            ${ICONS.arrowRight('w-4 h-4')}
          </a>
          <button
            type="button"
            class="btn-outline-dark practice-cta-btn"
            data-open-discovery="${escapeHtml(practice.title)}"
          >
            <span>Discuss Scope</span>
            ${ICONS.arrowUpRight('w-3-5 h-3-5')}
          </button>
        </div>
      </div>
    </div>
  `;
}

export function mountHomePage(container, navigate, prefersReducedMotion) {
  const cleanups = [];

  const streamCanvas = container.querySelector('#hero-stream-canvas');
  if (streamCanvas) {
    cleanups.push(initHeroDataStream(streamCanvas, prefersReducedMotion));
  }

  const robotCanvas = container.querySelector('#hero-robot-canvas');
  if (robotCanvas) {
    cleanups.push(initHeroRobot(robotCanvas, prefersReducedMotion));
  }

  cleanups.push(mountClientMarquee(container, navigate, prefersReducedMotion));

  const listEl = container.querySelector('[data-practice-list]');
  const previewEl = container.querySelector('#home-practice-preview');
  if (listEl && previewEl) {
    const onPracticeClick = (e) => {
      const btn = e.target.closest('[data-practice-slug]');
      if (!btn) return;
      const slug = btn.getAttribute('data-practice-slug');
      const practice = SERVICES.find((s) => s.slug === slug);
      if (!practice) return;

      listEl.querySelectorAll('[data-practice-slug]').forEach((el) => {
        el.classList.toggle('is-active', el === btn);
      });

      previewEl.innerHTML = renderHomePracticeDetail(practice);
    };
    listEl.addEventListener('click', onPracticeClick);
    cleanups.push(() => listEl.removeEventListener('click', onPracticeClick));

    if (!prefersReducedMotion) {
      const onPointerMove = (e) => {
        const stage = previewEl.querySelector('[data-practice-stage]');
        if (!stage) return;
        const rect = stage.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        stage.style.setProperty('--px', `${(x * -8).toFixed(2)}px`);
        stage.style.setProperty('--py', `${(y * -6).toFixed(2)}px`);
      };
      const onPointerLeave = () => {
        const stage = previewEl.querySelector('[data-practice-stage]');
        if (!stage) return;
        stage.style.setProperty('--px', '0px');
        stage.style.setProperty('--py', '0px');
      };
      previewEl.addEventListener('pointermove', onPointerMove);
      previewEl.addEventListener('pointerleave', onPointerLeave);
      cleanups.push(() => {
        previewEl.removeEventListener('pointermove', onPointerMove);
        previewEl.removeEventListener('pointerleave', onPointerLeave);
      });
    }
  }

  return () => cleanups.forEach((fn) => fn());
}

/* ==========================================================================
   2. SERVICES OVERVIEW PAGE (/services)
   ========================================================================== */
export function renderServicesOverviewPage() {
  const activeStack = TECH_STACK[0];
  return `
    <div class="page-enter">
      <section class="dark-bg architectural-grid-dark section-pad border-b-indigo">
        <div class="container">
          <p class="eyebrow-mono-dark">What We Do</p>
          <h1 class="heading-xl" style="color:#ffffff;max-width:48rem">
            Five specialised practices under one roof.
          </h1>
          <p class="lead-copy-dark">
            Start with one capability or combine Product Engineering, AI &amp; Automation, Creative Studio, Commerce Growth, and SEO &amp; AEO into an integrated roadmap.
          </p>
        </div>
      </section>

      <section class="bg-white section-pad border-b-slate">
        <div class="container">
          <div style="display:flex;flex-direction:column;gap:2rem">
            ${SERVICES.map(
              (s) => `
              <div class="card-soft card-pad-lg">
                <div class="grid-12 items-start">
                  <div class="lg-span-5">
                    <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:0.75rem">
                      <span style="font-family:var(--font-mono);font-size:0.75rem;color:var(--coral-700);font-weight:700">${escapeHtml(
                        s.number
                      )}</span>
                      <span style="color:var(--navy-900)">${getServiceIcon(s.slug, 'w-4 h-4')}</span>
                    </div>
                    <h2 class="heading-md">${escapeHtml(s.title)}</h2>
                    <p style="font-size:0.875rem;font-weight:600;color:var(--slate-800);margin-top:0.5rem">${escapeHtml(
                      s.tagline
                    )}</p>
                    <p class="body-copy" style="font-size:0.875rem;margin-top:0.75rem">${escapeHtml(
                      s.heroDescription
                    )}</p>
                    <div style="margin-top:1.5rem;display:flex;flex-wrap:wrap;gap:0.75rem">
                      <a href="/services/${escapeHtml(s.slug)}" data-nav="/services/${escapeHtml(
                s.slug
              )}" class="btn-navy">
                        <span>Explore ${escapeHtml(s.shortTitle)}</span>
                        ${ICONS.arrowRight('w-4 h-4')}
                      </a>
                      <button type="button" class="btn-outline-light" data-open-discovery="${escapeHtml(
                        s.title
                      )}">
                        Enquire
                      </button>
                    </div>
                  </div>
                  <div class="lg-span-7">
                    <p style="font-family:var(--font-mono);font-size:0.6875rem;color:var(--slate-500);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:0.75rem">
                      Core Deliverables
                    </p>
                    <div class="grid-sm-2" style="gap:0.75rem">
                      ${s.includes
                        .map(
                          (inc) => `
                        <div style="background:#ffffff;border:1px solid var(--slate-200);padding:0.875rem">
                          <h3 style="font-size:0.8125rem;font-weight:700;color:var(--slate-950)">${escapeHtml(
                            inc.title
                          )}</h3>
                          <p style="font-size:0.75rem;color:var(--slate-600);margin-top:0.375rem;line-height:1.55">${escapeHtml(
                            inc.description
                          )}</p>
                        </div>`
                        )
                        .join('')}
                    </div>
                  </div>
                </div>
              </div>`
            ).join('')}
          </div>
        </div>
      </section>

      <!-- Engagement Models -->
      <section class="light-tint section-pad border-b-slate">
        <div class="container">
          <div style="max-width:40rem;margin-bottom:2.5rem">
            <p class="eyebrow-mono">Engagement Models</p>
            <h2 class="heading-lg">Flexible ways to collaborate.</h2>
          </div>
          <div class="grid-4">
            ${ENGAGEMENT_MODELS.map(
              (m) => `
              <div class="card-frame" style="padding:1.5rem;display:flex;flex-direction:column;justify-content:space-between">
                <div>
                  <span style="font-family:var(--font-mono);font-size:0.75rem;color:var(--coral-700);font-weight:700">${escapeHtml(
                    m.number
                  )}</span>
                  <h3 style="font-size:1rem;font-weight:700;color:var(--slate-950);margin-top:0.75rem">${escapeHtml(
                    m.title
                  )}</h3>
                  <p style="font-size:0.8125rem;color:var(--slate-600);margin-top:0.625rem;line-height:1.6">${escapeHtml(
                    m.description
                  )}</p>
                </div>
                <div style="margin-top:1.25rem;padding-top:0.875rem;border-top:1px solid var(--slate-100)">
                  <p style="font-family:var(--font-mono);font-size:0.6875rem;color:var(--slate-500);text-transform:uppercase">Best For</p>
                  <p style="font-size:0.75rem;font-weight:500;color:var(--slate-800);margin-top:0.25rem;line-height:1.5">${escapeHtml(
                    m.bestFor
                  )}</p>
                </div>
              </div>`
            ).join('')}
          </div>
        </div>
      </section>

      <!-- Interactive Tech Stack -->
      <section class="bg-white section-pad">
        <div class="container">
          <div style="max-width:40rem;margin-bottom:2rem">
            <p class="eyebrow-mono">Technology Stack</p>
            <h2 class="heading-lg">Proven stacks across web, mobile, cloud, AI &amp; growth.</h2>
          </div>

          <div class="filter-bar" data-stack-tabs style="padding-bottom:1.5rem;margin-bottom:1.5rem">
            ${TECH_STACK.map(
              (group, idx) => `
              <button type="button" class="filter-btn${idx === 0 ? ' is-active' : ''}" data-stack-cat="${escapeHtml(
                group.category
              )}">
                ${escapeHtml(group.category)}
              </button>`
            ).join('')}
          </div>

          <div class="card-soft card-pad-lg" id="services-stack-panel">
            <div style="display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:1rem">
              <h3 class="heading-sm">${escapeHtml(activeStack.category)}</h3>
              <p style="font-size:0.8125rem;color:var(--slate-600)">${escapeHtml(activeStack.note)}</p>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:0.625rem;margin-top:1.25rem">
              ${activeStack.items
                .map((item) => `<span class="tag-chip-white" style="padding:0.5rem 0.875rem;font-weight:600">${escapeHtml(item)}</span>`)
                .join('')}
            </div>
          </div>
        </div>
      </section>

      ${renderBottomCta()}
    </div>
  `;
}

export function mountServicesOverviewPage(container) {
  const tabs = container.querySelector('[data-stack-tabs]');
  const panel = container.querySelector('#services-stack-panel');
  if (!tabs || !panel) return () => {};

  const onClick = (e) => {
    const btn = e.target.closest('[data-stack-cat]');
    if (!btn) return;
    const cat = btn.getAttribute('data-stack-cat');
    const group = TECH_STACK.find((g) => g.category === cat);
    if (!group) return;

    tabs.querySelectorAll('[data-stack-cat]').forEach((b) => {
      b.classList.toggle('is-active', b === btn);
    });

    panel.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:1rem">
        <h3 class="heading-sm">${escapeHtml(group.category)}</h3>
        <p style="font-size:0.8125rem;color:var(--slate-600)">${escapeHtml(group.note)}</p>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:0.625rem;margin-top:1.25rem">
        ${group.items
          .map((item) => `<span class="tag-chip-white" style="padding:0.5rem 0.875rem;font-weight:600">${escapeHtml(item)}</span>`)
          .join('')}
      </div>
    `;
  };

  tabs.addEventListener('click', onClick);
  return () => tabs.removeEventListener('click', onClick);
}

/* ==========================================================================
   3. SERVICE DETAIL PAGE (/services/:slug)
   ========================================================================== */
export function renderServiceDetailPage(slug) {
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return renderNotFoundPage();

  const relatedStudies = CASE_STUDIES.filter((cs) =>
    service.relatedCaseStudies.includes(cs.slug)
  );
  const siblings = SERVICES.filter((s) => s.slug !== service.slug);

  return `
    <div class="page-enter">
      <section class="dark-bg architectural-grid-dark section-pad-hero-sub border-b-indigo">
        <div class="container">
          <nav aria-label="Breadcrumb" style="display:flex;flex-wrap:wrap;align-items:center;gap:0.5rem;font-family:var(--font-mono);font-size:0.75rem;color:#c7d2fe;margin-bottom:1.5rem">
            <a href="/" data-nav="/" style="color:#c7d2fe">Home</a>
            <span aria-hidden="true">/</span>
            <a href="/services" data-nav="/services" style="color:#c7d2fe">What We Do</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page" style="color:#ffffff">${escapeHtml(service.shortTitle)}</span>
          </nav>

          <div class="grid-12 items-start">
            <div class="lg-span-8">
              <p class="eyebrow-mono-dark">Practice ${escapeHtml(service.number)}</p>
              <h1 class="heading-xl" style="color:#ffffff">${escapeHtml(service.title)}</h1>
              <p style="font-size:1.25rem;font-weight:600;color:#e0e7ff;margin-top:1rem">${escapeHtml(
                service.tagline
              )}</p>
              <p class="lead-copy-dark" style="margin-top:1rem">${escapeHtml(
                service.heroDescription
              )}</p>
            </div>
            <div class="lg-span-4" style="display:flex;justify-content:flex-start;padding-top:1rem">
              <button type="button" class="digi-cta-gradient" data-open-discovery="${escapeHtml(
                service.title
              )}">
                <span>Discuss ${escapeHtml(service.shortTitle)}</span>
                ${ICONS.arrowRight('w-4 h-4')}
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- Problem Statement + Interactive Practice Visualizer -->
      <section class="bg-white section-pad border-b-slate">
        <div class="container">
          <div class="grid-12 items-start">
            <div class="lg-span-5">
              <p class="eyebrow-mono">Perspective</p>
              <h2 class="heading-lg">${escapeHtml(service.problemStatement)}</h2>
              <p class="body-copy" style="margin-top:1rem">${escapeHtml(service.problemDetail)}</p>
              <div style="margin-top:1.75rem;padding-top:1.25rem;border-top:1px solid var(--slate-200)">
                <p style="font-family:var(--font-mono);font-size:0.6875rem;color:var(--slate-500);text-transform:uppercase;margin-bottom:0.75rem">
                  Core Tools &amp; Stack
                </p>
                <div style="display:flex;flex-wrap:wrap;gap:0.5rem">
                  ${service.technologies
                    .map((t) => `<span class="tag-chip">${escapeHtml(t)}</span>`)
                    .join('')}
                </div>
              </div>
            </div>

            <div class="lg-span-7">
              ${renderServiceVisualizer(service.slug)}
            </div>
          </div>
        </div>
      </section>

      <!-- What It Includes -->
      <section class="light-tint section-pad border-b-slate">
        <div class="container">
          <div style="max-width:40rem;margin-bottom:2.5rem">
            <p class="eyebrow-mono">Deliverables</p>
            <h2 class="heading-lg">What this practice covers.</h2>
          </div>

          <div class="grid-3">
            ${service.includes
              .map(
                (inc, i) => `
              <div class="card-frame" style="padding:1.5rem">
                <span style="font-family:var(--font-mono);font-size:0.75rem;color:var(--coral-700)">0${
                  i + 1
                }</span>
                <h3 style="font-size:1rem;font-weight:700;color:var(--slate-950);margin-top:0.75rem">${escapeHtml(
                  inc.title
                )}</h3>
                <p style="font-size:0.875rem;color:var(--slate-600);margin-top:0.625rem;line-height:1.6">${escapeHtml(
                  inc.description
                )}</p>
              </div>`
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- Use Cases & Engagement Fit -->
      <section class="bg-white section-pad border-b-slate">
        <div class="container">
          <div class="grid-12 items-start">
            <div class="lg-span-6">
              <p class="eyebrow-mono">Common Use Cases</p>
              <h2 class="heading-md" style="margin-bottom:1.5rem">Where teams bring us in.</h2>
              <div style="display:flex;flex-direction:column;gap:1rem">
                ${service.useCases
                  .map(
                    (uc) => `
                  <div class="card-soft" style="padding:1.25rem">
                    <h3 style="font-size:0.9375rem;font-weight:700;color:var(--slate-950)">${escapeHtml(
                      uc.title
                    )}</h3>
                    <p style="font-size:0.875rem;color:var(--slate-600);margin-top:0.375rem;line-height:1.6">${escapeHtml(
                      uc.context
                    )}</p>
                  </div>`
                  )
                  .join('')}
              </div>
            </div>

            <div class="lg-span-6">
              <p class="eyebrow-mono">Engagement Fit</p>
              <h2 class="heading-md" style="margin-bottom:1.5rem">How we structure delivery.</h2>
              <div style="display:flex;flex-direction:column;gap:1rem">
                ${service.engagementOptions
                  .map(
                    (opt) => `
                  <div class="card-frame" style="padding:1.25rem">
                    <h3 style="font-size:0.9375rem;font-weight:700;color:var(--navy-900)">${escapeHtml(
                      opt.title
                    )}</h3>
                    <p style="font-size:0.875rem;color:var(--slate-600);margin-top:0.375rem;line-height:1.6">${escapeHtml(
                      opt.description
                    )}</p>
                  </div>`
                  )
                  .join('')}
              </div>
            </div>
          </div>
        </div>
      </section>

      ${
        relatedStudies.length
          ? `
        <section class="light-tint section-pad border-b-slate">
          <div class="container">
            <p class="eyebrow-mono">Applied Evidence</p>
            <h2 class="heading-md" style="margin-bottom:2rem">Related Case Studies</h2>
            <div class="grid-2">
              ${relatedStudies
                .map(
                  (cs) => `
                <a href="/work/${escapeHtml(cs.slug)}" data-nav="/work/${escapeHtml(cs.slug)}" class="case-card" style="padding:1.5rem">
                  <div>
                    <span style="font-family:var(--font-mono);font-size:0.75rem;color:var(--coral-700)">${escapeHtml(
                      cs.client
                    )}</span>
                    <h3 class="case-card-title" style="font-size:1.125rem;font-weight:700;color:var(--slate-950);margin-top:0.375rem">${escapeHtml(
                      cs.headline
                    )}</h3>
                    <p style="font-size:0.875rem;color:var(--slate-600);margin-top:0.5rem;line-height:1.6">${escapeHtml(
                      cs.summary
                    )}</p>
                  </div>
                  <div style="margin-top:1.25rem;display:flex;align-items:center;gap:0.375rem;font-size:0.75rem;font-weight:600;color:var(--coral-700)">
                    <span>View Case Study</span>
                    ${ICONS.arrowRight('w-3-5 h-3-5')}
                  </div>
                </a>`
                )
                .join('')}
            </div>
          </div>
        </section>`
          : ''
      }

      <section class="bg-white section-pad-sm border-b-slate">
        <div class="container">
          <p class="eyebrow-mono">Connected Practices</p>
          <div class="grid-4" style="margin-top:1rem">
            ${siblings
              .map(
                (sib) => `
              <a href="/services/${escapeHtml(sib.slug)}" data-nav="/services/${escapeHtml(sib.slug)}" class="card-soft" style="padding:1rem">
                <span style="font-family:var(--font-mono);font-size:0.6875rem;color:var(--coral-700)">${escapeHtml(
                  sib.number
                )}</span>
                <p style="font-family:var(--font-display);font-size:0.875rem;font-weight:700;color:var(--slate-950);margin-top:0.25rem">${escapeHtml(
                  sib.shortTitle
                )}</p>
              </a>`
              )
              .join('')}
          </div>
        </div>
      </section>

      ${renderBottomCta({ preselectedService: service.title })}
    </div>
  `;
}

export function mountServiceDetailPage(container, slug) {
  return mountServiceVisualizer(container, slug);
}

/* ==========================================================================
   4. INDUSTRIES PAGE (/industries)
   ========================================================================== */
export function renderIndustriesPage() {
  return `
    <div class="page-enter">
      <section class="dark-bg architectural-grid-dark section-pad border-b-indigo">
        <div class="container">
          <p class="eyebrow-mono-dark">Industries</p>
          <h1 class="heading-xl" style="color:#ffffff;max-width:48rem">
            Domain context paired with repeatable engineering execution.
          </h1>
          <p class="lead-copy-dark">
            We partner with B2B technology firms, electronics brands, fintech platforms, marketplaces, and education providers to solve sector-specific bottlenecks.
          </p>
        </div>
      </section>

      <section class="bg-white section-pad">
        <div class="container">
          <div class="filter-bar" data-industry-filter>
            <button type="button" class="filter-btn is-active" data-cap="all">All Capabilities</button>
            ${SERVICES.map(
              (s) => `
              <button type="button" class="filter-btn" data-cap="${escapeHtml(s.slug)}">
                ${escapeHtml(s.shortTitle)}
              </button>`
            ).join('')}
          </div>

          <div class="grid-2" style="gap:2rem;margin-top:2.5rem" id="industries-grid">
            ${renderIndustryCards('all')}
          </div>
        </div>
      </section>

      ${renderBottomCta()}
    </div>
  `;
}

function renderIndustryCards(capSlug) {
  const list =
    capSlug === 'all'
      ? INDUSTRIES
      : INDUSTRIES.filter((ind) => ind.relevantCapabilities.includes(capSlug));

  return list
    .map(
      (ind, idx) => `
      <div class="card-soft card-pad-lg" style="display:flex;flex-direction:column;justify-content:space-between">
        <div>
          <span style="font-family:var(--font-mono);font-size:0.75rem;color:var(--coral-700)">0${
            idx + 1
          } · SECTOR</span>
          <h2 class="heading-md" style="margin-top:0.5rem">${escapeHtml(ind.name)}</h2>
          <p class="body-copy" style="font-size:0.9375rem;margin-top:0.75rem">${escapeHtml(
            ind.summary
          )}</p>

          <p style="font-family:var(--font-mono);font-size:0.6875rem;color:var(--slate-500);text-transform:uppercase;letter-spacing:0.06em;margin-top:1.5rem;margin-bottom:0.75rem">
            Common Operational Bottlenecks
          </p>
          <ul style="display:flex;flex-direction:column;gap:0.625rem">
            ${ind.challenges
              .map(
                (c) => `
              <li style="display:flex;align-items:flex-start;gap:0.5rem;font-size:0.875rem;color:var(--slate-700)">
                <span style="color:var(--coral-700);margin-top:2px">${ICONS.check('w-4 h-4')}</span>
                <span>${escapeHtml(c)}</span>
              </li>`
              )
              .join('')}
          </ul>
        </div>

        <div style="margin-top:1.75rem;padding-top:1.25rem;border-top:1px solid var(--slate-200)">
          <div style="display:flex;flex-wrap:wrap;gap:0.375rem;margin-bottom:0.875rem">
            ${ind.relevantCapabilities
              .map((slug) => {
                const svc = SERVICES.find((s) => s.slug === slug);
                return svc
                  ? `<a href="/services/${escapeHtml(svc.slug)}" data-nav="/services/${escapeHtml(
                      svc.slug
                    )}" class="tag-chip-white">${escapeHtml(svc.shortTitle)}</a>`
                  : '';
              })
              .join('')}
          </div>
          <p style="font-size:0.75rem;color:var(--slate-500)">${escapeHtml(ind.evidenceContext)}</p>
        </div>
      </div>`
    )
    .join('');
}

export function mountIndustriesPage(container) {
  const bar = container.querySelector('[data-industry-filter]');
  const grid = container.querySelector('#industries-grid');
  if (!bar || !grid) return () => {};

  const onClick = (e) => {
    const btn = e.target.closest('[data-cap]');
    if (!btn) return;
    const cap = btn.getAttribute('data-cap') || 'all';
    bar.querySelectorAll('[data-cap]').forEach((b) => {
      b.classList.toggle('is-active', b === btn);
    });
    grid.innerHTML = renderIndustryCards(cap);
  };

  bar.addEventListener('click', onClick);
  return () => bar.removeEventListener('click', onClick);
}

/* ==========================================================================
   5. WORK PAGE (/work)
   ========================================================================== */
export function renderWorkPage() {
  const categories = ['All', 'Product Engineering', 'AI & Automation', 'Digital Growth & Web'];

  return `
    <div class="page-enter">
      <section class="dark-bg architectural-grid-dark section-pad border-b-indigo">
        <div class="container">
          <p class="eyebrow-mono-dark">Our Work</p>
          <h1 class="heading-xl" style="color:#ffffff;max-width:48rem">
            Verified digital systems built for real operational teams.
          </h1>
          <p class="lead-copy-dark">
            Case studies across enterprise channel portals, AI identity verification, and searchable education platforms.
          </p>
        </div>
      </section>

      <section class="bg-white section-pad border-b-slate">
        <div class="container">
          <div class="filter-bar" data-work-filter>
            ${categories
              .map(
                (cat, idx) => `
              <button type="button" class="filter-btn${idx === 0 ? ' is-active' : ''}" data-work-cat="${escapeHtml(
                  cat
                )}">${escapeHtml(cat)}</button>`
              )
              .join('')}
          </div>

          <div class="grid-3" style="margin-top:2.5rem" id="work-studies-grid">
            ${renderWorkCards('All')}
          </div>
        </div>
      </section>

      <!-- Client Experience Roster -->
      <section class="light-tint section-pad">
        <div class="container">
          <div style="max-width:40rem;margin-bottom:2.5rem">
            <p class="eyebrow-mono">Client Roster</p>
            <h2 class="heading-lg">Organisations we have delivered for.</h2>
          </div>
          <div class="grid-4">
            ${CLIENT_MARKS.map(
              (c) => `
              <div class="card-frame" style="padding:1.25rem">
                <p style="font-family:var(--font-display);font-size:1rem;font-weight:700;color:var(--slate-950)">${escapeHtml(
                  c.name
                )}</p>
                <p style="font-size:0.75rem;color:var(--slate-500);margin-top:0.25rem">${escapeHtml(
                  c.sector
                )}</p>
              </div>`
            ).join('')}
          </div>
        </div>
      </section>

      ${renderBottomCta()}
    </div>
  `;
}

function renderWorkCards(category) {
  const list =
    category === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((cs) => cs.category === category);

  return list
    .map(
      (cs) => `
      <a href="/work/${escapeHtml(cs.slug)}" data-nav="/work/${escapeHtml(cs.slug)}" class="case-card">
        <div>
          ${renderEditorialImage(cs.image, `${cs.client} — ${cs.headline}`, 'aspect-16-10')}
          <div style="padding:1.5rem 1.5rem 0">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;margin-bottom:0.625rem">
              <span style="font-family:var(--font-mono);font-size:0.6875rem;color:var(--coral-700);text-transform:uppercase">${escapeHtml(
                cs.category
              )}</span>
              <span style="font-family:var(--font-mono);font-size:0.6875rem;color:var(--slate-500)">${escapeHtml(
                cs.client
              )}</span>
            </div>
            <h2 class="case-card-title" style="font-size:1.125rem;font-weight:700;color:var(--slate-950);line-height:1.35">${escapeHtml(
              cs.headline
            )}</h2>
            <p style="font-size:0.875rem;color:var(--slate-600);margin-top:0.625rem;line-height:1.6">${escapeHtml(
              cs.summary
            )}</p>
          </div>
        </div>
        <div style="padding:0 1.5rem 1.5rem;margin-top:1.25rem">
          <div style="padding-top:0.875rem;border-top:1px solid var(--slate-100);display:flex;align-items:center;justify-content:space-between;font-size:0.75rem;font-weight:600;color:var(--slate-900)">
            <span>View Full Case Study</span>
            <span style="color:var(--coral-700)">${ICONS.arrowRight('w-3-5 h-3-5')}</span>
          </div>
        </div>
      </a>`
    )
    .join('');
}

export function mountWorkPage(container) {
  const bar = container.querySelector('[data-work-filter]');
  const grid = container.querySelector('#work-studies-grid');
  if (!bar || !grid) return () => {};

  const onClick = (e) => {
    const btn = e.target.closest('[data-work-cat]');
    if (!btn) return;
    const cat = btn.getAttribute('data-work-cat') || 'All';
    bar.querySelectorAll('[data-work-cat]').forEach((b) => {
      b.classList.toggle('is-active', b === btn);
    });
    grid.innerHTML = renderWorkCards(cat);
  };

  bar.addEventListener('click', onClick);
  return () => bar.removeEventListener('click', onClick);
}

/* ==========================================================================
   6. CASE STUDY DETAIL PAGE (/work/:slug)
   ========================================================================== */
export function renderCaseStudyDetailPage(slug) {
  const study = CASE_STUDIES.find((cs) => cs.slug === slug);
  if (!study) return renderNotFoundPage();

  const others = CASE_STUDIES.filter((cs) => cs.slug !== study.slug);

  return `
    <div class="page-enter">
      <section class="dark-bg architectural-grid-dark section-pad-hero-sub border-b-indigo">
        <div class="container">
          <nav aria-label="Breadcrumb" style="display:flex;flex-wrap:wrap;align-items:center;gap:0.5rem;font-family:var(--font-mono);font-size:0.75rem;color:#c7d2fe;margin-bottom:1.5rem">
            <a href="/" data-nav="/" style="color:#c7d2fe">Home</a>
            <span aria-hidden="true">/</span>
            <a href="/work" data-nav="/work" style="color:#c7d2fe">Our Work</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page" style="color:#ffffff">${escapeHtml(study.client)}</span>
          </nav>

          <div class="grid-12 items-center grid-gap-lg">
            <div class="lg-span-7">
              <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.75rem;margin-bottom:1rem">
                <span style="font-family:var(--font-mono);font-size:0.75rem;color:var(--coral-400);text-transform:uppercase">${escapeHtml(
                  study.category
                )}</span>
                <span style="color:#4338ca" aria-hidden="true">/</span>
                <span style="font-family:var(--font-mono);font-size:0.75rem;color:#c7d2fe">${escapeHtml(
                  study.client
                )}</span>
              </div>
              <h1 class="heading-xl" style="color:#ffffff">${escapeHtml(study.headline)}</h1>
              <p class="lead-copy-dark">${escapeHtml(study.summary)}</p>
              <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-top:1.5rem">
                ${study.capabilities
                  .map((cap) => `<span class="tag-chip-dark">${escapeHtml(cap)}</span>`)
                  .join('')}
              </div>
            </div>

            <div class="lg-span-5">
              ${renderEditorialImage(study.image, `${study.client} — ${study.headline}`, 'aspect-4-3')}
            </div>
          </div>
        </div>
      </section>

      <!-- Verified Scope Strip -->
      <section class="light-tint section-pad-sm border-b-slate">
        <div class="container">
          <div class="grid-4">
            ${study.verifiedScope
              .map(
                (item) => `
              <div class="card-frame" style="padding:1rem">
                <p style="font-family:var(--font-mono);font-size:0.6875rem;color:var(--slate-500);text-transform:uppercase">${escapeHtml(
                  item.label
                )}</p>
                <p style="font-family:var(--font-display);font-size:1.125rem;font-weight:700;color:var(--slate-950);margin-top:0.25rem">${escapeHtml(
                  item.value
                )}</p>
              </div>`
              )
              .join('')}
          </div>
          <p style="font-size:0.75rem;color:var(--slate-500);margin-top:1rem">${escapeHtml(
            study.scopeNote
          )}</p>
        </div>
      </section>

      <!-- Challenge, Approach, Solution -->
      <section class="bg-white section-pad border-b-slate">
        <div class="container">
          <div class="grid-3" style="gap:2.5rem">
            <div>
              <p class="eyebrow-mono">01 · The Challenge</p>
              <h2 class="heading-sm" style="margin-bottom:0.75rem">Operational Friction</h2>
              <p class="body-copy" style="font-size:0.875rem">${escapeHtml(study.challenge)}</p>
            </div>
            <div>
              <p class="eyebrow-mono">02 · Our Approach</p>
              <h2 class="heading-sm" style="margin-bottom:0.75rem">Architectural Strategy</h2>
              <p class="body-copy" style="font-size:0.875rem">${escapeHtml(study.approach)}</p>
            </div>
            <div>
              <p class="eyebrow-mono">03 · Solution Delivered</p>
              <h2 class="heading-sm" style="margin-bottom:0.75rem">Production Outcome</h2>
              <p class="body-copy" style="font-size:0.875rem">${escapeHtml(
                study.solutionDelivered
              )}</p>
            </div>
          </div>

          ${
            study.comparison
              ? `
            <div style="margin-top:4rem;padding-top:3rem;border-top:1px solid var(--slate-200)">
              <p class="eyebrow-mono">Operational Shift</p>
              <h2 class="heading-md" style="margin-bottom:1.5rem">Before vs. Centralised Platform</h2>
              <div class="grid-2">
                <div class="card-soft" style="padding:1.5rem">
                  <p style="font-family:var(--font-mono);font-size:0.75rem;color:var(--slate-500);text-transform:uppercase;margin-bottom:1rem">Before</p>
                  <ul style="display:flex;flex-direction:column;gap:0.625rem">
                    ${study.comparison.traditional
                      .map(
                        (item) => `<li style="display:flex;align-items:flex-start;gap:0.5rem;font-size:0.875rem;color:var(--slate-700)">
                          <span style="color:var(--slate-400)">—</span>
                          <span>${escapeHtml(item)}</span>
                        </li>`
                      )
                      .join('')}
                  </ul>
                </div>
                <div class="card-frame" style="padding:1.5rem;border-color:var(--navy-900);background:rgba(247,250,251,0.5)">
                  <p style="font-family:var(--font-mono);font-size:0.75rem;color:var(--coral-700);text-transform:uppercase;margin-bottom:1rem">After DigiExcel Platform</p>
                  <ul style="display:flex;flex-direction:column;gap:0.625rem">
                    ${study.comparison.digital
                      .map(
                        (item) => `<li style="display:flex;align-items:flex-start;gap:0.5rem;font-size:0.875rem;color:var(--slate-900);font-weight:500">
                          <span style="color:var(--coral-700);margin-top:2px">${ICONS.check('w-4 h-4')}</span>
                          <span>${escapeHtml(item)}</span>
                        </li>`
                      )
                      .join('')}
                  </ul>
                </div>
              </div>
            </div>`
              : ''
          }
        </div>
      </section>

      ${
        study.architectureLayers || study.workflowSteps
          ? `
        <section class="dark-bg architectural-grid-dark section-pad border-b-indigo">
          <div class="container">
            ${
              study.architectureLayers
                ? `
              <div style="margin-bottom:${study.workflowSteps ? '3.5rem' : '0'}">
                <p class="eyebrow-mono-dark">System Architecture</p>
                <h2 class="heading-md" style="color:#ffffff;margin-bottom:1.5rem">Multi-Layer Design</h2>
                <div class="grid-4">
                  ${study.architectureLayers
                    .map(
                      (layer) => `
                    <div style="background:rgba(15,3,102,0.75);border:1px solid #312e81;padding:1.25rem">
                      <p style="font-family:var(--font-mono);font-size:0.75rem;color:var(--coral-400);margin-bottom:0.75rem">${escapeHtml(
                        layer.layer
                      )}</p>
                      <ul style="display:flex;flex-direction:column;gap:0.5rem">
                        ${layer.items
                          .map((i) => `<li style="font-size:0.875rem;color:#e0e7ff">• ${escapeHtml(i)}</li>`)
                          .join('')}
                      </ul>
                    </div>`
                    )
                    .join('')}
                </div>
              </div>`
                : ''
            }

            ${
              study.workflowSteps
                ? `
              <div>
                <p class="eyebrow-mono-dark">End-to-End Flow</p>
                <h2 class="heading-md" style="color:#ffffff;margin-bottom:1.5rem">Lifecycle Execution</h2>
                <div class="grid-3">
                  ${study.workflowSteps
                    .map(
                      (ws) => `
                    <div style="background:rgba(15,3,102,0.65);border:1px solid #312e81;padding:1.25rem">
                      <span style="font-family:var(--font-mono);font-size:0.75rem;color:var(--coral-400)">${escapeHtml(
                        ws.step
                      )}</span>
                      <h3 style="font-size:1rem;font-weight:700;color:#ffffff;margin-top:0.375rem">${escapeHtml(
                        ws.title
                      )}</h3>
                      <p style="font-size:0.8125rem;color:#c7d2fe;margin-top:0.375rem;line-height:1.6">${escapeHtml(
                        ws.detail
                      )}</p>
                    </div>`
                    )
                    .join('')}
                </div>
              </div>`
                : ''
            }
          </div>
        </section>`
          : ''
      }

      <!-- Key Features & Stack -->
      <section class="bg-white section-pad border-b-slate">
        <div class="container">
          <div class="grid-12 items-start">
            <div class="lg-span-8">
              <p class="eyebrow-mono">Key Capabilities Delivered</p>
              <h2 class="heading-md" style="margin-bottom:1.5rem">Functional Scope</h2>
              <div class="grid-sm-2">
                ${study.keyFeatures
                  .map(
                    (f) => `
                  <div class="card-soft" style="padding:1rem;display:flex;align-items:flex-start;gap:0.625rem">
                    <span style="color:var(--coral-700);margin-top:2px">${ICONS.check('w-4 h-4')}</span>
                    <span style="font-size:0.875rem;color:var(--slate-800)">${escapeHtml(f)}</span>
                  </div>`
                  )
                  .join('')}
              </div>
            </div>
            <div class="lg-span-4">
              <p class="eyebrow-mono">Technology Stack</p>
              <h2 class="heading-md" style="margin-bottom:1.5rem">Tools Used</h2>
              <div style="display:flex;flex-wrap:wrap;gap:0.5rem">
                ${study.technologies
                  .map((t) => `<span class="tag-chip">${escapeHtml(t)}</span>`)
                  .join('')}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- More Work -->
      <section class="light-tint section-pad-sm border-b-slate">
        <div class="container">
          <p class="eyebrow-mono">More Case Studies</p>
          <div class="grid-2" style="margin-top:1rem">
            ${others
              .map(
                (cs) => `
              <a href="/work/${escapeHtml(cs.slug)}" data-nav="/work/${escapeHtml(cs.slug)}" class="case-card" style="padding:1.5rem">
                <div>
                  <span style="font-family:var(--font-mono);font-size:0.75rem;color:var(--coral-700)">${escapeHtml(
                    cs.client
                  )}</span>
                  <h3 class="case-card-title" style="font-size:1.125rem;font-weight:700;color:var(--slate-950);margin-top:0.25rem">${escapeHtml(
                    cs.headline
                  )}</h3>
                </div>
                <div style="margin-top:1rem;font-size:0.75rem;font-weight:600;color:var(--coral-700);display:flex;align-items:center;gap:0.25rem">
                  <span>Inspect Project</span>
                  ${ICONS.arrowRight('w-3-5 h-3-5')}
                </div>
              </a>`
              )
              .join('')}
          </div>
        </div>
      </section>

      ${renderBottomCta()}
    </div>
  `;
}

/* ==========================================================================
   7. ABOUT PAGE (/about)
   ========================================================================== */
export function renderAboutPage() {
  const initialStage = HOMEPAGE_PROCESS_FLOW[0];

  return `
    <div class="page-enter">
      <section class="dark-bg architectural-grid-dark section-pad border-b-indigo">
        <div class="container">
          <p class="eyebrow-mono-dark">About DigiExcel</p>
          <h1 class="heading-xl" style="color:#ffffff;max-width:48rem">
            Engineering-led digital partner built for practical impact.
          </h1>
          <p class="lead-copy-dark">
            Founded in ${COMPANY_INFO.foundedYear} in New Delhi, ${escapeHtml(
              COMPANY_INFO.legalName
            )} brings software architecture, practical AI, UI/UX design, marketplace growth, and search visibility together under one accountable roof.
          </p>
        </div>
      </section>

      <!-- Architectural Foundation -->
      <section class="bg-white section-pad border-b-slate">
        <div class="container">
          <div class="grid-12 items-center grid-gap-lg">
            <div class="lg-span-6">
              <p class="eyebrow-mono">Our Evolution</p>
              <h2 class="heading-lg">Why we connect engineering with AI and growth.</h2>
              <p class="body-copy" style="margin-top:1rem">
                Most businesses are forced to stitch together separate software agencies, design freelancers, AI experimenters, and SEO vendors. Hand-offs break down, technical debt piles up, and nobody owns the whole operational outcome.
              </p>
              <p class="body-copy" style="margin-top:1rem">
                DigiExcel evolved from business process management into a multidisciplinary digital engineering partner—so architecture, user clarity, automation, and commercial visibility move together cleanly.
              </p>
            </div>
            <div class="lg-span-6">
              ${renderEditorialImage(
                '/src/assets/images/about_architecture_gold_1797312687502.jpg',
                'DigiExcel engineering architecture workspace',
                'aspect-16-10'
              )}
            </div>
          </div>
        </div>
      </section>

      <!-- Why DigiExcel -->
      <section class="light-tint section-pad border-b-slate">
        <div class="container">
          <div style="max-width:40rem;margin-bottom:2.5rem">
            <p class="eyebrow-mono">Principles</p>
            <h2 class="heading-lg">Why organisations choose DigiExcel.</h2>
          </div>
          <div class="grid-3">
            ${WHY_DIGIEXCEL.map(
              (item) => `
              <div class="card-frame card-pad-lg">
                <span style="font-family:var(--font-mono);font-size:0.75rem;color:var(--coral-700);font-weight:700">${escapeHtml(
                  item.number
                )}</span>
                <h3 style="font-size:1.0625rem;font-weight:700;color:var(--slate-950);margin-top:0.75rem">${escapeHtml(
                  item.title
                )}</h3>
                <p style="font-size:0.875rem;color:var(--slate-600);margin-top:0.625rem;line-height:1.6">${escapeHtml(
                  item.description
                )}</p>
              </div>`
            ).join('')}
          </div>
        </div>
      </section>

      <!-- Interactive 6-Stage Delivery Pipeline -->
      <section class="dark-bg architectural-grid-dark section-pad border-b-indigo">
        <div class="container">
          <div style="max-width:40rem;margin-bottom:2.5rem">
            <p class="eyebrow-mono-dark">Delivery Process</p>
            <h2 class="heading-lg" style="color:#ffffff">From discovery to sustained scale.</h2>
          </div>

          <div class="grid-process-6" data-about-process>
            ${HOMEPAGE_PROCESS_FLOW.map(
              (p, idx) => `
              <button type="button" class="process-step-btn${idx === 0 ? ' is-active' : ''}" data-step-code="${escapeHtml(
                p.step
              )}">
                <span style="font-family:var(--font-mono);font-size:0.75rem;display:block;opacity:0.85">${escapeHtml(
                  p.step
                )}</span>
                <span style="font-family:var(--font-display);font-size:0.9375rem;font-weight:700;display:block;margin-top:0.25rem">${escapeHtml(
                  p.title
                )}</span>
              </button>`
            ).join('')}
          </div>

          <div id="about-process-detail" class="card-pad-lg" style="margin-top:1.5rem;background:rgba(15,3,102,0.75);border:1px solid #312e81">
            <p style="font-family:var(--font-mono);font-size:0.75rem;color:var(--coral-400)">
              STAGE ${escapeHtml(initialStage.step)} · ${escapeHtml(initialStage.title.toUpperCase())}
            </p>
            <p style="font-size:1rem;color:#eef2ff;margin-top:0.5rem;line-height:1.65">${escapeHtml(
              initialStage.detail
            )}</p>
          </div>
        </div>
      </section>

      <!-- Quality & Global Delivery -->
      <section class="bg-white section-pad">
        <div class="container">
          <div class="grid-2">
            <div class="card-soft card-pad-lg">
              <div style="color:var(--coral-700);margin-bottom:0.75rem">${ICONS.shieldCheck('w-6 h-6')}</div>
              <h3 class="heading-sm">Quality Discipline: PDCA &amp; FMA</h3>
              <div style="display:flex;flex-direction:column;gap:1rem;margin-top:1.25rem">
                ${COMPANY_INFO.qualityMethodology
                  .map(
                    (qm) => `
                  <div>
                    <p style="font-size:0.875rem;font-weight:700;color:var(--slate-950)">${escapeHtml(
                      qm.name
                    )}</p>
                    <p style="font-size:0.8125rem;color:var(--slate-600);margin-top:0.25rem;line-height:1.6">${escapeHtml(
                      qm.detail
                    )}</p>
                  </div>`
                  )
                  .join('')}
              </div>
            </div>

            <div class="card-soft card-pad-lg">
              <div style="color:var(--navy-900);margin-bottom:0.75rem">${ICONS.globe('w-6 h-6')}</div>
              <h3 class="heading-sm">Headquartered in New Delhi · Remote-First Globally</h3>
              <p class="body-copy" style="font-size:0.875rem;margin-top:0.75rem">
                ${escapeHtml(COMPANY_INFO.headquarters)}
              </p>
              <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-top:1.25rem">
                ${COMPANY_INFO.markets
                  .map((m) => `<span class="tag-chip-white">${escapeHtml(m)}</span>`)
                  .join('')}
              </div>
            </div>
          </div>
        </div>
      </section>

      ${renderBottomCta()}
    </div>
  `;
}

export function mountAboutPage(container) {
  const bar = container.querySelector('[data-about-process]');
  const detail = container.querySelector('#about-process-detail');
  if (!bar || !detail) return () => {};

  const onClick = (e) => {
    const btn = e.target.closest('[data-step-code]');
    if (!btn) return;
    const code = btn.getAttribute('data-step-code');
    const stage = HOMEPAGE_PROCESS_FLOW.find((p) => p.step === code);
    if (!stage) return;

    bar.querySelectorAll('[data-step-code]').forEach((b) => {
      b.classList.toggle('is-active', b === btn);
    });

    detail.innerHTML = `
      <p style="font-family:var(--font-mono);font-size:0.75rem;color:var(--coral-400)">
        STAGE ${escapeHtml(stage.step)} · ${escapeHtml(stage.title.toUpperCase())}
      </p>
      <p style="font-size:1rem;color:#eef2ff;margin-top:0.5rem;line-height:1.65">${escapeHtml(
        stage.detail
      )}</p>
    `;
  };

  bar.addEventListener('click', onClick);
  return () => bar.removeEventListener('click', onClick);
}

/* ==========================================================================
   8. INSIGHTS PAGE (/insights)
   ========================================================================== */
export function renderInsightsPage() {
  return `
    <div class="page-enter">
      <section class="dark-bg architectural-grid-dark section-pad border-b-indigo">
        <div class="container">
          <p class="eyebrow-mono-dark">Insights &amp; Knowledge Base</p>
          <h1 class="heading-xl" style="color:#ffffff;max-width:48rem">
            Architecture notes, applied AI guides, and technical growth briefs.
          </h1>
          <p class="lead-copy-dark">
            Practical documentation from our engineering, AI, creative, commerce, and search teams—focused on operational clarity rather than filler content.
          </p>
        </div>
      </section>

      <section class="bg-white section-pad">
        <div class="container">
          <div class="filter-bar" data-insights-filter>
            ${INSIGHTS_CATEGORIES.map(
              (cat, idx) => `
              <button type="button" class="filter-btn${idx === 0 ? ' is-active' : ''}" data-insight-cat="${escapeHtml(
                cat
              )}">${escapeHtml(cat)}</button>`
            ).join('')}
          </div>

          <div id="insights-content" style="margin-top:2.5rem">
            ${renderInsightsList('All Topics')}
          </div>
        </div>
      </section>

      ${renderBottomCta()}
    </div>
  `;
}

function renderInsightsList(category) {
  const filtered =
    category === 'All Topics'
      ? INSIGHTS_UPCOMING
      : INSIGHTS_UPCOMING.filter((item) => item.category === category);

  if (filtered.length === 0) {
    return `
      <div class="card-soft card-pad-lg" style="text-align:center">
        <p style="font-family:var(--font-mono);font-size:0.75rem;color:var(--coral-700);text-transform:uppercase">
          ${escapeHtml(category)}
        </p>
        <h2 class="heading-md" style="margin-top:0.5rem">Editorial drafts in progress for this track.</h2>
        <p class="body-copy" style="max-width:34rem;margin:0.75rem auto 1.5rem">
          Our specialists regularly share tailored technical briefings directly during discovery calls.
        </p>
        <button type="button" class="btn-primary" data-open-discovery="${escapeHtml(category)}">
          Request Topic Briefing
        </button>
      </div>
    `;
  }

  return `
    <div class="grid-3">
      ${filtered
        .map(
          (item) => `
        <div class="card-soft card-pad-lg" style="display:flex;flex-direction:column;justify-content:space-between">
          <div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;margin-bottom:0.75rem">
              <span style="font-family:var(--font-mono);font-size:0.6875rem;color:var(--coral-700)">${escapeHtml(
                item.category
              )}</span>
              <span style="font-family:var(--font-mono);font-size:0.6875rem;color:var(--slate-500)">Draft</span>
            </div>
            <h2 style="font-size:1.125rem;font-weight:700;color:var(--slate-950);line-height:1.35">${escapeHtml(
              item.title
            )}</h2>
            <p style="font-size:0.875rem;color:var(--slate-600);margin-top:0.75rem;line-height:1.6">${escapeHtml(
              item.summary
            )}</p>
          </div>
          <div style="margin-top:1.5rem;padding-top:1rem;border-top:1px solid var(--slate-200)">
            <button type="button" class="link-coral" data-view-brief="${escapeHtml(item.slug)}">
              <span>Inspect Brief Outline</span>
              ${ICONS.arrowRight('w-3-5 h-3-5')}
            </button>
          </div>
        </div>`
        )
        .join('')}
    </div>
  `;
}

export function mountInsightsPage(container) {
  const filterBar = container.querySelector('[data-insights-filter]');
  const content = container.querySelector('#insights-content');
  if (!filterBar || !content) return () => {};

  const onFilterClick = (e) => {
    const btn = e.target.closest('[data-insight-cat]');
    if (!btn) return;
    const cat = btn.getAttribute('data-insight-cat') || 'All Topics';
    filterBar.querySelectorAll('[data-insight-cat]').forEach((b) => {
      b.classList.toggle('is-active', b === btn);
    });
    content.innerHTML = renderInsightsList(cat);
  };

  const onContentClick = (e) => {
    const briefBtn = e.target.closest('[data-view-brief]');
    if (briefBtn) {
      const slug = briefBtn.getAttribute('data-view-brief');
      const brief = INSIGHTS_UPCOMING.find((x) => x.slug === slug);
      if (!brief) return;
      content.innerHTML = `
        <div class="card-frame card-pad-lg" style="max-width:48rem">
          <button type="button" class="back-link-light" data-back-insights style="margin-bottom:1.25rem">
            ${ICONS.arrowLeft('w-3-5 h-3-5')}
            <span>Back to All Briefs</span>
          </button>
          <p style="font-family:var(--font-mono);font-size:0.75rem;color:var(--coral-700)">${escapeHtml(
            brief.category
          )} · ${escapeHtml(brief.status)}</p>
          <h2 class="heading-md" style="margin-top:0.5rem">${escapeHtml(brief.title)}</h2>
          <p class="body-copy" style="margin-top:0.75rem">${escapeHtml(brief.summary)}</p>
          <div style="margin-top:1.75rem;padding-top:1.25rem;border-top:1px solid var(--slate-200)">
            <p style="font-family:var(--font-mono);font-size:0.6875rem;color:var(--slate-500);text-transform:uppercase;margin-bottom:0.75rem">Planned Outline</p>
            <ul style="display:flex;flex-direction:column;gap:0.625rem">
              ${brief.outline
                .map(
                  (line, i) => `
                <li style="display:flex;align-items:flex-start;gap:0.625rem;font-size:0.875rem;color:var(--slate-800)">
                  <span style="font-family:var(--font-mono);font-size:0.75rem;color:var(--coral-700)">0${
                    i + 1
                  }</span>
                  <span>${escapeHtml(line)}</span>
                </li>`
                )
                .join('')}
            </ul>
          </div>
          <div style="margin-top:1.75rem">
            <button type="button" class="btn-primary" data-open-discovery="${escapeHtml(brief.category)}">
              Discuss This Topic With Our Team
            </button>
          </div>
        </div>
      `;
      return;
    }

    if (e.target.closest('[data-back-insights]')) {
      const activeBtn = filterBar.querySelector('.filter-btn.is-active');
      const cat = activeBtn?.getAttribute('data-insight-cat') || 'All Topics';
      content.innerHTML = renderInsightsList(cat);
    }
  };

  filterBar.addEventListener('click', onFilterClick);
  content.addEventListener('click', onContentClick);
  return () => {
    filterBar.removeEventListener('click', onFilterClick);
    content.removeEventListener('click', onContentClick);
  };
}

/* ==========================================================================
   9. CONTACT PAGE (/contact)
   ========================================================================== */
export const CONTACT_FAQS = [
  {
    q: 'How does DigiExcel typically begin a new engagement?',
    a: 'We start with a focused discovery call to review your technical or commercial goals, existing architecture, and constraints—then share a clear milestone plan and scope.',
  },
  {
    q: 'Can you modernise an existing platform instead of rebuilding from scratch?',
    a: 'Yes. We regularly audit working systems, untangle API or database bottlenecks, and introduce modern workflows or AI automation incrementally without disrupting operations.',
  },
  {
    q: 'What time zones and regions do you support?',
    a: 'Headquartered in New Delhi, we operate remote-first across India, the United States, UAE, UK, Canada, Singapore, and Australia with overlapping sprint communication windows.',
  },
  {
    q: 'Can we start with one service and expand later?',
    a: 'Yes. Clients often start with a single MVP build, AI workflow PoC, marketplace audit, or technical SEO overhaul before expanding into multi-practice partnerships.',
  },
];

export function renderContactPage() {
  return `
    <div class="page-enter">
      <section class="dark-bg architectural-grid-dark section-pad border-b-indigo">
        <div class="container">
          <p class="eyebrow-mono-dark">Contact &amp; Discovery</p>
          <h1 class="heading-xl" style="color:#ffffff;max-width:48rem">
            Let’s build something clear, reliable, and scalable.
          </h1>
          <p class="lead-copy-dark">
            Share your project brief or book a discovery session directly with our engineering and growth leads.
          </p>
        </div>
      </section>

      <section id="enquiry" class="bg-white section-pad border-b-slate">
        <div class="container">
          <div class="grid-12 items-start grid-gap-lg">
            <div class="lg-span-5">
              <p class="eyebrow-mono">Direct Channels</p>
              <h2 class="heading-md">Talk to our team.</h2>
              <p class="body-copy" style="font-size:0.875rem;margin-top:0.75rem">
                Every enquiry is reviewed directly by our delivery leads—no automated generic sales scripts.
              </p>

              <div style="display:flex;flex-direction:column;gap:1.25rem;margin-top:2rem;padding:1.5rem;border:1px solid var(--slate-200);background:var(--surface-tint)">
                <div style="display:flex;align-items:flex-start;gap:0.75rem">
                  <span style="color:var(--coral-700);margin-top:2px">${ICONS.mail('w-4 h-4')}</span>
                  <div>
                    <p style="font-family:var(--font-mono);font-size:0.6875rem;color:var(--slate-500);text-transform:uppercase">Email</p>
                    <a href="mailto:${escapeHtml(COMPANY_INFO.email)}" style="font-size:0.875rem;font-weight:600;color:var(--slate-950)">${escapeHtml(
                      COMPANY_INFO.email
                    )}</a>
                  </div>
                </div>
                <div style="display:flex;align-items:flex-start;gap:0.75rem">
                  <span style="color:var(--coral-700);margin-top:2px">${ICONS.phone('w-4 h-4')}</span>
                  <div>
                    <p style="font-family:var(--font-mono);font-size:0.6875rem;color:var(--slate-500);text-transform:uppercase">Phone</p>
                    <a href="${escapeHtml(COMPANY_INFO.phoneHref)}" style="font-size:0.875rem;font-weight:600;color:var(--slate-950)">${escapeHtml(
                      COMPANY_INFO.phone
                    )}</a>
                  </div>
                </div>
                <div style="display:flex;align-items:flex-start;gap:0.75rem">
                  <span style="color:var(--coral-700);margin-top:2px">${ICONS.mapPin('w-4 h-4')}</span>
                  <div>
                    <p style="font-family:var(--font-mono);font-size:0.6875rem;color:var(--slate-500);text-transform:uppercase">Office</p>
                    <p style="font-size:0.8125rem;color:var(--slate-700);line-height:1.55">${escapeHtml(
                      COMPANY_INFO.headquarters
                    )}</p>
                  </div>
                </div>
              </div>
            </div>

            <div class="lg-span-7">
              <div class="card-frame card-pad-lg">
                <p class="eyebrow-mono">Project Enquiry</p>
                <h2 class="heading-md" style="margin-bottom:1.5rem">Send a project brief</h2>
                ${renderEnquiryForm({ source: 'contact-page', compact: false })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- FAQ Accordion -->
      <section class="light-tint section-pad">
        <div class="container container-narrow">
          <div style="margin-bottom:2rem">
            <p class="eyebrow-mono">Common Questions</p>
            <h2 class="heading-lg">Before we meet.</h2>
          </div>

          <div style="display:flex;flex-direction:column;gap:0.75rem" data-faq-list>
            ${CONTACT_FAQS.map(
              (faq, idx) => `
              <div class="accordion-item">
                <button type="button" class="accordion-btn" data-faq-idx="${idx}" aria-expanded="${
                idx === 0 ? 'true' : 'false'
              }">
                  <span>${escapeHtml(faq.q)}</span>
                  <span class="faq-chevron" style="color:var(--slate-500);transform:${
                    idx === 0 ? 'rotate(180deg)' : 'rotate(0deg)'
                  };transition:transform 150ms ease">${ICONS.chevronDown('w-4 h-4')}</span>
                </button>
                <div class="accordion-body${idx === 0 ? '' : ' hidden'}" data-faq-panel="${idx}">
                  ${escapeHtml(faq.a)}
                </div>
              </div>`
            ).join('')}
          </div>
        </div>
      </section>
    </div>
  `;
}

export function mountContactPage(container) {
  const cleanEnquiry = mountEnquiryForm(container);
  const faqList = container.querySelector('[data-faq-list]');
  if (!faqList) return cleanEnquiry;

  const onFaqClick = (e) => {
    const btn = e.target.closest('[data-faq-idx]');
    if (!btn) return;
    const idx = btn.getAttribute('data-faq-idx');
    const panel = faqList.querySelector(`[data-faq-panel="${idx}"]`);
    const chev = btn.querySelector('.faq-chevron');
    if (!panel) return;
    const isOpen = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
    panel.classList.toggle('hidden', isOpen);
    if (chev) chev.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(180deg)';
  };

  faqList.addEventListener('click', onFaqClick);
  return () => {
    cleanEnquiry();
    faqList.removeEventListener('click', onFaqClick);
  };
}

/* ==========================================================================
   10. LEGAL & 404 PAGES
   ========================================================================== */
export function renderPrivacyPolicyPage() {
  return `
    <div class="page-enter">
      <section class="dark-bg architectural-grid-dark section-pad-sm border-b-indigo">
        <div class="container container-legal">
          <p class="eyebrow-mono-dark">Legal</p>
          <h1 class="heading-xl" style="color:#ffffff">Privacy Policy</h1>
          <p style="font-size:0.875rem;color:#c7d2fe;margin-top:0.75rem">
            ${escapeHtml(COMPANY_INFO.legalName)} · ${escapeHtml(COMPANY_INFO.headquarters)}
          </p>
        </div>
      </section>

      <section class="bg-white section-pad">
        <div class="container container-legal" style="display:flex;flex-direction:column;gap:2rem">
          <div>
            <h2 class="heading-sm">1. Information We Collect</h2>
            <p class="body-copy" style="font-size:0.875rem;margin-top:0.5rem">
              When you submit a project enquiry or discovery call request on this website, we collect the contact and project details you voluntarily provide (such as your name, work email address, company name, phone number, area of interest, and project brief).
            </p>
          </div>
          <div>
            <h2 class="heading-sm">2. How We Use Information</h2>
            <p class="body-copy" style="font-size:0.875rem;margin-top:0.5rem">
              Submitted information is used solely to review your enquiry, prepare for technical discovery conversations, respond to your request, and maintain communication records. We do not sell, rent, or trade contact data to third-party lists.
            </p>
          </div>
          <div>
            <h2 class="heading-sm">3. Data Storage &amp; Security</h2>
            <p class="body-copy" style="font-size:0.875rem;margin-top:0.5rem">
              Enquiry submissions are processed over encrypted connections and accessed only by authorised DigiExcel delivery and leadership personnel for legitimate business evaluation.
            </p>
          </div>
          <div>
            <h2 class="heading-sm">4. Contact &amp; Data Requests</h2>
            <p class="body-copy" style="font-size:0.875rem;margin-top:0.5rem">
              To request access to, correction of, or deletion of enquiry details you have shared with us, email <a href="mailto:${escapeHtml(
                COMPANY_INFO.email
              )}" style="color:var(--coral-700);font-weight:600">${escapeHtml(
    COMPANY_INFO.email
  )}</a> or call ${escapeHtml(COMPANY_INFO.phone)}.
            </p>
          </div>
        </div>
      </section>
    </div>
  `;
}

export function renderTermsOfServicePage() {
  return `
    <div class="page-enter">
      <section class="dark-bg architectural-grid-dark section-pad-sm border-b-indigo">
        <div class="container container-legal">
          <p class="eyebrow-mono-dark">Legal</p>
          <h1 class="heading-xl" style="color:#ffffff">Terms of Service</h1>
          <p style="font-size:0.875rem;color:#c7d2fe;margin-top:0.75rem">
            ${escapeHtml(COMPANY_INFO.legalName)}
          </p>
        </div>
      </section>

      <section class="bg-white section-pad">
        <div class="container container-legal" style="display:flex;flex-direction:column;gap:2rem">
          <div>
            <h2 class="heading-sm">1. Website Purpose</h2>
            <p class="body-copy" style="font-size:0.875rem;margin-top:0.5rem">
              This website presents the capabilities, services, industry focus, and representative case studies of DigiExcel Technologies Private Limited. Content is provided for general informational purposes and does not constitute a binding commercial offer.
            </p>
          </div>
          <div>
            <h2 class="heading-sm">2. Service Engagements</h2>
            <p class="body-copy" style="font-size:0.875rem;margin-top:0.5rem">
              All software engineering, AI automation, creative design, commerce management, and SEO/AEO engagements are governed exclusively by signed Master Services Agreements (MSA) or Statements of Work (SOW) mutually executed between DigiExcel and the client.
            </p>
          </div>
          <div>
            <h2 class="heading-sm">3. Intellectual Property</h2>
            <p class="body-copy" style="font-size:0.875rem;margin-top:0.5rem">
              All site copy, graphics, brand marks, and architectural documentation published on this domain belong to DigiExcel Technologies Private Limited or respective referenced clients.
            </p>
          </div>
          <div>
            <h2 class="heading-sm">4. Questions</h2>
            <p class="body-copy" style="font-size:0.875rem;margin-top:0.5rem">
              For contractual or legal enquiries, please write to <a href="mailto:${escapeHtml(
                COMPANY_INFO.email
              )}" style="color:var(--coral-700);font-weight:600">${escapeHtml(
    COMPANY_INFO.email
  )}</a>.
            </p>
          </div>
        </div>
      </section>
    </div>
  `;
}

export function renderNotFoundPage() {
  return `
    <div class="page-enter">
      <section class="bg-white section-pad">
        <div class="container container-404" style="text-align:center">
          <p class="eyebrow-mono">404 · Page Not Found</p>
          <h1 class="heading-xl" style="color:var(--slate-950)">We couldn’t locate that route.</h1>
          <p class="body-copy" style="margin-top:1rem">
            The page you requested may have moved or is not part of this site. Return home or browse our five core capabilities.
          </p>
          <div style="margin-top:2rem;display:flex;justify-content:center;gap:0.75rem;flex-wrap:wrap">
            <a href="/" data-nav="/" class="btn-primary">Return Home</a>
            <a href="/services" data-nav="/services" class="btn-outline-light">Explore Services</a>
          </div>
        </div>
      </section>
    </div>
  `;
}
