import Link from 'next/link';
import { pillars } from '../_lib/content';
import { pageMeta, organizationSchema, breadcrumbSchema, webPageSchema, ORG_ID } from '../_lib/seo';
import { JsonLd, Eyebrow, CtaBand, Breadcrumbs } from '../_components/ui';
import { abs } from '../_lib/content';

const TITLE = 'F&B Advisory, Consulting & Management Services in Oman | ProGate';
const DESC =
  'All ProGate F&B services in Oman: tender preparation and evaluation, financial modelling, due diligence, contract catering strategy, food manufacturing costing, feasibility and concept to launch, operations management, turnaround, facilities management, interim management and franchising.';

export const metadata = pageMeta({
  path: '/services',
  title: TITLE,
  ogTitle: 'F&B Services in Oman',
  description: DESC,
  keywords: ['F&B services Oman', 'F&B advisory services Oman', 'catering tender preparation Oman', 'F&B due diligence', 'restaurant consulting services Oman', 'menu engineering Oman', 'HACCP consultant Oman', 'facilities management F&B Oman', 'interim management F&B'],
});

export default function ServicesPage() {
  const offerCatalog = {
    '@type': 'OfferCatalog',
    '@id': `${abs('/services')}#catalog`,
    name: 'ProGate F&B services',
    itemListElement: pillars.map((p) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: p.title, url: abs(`/services/${p.slug}`), provider: { '@id': ORG_ID }, areaServed: ['Oman', 'GCC'] },
    })),
  };

  return (
    <>
      <JsonLd
        graph={[
          organizationSchema(),
          webPageSchema({ path: '/services', name: TITLE, description: DESC, type: 'CollectionPage' }),
          offerCatalog,
          breadcrumbSchema([{ name: 'Services', url: abs('/services') }]),
        ]}
      />

      <section className="pg-hero pg-hero--inner">
        <div className="pg-container">
          <Breadcrumbs items={[{ name: 'Services' }]} />
          <Eyebrow light>Services</Eyebrow>
          <h1 className="pg-hero__title">F&amp;B Advisory, Development and Management Services in Oman</h1>
          <p className="pg-hero__lead">
            Four practice areas covering the full life of an F&amp;B business: the decision, the build, the operation
            and the growth. Engage us for one service, or for the whole journey with a single accountable team.
          </p>
        </div>
      </section>

      {pillars.map((p, idx) => (
        <section key={p.slug} className={`pg-section ${idx % 2 ? 'pg-section--alt' : ''}`} id={p.slug}>
          <div className="pg-container">
            <div className="pg-pillar-head">
              <span className="pg-pillar-head__n">{p.n}</span>
              <div>
                <h2 className="pg-h2">{p.title}</h2>
                <p className="pg-muted">{p.summary}</p>
              </div>
              <Link href={`/progate/services/${p.slug}`} className="pg-btn pg-btn--outline">View details</Link>
            </div>
            <div className="pg-grid">
              {p.groups.map((g) => (
                <article key={g.key} className="pg-card pg-card--compact">
                  <h3 className="pg-card__t">
                    {g.title}
                    {g.partner && <small className="pg-partner">{g.partner}</small>}
                  </h3>
                  <ul className="pg-ticks">
                    {g.items.map((i) => <li key={i}>{i}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="pg-section pg-section--dark">
        <div className="pg-container pg-center">
          <Eyebrow light>Built progressively</Eyebrow>
          <h2 className="pg-h2">Four practice areas, one standard</h2>
          <p className="pg-narrow">
            We would rather do fewer things to an exceptional standard than promise everything at once. Every
            engagement starts with a clear scope, agreed deliverables and measurable outcomes.
          </p>
        </div>
      </section>

      <CtaBand title="Not sure where to start?" text="Tell us where your business is today and we will recommend the right first step." />
    </>
  );
}
