/* Parent sign-in, a profile for each child, and the parents' progress view.
   The page works without any of this. Firebase is loaded only when a parent opens
   the parents' view, or when a parent is already signed in on this device.

   On the device:  localStorage 'hindi-kids-v1'
   In Firestore:   families/{parent uid}                 {pin}
                   families/{parent uid}/children/{c1-6} {name, named, made, last, l, i, seen, traced, stars, tricky} */
(() => {
'use strict';
const KEY = 'hindi-kids-v1', OWN = 'hindi-letters-v1', SDK = './sdk/13.5.1/', MAX = 6;
const PUSH_AFTER = 8000, LOCK_AFTER = 180000;
const blank = () => ({uid: null, active: null, pin: null, tries: 0, wait: 0, kids: {}, synced: {}});
const read = k => { try { return JSON.parse(localStorage.getItem(k)) } catch (e) { return null } };
let D = {...blank(), ...read(KEY)};
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(D)) } catch (e) {} };

/* ---------- a child's record ---------- */
const fresh = name => ({name, named: Date.now(), made: Date.now(), last: 0, l: 0, i: 0, seen: {}, traced: {}, stars: {}, tricky: {}});
/* the same fields in the same order, so two records can be compared as text */
const tidy = k => {
  const map = m => Object.entries(m || {}).sort((a, b) => a[0] < b[0] ? -1 : 1).reduce((o, [k, v]) => { o[k] = v; return o }, {});
  return {name: k.name, named: k.named || 0, made: k.made, last: k.last || 0, l: k.l || 0, i: k.i || 0,
    seen: map(k.seen), traced: map(k.traced), stars: map(k.stars), tricky: map(k.tricky)};
};
const same = (a, b) => JSON.stringify(tidy(a)) === JSON.stringify(tidy(b));
/* Progress only adds up, so two devices are joined, never overwritten. A larger `made`
   means the record was started again, and replaces the older one completely. */
function join(a, b) {
  if (a.made !== b.made) return tidy(a.made > b.made ? a : b);
  const late = a.last >= b.last ? a : b, called = a.named >= b.named ? a : b, tricky = {...a.tricky};
  for (const [c, t] of Object.entries(b.tricky || {}))
    if (Math.abs(t) > Math.abs(tricky[c] || 0)) tricky[c] = t;
  return tidy({...late, name: called.name, named: called.named, seen: {...a.seen, ...b.seen}, traced: {...a.traced, ...b.traced}, stars: {...a.stars, ...b.stars}, tricky});
}

/* ---------- used by the lesson page ---------- */
let touched = false, pushTimer = 0;
for (const t of ['pointerdown', 'touchstart', 'mousedown', 'keydown']) addEventListener(t, () => touched = true, true);
const lesson = k => ({l: k.l, i: k.i, seen: {...k.seen}, traced: {...k.traced}, stars: {...k.stars}, tricky: {...k.tricky}});
window.Progress = {
  /* what the page starts with: the active child's record, or null for this device's own */
  load: () => D.kids[D.active] ? lesson(D.kids[D.active]) : null,
  /* returns false when no child is active, and the page then saves for itself */
  save(S) {
    const k = D.kids[D.active]; if (!k) return false;
    if (touched) {
      D.kids[D.active] = tidy({...k, l: S.l, i: S.i, last: Date.now(), seen: S.seen, traced: S.traced, stars: S.stars, tricky: S.tricky});
      store(); clearTimeout(pushTimer); pushTimer = setTimeout(pushActive, PUSH_AFTER);
    }
    return true;
  }
};
const page = () => window.App;
function useChild(id) {
  if (D.active === id) return;
  pushActive(); D.active = id; store(); touched = false;
  page().set(D.kids[id] ? lesson(D.kids[id]) : {l: 0, i: 0, seen: {}, traced: {}, stars: {}, tricky: {}, ...read(OWN)});
  who();
}

/* ---------- Firebase ---------- */
let F = null, loading = null, user = null, authReady = null;
/* What the Firebase files expect and Safari before 14 lacks. They use BigInt only for a number type
   this site never stores, so a plain number is enough. */
function patchOldSafari() {
  const w = window;
  if (!w.globalThis) w.globalThis = w;
  if (!w.BigInt) { w.BigInt = x => Number(x); w.BigInt.asUintN = (bits, x) => x }
  if (!Promise.allSettled) Promise.allSettled = all => Promise.all([...all].map(p => Promise.resolve(p).then(
    value => ({status: 'fulfilled', value}), reason => ({status: 'rejected', reason}))));
  if (!Object.fromEntries) Object.fromEntries = all => [...all].reduce((o, [k, v]) => { o[k] = v; return o }, {});
}
function firebase() {
  if (loading) return loading;
  patchOldSafari();
  return loading = (async () => {
    const [app, auth, fs] = await Promise.all(['app', 'auth', 'firestore-lite'].map(n => import(`${SDK}firebase-${n}.js`)));
    const local = ['localhost', '127.0.0.1'].includes(location.hostname);
    const config = await fetch('/__/firebase/init.json').then(r => r.json()).catch(() => null);
    if (!config || !config.projectId) throw Object.assign(new Error('No Firebase web app'), {code: 'setup'});
    const a = app.initializeApp(config), au = auth.getAuth(a), db = fs.getFirestore(a);
    if (local) { // trying it on your own computer: use the emulators, never the real data
      auth.connectAuthEmulator(au, 'http://127.0.0.1:9099', {disableWarnings: true});
      fs.connectFirestoreEmulator(db, '127.0.0.1', 8080);
    }
    F = {auth, fs, au, db};
    authReady = new Promise(done => auth.onAuthStateChanged(au, u => { changed(u); done() }));
    await authReady;
  })().catch(e => { loading = null; throw e });
}
function changed(u) {
  user = u;
  if (!u && D.uid || u && D.uid && D.uid !== u.uid) forget();
  if (u && !D.uid) { D.uid = u.uid; store() }
  who();
}
/* take every trace of the family off this device */
function forget() {
  const had = D.kids[D.active];
  clearTimeout(pushTimer); D = blank();
  try { localStorage.removeItem(KEY) } catch (e) {}
  if (had) { touched = false; page().set({l: 0, i: 0, seen: {}, traced: {}, stars: {}, tricky: {}, ...read(OWN)}) }
  unlocked = false; who();
}
const famRef = () => F.fs.doc(F.db, 'families', user.uid);
const kidRef = id => F.fs.doc(F.db, 'families', user.uid, 'children', id);

/* put a joined record on this device; progress made while we were waiting is kept */
function keep(id, rec) {
  const now = D.kids[id], out = now ? join(now, rec) : tidy(rec);
  D.kids[id] = out; D.synced[id] = 1; store();
  if (id !== D.active || !now || same(now, out)) return;
  if (out.made !== now.made || !touched && (out.l !== now.l || out.i !== now.i)) { touched = false; page().set(lesson(out)) }
  else page().refresh(lesson(out));
}
function drop(id) {
  delete D.kids[id]; delete D.synced[id];
  if (D.active === id) { D.active = null; touched = false; page().set({l: 0, i: 0, seen: {}, traced: {}, stars: {}, tricky: {}, ...read(OWN)}) }
  store();
}
async function pushChild(id) {
  const uid = user.uid;
  const out = await F.fs.runTransaction(F.db, async t => {
    const s = await t.get(kidRef(id)), mine = D.kids[id];
    if (!mine) return null;
    if (!s.exists()) { if (D.synced[id]) return 'gone'; t.set(kidRef(id), tidy(mine)); return mine }
    const both = join(mine, s.data());
    if (!same(both, s.data())) t.set(kidRef(id), both);
    return both;
  });
  if (!user || user.uid !== uid || !out || !D.kids[id]) return;
  out === 'gone' ? drop(id) : keep(id, out);
}
/* one job at a time, so that two syncs on this device never cross */
let line = Promise.resolve();
const queue = job => { const p = line.then(job); line = p.catch(() => {}); return p };
function pushActive() {
  clearTimeout(pushTimer); pushTimer = 0;
  const id = D.active;
  if (id && user) queue(() => user && D.kids[id] && pushChild(id)).then(who, () => {});
}
function syncAll() {
  return queue(async () => {
    if (!user) return;
    const uid = user.uid;
    const [fam, kids] = await Promise.all([F.fs.getDoc(famRef()), F.fs.getDocs(F.fs.collection(famRef(), 'children'))]);
    if (!user || user.uid !== uid) return;
    D.pin = fam.exists() ? fam.data().pin : null;
    const there = new Map(kids.docs.map(d => [d.id, d.data()]));
    for (const id of Object.keys(D.kids)) if (!there.has(id) && D.synced[id]) drop(id);
    for (const [id, rec] of there) {
      keep(id, rec);
      if (!same(D.kids[id], rec)) await pushChild(id);
    }
    const ids = Object.keys(D.kids);
    if (!D.active && ids.length === 1) { D.active = ids[0]; touched = false; page().set(lesson(D.kids[ids[0]])) }
    store(); who();
  });
}
addEventListener('online', () => user && syncAll().catch(() => {}));
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { if (pushTimer) pushActive(); if (!busy) lock() }
  else if (user) syncAll().catch(() => {});
});

/* ---------- the PIN: keeps the view from a child on a signed-in device ---------- */
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
async function hashPin(pin, salt) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits({name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(salt), iterations: 200000}, k, 256));
}
async function savePin(pin) {
  const salt = hex(crypto.getRandomValues(new Uint8Array(16))), rec = {salt, hash: await hashPin(pin, salt)};
  await F.fs.setDoc(famRef(), {pin: rec});
  D.pin = rec; D.tries = 0; D.wait = 0; store();
}

/* ---------- the parents' window ---------- */
let unlocked = false, busy = false, view = '', tab = null, idle = 0;
const el = (tag, props, ...kids) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) k in n ? n[k] = v : n.setAttribute(k, v);
  n.append(...[].concat(...kids).filter(x => x != null && x !== false)); return n;
};
const fill = (n, ...kids) => { while (n.firstChild) n.removeChild(n.firstChild); n.append(...kids) };
const dlg = el('dialog', {id: 'pdlg', 'aria-labelledby': 'pttl'});
document.body.append(dlg);
if (!dlg.showModal) { // Safari before 15.4
  const shade = el('div', {id: 'pshade', hidden: true, onclick: () => dlg.close()});
  document.body.append(shade); dlg.className = 'old'; dlg.setAttribute('role', 'dialog'); dlg.setAttribute('aria-modal', 'true');
  Object.defineProperty(dlg, 'open', {get: () => dlg.hasAttribute('open')});
  dlg.showModal = () => { dlg.setAttribute('open', ''); shade.hidden = false };
  dlg.close = () => { if (!dlg.open) return; dlg.removeAttribute('open'); shade.hidden = true; dlg.dispatchEvent(new Event('close')) };
  addEventListener('keydown', e => { if (e.key === 'Escape') dlg.close() });
  addEventListener('focusin', e => { if (dlg.open && !dlg.contains(e.target)) dlg.querySelector('button').focus() });
}
dlg.addEventListener('close', () => { unlocked = false; view = ''; fill(dlg); who() });
for (const t of ['pointerdown', 'touchstart', 'mousedown', 'keydown']) dlg.addEventListener(t, stay);
function stay() { clearTimeout(idle); if (unlocked) idle = setTimeout(lock, LOCK_AFTER) }
function lock() { if (!unlocked) return; unlocked = false; if (dlg.open) route() }

const btn = (text, onclick, cls = 'btn') => el('button', {type: 'button', className: cls, onclick}, text);
let err;
function screen(name, title, ...body) {
  view = name; err = el('p', {className: 'err', role: 'alert'});
  fill(dlg, el('div', {className: 'top'}, el('h2', {id: 'pttl', tabIndex: -1}, title), btn('Close', () => dlg.close(), 'x')), ...[].concat(...body).filter(Boolean), err);
  dlg.scrollTop = 0; (dlg.querySelector('input:not([type=checkbox])') || dlg.querySelector('h2')).focus({preventScroll: true});
}
function why(e) { const text = {
  setup: 'This site has no Firebase web app yet. See the set-up steps in the README.',
  'auth/popup-blocked': 'Your browser blocked the sign-in window. Allow pop-ups for this site and try again.',
  'auth/popup-closed-by-user': 'The sign-in window was closed before it finished.',
  'auth/cancelled-popup-request': '', 'auth/user-mismatch': 'That is a different Google account. Choose the one this family uses.',
  'auth/operation-not-allowed': 'Google sign-in is not turned on for this site yet. See the set-up steps in the README.',
  'auth/configuration-not-found': 'Google sign-in is not turned on for this site yet. See the set-up steps in the README.',
  'auth/unauthorized-domain': 'This web address is not on the list of allowed sites in Firebase sign-in settings.',
  'permission-denied': 'The database refused this. Check that the rules were deployed (see the README).',
  full: `A family can have up to ${MAX} children.`
}[e.code]; if (text !== undefined) return text;
  return 'That did not work. Check the internet connection and try again.';
}
/* run a job with the buttons off, and show what went wrong if it fails */
async function doing(job) {
  if (busy) return; busy = true; err.textContent = '';
  const off = [...dlg.querySelectorAll('button:not(.x),input')].filter(b => !b.disabled); off.forEach(b => b.disabled = true);
  try { await job() } catch (e) { console.warn(e); err.textContent = why(e); if (/^auth\//.test(e.code)) signInHelp(e) }
  finally { busy = false; off.forEach(b => b.disabled = false) }
}
/* Some browsers, Safari above all, can block the sign-in window from talking to a web.app page.
   The same site at firebaseapp.com shares its address with the sign-in window, so it is not affected. */
function signInHelp(e) {
  const host = /^(.+)\.web\.app$/.exec(location.hostname);
  if (!host || e.code === 'auth/user-mismatch' || document.getElementById('other')) return;
  const name = host[1], url = `https://${name}.firebaseapp.com/`;
  err.after(el('p', {id: 'other'}, 'Still not working? Open this site at ', el('a', {href: url}, `${name}.firebaseapp.com`), ' and sign in there.'));
}
const google = () => { const p = new F.auth.GoogleAuthProvider(); p.setCustomParameters({prompt: 'select_account'}); return p };

async function open() {
  if (!dlg.open) dlg.showModal();
  if (F) return route();
  screen('wait', 'For parents', el('p', {}, 'One moment.'));
  try { await firebase() } catch (e) {
    console.warn(e); err.textContent = why(e);
    if (D.uid && D.pin && e.code !== 'setup') { err.textContent = ''; return dlg.open && route() } // no internet: show what is on this device
    dlg.append(btn('Try again', open)); return;
  }
  if (dlg.open) route();
}
/* decides which screen a parent should see now */
function route() {
  if (!D.uid) return signIn();
  if (!D.pin) return checkPin();
  if (!unlocked) return askPin();
  Object.keys(D.kids).length ? report() : addChild();
}
function signIn() {
  screen('signin', 'For parents',
    el('p', {}, 'Sign in to give each child their own progress. It follows them from phone to laptop, and only you can open the progress view.'),
    el('p', {}, 'Children don’t need an account, and the lessons work without signing in.'),
    el('div', {className: 'row'}, btn('Sign in with Google', () => doing(async () => {
      await F.auth.signInWithPopup(F.au, google()); await syncAll(); route();
    }), 'btn go')),
    el('p', {className: 'fine'}, el('a', {href: 'privacy.html'}, 'What is stored, and how to delete it')));
}
/* signed in but no PIN on this device: ask the database before offering to make one */
async function checkPin() {
  screen('wait', 'For parents', el('p', {}, 'One moment.'));
  try { if (!F) await firebase(); await syncAll() } catch (e) { console.warn(e); err.textContent = why(e); dlg.append(btn('Try again', route)); return }
  if (dlg.open) D.uid && !D.pin ? newPin() : route();
}
const pinBox = (label, id) => el('label', {}, label, el('input', {id, className: 'pin', type: 'password', inputMode: 'numeric', maxLength: 4, autocomplete: 'off', required: true}));
const form = (submit, ...kids) => el('form', {onsubmit: e => { e.preventDefault(); submit(e.target) }}, ...kids);
function newPin(back) {
  screen('newpin', back ? 'Change the PIN' : 'Choose a parent PIN',
    el('p', {}, 'Four numbers that your child doesn’t know. You will need it each time you open the progress view, on every device.'),
    form(f => doing(async () => {
      const [a, b] = [f.querySelector('#pin1').value, f.querySelector('#pin2').value];
      if (!/^\d{4}$/.test(a)) return void (err.textContent = 'Use four numbers.');
      if (a !== b) return void (err.textContent = 'The two PINs are not the same.');
      await savePin(a); unlocked = true; stay(); route();
    }), pinBox('New PIN', 'pin1'), pinBox('The same PIN again', 'pin2'),
    el('div', {className: 'row'}, el('button', {className: 'btn go'}, 'Save PIN'), back && btn('Cancel', route, 'btn soft'))));
}
function askPin() {
  const left = () => Math.ceil((D.wait - Date.now()) / 1000);
  screen('pin', 'For parents', form(f => doing(async () => {
    if (left() > 0) return void (err.textContent = `Too many tries. Wait ${left()} seconds.`);
    const box = f.querySelector('#pin');
    if (await hashPin(box.value, D.pin.salt) === D.pin.hash) {
      D.tries = 0; D.wait = 0; store(); unlocked = true; stay(); route();
      if (user) syncAll().then(() => { // show what arrived, without closing or moving what the parent is looking at
        if (view !== 'report' || busy) return;
        const more = dlg.querySelector('details').open, at = dlg.scrollTop;
        report(); dlg.querySelector('details').open = more; dlg.scrollTop = at;
      }, () => {});
      return;
    }
    box.value = ''; D.tries++;
    if (D.tries % 5 === 0) { D.wait = Date.now() + 60000 * D.tries / 5; err.textContent = `Too many tries. Wait ${left()} seconds.` }
    else err.textContent = 'That is not the PIN.';
    store();
  }), pinBox('Parent PIN', 'pin'), el('div', {className: 'row'}, el('button', {className: 'btn go'}, 'Open'),
    btn('Forgot the PIN', () => sure('Set a new PIN', 'Sign in with your Google account again to choose a new PIN.', 'Sign in with Google', async () => {
      if (!F) await firebase();
      await F.auth.reauthenticateWithPopup(user, google()); newPin();
    }, 'btn go'), 'btn soft'))));
}
function sure(title, text, yes, job, cls = 'btn go') {
  screen('sure', title, el('p', {}, text), el('div', {className: 'row'}, btn(yes, () => doing(job), cls), btn('Cancel', route, 'btn soft')));
}

/* the sign lesson joins signs to a letter, so it is left out of the letter counts */
const LETTERS = LESSONS.filter(l => !l.signs), total = LETTERS.reduce((n, l) => n + l.letters.length, 0);
function when(t) {
  if (!t) return 'Not yet';
  const day = d => new Date(d).setHours(0, 0, 0, 0), n = Math.round((day(Date.now()) - day(t)) / 864e5);
  return n <= 0 ? 'Today' : n === 1 ? 'Yesterday' : n < 7 ? `${n} days ago` : new Date(t).toLocaleDateString(undefined, {day: 'numeric', month: 'short', year: 'numeric'});
}
function report() {
  const ids = Object.keys(D.kids).sort();
  if (!D.kids[tab]) tab = D.kids[D.active] ? D.active : ids[0];
  const k = D.kids[tab], count = m => LETTERS.reduce((n, l) => n + l.letters.filter(r => m[r[0]]).length, 0);
  const again = [].concat(...LESSONS.map((l, a) => l.letters.map((r, b) => ({r, a, b})))).filter(x => k.tricky[x.r[0]] > 0).sort((x, y) => k.tricky[y.r[0]] - k.tricky[x.r[0]]);
  const sum = (t, v) => el('div', {}, el('dt', {}, t), el('dd', {}, v));
  screen('report', `${k.name}’s progress`,
    ids.length > 1 && el('div', {className: 'row tabs'}, ids.map(id => el('button', {type: 'button', 'aria-pressed': id === tab, onclick: () => { tab = id; report() }}, D.kids[id].name))),
    el('dl', {className: 'sums'}, sum('Letters opened', `${count(k.seen)} of ${total}`), sum('Letters traced', `${count(k.traced)} of ${total}`),
      sum('Vowel signs learned', `${SIGNS.filter(x => k.seen[x.s] || k.seen['क' + x.s]).length} of ${SIGNS.length}`), sum('Quiz stars', `${Object.keys(k.stars).length} of ${LESSONS.length}`), sum('Last practised', when(k.last))),
    el('h3', {}, 'Practise again'),
    again.length ? [el('p', {}, `Missed in a quiz and not yet right on the first try. Tap one to open it for ${k.name}.`),
      el('div', {className: 'row again'}, again.map(({r, a, b}) => el('button', {type: 'button', onclick: () => { useChild(tab); dlg.close(); page().go(a, b) }}, el('span', {lang: 'hi'}, r[0]), r[1])))]
      : el('p', {}, Object.keys(k.tricky).length ? 'Nothing to go over. Every quiz letter so far was right in the end.' : 'Letters missed in a quiz will show up here.'),
    el('h3', {}, 'Lesson by lesson'),
    el('div', {className: 'key'}, el('span', {}, el('i', {className: 'lt'}), 'Not opened'), el('span', {}, el('i', {className: 'lt o'}), 'Opened'), el('span', {}, el('i', {className: 'lt t'}, '✓'), 'Traced')),
    LESSONS.map((l, a) => el('div', {className: 'less'}, el('b', {}, `${a + 1}. ${l.name}`, el('small', {}, k.stars[a] ? '★ Star earned' : 'No star yet')),
      el('div', {className: 'ls'}, l.letters.map(r => {
        const s = k.traced[r[0]] ? ['t', 'traced'] : k.seen[r[0]] ? ['o', 'opened'] : ['', 'not opened'];
        return el('span', {className: 'lt ' + s[0], lang: 'hi', role: 'img', 'aria-label': `${r[0]}, ${s[1]}`}, r[0]);
      })))),
    el('details', {}, el('summary', {}, 'Children and account'),
      el('div', {className: 'row'},
        ids.length < MAX && btn('Add a child', addChild, 'btn soft'), btn(`Rename ${k.name}`, rename, 'btn soft'),
        btn(`Start ${k.name} again`, () => sure(`Start ${k.name} again?`, `This clears ${k.name}’s letters and stars on every device. It can’t be undone.`, 'Yes, clear it', async () => {
          const old = D.kids[tab]; keep(tab, {...fresh(old.name), made: Math.max(Date.now(), old.made + 1)}); await queue(() => pushChild(tab)); route();
        }), 'btn soft'),
        btn(`Remove ${k.name}`, () => sure(`Remove ${k.name}?`, `This deletes ${k.name}’s name and progress on every device. It can’t be undone.`, 'Yes, remove', async () => {
          const id = tab; await queue(async () => { await F.fs.deleteDoc(kidRef(id)); drop(id) }); who(); route();
        }), 'btn soft')),
      el('div', {className: 'row'}, btn('Change the PIN', () => newPin(true), 'btn soft'), btn('Sign out', signOut, 'btn soft'),
        btn('Delete everything', () => sure('Delete your account?', 'This deletes every child’s name and progress, the PIN and your sign-in on this site. It can’t be undone. Google will ask you to confirm the account first.', 'Yes, delete everything', wipe), 'btn soft')),
      el('p', {className: 'fine'}, user && user.email ? `Signed in as ${user.email}. ` : '', el('a', {href: 'privacy.html'}, 'What is stored'))));
}
const nameBox = v => el('label', {}, 'Name or nickname', el('input', {id: 'kname', maxLength: 20, value: v, required: true, autocomplete: 'off'}));
const nameOf = f => { const n = f.querySelector('#kname').value.trim(); if (!n) err.textContent = 'Type a name or nickname.'; return n };
function addChild() {
  const own = read(OWN), some = own && Object.keys(own.seen || {}).length > 0, first = !Object.keys(D.kids).length;
  screen('add', first ? 'Add your first child' : 'Add a child', el('p', {}, 'A nickname is enough. Only you will see it, and your child on the devices you sign in to.'),
    form(f => doing(async () => {
      const name = nameOf(f); if (!name) return;
      const rec = fresh(name);
      const carry = f.querySelector('#carry'), copy = carry && carry.checked;
      if (copy) for (const m of ['seen', 'traced', 'stars', 'tricky']) rec[m] = {...own[m]};
      if (copy) { rec.l = own.l; rec.i = own.i; rec.last = Date.now() }
      await syncAll();
      const id = await queue(() => F.fs.runTransaction(F.db, async t => {
        for (let n = 1; n <= MAX; n++) if (!(await t.get(kidRef('c' + n))).exists()) { t.set(kidRef('c' + n), tidy(rec)); return 'c' + n }
        throw Object.assign(new Error('full'), {code: 'full'});
      }));
      keep(id, rec); tab = id; useChild(id); who(); route();
    }), nameBox(''), some && el('label', {className: 'tick'}, el('input', {type: 'checkbox', id: 'carry', checked: first}), 'Start with the progress already on this device'),
    el('div', {className: 'row'}, el('button', {className: 'btn go'}, 'Add'), first ? btn('Sign out', signOut, 'btn soft') : btn('Cancel', route, 'btn soft'))));
}
function rename() {
  const id = tab;
  screen('rename', 'Change the name', form(f => doing(async () => {
    const name = nameOf(f); if (!name) return;
    await queue(async () => {
      const s = await F.fs.getDoc(kidRef(id));
      const next = tidy({...(s.exists() ? join(D.kids[id], s.data()) : D.kids[id]), name, named: Math.max(Date.now(), D.kids[id].named + 1)});
      await F.fs.setDoc(kidRef(id), next); D.kids[id] = next; store();
    });
    who(); route();
  }), nameBox(D.kids[id].name), el('div', {className: 'row'}, el('button', {className: 'btn go'}, 'Save'), btn('Cancel', route, 'btn soft'))));
}
function signOut() {
  const go = async () => { if (!F) await firebase(); await F.auth.signOut(F.au); forget(); signIn() };
  doing(async () => {
    try { await syncAll(); await go() } catch (e) {
      sure('Sign out anyway?', 'The newest progress on this device could not be saved to your account. Signing out now would lose it.', 'Sign out and lose it', go);
    }
  });
}
async function wipe() {
  if (!F) await firebase();
  await F.auth.reauthenticateWithPopup(user, google()); // first, so nothing is deleted if this fails
  await queue(async () => {
    const kids = await F.fs.getDocs(F.fs.collection(famRef(), 'children'));
    for (const d of kids.docs) await F.fs.deleteDoc(d.ref);
    await F.fs.deleteDoc(famRef()); await F.auth.deleteUser(user);
  });
  forget(); screen('done', 'Everything is deleted', el('p', {}, 'Your account and your children’s progress are gone from this site.'));
}

/* ---------- on the first screen, which child is learning; in the parents' area, the button to this view ---------- */
function who() {
  const box = document.getElementById('who'), ids = Object.keys(D.kids).sort();
  fill(box, ...(ids.length ? [el('b', {}, 'Who is learning?')].concat(ids.map(id => el('button', {type: 'button', className: 'kid', 'aria-pressed': id === D.active, onclick: () => useChild(id)}, D.kids[id].name))) : []));
  const b = document.getElementById('popen');
  b.hidden = false; b.onclick = open; b.textContent = D.uid ? 'See progress' : 'Sign in to keep progress';
}
who();
if (D.uid) addEventListener('load', () => firebase().then(syncAll).catch(e => console.warn(e)));
})();
