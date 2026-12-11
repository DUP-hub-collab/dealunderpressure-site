// Deal Score API — Cloudflare Worker (module syntax)
// Bindings: DB (D1 "dealscore")
// Secret: RESEND_KEY (set by the owner). Internal hashing pepper is generated once and kept in D1 (config table).
// Vars: ALLOWED_ORIGINS (comma list), MAIL_FROM,
//       GUMROAD_PRODUCT_10, GUMROAD_PRODUCT_30, GUMROAD_PRODUCT_LIFE (license product IDs)

const FREE_ANALYSES = 3;
const CODE_TTL = 10 * 60;          // seconds
const SESSION_TTL = 90 * 24 * 3600; // 90 days
const MAX_EDITS = 5;               // free re-runs of the same property
const EDIT_WINDOW = 7 * 24 * 3600;
const rerunsLeft = (d, t) => (d.created + EDIT_WINDOW > t ? Math.max(0, MAX_EDITS - d.edits) : 0);

const now = () => Math.floor(Date.now() / 1000);

async function sha(text) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join('');
}
function randHex(bytes) {
  const a = new Uint8Array(bytes); crypto.getRandomValues(a);
  return [...a].map(b => b.toString(16).padStart(2, '0')).join('');
}
function sixDigits() {
  const a = new Uint32Array(1); crypto.getRandomValues(a);
  return String(a[0] % 1000000).padStart(6, '0');
}
function cleanEmail(e) {
  e = String(e || '').trim().toLowerCase();
  return /^[^\s@]{1,64}@[^\s@]{1,190}\.[a-z]{2,}$/.test(e) ? e : null;
}

function cors(req, env) {
  const origin = req.headers.get('Origin') || '';
  const allowed = (env.ALLOWED_ORIGINS || 'https://dealunderpressure.com').split(',').map(s => s.trim());
  const ok = allowed.includes(origin);
  return {
    'Access-Control-Allow-Origin': ok ? origin : allowed[0],
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin',
  };
}
function json(req, env, body, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', ...cors(req, env) } });
}

async function limited(env, key, max, windowSec) {
  const t = now();
  const row = await env.DB.prepare('SELECT n, reset FROM rate WHERE k=?').bind(key).first();
  if (!row || row.reset < t) {
    await env.DB.prepare('INSERT OR REPLACE INTO rate (k, n, reset) VALUES (?, 1, ?)').bind(key, t + windowSec).run();
    return false;
  }
  if (row.n >= max) return true;
  await env.DB.prepare('UPDATE rate SET n = n + 1 WHERE k=?').bind(key).run();
  return false;
}

async function userFromAuth(req, env) {
  const h = req.headers.get('Authorization') || '';
  const tok = h.startsWith('Bearer ') ? h.slice(7).trim() : '';
  if (!/^[0-9a-f]{64}$/.test(tok)) return null;
  const th = await sha(env.PEPPER + ':s:' + tok);
  const s = await env.DB.prepare('SELECT user_id FROM sessions WHERE token_hash=? AND expires>?').bind(th, now()).first();
  if (!s) return null;
  return env.DB.prepare('SELECT * FROM users WHERE id=?').bind(s.user_id).first();
}

async function getOrCreateUser(env, email) {
  await env.DB.prepare('INSERT OR IGNORE INTO users (email, free_left, created) VALUES (?, ?, ?)').bind(email, FREE_ANALYSES, now()).run();
  return env.DB.prepare('SELECT * FROM users WHERE email=?').bind(email).first();
}

function account(u) {
  return { email: u.email, free_left: u.free_left, free_total: FREE_ANALYSES, credits: u.credits, lifetime: !!u.lifetime };
}

// ---------- scoring (same rules as the public calculator) ----------
function clamp(x) { return Math.max(0, Math.min(1, x)); }
function lin(x, good, bad) { return clamp((bad - x) / (bad - good)); }
function num(v) { if (v === null || v === undefined || v === '') return null; const n = Number(v); return Number.isFinite(n) ? n : NaN; }

function validate(i) {
  const f = {
    units: num(i.units), listed: num(i.listed), market: num(i.market), collected: num(i.collected),
    occ: num(i.occ), taxes: num(i.taxes), opex: num(i.opex), debt: num(i.debt), reserves: num(i.reserves),
    loan: String(i.loan || ''),
  };
  const errs = [];
  if (!(f.units >= 1 && f.units <= 10000 && Number.isInteger(f.units))) errs.push('units');
  if (!(f.listed > 0)) errs.push('listed');
  for (const k of ['market', 'taxes', 'opex', 'debt', 'reserves']) if (!(f[k] >= 0)) errs.push(k);
  if (f.collected !== null && !(f.collected >= 0)) errs.push('collected');
  if (!(f.occ >= 1 && f.occ <= 100)) errs.push('occ');
  if (!['fixed', 'arm', 'balloon', 'cash'].includes(f.loan)) errs.push('loan');
  if (f.loan === 'cash' && f.debt > 0) errs.push('debt');
  return { f, errs };
}

function score(f) {
  const units = f.units, listed = f.listed, market = f.market, col = f.collected, occ = f.occ / 100,
    tax = f.taxes / 12, opex = f.opex, debt = f.debt, loan = f.loan, res = f.reserves;
  const L = []; const SF = units === 1; const B = SF ? 'home' : 'building';
  const over = (listed - market) / Math.max(market, 1);
  L.push({ k: 'M', n: 'Market rent ceiling', s: lin(over, 0, 0.15), line: over > 0.005 ? ('Listing rent is ' + Math.round(over * 100) + '% above market rent.') : 'Listing rent is at or below market. Good.', ask: 'Can the rents on the listing actually be achieved here today?' });
  const noi2 = listed * occ - opex - tax * 2; const dscr2 = debt > 0 ? noi2 / debt : (noi2 > 0 ? 2 : 0);
  L.push({ k: 'A', n: 'Assessed taxes & insurance', s: lin(dscr2, 1.2, 0.9), line: 'If taxes and insurance double, the ' + B + ' covers its mortgage ' + (debt > 0 ? dscr2.toFixed(2) + ' times over.' : (noi2 > 0 ? 'with room to spare.' : "— it doesn't cover expenses.")), ask: 'What will the tax bill be after the sale is reassessed?' });
  let r, rl;
  if (col === null) { r = 0.25; rl = "You don't know real collections yet. That's the most common blind spot."; }
  else { const cr = col / listed; r = lin(cr, 0.97, 0.75); rl = 'Collected rent is ' + Math.round(cr * 100) + '% of listed rent.'; }
  L.push({ k: 'R', n: 'Real collections', s: r, line: rl, ask: 'What did this ' + B + ' actually deposit each month for the last 12 months?' });
  const be = (opex + tax + debt) / listed;
  L.push({ k: 'G', n: 'Gaps in occupancy', s: lin(be, 0.70, 0.95), line: SF ? ('The home has to be rented ' + Math.round(be * 100) + "% of the year just to break even. You're assuming " + Math.round(occ * 100) + '%.') : ('The building has to be ' + Math.round(be * 100) + "% full just to break even. You're assuming " + Math.round(occ * 100) + '%.'), ask: SF ? 'Could you carry it empty for 3 months?' : 'Does the deal survive half full for 6 months?' });
  const base = { fixed: 1, cash: 1, arm: 0.5, balloon: 0.25 }[loan];
  const noi = listed * occ - opex - tax; const dscr = debt > 0 ? noi / debt : 2;
  L.push({ k: 'I', n: 'Interest & financing', s: Math.min(base, lin(dscr, 1.3, 1.0) * 0.5 + base * 0.5), line: (loan === 'cash' ? 'No loan.' : 'Income covers the mortgage ' + dscr.toFixed(2) + ' times at your occupancy. ') + ({ fixed: 'Fixed rate.', arm: 'Adjustable rate can raise the payment.', balloon: 'A balloon or reset is coming.', cash: '' }[loan]), ask: 'What happens to the payment if the rate resets?' });
  const months = res / Math.max(opex + tax + debt, 1);
  L.push({ k: 'N', n: 'Necessary reserves', s: lin(months, 6, 0), line: 'Reserves cover about ' + months.toFixed(1) + ' months of all bills with no rent coming in.', ask: 'How many months could you carry this ' + B + ' empty?' });
  const total = Math.round(L.reduce((t, x) => t + x.s, 0) / 6 * 100);
  return { score: total, letters: L };
}

// ---------- email ----------
async function sendCode(env, email, code) {
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { 'Authorization': 'Bearer ' + env.RESEND_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.MAIL_FROM || 'Deal Under Pressure <codes@mail.dealunderpressure.com>',
      to: [email],
      subject: 'Your Deal Score login code: ' + code,
      text: 'Your Deal Under Pressure login code is ' + code + '.\n\nIt works for 10 minutes. If you didn\'t ask for it, you can ignore this email.\n\nDeal Under Pressure\nhttps://dealunderpressure.com/deal-score.html',
      html: '<p>Your Deal Under Pressure login code is</p><p style="font-size:28px;font-weight:700;letter-spacing:4px">' + code + '</p><p>It works for 10 minutes. If you didn\'t ask for it, you can ignore this email.</p><p>Deal Under Pressure<br><a href="https://dealunderpressure.com/deal-score.html">dealunderpressure.com/deal-score.html</a></p>',
    }),
  });
  return r.ok;
}

// ---------- Gumroad ----------
function products(env) {
  return [
    { id: env.GUMROAD_PRODUCT_10, name: 'deal-score-10', credits: 10, lifetime: 0 },
    { id: env.GUMROAD_PRODUCT_30, name: 'deal-score-30', credits: 30, lifetime: 0 },
    { id: env.GUMROAD_PRODUCT_LIFE, name: 'deal-score-lifetime', credits: 0, lifetime: 1 },
  ].filter(p => p.id);
}
async function verifyLicense(env, key, onlyProductId) {
  for (const p of products(env)) {
    if (onlyProductId && p.id !== onlyProductId) continue;
    const body = new URLSearchParams({ product_id: p.id, license_key: key, increment_uses_count: 'false' });
    const r = await fetch('https://api.gumroad.com/v2/licenses/verify', { method: 'POST', body });
    if (!r.ok) continue;
    const j = await r.json().catch(() => null);
    if (j && j.success && j.purchase) return { product: p, purchase: j.purchase, key };
  }
  return null;
}
async function grantSale(env, user, v) {
  const pu = v.purchase;
  if (pu.refunded || pu.disputed || pu.chargebacked) return { ok: false, error: 'This purchase was refunded or disputed.' };
  const saleId = String(pu.sale_id || pu.id || '');
  if (!saleId) return { ok: false, error: 'Purchase not found.' };
  const ins = await env.DB.prepare('INSERT OR IGNORE INTO sales (sale_id, user_id, product, credits, created) VALUES (?, ?, ?, ?, ?)')
    .bind(saleId, user.id, v.product.name, v.product.lifetime ? -1 : v.product.credits, now()).run();
  if (!ins.meta.changes) {
    if (v.key) await env.DB.prepare('UPDATE sales SET license_key=? WHERE sale_id=? AND license_key IS NULL').bind(v.key, saleId).run();
    return { ok: false, already: true, error: 'This purchase has already been added to an account.' };
  }
  if (v.key) await env.DB.prepare('UPDATE sales SET license_key=?, checked=? WHERE sale_id=?').bind(v.key, now(), saleId).run();
  if (v.product.lifetime) {
    await env.DB.batch([
      env.DB.prepare('UPDATE users SET lifetime=1 WHERE id=?').bind(user.id),
      env.DB.prepare('INSERT INTO ledger (user_id, reason, ref, created) VALUES (?, ?, ?, ?)').bind(user.id, 'lifetime', saleId, now()),
    ]);
  } else {
    await env.DB.batch([
      env.DB.prepare('UPDATE users SET credits=credits+? WHERE id=?').bind(v.product.credits, user.id),
      env.DB.prepare('INSERT INTO ledger (user_id, delta_credits, reason, ref, created) VALUES (?, ?, ?, ?, ?)').bind(user.id, v.product.credits, 'purchase', saleId, now()),
    ]);
  }
  return { ok: true, product: v.product.name };
}

// Refund/chargeback check: re-verify recent sales with Gumroad (at most hourly per sale, for 120 days)
const RECHECK_EVERY = 3600, RECHECK_FOR = 120 * 24 * 3600;
async function recheckRefunds(env, user) {
  const t = now();
  const rows = await env.DB.prepare('SELECT sale_id, product, credits, license_key FROM sales WHERE user_id=? AND refunded=0 AND license_key IS NOT NULL AND created>? AND (checked IS NULL OR checked<?) LIMIT 5')
    .bind(user.id, t - RECHECK_FOR, t - RECHECK_EVERY).all();
  let changed = false;
  for (const s of rows.results || []) {
    const prod = products(env).find(p => p.name === s.product);
    if (!prod) continue;
    let v = null;
    try { v = await verifyLicense(env, s.license_key, prod.id); } catch (e) { continue; }
    if (!v) continue; // Gumroad unreachable or key not found: try again later
    const pu = v.purchase;
    if (pu.refunded || pu.chargebacked || pu.disputed) {
      const stmts = [env.DB.prepare('UPDATE sales SET refunded=1, checked=? WHERE sale_id=?').bind(t, s.sale_id)];
      if (prod.lifetime) {
        stmts.push(env.DB.prepare("UPDATE users SET lifetime=CASE WHEN EXISTS (SELECT 1 FROM sales WHERE user_id=? AND product='deal-score-lifetime' AND refunded=0 AND sale_id<>?) THEN 1 ELSE 0 END WHERE id=?").bind(user.id, s.sale_id, user.id));
        stmts.push(env.DB.prepare('INSERT INTO ledger (user_id, reason, ref, created) VALUES (?, ?, ?, ?)').bind(user.id, 'refund-lifetime', s.sale_id, t));
      } else {
        stmts.push(env.DB.prepare('UPDATE users SET credits=MAX(0, credits-?) WHERE id=?').bind(s.credits, user.id));
        stmts.push(env.DB.prepare('INSERT INTO ledger (user_id, delta_credits, reason, ref, created) VALUES (?, ?, ?, ?, ?)').bind(user.id, -s.credits, 'refund', s.sale_id, t));
      }
      await env.DB.batch(stmts);
      changed = true;
    } else {
      await env.DB.prepare('UPDATE sales SET checked=? WHERE sale_id=?').bind(t, s.sale_id).run();
    }
  }
  return changed ? await env.DB.prepare('SELECT * FROM users WHERE id=?').bind(user.id).first() : user;
}

// ---------- routes ----------
let PEPPER_CACHE = null;
async function pepper(env) {
  if (PEPPER_CACHE) return PEPPER_CACHE;
  await env.DB.prepare('CREATE TABLE IF NOT EXISTS config (k TEXT PRIMARY KEY, v TEXT NOT NULL)').run();
  await env.DB.prepare('INSERT OR IGNORE INTO config (k, v) VALUES (?, ?)').bind('pepper', randHex(32)).run();
  for (const sql of ['ALTER TABLE sales ADD COLUMN license_key TEXT', 'ALTER TABLE sales ADD COLUMN checked INTEGER']) {
    try { await env.DB.prepare(sql).run(); } catch (e) { /* column already exists */ }
  }
  const r = await env.DB.prepare('SELECT v FROM config WHERE k=?').bind('pepper').first();
  PEPPER_CACHE = r.v; return PEPPER_CACHE;
}

async function route(req, env) {
  env = { ...env, PEPPER: await pepper(env) };
  const url = new URL(req.url);
  const p = url.pathname;
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(req, env) });
  const ip = req.headers.get('CF-Connecting-IP') || 'x';

  if (p === '/api/health') return json(req, env, { ok: true });

  if (p === '/api/auth/start' && req.method === 'POST') {
    const b = await req.json().catch(() => ({}));
    const email = cleanEmail(b.email);
    if (!email) return json(req, env, { error: 'Enter a valid email address.' }, 400);
    if (await limited(env, 'ip:' + ip, 20, 3600) || await limited(env, 'em:' + email, 5, 3600))
      return json(req, env, { error: 'Too many codes requested. Try again in an hour.' }, 429);
    const code = sixDigits();
    await env.DB.prepare('INSERT OR REPLACE INTO codes (email, code_hash, expires, tries, sent) VALUES (?, ?, ?, 0, ?)')
      .bind(email, await sha(env.PEPPER + ':c:' + email + ':' + code), now() + CODE_TTL, now()).run();
    const sent = await sendCode(env, email, code);
    if (!sent) return json(req, env, { error: "We couldn't send the email. Try again in a minute." }, 502);
    return json(req, env, { ok: true });
  }

  if (p === '/api/auth/verify' && req.method === 'POST') {
    const b = await req.json().catch(() => ({}));
    const email = cleanEmail(b.email); const code = String(b.code || '').replace(/\D/g, '');
    if (!email || code.length !== 6) return json(req, env, { error: 'Enter the 6-digit code from the email.' }, 400);
    const row = await env.DB.prepare('SELECT * FROM codes WHERE email=?').bind(email).first();
    if (!row || row.expires < now()) return json(req, env, { error: 'That code has expired. Send a new one.' }, 400);
    if (row.tries >= 5) return json(req, env, { error: 'Too many tries. Send a new code.' }, 429);
    if (row.code_hash !== await sha(env.PEPPER + ':c:' + email + ':' + code)) {
      await env.DB.prepare('UPDATE codes SET tries=tries+1 WHERE email=?').bind(email).run();
      return json(req, env, { error: "That code doesn't match. Check the email and try again." }, 400);
    }
    await env.DB.prepare('DELETE FROM codes WHERE email=?').bind(email).run();
    const user = await getOrCreateUser(env, email);
    const tok = randHex(32);
    await env.DB.prepare('INSERT INTO sessions (token_hash, user_id, expires) VALUES (?, ?, ?)').bind(await sha(env.PEPPER + ':s:' + tok), user.id, now() + SESSION_TTL).run();
    return json(req, env, { token: tok, account: account(user) });
  }

  // Gumroad Ping (Settings > Advanced > Ping endpoint). Not trusted on its own:
  // every ping is re-verified against Gumroad's license API before anything is granted.
  if (p === '/api/gumroad-ping' && req.method === 'POST') {
    const form = await req.formData().catch(() => null);
    if (!form) return new Response('ok');
    const key = form.get('license_key'); const email = cleanEmail(form.get('email')); const pid = form.get('product_id');
    if (!key || !email) return new Response('ok');
    const v = await verifyLicense(env, String(key), pid ? String(pid) : null);
    if (!v) return new Response('ok');
    const buyer = cleanEmail(v.purchase.email) || email;
    const user = await getOrCreateUser(env, buyer);
    await grantSale(env, user, v);
    return new Response('ok');
  }

  // everything below needs a login
  let user = await userFromAuth(req, env);
  if (!user) return json(req, env, { error: 'Please log in again.', login: true }, 401);
  if (p === '/api/me' || p === '/api/score') user = await recheckRefunds(env, user);

  if (p === '/api/me') {
    const deals = await env.DB.prepare('SELECT id, label, units, score, edits, created, updated FROM deals WHERE user_id=? ORDER BY updated DESC LIMIT 50').bind(user.id).all();
    const t = now();
    return json(req, env, { account: account(user), deals: deals.results.map(d => ({ ...d, reruns_left: rerunsLeft(d, t) })) });
  }

  if (p === '/api/logout' && req.method === 'POST') {
    const tok = (req.headers.get('Authorization') || '').slice(7).trim();
    await env.DB.prepare('DELETE FROM sessions WHERE token_hash=?').bind(await sha(env.PEPPER + ':s:' + tok)).run();
    return json(req, env, { ok: true });
  }

  if (p === '/api/redeem' && req.method === 'POST') {
    const b = await req.json().catch(() => ({}));
    const key = String(b.license_key || '').trim();
    if (!/^[A-Za-z0-9-]{8,64}$/.test(key)) return json(req, env, { error: 'Enter the license key from your Gumroad receipt.' }, 400);
    if (await limited(env, 'rd:' + user.id, 10, 3600)) return json(req, env, { error: 'Too many tries. Try again in an hour.' }, 429);
    const v = await verifyLicense(env, key, null);
    if (!v) return json(req, env, { error: "That license key wasn't found. Copy it from your Gumroad receipt." }, 400);
    const g = await grantSale(env, user, v);
    const fresh = await env.DB.prepare('SELECT * FROM users WHERE id=?').bind(user.id).first();
    return json(req, env, { ...g, account: account(fresh) }, g.ok || g.already ? 200 : 400);
  }

  if (p === '/api/score' && req.method === 'POST') {
    const b = await req.json().catch(() => ({}));
    const label = String(b.label || '').trim().slice(0, 120);
    if (label.length < 3) return json(req, env, { error: 'Give the property a name or address so you can come back to it.' }, 400);
    const { f, errs } = validate(b.inputs || {});
    if (errs.length) return json(req, env, { error: 'Check these numbers: ' + errs.join(', '), fields: errs }, 400);
    const res = score(f); const t = now();
    // Re-run of a saved property: free while label and units stay the same
    if (b.deal_id) {
      const d = await env.DB.prepare('SELECT * FROM deals WHERE id=? AND user_id=?').bind(String(b.deal_id), user.id).first();
      if (d && d.label.toLowerCase() === label.toLowerCase() && d.units === f.units && d.edits < MAX_EDITS && d.created + EDIT_WINDOW > t) {
        await env.DB.prepare('UPDATE deals SET inputs=?, score=?, edits=edits+1, updated=? WHERE id=?').bind(JSON.stringify(f), res.score, t, d.id).run();
        return json(req, env, { deal_id: d.id, charged: 'none', edit: true, reruns_left: rerunsLeft({ created: d.created, edits: d.edits + 1 }, t), ...res, account: account(user) });
      }
    }
    // New analysis: lifetime, then free, then paid credits
    let paid = null;
    if (user.lifetime) paid = 'lifetime';
    else {
      const a = await env.DB.prepare('UPDATE users SET free_left=free_left-1 WHERE id=? AND free_left>0').bind(user.id).run();
      if (a.meta.changes) paid = 'free';
      else {
        const c = await env.DB.prepare('UPDATE users SET credits=credits-1 WHERE id=? AND credits>0').bind(user.id).run();
        if (c.meta.changes) paid = 'credit';
      }
    }
    if (!paid) return json(req, env, { error: 'No analyses left.', out: true, account: account(user) }, 402);
    const id = randHex(12);
    await env.DB.batch([
      env.DB.prepare('INSERT INTO deals (id, user_id, label, units, inputs, score, paid_with, created, updated) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)').bind(id, user.id, label, f.units, JSON.stringify(f), res.score, paid, t, t),
      env.DB.prepare('INSERT INTO ledger (user_id, delta_free, delta_credits, reason, ref, created) VALUES (?, ?, ?, ?, ?, ?)').bind(user.id, paid === 'free' ? -1 : 0, paid === 'credit' ? -1 : 0, 'analysis', id, t),
    ]);
    const fresh = await env.DB.prepare('SELECT * FROM users WHERE id=?').bind(user.id).first();
    return json(req, env, { deal_id: id, charged: paid, edit: false, reruns_left: MAX_EDITS, ...res, account: account(fresh) });
  }

  if (p === '/api/deal' && req.method === 'GET') {
    const d = await env.DB.prepare('SELECT id, label, units, inputs, score, edits, created FROM deals WHERE id=? AND user_id=?').bind(url.searchParams.get('id') || '', user.id).first();
    if (!d) return json(req, env, { error: 'Not found.' }, 404);
    return json(req, env, { ...d, reruns_left: rerunsLeft(d, now()), inputs: JSON.parse(d.inputs) });
  }

  return json(req, env, { error: 'Not found.' }, 404);
}

export default {
  async fetch(req, env) {
    try { return await route(req, env); }
    catch (e) { return json(req, env, { error: 'Something went wrong. Try again.' }, 500); }
  },
};
