export const COMPANY_INFO = {
  brandName: 'DigiExcel',
  legalName: 'DigiExcel Technologies Private Limited',
  positioning: 'A Unified Digital Engineering, AI and Growth Partner',
  foundedYear: '2019',
  headquarters: 'Ground Floor, MCT House, New Friends Colony, New Delhi, 110025',
  shortLocation: 'New Delhi, India',
  operatingModel: 'Remote-first across global markets',
  markets: [
    'India',
    'United States',
    'UAE',
    'United Kingdom',
    'Canada',
    'Singapore',
    'Australia',
  ],
  email: 'Info@digiexcel.in',
  phone: '011 41864029',
  phoneHref: 'tel:+911141864029',
  social: {
    linkedin: 'https://www.linkedin.com/company/digiexcel-services/',
    instagram: 'https://instagram.com/digiexcelservices',
  },
  qualityMethodology: [
    {
      name: 'PDCA (Plan-Do-Check-Act)',
      detail:
        'Iterative planning, validation, and release verification across every engineering and growth sprint.',
    },
    {
      name: 'FMA (Failure Mode Analysis)',
      detail:
        'Proactive risk checks across integrations, permissions, and deployment pipelines before launch.',
    },
  ],
};

export const SERVICES = [
  {
    slug: 'product-engineering',
    number: '01',
    title: 'Product Engineering',
    shortTitle: 'Product Engineering',
    tagline: 'From first idea to scalable digital product. We engineer technology that works.',
    summary:
      'Custom software, SaaS platforms, MVPs, APIs, cloud architecture, and application modernisation built for longevity.',
    heroDescription:
      'We architect and ship SaaS products, enterprise web portals, mobile apps, and modernised legacy systems engineered for real-world scale.',
    problemStatement: 'Good engineering outlasts the first release.',
    problemDetail:
      'Fragile APIs and rushed architectures slow teams down after launch. We unify system design, full-stack development, cloud DevOps, and QA into one disciplined practice.',
    includes: [
      {
        title: 'Custom Software & SaaS Development',
        description:
          'End-to-end architecture and full-stack delivery of multi-tenant SaaS products, operational portals, and business systems.',
      },
      {
        title: 'MVP Development for Startups',
        description:
          'Focused version-one builds engineered cleanly enough to validate market demand without discarding the codebase later.',
      },
      {
        title: 'Web, Mobile & Cross-Platform Apps',
        description:
          'Fast, responsive web applications alongside React Native and Flutter mobile products built for production use.',
      },
      {
        title: 'API & Third-Party Integrations',
        description:
          'Connect payments, ERPs, CRMs, identity providers, and partner feeds via reliable REST APIs and webhook pipelines.',
      },
      {
        title: 'Application Modernisation & Cloud',
        description:
          'Upgrade fragmented workflows and legacy software onto containerised cloud infrastructure with CI/CD pipelines.',
      },
      {
        title: 'QA, Testing & Dedicated Teams',
        description:
          'PDCA and FMA quality assurance paired with dedicated engineering squads aligned to your roadmap.',
      },
    ],
    technologies: [
      'React',
      'Next.js',
      'Vue.js',
      'JavaScript',
      'TypeScript',
      'Node.js',
      'NestJS',
      'Python',
      'Go',
      'PHP',
      'Laravel',
      'React Native',
      'Flutter',
      'PostgreSQL',
      'MySQL',
      'MongoDB',
      'DynamoDB',
      'Redis',
      'AWS',
      'Docker',
      'CI/CD',
    ],
    useCases: [
      {
        title: 'Enterprise Partner & Channel Portals',
        context:
          'Centralising onboarding, claims, rebates, approvals, and audit trails across distributed reseller networks.',
      },
      {
        title: 'B2B SaaS Launches',
        context:
          'Shipping version-one platforms with role-based access control, billing, and modular data schemas.',
      },
      {
        title: 'Core System Modernisation',
        context:
          'Upgrading fragmented spreadsheets and legacy workflows into cloud-ready web applications.',
      },
    ],
    relatedCaseStudies: ['tp-link-partner-portal', 'bitsproof-digital-identity'],
    engagementOptions: [
      {
        title: 'Defined Product Build',
        description: 'Scoped delivery for an MVP, platform release, or modernisation milestone.',
      },
      {
        title: 'Dedicated Engineering Team',
        description: 'Focused full-stack capacity embedded alongside your product roadmap.',
      },
      {
        title: 'Specialist Engineering Support',
        description: 'Targeted frontend, backend, database, cloud, or QA expertise.',
      },
    ],
  },
  {
    slug: 'ai-automation',
    number: '02',
    title: 'AI & Automation',
    shortTitle: 'AI & Automation',
    tagline: 'Make your business smarter with practical AI and automation.',
    summary:
      'Task-focused AI agents, workflow automation, RAG knowledge systems, copilots, and document intelligence built for production.',
    heroDescription:
      'We connect language models and automation directly to your existing APIs, permissions, and approval rules so teams eliminate manual bottlenecks.',
    problemStatement: 'Start with the operational bottleneck, not the hype.',
    problemDetail:
      'Not every workflow needs an autonomous agent. We map where manual hand-offs, document checks, or scattered knowledge slow teams down—then engineer reliable AI around clear business rules.',
    includes: [
      {
        title: 'AI Agent & Multi-Agent Systems',
        description:
          'Task-oriented agents connecting models with internal APIs, business logic, and human review gates.',
      },
      {
        title: 'Workflow & Process Automation',
        description:
          'Eliminate manual hand-offs, invoice checks, and repetitive routing with reliable automation pipelines.',
      },
      {
        title: 'AI Copilots & Assistants',
        description:
          'Context-aware copilots embedded inside existing tools to assist staff with lookup, drafting, and triage.',
      },
      {
        title: 'RAG & Knowledge Systems',
        description:
          'Connect language models to curated company SOPs and records with strict role permissions.',
      },
      {
        title: 'Document Intelligence',
        description:
          'Extract, classify, validate, and structure data from invoices, IDs, and unstructured files.',
      },
      {
        title: 'LLM & API Integrations',
        description:
          'Embed AI capabilities into existing software with clean APIs, evaluation checks, and guardrails.',
      },
    ],
    technologies: [
      'LLMs',
      'RAG Pipelines',
      'AI Agents',
      'Document OCR & Parsing',
      'Workflow Automation',
      'Python',
      'Node.js',
      'Vector Indexing',
      'REST & Webhook Bridges',
    ],
    useCases: [
      {
        title: 'Automated Invoice & Claim Checks',
        context:
          'Cross-checking uploaded partner invoices against scheme rules and flagging duplicates before finance approval.',
      },
      {
        title: 'Internal Knowledge Retrieval',
        context:
          'Helping operations teams query policy manuals and product specifications with traceable source citations.',
      },
      {
        title: 'Document-Heavy Onboarding',
        context:
          'Automating identity and compliance document extraction during vendor or customer onboarding.',
      },
    ],
    relatedCaseStudies: ['bitsproof-digital-identity', 'tp-link-partner-portal'],
    engagementOptions: [
      {
        title: 'Use-Case Validation & PoC',
        description: 'Test retrieval accuracy and latency on real operational data before scaling.',
      },
      {
        title: 'Production AI Integration',
        description: 'Build the APIs, permissions, UI, and monitoring needed for live operations.',
      },
      {
        title: 'Continuous Tuning & Evaluation',
        description: 'Refine prompts, retrieval quality, and workflow routing from live feedback.',
      },
    ],
  },
  {
    slug: 'creative-studio',
    number: '03',
    title: 'Creative Studio',
    shortTitle: 'Creative Studio',
    tagline: 'Design with a reason. Built to clarify and convert.',
    summary:
      'Product UI/UX, corporate websites, Figma design systems, brand identity, and conversion creatives engineered for hand-off.',
    heroDescription:
      'We turn complex software workflows and business offerings into clear interfaces, reusable design systems, and cohesive brand experiences.',
    problemStatement: 'Clarity always beats decoration.',
    problemDetail:
      'Visual clutter and inconsistent interfaces erode user confidence. Our designers work directly alongside engineers to build structured design systems that translate cleanly into production code.',
    includes: [
      {
        title: 'UI/UX & Product Design',
        description:
          'Intuitive user journeys, wireframes, and multi-role product interfaces built around task completion.',
      },
      {
        title: 'Website Design & Redesign',
        description:
          'Modern corporate websites and landing pages structured for clarity, speed, and lead conversion.',
      },
      {
        title: 'Design Systems & Figma Tokens',
        description:
          'Reusable component libraries, typography scales, and visual rules built for clean developer hand-off.',
      },
      {
        title: 'Brand Identity & Visual Systems',
        description:
          'Cohesive brand guidelines, colour systems, and presentation templates across digital touchpoints.',
      },
      {
        title: 'Marketing Creatives & Motion',
        description:
          'Purposeful campaign visuals, marketplace brand assets, and refined interface motion.',
      },
      {
        title: 'UX Optimisation',
        description:
          'Audit live products and sites to remove navigation friction and strengthen user comprehension.',
      },
    ],
    technologies: [
      'Figma',
      'Design Systems',
      'Interactive Prototyping',
      'UI/UX Architecture',
      'Component Tokens',
      'Motion Design',
    ],
    useCases: [
      {
        title: 'Complex Workflow Simplification',
        context:
          'Structuring multi-tier approval dashboards so non-technical teams act quickly without training overhead.',
      },
      {
        title: 'Corporate Web Consolidation',
        context:
          'Unifying fragmented service sites under one coherent enterprise visual language.',
      },
      {
        title: 'Campaign & Marketplace Asset Kits',
        context:
          'Producing consistent A+ visual modules and product launch creatives across channels.',
      },
    ],
    relatedCaseStudies: ['tp-link-partner-portal', 'bitsproof-digital-identity'],
    engagementOptions: [
      {
        title: 'Product UX & Design System Sprint',
        description: 'End-to-end product flows and a developer-ready Figma library.',
      },
      {
        title: 'Website Redesign',
        description: 'Refreshed information architecture, visual direction, and responsive layouts.',
      },
      {
        title: 'Ongoing Creative Retainer',
        description: 'Continuous UI refinement, campaign creatives, and brand support.',
      },
    ],
  },
  {
    slug: 'commerce-growth',
    number: '04',
    title: 'Commerce & Marketplace Growth',
    shortTitle: 'Commerce Growth',
    tagline: 'Make every marketplace shelf work harder.',
    summary:
      'E-commerce builds, Amazon & marketplace management, sponsored ads, A+ content, brand stores, and inventory intelligence.',
    heroDescription:
      'We connect catalogue precision, high-converting A+ storytelling, and disciplined sponsored ad bidding to turn marketplace traffic into profitable sales.',
    problemStatement: 'Marketplaces fail when ads, listings, and stock work in silos.',
    problemDetail:
      'Weak product titles hurt organic ranking, bare listings stall conversion, and unmanaged ad spend burns margin. Our commerce team aligns catalogue, creative, and performance under one roof.',
    includes: [
      {
        title: 'E-commerce & Brand Stores',
        description:
          'Custom D2C storefronts and multi-page Amazon Brand Stores engineered to grow basket size.',
      },
      {
        title: 'Marketplace & Amazon Management',
        description:
          'End-to-end marketplace operations, catalogue governance, and quick-commerce readiness.',
      },
      {
        title: 'Sponsored Ads (AMS) Management',
        description:
          'Disciplined keyword targeting, negative-match control, and ROAS-focused bid optimisation.',
      },
      {
        title: 'Listing & Catalogue Optimisation',
        description:
          'Search-aligned titles, structured attributes, and clean SKU taxonomy built for marketplace ranking.',
      },
      {
        title: 'A+ Content & Product Creatives',
        description:
          'Rich comparison charts and product visuals that convert detail-page visitors into buyers.',
      },
      {
        title: 'Competitor & Inventory Intelligence',
        description:
          'Align ad spend and promotions with stock health and real-time category positioning.',
      },
    ],
    technologies: [
      'Amazon Marketplace & AMS',
      'Catalogue & SKU Feeds',
      'E-commerce Platforms',
      'Marketplace Analytics',
      'A+ Content Modules',
      'Quick-Commerce Operations',
    ],
    useCases: [
      {
        title: 'Hardware Catalogue Scaling',
        context:
          'Structuring broad electronics catalogues with consistent specs, A+ tables, and targeted sponsored ads.',
      },
      {
        title: 'Brand Store & Conversion Lift',
        context:
          'Replacing plain SKU listings with cohesive brand storefronts and tested visual modules.',
      },
      {
        title: 'Ad Spend Efficiency Audit',
        context:
          'Cutting wasted spend on non-converting terms and aligning bids to healthy inventory.',
      },
    ],
    relatedCaseStudies: ['tp-link-partner-portal'],
    engagementOptions: [
      {
        title: 'Marketplace Audit & Setup',
        description: 'Catalogue restructuring, keyword mapping, and initial Brand Store / A+ build.',
      },
      {
        title: 'Ongoing Marketplace & Ads Management',
        description: 'Continuous campaign optimisation, listing updates, and performance reporting.',
      },
      {
        title: 'Specialist Creative & A+ Projects',
        description: 'Focused creative upgrades for flagship product lines.',
      },
    ],
  },
  {
    slug: 'digital-growth-seo-aeo',
    number: '05',
    title: 'Digital Growth, SEO & AEO',
    shortTitle: 'Growth, SEO & AEO',
    tagline: 'Stay discoverable across traditional and AI-driven search.',
    summary:
      'Technical SEO, content strategy, Answer Engine Optimisation (AEO), performance marketing, and conversion optimisation.',
    heroDescription:
      'We strengthen technical site architecture, structured Schema.org entities, and buyer-intent content so both search engines and AI answer tools find you first.',
    problemStatement: 'Search is changing, yet technical clarity still wins.',
    problemDetail:
      'Traditional search and conversational AI systems both reward clean architecture, structured entities, and authoritative content. Our growth team pairs directly with engineers to ship real technical fixes.',
    includes: [
      {
        title: 'Technical, On-Page & Local SEO',
        description:
          'Fix crawlability, indexation, sitemaps, internal linking, Core Web Vitals, and local authority.',
      },
      {
        title: 'Answer Engine Optimisation (AEO)',
        description:
          'Structure Schema.org entities and clear factual content so AI search tools parse your brand accurately.',
      },
      {
        title: 'Content & Keyword Strategy',
        description:
          'Map commercial and technical search demand into focused content that builds topical authority.',
      },
      {
        title: 'Performance & Search Experience',
        description:
          'Partner directly with frontend engineers to improve page speed, semantic HTML, and conversion flows.',
      },
      {
        title: 'Digital & Performance Marketing',
        description:
          'Targeted Google Ads, social media growth, conversion optimisation, and marketing automation.',
      },
    ],
    technologies: [
      'Technical SEO & Crawling',
      'Schema.org JSON-LD',
      'Core Web Vitals',
      'AEO Content Architecture',
      'Google Ads & Analytics',
      'Marketing Automation',
    ],
    useCases: [
      {
        title: 'B2B Search Architecture Overhaul',
        context:
          'Resolving indexation bloat, consolidating duplicate pages, and deploying structured schema.',
      },
      {
        title: 'AEO & Entity Readiness',
        context:
          'Structuring service pages and FAQs into clear formats suited for answer engines.',
      },
      {
        title: 'Full-Funnel Lead Acquisition',
        context:
          'Pairing organic search foundations with targeted paid search and high-clarity landing pages.',
      },
    ],
    relatedCaseStudies: ['college-option-platform'],
    engagementOptions: [
      {
        title: 'Technical SEO & AEO Foundation',
        description: 'Comprehensive crawl audit, schema implementation, and site architecture fixes.',
      },
      {
        title: 'Ongoing Organic & Content Growth',
        description: 'Sustained keyword mapping, editorial execution, and search reporting.',
      },
      {
        title: 'Integrated Performance Campaigns',
        description: 'Coordinated paid search, landing page design, and conversion tracking.',
      },
    ],
  },
];

export const CLIENT_MARKS = [
  { name: 'Wigzo', sector: 'MarTech & SaaS', logo: '/assets/clients/wigzo.png' },
  { name: 'Bitxia', sector: 'Technology', logo: '/assets/clients/bitxia.png' },
  { name: 'Sutraa Techno', sector: 'Enterprise Solutions', logo: '/assets/clients/sutraa.png' },
  { name: 'College Option', sector: 'EdTech & Reviews', logo: '/assets/clients/college-option.png' },
  { name: 'Way2Writers', sector: 'Content & Publishing', logo: '/assets/clients/way2writers.png' },
  { name: 'BTB Digital', sector: 'Digital Commerce', logo: '/assets/clients/btb.png' },
  { name: 'TP-Link', sector: 'Networking & Hardware' },
  { name: 'Kioxia', sector: 'Semiconductor & Memory' },
  { name: 'Stride One', sector: 'Financial Services' },
  { name: 'PerfectID', sector: 'Telecom & Identity' },
  { name: 'BitsProof', sector: 'Digital Identity & AI' },
  { name: 'Startup Pedia', sector: 'Digital Media' },
  { name: 'Avook', sector: 'Consumer Technology' },
  { name: 'SpecX', sector: 'Technology & Commerce' },
];

export const CASE_STUDIES = [
  {
    slug: 'tp-link-partner-portal',
    client: 'TP-Link',
    category: 'Product Engineering',
    capabilities: ['Product Engineering', 'Platform Development', 'Digital Experience', 'Document Validation'],
    headline: 'Bringing a Nationwide Partner Ecosystem Onto One Digital Platform',
    summary:
      'Built a centralised Partner Engagement Platform digitising onboarding, claims, rebates, stock validation, approvals, and governance.',
    challenge:
      'Managing schemes, claims, rewards, and stock validation across distributors and resellers via emails and spreadsheets caused duplication and delayed audit visibility.',
    approach:
      'Approached as a unified business transformation—mapping partner, sales, admin, and finance workflows across presentation, API, rules, and data layers.',
    solutionDelivered:
      'Delivered a multi-portal web platform with role-based access, configurable scheme rules, duplicate invoice checks, stock tracking, and audit-ready dashboards.',
    technologies: ['React', 'Node.js', 'Express', 'Prisma ORM', 'MySQL', 'JWT & RBAC', 'S3-Compatible Storage', 'OCR-Ready Validation'],
    keyFeatures: [
      'Centralised partner onboarding, tiering, regional mapping, and identity verification',
      'Digital claims lifecycle with invoice upload, product mapping, and duplicate prevention',
      'Configurable business rules engine for quarterly targets, volume thresholds, and rebates',
      'Stock validation and opening-to-closing movement tracking across verticals',
      'Multi-level approval routing across sales, regional, admin, and finance roles',
      'Traceable audit logs, role-based permissions, and export-ready management dashboards',
    ],
    verifiedScope: [
      { label: 'Core Modules Delivered', value: '15+' },
      { label: 'User Groups Defined', value: '5 Roles' },
      { label: 'Digitised Workflows', value: '30+' },
      { label: 'Claims Lifecycle', value: 'End-to-End Digital' },
    ],
    scopeNote:
      'Figures above describe verified platform architecture and functional scope delivered in production; client financial outcomes remain confidential.',
    image: '/src/assets/images/case_tplink_gold_1797311029502.jpg',
    featured: true,
    architectureLayers: [
      { layer: 'Presentation Layer', items: ['Partner Portal', 'Admin Portal', 'Sales Portal'] },
      { layer: 'API & Identity Layer', items: ['REST APIs', 'JWT Authentication', 'RBAC Permissions'] },
      { layer: 'Business Services', items: ['Claims Engine', 'Reward Engine', 'Rebate Programs', 'Stock Validation'] },
      { layer: 'Data & Cloud Layer', items: ['Prisma ORM', 'MySQL Database', 'S3-Compatible Storage', 'Audit Logs'] },
    ],
    workflowSteps: [
      { step: '01', title: 'Submit', detail: 'Partner selects active scheme, maps products, and uploads supporting invoice.' },
      { step: '02', title: 'Validate', detail: 'System verifies invoice format, dates, document completeness, and duplicates.' },
      { step: '03', title: 'Evaluate', detail: 'Business rules check partner tier, product eligibility, and volume thresholds.' },
      { step: '04', title: 'Approve', detail: 'Sales, regional, admin, and finance teams review via controlled RBAC queues.' },
      { step: '05', title: 'Reward', detail: 'Approved claims trigger reward calculation and settlement-ready outputs.' },
      { step: '06', title: 'Notify', detail: 'Automated status updates keep partners and internal teams aligned in real time.' },
    ],
    comparison: {
      traditional: [
        'Email-based claim submissions and follow-ups',
        'Spreadsheet tracking with duplicate data entry',
        'Manual invoice cross-checking and reward verification',
        'Limited visibility into approval bottlenecks',
        'Fragmented audit history and delayed management reports',
      ],
      digital: [
        'Centralised partner, sales, and admin portals',
        'Configurable rule engine for schemes and rebates',
        'Structured multi-tier approval flow with full audit logs',
        'Real-time claim status visibility for all stakeholders',
        'Cloud-ready architecture with OCR/AI validation extensibility',
      ],
    },
  },
  {
    slug: 'bitsproof-digital-identity',
    client: 'BitsProof',
    category: 'AI & Automation',
    capabilities: ['Product Engineering', 'AI & Automation', 'Digital Experience'],
    headline: 'Building an AI-Powered Platform Around Enterprise Digital Identity',
    summary:
      'Engineered an AI-assisted Digital Identity Platform for secure user onboarding, document verification, and enterprise governance.',
    challenge:
      'Identity platforms must keep onboarding friction low while maintaining rigorous verification accuracy, auditability, and enterprise access controls.',
    approach:
      'Paired responsive onboarding UX with automated document intelligence, structured verification rules, and clear human exception review.',
    solutionDelivered:
      'Built an enterprise identity platform combining document extraction, automated validation checks, verification audit logs, and role-governed controls.',
    technologies: ['React', 'TypeScript', 'Node.js', 'Document Intelligence', 'AI Verification Pipelines', 'Cloud Infrastructure'],
    keyFeatures: [
      'Guided multi-step digital onboarding and verification flows',
      'Automated document extraction and verification validation checks',
      'Enterprise identity administration with traceable verification records',
      'Clean separation between automated verification and human exception review',
    ],
    verifiedScope: [
      { label: 'Core Focus', value: 'Identity & AI Verification' },
      { label: 'Primary Disciplines', value: 'Engineering + AI + UX' },
      { label: 'Deployment Target', value: 'Enterprise Onboarding' },
    ],
    scopeNote:
      'Project overview reflects verified capabilities documented across DigiExcel portfolio records.',
    image: '/src/assets/images/case_bitsproof_identity_1797250358815.jpg',
    featured: true,
    architectureLayers: [
      { layer: 'Experience Layer', items: ['Guided Onboarding UI', 'Enterprise Admin Console', 'Audit View'] },
      { layer: 'Verification Pipeline', items: ['Document Capture', 'AI Extraction & Classification', 'Rule Checks'] },
      { layer: 'Governance & Storage', items: ['Encrypted Identity Records', 'Role Permissions', 'Verification Logs'] },
    ],
    workflowSteps: [
      { step: '01', title: 'Onboard', detail: 'User initiates guided identity verification inside a responsive web workflow.' },
      { step: '02', title: 'Extract', detail: 'Document intelligence parses submitted records and structures key attributes.' },
      { step: '03', title: 'Verify', detail: 'Automated checks validate consistency and flag anomalies for review.' },
      { step: '04', title: 'Govern', detail: 'Enterprise teams audit verification outcomes and manage lifecycle access.' },
    ],
  },
  {
    slug: 'college-option-platform',
    client: 'College Option',
    category: 'Digital Growth & Web',
    capabilities: ['Product Engineering', 'SEO & AEO', 'Digital Experience'],
    headline: 'Building and Scaling an Educational Discovery & Review Platform',
    summary:
      'Partnered with College Option to build, maintain, and scale their online college review platform across web engineering and search.',
    challenge:
      'Education discovery platforms rely on clear directory architecture, fast load speeds, and search-accessible pages to serve students effectively.',
    approach:
      'Delivered combined web engineering, structured information architecture, and responsive ongoing technical support.',
    solutionDelivered:
      'Shipped a reliable, searchable college review web platform backed by clean URLs and sustained technical maintenance.',
    technologies: ['Web Application Engineering', 'Technical SEO', 'Content Architecture', 'Performance Optimisation'],
    keyFeatures: [
      'Structured institution and review directory architecture',
      'Search-accessible metadata and clean URL structures',
      'Ongoing technical maintenance and platform reliability support',
    ],
    verifiedScope: [
      { label: 'Domain', value: 'EdTech & Student Discovery' },
      { label: 'Engagement', value: 'Platform Build & Ongoing Support' },
    ],
    scopeNote:
      'Summarised from verified DigiExcel client engagement and attributed client feedback from Suraj Kumar (College Option).',
    image: '/src/assets/images/college_edtech_gold_1797312689296.jpg',
    featured: false,
  },
];

export const INDUSTRIES = [
  {
    id: 'technology-saas',
    name: 'Technology & SaaS',
    summary:
      'Designing, building, modernising, and growing scalable software products for technology ventures.',
    challenges: [
      'Shipping testable MVPs without premature architectural debt',
      'Unifying product design systems with rapid frontend and API delivery',
      'Establishing technical SEO and AEO authority in competitive categories',
    ],
    relevantCapabilities: ['product-engineering', 'ai-automation', 'creative-studio', 'digital-growth-seo-aeo'],
    evidenceContext:
      'Supported by work across Wigzo, Bitxia, BitsProof, and SpecX.',
  },
  {
    id: 'retail-ecommerce',
    name: 'Retail & E-commerce',
    summary:
      'Connecting storefronts, marketplace operations, sponsored ads, and A+ creatives around commercial yield.',
    challenges: [
      'Structuring multi-SKU catalogues for marketplace discovery algorithms',
      'Eliminating wasted sponsored ad spend while improving listing conversion',
      'Aligning D2C storefronts with marketplace and quick-commerce operations',
    ],
    relevantCapabilities: ['commerce-growth', 'creative-studio', 'digital-growth-seo-aeo', 'product-engineering'],
    evidenceContext:
      'Backed by our Commerce Growth practice across marketplace ops and AMS ads.',
  },
  {
    id: 'telecom-networking',
    name: 'Telecom, Hardware & Channel Networks',
    summary:
      'Digitising distributed dealer and partner ecosystems alongside retail presence for hardware leaders.',
    challenges: [
      'Replacing spreadsheet channel claims with governed partner portals',
      'Tracking regional stock movement, scheme eligibility, and rebate approvals',
      'Maintaining consistent technical presentation across partner and retail channels',
    ],
    relevantCapabilities: ['product-engineering', 'ai-automation', 'commerce-growth'],
    evidenceContext:
      'Demonstrated via TP-Link Partner Portal and work with Kioxia and PerfectID.',
  },
  {
    id: 'financial-services',
    name: 'Financial Services & Fintech',
    summary:
      'Engineering secure onboarding flows, role-governed portals, and automated document workflows.',
    challenges: [
      'Enforcing strict role-based access control and traceable audit logs',
      'Automating document-heavy partner and customer onboarding workflows',
      'Modernising legacy business processes without disrupting compliance standards',
    ],
    relevantCapabilities: ['product-engineering', 'ai-automation', 'creative-studio'],
    evidenceContext:
      'Informed by enterprise identity and channel governance work with Stride One and BitsProof.',
  },
  {
    id: 'education',
    name: 'Education & EdTech',
    summary:
      'Building searchable discovery portals and organic growth engines for student-focused platforms.',
    challenges: [
      'Structuring large directories of courses, institutions, and reviews clearly',
      'Improving organic search discoverability across high-intent student queries',
      'Delivering fast, accessible web experiences across mobile networks',
    ],
    relevantCapabilities: ['product-engineering', 'digital-growth-seo-aeo', 'creative-studio'],
    evidenceContext:
      'Verified through our build and support partnership with College Option.',
  },
  {
    id: 'enterprise-services',
    name: 'Enterprise & Business Services',
    summary:
      'Streamlining internal workflows, document processing, knowledge retrieval, and corporate web presence.',
    challenges: [
      'Automating manual document processing and multi-department approval chains',
      'Making institutional knowledge searchable via secure RAG and copilots',
      'Aligning brand identity, corporate websites, and inbound search strategy',
    ],
    relevantCapabilities: ['ai-automation', 'product-engineering', 'creative-studio', 'digital-growth-seo-aeo'],
    evidenceContext:
      'Grounded in DigiExcel’s roots in business process management and automation.',
  },
];

export const TESTIMONIALS = [
  {
    id: 'shadab',
    quote:
      'Have worked with DigiExcel Services for last 4 months and are very pleased with their work and the results we have gotten. They are attentive, responsive and provide great customer service.',
    author: 'Shadab',
    role: 'Business Head',
    organization: 'Client Partner',
    sourceNote: 'Verified client review published on digiexcel.in',
  },
  {
    id: 'suraj-kumar',
    quote:
      'DigiExcel provided us with all the services, expertise, and support we were looking for in building and running our college review platform.',
    author: 'Suraj Kumar',
    role: 'Leadership',
    organization: 'College Option',
    sourceNote: 'Verified client review published on digiexcel.in',
  },
];

export const HOMEPAGE_PROCESS_FLOW = [
  {
    step: '01',
    title: 'Discover',
    detail: 'Audit goals, workflows, and technical constraints before writing code.',
  },
  {
    step: '02',
    title: 'Strategise',
    detail: 'Define architecture, stack, and PDCA milestones around measurable outcomes.',
  },
  {
    step: '03',
    title: 'Design',
    detail: 'Craft clear user journeys, component systems, and interactive prototypes.',
  },
  {
    step: '04',
    title: 'Build',
    detail: 'Engineer applications, AI pipelines, and growth systems in clean sprints.',
  },
  {
    step: '05',
    title: 'Launch',
    detail: 'Validate reliability with FMA checks and deploy via automated CI/CD.',
  },
  {
    step: '06',
    title: 'Scale',
    detail: 'Optimise performance, search visibility, and product capacity over time.',
  },
];

export const ENGAGEMENT_MODELS = [
  {
    number: '01',
    title: 'Defined Projects',
    bestFor: 'MVPs, website redesigns, platform builds, A+ content suites, or technical SEO foundations.',
    description:
      'Clear scope, fixed milestones, and dedicated project governance from discovery to launch.',
  },
  {
    number: '02',
    title: 'Dedicated Development Teams',
    bestFor: 'Growing SaaS products, multi-quarter roadmaps, and continuous platform modernisation.',
    description:
      'Focused engineering or cross-functional capacity embedded directly into your sprint cadence.',
  },
  {
    number: '03',
    title: 'Specialist Technical Support',
    bestFor: 'Targeted bottlenecks in cloud/DevOps, RAG integration, UX architecture, or marketplace ads.',
    description:
      'Senior domain specialists working alongside your internal team to unblock critical priorities.',
  },
  {
    number: '04',
    title: 'Ongoing Development Partnerships',
    bestFor: 'Established businesses needing unified engineering, AI, commerce, and search evolution.',
    description:
      'Long-term technical stewardship combining product maintenance, feature delivery, and growth.',
  },
];

export const TECH_STACK = [
  {
    category: 'Frontend',
    items: ['React', 'Next.js', 'Vue.js', 'JavaScript', 'TypeScript'],
    note: 'Modular, accessible web interfaces and design-system implementations.',
  },
  {
    category: 'Backend',
    items: ['Node.js', 'NestJS', 'Python', 'Go', 'PHP', 'Laravel'],
    note: 'Resilient APIs, business rule engines, and microservices.',
  },
  {
    category: 'Mobile',
    items: ['React Native', 'Flutter'],
    note: 'Cross-platform iOS and Android applications.',
  },
  {
    category: 'Databases',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'DynamoDB', 'Redis'],
    note: 'Relational integrity, document stores, and low-latency caching.',
  },
  {
    category: 'Cloud & Infrastructure',
    items: ['AWS', 'Docker', 'Linux', 'CI/CD', 'GitHub'],
    note: 'Automated deployments, containerisation, and production reliability.',
  },
  {
    category: 'AI & Automation',
    items: ['LLMs', 'RAG', 'AI Agents', 'Workflow Automation', 'AI Integrations'],
    note: 'Grounded retrieval, document parsing, and governed automation.',
  },
  {
    category: 'Design',
    items: ['Figma', 'UI/UX Design Systems'],
    note: 'Tokenised component libraries and rapid interactive prototyping.',
  },
  {
    category: 'Marketing & Growth',
    items: ['SEO', 'AEO', 'Analytics', 'Marketplace Advertising'],
    note: 'Technical crawlability, entity schema, and commercial ad optimisation.',
  },
];

export const WHY_DIGIEXCEL = [
  {
    number: '01',
    title: 'Engineering-Led Core',
    description:
      'Every product is backed by clean architecture, database design, cloud infrastructure, CI/CD, and testing.',
  },
  {
    number: '02',
    title: 'Practical AI Implementation',
    description:
      'We deploy AI where it solves concrete workflow problems—with permissions, data grounding, and human oversight.',
  },
  {
    number: '03',
    title: 'Connected Multi-Disciplinary Teams',
    description:
      'Engineering, AI, UX, commerce, and search specialists collaborate under one accountable roof.',
  },
  {
    number: '04',
    title: 'PDCA & FMA Delivery Discipline',
    description:
      'Structured planning and Failure Mode Analysis catch integration risks early and keep launches predictable.',
  },
  {
    number: '05',
    title: 'Business-Oriented Scope',
    description:
      'We modernise working systems when full rebuilds aren’t needed and keep technology aligned to ROI.',
  },
  {
    number: '06',
    title: 'Flexible Global Collaboration',
    description:
      'Headquartered in New Delhi with remote-first delivery across India, US, UAE, UK, Canada, Singapore, and Australia.',
  },
];

export const INSIGHTS_CATEGORIES = [
  'All Topics',
  'Product Engineering',
  'Software Development',
  'Artificial Intelligence',
  'Automation',
  'Technology Trends',
  'Digital Commerce',
  'SEO & AEO',
  'Digital Growth',
  'UI/UX & Design',
];

export const INSIGHTS_UPCOMING = [
  {
    slug: 'structuring-enterprise-partner-portals',
    category: 'Product Engineering',
    title: 'Replacing Email & Spreadsheet Channel Operations With Governed Partner Portals',
    summary:
      'Architectural lessons on designing role-based claims engines, duplicate invoice checks, and audit trails for distributed B2B networks.',
    status: 'Editorial Draft in Preparation',
    outline: [
      'Why channel incentive programmes break down on spreadsheets',
      'Designing configurable scheme rules and RBAC approval queues',
      'Preparing legacy invoice workflows for OCR and automated validation',
    ],
  },
  {
    slug: 'practical-rag-and-document-intelligence',
    category: 'Artificial Intelligence',
    title: 'Giving AI a Defined Operational Job: RAG, Document Intelligence & Human Oversight',
    summary:
      'A pragmatic framework for deciding when workflow automation suffices versus when retrieval-augmented generation and document parsing deliver real leverage.',
    status: 'Editorial Draft in Preparation',
    outline: [
      'Auditing manual hand-offs before choosing a language model',
      'Access permissions, source traceability, and exception queues',
      'Evaluating accuracy on real organisational documents prior to rollout',
    ],
  },
  {
    slug: 'technical-seo-to-aeo-readiness',
    category: 'SEO & AEO',
    title: 'From Technical SEO to Answer Engine Readiness: Structuring Clarity for Search',
    summary:
      'How clean site architecture, Schema.org entity graphs, and direct factual writing support both traditional search engines and conversational discovery.',
    status: 'Editorial Draft in Preparation',
    outline: [
      'Why AEO builds on—rather than replaces—technical SEO hygiene',
      'Structuring service pages, FAQs, and case evidence for unambiguous parsing',
      'Measuring organic discoverability without chasing unverified guarantees',
    ],
  },
];
