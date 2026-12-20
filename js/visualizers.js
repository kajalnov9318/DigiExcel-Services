import { ICONS } from './icons.js';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const ARCH_LAYERS = [
  {
    id: 'presentation',
    label: '01 · Presentation & Portals',
    role: 'Partner, Admin & Internal Portals',
    detail:
      'Accessible web views and multi-role dashboards built with modular frontend components and strict permission boundaries.',
    items: ['Partner Web Portal', 'Admin Review Console', 'Role-Scoped Dashboards'],
  },
  {
    id: 'api',
    label: '02 · API & Identity Layer',
    role: 'REST APIs, JWT & RBAC Enforcement',
    detail:
      'Stateless API gateways enforcing role-based access control, request validation, and audit metadata on every action.',
    items: ['REST Endpoints', 'JWT Auth', 'RBAC Policy Guard'],
  },
  {
    id: 'rules',
    label: '03 · Business Rules & Workflows',
    role: 'Claims, Rebates & Validation Services',
    detail:
      'Configurable rules engines that verify eligibility, prevent duplicate submissions, and route approvals cleanly.',
    items: ['Rules Engine', 'Duplicate Detection', 'Approval Routing'],
  },
  {
    id: 'data',
    label: '04 · Data & Cloud Infrastructure',
    role: 'PostgreSQL / MySQL, Object Storage & CI/CD',
    detail:
      'Normalised relational schemas, encrypted document storage, automated tests, and repeatable containerised deployments.',
    items: ['Relational DB + Redis', 'S3 Object Storage', 'CI/CD Pipeline'],
  },
];

const AI_STEPS = [
  {
    step: '01',
    name: 'Source Document & Record Input',
    summary: 'Invoices, partner IDs, and SOP files enter via governed upload or webhook feeds.',
    rule: 'Role-gated ingestion & MIME validation',
  },
  {
    step: '02',
    name: 'OCR & Structured Extraction',
    summary: 'Document intelligence parses fields, line items, dates, and identifiers into JSON.',
    rule: 'Confidence scoring & schema validation',
  },
  {
    step: '03',
    name: 'RAG Grounding & Policy Check',
    summary: 'Cross-references extracted values against curated scheme rules and historical records.',
    rule: 'Duplicate & mismatch detection',
  },
  {
    step: '04',
    name: 'Human Review & Audit Trail',
    summary: 'Low-confidence exceptions route to reviewers with clickable source citations logged.',
    rule: 'Full decision traceability',
  },
];

const CREATIVE_MODES = [
  {
    id: 'portal',
    label: 'Enterprise Dashboard',
    title: 'Multi-Role Workflow Clarity',
    caption: 'High-contrast tables, predictable navigation, and low cognitive overhead for daily ops.',
    tokens: ['Grid: 12-Col Architectural', 'Type: Poppins + Mono', 'Surface: Crisp Tint & Indigo'],
  },
  {
    id: 'saas',
    label: 'SaaS Design System',
    title: 'Tokenised Component Hand-Off',
    caption: 'Reusable Figma primitives aligned directly to frontend CSS tokens and states.',
    tokens: ['Spacing: 4px / 8px Scale', 'Focus: AA Accessible Ring', 'States: Hover / Active / Error'],
  },
  {
    id: 'brand',
    label: 'Brand & A+ Kit',
    title: 'Conversion Visual Modules',
    caption: 'Product comparison tables, feature highlights, and cohesive corporate storytelling.',
    tokens: ['Palette: Indigo + Coral', 'Layout: Scannable Hierarchy', 'Export: Web & Marketplace'],
  },
];

const COMMERCE_PILLARS = [
  {
    id: 'catalogue',
    label: 'Catalogue & SKU Taxonomy',
    metric: '100% Attribute Parity',
    detail:
      'Normalised titles, backend search terms, and technical spec tables across marketplaces so buyers and algorithms index every SKU cleanly.',
    checklist: ['Keyword-indexed product titles', 'Unified variation parent/child trees', 'Zero suppressed listings'],
  },
  {
    id: 'aplus',
    label: 'Brand Store & A+ Content',
    metric: 'Rich Comparison Modules',
    detail:
      'Structured visual storytelling and cross-SKU comparison matrices designed to raise detail-page clarity and basket value.',
    checklist: ['Custom Brand Store hierarchy', 'Comparison table modules', 'Mobile-first imagery'],
  },
  {
    id: 'ams',
    label: 'Sponsored Ads & Margin Control',
    metric: 'Inventory-Aware Bidding',
    detail:
      'Tightly segmented exact/phrase campaigns, weekly negative-keyword pruning, and budget shifts tied to live stock health.',
    checklist: ['Branded vs. non-branded split', 'Negative search term harvesting', 'ACoS & margin alignment'],
  },
];

const GROWTH_LAYERS = [
  {
    id: 'crawl',
    label: 'Technical Crawl & Core Vitals',
    status: 'Clean Indexation',
    detail:
      'Eliminate duplicate URLs, redirect chains, and render-blocking scripts while ensuring crisp semantic HTML hierarchy.',
    outputs: ['XML Sitemap & Robots Hygiene', 'Canonical URL Architecture', 'Fast First Contentful Paint'],
  },
  {
    id: 'schema',
    label: 'Schema.org & Entity Graph',
    status: 'Machine Readable',
    detail:
      'Deploy unambiguous JSON-LD for Organization, Service, Product, and FAQ entities so crawlers and LLMs verify context.',
    outputs: ['Organization & LocalBusiness JSON-LD', 'Service & Offer Markup', 'Consistent Entity Naming'],
  },
  {
    id: 'aeo',
    label: 'Answer Engine & Buyer-Intent',
    status: 'AEO Ready',
    detail:
      'Structure factual answers, verified case evidence, and direct comparison copy around real commercial buyer questions.',
    outputs: ['Direct Q&A Content Blocks', 'Verified Case Evidence Links', 'Zero Fluff Technical Guides'],
  },
];

export function renderServiceVisualizer(slug) {
  if (slug === 'product-engineering') {
    const active = ARCH_LAYERS[0];
    return `
      <div class="visualizer-dark viz-card-pad" data-visualizer="${escapeHtml(slug)}">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem 1rem;padding-bottom:1rem;border-bottom:1px solid #1e1b4b;margin-bottom:1.25rem">
          <div>
            <p style="font-family:var(--font-mono);font-size:0.6875rem;color:var(--coral-400);text-transform:uppercase;letter-spacing:0.06em">Interactive Blueprint</p>
            <h3 style="font-size:1rem;font-weight:700;color:#ffffff;margin-top:0.25rem">Full-Stack System Architecture</h3>
          </div>
          <span style="font-family:var(--font-mono);font-size:0.6875rem;color:#c7d2fe;background:rgba(15,3,102,0.85);padding:0.25rem 0.625rem;border:1px solid #312e81">4 Layers</span>
        </div>

        <div class="grid-12" style="gap:1.25rem;align-items:start">
          <div class="lg-span-5" style="display:flex;flex-direction:column;gap:0.5rem">
            ${ARCH_LAYERS.map(
              (layer, idx) => `
              <button type="button" class="viz-row-btn${idx === 0 ? ' is-active' : ''}" data-viz-arch="${escapeHtml(layer.id)}">
                <span style="font-family:var(--font-mono);font-size:0.75rem;font-weight:600">${escapeHtml(layer.label)}</span>
                ${ICONS.arrowRight('w-3-5 h-3-5')}
              </button>`
            ).join('')}
          </div>
          <div class="lg-span-7" data-viz-arch-detail style="background:rgba(15,3,102,0.65);border:1px solid #312e81;padding:1.25rem">
            <p style="font-family:var(--font-mono);font-size:0.75rem;color:var(--coral-400)">${escapeHtml(active.role)}</p>
            <p style="font-size:0.875rem;color:#e0e7ff;line-height:1.65;margin-top:0.625rem">${escapeHtml(active.detail)}</p>
            <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-top:1rem">
              ${active.items.map((item) => `<span class="tag-chip-dark">${escapeHtml(item)}</span>`).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (slug === 'ai-automation') {
    const active = AI_STEPS[0];
    return `
      <div class="visualizer-dark viz-card-pad" data-visualizer="${escapeHtml(slug)}">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem 1rem;padding-bottom:1rem;border-bottom:1px solid #1e1b4b;margin-bottom:1.25rem">
          <div>
            <p style="font-family:var(--font-mono);font-size:0.6875rem;color:var(--coral-400);text-transform:uppercase;letter-spacing:0.06em">Interactive Flow</p>
            <h3 style="font-size:1rem;font-weight:700;color:#ffffff;margin-top:0.25rem">Governed AI &amp; Document Pipeline</h3>
          </div>
          <span style="font-family:var(--font-mono);font-size:0.6875rem;color:#c7d2fe;background:rgba(15,3,102,0.85);padding:0.25rem 0.625rem;border:1px solid #312e81">Click Stages</span>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-bottom:1.25rem">
          ${AI_STEPS.map(
            (s, idx) => `
            <button type="button" class="viz-tab${idx === 0 ? ' is-active' : ''}" data-viz-ai="${escapeHtml(s.step)}">
              <span>${escapeHtml(s.step)} · ${escapeHtml(s.name.split(' ')[0])}</span>
            </button>`
          ).join('')}
        </div>

        <div data-viz-ai-detail style="background:rgba(15,3,102,0.65);border:1px solid #312e81;padding:1.25rem">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.5rem">
            <h4 style="font-size:1rem;font-weight:700;color:#ffffff">${escapeHtml(active.step)} — ${escapeHtml(active.name)}</h4>
            <span class="tag-chip-dark">${escapeHtml(active.rule)}</span>
          </div>
          <p style="font-size:0.875rem;color:#e0e7ff;line-height:1.65;margin-top:0.75rem">${escapeHtml(active.summary)}</p>
        </div>
      </div>
    `;
  }

  if (slug === 'creative-studio') {
    const active = CREATIVE_MODES[0];
    return `
      <div class="card-frame viz-card-pad" style="background:var(--surface-tint)" data-visualizer="${escapeHtml(slug)}">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;padding-bottom:1rem;border-bottom:1px solid var(--slate-200);margin-bottom:1.25rem">
          <div>
            <p class="eyebrow-mono" style="margin-bottom:0.125rem">Design System Sandbox</p>
            <h3 style="font-size:1rem;font-weight:700;color:var(--slate-950)">Clarity-First UI &amp; Brand Architecture</h3>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:0.375rem">
            ${CREATIVE_MODES.map(
              (m, idx) => `
              <button type="button" class="filter-btn${idx === 0 ? ' is-active' : ''}" data-viz-creative="${escapeHtml(m.id)}">
                ${escapeHtml(m.label)}
              </button>`
            ).join('')}
          </div>
        </div>
        <div data-viz-creative-detail style="background:#ffffff;border:1px solid var(--slate-200);padding:1.25rem">
          <h4 style="font-size:1rem;font-weight:700;color:var(--slate-950)">${escapeHtml(active.title)}</h4>
          <p style="font-size:0.875rem;color:var(--slate-600);line-height:1.65;margin-top:0.5rem">${escapeHtml(active.caption)}</p>
          <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-top:1rem">
            ${active.tokens.map((t) => `<span class="tag-chip">${escapeHtml(t)}</span>`).join('')}
          </div>
        </div>
      </div>
    `;
  }

  if (slug === 'commerce-growth') {
    const active = COMMERCE_PILLARS[0];
    return `
      <div class="card-frame viz-card-pad" style="background:var(--surface-tint)" data-visualizer="${escapeHtml(slug)}">
        <div style="padding-bottom:1rem;border-bottom:1px solid var(--slate-200);margin-bottom:1.25rem">
          <p class="eyebrow-mono" style="margin-bottom:0.125rem">Marketplace Operating Model</p>
          <h3 style="font-size:1rem;font-weight:700;color:var(--slate-950)">Connected Catalogue, Creative &amp; Ad Governance</h3>
        </div>
        <div class="grid-12" style="gap:1.25rem;align-items:start">
          <div class="lg-span-5" style="display:flex;flex-direction:column;gap:0.5rem">
            ${COMMERCE_PILLARS.map(
              (p, idx) => `
              <button type="button" class="viz-light-row-btn${idx === 0 ? ' is-active' : ''}" data-viz-commerce="${escapeHtml(p.id)}">
                <span style="font-size:0.8125rem;font-weight:600">${escapeHtml(p.label)}</span>
                ${ICONS.arrowRight('w-3-5 h-3-5')}
              </button>`
            ).join('')}
          </div>
          <div class="lg-span-7" data-viz-commerce-detail style="background:#ffffff;border:1px solid var(--slate-200);padding:1.25rem">
            <p style="font-family:var(--font-mono);font-size:0.75rem;color:var(--coral-700)">${escapeHtml(active.metric)}</p>
            <p style="font-size:0.875rem;color:var(--slate-600);line-height:1.65;margin-top:0.5rem">${escapeHtml(active.detail)}</p>
            <ul style="margin-top:1rem;display:flex;flex-direction:column;gap:0.5rem">
              ${active.checklist
                .map(
                  (c) => `<li style="display:flex;align-items:center;gap:0.5rem;font-size:0.8125rem;font-weight:500;color:var(--slate-800)">
                    <span style="color:var(--coral-700)">${ICONS.check('w-4 h-4')}</span>
                    <span>${escapeHtml(c)}</span>
                  </li>`
                )
                .join('')}
            </ul>
          </div>
        </div>
      </div>
    `;
  }

  // digital-growth-seo-aeo
  const active = GROWTH_LAYERS[0];
  return `
    <div class="visualizer-dark viz-card-pad" data-visualizer="${escapeHtml(slug)}">
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;padding-bottom:1rem;border-bottom:1px solid #1e1b4b;margin-bottom:1.25rem">
        <div>
          <p style="font-family:var(--font-mono);font-size:0.6875rem;color:var(--coral-400);text-transform:uppercase;letter-spacing:0.06em">Search &amp; Entity Diagnostic</p>
          <h3 style="font-size:1rem;font-weight:700;color:#ffffff;margin-top:0.25rem">Technical SEO + Answer Engine Architecture</h3>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:0.375rem">
          ${GROWTH_LAYERS.map(
            (g, idx) => `
            <button type="button" class="viz-tab${idx === 0 ? ' is-active' : ''}" data-viz-growth="${escapeHtml(g.id)}">
              ${escapeHtml(g.label.split(' ')[0])}
            </button>`
          ).join('')}
        </div>
      </div>
      <div data-viz-growth-detail style="background:rgba(15,3,102,0.65);border:1px solid #312e81;padding:1.25rem">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.5rem">
          <h4 style="font-size:1rem;font-weight:700;color:#ffffff">${escapeHtml(active.label)}</h4>
          <span class="tag-chip-dark">${escapeHtml(active.status)}</span>
        </div>
        <p style="font-size:0.875rem;color:#e0e7ff;line-height:1.65;margin-top:0.625rem">${escapeHtml(active.detail)}</p>
        <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-top:1rem">
          ${active.outputs.map((o) => `<span class="tag-chip-dark">${escapeHtml(o)}</span>`).join('')}
        </div>
      </div>
    </div>
  `;
}

export function mountServiceVisualizer(container, slug) {
  const root = container.querySelector(`[data-visualizer="${slug}"]`);
  if (!root) return () => {};

  const handleClick = (e) => {
    const archBtn = e.target.closest('[data-viz-arch]');
    if (archBtn) {
      const id = archBtn.getAttribute('data-viz-arch');
      const item = ARCH_LAYERS.find((x) => x.id === id);
      if (!item) return;
      root.querySelectorAll('[data-viz-arch]').forEach((b) => {
        b.classList.toggle('is-active', b === archBtn);
      });
      const detailEl = root.querySelector('[data-viz-arch-detail]');
      if (detailEl) {
        detailEl.innerHTML = `
          <p style="font-family:var(--font-mono);font-size:0.75rem;color:var(--coral-400)">${escapeHtml(item.role)}</p>
          <p style="font-size:0.875rem;color:#e0e7ff;line-height:1.65;margin-top:0.625rem">${escapeHtml(item.detail)}</p>
          <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-top:1rem">
            ${item.items.map((x) => `<span class="tag-chip-dark">${escapeHtml(x)}</span>`).join('')}
          </div>
        `;
      }
      return;
    }

    const aiBtn = e.target.closest('[data-viz-ai]');
    if (aiBtn) {
      const step = aiBtn.getAttribute('data-viz-ai');
      const item = AI_STEPS.find((x) => x.step === step);
      if (!item) return;
      root.querySelectorAll('[data-viz-ai]').forEach((b) => {
        b.classList.toggle('is-active', b === aiBtn);
      });
      const detailEl = root.querySelector('[data-viz-ai-detail]');
      if (detailEl) {
        detailEl.innerHTML = `
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.5rem">
            <h4 style="font-size:1rem;font-weight:700;color:#ffffff">${escapeHtml(item.step)} — ${escapeHtml(item.name)}</h4>
            <span class="tag-chip-dark">${escapeHtml(item.rule)}</span>
          </div>
          <p style="font-size:0.875rem;color:#e0e7ff;line-height:1.65;margin-top:0.75rem">${escapeHtml(item.summary)}</p>
        `;
      }
      return;
    }

    const crBtn = e.target.closest('[data-viz-creative]');
    if (crBtn) {
      const id = crBtn.getAttribute('data-viz-creative');
      const item = CREATIVE_MODES.find((x) => x.id === id);
      if (!item) return;
      root.querySelectorAll('[data-viz-creative]').forEach((b) => {
        b.classList.toggle('is-active', b === crBtn);
      });
      const detailEl = root.querySelector('[data-viz-creative-detail]');
      if (detailEl) {
        detailEl.innerHTML = `
          <h4 style="font-size:1rem;font-weight:700;color:var(--slate-950)">${escapeHtml(item.title)}</h4>
          <p style="font-size:0.875rem;color:var(--slate-600);line-height:1.65;margin-top:0.5rem">${escapeHtml(item.caption)}</p>
          <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-top:1rem">
            ${item.tokens.map((t) => `<span class="tag-chip">${escapeHtml(t)}</span>`).join('')}
          </div>
        `;
      }
      return;
    }

    const cmBtn = e.target.closest('[data-viz-commerce]');
    if (cmBtn) {
      const id = cmBtn.getAttribute('data-viz-commerce');
      const item = COMMERCE_PILLARS.find((x) => x.id === id);
      if (!item) return;
      root.querySelectorAll('[data-viz-commerce]').forEach((b) => {
        b.classList.toggle('is-active', b === cmBtn);
      });
      const detailEl = root.querySelector('[data-viz-commerce-detail]');
      if (detailEl) {
        detailEl.innerHTML = `
          <p style="font-family:var(--font-mono);font-size:0.75rem;color:var(--coral-700)">${escapeHtml(item.metric)}</p>
          <p style="font-size:0.875rem;color:var(--slate-600);line-height:1.65;margin-top:0.5rem">${escapeHtml(item.detail)}</p>
          <ul style="margin-top:1rem;display:flex;flex-direction:column;gap:0.5rem">
            ${item.checklist
              .map(
                (c) => `<li style="display:flex;align-items:center;gap:0.5rem;font-size:0.8125rem;font-weight:500;color:var(--slate-800)">
                  <span style="color:var(--coral-700)">${ICONS.check('w-4 h-4')}</span>
                  <span>${escapeHtml(c)}</span>
                </li>`
              )
              .join('')}
          </ul>
        `;
      }
      return;
    }

    const grBtn = e.target.closest('[data-viz-growth]');
    if (grBtn) {
      const id = grBtn.getAttribute('data-viz-growth');
      const item = GROWTH_LAYERS.find((x) => x.id === id);
      if (!item) return;
      root.querySelectorAll('[data-viz-growth]').forEach((b) => {
        b.classList.toggle('is-active', b === grBtn);
      });
      const detailEl = root.querySelector('[data-viz-growth-detail]');
      if (detailEl) {
        detailEl.innerHTML = `
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.5rem">
            <h4 style="font-size:1rem;font-weight:700;color:#ffffff">${escapeHtml(item.label)}</h4>
            <span class="tag-chip-dark">${escapeHtml(item.status)}</span>
          </div>
          <p style="font-size:0.875rem;color:#e0e7ff;line-height:1.65;margin-top:0.625rem">${escapeHtml(item.detail)}</p>
          <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-top:1rem">
            ${item.outputs.map((o) => `<span class="tag-chip-dark">${escapeHtml(o)}</span>`).join('')}
          </div>
        `;
      }
    }
  };

  root.addEventListener('click', handleClick);
  return () => root.removeEventListener('click', handleClick);
}
