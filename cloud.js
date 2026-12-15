const CLOUD = { url: 'https://csgwnhgszkltyinuecmw.supabase.co', key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNzZ3duaGdzemtsdHlpbnVlY213Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTczNTkyOTIsImV4cCI6MjExMjkzNTI5Mn0.kX0eoU2prVvHBZRBfHVDldKndcXtmjUdYw-3HKpxZZw', web: 'https://cnewt1.github.io/Legend-of-Clooby/' };
const Cloud = (() => {
  const AKEY = 'clooby.auth';
  const sandboxed = /claudeusercontent|claude\.ai/.test(location.hostname) || [...(location.ancestorOrigins || [])].some(o => /claude\.ai/.test(o));
  const ready = () => !!(CLOUD.url && CLOUD.key) && !sandboxed;
  let ses = null, refreshing = null;
  try { ses = JSON.parse(localStorage.getItem(AKEY) || 'null'); } catch (e) { }
  const keep = () => { try { if (ses) localStorage.setItem(AKEY, JSON.stringify(ses)); else localStorage.removeItem(AKEY); } catch (e) { } };

  async function call(path, opt = {}, tok) {
    const h = { apikey: CLOUD.key, 'Content-Type': 'application/json', Authorization: 'Bearer ' + (tok || CLOUD.key), ...(opt.headers || {}) };
    const r = await fetch(CLOUD.url.replace(/\/$/, '') + path, { ...opt, headers: h });
    if (!r.ok) {
      let m = 'Server said ' + r.status;
      try { const j = await r.json(); m = j.msg || j.message || j.error_description || j.error || m; } catch (e) { }
      const err = new Error(m); err.status = r.status; throw err;
    }
    return r;
  }
  async function token() {
    if (!ses) return null;
    if (ses.exp - 60 > Date.now() / 1000) return ses.at;
    if (!refreshing) refreshing = call('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: JSON.stringify({ refresh_token: ses.rt }) })
      .then(r => r.json()).then(take).catch(e => { if (e.status === 400 || e.status === 401) { ses = null; keep(); } throw e; })
      .finally(() => { refreshing = null; });
    await refreshing;
    return ses && ses.at;
  }
  function take(j) {
    ses = { at: j.access_token, rt: j.refresh_token, exp: j.expires_at || Math.floor(Date.now() / 1000) + (+j.expires_in || 3600), id: j.user ? j.user.id : ses && ses.id, email: j.user ? j.user.email : ses && ses.email };
    keep(); return ses;
  }
  async function fromLink() {
    const h = new URLSearchParams(location.hash.slice(1));
    if (!h.get('access_token') && !h.get('error_description')) return null;
    history.replaceState(null, '', location.pathname + location.search);
    if (h.get('error_description')) throw new Error(h.get('error_description'));
    take({ access_token: h.get('access_token'), refresh_token: h.get('refresh_token'), expires_in: h.get('expires_in'), expires_at: +h.get('expires_at') || 0 });
    const u = await (await call('/auth/v1/user', {}, ses.at)).json();
    ses.id = u.id; ses.email = u.email; keep();
    return ses;
  }
  const sendLink = email => call('/auth/v1/otp?redirect_to=' + encodeURIComponent(CLOUD.web), { method: 'POST', body: JSON.stringify({ email, create_user: true }) });
  const verify = async (email, code) => take(await (await call('/auth/v1/verify', { method: 'POST', body: JSON.stringify({ type: 'email', email, token: code }) })).json());
  async function signOut() { const t = ses && ses.at; ses = null; keep(); if (t) try { await call('/auth/v1/logout', { method: 'POST' }, t); } catch (e) { } }

  const authed = async (path, opt) => call(path, opt, await token());
  async function pull() {
    const rows = await (await authed(`/rest/v1/saves?select=data,updated_at&user_id=eq.${ses.id}`)).json();
    return rows[0] || null;
  }
  const upsert = (table, row, keepalive) => authed(`/rest/v1/${table}?on_conflict=user_id`, { method: 'POST', keepalive, headers: { Prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify({ user_id: ses.id, ...row, updated_at: new Date().toISOString() }) });
  const push = (data, keepalive) => upsert('saves', { data }, keepalive);
  const score = (row, keepalive) => upsert('scores', row, keepalive);
  async function myScore() {
    const rows = await (await authed(`/rest/v1/scores?select=name,stage,tower,cp&user_id=eq.${ses.id}`)).json();
    return rows[0] || null;
  }
  const board = async (col, n = 50, f = '') => (await call(`/rest/v1/scores?select=user_id,name,cls,stage,tower,cp${f ? ',' + col : ''}${f}&order=${col}.desc,updated_at.asc&limit=${n}`)).json();
  async function rank(col, v, f = '') {
    const r = await call(`/rest/v1/scores?select=user_id&${col}=gt.${v}${f.replace(`&${col}=gt.0`, '')}`, { headers: { Prefer: 'count=exact', Range: '0-0' } });
    const m = /\/(\d+)/.exec(r.headers.get('content-range') || '');
    return m ? +m[1] + 1 : null;
  }
  return { ready, sandboxed, get user() { return ses; }, fromLink, sendLink, verify, signOut, pull, push, score, myScore, board, rank };
})();
