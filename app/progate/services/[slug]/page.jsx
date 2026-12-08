import Link from 'next/link';
import { notFound } from 'next/navigation';
import { pillars, getPillar, abs } from '../../_lib/content';
import { pageMeta, organizationSchema, breadcrumbSchema, faqSchema, webPageSchema, ORG_ID } from '../../_lib/seo';
import { JsonLd, Eyebrow, CtaBand, Faqs, Breadcrumbs } from '../../_components/ui';

export const dynamicParams = false;

export function generateStaticParams() {
  return pillars.map((p) => ({ slug: p.slug }));
}

// Works on Next 14 (params object) and Next 15 (params promise).
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getPillar(slug);
  if (!p) return {};
  return pageMeta({ path: `/services/${p.slug}`, title: p.metaTitle, ogTitle: p.title, description: p.metaDescription, keywords: p.keywords });
}

export default async function PillarPage({ params }) {
  const { slug } = await params;
  const p = getPillar(slug);
  if (!p) notFound();
  const others = pillars.filter((x) => x.slug !== p.slug);
  const path = `/services/${p.slug}`;

  const service = {
    '@type': 'Service',
    '@id': `${abs(path)}#service`,
    name: p.title,
    serviceType: p.title,
    description: p.metaDescription,
    provider: { '@id': ORG_ID },
    areaServed: [{ '@type': 'Country', name: 'Oman' }, { '@type': 'Place', name: 'GCC' }],
    url: abs(path),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: p.title,
      itemListElement: p.groups.map((g) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: g.title, description: g.items.join('; ') } })),
    },
  };

  return (
    <>
      <JsonLd
        graph={[
          organizationSchema(),
          service,
          webPageSchema({ path, name: p.metaTitle, description: p.metaDescription }),
          breadcrumbSchema([{ name: 'Services', url: abs('/services') }, { name: p.title, url: abs(path) }]),
          faqSchema(p.faqs),
        ]}
      />

      <section className="pg-hero pg-hero--inner">
        <div className="pg-container">
          <Breadcrumbs items={[{ name: 'Services', href: '/progate/services' }, { name: p.short }]} />
          <Eyebrow light>Practice area {p.n}</Eyebrow>
          <h1 className="pg-hero__title">{p.title} in Oman</h1>
          <p className="pg-hero__lead">{p.hook} {p.summary}</p>
          <div className="pg-hero__actions">
            <Link href="/progate/contact" className="pg-btn pg-btn--accent">Discuss your project</Link>
          </div>
        </div>
      </section>

      <section className="pg-section">
        <div className="pg-container pg-split">
          <div>
            <Eyebrow>Overview</Eyebrow>
            <h2 className="pg-h2">How we help</h2>
          </div>
          <div className="pg-prose">
            {p.intro.map((t) => <p key={t.slice(0, 24)}>{t}</p>)}
            <h3>Who this is for</h3>
            <ul className="pg-ticks">
              {p.forWho.map((w) => <li key={w}>{w}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="pg-section pg-section--alt">
        <div className="pg-container">
          <div className="pg-head">
            <Eyebrow>What is included</Eyebrow>
            <h2 className="pg-h2">Services in this practice area</h2>
          </div>
          <div className="pg-grid">
            {p.groups.map((g) => (
              <article key={g.key} className="pg-card pg-card--compact">
                <span className="pg-card__n">{g.n}</span>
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

      <section className="pg-section pg-section--dark">
        <div className="pg-container">
          <div className="pg-head pg-head--light">
            <Eyebrow light>How we work</Eyebrow>
            <h2 className="pg-h2">Our process</h2>
          </div>
          <ol className="pg-process">
            {p.steps.map((s, i) => (
              <li key={s.t}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="pg-section">
        <div className="pg-container pg-split">
          <div>
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="pg-h2">{p.short}: common questions</h2>
          </div>
          <Faqs faqs={p.faqs} />
        </div>
      </section>

      <section className="pg-section pg-section--alt">
        <div className="pg-container">
          <div className="pg-head"><Eyebrow>Also from ProGate</Eyebrow></div>
          <div className="pg-cards2">
            {others.map((o) => (
              <Link key={o.slug} href={`/progate/services/${o.slug}`} className="pg-card pg-card--link">
                <span className="pg-card__n">{o.n}</span>
                <h3 className="pg-card__t">{o.title}</h3>
                <p className="pg-muted">{o.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
