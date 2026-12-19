'use strict';
// Sincronizzazione dei dati tra dispositivi tramite un repository GitHub PRIVATO.
// Il token resta solo nel browser di ogni dispositivo; il file dei dati è dietapp.json nel repository.
const SKEY = 'dietapp-sync';
const SFILE = '/contents/dietapp.json';
let sync = null, syncTimer = null, syncBusy = false;
try { sync = JSON.parse(localStorage.getItem(SKEY)); } catch (e) { }
const saveSync = () => { try { localStorage.setItem(SKEY, JSON.stringify(sync)); } catch (e) { } };
const b64e = s => btoa(unescape(encodeURIComponent(s)));
const b64d = s => decodeURIComponent(escape(atob(s.replace(/\s/g, ''))));
const gh = (path, opt = {}) => fetch(`https://api.github.com/repos/${sync.repo}${path}`, {
  cache: 'no-store', ...opt,
  headers: { Accept: 'application/vnd.github+json', Authorization: `Bearer ${sync.token}`, 'X-GitHub-Api-Version': '2022-11-28', ...(opt.headers || {}) }
});
const syncMsg = t => { const el = document.querySelector('#syncmsg'); if (el) el.textContent = t; };
const syncDone = m => { sync.last = Date.now(); saveSync(); syncMsg(m + ' · ' + new Date().toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })); };

function syncHtml() {
  if (sync) return `<div class="card"><p>Collegato a <b>${esc(sync.repo)}</b>.</p>
    <p id="syncmsg" class="muted small">${sync.last ? 'Ultima sincronizzazione: ' + new Date(sync.last).toLocaleString('it-IT') : ''}</p>
    <button data-act="syncnow">Sincronizza ora</button> <button class="ghost" data-act="unsync">Scollega</button>
    <p class="muted small">I dati si aggiornano da soli quando apri l'app e dopo ogni modifica.</p></div>`;
  return `<form id="syncform" class="card"><p class="muted">Per avere gli stessi dati su telefono e computer. Serve un repository GitHub <b>privato</b> e un token (vedi LEGGIMI).</p>
    <label>Repository (utente/nome)<input name="repo" placeholder="mario/dietapp-dati" autocapitalize="off" autocorrect="off" required></label>
    <label>Token di accesso<input name="token" type="password" autocomplete="off" required></label>
    <button class="primary">Collega</button> <span id="syncmsg" class="muted small"></span></form>`;
}

async function connectSync(d) {
  const repo = String(d.get('repo')).trim().replace(/^https?:\/\/github\.com\//, '').replace(/\.git$/, '').replace(/\/$/, ''), token = String(d.get('token')).trim();
  if (!/^[\w.-]+\/[\w.-]+$/.test(repo) || !token) return syncMsg('Inserisci il repository (utente/nome) e il token.');
  const prev = sync;
  sync = { repo, token };
  syncMsg('Controllo…');
  try {
    const r = await gh('');
    if (r.status === 404 || r.status === 401 || r.status === 403) throw new Error('repository non trovato o token senza accesso');
    if (!r.ok) throw new Error('errore GitHub ' + r.status);
    if (!(await r.json()).private) throw new Error('il repository è pubblico, i tuoi dati sarebbero visibili a tutti: rendilo privato e riprova');
    const f = await gh(SFILE);
    if (f.ok && (S.people.length || Object.keys(S.plans).length)) {
      S._ts = confirm('Su GitHub ci sono già dei dati.\n\nOK = scarica quelli e sostituisci i dati di questo dispositivo.\nAnnulla = tieni i dati di questo dispositivo e sovrascrivi GitHub.') ? 0 : Date.now();
    }
  } catch (e) { sync = prev; return syncMsg('Errore: ' + e.message); }
  saveSync(); render(); syncNow();
}

function schedulePush() {
  if (!sync) return;
  clearTimeout(syncTimer);
  syncMsg('Modifiche da inviare…');
  syncTimer = setTimeout(() => syncNow(), 2500);
}

async function syncNow() {
  if (!sync || syncBusy) return;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return syncMsg('Offline: sincronizzo appena torna la rete.');
  syncBusy = true; syncMsg('Sincronizzazione…');
  try {
    for (let i = 0; i < 3; i++) {
      const r = await gh(SFILE);
      let remote = null, sha = null;
      if (r.ok) {
        const j = await r.json();
        sha = j.sha;
        const text = j.content ? b64d(j.content) : await (await gh(SFILE, { headers: { Accept: 'application/vnd.github.raw+json' } })).text();
        remote = JSON.parse(text);
      } else if (r.status !== 404) throw new Error(r.status === 401 || r.status === 403 ? 'token scaduto o senza permessi' : 'errore GitHub ' + r.status);
      const rt = remote?._ts || 0, lt = S._ts || 0;
      if (remote && rt > lt) {
        S = { ...DEFAULTS(), ...remote, prefs: { ...DEFAULTS().prefs, ...remote.prefs } };
        save(true); reindex(); render();
        return syncDone('Dati aggiornati da GitHub');
      }
      if (remote && rt === lt) return syncDone('Già aggiornato');
      if (!S._ts) { S._ts = Date.now(); save(true); }
      const body = { message: 'Aggiornamento DietApp', content: b64e(JSON.stringify(S)) };
      if (sha) body.sha = sha;
      const p = await gh(SFILE, { method: 'PUT', body: JSON.stringify(body), headers: { 'Content-Type': 'application/json' } });
      if (p.ok) return syncDone('Salvato su GitHub');
      if (p.status === 409 || p.status === 422) continue; // un altro dispositivo ha scritto nel frattempo: riprovo
      throw new Error(p.status === 401 || p.status === 403 ? 'token scaduto o senza permessi di scrittura' : 'errore GitHub ' + p.status);
    }
    throw new Error('conflitto, riprova tra un attimo');
  } catch (e) { syncMsg('Errore: ' + e.message); }
  finally { syncBusy = false; }
}

if (typeof window !== 'undefined' && window.addEventListener) {
  window.addEventListener('load', () => syncNow());
  window.addEventListener('online', () => syncNow());
  document.addEventListener('visibilitychange', () => { if (!document.hidden) syncNow(); });
}
