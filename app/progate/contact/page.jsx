import { progate, abs } from '../_lib/content';
import { pageMeta, organizationSchema, breadcrumbSchema, webPageSchema } from '../_lib/seo';
import { JsonLd, Eyebrow, Breadcrumbs } from '../_components/ui';
import ContactForm from './ContactForm';

const TITLE = 'Contact ProGate | F&B Consultancy in Muscat, Oman';
const DESC =
  'Talk to ProGate about F&B advisory, a tender, due diligence, a new concept, operations or facilities management, a turnaround, interim management or franchising in Oman. Based in Madinat Al Irfan, Muscat.';

export const metadata = pageMeta({
  path: '/contact',
  title: TITLE,
  ogTitle: 'Start a conversation',
  description: DESC,
  keywords: ['contact F&B consultant Oman', 'restaurant consultant Muscat contact', 'ProGate contact'],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        graph={[
          organizationSchema(),
          webPageSchema({ path: '/contact', name: TITLE, description: DESC, type: 'ContactPage' }),
          breadcrumbSchema([{ name: 'Contact', url: abs('/contact') }]),
        ]}
      />

      <section className="pg-hero pg-hero--inner">
        <div className="pg-container">
          <Breadcrumbs items={[{ name: 'Contact' }]} />
          <Eyebrow light>Contact</Eyebrow>
          <h1 className="pg-hero__title">Start a conversation with ProGate</h1>
          <p className="pg-hero__lead">
            Tell us where your F&amp;B business is today and what you want it to become. We reply to every
            serious enquiry within two working days.
          </p>
        </div>
      </section>

      <section className="pg-section">
        <div className="pg-container pg-contact">
          <ContactForm />
          <aside className="pg-contact__aside">
            <div className="pg-card pg-card--compact">
              <h2 className="pg-card__t">Direct contact</h2>
              <dl className="pg-dl">
                <dt>Email</dt>
                <dd><a href={`mailto:${progate.email}`}>{progate.email}</a></dd>
                <dt>Phone</dt>
                <dd><a href={progate.phoneHref}>{progate.phone}</a></dd>
                <dt>Office</dt>
                <dd>{progate.address}</dd>
              </dl>
            </div>
            <div className="pg-card pg-card--compact pg-card--dark">
              <h2 className="pg-card__t">What happens next</h2>
              <ol className="pg-mini-steps">
                <li>We review your enquiry and come back within two working days.</li>
                <li>A short discovery call to understand the business and the goal.</li>
                <li>A clear proposal with scope, timeline and fees.</li>
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
