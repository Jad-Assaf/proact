'use client';

import { useState } from 'react';
import { enquiryTypes, progate } from '../_lib/content';

const initial = { name: '', company: '', email: '', phone: '', type: '', stage: '', message: '', website: '' };

export default function ContactForm() {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState({ state: 'idle', msg: '' });
  const [startedAt] = useState(() => Date.now());

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function onSubmit(e) {
    e.preventDefault();
    setStatus({ state: 'sending', msg: '' });
    try {
      const res = await fetch('/api/progate/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, elapsed: Date.now() - startedAt, page: typeof window !== 'undefined' ? window.location.href : '' }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || 'Something went wrong.');
      setForm(initial);
      setStatus({ state: 'done', msg: 'Thank you. Your message has reached the ProGate team and we will be in touch shortly.' });
    } catch (err) {
      setStatus({ state: 'error', msg: err.message });
    }
  }

  if (status.state === 'done') {
    return (
      <div className="pg-form pg-form--done" role="status">
        <h2 className="pg-card__t">Message sent</h2>
        <p className="pg-muted">{status.msg}</p>
        <button type="button" className="pg-btn pg-btn--outline" onClick={() => setStatus({ state: 'idle', msg: '' })}>Send another message</button>
      </div>
    );
  }

  return (
    <form className="pg-form" onSubmit={onSubmit} noValidate={false}>
      <div className="pg-form__row">
        <label>
          <span>Full name *</span>
          <input required name="name" autoComplete="name" value={form.name} onChange={set('name')} maxLength={120} />
        </label>
        <label>
          <span>Company</span>
          <input name="company" autoComplete="organization" value={form.company} onChange={set('company')} maxLength={160} />
        </label>
      </div>
      <div className="pg-form__row">
        <label>
          <span>Email *</span>
          <input required type="email" name="email" autoComplete="email" value={form.email} onChange={set('email')} maxLength={160} />
        </label>
        <label>
          <span>Phone / WhatsApp</span>
          <input type="tel" name="phone" autoComplete="tel" value={form.phone} onChange={set('phone')} maxLength={40} placeholder="+968" />
        </label>
      </div>
      <div className="pg-form__row">
        <label>
          <span>How can we help? *</span>
          <select required name="type" value={form.type} onChange={set('type')}>
            <option value="" disabled>Select one</option>
            {enquiryTypes.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </label>
        <label>
          <span>Where are you today?</span>
          <select name="stage" value={form.stage} onChange={set('stage')}>
            <option value="">Select one</option>
            <option>Idea stage</option>
            <option>Site or investment secured</option>
            <option>Under fit-out</option>
            <option>Operating 1 outlet</option>
            <option>Operating several outlets</option>
          </select>
        </label>
      </div>
      <label>
        <span>Tell us about the project *</span>
        <textarea required name="message" rows={6} value={form.message} onChange={set('message')} minLength={10} maxLength={4000} />
      </label>

      {/* Honeypot: hidden from people, bots tend to fill it */}
      <label className="pg-hp" aria-hidden="true">
        <span>Website</span>
        <input tabIndex={-1} autoComplete="off" name="website" value={form.website} onChange={set('website')} />
      </label>

      {status.state === 'error' && (
        <p className="pg-form__error" role="alert">
          {status.msg} You can also email us at <a href={`mailto:${progate.email}`}>{progate.email}</a>.
        </p>
      )}

      <div className="pg-form__foot">
        <button type="submit" className="pg-btn pg-btn--accent" disabled={status.state === 'sending'}>
          {status.state === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        <small className="pg-muted">We only use your details to reply to this enquiry.</small>
      </div>
    </form>
  );
}
