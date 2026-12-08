import Link from 'next/link';
import { leader } from '../_lib/content';

/** Renders one or more schema.org graphs as JSON-LD. */
export function JsonLd({ graph }) {
  const data = { '@context': 'https://schema.org', '@graph': graph };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}

/** Official ProGate logo. variant "light" = white PR for dark backgrounds, "dark" = charcoal for light backgrounds. */
export function Logo({ variant = 'light', className = '' }) {
  const src = variant === 'light' ? '/progate/progate-logo-light.svg' : '/progate/progate-logo.svg';
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="ProGate, Smile, Savor, Share" className={`pg-logo ${className}`} width="138" height="40" />;
}

/** Brand tagline: Smile · Savor · Share */
export function Tagline() {
  return (
    <span className="pg-tagline">Smile <b>·</b> Savor <b>·</b> Share</span>
  );
}

/** Decorative arch ("gate") motif. Purely visual. */
export function GateMotif({ className = '' }) {
  return (
    <svg className={`pg-motif ${className}`} viewBox="0 0 400 480" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="pgAccent" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f15a29" stopOpacity="0.85" />
          <stop offset="1" stopColor="#f15a29" stopOpacity="0.08" />
        </linearGradient>
      </defs>
      {[0, 1, 2, 3].map((i) => {
        const inset = i * 38;
        const w = 400 - inset * 2;
        const r = w / 2;
        return (
          <path
            key={i}
            d={`M${inset} 480 V${r + inset} A${r} ${r} 0 0 1 ${400 - inset} ${r + inset} V480`}
            fill="none"
            stroke="url(#pgAccent)"
            strokeWidth={i === 0 ? 2 : 1.2}
            opacity={1 - i * 0.18}
          />
        );
      })}
    </svg>
  );
}

export function Eyebrow({ children, light = false }) {
  return <span className={`pg-eyebrow ${light ? 'pg-eyebrow--light' : ''}`}>{children}</span>;
}

export function CtaBand({
  title = 'Let us look at your F&B business together',
  text = 'Whether you are starting a concept, fixing an outlet or planning to grow, it starts with a focused conversation.',
}) {
  return (
    <section className="pg-section">
      <div className="pg-container">
        <div className="pg-cta">
          <div>
            <h2 className="pg-cta__title">{title}</h2>
            <p className="pg-cta__text">{text}</p>
          </div>
          <Link href="/progate/contact" className="pg-btn pg-btn--accent">Start a conversation</Link>
        </div>
      </div>
    </section>
  );
}

export function Avatar({ size = 'lg' }) {
  if (leader.photo) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={leader.photo} alt={`${leader.name}, ${leader.title}, ProGate`} className={`pg-avatar pg-avatar--${size}`} width="800" height="1200" loading="lazy" />;
  }
  return (
    <div className={`pg-avatar pg-avatar--${size} pg-avatar--mono`} role="img" aria-label={`${leader.name}, ${leader.title}, ProGate`}>
      <span>{leader.initials}</span>
    </div>
  );
}

export function Faqs({ faqs }) {
  return (
    <div className="pg-faqs">
      {faqs.map((f) => (
        <details key={f.q} className="pg-faq">
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="pg-crumbs">
      <ol>
        <li><Link href="/">ProAct</Link></li>
        <li><Link href="/progate">ProGate</Link></li>
        {items.map((it) => (
          <li key={it.name}>{it.href ? <Link href={it.href}>{it.name}</Link> : <span aria-current="page">{it.name}</span>}</li>
        ))}
      </ol>
    </nav>
  );
}

/** Bachir Ice Cream badge with the official logo. */
export function BachirBadge({ label = 'Flagship', note = 'Coming soon to Oman' }) {
  return (
    <div className="pg-bachir">
      <span className="pg-bachir__label">{label}</span>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/progate/bachir-logo.png" alt="Bachir, Lebanese ice cream since 1936" width="223" height="148" loading="lazy" />
      <em>{note}</em>
    </div>
  );
}

/** Text lockup for a project client, used until the client logo is supplied. */
export function ProjectMark({ project }) {
  if (project.logo) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={project.logo} alt={`${project.client} logo`} className="pg-project__logo" loading="lazy" />;
  }
  return (
    <div className="pg-project__mark" aria-label={project.client}>
      <strong>{project.displayName}</strong>
      <span>{project.subtitle}</span>
    </div>
  );
}
