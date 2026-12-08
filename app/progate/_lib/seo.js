import { SITE_URL, BASE, abs, progate, leader } from './content';

/**
 * Builds Next.js metadata for a ProGate page.
 * Uses `title.absolute` so the parent ProAct title template is not appended.
 */
export function pageMeta({ path = '', title, description, keywords = [], ogTitle }) {
  const url = abs(path);
  const og = `${SITE_URL}${BASE}/og?title=${encodeURIComponent(ogTitle || title.split('|')[0].trim())}`;
  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      url,
      title,
      description,
      siteName: 'ProGate by ProCrest',
      locale: 'en_OM',
      images: [{ url: og, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [og] },
    robots: { index: false, follow: true },
  };
}

export const ORG_ID = `${abs()}#organization`;
export const PERSON_ID = `${abs('/about')}#${leader.slug}`;

export function organizationSchema() {
  return {
    '@type': ['Organization', 'LocalBusiness', 'ProfessionalService'],
    '@id': ORG_ID,
    name: progate.name,
    alternateName: 'ProGate F&B',
    url: abs(),
    description:
      'F&B consultancy and management company in Oman, covering concept, development, operations, turnaround, franchising and own brands.',
    slogan: progate.tagline,
    email: progate.email,
    telephone: progate.phone.replace(/\s/g, ''),
    image: `${SITE_URL}${BASE}/og?title=ProGate`,
    logo: `${SITE_URL}/progate/progate-logo.svg`,
    address: { '@type': 'PostalAddress', ...progate.addressParts },
    areaServed: progate.areaServed,
    knowsAbout: ['F&B consultancy', 'Restaurant development', 'F&B operations management', 'Restaurant turnaround', 'Franchise development', 'Menu engineering', 'Kitchen design', 'HACCP'],
    parentOrganization: { '@type': 'Organization', name: progate.group },
    sameAs: [],
    employee: { '@id': PERSON_ID },
    founder: { '@id': PERSON_ID },
  };
}

export function personSchema() {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: leader.name,
    jobTitle: 'Partner & Chief Executive Officer',
    worksFor: { '@id': ORG_ID },
    url: abs('/about'),
    description: leader.short,
    knowsAbout: leader.knowsAbout,
    hasCredential: [
      { '@type': 'EducationalOccupationalCredential', name: 'Project Management Professional (PMP)' },
      { '@type': 'EducationalOccupationalCredential', name: 'Certified Mediator' },
    ],
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: 'IAE Paris-Sorbonne Business School' },
      { '@type': 'CollegeOrUniversity', name: 'Université Paris Dauphine-PSL' },
    ],
    hasOccupation: { '@type': 'Occupation', name: 'Chief Executive Officer' },
    ...(leader.photo ? { image: `${SITE_URL}${leader.photo}` } : {}),
    ...(leader.linkedin ? { sameAs: [leader.linkedin] } : {}),
  };
}

export function breadcrumbSchema(items) {
  const all = [{ name: 'ProAct', url: `${SITE_URL}/` }, { name: 'ProGate', url: abs() }, ...items];
  return {
    '@type': 'BreadcrumbList',
    itemListElement: all.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })),
  };
}

export function faqSchema(faqs) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function webPageSchema({ path = '', name, description, type = 'WebPage' }) {
  return {
    '@type': type,
    '@id': `${abs(path)}#webpage`,
    url: abs(path),
    name,
    description,
    inLanguage: 'en',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': ORG_ID },
  };
}
