/**
 * ProGate subsite content.
 * All copy lives here so text can be edited without touching layout code.
 * Rule for this file: no em dashes in any copy.
 */

export const SITE_URL = 'https://www.proact.om';
export const BASE = '/progate';
export const abs = (path = '') => `${SITE_URL}${BASE}${path}`;

export const progate = {
  name: 'ProGate',
  legalName: 'ProGate',
  descriptor: 'F&B Consultancy & Management',
  tagline: 'Smile · Savor · Share',
  promise: 'From concept to operations.',
  colors: { charcoal: '#231F20', orange: '#F15A29' },
  email: 'info@proact.om', // TODO: replace with a ProGate mailbox when ready (e.g. hello@progate.om)
  phone: '+968 973 573 89',
  phoneHref: 'tel:+96897357389',
  address: 'Office 409, Business Tower 1, Way no. 5, Block 305, Building 416/1, Madinat Al Irfan, Muscat, Oman',
  addressParts: {
    streetAddress: 'Office 409, Business Tower 1, Way no. 5, Block 305, Building 416/1, Madinat Al Irfan',
    addressLocality: 'Muscat',
    postalCode: '113',
    addressCountry: 'OM',
  },
  group: 'ProCrest',
  partners: { mangusteen: 'https://mangusteen.com' },
  areaServed: ['Oman', 'GCC'],
  /** Set to false to hide the Bachir Ice Cream block until the franchise is announced. */
  showBachir: true,
  bachirLogo: '/progate/bachir-logo.png', // TODO: ask Bachir for a high-resolution or SVG logo
};

export const leader = {
  slug: 'ziad-slailaty',
  name: 'Ziad E. Slailaty',
  shortName: 'Ziad',
  title: 'Partner & CEO',
  photo: '/progate/ziad-slailaty.jpg',
  initials: 'ZS',
  linkedin: 'https://www.linkedin.com/in/ziadslailaty/',
  short:
    'More than 25 years of executive leadership across Oman, the GCC and the Middle East. Former COO of COMO Facilities Management Services and former Group General Manager of Abela Qatar International, across hospitality, catering and operations.',
  bio: [
    'Ziad E. Slailaty is Partner and Chief Executive Officer of ProGate. He brings more than 25 years of executive experience across Oman, the GCC and the wider Middle East, spanning hospitality, catering, facilities management, healthcare and technology.',
    'Before ProGate, Ziad spent five years as Chief Operating Officer of COMO Facilities Management Services in Muscat, where he directed operations, commercial performance and service delivery, and led tenders and client development at board level. As Group General Manager of Abela Qatar International in Doha, he oversaw a diversified portfolio spanning facilities management, logistics and hospitality.',
    'His hospitality roots go back to the Phoenicia Hotel Beirut and to teaching at Sagesse University within a programme certified by Ecole Hôtelière de Lausanne. He has also built and run his own advisory practices, delivering feasibility studies, strategic planning and process improvement for a network of 27 clinics.',
    'A certified Project Management Professional (PMP) and certified mediator, Ziad holds an MBA from IAE Paris-Sorbonne Business School and Université Paris Dauphine-PSL Executive Education.',
  ],
  credentials: [
    '25+ years of executive leadership, GCC and Middle East',
    'Former COO, COMO Facilities Management Services, Oman',
    'Former Group General Manager, Abela Qatar International',
    'PMP certified and certified mediator',
    'MBA, IAE Paris-Sorbonne and Paris Dauphine-PSL',
  ],
  sectors: ['Hospitality', 'Catering', 'Facilities management', 'Healthcare', 'Technology'],
  knowsAbout: [
    'F&B operations management',
    'Food strategy',
    'Brand positioning',
    'Hospitality operations',
    'Catering and facilities management',
    'Restaurant turnaround',
    'Feasibility studies',
    'Franchise development',
  ],
};

/**
 * Selected projects. Add new ones to this list.
 * logo / image: optional paths in /public (e.g. '/progate/projects/thalassa-logo.png').
 * Only add a client's logo or photos once the client has agreed.
 */
export const projects = [
  {
    slug: 'thalassa',
    client: 'Thalassa Greek Restaurant',
    displayName: 'THALASSA',
    subtitle: 'Greek Restaurant',
    location: 'Muttrah Corniche, Muscat',
    sector: 'Greek seafood restaurant',
    service: 'Full F&B assessment',
    pillar: 'fb-operations-management',
    website: 'https://thalassa.om/',
    instagram: 'https://www.instagram.com/thalassaoman/',
    logo: null,
    image: null,
    summary:
      'A full assessment of Thalassa, the Greek seafood restaurant on Muttrah Corniche, covering the guest experience end to end and the business behind it.',
    challenge:
      'A strong concept in one of Muscat\'s most visited waterfront locations, with sea views and a Greek and Omani ambiance. The goal was to make sure every part of the operation lives up to that setting and turns visitors into regulars.',
    scope: [
      'Concept, positioning and competitive review on the Corniche',
      'Menu engineering, recipe and food cost analysis',
      'Kitchen and service operations audit',
      'Mystery guest visits and guest journey mapping',
      'Team structure, SOPs and training needs',
      'P&L review and a prioritised improvement roadmap',
    ],
  },
];

/** The 11 disciplines that make up the full ProGate journey. */
export const disciplines = [
  {
    n: '01', key: 'concept', title: 'Concept & Strategy',
    items: ['F&B market and feasibility studies for Oman and the GCC', 'Concept creation and positioning', 'Business model, investment and P&L planning', 'Location scouting and site evaluation'],
  },
  {
    n: '02', key: 'brand', title: 'Brand & Identity', partner: 'with ProAct',
    items: ['Brand naming, identity and guidelines', 'Packaging, menu design and in-store communication', 'Digital presence and social media launch'],
  },
  {
    n: '03', key: 'menu', title: 'Product & Menu',
    items: ['Menu development and engineering', 'Recipe development and standardization', 'Food costing and pricing strategy', 'Tasting sessions and product testing'],
  },
  {
    n: '04', key: 'space', title: 'Space & Design',
    items: ['Kitchen design and equipment planning', 'Interior concept and customer flow', 'Fit-out coordination and supervision'],
  },
  {
    n: '05', key: 'setup', title: 'Setup & Compliance',
    items: ['Municipality, food safety and trade licensing', 'HACCP and hygiene systems', 'POS, inventory and delivery platform setup'],
  },
  {
    n: '06', key: 'supply', title: 'Supply Chain',
    items: ['Supplier sourcing and negotiation', 'Import and procurement setup', 'Stock and inventory control systems'],
  },
  {
    n: '07', key: 'people', title: 'People & Training',
    items: ['Recruitment of kitchen and service teams', 'Operations manuals and SOPs', 'Staff training and service standards'],
  },
  {
    n: '08', key: 'launch', title: 'Launch', partner: 'with Mangusteen',
    items: ['Pre-opening plan and soft opening', 'Grand opening events and activations', 'Launch marketing campaigns'],
  },
  {
    n: '09', key: 'operations', title: 'Operations & Performance',
    items: ['Full or partial operations management', 'Mystery shopping and quality audits', 'Performance reviews and cost optimization', 'Rescue and turnaround for underperforming outlets'],
  },
  {
    n: '10', key: 'growth', title: 'Growth & Franchising',
    items: ['Franchise packaging for local brands: manuals, agreements and model', 'Expansion planning across the GCC', 'Bringing international F&B brands into Oman as master franchisee or partner'],
  },
  {
    n: '11', key: 'own', title: 'Own Brands',
    items: ['Bachir Ice Cream Oman as our flagship', 'Future owned and franchised concepts'],
  },
];

const byKey = (keys) => keys.map((k) => disciplines.find((d) => d.key === k));

/** The three practice areas (one SEO landing page each). */
export const pillars = [
  {
    slug: 'fb-consultancy-development',
    n: '01',
    short: 'Consultancy & Development',
    title: 'F&B Consultancy & Development',
    metaTitle: 'F&B Consultancy in Oman | Restaurant Concept to Launch | ProGate',
    metaDescription:
      'ProGate is an F&B consultancy in Oman that takes restaurants, cafes and food concepts from feasibility study and concept creation to menu, kitchen design, licensing, training and launch.',
    keywords: ['F&B consultancy Oman', 'restaurant consultant Muscat', 'restaurant feasibility study Oman', 'cafe concept development Oman', 'menu engineering Oman', 'kitchen design Oman', 'restaurant setup Oman'],
    hook: 'From the first idea to opening day.',
    summary:
      'We build F&B businesses properly from the start: a concept the market wants, numbers that work, a kitchen that flows, a team that is trained and a launch that lands.',
    intro: [
      'Most F&B failures in Oman are decided before the doors open: a concept with no clear audience, a site chosen on instinct, a menu that was never costed, or a team hired a week before launch.',
      'ProGate runs the full development journey with one accountable team. We validate the idea, shape the concept and business model, design the space and menu, secure licences and compliance, set up suppliers and systems, train your people and plan the launch. Branding is delivered with ProAct and launch events and activations with Mangusteen, so nothing falls between agencies.',
    ],
    forWho: ['Investors and entrepreneurs entering F&B', 'Hotels, malls and developers planning F&B outlets', 'Existing operators launching a new concept', 'Corporates setting up staff restaurants or cafes'],
    groups: byKey(['concept', 'brand', 'menu', 'space', 'setup', 'supply', 'people', 'launch']),
    steps: [
      { t: 'Validate', d: 'Market and feasibility study, target audience, site evaluation and a first P&L.' },
      { t: 'Design', d: 'Concept, brand, menu, kitchen and interior designed together, not in silos.' },
      { t: 'Build', d: 'Fit-out supervision, licensing, HACCP, suppliers, POS and inventory systems.' },
      { t: 'Launch', d: 'Recruitment, SOPs, training, soft opening and a launch that brings guests in.' },
    ],
    faqs: [
      { q: 'How much does an F&B feasibility study in Oman cost?', a: 'It depends on the size of the concept and the depth required. A feasibility study is usually a fixed-fee first phase, scoped after a short discovery call, so you know the cost before any commitment to the full project.' },
      { q: 'Can ProGate help with municipality and food safety licensing in Oman?', a: 'Yes. We manage the municipality, food safety and trade licensing process, and set up HACCP and hygiene systems so the outlet opens compliant.' },
      { q: 'Do you only work on restaurants?', a: 'No. We work on restaurants, cafes, dessert and ice cream concepts, cloud kitchens, hotel and mall outlets, and corporate or institutional F&B.' },
    ],
  },
  {
    slug: 'fb-operations-management',
    n: '02',
    short: 'Operations & Management',
    title: 'F&B Operations & Management',
    metaTitle: 'F&B Operations Management in Oman | Restaurant Turnaround | ProGate',
    metaDescription:
      'Outsourced F&B operations management in Oman: full or partial outlet management, quality audits, mystery shopping, food cost control and turnaround for underperforming restaurants, plus institutional and corporate F&B.',
    keywords: ['F&B management company Oman', 'restaurant management Muscat', 'restaurant turnaround Oman', 'food cost control', 'mystery shopping Oman', 'corporate catering management Oman', 'institutional F&B Oman'],
    hook: 'Run it better. Or let us run it.',
    summary:
      'We manage outlets, lift performance and restructure underperforming F&B businesses, including institutional and corporate F&B operations.',
    intro: [
      'Many F&B businesses in Oman are busy but not profitable. Food cost drifts, service changes from shift to shift, and the owner is too close to the daily noise to see the pattern.',
      'ProGate steps in at the level you need. We can audit and advise, run part of the operation, or take full management responsibility against agreed targets. For outlets in difficulty, our turnaround programme diagnoses the real causes and restructures menu, cost, team and guest experience, with progress measured every month.',
    ],
    forWho: ['Owners whose outlets are busy but not profitable', 'Investors who want a professional operator', 'Hotels and venues outsourcing F&B', 'Corporates and institutions with staff dining or catering'],
    groups: [
      byKey(['operations'])[0],
      {
        n: '+', key: 'institutional', title: 'Institutional & Corporate F&B',
        items: ['Staff restaurants, cafeterias and office cafes', 'Coffee, vending and barista services', 'Catering and camp F&B operations', 'Service-level agreements with clear KPIs'],
      },
      byKey(['supply'])[0],
      byKey(['people'])[0],
    ],
    steps: [
      { t: 'Diagnose', d: 'Operational audit, mystery shopping, P&L review and guest feedback analysis.' },
      { t: 'Plan', d: 'A clear recovery or improvement plan with targets for cost, sales and quality.' },
      { t: 'Operate', d: 'Hands-on management, from partial support to full outlet management.' },
      { t: 'Measure', d: 'Monthly performance reviews against agreed KPIs, with full transparency.' },
    ],
    faqs: [
      { q: 'Can ProGate take over the management of my restaurant?', a: 'Yes. We offer full management, partial management of selected functions such as kitchen, cost control or service, and advisory-only engagements. Each is governed by clear KPIs.' },
      { q: 'What is included in a restaurant turnaround?', a: 'A diagnostic of sales, cost, team and guest experience, followed by a restructuring plan for menu, pricing, staffing, procurement and marketing, then monthly tracking until the outlet is back on target.' },
      { q: 'Do you manage corporate and institutional F&B?', a: 'Yes. We manage staff restaurants, office cafes, coffee and barista services, and catering operations for corporate and institutional clients.' },
    ],
  },
  {
    slug: 'fb-investment-expansion',
    n: '03',
    short: 'Investment & Expansion',
    title: 'F&B Investment & Expansion',
    metaTitle: 'F&B Franchising & Expansion in Oman and the GCC | ProGate',
    metaDescription:
      'ProGate develops its own F&B brands, packages local concepts for franchising, plans GCC expansion and brings international F&B brands into Oman as master franchisee or partner.',
    keywords: ['F&B franchise Oman', 'master franchise Oman', 'bring franchise to Oman', 'franchise consultancy Oman', 'GCC F&B expansion', 'franchise development Oman'],
    hook: 'Grow the brand beyond the first outlet.',
    summary:
      'Developing our own brands, franchising proven concepts and leading regional expansion across Oman and the GCC.',
    intro: [
      'A successful outlet is the beginning, not the end. Growth needs a replicable model: documented operations, a protected brand, unit economics that work at scale and the right partners in each market.',
      'ProGate packages local brands for franchising, plans expansion across the GCC, and acts as master franchisee or local partner for international F&B brands entering Oman. We also invest in and operate our own brands, which keeps our advice grounded in real operating results.',
    ],
    forWho: ['Local brands ready to franchise', 'International brands looking for an Oman partner', 'Investors seeking F&B opportunities', 'Operators planning multi-unit or GCC growth'],
    groups: byKey(['growth', 'own']),
    steps: [
      { t: 'Assess', d: 'Brand readiness, unit economics and market potential.' },
      { t: 'Structure', d: 'Franchise model, fees, territories, manuals and agreements.' },
      { t: 'Partner', d: 'Selecting and onboarding the right franchisees or local partners.' },
      { t: 'Scale', d: 'Roll-out planning, training and performance support across markets.' },
    ],
    faqs: [
      { q: 'Can ProGate bring an international F&B brand to Oman?', a: 'Yes. We can act as master franchisee or local operating partner, covering market entry, site selection, setup, licensing, supply chain, recruitment and launch.' },
      { q: 'Is my brand ready to franchise?', a: 'A brand is usually ready when it has consistent results in more than one period, documented operations and recipes, and margins that still work after franchise fees. Our readiness assessment tells you what is missing.' },
      { q: 'Does ProGate operate its own brands?', a: 'Yes. ProGate develops and operates its own and franchised concepts, starting with Bachir Ice Cream in Oman.' },
    ],
  },
];

export const getPillar = (slug) => pillars.find((p) => p.slug === slug);

/** The ProGate Guest Journey framework. */
export const guestJourney = [
  { t: 'First Impression', d: 'Scripting the first 60 seconds: welcome, wait time, first sight of the product.' },
  { t: 'Signature Moment', d: 'One memorable, repeatable moment guests talk about and come back for.' },
  { t: 'Return Engineering', d: 'Designing the second and third visit before the first one ends.' },
  { t: 'Loyalty & Advocacy', d: 'Turning regulars into ambassadors through recognition and rewards.' },
];

export const problems = [
  'Concepts launched without a real feasibility study or P&L.',
  'Menus that were never costed, so margins disappear with every sale.',
  'Service that depends on who is on shift, not on a standard.',
  'Growth plans with no systems, manuals or supply chain behind them.',
];

export const homeFaqs = [
  { q: 'What does ProGate do?', a: 'ProGate is an F&B consultancy and management company in Oman. We work across three areas: F&B consultancy and development from concept to launch, F&B operations and management including turnaround, and F&B investment and expansion including franchising and our own brands.' },
  { q: 'Who leads ProGate?', a: 'ProGate is led by Ziad E. Slailaty, Partner and CEO, former Chief Operating Officer of COMO Facilities Management Services in Oman and former Group General Manager of Abela Qatar International, with more than 25 years of executive experience across the GCC and the Middle East.' },
  { q: 'How is ProGate connected to ProAct?', a: 'ProGate is part of the ProCrest group alongside ProAct, the brand architect, and works with Mangusteen (mangusteen.com), the event management and activation company. ProAct delivers branding for ProGate clients and Mangusteen delivers openings and launches, so clients get one coordinated team.' },
  { q: 'Do you work outside Oman?', a: 'ProGate is based in Muscat and works across Oman and the GCC, including expansion planning and franchise roll-outs in neighbouring markets.' },
];

export const enquiryTypes = [
  'New F&B concept or outlet',
  'Feasibility study',
  'Operations management',
  'Turnaround of an existing outlet',
  'Corporate or institutional F&B',
  'Franchise my brand',
  'Bring an international brand to Oman',
  'Investment or partnership',
  'Other',
];

export const subnav = [
  { href: '/progate', label: 'Overview' },
  { href: '/progate/services', label: 'Services' },
  { href: '/progate/projects', label: 'Projects' },
  { href: '/progate/brands', label: 'Brands & Franchising' },
  { href: '/progate/about', label: 'About' },
  { href: '/progate/contact', label: 'Contact' },
];
