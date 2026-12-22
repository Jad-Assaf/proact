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
  descriptor: 'F&B Business Advisory, Development & Management',
  positioning: 'An integrated F&B business advisory, development and management company',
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
    'Tender preparation and evaluation',
    'Operational due diligence',
    'Facilities management',
    'Interim executive management',
  ],
};

/**
 * Selected projects. Add new ones to this list.
 * logo / image: optional paths in /public. Only add a client's logo or photos once the client has agreed.
 * Thyme and Tea&You logos already exist on proact.om under /assets/images/clients/.
 */
export const projects = [
  {
    slug: 'tea-and-you',
    client: 'Tea&You',
    displayName: 'TEA&YOU',
    subtitle: 'Omani Specialty Tea',
    location: 'Mall of Oman, Muscat',
    sector: 'Specialty tea brand, retail and B2B supply',
    period: '2022 to present',
    service: 'Own brand: concept to retail and airline supply',
    delivery: 'A ProCrest group brand',
    pillar: 'fb-investment-expansion',
    website: 'https://teandyou.com/',
    instagram: 'https://www.instagram.com/teandyou.om/',
    logo: '/assets/images/clients/Logos-01.png',
    image: null,
    highlight: 'Official tea of Oman Air',
    summary:
      'Tea&You is the group\'s own Omani specialty tea brand, created from the ground up and now the official tea of Oman Air.',
    challenge:
      'A new concept entering a market with no established local tea brand. We built it end to end, from the name and positioning to a flagship store at Mall of Oman, then grew it into a B2B supplier to the national airline.',
    scopeTitle: 'What we built',
    scope: [
      'Brand name, positioning and visual identity',
      'Store concept and guest experience at Mall of Oman',
      'Packaging and full brand guidelines',
      'Bilingual website and content',
      'Product range, costing and pricing',
      'Paid media campaigns and in-store activations',
      'Airline supply to Oman Air, secured after a two-year effort',
      'Stock and order planning that kept supply running through shipping disruption',
    ],
  },
  {
    slug: 'thyme',
    client: 'Thyme Restaurant',
    displayName: 'THYME',
    subtitle: 'Lebanese Mediterranean',
    location: 'Oman',
    sector: 'Lebanese Mediterranean restaurant',
    period: '2023 to 2025',
    service: 'Restaurant launch, brand and marketing',
    delivery: 'Delivered with ProAct',
    pillar: 'fb-consultancy-development',
    website: null,
    instagram: null,
    logo: '/assets/images/clients/Logos-26.png',
    image: null,
    highlight: null,
    summary:
      'Launch strategy, brand implementation and marketing for Thyme, a Lebanese Mediterranean restaurant, built around the name and logo its owners brought to us.',
    challenge:
      'The owners came with a name and a logo. The job was to turn them into a complete restaurant brand that works at every guest touchpoint, from the menu and packaging to the app, POS and campaigns, and to launch it to the market.',
    scopeTitle: 'What we delivered',
    scope: [
      'Launch strategy and brand implementation',
      'Full brand guidelines',
      'Menu design, packaging and placemats',
      'Website, app and POS setup',
      'Content calendar, social and digital media',
      'SMS and paid media campaigns',
      'Corporate events',
      'Photography and videography',
    ],
  },
  {
    slug: 'thalassa',
    client: 'Thalassa Greek Restaurant',
    displayName: 'THALASSA',
    subtitle: 'Greek Restaurant',
    location: 'Muttrah Corniche, Muscat',
    sector: 'Greek seafood restaurant',
    period: null,
    service: 'Full F&B assessment',
    delivery: null,
    pillar: 'fb-operations-management',
    website: 'https://thalassa.om/',
    instagram: 'https://www.instagram.com/thalassaoman/',
    logo: null,
    image: null,
    highlight: null,
    summary:
      'A full assessment of Thalassa, the Greek seafood restaurant on Muttrah Corniche, covering the guest experience end to end and the business behind it.',
    challenge:
      'A strong concept in one of Muscat\'s most visited waterfront locations, with sea views and a Greek and Omani ambiance. The goal was to make sure every part of the operation lives up to that setting and turns visitors into regulars.',
    scopeTitle: 'What the assessment covers',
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

/* Service groups that sit outside the development journey */
const svc = {
  tender: {
    n: '01', key: 'tender', title: 'F&B Tender Preparation & Commercial Evaluation',
    items: ['Bid or no-bid assessment and tender strategy', 'Technical and commercial proposals for F&B and catering tenders', 'Pricing models, rate cards and cost build-ups', 'Evaluation of bidders\' submissions on behalf of the client'],
  },
  finance: {
    n: '02', key: 'finance', title: 'Financial Modelling & Profitability Improvement',
    items: ['Business plans, feasibility and investment models', 'Outlet, menu and unit-level P&L analysis', 'Cost reduction and margin improvement programmes', 'KPI dashboards and management reporting'],
  },
  dd: {
    n: '03', key: 'dd', title: 'Operational Due Diligence',
    items: ['Pre-acquisition review of F&B and FM operations', 'Site, kitchen and equipment condition review', 'Contract, supplier, staffing and compliance risks', '100-day post-deal improvement plans'],
  },
  catering: {
    n: '04', key: 'catering', title: 'Contract Catering Strategy & Operator Selection',
    items: ['In-house versus outsourced options and business case', 'Service specifications, menus and SLAs', 'Operator RFP, shortlisting and evaluation', 'Mobilisation and ongoing performance monitoring'],
  },
  manufacturing: {
    n: '05', key: 'manufacturing', title: 'Food Manufacturing, Efficiency & Product Costing',
    items: ['Production process and operational efficiency review', 'Recipe, yield and product costing', 'Pricing for retail, wholesale and private label', 'Scaling from central kitchen to factory'],
  },
  turnaround: {
    n: '02', key: 'turnaround', title: 'Business Turnaround & Restructuring',
    items: ['Diagnostic of financial, operational and organisational causes', 'Restructuring of costs, menu, team and contracts', 'Cash and working capital stabilisation', 'Monthly tracking until the business is back on target'],
  },
  fm: {
    n: '03', key: 'fm', title: 'Facilities Management & F&B Asset Management',
    items: ['Kitchen and equipment lifecycle and maintenance planning', 'FM service specifications and contractor management', 'Asset registers, energy and utilities efficiency', 'Hard and soft services integrated with F&B operations'],
  },
  interim: {
    n: '04', key: 'interim', title: 'Interim & Outsourced Executive Management',
    items: ['Interim general manager, COO or operations director', 'F&B and FM leadership through transitions', 'Management cover for openings and turnarounds', 'Handover to a permanent team with systems in place'],
  },
  institutional: {
    n: '05', key: 'institutional', title: 'Institutional & Corporate F&B',
    items: ['Staff restaurants, cafeterias and office cafes', 'Coffee, vending and barista services', 'Catering and camp F&B operations', 'Service-level agreements with clear KPIs'],
  },
};

/** The four practice areas (one SEO landing page each). */
export const pillars = [
  {
    slug: 'fb-business-advisory',
    n: '01',
    short: 'Business Advisory',
    title: 'F&B Business Advisory',
    metaTitle: 'F&B Business Advisory in Oman | Tenders, Due Diligence & Financial Modelling | ProGate',
    metaDescription:
      'Independent F&B business advisory in Oman and the GCC: F&B and catering tender preparation and evaluation, financial modelling and profitability improvement, operational due diligence, contract catering strategy and food manufacturing costing.',
    keywords: ['F&B business advisory Oman', 'catering tender consultant Oman', 'F&B financial modelling', 'operational due diligence F&B', 'contract catering consultant Oman', 'catering operator selection', 'food manufacturing consultancy Oman', 'product costing consultant Oman'],
    hook: 'Decisions backed by numbers and operating experience.',
    summary:
      'Independent advice for owners, investors, corporates and public bodies: tenders, financial models, due diligence, catering strategy and manufacturing efficiency.',
    intro: [
      'The biggest F&B decisions are rarely about recipes. They are about which contract to bid for and at what price, which operator to appoint, whether an acquisition is worth its price, and why a profitable-looking business is not producing cash.',
      'ProGate brings operators\' experience to those decisions. Our team has run hospitality, catering and facilities management businesses across the GCC, so our advice is built on how operations really perform, not only on spreadsheets. We work for one side at a time and declare any potential conflict of interest upfront.',
    ],
    forWho: ['Investors, family offices and acquirers', 'Government entities and corporates tendering F&B or catering', 'Contract caterers and FM companies bidding for contracts', 'Food manufacturers and suppliers', 'Owners who need a clear financial picture'],
    groups: [svc.tender, svc.finance, svc.dd, svc.catering, svc.manufacturing],
    steps: [
      { t: 'Scope', d: 'A short discovery to agree the question, the data needed and the deliverable.' },
      { t: 'Analyse', d: 'Financial, operational and market analysis, including site visits where needed.' },
      { t: 'Advise', d: 'Clear findings and options, with the numbers behind every recommendation.' },
      { t: 'Support', d: 'Help with negotiation, mobilisation or implementation when you want it.' },
    ],
    faqs: [
      { q: 'Can ProGate prepare our F&B or catering tender?', a: 'Yes. We help bidders decide whether to bid, then build the technical and commercial proposal, pricing model and rate card. We also work for the client side, evaluating bidders\' submissions against clear criteria.' },
      { q: 'What does operational due diligence cover for an F&B acquisition?', a: 'We review the operation behind the numbers: sites, kitchens and equipment, contracts, suppliers, staffing, compliance and guest experience, then set out the risks, the value levers and a 100-day plan after the deal.' },
      { q: 'Do you advise food manufacturers?', a: 'Yes. We review production processes and efficiency, calculate recipe, yield and product costs, set pricing for retail, wholesale and private label, and plan the move from a central kitchen to a factory.' },
      { q: 'Are you independent when selecting a catering operator?', a: 'We act for our client only, use transparent evaluation criteria and declare any potential conflict of interest before we start.' },
    ],
  },
  {
    slug: 'fb-consultancy-development',
    n: '02',
    short: 'Consultancy & Development',
    title: 'F&B Consultancy & Development',
    metaTitle: 'F&B Consultancy in Oman | Restaurant Concept to Launch | ProGate',
    metaDescription:
      'ProGate develops restaurants, cafes and food concepts in Oman, from feasibility study and concept creation to menu, kitchen design, licensing, training and launch.',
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
    n: '03',
    short: 'Operations & Management',
    title: 'F&B Operations, FM & Management',
    metaTitle: 'F&B Operations Management, Turnaround & FM in Oman | ProGate',
    metaDescription:
      'Outsourced F&B operations management in Oman: outlet management, business turnaround and restructuring, facilities management and F&B asset management, interim executive management, and institutional and corporate F&B.',
    keywords: ['F&B management company Oman', 'restaurant management Muscat', 'business turnaround Oman', 'restaurant restructuring Oman', 'facilities management F&B Oman', 'interim management Oman', 'corporate catering management Oman', 'institutional F&B Oman'],
    hook: 'Run it better. Or let us run it.',
    summary:
      'We manage outlets and operations, turn around underperforming businesses, manage F&B assets and facilities, and provide interim leadership when you need it.',
    intro: [
      'Many F&B businesses in Oman are busy but not profitable. Food cost drifts, service changes from shift to shift, equipment fails at the worst moment, and the owner is too close to the daily noise to see the pattern.',
      'ProGate steps in at the level you need. We can audit and advise, run part of the operation, or take full management responsibility against agreed targets. For businesses in difficulty, our turnaround programme restructures cost, menu, team and contracts. Because our leadership comes from facilities management as well as hospitality, we also look after the kitchens, equipment and services the operation depends on.',
    ],
    forWho: ['Owners whose outlets are busy but not profitable', 'Investors who want a professional operator', 'Hotels and venues outsourcing F&B', 'Corporates and institutions with staff dining or catering', 'Businesses that need an interim leader'],
    groups: [byKey(['operations'])[0], svc.turnaround, svc.fm, svc.interim, svc.institutional],
    steps: [
      { t: 'Diagnose', d: 'Operational audit, mystery shopping, P&L review and guest feedback analysis.' },
      { t: 'Plan', d: 'A clear recovery or improvement plan with targets for cost, sales and quality.' },
      { t: 'Operate', d: 'Hands-on management, from partial support to full or interim management.' },
      { t: 'Measure', d: 'Monthly performance reviews against agreed KPIs, with full transparency.' },
    ],
    faqs: [
      { q: 'Can ProGate take over the management of my restaurant?', a: 'Yes. We offer full management, partial management of selected functions such as kitchen, cost control or service, and advisory-only engagements. Each is governed by clear KPIs.' },
      { q: 'What is included in a business turnaround?', a: 'A diagnostic of sales, cost, team, contracts and cash, followed by a restructuring plan for menu, pricing, staffing, procurement and marketing, then monthly tracking until the business is back on target.' },
      { q: 'Do you provide interim managers?', a: 'Yes. We can place an experienced interim general manager, COO or operations director to lead an F&B or FM operation through a transition, an opening or a turnaround, and hand over to a permanent team.' },
      { q: 'Do you manage facilities as well as F&B?', a: 'Yes. We plan kitchen and equipment maintenance, set FM service specifications, manage contractors and improve energy and utility efficiency, so the F&B operation runs on reliable assets.' },
    ],
  },
  {
    slug: 'fb-investment-expansion',
    n: '04',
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
      'ProGate packages local brands for franchising, plans expansion across the GCC, and acts as master franchisee or local partner for international F&B brands entering Oman. The group also builds and runs its own brands, such as Tea&You, which keeps our advice grounded in real operating results.',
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

/** The eight specialist services highlighted on the homepage. */
export const specialist = [
  { t: 'F&B tender preparation and commercial evaluation', d: 'Bids, pricing and rate cards for bidders, and independent evaluation for buyers.', pillar: 'fb-business-advisory' },
  { t: 'Business turnaround and restructuring', d: 'Diagnose the real causes, restructure cost and contracts, stabilise cash.', pillar: 'fb-operations-management' },
  { t: 'Financial modelling and profitability improvement', d: 'Investment models, unit P&Ls and margin programmes that hold up.', pillar: 'fb-business-advisory' },
  { t: 'Operational due diligence', d: 'What really sits behind the numbers, before you invest or acquire.', pillar: 'fb-business-advisory' },
  { t: 'Contract catering strategy and operator selection', d: 'In-house or outsourced, specifications, RFP and operator evaluation.', pillar: 'fb-business-advisory' },
  { t: 'Facilities management and F&B asset management', d: 'Kitchens, equipment and services managed for reliability and cost.', pillar: 'fb-operations-management' },
  { t: 'Food manufacturing, efficiency and product costing', d: 'Process, yield and costing for producers, from central kitchen to factory.', pillar: 'fb-business-advisory' },
  { t: 'Interim and outsourced executive management', d: 'Experienced GMs and COOs for F&B and FM operations, when you need them.', pillar: 'fb-operations-management' },
];

/** Industries served (shown on the homepage, used in schema knowsAbout). */
export const industries = [
  'Restaurants, cafes and dessert concepts',
  'Hotels, resorts and hospitality groups',
  'Corporate and institutional catering',
  'Healthcare and education campuses',
  'Oil and gas, camps and remote sites',
  'Government entities and public tenders',
  'Facilities management companies',
  'Food manufacturers and suppliers',
  'Retail, malls and airline supply',
  'Investors, family offices and acquirers',
];

/** The ProGate Guest Journey framework. */
export const guestJourney = [
  { t: 'First Impression', d: 'Scripting the first 60 seconds: welcome, wait time, first sight of the product.' },
  { t: 'Signature Moment', d: 'One memorable, repeatable moment guests talk about and come back for.' },
  { t: 'Return Engineering', d: 'Designing the second and third visit before the first one ends.' },
  { t: 'Loyalty & Advocacy', d: 'Turning regulars into ambassadors through recognition and rewards.' },
];

export const problems = [
  'Concepts launched without a real feasibility study or P&L.',
  'Tenders and catering contracts priced on guesswork.',
  'Margins that disappear in food cost, waste and idle assets.',
  'Growth and investment decisions taken without operational due diligence.',
];

export const homeFaqs = [
  { q: 'What does ProGate do?', a: 'ProGate is an integrated F&B business advisory, development and management company in Oman. We work across four areas: F&B business advisory, including tenders, financial modelling and due diligence; F&B consultancy and development from concept to launch; F&B operations, facilities and management, including turnaround and interim management; and F&B investment and expansion, including franchising and our own brands.' },
  { q: 'How is ProGate different from a restaurant consultancy?', a: 'A restaurant consultancy usually stops at opening day. ProGate also advises investors and public bodies, prepares and evaluates tenders, manages facilities and F&B assets, supports food manufacturers and provides interim executives, so we work across the wider F&B and facilities ecosystem, not only restaurants.' },
  { q: 'Which industries do you work with?', a: 'Restaurants and cafes, hotels, corporate and institutional catering, healthcare and education, oil and gas camps and remote sites, government entities, facilities management companies, food manufacturers, retail and airline supply, and investors.' },
  { q: 'Who leads ProGate?', a: 'ProGate is led by Ziad E. Slailaty, Partner and CEO, former Chief Operating Officer of COMO Facilities Management Services in Oman and former Group General Manager of Abela Qatar International, with more than 25 years of executive experience across the GCC and the Middle East.' },
  { q: 'How is ProGate connected to ProAct?', a: 'ProGate is part of the ProCrest group alongside ProAct, the brand architect, and works with Mangusteen (mangusteen.com), the event management and activation company. ProAct delivers branding for ProGate clients and Mangusteen delivers openings and launches, so clients get one coordinated team.' },
  { q: 'Do you work outside Oman?', a: 'ProGate is based in Muscat and works across Oman and the GCC, including expansion planning and franchise roll-outs in neighbouring markets.' },
];

export const enquiryTypes = [
  'F&B tender preparation or evaluation',
  'Financial modelling or profitability',
  'Operational due diligence',
  'Contract catering or operator selection',
  'Business turnaround or restructuring',
  'Facilities or F&B asset management',
  'Food manufacturing or product costing',
  'Interim or outsourced management',
  'New F&B concept or outlet',
  'Feasibility study',
  'Operations management',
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
