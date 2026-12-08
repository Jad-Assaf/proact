import Link from 'next/link';
import { progate, pillars, abs } from '../_lib/content';
import { pageMeta, organizationSchema, breadcrumbSchema, faqSchema, webPageSchema } from '../_lib/seo';
import { JsonLd, Eyebrow, CtaBand, Faqs, Breadcrumbs, BachirBadge } from '../_components/ui';

const TITLE = 'F&B Franchising in Oman | Master Franchise & Own Brands | ProGate';
const DESC =
  'ProGate brings international F&B brands to Oman as master franchisee or partner, packages local brands for franchising and GCC expansion, and operates its own concepts, starting with Bachir Ice Cream Oman.';

export const metadata = pageMeta({
  path: '/brands',
  title: TITLE,
  ogTitle: 'Brands & Franchising',
  description: DESC,
  keywords: ['F&B franchise Oman', 'master franchise Oman', 'franchise partner Oman', 'franchise my restaurant Oman', 'Bachir Ice Cream Oman'],
});

const routes = [
  {
    t: 'Bring your brand to Oman',
    d: 'International F&B brands looking for a serious local partner. We act as master franchisee or operating partner, covering market entry, sites, licensing, supply chain, recruitment and launch.',
    cta: 'Propose a brand',
  },
  {
    t: 'Franchise your local brand',
    d: 'Successful Omani concepts ready to grow. We assess readiness, then build the model, manuals, agreements and fee structure, and help you select the right franchisees.',
    cta: 'Assess my brand',
  },
  {
    t: 'Invest with us',
    d: 'Investors who want exposure to F&B with professional operators. We present structured opportunities with clear numbers and governance.',
    cta: 'Discuss investment',
  },
];

export default function BrandsPage() {
  const faqs = getPillarFaqs();
  return (
    <>
      <JsonLd
        graph={[
          organizationSchema(),
          webPageSchema({ path: '/brands', name: TITLE, description: DESC }),
          breadcrumbSchema([{ name: 'Brands & Franchising', url: abs('/brands') }]),
          faqSchema(faqs),
        ]}
      />

      <section className="pg-hero pg-hero--inner">
        <div className="pg-container">
          <Breadcrumbs items={[{ name: 'Brands & Franchising' }]} />
          <Eyebrow light>Brands &amp; Franchising</Eyebrow>
          <h1 className="pg-hero__title">F&amp;B Franchising and Brand Expansion in Oman</h1>
          <p className="pg-hero__lead">
            We develop our own brands, franchise proven concepts and open the gate for international F&amp;B brands
            entering Oman and the GCC.
          </p>
        </div>
      </section>

      {progate.showBachir && (
        <section className="pg-section">
          <div className="pg-container">
            <div className="pg-feature pg-feature--big">
              <div>
                <Eyebrow>Our flagship</Eyebrow>
                <h2 className="pg-h2">Bachir Ice Cream Oman</h2>
                <p className="pg-muted">
                  Bachir is one of Lebanon&apos;s best-loved ice cream houses. ProGate is bringing the Bachir
                  experience to Oman, operated to the brand&apos;s standards and backed by our own systems, training
                  and guest journey. The first store is in preparation.
                </p>
                <p className="pg-muted">
                  Our own outlets are where we prove what we recommend. What we learn in Bachir Oman feeds directly
                  into the advice we give every client.
                </p>
              </div>
              <BachirBadge label="Opening in Oman" note="Lebanese ice cream since 1936" />
            </div>
          </div>
        </section>
      )}

      <section className="pg-section pg-section--alt">
        <div className="pg-container">
          <div className="pg-head">
            <Eyebrow>Work with us</Eyebrow>
            <h2 className="pg-h2">Three ways to grow with ProGate</h2>
          </div>
          <div className="pg-cards3">
            {routes.map((r) => (
              <article key={r.t} className="pg-card">
                <h3 className="pg-card__t">{r.t}</h3>
                <p className="pg-muted">{r.d}</p>
                <Link href="/progate/contact" className="pg-link">{r.cta} <span aria-hidden="true">→</span></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pg-section">
        <div className="pg-container pg-split">
          <div>
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="pg-h2">Franchising questions</h2>
            <Link href="/progate/services/fb-investment-expansion" className="pg-link">Investment &amp; Expansion services <span aria-hidden="true">→</span></Link>
          </div>
          <Faqs faqs={faqs} />
        </div>
      </section>

      <CtaBand title="Have a brand in mind for Oman?" text="Tell us about it. We review every serious franchise and partnership proposal." />
    </>
  );
}

function getPillarFaqs() {
  const base = pillars.find((p) => p.slug === 'fb-investment-expansion').faqs;
  return progate.showBachir ? base : base.filter((f) => !f.a.includes('Bachir'));
}
