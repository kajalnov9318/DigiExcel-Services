import { CASE_STUDIES, COMPANY_INFO, SERVICES } from './data.js';
import { ICONS } from './icons.js';
import {
  CONTACT_FAQS,
  escapeHtml,
  mountAboutPage,
  mountContactPage,
  mountEnquiryForm,
  mountIndustriesPage,
  mountInsightsPage,
  mountServiceDetailPage, 
  mountServicesOverviewPage,
  mountWorkPage,
  renderAboutPage,
  renderCaseStudyDetailPage,
  renderContactPage,
  renderHomePage,
  renderIndustriesPage,
  renderInsightsPage,
  renderNotFoundPage,
  renderPrivacyPolicyPage,
  renderServiceDetailPage,
  renderServicesOverviewPage,
  renderTermsOfServicePage,
  renderWorkPage,
  mountHomePage,
} from './pages.js';

const headerRoot = document.getElementById('site-header');
const mainRoot = document.getElementById('main-content');
const footerRoot = document.getElementById('site-footer');
const modalRoot = document.getElementById('discovery-modal-root');

const prefersReducedMotion =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let currentCleanup = () => {};
let megaMenuOpen = false;
let mobileDrawerOpen = false;
let mobileServicesOpen = false;
let megaCloseTimer = null;
let activeMegaPreviewSlug = SERVICES[0]?.slug || 'product-engineering';

function normalizePath(path) {
  const clean = (path || '/').split('?')[0].split('#')[0];
  return clean.length > 1 && clean.endsWith('/') ? clean.slice(0, -1) : clean || '/';
}

function getPageMeta(pathname) {
  const path = normalizePath(pathname);
  const origin = window.location.origin;
  const canonicalUrl = `${origin}${path}`;
  const defaultImage = `${origin}/assets/images/hero_obsidian_gold_1797311029756.jpg`;

  if (path === '/') {
    return {
      title: 'DigiExcel Technologies – Software, AI & Digital Growth',
      description:
        'Build scalable software, practical AI workflows, design systems, marketplace commerce, and technical SEO/AEO with DigiExcel Technologies.',
      ogImage: defaultImage,
      noindex: false,
      schema: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'DigiExcel Technologies – Home',
        url: canonicalUrl,
        description:
          'Unified Digital Engineering, Applied AI, Creative Studio, Commerce Growth, and SEO & AEO partner.',
      },
    };
  }
  if (path === '/services') {
    return {
      title: 'Services & Capabilities | DigiExcel Technologies',
      description:
        'Explore DigiExcel’s five practices: Product Engineering, AI & Automation, Creative Studio, Commerce Growth, and SEO & AEO.',
      ogImage: `${origin}/assets/images/engineering_blueprint_gold_1797312687387.jpg`,
      noindex: false,
      schema: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'DigiExcel Services & Capabilities',
        url: canonicalUrl,
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: SERVICES.map((s, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: s.title,
            url: `${origin}/services/${s.slug}`,
          })),
        },
      },
    };
  }
  if (path.startsWith('/services/')) {
    const slug = path.replace('/services/', '');
    const svc = SERVICES.find((s) => s.slug === slug);
    if (svc) {
      return {
        title: `${svc.title} | DigiExcel Technologies`,
        description: svc.summary,
        ogImage: defaultImage,
        noindex: false,
        schema: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Service',
              name: svc.title,
              serviceType: svc.title,
              description: svc.heroDescription,
              url: canonicalUrl,
              provider: {
                '@type': 'Organization',
                name: COMPANY_INFO.legalName,
                url: origin,
              },
              areaServed: COMPANY_INFO.markets,
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
                { '@type': 'ListItem', position: 2, name: 'What We Do', item: `${origin}/services` },
                { '@type': 'ListItem', position: 3, name: svc.title, item: canonicalUrl },
              ],
            },
          ],
        },
      };
    }
  }
  if (path === '/industries') {
    return {
      title: 'Industries Served | DigiExcel Technologies',
      description:
        'Software engineering, AI automation, and growth execution across technology, retail, telecom hardware, fintech, and education.',
      ogImage: `${origin}/assets/images/studio_collaboration_gold_1797312687028.jpg`,
      noindex: false,
      schema: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Industries – DigiExcel Technologies',
        url: canonicalUrl,
      },
    };
  }
  if (path === '/work') {
    return {
      title: 'Case Studies & Client Work | DigiExcel Technologies',
      description:
        'Verified enterprise case studies including TP-Link Partner Portal, BitsProof Digital Identity, and College Option.',
      ogImage: `${origin}/assets/images/case_tplink_gold_1797311029502.jpg`,
      noindex: false,
      schema: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Our Work & Case Studies – DigiExcel Technologies',
        url: canonicalUrl,
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: CASE_STUDIES.map((cs, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: `${cs.client}: ${cs.headline}`,
            url: `${origin}/work/${cs.slug}`,
          })),
        },
      },
    };
  }
  if (path.startsWith('/work/')) {
    const slug = path.replace('/work/', '');
    const cs = CASE_STUDIES.find((c) => c.slug === slug);
    if (cs) {
      const caseImage = cs.image.startsWith('/src/assets/')
        ? `${origin}${cs.image.replace('/src/assets/', '/assets/')}`
        : `${origin}${cs.image}`;
      return {
        title: `${cs.client} Case Study | DigiExcel Technologies`,
        description: cs.summary,
        ogImage: caseImage,
        noindex: false,
        schema: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Article',
              headline: cs.headline,
              description: cs.summary,
              image: caseImage,
              url: canonicalUrl,
              author: { '@type': 'Organization', name: COMPANY_INFO.legalName },
              publisher: { '@type': 'Organization', name: COMPANY_INFO.legalName },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
                { '@type': 'ListItem', position: 2, name: 'Our Work', item: `${origin}/work` },
                { '@type': 'ListItem', position: 3, name: cs.client, item: canonicalUrl },
              ],
            },
          ],
        },
      };
    }
  }
  if (path === '/about') {
    return {
      title: 'About DigiExcel | Engineering & Delivery Philosophy',
      description:
        'Founded in 2019 in New Delhi, DigiExcel combines engineering discipline, PDCA/FMA quality, and global remote-first delivery.',
      ogImage: `${origin}/assets/images/about_architecture_gold_1797312687502.jpg`,
      noindex: false,
      schema: {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: 'About DigiExcel Technologies',
        url: canonicalUrl,
      },
    };
  }
  if (path === '/insights') {
    return {
      title: 'Engineering & SEO Insights | DigiExcel Technologies',
      description:
        'Architectural notes, practical AI implementation guides, and technical SEO/AEO briefs written by DigiExcel specialists.',
      ogImage: defaultImage,
      noindex: false,
      schema: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Insights & Knowledge Base – DigiExcel Technologies',
        url: canonicalUrl,
      },
    };
  }
  if (path === '/contact') {
    return {
      title: 'Contact DigiExcel | Book a Discovery Call',
      description:
        'Reach DigiExcel Technologies in New Delhi or submit a project brief for product engineering, AI, creative studio, commerce, or SEO.',
      ogImage: defaultImage,
      noindex: false,
      schema: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'ContactPage',
            name: 'Contact DigiExcel Technologies',
            url: canonicalUrl,
          },
          {
            '@type': 'FAQPage',
            mainEntity: CONTACT_FAQS.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          },
        ],
      },
    };
  }
  if (path === '/privacy-policy') {
    return {
      title: 'Privacy Policy | DigiExcel Technologies',
      description:
        'Read the privacy policy and data handling commitments of DigiExcel Technologies Private Limited.',
      ogImage: defaultImage,
      noindex: false,
      schema: { '@context': 'https://schema.org', '@type': 'WebPage', name: 'Privacy Policy', url: canonicalUrl },
    };
  }
  if (path === '/terms-of-service') {
    return {
      title: 'Terms of Service | DigiExcel Technologies',
      description:
        'Review website terms of service and engagement terms for DigiExcel Technologies Private Limited.',
      ogImage: defaultImage,
      noindex: false,
      schema: { '@context': 'https://schema.org', '@type': 'WebPage', name: 'Terms of Service', url: canonicalUrl },
    };
  }
  return {
    title: 'Page Not Found | DigiExcel Technologies',
    description: 'The requested page could not be found on DigiExcel Technologies.',
    ogImage: defaultImage,
    noindex: true,
    schema: null,
  };
}

function setMetaAttr(selector, attr, value) {
  const el = document.querySelector(selector);
  if (el && value) el.setAttribute(attr, value);
}

function updateDocumentMeta(pathname) {
  const path = normalizePath(pathname);
  const canonicalUrl = `${window.location.origin}${path}`;
  const meta = getPageMeta(path);

  document.title = meta.title;
  setMetaAttr('meta[name="description"]', 'content', meta.description);
  setMetaAttr(
    'meta[name="robots"]',
    'content',
    meta.noindex
      ? 'noindex, follow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
  );
  setMetaAttr('link[rel="canonical"]', 'href', canonicalUrl);

  setMetaAttr('meta[property="og:title"]', 'content', meta.title);
  setMetaAttr('meta[property="og:description"]', 'content', meta.description);
  setMetaAttr('meta[property="og:url"]', 'content', canonicalUrl);
  setMetaAttr('meta[property="og:image"]', 'content', meta.ogImage);

  setMetaAttr('meta[name="twitter:title"]', 'content', meta.title);
  setMetaAttr('meta[name="twitter:description"]', 'content', meta.description);
  setMetaAttr('meta[name="twitter:image"]', 'content', meta.ogImage);

  const schemaEl = document.getElementById('dynamic-route-schema');
  if (schemaEl) {
    schemaEl.textContent = meta.schema ? JSON.stringify(meta.schema) : '{}';
  }
}

/* ==========================================================================
   Header, Mega Menu, Mobile Drawer & Scroll Progress
   ========================================================================== */
function renderMegaPreviewHtml(slug) {
  const svc = SERVICES.find((s) => s.slug === slug) || SERVICES[0];
  return `
    <div class="mega-preview-inner">
      <div>
        <div class="mega-preview-meta">
          <span class="eyebrow-mono" style="margin:0">Practice ${escapeHtml(svc.number)}</span>
          <span class="mega-preview-count">05 Practices</span>
        </div>
        <h3 class="heading-sm" style="margin-top:0.5rem;margin-bottom:0.45rem">${escapeHtml(svc.title)}</h3>
        <p style="font-size:0.8125rem;color:var(--slate-600);line-height:1.55">${escapeHtml(svc.tagline)}</p>
        <ul class="mega-preview-list">
          ${svc.includes
            .slice(0, 3)
            .map(
              (item) => `
            <li>
              <span class="mega-preview-dot" aria-hidden="true"></span>
              <span>${escapeHtml(item.title)}</span>
            </li>`
            )
            .join('')}
        </ul>
      </div>
      <div class="mega-preview-footer">
        <a href="/services/${escapeHtml(svc.slug)}" data-nav="/services/${escapeHtml(svc.slug)}" class="link-coral">
          <span>Explore ${escapeHtml(svc.shortTitle)}</span>
          ${ICONS.arrowRight('w-4 h-4')}
        </a>
        <a href="/services" data-nav="/services" class="link-subtle" style="font-size:0.75rem">
          <span>All Services</span>
        </a>
      </div>
    </div>
  `;
}

function renderHeader(currentPath) {
  if (!headerRoot) return;
  const path = normalizePath(currentPath);
  const isServicesActive = path === '/services' || path.startsWith('/services/');
  const isWorkActive = path === '/work' || path.startsWith('/work/');

  if (path.startsWith('/services/')) {
    const matchedSlug = path.replace('/services/', '');
    if (SERVICES.some((s) => s.slug === matchedSlug)) {
      activeMegaPreviewSlug = matchedSlug;
    }
  }
  mobileServicesOpen = isServicesActive;

  headerRoot.innerHTML = `
    <div class="container">
      <div class="header-inner">
        <a href="/" data-nav="/" class="brand-link" aria-label="DigiExcel Technologies Home">
          <img src="/assets/brand/logo-white.png" alt="DigiExcel Services" class="brand-logo" />

        </a>

        <nav class="desktop-nav" id="desktop-nav" aria-label="Primary Navigation">
          <span class="desktop-nav-indicator" id="desktop-nav-indicator" aria-hidden="true"></span>
          <div style="position:relative" id="mega-menu-trigger-wrap">
            <button
              type="button"
              id="mega-menu-btn"
              class="nav-link${isServicesActive ? ' is-active' : ''}"
              aria-expanded="${megaMenuOpen ? 'true' : 'false'}"
              aria-haspopup="true"
            >
              <span>What We Do</span>
              <span class="nav-chevron${megaMenuOpen ? ' is-open' : ''}">${ICONS.chevronDown('w-4 h-4')}</span>
            </button>
          </div>

          <a href="/industries" data-nav="/industries" class="nav-link${
            path === '/industries' ? ' is-active' : ''
          }">Industries</a>
          <a href="/work" data-nav="/work" class="nav-link${
            isWorkActive ? ' is-active' : ''
          }">Our Work</a>
          <a href="/about" data-nav="/about" class="nav-link${
            path === '/about' ? ' is-active' : ''
          }">About</a>
          <a href="/insights" data-nav="/insights" class="nav-link${
            path === '/insights' ? ' is-active' : ''
          }">Insights</a>
          <a href="/contact" data-nav="/contact" class="nav-link${
            path === '/contact' ? ' is-active' : ''
          }">Contact</a>
        </nav>

        <div class="header-actions">
          <button
            type="button"
            class="btn-primary btn-primary-sm header-cta-desktop"
            data-open-discovery=""
          >
            <span>Book a Discovery Call</span>
            ${ICONS.arrowRight('w-3-5 h-3-5')}
          </button>
          <button
            type="button"
            id="mobile-menu-toggle"
            class="mobile-menu-btn${mobileDrawerOpen ? ' is-open' : ''}"
            aria-label="${mobileDrawerOpen ? 'Close navigation menu' : 'Open navigation menu'}"
            aria-expanded="${mobileDrawerOpen ? 'true' : 'false'}"
          >
            ${mobileDrawerOpen ? ICONS.x('w-5 h-5') : ICONS.menu('w-5 h-5')}
            <span>${mobileDrawerOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Desktop Mega Menu -->
    <div id="desktop-mega-menu" class="mega-menu${megaMenuOpen ? ' is-open' : ''}">
      <div class="container">
        <div class="mega-menu-grid">
          <div class="mega-menu-intro" id="mega-preview-pane">
            ${renderMegaPreviewHtml(activeMegaPreviewSlug)}
          </div>

          <div class="mega-menu-cards">
            ${SERVICES.map(
              (svc) => `
              <a
                href="/services/${escapeHtml(svc.slug)}"
                data-nav="/services/${escapeHtml(svc.slug)}"
                data-mega-slug="${escapeHtml(svc.slug)}"
                class="mega-card${path === `/services/${svc.slug}` ? ' is-active' : ''}${
                  activeMegaPreviewSlug === svc.slug ? ' is-previewing' : ''
                }"
              >
                <div class="mega-card-head">
                  <span class="mega-card-title">${escapeHtml(svc.title)}</span>
                  <span class="mega-card-num">${escapeHtml(svc.number)}</span>
                </div>
                <p class="mega-card-desc">${escapeHtml(svc.summary)}</p>
              </a>`
            ).join('')}
          </div>
        </div>
      </div>
    </div>

    <!-- Mobile Navigation Drawer -->
    <div id="mobile-drawer" class="mobile-drawer${mobileDrawerOpen ? ' is-open' : ''}" aria-hidden="${
      mobileDrawerOpen ? 'false' : 'true'
    }">
      <div class="mobile-drawer-inner">
        <div class="mobile-accordion">
          <button
            type="button"
            id="mobile-services-toggle"
            class="mobile-link mobile-accordion-trigger${isServicesActive ? ' is-active' : ''}"
            aria-expanded="${mobileServicesOpen ? 'true' : 'false'}"
          >
            <span>What We Do</span>
            <span class="nav-chevron${mobileServicesOpen ? ' is-open' : ''}">${ICONS.chevronDown('w-4 h-4')}</span>
          </button>
          <div id="mobile-services-list" class="mobile-sublist${mobileServicesOpen ? ' is-open' : ''}">
            <a href="/services" data-nav="/services" class="mobile-sublink${
              path === '/services' ? ' is-active' : ''
            }">All Services Overview</a>
            ${SERVICES.map(
              (svc) => `
              <a href="/services/${escapeHtml(svc.slug)}" data-nav="/services/${escapeHtml(
                svc.slug
              )}" class="mobile-sublink${
                path === `/services/${svc.slug}` ? ' is-active' : ''
              }">${escapeHtml(svc.number)} · ${escapeHtml(svc.title)}</a>`
            ).join('')}
          </div>
        </div>
        <a href="/industries" data-nav="/industries" class="mobile-link${
          path === '/industries' ? ' is-active' : ''
        }">
          <span>Industries</span>
          <span class="mobile-link-arrow">${ICONS.arrowRight('w-4 h-4')}</span>
        </a>
        <a href="/work" data-nav="/work" class="mobile-link${
          isWorkActive ? ' is-active' : ''
        }">
          <span>Our Work</span>
          <span class="mobile-link-arrow">${ICONS.arrowRight('w-4 h-4')}</span>
        </a>
        <a href="/about" data-nav="/about" class="mobile-link${
          path === '/about' ? ' is-active' : ''
        }">
          <span>About</span>
          <span class="mobile-link-arrow">${ICONS.arrowRight('w-4 h-4')}</span>
        </a>
        <a href="/insights" data-nav="/insights" class="mobile-link${
          path === '/insights' ? ' is-active' : ''
        }">
          <span>Insights</span>
          <span class="mobile-link-arrow">${ICONS.arrowRight('w-4 h-4')}</span>
        </a>
        <a href="/contact" data-nav="/contact" class="mobile-link${
          path === '/contact' ? ' is-active' : ''
        }">
          <span>Contact</span>
          <span class="mobile-link-arrow">${ICONS.arrowRight('w-4 h-4')}</span>
        </a>

        <div class="mobile-drawer-cta">
          <button type="button" class="btn-primary" style="width:100%" data-open-discovery="">
            <span>Book a Discovery Call</span>
            ${ICONS.arrowRight('w-4 h-4')}
          </button>
        </div>
      </div>
    </div>

    <div class="scroll-progress-bar" id="scroll-progress-bar" aria-hidden="true"></div>
  `;

  bindHeaderEvents();
  updateScrollProgress();
}

function positionDesktopIndicator(targetEl) {
  const nav = document.getElementById('desktop-nav');
  const indicator = document.getElementById('desktop-nav-indicator');
  if (!nav || !indicator) return;

  const anchor = targetEl || nav.querySelector('.nav-link.is-active');
  if (!anchor) {
    indicator.style.opacity = '0';
    return;
  }

  const navRect = nav.getBoundingClientRect();
  const rect = anchor.getBoundingClientRect();
  if (rect.width === 0 || navRect.width === 0) {
    indicator.style.opacity = '0';
    return;
  }

  indicator.style.width = `${rect.width}px`;
  indicator.style.transform = `translateX(${rect.left - navRect.left}px)`;
  indicator.style.opacity = '1';
}

function setMegaMenu(open) {
  megaMenuOpen = open;
  const menu = document.getElementById('desktop-mega-menu');
  const btn = document.getElementById('mega-menu-btn');
  const chev = btn?.querySelector('.nav-chevron');
  if (menu) menu.classList.toggle('is-open', open);
  if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  if (chev) chev.classList.toggle('is-open', open);
  if (open && btn) {
    positionDesktopIndicator(btn);
  } else {
    positionDesktopIndicator(null);
  }
}

function setMobileDrawer(open) {
  mobileDrawerOpen = open;
  const drawer = document.getElementById('mobile-drawer');
  const btn = document.getElementById('mobile-menu-toggle');
  if (drawer) {
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
  }
  if (btn) {
    btn.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    btn.innerHTML = `${open ? ICONS.x('w-5 h-5') : ICONS.menu('w-5 h-5')}<span>${open ? 'Close' : 'Menu'}</span>`;
  }
}

function updateMegaPreview(slug) {
  if (!slug || slug === activeMegaPreviewSlug) return;
  activeMegaPreviewSlug = slug;
  const pane = document.getElementById('mega-preview-pane');
  const megaMenu = document.getElementById('desktop-mega-menu');
  if (pane) pane.innerHTML = renderMegaPreviewHtml(slug);
  megaMenu?.querySelectorAll('[data-mega-slug]').forEach((card) => {
    card.classList.toggle('is-previewing', card.getAttribute('data-mega-slug') === slug);
  });
}

function bindHeaderEvents() {
  const desktopNav = document.getElementById('desktop-nav');
  const megaBtn = document.getElementById('mega-menu-btn');
  const megaWrap = document.getElementById('mega-menu-trigger-wrap');
  const megaMenu = document.getElementById('desktop-mega-menu');
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileServicesToggle = document.getElementById('mobile-services-toggle');
  const mobileServicesList = document.getElementById('mobile-services-list');

  const scheduleClose = () => {
    window.clearTimeout(megaCloseTimer);
    megaCloseTimer = window.setTimeout(() => setMegaMenu(false), 160);
  };

  const cancelClose = () => {
    window.clearTimeout(megaCloseTimer);
  };

  megaWrap?.addEventListener('mouseenter', () => {
    cancelClose();
    setMegaMenu(true);
  });
  megaWrap?.addEventListener('mouseleave', scheduleClose);

  megaMenu?.addEventListener('mouseenter', cancelClose);
  megaMenu?.addEventListener('mouseleave', scheduleClose);

  megaMenu?.querySelectorAll('[data-mega-slug]').forEach((card) => {
    const slug = card.getAttribute('data-mega-slug');
    card.addEventListener('mouseenter', () => updateMegaPreview(slug));
    card.addEventListener('focus', () => updateMegaPreview(slug));
  });

  megaBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    setMegaMenu(!megaMenuOpen);
  });

  mobileToggle?.addEventListener('click', () => {
    setMobileDrawer(!mobileDrawerOpen);
  });

  mobileServicesToggle?.addEventListener('click', () => {
    mobileServicesOpen = !mobileServicesOpen;
    mobileServicesToggle.setAttribute('aria-expanded', mobileServicesOpen ? 'true' : 'false');
    mobileServicesToggle.querySelector('.nav-chevron')?.classList.toggle('is-open', mobileServicesOpen);
    mobileServicesList?.classList.toggle('is-open', mobileServicesOpen);
  });

  if (desktopNav) {
    desktopNav.querySelectorAll('.nav-link').forEach((item) => {
      item.addEventListener('mouseenter', () => positionDesktopIndicator(item));
      item.addEventListener('focus', () => positionDesktopIndicator(item));
    });
    desktopNav.addEventListener('mouseleave', () => {
      if (!megaMenuOpen) positionDesktopIndicator(null);
    });
    window.requestAnimationFrame(() => positionDesktopIndicator(null));
  }
}

function updateScrollProgress() {
  if (headerRoot) {
    headerRoot.classList.toggle('is-scrolled', window.scrollY > 24);
  }
  const bar = document.getElementById('scroll-progress-bar');
  if (!bar) return;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
  bar.style.transform = `scaleX(${progress})`;
}

/* ==========================================================================
   Footer
   ========================================================================== */
function renderFooter() {
  if (!footerRoot) return;
  const year = new Date().getFullYear();

  footerRoot.innerHTML = `
    <div class="container section-pad">
      <div class="footer-grid">
        <div class="footer-col-brand">
          <a href="/" data-nav="/" style="display:inline-flex;align-items:center;margin-bottom:1.25rem" aria-label="DigiExcel Home">
            <img src="/assets/brand/logo-white.png" alt="DigiExcel Services" style="height:2.25rem;width:auto;object-fit:contain" />
          </a>
          <p style="font-size:0.875rem;color:var(--slate-400);line-height:1.65;max-width:24rem">
            ${escapeHtml(
              COMPANY_INFO.positioning
            )}. Engineering, applied AI, product design, marketplace growth, and search architecture under one roof.
          </p>
          <p style="font-family:var(--font-mono);font-size:0.75rem;color:var(--slate-500);margin-top:1.25rem">
            Founded ${COMPANY_INFO.foundedYear} · ${escapeHtml(COMPANY_INFO.shortLocation)} · Global Remote-First
          </p>
        </div>

        <div class="footer-col-services">
          <h3 class="footer-heading">What We Do</h3>
          <ul style="display:flex;flex-direction:column;gap:0.625rem">
            ${SERVICES.map(
              (svc) => `
              <li>
                <a href="/services/${escapeHtml(svc.slug)}" data-nav="/services/${escapeHtml(
                svc.slug
              )}" class="footer-link">${escapeHtml(svc.title)}</a>
              </li>`
            ).join('')}
          </ul>
        </div>

        <div class="footer-col-company">
          <h3 class="footer-heading">Company</h3>
          <ul style="display:flex;flex-direction:column;gap:0.625rem">
            <li><a href="/about" data-nav="/about" class="footer-link">About</a></li>
            <li><a href="/industries" data-nav="/industries" class="footer-link">Industries</a></li>
            <li><a href="/work" data-nav="/work" class="footer-link">Our Work</a></li>
            <li><a href="/insights" data-nav="/insights" class="footer-link">Insights</a></li>
            <li><a href="/contact" data-nav="/contact" class="footer-link">Contact</a></li>
          </ul>
        </div>

        <div class="footer-col-contact">
          <h3 class="footer-heading">Contact</h3>
          <ul style="display:flex;flex-direction:column;gap:0.75rem;font-size:0.875rem">
            <li style="display:flex;align-items:flex-start;gap:0.625rem">
              <span style="color:var(--coral-400);margin-top:2px">${ICONS.mail('w-4 h-4')}</span>
              <a href="mailto:${escapeHtml(COMPANY_INFO.email)}" class="footer-link">${escapeHtml(
                COMPANY_INFO.email
              )}</a>
            </li>
            <li style="display:flex;align-items:flex-start;gap:0.625rem">
              <span style="color:var(--coral-400);margin-top:2px">${ICONS.phone('w-4 h-4')}</span>
              <a href="${escapeHtml(COMPANY_INFO.phoneHref)}" class="footer-link">${escapeHtml(
                COMPANY_INFO.phone
              )}</a>
            </li>
            <li style="display:flex;align-items:flex-start;gap:0.625rem">
              <span style="color:var(--coral-400);margin-top:2px">${ICONS.mapPin('w-4 h-4')}</span>
              <span style="font-size:0.75rem;color:var(--slate-400);line-height:1.55">${escapeHtml(
                COMPANY_INFO.headquarters
              )}</span>
            </li>
          </ul>

          <div style="margin-top:1.5rem;display:flex;align-items:center;gap:0.75rem">
            <a
              href="${escapeHtml(COMPANY_INFO.social.linkedin)}"
              target="_blank"
              rel="noopener noreferrer"
              style="padding:0.375rem 0.75rem;border:1px solid #312e81;border-radius:var(--radius-sm);font-size:0.75rem;font-weight:500;color:var(--slate-300)"
            >LinkedIn</a>
            <a
              href="${escapeHtml(COMPANY_INFO.social.instagram)}"
              target="_blank"
              rel="noopener noreferrer"
              style="padding:0.375rem 0.75rem;border:1px solid #312e81;border-radius:var(--radius-sm);font-size:0.75rem;font-weight:500;color:var(--slate-300)"
            >Instagram</a>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <p>© ${year} ${escapeHtml(COMPANY_INFO.legalName)}. All rights reserved.</p>
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:1.25rem">
          <a href="/privacy-policy" data-nav="/privacy-policy" class="footer-link" style="font-size:0.75rem">Privacy Policy</a>
          <a href="/terms-of-service" data-nav="/terms-of-service" class="footer-link" style="font-size:0.75rem">Terms of Service</a>
          <button
            type="button"
            id="footer-back-to-top"
            style="display:inline-flex;align-items:center;gap:0.25rem;color:var(--slate-300);font-size:0.75rem"
            aria-label="Scroll back to top"
          >
            <span>Top</span>
            ${ICONS.arrowUp('w-3-5 h-3-5')}
          </button>
        </div>
      </div>
    </div>
  `;

  document.getElementById('footer-back-to-top')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ==========================================================================
   Discovery Call Modal
   ========================================================================== */
let modalCleanup = () => {};

function closeDiscoveryModal() {
  modalCleanup();
  modalCleanup = () => {};
  if (modalRoot) modalRoot.innerHTML = '';
  document.body.style.overflow = '';
}

function openDiscoveryModal(preselectedService = '') {
  if (!modalRoot) return;
  closeDiscoveryModal();
  document.body.style.overflow = 'hidden';

  modalRoot.innerHTML = `
    <div class="modal-backdrop" id="discovery-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="discovery-modal-title">
      <div class="modal-card">
        <div class="modal-grid">
          <div class="modal-sidebar">
            <div>
              <p class="eyebrow-mono-dark">Discovery Call</p>
              <h3 id="discovery-modal-title" style="font-size:1.5rem;font-weight:700;color:#ffffff;line-height:1.25">
                Start with clarity before committing to scope.
              </h3>
              <p style="font-size:0.875rem;color:#c7d2fe;margin-top:0.75rem;line-height:1.6">
                Speak directly with our engineering and digital strategy leads about your product, AI workflow, design system, marketplace, or search goals.
              </p>
            </div>

            <div style="margin-top:2rem;padding-top:1.5rem;border-top:1px solid #312e81;display:flex;flex-direction:column;gap:0.75rem;font-size:0.75rem">
              <div style="display:flex;align-items:center;gap:0.625rem;color:#e0e7ff">
                <span style="color:var(--coral-400)">${ICONS.mail('w-4 h-4')}</span>
                <span>${escapeHtml(COMPANY_INFO.email)}</span>
              </div>
              <div style="display:flex;align-items:center;gap:0.625rem;color:#e0e7ff">
                <span style="color:var(--coral-400)">${ICONS.phone('w-4 h-4')}</span>
                <span>${escapeHtml(COMPANY_INFO.phone)}</span>
              </div>
              <div style="display:flex;align-items:flex-start;gap:0.625rem;color:#c7d2fe">
                <span style="color:var(--coral-400);margin-top:2px">${ICONS.mapPin('w-4 h-4')}</span>
                <span>${escapeHtml(COMPANY_INFO.shortLocation)} · Global Remote-First</span>
              </div>
            </div>
          </div>

          <div class="modal-body">
            <button type="button" id="discovery-modal-close" class="modal-close-btn" aria-label="Close discovery modal">
              ${ICONS.x('w-5 h-5')}
            </button>
            <h4 style="font-size:1.125rem;font-weight:700;color:var(--slate-950);margin-bottom:0.25rem;padding-right:2rem">
              Book a Discovery Call
            </h4>
            <p style="font-size:0.75rem;color:var(--slate-500);margin-bottom:1.25rem">
              Share brief context so we arrive prepared.
            </p>
            ${renderEnquiryForm({
              source: 'discovery-modal',
              preselectedService,
              compact: true,
            })}
          </div>
        </div>
      </div>
    </div>
  `;

  const cleanForm = mountEnquiryForm(modalRoot, {
    onSubmitted: closeDiscoveryModal,
  });

  const backdrop = document.getElementById('discovery-modal-backdrop');
  const closeBtn = document.getElementById('discovery-modal-close');

  const onBackdropClick = (e) => {
    if (e.target === backdrop) closeDiscoveryModal();
  };
  const onKeyDown = (e) => {
    if (e.key === 'Escape') closeDiscoveryModal();
  };

  backdrop?.addEventListener('click', onBackdropClick);
  closeBtn?.addEventListener('click', closeDiscoveryModal);
  window.addEventListener('keydown', onKeyDown);

  modalCleanup = () => {
    cleanForm();
    backdrop?.removeEventListener('click', onBackdropClick);
    closeBtn?.removeEventListener('click', closeDiscoveryModal);
    window.removeEventListener('keydown', onKeyDown);
  };
}

/* ==========================================================================
   Client-Side Router & View Mount
   ========================================================================== */
function renderCurrentRoute(targetHref, { pushHistory = true } = {}) {
  const url = new URL(targetHref, window.location.origin);
  const path = normalizePath(url.pathname);
  const fullTarget = `${path}${url.search}${url.hash}`;

  if (pushHistory && window.location.pathname + window.location.search + window.location.hash !== fullTarget) {
    window.history.pushState({}, '', fullTarget);
  }

  // Tear down active view animations/listeners and any open modal
  closeDiscoveryModal();
  currentCleanup();
  currentCleanup = () => {};
  setMegaMenu(false);
  setMobileDrawer(false);

  updateDocumentMeta(path);
  renderHeader(path);

  if (!mainRoot) return;

  if (path === '/') {
    mainRoot.innerHTML = renderHomePage();
    currentCleanup = mountHomePage(mainRoot, navigate, prefersReducedMotion);
  } else if (path === '/services') {
    mainRoot.innerHTML = renderServicesOverviewPage();
    currentCleanup = mountServicesOverviewPage(mainRoot);
  } else if (path.startsWith('/services/')) {
    const slug = path.replace('/services/', '');
    mainRoot.innerHTML = renderServiceDetailPage(slug);
    currentCleanup = mountServiceDetailPage(mainRoot, slug);
  } else if (path === '/industries') {
    mainRoot.innerHTML = renderIndustriesPage();
    currentCleanup = mountIndustriesPage(mainRoot);
  } else if (path === '/work') {
    mainRoot.innerHTML = renderWorkPage();
    currentCleanup = mountWorkPage(mainRoot);
  } else if (path.startsWith('/work/')) {
    const slug = path.replace('/work/', '');
    mainRoot.innerHTML = renderCaseStudyDetailPage(slug);
  } else if (path === '/about') {
    mainRoot.innerHTML = renderAboutPage();
    currentCleanup = mountAboutPage(mainRoot);
  } else if (path === '/insights') {
    mainRoot.innerHTML = renderInsightsPage();
    currentCleanup = mountInsightsPage(mainRoot);
  } else if (path === '/contact') {
    mainRoot.innerHTML = renderContactPage();
    currentCleanup = mountContactPage(mainRoot);
  } else if (path === '/privacy-policy') {
    mainRoot.innerHTML = renderPrivacyPolicyPage();
  } else if (path === '/terms-of-service') {
    mainRoot.innerHTML = renderTermsOfServicePage();
  } else {
    mainRoot.innerHTML = renderNotFoundPage();
  }

  if (url.hash) {
    const anchor = document.getElementById(url.hash.slice(1));
    if (anchor) {
      anchor.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      updateScrollProgress();
      return;
    }
  }

  window.scrollTo({ top: 0, behavior: 'auto' });
  updateScrollProgress();
}

export function navigate(href) {
  renderCurrentRoute(href, { pushHistory: true });
}

/* ==========================================================================
   Global Event Delegation & Boot
   ========================================================================== */
document.addEventListener('click', (e) => {
  const discoveryBtn = e.target.closest('[data-open-discovery]');
  if (discoveryBtn) {
    e.preventDefault();
    const svc = discoveryBtn.getAttribute('data-open-discovery') || '';
    openDiscoveryModal(svc);
    return;
  }

  const navLink = e.target.closest('a[data-nav]');
  if (navLink) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || navLink.target === '_blank') {
      return;
    }
    e.preventDefault();
    const href = navLink.getAttribute('data-nav') || navLink.getAttribute('href') || '/';
    navigate(href);
    return;
  }

  if (megaMenuOpen) {
    const insideMenu = e.target.closest('#desktop-mega-menu') || e.target.closest('#mega-menu-btn');
    if (!insideMenu) setMegaMenu(false);
  }

  if (mobileDrawerOpen) {
    const insideDrawer = e.target.closest('#mobile-drawer') || e.target.closest('#mobile-menu-toggle');
    if (!insideDrawer) setMobileDrawer(false);
  }
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (megaMenuOpen) setMegaMenu(false);
    if (mobileDrawerOpen) setMobileDrawer(false);
  }
});

window.addEventListener('popstate', () => {
  renderCurrentRoute(window.location.href, { pushHistory: false });
});

window.addEventListener('scroll', updateScrollProgress, { passive: true });
window.addEventListener('resize', () => {
  updateScrollProgress();
  positionDesktopIndicator(null);
}, { passive: true });

renderFooter();
renderCurrentRoute(window.location.href, { pushHistory: false });
