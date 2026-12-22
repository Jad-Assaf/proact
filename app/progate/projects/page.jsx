import Link from 'next/link';
import { projects, getPillar, abs } from '../_lib/content';
import { pageMeta, organizationSchema, breadcrumbSchema, webPageSchema, ORG_ID } from '../_lib/seo';
import { JsonLd, Eyebrow, CtaBand, Breadcrumbs, ProjectMark } from '../_components/ui';

const TITLE = 'F&B Projects in Oman | Tea&You, Thyme, Thalassa | ProGate';
const DESC =
  'Selected F&B projects in Oman: Tea&You, the Omani specialty tea brand and official tea of Oman Air; the launch of Thyme, a Lebanese Mediterranean restaurant; and a full assessment of Thalassa Greek Restaurant on Muttrah Corniche.';

export const metadata = pageMeta({
  path: '/projects',
  title: TITLE,
  ogTitle: 'Selected F&B Projects',
  description: DESC,
  keywords: ['F&B projects Oman', 'restaurant launch Oman', 'restaurant assessment Muscat', 'Tea&You Oman', 'Thyme restaurant Oman', 'Thalassa Muscat', 'F&B case study Oman'],
});

export default function ProjectsPage() {
  const list = {
    '@type': 'ItemList',
    '@id': `${abs('/projects')}#list`,
    name: 'ProGate selected projects',
    itemListElement: projects.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'CreativeWork',
        '@id': `${abs('/projects')}#${p.slug}`,
        name: `${p.service}: ${p.client}`,
        description: p.summary,
        creator: { '@id': ORG_ID },
        about: { '@type': p.slug === 'tea-and-you' ? 'Organization' : 'Restaurant', name: p.client, ...(p.website ? { url: p.website } : {}), address: { '@type': 'PostalAddress', addressLocality: 'Muscat', addressCountry: 'OM' } },
        locationCreated: { '@type': 'Place', name: p.location },
      },
    })),
  };

  return (
    <>
      <JsonLd
        graph={[
          organizationSchema(),
          webPageSchema({ path: '/projects', name: TITLE, description: DESC, type: 'CollectionPage' }),
          list,
          breadcrumbSchema([{ name: 'Projects', url: abs('/projects') }]),
        ]}
      />

      <section className="pg-hero pg-hero--inner">
        <div className="pg-container">
          <Breadcrumbs items={[{ name: 'Projects' }]} />
          <Eyebrow light>Selected Work</Eyebrow>
          <h1 className="pg-hero__title">F&amp;B Projects in Oman</h1>
          <p className="pg-hero__lead">
            A look at the F&amp;B businesses we are working with, and what we do for them.
          </p>
        </div>
      </section>

      {projects.map((p, idx) => {
        const pillar = getPillar(p.pillar);
        return (
          <section key={p.slug} id={p.slug} className={`pg-section ${idx % 2 ? 'pg-section--alt' : ''}`}>
            <div className="pg-container">
              <article className="pg-project">
                <div className="pg-project__side">
                  {p.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.image} alt={`${p.client}, ${p.location}`} className="pg-project__image" loading="lazy" />
                  ) : (
                    <div className="pg-project__visual"><ProjectMark project={p} /></div>
                  )}
                  <dl className="pg-dl pg-project__facts">
                    <dt>Client</dt><dd>{p.client}</dd>
                    <dt>Location</dt><dd>{p.location}</dd>
                    <dt>Sector</dt><dd>{p.sector}</dd>
                    <dt>Service</dt><dd>{p.service}</dd>
                    {p.period && (<><dt>Period</dt><dd>{p.period}</dd></>)}
                    {p.delivery && (<><dt>Delivery</dt><dd>{p.delivery}</dd></>)}
                    {p.website && (<><dt>Website</dt><dd><a href={p.website} target="_blank" rel="noopener noreferrer">{p.website.replace(/^https?:\/\//, '').replace(/\/$/, '')}</a></dd></>)}
                    {p.instagram && (<><dt>Instagram</dt><dd><a href={p.instagram} target="_blank" rel="noopener noreferrer">@{p.instagram.split('/').filter(Boolean).pop()}</a></dd></>)}
                  </dl>
                </div>
                <div>
                  <Eyebrow>{p.service}</Eyebrow>
                  <h2 className="pg-h2">{p.client}</h2>
                  {p.highlight && <p className="pg-highlight">{p.highlight}</p>}
                  <div className="pg-prose">
                    <p>{p.summary}</p>
                    <p>{p.challenge}</p>
                    <h3>{p.scopeTitle || 'What we did'}</h3>
                  </div>
                  <ul className="pg-ticks pg-ticks--2col">
                    {p.scope.map((s) => <li key={s}>{s}</li>)}
                  </ul>
                  {pillar && (
                    <Link href={`/progate/services/${pillar.slug}`} className="pg-link">
                      About {pillar.title} <span aria-hidden="true">→</span>
                    </Link>
                  )}
                </div>
              </article>
            </div>
          </section>
        );
      })}

      <CtaBand title="Want the same clarity for your outlet?" text="A full assessment shows exactly where your F&B business is losing money, guests or consistency, and what to fix first." />
    </>
  );
}
