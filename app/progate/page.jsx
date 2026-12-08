import Link from 'next/link';
import { pillars, disciplines, guestJourney, problems, homeFaqs, leader, progate, projects } from './_lib/content';
import { pageMeta, organizationSchema, personSchema, breadcrumbSchema, faqSchema, webPageSchema } from './_lib/seo';
import { JsonLd, GateMotif, Eyebrow, CtaBand, Avatar, Faqs, Tagline, BachirBadge, ProjectMark } from './_components/ui';

const TITLE = 'F&B Consultancy & Management Company in Oman | ProGate';
const DESC =
  'ProGate is an F&B consultancy and management company in Oman. From concept, feasibility and menu to licensing, operations, turnaround and franchising. Led by Ziad E. Slailaty, Partner & CEO.';

export const metadata = pageMeta({
  path: '',
  title: TITLE,
  ogTitle: 'F&B Consultancy & Management in Oman',
  description: DESC,
  keywords: ['F&B consultancy Oman', 'F&B management company Oman', 'restaurant consultant Muscat', 'restaurant management Oman', 'F&B franchise Oman', 'food and beverage consultancy GCC', 'ProGate'],
});

export default function ProGateHome() {
  return (
    <>
      <JsonLd
        graph={[
          organizationSchema(),
          personSchema(),
          webPageSchema({ name: TITLE, description: DESC }),
          breadcrumbSchema([]),
          faqSchema(homeFaqs),
        ]}
      />

      {/* HERO */}
      <section className="pg-hero">
        <GateMotif className="pg-hero__motif" />
        <div className="pg-container pg-hero__grid">
          <div className="pg-hero__copy">
            <Eyebrow light>F&amp;B Consultancy &amp; Management</Eyebrow>
            <h1 className="pg-hero__title">
              The F&amp;B Consultancy in Oman That Takes You <em>From Concept to Operations</em>
            </h1>
            <p className="pg-hero__lead">
              Great food is not enough. ProGate builds, runs and grows food and beverage businesses with the
              discipline the sector is missing: real feasibility, costed menus, trained teams, working systems and
              operators who stay accountable after opening day.
            </p>
            <div className="pg-hero__actions">
              <Link href="/progate/contact" className="pg-btn pg-btn--accent">Start a conversation</Link>
              <Link href="/progate/services" className="pg-btn pg-btn--ghost">Explore our services</Link>
            </div>
            <div className="pg-hero__tag"><Tagline /></div>
          </div>
          <div className="pg-hero__cards">
            {pillars.map((p) => (
              <Link key={p.slug} href={`/progate/services/${p.slug}`} className="pg-hero__card">
                <span className="pg-hero__card-n">{p.n}</span>
                <span className="pg-hero__card-t">{p.short}</span>
                <span className="pg-hero__card-d">{p.hook}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="pg-section">
        <div className="pg-container pg-split">
          <div>
            <Eyebrow>The Problem</Eyebrow>
            <h2 className="pg-h2">Why so many F&amp;B businesses in Oman struggle</h2>
            <p className="pg-muted">
              The market is growing fast, but professionalism has not kept up. Most problems we see were built in
              long before the first complaint.
            </p>
          </div>
          <ol className="pg-numlist">
            {problems.map((p, i) => (
              <li key={p}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                <p>{p}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* PILLARS */}
      <section className="pg-section pg-section--alt">
        <div className="pg-container">
          <div className="pg-head">
            <Eyebrow>What We Do</Eyebrow>
            <h2 className="pg-h2">Three practice areas. One accountable team.</h2>
            <p className="pg-muted">
              We structure our work so you can start where you are: building something new, improving what you run,
              or growing beyond it.
            </p>
          </div>
          <div className="pg-cards3">
            {pillars.map((p) => (
              <article key={p.slug} className="pg-card">
                <span className="pg-card__n">{p.n}</span>
                <h3 className="pg-card__t">{p.title}</h3>
                <p className="pg-muted">{p.summary}</p>
                <ul className="pg-ticks">
                  {p.groups.slice(0, 4).map((g) => <li key={g.key}>{g.title}</li>)}
                </ul>
                <Link href={`/progate/services/${p.slug}`} className="pg-link">Explore {p.short} <span aria-hidden="true">→</span></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* JOURNEY */}
      <section className="pg-section pg-section--dark">
        <div className="pg-container">
          <div className="pg-head pg-head--light">
            <Eyebrow light>The ProGate Journey</Eyebrow>
            <h2 className="pg-h2">Eleven disciplines, from the first idea to the next outlet</h2>
            <p>
              Use the whole journey or only the stages you need. Branding is delivered with ProAct and launches with{' '}
              <a href="https://mangusteen.com" target="_blank" rel="noopener noreferrer" className="pg-inline-link">Mangusteen</a>, our event management and activation partner.
            </p>
          </div>
          <ol className="pg-journey">
            {disciplines.map((d) => (
              <li key={d.key} className="pg-journey__item">
                <span className="pg-journey__n">{d.n}</span>
                <h3>{d.title}{d.partner && <small> {d.partner}</small>}</h3>
                <p>{d.items.slice(0, 2).join('. ')}.</p>
              </li>
            ))}
          </ol>
          <div className="pg-center">
            <Link href="/progate/services" className="pg-btn pg-btn--accent">See every service</Link>
          </div>
        </div>
      </section>

      {/* GUEST JOURNEY */}
      <section className="pg-section">
        <div className="pg-container pg-split">
          <div>
            <Eyebrow>Our Method</Eyebrow>
            <h2 className="pg-h2">The ProGate Guest Journey</h2>
            <p className="pg-muted">
              Every concept we build or manage is designed around how guests actually experience it, and what makes
              them come back. Retention is engineered, not hoped for.
            </p>
          </div>
          <div className="pg-steps">
            {guestJourney.map((s, i) => (
              <div key={s.t} className="pg-step">
                <span className="pg-step__n">{i + 1}</span>
                <div>
                  <h3>{s.t}</h3>
                  <p className="pg-muted">{s.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      {projects.length > 0 && (
        <section className="pg-section">
          <div className="pg-container">
            <div className="pg-head">
              <Eyebrow>Selected Work</Eyebrow>
              <h2 className="pg-h2">Projects</h2>
            </div>
            <div className="pg-cards2">
              {projects.map((pr) => (
                <Link key={pr.slug} href={`/progate/projects#${pr.slug}`} className="pg-project-card">
                  <ProjectMark project={pr} />
                  <div className="pg-project-card__body">
                    <span className="pg-card__n">{pr.service}</span>
                    <h3 className="pg-card__t">{pr.client}</h3>
                    <p className="pg-muted">{pr.summary}</p>
                    <span className="pg-link">View project <span aria-hidden="true">→</span></span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* LEADER */}
      <section className="pg-section pg-section--alt">
        <div className="pg-container">
          <div className="pg-leader">
            <Avatar />
            <div>
              <Eyebrow>Leadership</Eyebrow>
              <h2 className="pg-h2">{leader.name}</h2>
              <p className="pg-leader__role">{leader.title}, ProGate</p>
              <p className="pg-muted">{leader.short}</p>
              <ul className="pg-chips">
                {leader.credentials.map((c) => <li key={c}>{c}</li>)}
              </ul>
              <Link href="/progate/about" className="pg-link">Read Ziad&apos;s profile <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </div>
      </section>

      {/* BRANDS TEASER */}
      {progate.showBachir && (
        <section className="pg-section">
          <div className="pg-container">
            <div className="pg-feature">
              <div>
                <Eyebrow>Our Brands</Eyebrow>
                <h2 className="pg-h2">We operate what we advise on</h2>
                <p className="pg-muted">
                  ProGate invests in and runs its own and franchised concepts. Our flagship, Bachir Ice Cream, the
                  Lebanese ice cream house, is coming to Oman. Every lesson from our own outlets feeds back into the
                  advice we give clients.
                </p>
                <Link href="/progate/brands" className="pg-link">Brands &amp; franchising <span aria-hidden="true">→</span></Link>
              </div>
              <BachirBadge />
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="pg-section pg-section--alt">
        <div className="pg-container pg-split">
          <div>
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="pg-h2">Questions we are often asked</h2>
          </div>
          <Faqs faqs={homeFaqs} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
