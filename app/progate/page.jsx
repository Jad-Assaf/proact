import Link from 'next/link';
import { pillars, disciplines, guestJourney, problems, homeFaqs, leader, progate, projects, specialist, industries } from './_lib/content';
import { pageMeta, organizationSchema, personSchema, breadcrumbSchema, faqSchema, webPageSchema } from './_lib/seo';
import { JsonLd, GateMotif, Eyebrow, CtaBand, Avatar, Faqs, Tagline, BachirBadge, ProjectMark } from './_components/ui';

const TITLE = 'F&B Business Advisory, Development & Management in Oman | ProGate';
const DESC =
  'ProGate is an integrated F&B business advisory, development and management company in Oman: tenders, financial modelling, due diligence, concept to launch, operations, turnaround, facilities management and franchising. Led by Ziad E. Slailaty, Partner & CEO.';

export const metadata = pageMeta({
  path: '',
  title: TITLE,
  ogTitle: 'Integrated F&B Advisory, Development & Management',
  description: DESC,
  keywords: ['F&B business advisory Oman', 'F&B consultancy Oman', 'F&B management company Oman', 'catering tender consultant Oman', 'F&B due diligence', 'restaurant turnaround Oman', 'facilities management F&B Oman', 'interim management Oman', 'food manufacturing consultancy Oman', 'F&B franchise Oman', 'ProGate'],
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
            <Eyebrow light>F&amp;B Business Advisory, Development &amp; Management</Eyebrow>
            <h1 className="pg-hero__title">
              Integrated F&amp;B Business Advisory, Development and Management <em>in Oman</em>
            </h1>
            <p className="pg-hero__lead">
              More than a restaurant consultancy. ProGate advises, builds and runs food and beverage businesses
              across Oman and the GCC: from tenders, financial models and due diligence to concept, launch,
              operations, turnaround and facilities, led by operators who stay accountable for results.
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
            <h2 className="pg-h2">Where F&amp;B value is lost in Oman</h2>
            <p className="pg-muted">
              The sector is growing fast, but professionalism has not kept up. Most of the value we see lost was
              decided long before the first complaint, in a feasibility, a tender, a contract or an investment.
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
            <h2 className="pg-h2">Four practice areas. One accountable team.</h2>
            <p className="pg-muted">
              Start where you are: making a decision, building something new, improving what you run, or growing
              beyond it.
            </p>
          </div>
          <div className="pg-cards2">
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

      {/* SPECIALIST SERVICES */}
      <section className="pg-section">
        <div className="pg-container">
          <div className="pg-head">
            <Eyebrow>Beyond the Restaurant</Eyebrow>
            <h2 className="pg-h2">Specialist services for the wider F&amp;B and FM ecosystem</h2>
            <p className="pg-muted">
              What sets ProGate apart from a traditional restaurant consultancy: advisory and management services for
              investors, public bodies, caterers, facilities managers and food producers.
            </p>
          </div>
          <div className="pg-spec">
            {specialist.map((s, i) => (
              <Link key={s.t} href={`/progate/services/${s.pillar}`} className="pg-spec__item">
                <span className="pg-spec__n">{String(i + 1).padStart(2, '0')}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="pg-section pg-section--alt">
        <div className="pg-container pg-split">
          <div>
            <Eyebrow>Industries</Eyebrow>
            <h2 className="pg-h2">Who we work with</h2>
            <p className="pg-muted">
              Our leadership has run hospitality, catering, facilities and healthcare operations across the GCC, so
              we work well beyond high-street restaurants.
            </p>
          </div>
          <ul className="pg-industries">
            {industries.map((x) => <li key={x}>{x}</li>)}
          </ul>
        </div>
      </section>

      {/* JOURNEY */}
      <section className="pg-section pg-section--dark">
        <div className="pg-container">
          <div className="pg-head pg-head--light">
            <Eyebrow light>The Development Journey</Eyebrow>
            <h2 className="pg-h2">Eleven stages, from the first idea to the next outlet</h2>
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
            <div className="pg-cards3">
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
