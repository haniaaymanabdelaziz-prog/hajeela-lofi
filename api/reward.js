// Hajeela website: the quiz win code (B14, 10 Dec 2026).
// A 5/5 in a world quiz earns 5% off the next trip. The quiz asks here for a code instead of
// asking people to screenshot the win.
//
// How the code works, with no database:
//  - The code is an HMAC of (device id, world) with REWARD_SECRET, so nobody can make up a valid one,
//    and the same device always gets the same code for a world (one code per device per world).
//  - Every code issued is emailed to the team (same Resend set-up as /api/request). That email is the
//    record the team checks a code against when someone books. Marking it used is done by hand.
//  - The code is shown only when that record was sent.
//
// Vercel settings: RESEND_API_KEY and REQUEST_FROM (already used by /api/request), plus
//   REWARD_SECRET   any long random string; changing it changes every future code.

const crypto = require('crypto');
const WORLDS = { sand: 'Sand', sea: 'Sea', summit: 'Summit', snow: 'Snow' };
const ABC = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
const isEmail = (v) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v);

function codeFor(secret, device, world) {
  const h = crypto.createHmac('sha256', secret).update(device + '|' + world).digest();
  let s = '';
  for (let i = 0; i < 8; i++) s += ABC[h[i] % ABC.length];
  return 'HJ5-' + world.slice(0, 2).toUpperCase() + '-' + s.slice(0, 4) + '-' + s.slice(4);
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ ok: false, error: 'POST only' }); }
  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = null; } }
  if (!b || typeof b !== 'object') return res.status(400).json({ ok: false, error: 'Bad request' });
  const world = WORLDS[b.world] ? b.world : null;
  const device = String(b.device || '');
  if (!world) return res.status(400).json({ ok: false, error: 'Unknown quiz' });
  if (!/^[A-Za-z0-9_-]{16,64}$/.test(device)) return res.status(400).json({ ok: false, error: 'Bad device' });
  if (b.score !== 5) return res.status(400).json({ ok: false, error: 'Codes are for 5 out of 5' });

  const secret = process.env.REWARD_SECRET, key = process.env.RESEND_API_KEY, from = process.env.REQUEST_FROM;
  if (!secret || !key || !from) return res.status(503).json({ ok: false, error: 'Rewards are not set up yet' });
  const to = (process.env.REQUEST_TO || 'info@hajeela.com,haniaayman.abdelaziz@gmail.com').split(',').map((x) => x.trim()).filter(isEmail);

  const code = codeFor(secret, device, world);
  const dev = crypto.createHash('sha256').update(device).digest('hex').slice(0, 10);
  const day = new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Cairo', dateStyle: 'long', timeStyle: 'short' }).format(new Date());
  const subject = '[Website] Quiz reward ' + code + ' · ' + WORLDS[world] + ' quiz, 5/5';
  const text = [subject, '', 'Code: ' + code, 'Reward: 5% off the next trip', 'Quiz: ' + WORLDS[world], 'Device: ' + dev + ' (one code per device per quiz)', 'Issued: ' + day + ' (Cairo)', '', 'Keep this email: it is the record of the code. Mark it used when someone books with it.'].join('\n');
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to, subject, text }),
    });
    if (!r.ok) { console.error('Resend refused reward', r.status); return res.status(502).json({ ok: false, error: 'Could not record the code' }); }
  } catch (e) {
    console.error('Resend unreachable', e && e.message);
    return res.status(502).json({ ok: false, error: 'Could not record the code' });
  }
  return res.status(200).json({ ok: true, code });
};
module.exports.codeFor = codeFor;
