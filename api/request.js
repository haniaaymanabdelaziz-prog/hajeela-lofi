// Hajeela website: every request form posts here, and this emails it to the team.
// The website never takes payment. Bookings, custom trips, group quotes, "Host with us"
// and booking messages all arrive at info@hajeela.com AND haniaayman.abdelaziz@gmail.com
// (Hania, 8 Dec 2026), and the team replies by hand.
//
// Set these in Vercel (Project > Settings > Environment Variables), then redeploy:
//   RESEND_API_KEY  an API key from resend.com (free tier is enough)
//   REQUEST_FROM    a sender on a domain verified in Resend, e.g. "Hajeela website <website@hajeela.com>"
//   REQUEST_TO      optional, comma-separated; defaults to info@hajeela.com and Hania's Gmail
//
// The page shows "sent" only when this answers {ok:true}. If the key is missing or the
// email service refuses, it answers an error and the page says nothing was sent.

const KINDS = {
  booking: 'Booking request',
  custom: 'Custom trip idea',
  group: 'Group quote request',
  manage: 'Booking message',
  host: 'Host with us',
  'trip-idea': 'Trip idea',
  'app-notify': 'App launch notify',
};
const MAX_ATTACHMENT = 3 * 1024 * 1024; // bytes, after decoding
const OK_TYPES = ['application/pdf', 'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'image/jpeg', 'image/png'];

const clean = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').slice(0, n);
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// B5 (10 Dec 2026): the request reference is made here, not in the browser. HJL-YYMMDD-XXXXXXX: the date in
// Cairo plus 7 random characters (34 billion per day), so two requests do not get the same reference.
const crypto = require('crypto');
const REF_ABC = '23456789ABCDEFGHJKMNPQRSTUVWXYZ'; // no 0/O, 1/I/L: easy to read out on the phone
function newRef() {
  const d = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Cairo', year: '2-digit', month: '2-digit', day: '2-digit' }).format(new Date()).replace(/-/g, '');
  const bytes = crypto.randomBytes(7);
  let s = '';
  for (let i = 0; i < 7; i++) s += REF_ABC[bytes[i] % REF_ABC.length];
  return 'HJL-' + d + '-' + s;
}
const isEmail = (v) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v);

module.exports = async (req, res) => {
  // newRef is exported below for tests
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ ok: false, error: 'POST only' }); }

  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = null; } }
  if (!b || typeof b !== 'object') return res.status(400).json({ ok: false, error: 'Bad request' });
  if (b.hp) return res.status(200).json({ ok: true }); // honeypot field filled: a bot, drop quietly

  const kind = KINDS[b.kind] ? b.kind : null;
  if (!kind) return res.status(400).json({ ok: false, error: 'Unknown form' });
  const rows = Array.isArray(b.rows) ? b.rows.slice(0, 60).map((r) => [clean(r && r[0], 80), clean(r && r[1], 4000)]) : [];
  const name = clean(b.name, 120).trim();
  const email = clean(b.email, 200).trim();
  const phone = clean(b.phone, 60).trim();
  if (!rows.length) return res.status(400).json({ ok: false, error: 'Empty request' });
  if (!name && kind !== 'app-notify') return res.status(400).json({ ok: false, error: 'Name is required' }); // the app notify form asks only for an email
  if (!isEmail(email) && (phone.match(/\d/g) || []).length < 8) return res.status(400).json({ ok: false, error: 'An email or phone number is required' });
  if (email && !isEmail(email)) return res.status(400).json({ ok: false, error: 'Email looks wrong' });

  const key = process.env.RESEND_API_KEY, from = process.env.REQUEST_FROM;
  const to = (process.env.REQUEST_TO || 'info@hajeela.com,haniaayman.abdelaziz@gmail.com').split(',').map((x) => x.trim()).filter(isEmail);
  if (!key || !from) return res.status(503).json({ ok: false, error: 'Email is not set up yet' });

  const attachments = [];
  if (b.attachment && b.attachment.content) {
    const type = clean(b.attachment.type, 120), file = clean(b.attachment.name, 120).replace(/[^\w.\- ]/g, '_') || 'attachment';
    const bytes = Math.floor(String(b.attachment.content).length * 3 / 4);
    if (!OK_TYPES.includes(type) || bytes > MAX_ATTACHMENT) return res.status(400).json({ ok: false, error: 'File must be a PDF, Word file, JPG or PNG under 3 MB' });
    attachments.push({ filename: file, content: String(b.attachment.content) });
  }

  const ref = newRef();
  rows.unshift(['Request reference', ref]);
  const subject = ref + ' · ' + (clean(b.subject, 160) || KINDS[kind]);
  const page = clean(b.page, 120);
  const text = [subject, '', ...rows.map((r) => r[0] + ': ' + r[1]), '', 'Sent from the website (' + page + ') on ' + new Date().toUTCString()].join('\n');
  const html = `<div style="font:15px/1.5 -apple-system,Segoe UI,Arial,sans-serif;color:#482813">
    <p style="margin:0 0 4px;font-size:12px;text-transform:uppercase;letter-spacing:.04em">${esc(KINDS[kind])}</p>
    <h2 style="margin:0 0 16px;font-size:20px">${esc(subject)}</h2>
    <table cellpadding="6" style="border-collapse:collapse">${rows.map((r) => `<tr><td style="vertical-align:top;color:#7a5733;white-space:nowrap">${esc(r[0])}</td><td style="vertical-align:top"><b>${esc(r[1]).replace(/\n/g, '<br>')}</b></td></tr>`).join('')}</table>
    <p style="margin-top:18px;font-size:12px;color:#7a5733">Sent from the website (${esc(page)}). Reply to this email to answer ${esc(name || email)} directly. Nothing has been paid or confirmed.</p></div>`;

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to, subject: '[Website] ' + subject, text, html, reply_to: isEmail(email) ? email : undefined, attachments: attachments.length ? attachments : undefined }),
    });
    if (!r.ok) { const t = await r.text().catch(() => ''); console.error('Resend refused', r.status, t.slice(0, 300)); return res.status(502).json({ ok: false, error: 'The email service refused the message' }); }
    return res.status(200).json({ ok: true, ref });
  } catch (e) {
    console.error('Resend unreachable', e && e.message);
    return res.status(502).json({ ok: false, error: 'Could not reach the email service' });
  }
};
module.exports.newRef = newRef;
