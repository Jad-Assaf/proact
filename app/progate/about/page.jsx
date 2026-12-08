import Link from 'next/link';
import { leader, abs } from '../_lib/content';
import { pageMeta, organizationSchema, personSchema, breadcrumbSchema, webPageSchema, PERSON_ID } from '../_lib/seo';
import { JsonLd, Eyebrow, CtaBand, Avatar, Breadcrumbs } from '../_components/ui';

const TITLE = 'About ProGate | Ziad E. Slailaty, Partner & CEO | F&B Experts in Oman';
const DESC =
  'Meet ProGate, the F&B consultancy and management company of the ProCrest group in Oman, led by Ziad E. Slailaty, Partner & CEO, former COO of COMO Facilities Management Services.';

export const metadata = pageMeta({
  path: '/about',
  title: TITLE,
  ogTitle: 'Ziad E. Slailaty, Partner & CEO',
  description: DESC,
  keywords: ['Ziad Slailaty', 'Ziad E. Slailaty', 'ProGate CEO', 'F&B expert Oman', 'COMO Facilities Management', 'F&B consultancy Oman'],
});

const principles = [
  { t: 'Execution over promises', d: 'We build progressively and focus on delivery, not on offering everything from day one.' },
  { t: 'Numbers first', d: 'Every concept, menu and plan is tested against a P&L before it is built.' },
  { t: 'Systems that outlast us', d: 'Manuals, SOPs, costing and training that keep standards when we step back.' },
  { t: 'Skin in the game', d: 'We run our own brands, so our advice is tested in real outlets, not slides.' },
];

const group = [
  { name: 'ProAct', role: 'Brand architect', d: 'Brand strategy, identity and communication for ProGate clients.', href: '/' },
  { name: 'Mangusteen', role: 'Events & activation · mangusteen.com', d: 'Openings, launches and activations that bring guests in.', href: 'https://mangusteen.com', external: true },
  { name: 'ProGate', role: 'F&B', d: 'Consultancy, operations, franchising and own brands.', href: '/progate' },
];

export default function AboutPage() {
  const profilePage = { ...webPageSchema({ path: '/about', name: TITLE, description: DESC, type: 'AboutPage' }), mainEntity: { '@id': PERSON_ID } };
  return (
    <>
      <JsonLd graph={[organizationSchema(), personSchema(), profilePage, breadcrumbSchema([{ name: 'About', url: abs('/about') }])]} />

      <section className="pg-hero pg-hero--inner">
        <div className="pg-container">
          <Breadcrumbs items={[{ name: 'About' }]} />
          <Eyebrow light>About ProGate</Eyebrow>
          <h1 className="pg-hero__title">Bringing professionalism to F&amp;B in Oman</h1>
          <p className="pg-hero__lead">
            When we reviewed the market for ProAct, we found a clear gap in brand architecture. The same reflection
            led us to food and beverage, where there is a visible lack of professionalism across the sector.
            ProGate was created to become the reference for F&amp;B in Oman, from concept to operations.
          </p>
        </div>
      </section>

      <section className="pg-section" id="leadership">
        <div className="pg-container">
          <div className="pg-leader pg-leader--full">
            <div className="pg-leader__media">
              <Avatar />
              <ul className="pg-chips pg-chips--stack">
                {leader.sectors.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>
            <div>
              <Eyebrow>Leadership</Eyebrow>
              <h2 className="pg-h2">{leader.name}</h2>
              <p className="pg-leader__role">{leader.title}, ProGate</p>
              <div className="pg-prose">
                {leader.bio.map((b) => <p key={b.slice(0, 24)}>{b}</p>)}
              </div>
              <ul className="pg-ticks pg-ticks--2col">
                {leader.credentials.map((c) => <li key={c}>{c}</li>)}
              </ul>
              {leader.linkedin && (
                <a href={leader.linkedin} className="pg-link" target="_blank" rel="noopener noreferrer me">
                  View {leader.shortName}&apos;s LinkedIn profile <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="pg-section pg-section--alt">
        <div className="pg-container">
          <div className="pg-head">
            <Eyebrow>How we work</Eyebrow>
            <h2 className="pg-h2">Our principles</h2>
          </div>
          <div className="pg-grid">
            {principles.map((p) => (
              <article key={p.t} className="pg-card pg-card--compact">
                <h3 className="pg-card__t">{p.t}</h3>
                <p className="pg-muted">{p.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pg-section pg-section--dark">
        <div className="pg-container">
          <div className="pg-head pg-head--light">
            <Eyebrow light>One coordinated team</Eyebrow>
            <h2 className="pg-h2">Build. Engage. Delight.</h2>
            <p>ProGate works with ProAct for brand and with Mangusteen for events and activation, so clients get brand, launch and operations from one team.</p>
          </div>
          <div className="pg-cards3">
            {group.map((g) => {
              const inner = (
                <>
                  <span className="pg-group__role">{g.role}</span>
                  <h3>{g.name}</h3>
                  <p>{g.d}</p>
                </>
              );
              if (g.external) {
                return <a key={g.name} href={g.href} className="pg-group" target="_blank" rel="noopener noreferrer">{inner}</a>;
              }
              return g.href ? (
                <Link key={g.name} href={g.href} className={`pg-group ${g.name === 'ProGate' ? 'is-current' : ''}`}>{inner}</Link>
              ) : (
                <div key={g.name} className="pg-group">{inner}</div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand title="Talk to Ziad and the ProGate team" />
    </>
  );
}
