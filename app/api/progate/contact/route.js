/**
 * POST /api/progate/contact
 * Receives ProGate enquiries, validates them, blocks basic spam, then delivers them by:
 *   1. Email via Resend (https://resend.com) if RESEND_API_KEY is set, and/or
 *   2. A webhook (Zapier / Make / Zoho Bigin / Teams / Slack) if PROGATE_WEBHOOK_URL is set.
 * No npm packages needed.
 *
 * Environment variables (Vercel > Project > Settings > Environment Variables):
 *   RESEND_API_KEY       Resend API key (domain proact.om must be verified in Resend)
 *   PROGATE_MAIL_TO      Where enquiries go, comma separated (default info@proact.om)
 *   PROGATE_MAIL_FROM    Sender, e.g. "ProGate Website <website@proact.om>"
 *   PROGATE_WEBHOOK_URL  Optional webhook that receives the enquiry as JSON
 */

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX = { name: 120, company: 160, email: 160, phone: 40, type: 80, stage: 80, message: 4000, page: 300 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Best-effort in-memory rate limit (per serverless instance): 5 requests per IP per 10 minutes.
const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const list = (hits.get(ip) || []).filter((t) => now - t < windowMs);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > 5;
}

const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max);
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const json = (body, status = 200) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

export async function POST(req) {
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
  if (limited(ip)) return json({ ok: false, error: 'Too many requests. Please try again in a few minutes.' }, 429);

  let body;
  try {
    body = await req.json();
  } catch {
    return json({ ok: false, error: 'Invalid request.' }, 400);
  }

  // Spam traps: honeypot filled, or form submitted in under 3 seconds. Pretend success.
  if (body?.website || (typeof body?.elapsed === 'number' && body.elapsed < 3000)) return json({ ok: true });

  const d = Object.fromEntries(Object.entries(MAX).map(([k, max]) => [k, clean(body?.[k], max)]));
  const errors = [];
  if (d.name.length < 2) errors.push('Please enter your name.');
  if (!EMAIL_RE.test(d.email)) errors.push('Please enter a valid email address.');
  if (!d.type) errors.push('Please choose how we can help.');
  if (d.message.length < 10) errors.push('Please tell us a little more about the project.');
  if (errors.length) return json({ ok: false, error: errors.join(' ') }, 422);

  const enquiry = { ...d, ip, receivedAt: new Date().toISOString(), source: 'proact.om/progate' };
  const subject = `ProGate enquiry: ${d.type} from ${d.name}${d.company ? ` (${d.company})` : ''}`;

  const resendKey = process.env.RESEND_API_KEY;
  const webhook = process.env.PROGATE_WEBHOOK_URL;
  if (!resendKey && !webhook) {
    console.error('[progate/contact] No delivery configured. Set RESEND_API_KEY or PROGATE_WEBHOOK_URL.', enquiry);
    return json({ ok: false, error: 'Our form is temporarily unavailable.' }, 503);
  }

  const tasks = [];

  if (resendKey) {
    const to = (process.env.PROGATE_MAIL_TO || 'info@proact.om').split(',').map((s) => s.trim()).filter(Boolean);
    const from = process.env.PROGATE_MAIL_FROM || 'ProGate Website <website@proact.om>';
    const rows = [
      ['Name', d.name], ['Company', d.company], ['Email', d.email], ['Phone', d.phone],
      ['Enquiry', d.type], ['Stage', d.stage], ['Page', d.page], ['Received', enquiry.receivedAt],
    ].filter(([, v]) => v);
    const html = `
      <div style="font-family:Arial,sans-serif;color:#162e32;max-width:640px">
        <h2 style="margin:0 0 12px;color:#152630">New ProGate enquiry</h2>
        <table cellpadding="6" style="border-collapse:collapse;font-size:14px">
          ${rows.map(([k, v]) => `<tr><td style="color:#596b6d;width:110px">${k}</td><td><strong>${esc(v)}</strong></td></tr>`).join('')}
        </table>
        <h3 style="margin:18px 0 6px">Message</h3>
        <p style="white-space:pre-wrap;font-size:14px;line-height:1.6">${esc(d.message)}</p>
      </div>`;
    const text = `${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\nMessage:\n${d.message}`;

    tasks.push(
      fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${resendKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ from, to, reply_to: d.email, subject, html, text }),
      }).then(async (r) => {
        if (!r.ok) throw new Error(`Resend ${r.status}: ${await r.text()}`);
      })
    );
  }

  if (webhook) {
    tasks.push(
      fetch(webhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subject, ...enquiry }),
      }).then((r) => {
        if (!r.ok) throw new Error(`Webhook ${r.status}`);
      })
    );
  }

  const results = await Promise.allSettled(tasks);
  const delivered = results.some((r) => r.status === 'fulfilled');
  results.filter((r) => r.status === 'rejected').forEach((r) => console.error('[progate/contact]', r.reason));

  if (!delivered) return json({ ok: false, error: 'We could not send your message right now.' }, 502);
  return json({ ok: true });
}

export function GET() {
  return json({ ok: false, error: 'Method not allowed' }, 405);
}
