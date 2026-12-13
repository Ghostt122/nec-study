'use strict';
/* NEC Study — offline study app. Content lives in content/*.js (window.MODULES). */
const $ = (s, el = document) => el.querySelector(s);
const app = $('#app');
const MODULES = window.MODULES || [];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const hash = s => { let h = 5381; for (const ch of s) h = (h * 33 ^ ch.charCodeAt(0)) >>> 0; return h.toString(36); };

/* ---------- content index ---------- */
const QUESTIONS = [];
const indexModule = m => { for (const q of m.questions || []) { q.m = m.id; q.id = m.id + '.' + hash(q.q); QUESTIONS.push(q); } };
MODULES.forEach(indexModule);
const modById = id => MODULES.find(m => m.id === id);
const lessonQs = (mid, lid) => QUESTIONS.filter(q => q.m === mid && q.l === lid);

/* ---------- progress (localStorage, small) ---------- */
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('nec.' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('nec.' + k, JSON.stringify(v)); } catch { /* private mode: progress just won't stick */ } }
};
const prog = Object.assign({ done: {}, q: {}, days: {}, known: {} }, store.get('prog', {}));
const save = () => store.set('prog', prog);
const today = () => new Date().toLocaleDateString('en-CA');
const DAY = 864e5, GAPS = [0, 1, 3, 7, 16, 35, 90]; // spaced repetition: days until next review per box

function grade(q, ok) {
  const s = prog.q[q.id] ||= { b: 0, due: 0, n: 0, r: 0 };
  s.n++; if (ok) s.r++;
  s.b = ok ? Math.min(s.b + 1, GAPS.length - 1) : 0;
  s.due = Date.now() + GAPS[s.b] * DAY;
  prog.days[today()] = (prog.days[today()] || 0) + 1;
  save();
}
const dueQs = () => QUESTIONS.filter(q => prog.q[q.id] && prog.q[q.id].due <= Date.now());
const newQs = () => QUESTIONS.filter(q => !prog.q[q.id] && prog.done[q.m + '/' + q.l]);
function streak() {
  let n = 0; const d = new Date();
  if (!prog.days[today()]) d.setDate(d.getDate() - 1);
  while (prog.days[d.toLocaleDateString('en-CA')]) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

/* ---------- the private book (IndexedDB, lives only on this device) ---------- */
const DB = {
  p: null,
  open() {
    return this.p ||= new Promise((res, rej) => {
      const r = indexedDB.open('necbook', 1);
      r.onupgradeneeded = () => { r.result.createObjectStore('meta'); r.result.createObjectStore('pages'); };
      r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
    });
  },
  async get(st, k) {
    const db = await this.open();
    return new Promise((res, rej) => { const q = db.transaction(st).objectStore(st).get(k); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); });
  },
  async put(st, entries) {
    const db = await this.open();
    return new Promise((res, rej) => {
      const tx = db.transaction(st, 'readwrite'), os = tx.objectStore(st);
      for (const [k, v] of entries) os.put(v, k);
      tx.oncomplete = res; tx.onerror = () => rej(tx.error); tx.onabort = () => rej(tx.error || Error('Storage full?'));
    });
  }
};
let book = null;
async function loadBook() { if (!book) { try { book = await DB.get('meta', 'book') || null; } catch { book = null; } } return book; }

async function importBook(file, onProgress) {
  const magic = new TextDecoder().decode(await file.slice(0, 8).arrayBuffer());
  if (magic !== 'NECBOOK1') throw Error('That file is not a .necbook book file.');
  const n = new DataView(await file.slice(8, 12).arrayBuffer()).getUint32(0, true);
  const h = JSON.parse(await file.slice(12, 12 + n).text());
  const base = 12 + n, N = h.pages.length;
  for (let i = 0; i < N; i += 20) {
    const chunk = [];
    for (let j = i; j < Math.min(i + 20, N); j++) {
      const [off, len] = h.pages[j];
      chunk.push([j, new Blob([await file.slice(base + off, base + off + len).arrayBuffer()], { type: 'image/webp' })]);
    }
    await DB.put('pages', chunk);
    onProgress(Math.min(i + 20, N) / N);
  }
  book = { title: h.title, n: N, text: h.text, idx: h.idx };
  await DB.put('meta', [['book', book]]);
  try { await navigator.storage?.persist?.(); } catch { /* best effort */ }
}

/* ---------- private company pack (.necpack): lessons + full policy text, stored only on this device ---------- */
let pack = null;
async function loadPack() {
  try { pack = await DB.get('meta', 'pack') || null; } catch { pack = null; }
  if (pack) for (const m of pack.modules) { m.pack = true; MODULES.push(m); indexModule(m); }
}
async function importFile(file, onProgress) {
  const magic = new TextDecoder().decode(await file.slice(0, 8).arrayBuffer());
  if (magic === 'NECBOOK1') return importBook(file, onProgress);
  if (magic !== 'NECPACK1') throw Error("That file isn't a .necbook or .necpack file.");
  const p = JSON.parse(await file.slice(8).text());
  if (!Array.isArray(p.modules) || !p.docs) throw Error('That pack file is damaged.');
  await DB.put('meta', [['pack', p]]);
  onProgress(1);
  location.reload(); // re-index lessons and questions with the pack included
}
const refLabel = r => r.startsWith('doc:') ? '📄 ' + (pack?.docs?.[r.slice(4)]?.title || 'Company policy') : r;

function normRef(r) {
  r = r.trim().replace(/\s+/g, ' ');
  let m;
  if ((m = r.match(/^(?:ch(?:apter)?\.?\s*9,?\s*)?table\s*(\d{1,2}[a-z]?)$/i))) return 'Ch9 Table ' + m[1].toUpperCase();
  if ((m = r.match(/^art(?:icle)?\.?\s*(\d{2,3})$/i)) || (m = r.match(/^(\d{2,3})$/))) return 'Art ' + m[1];
  if ((m = r.match(/^table\s*(.+)$/i))) return 'Table ' + m[1].replace(/\s/g, '').toUpperCase();
  return r.replace(/\s/g, '').toUpperCase();
}
function findKey(r) {
  if (!book) return null;
  let k = normRef(r);
  if (!book.idx[k] && /^Table \d/.test(k)) k = k.slice(6); // table title not indexed -> its section
  for (;;) {
    if (book.idx[k]) return k;
    const s = k.replace(/\([^()]*\)$/, '');
    if (s === k) return null;
    k = s; // 358.30(A)(2) -> 358.30(A) -> 358.30
  }
}

/* refs in lesson text: [[358.30(A)]] */
const refs = html => html.replace(/\[\[([^\]]+)\]\]/g, (_, r) => {
  if (r.startsWith('photo:')) {
    const p = window.PHOTOS?.[r.slice(6)];
    return p ? `<figure class="photo"><img src="img/${r.slice(6)}.webp" alt="${esc(p.cap.replace(/\[\[[^\]]+\]\]/g, ''))}" loading="lazy"><figcaption>${refs(esc(p.cap))}<small>Photo: <a href="${p.page}" target="_blank" rel="noopener">${esc(p.by)}, ${esc(p.lic)}</a>, resized</small></figcaption></figure>` : '';
  }
  if (r.startsWith('page2026:')) {
    const k = r.slice(9), p = window.HOLT2026?.[k];
    if (!p) return '';
    const secBtn = p.sec ? ` · <button class="ref" data-ref="${esc(p.sec)}">${esc(p.sec)}</button>` : '';
    return `<figure class="holt holt2026"><img src="img/holt2026/${esc(k)}.webp" alt="${esc(p.caption)}" loading="lazy"><figcaption><small><b>2026 edition page ${p.page}</b>${secBtn}</small><div class="holt-note ok2026">${esc(p.caption)}</div></figcaption></figure>`;
  }
  if (r.startsWith('fig:')) {
    const k = r.slice(4), h = window.HOLT?.[k];
    if (!h) return '';
    const sec = h.sec_2026 || h.sec_2020;
    const badge = h.status === 'moved'
      ? `<div class="holt-note moved"><b>2026 update:</b> ${esc(h.note)}. Illustration shows the 2020 numbering — use <button class="ref" data-ref="${esc(h.sec_2026)}">${esc(h.sec_2026)}</button> in the 2026 Code.</div>`
      : h.note
        ? `<div class="holt-note"><b>2026 note:</b> ${esc(h.note)}</div>`
        : '';
    const secBtn = sec ? ` · <button class="ref" data-ref="${esc(sec)}">${esc(sec)}</button>` : '';
    return `<figure class="holt"><img src="img/holt/${esc(k)}.webp" alt="Mike Holt Figure ${esc(k)}" loading="lazy"><figcaption><small>Mike Holt Figure ${esc(k)}${secBtn} · © Mike Holt Enterprises, 2020</small>${badge}</figcaption></figure>`;
  }
  if (r.startsWith('img:')) { const src = pack?.images?.[r.slice(4)]; return src ? `<img class="packimg" src="${src}" alt="">` : ''; }
  return `<button class="ref${r.startsWith('doc:') ? ' docref' : ''}" data-ref="${esc(r)}">${esc(refLabel(r))}</button>`;
});
document.addEventListener('click', e => {
  const b = e.target.closest('button.ref');
  if (b) { e.preventDefault(); openRef(b.dataset.ref); }
});
async function openRef(r) {
  if (r.startsWith('doc:')) { location.hash = '#/doc/' + encodeURIComponent(r.slice(4)); return; }
  await loadBook();
  const k = findKey(r);
  if (k) { const [p, y, c = 0] = book.idx[k]; location.hash = `#/page/${p}/${y}/${c}/${encodeURIComponent(r)}`; return; }
  sheet(book
    ? `<h3>${esc(r)}</h3><p>Couldn't auto-find that spot (the scan's text isn't perfect). Try search in the Code Book tab.</p>
       <a class="btn" href="#/book?q=${encodeURIComponent(r)}">Search for ${esc(r)}</a>`
    : `<h3>${esc(r)}</h3><p>Look this up in your printed book — that's the open-book skill the exam tests.</p>
       <p class="dim small">Or import your private book file once, and every section number becomes tappable with the exact NEC text.</p>
       <a class="btn" href="#/book">How to import my book</a>`);
}
function sheet(html) {
  $('.sheet')?.remove();
  const d = document.createElement('div'); d.className = 'sheet';
  d.innerHTML = html + '<button class="btn" data-close>Close</button>';
  d.addEventListener('click', e => { if (e.target.matches('[data-close], a')) d.remove(); });
  document.body.append(d);
}

/* ---------- views ---------- */
const views = {};
function route() {
  $('.sheet')?.remove();
  const [path, query] = location.hash.slice(1).split('?');
  const parts = (path || '/').split('/').filter(Boolean);
  const name = parts[0] || 'home';
  document.querySelectorAll('nav.tabs a').forEach(a => a.classList.toggle('on', a.dataset.tab === (TAB_OF[name] || name)));
  (views[name] || views.home)(parts.slice(1).map(decodeURIComponent), new URLSearchParams(query));
  if (name !== 'page') window.scrollTo(0, 0);
}
const TAB_OF = { m: 'learn', l: 'learn', doc: 'learn', study: 'learn', flash: 'learn', quiz: 'practice', cards: 'practice', calc: 'practice', race: 'practice', page: 'book' };
addEventListener('hashchange', route);

function moduleStats(m) {
  const total = m.lessons.length, done = m.lessons.filter(l => prog.done[m.id + '/' + l.id]).length;
  return { total, done, pct: total ? Math.round(done / total * 100) : 0 };
}
function nextLesson() {
  for (const m of MODULES) for (const l of m.lessons) if (!prog.done[m.id + '/' + l.id]) return { m, l };
  return null;
}

// A compact module tile used by Home and Learn. ONE place, no duplication.
const moduleItem = m => {
  const s = moduleStats(m);
  return `<a class="item" href="#/m/${m.id}"><div class="ico">${m.icon}</div><div class="grow">
    <div class="t">${esc(m.title)}</div><div class="s">${s.done}/${s.total} lessons · ${esc(m.blurb)}</div>
    <div class="bar"><i style="width:${s.pct}%"></i></div></div></a>`;
};

views.home = () => {
  const due = dueQs().length, nw = newQs().length, nx = nextLesson(), st = streak();
  const ns = nextStudy();
  // One home card: streak + ONE "what should I do now?" action. No full module list here
  // (the Learn tab is the module list — keep them separate).
  const todayAction = due + nw
    ? `<a class="btn primary" href="#/cards/review">Review (${due + nw}) — 5 min</a>`
    : nx
      ? `<a class="btn primary" href="#/l/${nx.m.id}/${nx.l.id}">Next lesson: ${esc(nx.l.title)} →</a>`
      : `<a class="btn primary" href="#/practice">Pick a drill</a>`;
  app.innerHTML = `
    <h1>NEC Study</h1>
    <p class="dim small">2026 NEC · Texas journeyman</p>
    <div class="card">
      <div class="row">
        <div class="grow"><b>Today</b><div class="dim small">${due} due · ${nw} new${nx ? ` · up next: ${esc(nx.m.title)}` : ''}</div></div>
        <div style="text-align:center"><div style="font-size:26px">🔥 ${st}</div><div class="dim small">streak</div></div>
      </div>
      ${todayAction}
    </div>
    ${ns ? `<a class="btn" href="#/study/${ns.id}">Keep working on: ${esc(ns.title)}</a>` : ''}
    <a class="btn" href="#/learn">All sections</a>
    <a class="btn" href="#/practice">Practice & mock exam</a>`;
};

views.learn = () => {
  app.innerHTML = `<h1>Learn</h1>
    <p class="dim small">Tap a section to see its lessons.</p>
    <div class="list">${MODULES.map(moduleItem).join('')}</div>`;
};

views.m = ([mid]) => {
  const m = modById(mid); if (!m) return views.learn();
  const s = moduleStats(m);
  // One section page. Lessons listed. Study, then section flashcards + re-study, then Quiz.
  const sq = QUESTIONS.filter(q => q.m === m.id && q.t !== 'find');
  const sDue = sq.filter(q => prog.q[q.id] && (prog.q[q.id].due <= Date.now() || prog.q[q.id].b === 0)).length;
  app.innerHTML = `<a href="#/learn" class="dim">← Learn</a>
    <h1>${m.icon} ${esc(m.title)}</h1>
    <div class="dim small" style="margin-bottom:8px">${s.done}/${s.total} lessons done · ${sq.length} cards</div>
    <div class="grid2">
      <a class="btn primary" href="#/flash/${m.id}/-">🃏 Flashcards</a>
      <a class="btn primary" href="#/cards/section/${m.id}">🔁 Re-study${sDue ? ` (${sDue})` : ''}</a>
      <a class="btn" href="#/study/${m.id}">🎯 Study</a>
      <a class="btn" href="#/quiz/module/${m.id}">📝 Quiz</a>
    </div>
    <h2>Lessons</h2>
    <div class="list">${m.lessons.map((l, i) => `
      <a class="item" href="#/l/${m.id}/${l.id}"><div class="ico">${prog.done[m.id + '/' + l.id] ? '<span class="check">✓</span>' : i + 1}</div>
      <div class="grow"><div class="t">${esc(l.title)}</div><div class="s">${lessonQs(m.id, l.id).length} questions</div></div></a>`).join('')}</div>`;
};

views.l = ([mid, lid]) => {
  const m = modById(mid), i = m?.lessons.findIndex(l => l.id === lid);
  if (!m || i < 0) return views.learn();
  const l = m.lessons[i], next = m.lessons[i + 1], key = mid + '/' + lid, nq = lessonQs(mid, lid).length;
  // One lesson page. Content, then ONE main action. Flashcards on a secondary row.
  app.innerHTML = `<a href="#/m/${mid}" class="dim">← ${esc(m.title)}</a>
    <h1>${esc(l.title)}</h1><article class="lesson">${refs(l.html)}</article>
    ${nq
      ? `<a class="btn primary" href="#/quiz/lesson/${mid}/${lid}" data-done>Mark done &amp; quiz me (${nq})</a>
         <a class="btn" href="#/flash/${mid}/${lid}">🃏 Flashcards (pretest → teach → match → quiz)</a>`
      : `<button class="btn primary" data-done>Mark done</button>`}
    ${next ? `<a class="btn" href="#/l/${mid}/${next.id}">Next: ${esc(next.title)} →</a>` : `<a class="btn" href="#/m/${mid}">Back to section</a>`}`;
  app.querySelectorAll('[data-done]').forEach(b => b.addEventListener('click', () => {
    prog.done[key] = Date.now(); save();
    if (b.tagName === 'BUTTON') location.hash = next ? `#/l/${mid}/${next.id}` : `#/m/${mid}`;
  }));
};

/* Flashcard mode — four phases: pretest, teach, match, quiz. Pretest skips cards you already know.
   Each one can be jumped to from the overview. */
let flashRun = null; // one test run at a time: {key, ids, right, missed}
views.flash = ([mid, lid, phase, idxStr]) => {
  const m = modById(mid); if (!m) return views.learn();
  // Module-scoped URLs use "-" as the lid placeholder.
  if (lid === '-') lid = null;
  const l = lid ? m.lessons.find(x => x.id === lid) : null;
  if (lid && !l) return views.m([mid]);
  // Build the question pool: lesson-scoped or whole-module. Skip find-it drills in flashcard mode.
  const pool = (l ? lessonQs(mid, lid) : QUESTIONS.filter(q => q.m === mid)).filter(q => q.t !== 'find');
  const scope = l ? `${esc(m.title)} · ${esc(l.title)}` : `${m.icon} ${esc(m.title)} · whole section`;
  const base = l ? `#/flash/${mid}/${lid}` : `#/flash/${mid}/-`;
  const back = l ? `#/l/${mid}/${lid}` : `#/m/${mid}`;
  const header = `<div class="row"><a href="${back}" class="dim grow">← ${esc(l ? l.title : m.title)}</a></div>
    <div class="dim small">${scope}</div>`;
  if (!pool.length) {
    app.innerHTML = `${header}<h1>Flashcards</h1><p>No flashcard-ready questions here yet.</p>`;
    return;
  }
  // Pretest filters the study deck: questions you got right on pretest are skipped from
  // teach/match/quiz so you spend time on what you don't know.
  const isKnown = q => !!prog.known[q.id];
  const studyDeck = pool.filter(q => !isKnown(q));
  const knownCount = pool.length - studyDeck.length;
  if (!phase) {
    // Overview: shows how it works and lets the user jump to any phase.
    const studyLabel = studyDeck.length ? `${studyDeck.length} to study` : 'all known';
    app.innerHTML = `${header}<h1>🃏 Flashcards</h1>
      <p>${pool.length} question${pool.length === 1 ? '' : 's'} in this ${l ? 'lesson' : 'section'}.
        ${knownCount ? `<b>${knownCount} known</b>, <b>${studyLabel}</b>.` : ''}
      </p>
      <a class="btn primary" href="${base}/pretest/0"><b>1.</b> Pretest — see what you already know</a>
      <a class="btn primary" href="${base}/teach/0"><b>2.</b> Relearn what I missed${knownCount ? ` <span class="dim small">(${studyDeck.length})</span>` : ''}</a>
      <a class="btn primary" href="${base}/retest/0"><b>3.</b> Retest what I missed</a>
      <a class="btn primary" href="${base}/all/0"><b>4.</b> Test on all ${pool.length} questions</a>
      <a class="btn" href="${base}/match/0">🧩 Match game (optional)</a>
      ${knownCount ? `<button class="btn" id="resetKnown">Reset and start over</button>` : ''}
      <p class="dim small">Pretest → relearn the ones you missed → retest them → test on everything.</p>`;
    const rk = $('#resetKnown');
    if (rk) rk.onclick = () => {
      for (const q of pool) delete prog.known[q.id];
      save();
      views.flash([mid, lid || '-']);
    };
    return;
  }
  // Pretest uses the full pool so every card gets a chance to be marked known;
  // all other phases use the filtered studyDeck. If everything is known, fall back to pool.
  const deck = (phase === 'pretest') ? pool : (studyDeck.length ? studyDeck : pool);
  const idx = Math.max(0, Math.min(deck.length - 1, +idxStr || 0));
  const progBar = `<div class="bar"><i style="width:${Math.round((idx + 1) / deck.length * 100)}%"></i></div>`;
  const nextPhaseBtn = () => {
    const nxt = phase === 'pretest' ? 'teach' : (phase === 'teach' || phase === 'match') ? 'retest' : null;
    const label = { teach: 'Relearn what I missed', retest: 'Retest what I missed' }[nxt];
    return nxt
      ? `<a class="btn primary" href="${base}/${nxt}/0">${label} →</a>`
      : `<a class="btn primary" href="${base}">Back to Flashcards</a><a class="btn" href="${back}">Back to ${l ? 'lesson' : 'section'}</a>`;
  };

  if (phase === 'pretest') {
    // Diagnostic: multi-choice over the full pool. Right on first try → mark known, skipped later.
    // Wrong → clear any previous "known" flag so it comes back into study.
    const q = deck[idx];
    const opts = shuffle(q.c);
    const sec = q.r ? `<button class="ref" data-ref="${esc(q.r)}">${esc(refLabel(q.r))}</button>` : '';
    const alreadyKnown = isKnown(q);
    app.innerHTML = `${header}<h1>1. Pretest</h1>${progBar}
      <div class="dim small" style="margin:6px 0">Card ${idx + 1} of ${deck.length} · right the first time → skipped in study${alreadyKnown ? ' · <b>already marked known</b>' : ''}</div>
      <div class="q">${esc(q.q)}</div>
      ${opts.map(o => `<button class="btn choice" data-o="${esc(o)}">${esc(o)}</button>`).join('')}
      <div id="fb"></div>`;
    let answered = false;
    app.querySelectorAll('.choice').forEach(btn => btn.onclick = () => {
      if (answered) return;
      answered = true;
      const ok = btn.dataset.o === q.c[0];
      if (ok) { prog.known[q.id] = Date.now(); }
      else { delete prog.known[q.id]; }
      save();
      app.querySelectorAll('.choice').forEach(x => x.classList.add(x.dataset.o === q.c[0] ? 'right' : x === btn ? 'wrong' : 'x'));
      const isLast = idx + 1 >= deck.length;
      const nxt = isLast
        ? (() => {
            const stillStudy = pool.filter(qq => !prog.known[qq.id]).length;
            const summary = `<div class="why"><b>Pretest done.</b>
              <p class="small">${pool.length - stillStudy} marked known, <b>${stillStudy} to study</b>.</p></div>`;
            return stillStudy
              ? `${summary}${nextPhaseBtn()}<a class="btn" href="${base}">← Overview</a>`
              : `${summary}<a class="btn primary" href="${base}/all/0">You knew them all — test on all ${pool.length} again</a><a class="btn" href="${base}">← Overview</a>`;
          })()
        : `<a class="btn primary" href="${base}/pretest/${idx + 1}">Next →</a>`;
      $('#fb').innerHTML = `<div class="why"><b>${ok ? '✓ Known — will skip' : '✗ Keep studying this one'}</b>
        <p class="small">Correct: <b>${esc(q.c[0])}</b>. ${refs(esc(q.w || ''))}</p>
        ${sec ? `<div class="small">Code: ${sec}</div>` : ''}</div>${nxt}`;
      $('#fb').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
    return;
  }

  if (phase === 'teach') {
    // Full-answer card. Shows question, correct answer up front, why, and the section button.
    const q = deck[idx];
    const sec = q.r ? `<button class="ref" data-ref="${esc(q.r)}">${esc(refLabel(q.r))}</button>` : '';
    app.innerHTML = `${header}<h1>2. Relearn</h1>${progBar}
      <div class="dim small" style="margin:6px 0">Card ${idx + 1} of ${deck.length} — the ones you missed, answers shown</div>
      <div class="card flash" id="fc">
        <div class="q">${esc(q.q)}</div>
        <div class="why"><b style="color:var(--good)">${esc(q.c[0])}</b>
          <p class="small">${refs(esc(q.w || ''))}</p>
          ${sec ? `<div class="small">Code: ${sec}</div>` : ''}
        </div>
      </div>
      <div class="grid2">
        <button class="btn" id="bk" ${idx === 0 ? 'disabled' : ''}>← Previous</button>
        ${idx + 1 < deck.length
          ? `<a class="btn primary" href="${base}/teach/${idx + 1}">Next →</a>`
          : nextPhaseBtn()}
      </div>`;
    $('#bk').onclick = () => { if (idx > 0) location.hash = `${base.slice(1)}/teach/${idx - 1}`; };
    return;
  }

  if (phase === 'match') {
    // Match N questions to their code sections. Group size 5.
    // If any question in the group has no section, fall back to its answer as the match target.
    const groupSize = 5;
    const start = idx * groupSize;
    const group = deck.slice(start, start + groupSize);
    if (!group.length) { location.hash = base.slice(1); return; }
    const rightOf = q => q.r || q.c[0];
    // Rights carry a stable index so duplicate labels (e.g. two "110.24(A)") each count
    const rights = shuffle(group.map((q, k) => ({ text: rightOf(q), origin: k })));
    const lefts = group.map((q, i) => ({ q, right: rightOf(q), i }));
    const state = { picked: null, matched: new Set(), matchedRight: new Set(), wrong: new Set() };
    const totalGroups = Math.ceil(deck.length / groupSize);
    const render = () => {
      const leftHtml = lefts.map(({ q, right, i }) => {
        const done = state.matched.has(i);
        const wrong = state.wrong.has(i);
        const cls = done ? 'match-ok' : state.picked && state.picked.side === 'L' && state.picked.i === i ? 'match-pick' : wrong ? 'match-bad' : '';
        return `<button class="match-row ${cls}" data-side="L" data-i="${i}" ${done ? 'disabled' : ''}>
          <span class="match-num">${i + 1}.</span><span class="match-txt">${esc(q.q)}</span></button>`;
      }).join('');
      const rightHtml = rights.map((r, j) => {
        const used = state.matchedRight.has(j);
        const cls = used ? 'match-ok' : state.picked && state.picked.side === 'R' && state.picked.j === j ? 'match-pick' : '';
        return `<button class="match-right ${cls}" data-side="R" data-j="${j}" ${used ? 'disabled' : ''}>
          <span class="match-code">${esc(r.text)}</span></button>`;
      }).join('');
      app.innerHTML = `${header}<h1>🧩 Match</h1>${progBar}
        <div class="dim small" style="margin:6px 0">Round ${idx + 1} of ${totalGroups} · tap a question, then tap its code section</div>
        <div class="match-grid">
          <div class="match-col">${leftHtml}</div>
          <div class="match-col">${rightHtml}</div>
        </div>
        <div id="fb" class="small dim"></div>
        <div class="grid2">
          <a class="btn" href="${base}">← Overview</a>
          ${state.matched.size === lefts.length
            ? (idx + 1 < totalGroups
                ? `<a class="btn primary" href="${base}/match/${idx + 1}">Next round →</a>`
                : nextPhaseBtn())
            : `<button class="btn" disabled>Match them all to continue</button>`}
        </div>`;
      app.querySelectorAll('.match-row, .match-right').forEach(btn => btn.onclick = () => handleTap(btn));
    };
    const handleTap = btn => {
      const side = btn.dataset.side;
      const key = side === 'L' ? +btn.dataset.i : +btn.dataset.j;
      if (!state.picked) { state.picked = { side, i: side === 'L' ? key : null, j: side === 'R' ? key : null }; render(); return; }
      if (state.picked.side === side) { state.picked = { side, i: side === 'L' ? key : null, j: side === 'R' ? key : null }; render(); return; }
      const leftI = state.picked.side === 'L' ? state.picked.i : key;
      const rightJ = state.picked.side === 'R' ? state.picked.j : key;
      const leftRight = lefts[leftI].right;
      const matchOk = leftRight === rights[rightJ].text;
      if (matchOk) {
        state.matched.add(leftI); state.matchedRight.add(rightJ); state.wrong.delete(leftI);
      } else {
        state.wrong.add(leftI);
      }
      state.picked = null; render();
      if (!matchOk) {
        const fb = $('#fb'); if (fb) fb.textContent = 'Not a match — try again.';
        setTimeout(() => { state.wrong.delete(leftI); render(); }, 900);
      }
    };
    render();
    return;
  }

  if (phase === 'retest' || phase === 'quiz' || phase === 'all') {
    // Scored test. retest = the cards you missed; all = every card in this lesson/section.
    // The card list is frozen at the start so marking cards known mid-test doesn't reshuffle it.
    const mode = phase === 'all' ? 'all' : 'retest';
    const key = base + '|' + mode;
    if (!flashRun || flashRun.key !== key || (idxStr === '0' && !flashRun.fresh)) {
      const src = mode === 'all' ? pool : (studyDeck.length ? studyDeck : pool);
      flashRun = { key, ids: shuffle(src).map(q => q.id), right: 0, missed: [], fresh: true };
    }
    const run = flashRun, byId = id => pool.find(q => q.id === id);
    const title = mode === 'all' ? `4. Test on all ${run.ids.length}` : '3. Retest what I missed';
    if (idxStr === 'end') {
      const total = run.ids.length, pct = total ? Math.round(run.right / total * 100) : 0, nm = run.missed.length;
      const allBtn = `<a class="btn ${nm ? '' : 'primary'}" href="${base}/all/0">📝 Test on all ${pool.length} questions</a>`;
      app.innerHTML = `${header}<h1>${mode === 'all' ? 'Full test' : 'Retest'} done</h1>
        <div class="why"><b style="font-size:1.4em">${run.right}/${total} · ${pct}%</b>
          <p class="small">${nm ? `${nm} missed — ${nm === 1 ? "it's" : "they're"} back in your relearn pile.` : 'Every one right. 👏'}</p></div>
        ${nm ? `<a class="btn primary" href="${base}/teach/0">🔁 Relearn the ${nm} I missed</a>
                <a class="btn" href="${base}/retest/0">Retest the ${nm} I missed</a>` : ''}
        ${allBtn}
        <a class="btn" href="${base}">← Overview</a>
        ${nm ? `<h2>Missed</h2>${run.missed.map(id => byId(id)).filter(Boolean).map(q => `<div class="why small"><div>${esc(q.q)}</div><b style="color:var(--good)">${esc(q.c[0])}</b>${q.r ? ` <button class="ref" data-ref="${esc(q.r)}">${esc(refLabel(q.r))}</button>` : ''}</div>`).join('')}` : ''}`;
      return;
    }
    const i = Math.max(0, Math.min(run.ids.length - 1, +idxStr || 0));
    const q = byId(run.ids[i]);
    if (!q) { flashRun = null; location.hash = base.slice(1); return; }
    run.fresh = false;
    const opts = shuffle(q.c);
    const sec = q.r ? `<button class="ref" data-ref="${esc(q.r)}">${esc(refLabel(q.r))}</button>` : '';
    app.innerHTML = `${header}<h1>${title}</h1>
      <div class="bar"><i style="width:${Math.round((i + 1) / run.ids.length * 100)}%"></i></div>
      <div class="dim small" style="margin:6px 0">Question ${i + 1} of ${run.ids.length} · ${run.right} right so far</div>
      <div class="q">${esc(q.q)}</div>
      ${opts.map(o => `<button class="btn choice" data-o="${esc(o)}">${esc(o)}</button>`).join('')}
      <div id="fb"></div>`;
    let answered = false;
    app.querySelectorAll('.choice').forEach(btn => btn.onclick = () => {
      if (answered) return;
      answered = true;
      const ok = btn.dataset.o === q.c[0];
      grade(q, ok);
      if (ok) { run.right++; prog.known[q.id] = Date.now(); }
      else { run.missed.push(q.id); delete prog.known[q.id]; }
      save();
      app.querySelectorAll('.choice').forEach(x => x.classList.add(x.dataset.o === q.c[0] ? 'right' : x === btn ? 'wrong' : 'x'));
      const nxt = i + 1 < run.ids.length
        ? `<a class="btn primary" href="${base}/${phase}/${i + 1}">Next →</a>`
        : `<a class="btn primary" href="${base}/${phase}/end">See my score →</a>`;
      $('#fb').innerHTML = `<div class="why"><b>${ok ? '✓ Right' : '✗ Not quite'}</b><p class="small">Correct: <b>${esc(q.c[0])}</b>. ${refs(esc(q.w || ''))}</p>${sec ? `<div class="small">Code: ${sec}</div>` : ''}</div>${nxt}`;
      $('#fb').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
    return;
  }

  // Unknown phase
  location.hash = base.slice(1);
};

views.practice = () => {
  const due = dueQs().length, finds = QUESTIONS.filter(q => q.t === 'find').length;
  // Three clear groups. No duplicate "by section" list (that's the Learn tab).
  app.innerHTML = `<h1>Practice</h1>

    <h2>Quick — 5 to 10 min</h2>
    <a class="btn primary" href="#/cards/review">Review due flashcards (${due})</a>
    <a class="btn" href="#/learn">🃏 Flashcards by section</a>
    <a class="btn" href="#/quiz/mixed">10 mixed questions</a>
    <a class="btn" href="#/quiz/missed">Redo ones I've missed</a>

    <h2>Deep — 20 min+</h2>
    <a class="btn primary" href="#/race">🏁 Code lookup race</a>
    <a class="btn primary" href="#/calc">🧮 Calculation trainer</a>
    <a class="btn" href="#/quiz/find">Find it in the book (${finds})</a>

    <h2>Mock exam</h2>
    <p class="dim small">Two parts, open book, 70% to pass each. New questions every time.</p>
    <a class="btn primary" href="#/quiz/mockk">Part 1: Knowledge · 59 Q · 130 min</a>
    <a class="btn primary" href="#/quiz/mockc">Part 2: Calculations · 26 Q · 110 min</a>
    <div class="grid2"><a class="btn" href="#/quiz/timed/20">20 Q · 60 min</a><a class="btn" href="#/quiz/timed/40">40 Q · 2 hr</a></div>
    <p class="dim small">Follows the PSI outline. Assume copper, don't use exceptions unless the question says so.</p>`;
};

/* flashcards: self-graded, feeds spaced repetition */
views.cards = ([kind, mid]) => {
  // "#/cards/section/<mid>" = re-study one section: missed + due cards first, then ones not seen yet, then the rest.
  const m = kind === 'section' ? modById(mid) : null;
  let list;
  if (m) {
    const sq = QUESTIONS.filter(q => q.m === m.id && q.t !== 'find');
    const missed = sq.filter(q => prog.q[q.id] && prog.q[q.id].b === 0);
    const due = sq.filter(q => prog.q[q.id] && prog.q[q.id].b > 0 && prog.q[q.id].due <= Date.now());
    const unseen = sq.filter(q => !prog.q[q.id]);
    const rest = sq.filter(q => prog.q[q.id] && prog.q[q.id].b > 0 && prog.q[q.id].due > Date.now());
    list = [...shuffle(missed), ...shuffle(due), ...shuffle(unseen), ...shuffle(rest)].slice(0, 10);
  } else {
    list = shuffle(dueQs()).slice(0, 10);
    if (list.length < 10) list = list.concat(shuffle(newQs()).slice(0, 10 - list.length));
    if (!list.length) list = shuffle(QUESTIONS).slice(0, 10);
  }
  const backHref = m ? `#/m/${m.id}` : '#/practice', backLabel = m ? esc(m.title) : 'Practice';
  const againHref = m ? `#/cards/section/${m.id}` : '#/cards/review';
  if (!list.length) {
    app.innerHTML = `<a href="${backHref}" class="dim">← ${backLabel}</a><h1>Re-study</h1><p>No flashcards in this section yet.</p>`;
    return;
  }
  let i = 0, got = 0;
  const show = (flip) => {
    if (i >= list.length) {
      app.innerHTML = `<h1>Done ✓</h1><p>${got}/${list.length} known. Missed cards come back sooner; known ones space out.</p>
        <a class="btn primary" href="${againHref}" onclick="setTimeout(route)">Another 10</a><a class="btn" href="${backHref}">← ${backLabel}</a>`;
      return;
    }
    const q = list[i];
    app.innerHTML = `<div class="row"><a href="${backHref}" class="dim grow">← ${backLabel}</a><span class="dim">${i + 1}/${list.length}</span></div>
      <div class="card flash"><div class="q">${esc(q.q)}</div>
      ${flip ? `<div class="why"><b style="color:var(--good)">${esc(q.c[0])}</b><p>${refs(esc(q.w || ''))}</p>
        ${q.r ? `<button class="ref" data-ref="${esc(q.r)}">${esc(refLabel(q.r))}</button>` : ''}</div>` : ''}</div>
      ${flip ? `<div class="grid2"><button class="btn" data-g="0">✗ Missed it</button><button class="btn primary" data-g="1">✓ Knew it</button></div>`
             : `<button class="btn primary" data-flip>Show answer</button>`}`;
    $('[data-flip]')?.addEventListener('click', () => show(true));
    app.querySelectorAll('[data-g]').forEach(b => b.addEventListener('click', () => {
      const ok = b.dataset.g === '1'; grade(q, ok); if (ok) got++; i++; show(false);
    }));
  };
  show(false);
};

/* Texas journeyman exam, NEC Knowledge portion (PSI bulletin updated 9/15/2026): subject -> sources and scored item count.
   Sources: "module", "module/lesson", or "r:" + start of the question's code reference. */
const EXAM = [
  ['Definitions, theory, plans', ['start/words', 'start/reading', 'ch1/basics', 'ch1/art90', 'calc/theory'], 3],
  ['Services, service equipment, separately derived systems', ['service', 'ground/service', 'ground/electrodes', 'ground/gec', 'ch1/fault', 'ch5/temp', 'r:450', 'r:Table 450', 'ground2/systems', 'ground2/service', 'equip2/xfmr'], 6],
  ['Feeders', ['branch/commercial', 'ocpd/taps', 'r:215', 'r:225'], 3],
  ['Branch circuits and conductors', ['branch', 'ocpd/protect', 'ch3/wire', 'ground/egc', 'ground2/equipment', 'ground2/replace'], 10],
  ['Wiring methods and materials', ['ch3', 'support', 'names/raceways', 'names/fittings', 'names/boxes', 'names/cables', 'ground/bonding', 'equip/cords', 'equip/panels', 'cables', 'raceways2'], 10],
  ['Equipment and devices', ['equip', 'motors/ac', 'ch1/workspace', 'ch1/connections', 'ch1/markings', 'ch1/guarding', 'ocpd/ratings', 'ocpd/location', 'equip2'], 10],
  ['Motors and generators', ['motors/flc', 'motors/conductors', 'motors/ocpd', 'motors/gen', 'extra/machinery'], 5],
  ['Control devices and disconnecting means', ['motors/disconnect', 'motors/controllers', 'service/disconnect', 'extra/icp'], 1],
  ['Special occupancies, equipment, conditions', ['ch5', 'ch6', 'ch7', 'extra/caps', 'extra/busway', 'motors/batt', 'special'], 6],
  ['Renewable energy (PV, EV)', ['ch6/pv', 'ch7/interconnect', 'r:625', 'r:690', 'r:705'], 2]
];
const knowledgeQ = q => q.t !== 'find' && !q.gen && !['calc', 'bend', 'map'].includes(q.m) && !modById(q.m)?.pack && !/[×÷]/.test(q.w || '');
const inSrc = (q, src) => src.some(s => s.startsWith('r:') ? (q.r || '').startsWith(s.slice(2)) : s === q.m || s === q.m + '/' + q.l);
function mockExam() {
  const used = new Set(), out = [], pool = QUESTIONS.filter(knowledgeQ);
  // Renewable and other narrow subjects first, so broad sources don't use up their questions
  for (const [, src, n] of EXAM.slice().sort((a, b) => a[1].length - b[1].length)) {
    for (const q of shuffle(pool.filter(q => !used.has(q.id) && inSrc(q, src))).slice(0, n)) { used.add(q.id); out.push(q); }
  }
  for (const q of shuffle(pool.filter(q => !used.has(q.id)))) { if (out.length >= 59) break; out.push(q); } // + 3 like the unscored items
  return shuffle(out);
}

/* multiple-choice quiz / timed test */
views.quiz = ([kind, a, b]) => {
  let pool, title, timed = 0, mins = 0;
  if (kind === 'lesson') { pool = lessonQs(a, b); title = 'Lesson quiz'; prog.done[a + '/' + b] ||= Date.now(); save(); }
  else if (kind === 'module') { pool = QUESTIONS.filter(q => q.m === a); title = modById(a)?.title; }
  else if (kind === 'find') { pool = QUESTIONS.filter(q => q.t === 'find'); title = 'Find it in the book'; }
  else if (kind === 'missed') { pool = QUESTIONS.filter(q => prog.q[q.id] && prog.q[q.id].b === 0); title = 'Missed questions'; }
  else if (kind === 'timed') { timed = +a || 20; pool = QUESTIONS; title = `Timed test · ${timed} Q`; }
  else if (kind === 'mock' || kind === 'mockk') { timed = 59; mins = 130; pool = mockExam(); title = 'Mock · NEC Knowledge'; }
  else if (kind === 'mockc') { timed = 26; mins = 110; pool = shuffle(window.CALC.calcExam()); title = 'Mock · Calculations'; }
  else { pool = QUESTIONS; title = 'Mixed quiz'; }
  const list = mins ? pool : shuffle(pool).slice(0, timed || (kind === 'lesson' ? 99 : 10));
  if (!list.length) { app.innerHTML = `<h1>${esc(title || 'Quiz')}</h1><p>Nothing here yet.</p><a class="btn" href="#/practice">Back</a>`; return; }
  const answers = [], end = timed ? Date.now() + (mins || timed * 3) * 60e3 : 0;
  const why = q => q.gen ? refs(q.w) : refs(esc(q.w || ''));
  let i = 0, tick;
  const finish = () => {
    clearInterval(tick);
    const right = answers.filter(x => x.ok).length, pct = Math.round(right / list.length * 100);
    app.innerHTML = `<h1>${pct >= 70 ? 'Pass ✓' : 'Keep going'}</h1>
      <p class="out">${right}/${list.length} · ${pct}%</p><p class="dim">Texas passing score is 70%.</p>
      <h2>Review</h2>${list.map((q, k) => { const x = answers[k]; return `<div class="card">
        <div><b>${x?.ok ? '✓' : '✗'}</b> ${esc(q.q)}</div>
        ${x && !x.ok ? `<div class="small" style="color:var(--bad)">You: ${esc(x.pick ?? '(no answer)')}</div>` : ''}
        <div class="small" style="color:var(--good)">${esc(q.c[0])}</div>
        <div class="small dim">${why(q)}</div>${q.r ? `<button class="ref" data-ref="${esc(q.r)}">${esc(refLabel(q.r))}</button>` : ''}</div>`; }).join('')}
      <a class="btn primary" href="#/practice">Done</a>`;
  };
  const show = () => {
    if (i >= list.length) return finish();
    const q = list[i], opts = shuffle(q.c);
    app.innerHTML = `<div class="row"><a href="#/practice" class="dim grow">← ${esc(title)}</a>
        ${timed ? '<span class="timer" id="tm"></span>' : ''}<span class="dim">&nbsp;${i + 1}/${list.length}</span></div>
      ${q.t === 'find' ? '<div class="dim small">📖 Where in the code?</div>' : ''}
      <div class="q">${esc(q.q)}</div>
      ${opts.map(o => `<button class="btn choice" data-o="${esc(o)}">${esc(o)}</button>`).join('')}
      <div id="fb"></div>`;
    app.querySelectorAll('.choice').forEach(btn => btn.addEventListener('click', () => {
      if (answers[i]) return;
      const ok = btn.dataset.o === q.c[0];
      answers[i] = { ok, pick: btn.dataset.o }; if (q.id) grade(q, ok);
      if (timed) { i++; return show(); }
      app.querySelectorAll('.choice').forEach(x => x.classList.add(x.dataset.o === q.c[0] ? 'right' : x === btn ? 'wrong' : 'x'));
      $('#fb').innerHTML = `<div class="why"><b>${ok ? '✓ Right' : '✗ Not quite'}</b><p>${why(q)}</p>
        ${q.r ? `<button class="ref" data-ref="${esc(q.r)}">Read it: ${esc(refLabel(q.r))}</button>` : ''}</div>
        <button class="btn primary" id="nx">${i + 1 < list.length ? 'Next' : 'See score'}</button>`;
      $('#nx').addEventListener('click', () => { i++; show(); });
      $('#fb').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }));
    if (timed) {
      const t = $('#tm'), upd = () => {
        const s = Math.max(0, Math.round((end - Date.now()) / 1000));
        if (t) t.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
        if (!s) finish();
      };
      clearInterval(tick); upd(); tick = setInterval(() => { if (!document.contains(t)) return clearInterval(tick); upd(); }, 1000);
      if (i === list.length - 1) app.insertAdjacentHTML('beforeend', '<button class="btn" id="fin">Finish test</button>');
      $('#fin')?.addEventListener('click', finish);
    }
  };
  show();
};

/* ---------- study program: read each lesson slowly, then drill until every question is mastered ---------- */
const MASTER = 2; // right this many times in a row = mastered
prog.st ||= {};
const studyQs = m => QUESTIONS.filter(q => q.m === m.id);
function studyState(m) {
  const st = prog.st[m.id] ||= { i: 0, f: -1, m: {} };
  const qs = studyQs(m), mastered = qs.filter(q => (st.m[q.id] || 0) >= MASTER).length;
  return { st, qs, mastered, learning: st.i < m.lessons.length, done: st.i >= m.lessons.length && mastered === qs.length };
}
function nextStudy() { return MODULES.find(m => m.lessons.length && !studyState(m).done); }

views.study = ([mid]) => {
  if (!mid) {
    app.innerHTML = `<h1>Study program</h1><p class="dim">Go section by section. Each one: read every lesson and its key facts slowly, then drill until you've answered every question right ${MASTER} times in a row.</p>
      <div class="list">${MODULES.filter(m => m.lessons.length).map(m => { const x = studyState(m);
        const s = x.done ? '✓ Mastered' : x.learning ? `Learning: lesson ${x.st.i + 1} of ${m.lessons.length}` : `Drilling: ${x.mastered}/${x.qs.length} mastered`;
        const pct = x.done ? 100 : x.learning ? Math.round(x.st.i / m.lessons.length * 50) : 50 + Math.round(x.mastered / Math.max(1, x.qs.length) * 50);
        return `<a class="item" href="#/study/${m.id}"><div class="ico">${x.done ? '<span class="check">✓</span>' : m.icon}</div><div class="grow">
          <div class="t">${esc(m.title)}</div><div class="s">${s}</div><div class="bar"><i style="width:${pct}%"></i></div></div></a>`; }).join('')}</div>`;
    return;
  }
  const m = modById(mid); if (!m) return views.study([]);
  const x = studyState(m), st = x.st, head = sub => `<div class="row"><a href="#/study" class="dim grow">← Study program</a></div>
    <div class="dim small">${m.icon} ${esc(m.title)} · ${sub}</div>`;
  const go = () => views.study([mid]);
  if (x.learning) {
    const l = m.lessons[st.i], facts = lessonQs(m.id, l.id);
    const nextLesson = () => { prog.done[m.id + '/' + l.id] ||= Date.now(); st.i++; st.f = -1; save(); go(); window.scrollTo(0, 0); };
    if (st.f < 0) {
      app.innerHTML = `${head(`Lesson ${st.i + 1} of ${m.lessons.length}`)}<div class="bar"><i style="width:${Math.round(st.i / m.lessons.length * 100)}%"></i></div>
        <h1>${esc(l.title)}</h1><article class="lesson">${refs(l.html)}</article>
        <p class="dim small">Take your time. Tap the section buttons to read the real code text.</p>
        <button class="btn primary" id="go">${facts.length ? `I've read it → key facts (${facts.length})` : 'Next lesson →'}</button>`;
      $('#go').onclick = () => { if (!facts.length) return nextLesson(); st.f = 0; save(); go(); window.scrollTo(0, 0); };
      return;
    }
    const q = facts[st.f];
    if (!q) return nextLesson();
    app.innerHTML = `${head(`Lesson ${st.i + 1} of ${m.lessons.length} · key fact ${st.f + 1} of ${facts.length}`)}
      <div class="bar"><i style="width:${Math.round((st.f + 1) / facts.length * 100)}%"></i></div>
      <div class="card flash"><div class="q">${esc(q.q)}</div><div class="why"><b style="color:var(--good)">${esc(q.c[0])}</b><p>${refs(esc(q.w || ''))}</p>
      ${q.r ? `<button class="ref" data-ref="${esc(q.r)}">${esc(refLabel(q.r))}</button>` : ''}</div></div>
      <p class="dim small">Read the question and the answer out loud once. Look it up in the book if you're not sure why.</p>
      <div class="grid2"><button class="btn" id="bk" ${st.f ? '' : 'disabled'}>← Back</button><button class="btn primary" id="nx">${st.f + 1 < facts.length ? 'Next fact →' : 'Done with this lesson →'}</button></div>
      <a class="btn small" href="#/l/${m.id}/${l.id}">Re-read the lesson</a>`;
    $('#nx').onclick = () => { st.f++; save(); if (st.f >= facts.length) nextLesson(); else { go(); window.scrollTo(0, 0); } };
    $('#bk').onclick = () => { st.f = Math.max(0, st.f - 1); save(); go(); };
    return;
  }
  if (x.done) {
    const nx = nextStudy();
    app.innerHTML = `${head('Mastered')}<h1>Section mastered ✓</h1><p>You answered all ${x.qs.length} questions right ${MASTER} times in a row. They're in your daily flashcard review now so you keep them.</p>
      ${nx ? `<a class="btn primary" href="#/study/${nx.id}">Next section: ${esc(nx.title)} →</a>` : '<p>Every section is mastered. 🏆</p>'}
      <button class="btn" id="again">Drill this section again</button><button class="btn" id="relearn">Start this section over (lessons too)</button>`;
    $('#again').onclick = () => { st.m = {}; save(); go(); };
    $('#relearn').onclick = () => { prog.st[m.id] = { i: 0, f: -1, m: {} }; save(); go(); };
    return;
  }
  // drill: lowest mastery first, never the same card twice in a row
  const left = x.qs.filter(q => (st.m[q.id] || 0) < MASTER), low = Math.min(...left.map(q => st.m[q.id] || 0));
  const pool = left.filter(q => (st.m[q.id] || 0) === low && q.id !== st.last);
  const q = pool.length ? pick1(pool) : left[0], opts = shuffle(q.c);
  app.innerHTML = `${head(`Drill · ${x.mastered}/${x.qs.length} mastered`)}<div class="bar"><i style="width:${Math.round(x.mastered / x.qs.length * 100)}%"></i></div>
    ${q.t === 'find' ? '<div class="dim small">📖 Where in the code?</div>' : ''}<div class="q">${esc(q.q)}</div>
    ${opts.map(o => `<button class="btn choice" data-o="${esc(o)}">${esc(o)}</button>`).join('')}<div id="fb"></div>`;
  app.querySelectorAll('.choice').forEach(btn => btn.addEventListener('click', () => {
    if (app.querySelector('.choice.right')) return;
    const ok = btn.dataset.o === q.c[0];
    st.m[q.id] = ok ? (st.m[q.id] || 0) + 1 : 0; st.last = q.id; save(); grade(q, ok);
    app.querySelectorAll('.choice').forEach(b => b.classList.add(b.dataset.o === q.c[0] ? 'right' : b === btn ? 'wrong' : 'x'));
    $('#fb').innerHTML = `<div class="why"><b>${ok ? (st.m[q.id] >= MASTER ? '✓ Mastered' : '✓ Right, once more later to master it') : "✗ Not yet. It'll come back soon."}</b><p>${refs(esc(q.w || ''))}</p>
      ${q.r ? `<button class="ref" data-ref="${esc(q.r)}">Read it: ${esc(refLabel(q.r))}</button>` : ''}</div><button class="btn primary" id="nx">Next →</button>`;
    $('#nx').onclick = () => { go(); window.scrollTo(0, 0); };
    $('#fb').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }));
};
const pick1 = a => a[Math.random() * a.length | 0];

/* ---------- calculation trainer ---------- */
views.calc = ([id]) => {
  const { G, CATS } = window.CALC;
  if (!id) {
    app.innerHTML = `<a href="#/practice" class="dim">← Practice</a><h1>Calculation trainer</h1>
      <p class="dim">Every problem has new numbers each time. Try it, then tap <b>Show me how</b> to see every step with the code section. The tables come straight from the 2026 NEC.</p>
      <a class="btn primary" href="#/calc/mix">Mixed practice (exam topics)</a>
      ${Object.entries(CATS).map(([c, t]) => `<h2>${esc(t)}</h2><div class="list">${Object.values(G).filter(g => g.cat === c).map(g =>
        `<a class="item" href="#/calc/${g.id}"><div class="grow"><div class="t">${esc(g.title)}</div></div></a>`).join('')}</div>`).join('')}
      <p class="dim small">Also see the Calculations lessons in Learn for the full explanations.</p>`;
    return;
  }
  const g = id === 'mix' ? pick1(Object.values(G).filter(g => g.cat !== 'bend')) : G[id];
  if (!g) return views.calc([]);
  const p = g.fn(), opts = shuffle(p.c), steps = `<ol class="steps">${p.steps.map(t => `<li>${refs(t)}</li>`).join('')}</ol>`;
  app.innerHTML = `<div class="row"><a href="#/calc" class="dim grow">← Calculation trainer</a></div>
    <div class="dim small">${esc(CATS[g.cat])} · ${esc(g.title)}</div><div class="q">${esc(p.q)}</div>
    ${opts.map(o => `<button class="btn choice" data-o="${esc(o)}">${esc(o)}</button>`).join('')}
    <button class="btn" id="how">Show me how</button><div id="fb"></div>`;
  const next = () => { views.calc([id]); window.scrollTo(0, 0); };
  const reveal = head => {
    $('#how')?.remove();
    $('#fb').innerHTML = `<div class="why">${head}<b>Step by step</b>${steps}${p.r ? `<button class="ref" data-ref="${esc(p.r)}">Read it: ${esc(p.r)}</button>` : ''}</div>
      <button class="btn primary" id="nx">New problem →</button>`;
    $('#nx').onclick = next;
    $('#fb').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };
  $('#how').onclick = () => reveal('');
  app.querySelectorAll('.choice').forEach(btn => btn.addEventListener('click', () => {
    if (app.querySelector('.choice.right')) return;
    const ok = btn.dataset.o === p.c[0];
    app.querySelectorAll('.choice').forEach(b => b.classList.add(b.dataset.o === p.c[0] ? 'right' : b === btn ? 'wrong' : 'x'));
    reveal(`<p><b>${ok ? '✓ Right' : '✗ Not quite. Answer: ' + esc(p.c[0])}</b></p>`);
  }));
};

/* ---------- Code Lookup Race — timed open-book speed drill ----------
   Research-backed #1 feature for passing an open-book exam: lookup speed.
   Agarwal et al. 2008 — source-familiarity is the dominant skill on open-book.
   Ericsson 1998 — expert chunking comes from fast repeated retrievals.
   Also exercises retrieval practice (Roediger & Karpicke 2006). */
const RACE_BANK = () => {
  const pool = [];
  for (const q of QUESTIONS) {
    if (!q.r) continue;
    const m = /^(\d{2,3})\.(\d{1,3})/.exec(q.r);
    if (!m) continue;
    pool.push({ prompt: q.q, section: m[0], article: m[1], w: q.w || '', fullRef: q.r });
  }
  return pool;
};
const RACE_BEST = { // personal best ms per section
  get: sec => +(store.get('race.pb', {})[sec] || 0),
  set: (sec, ms) => { const pb = store.get('race.pb', {}); if (!pb[sec] || ms < pb[sec]) { pb[sec] = ms; store.set('race.pb', pb); return true; } return false; },
};
const RACE_RUNS = { // per-week ghost
  key: () => 'race.runs.' + new Date().toISOString().slice(0, 7), // monthly bucket
  push: (section, ms) => { const r = store.get(RACE_RUNS.key(), []); r.push({ s: section, t: ms, ts: Date.now() }); store.set(RACE_RUNS.key(), r); },
  lastFor: sec => { const r = store.get(RACE_RUNS.key(), []); const me = r.filter(x => x.s === sec); return me.length ? me[me.length - 1].t : 0; },
};
const fmtMs = ms => { const s = ms / 1000; return s < 10 ? s.toFixed(2) + 's' : Math.round(s) + 's'; };
const rateMs = ms => ms < 25000 ? ['🥇 Gold', 'var(--good)'] : ms < 45000 ? ['🥈 Silver', 'var(--accent)'] : ms < 90000 ? ['🥉 Bronze', 'var(--link)'] : ['Keep going', 'var(--dim)'];

views.race = ([mode, chNum, artNum]) => {
  if (!window.CODE_TREE) { app.innerHTML = '<h1>Code Lookup Race</h1><p>The code tree is loading…</p>'; return; }
  if (!mode) {
    // Home: pick a section to race to, see best times
    const bank = RACE_BANK();
    const sample = shuffle(bank).slice(0, 5);
    const totalRaced = Object.keys(store.get('race.pb', {})).length;
    app.innerHTML = `<a href="#/practice" class="dim">← Practice</a>
      <h1>🏁 Code Lookup Race</h1>
      <p class="dim small">The journeyman exam is open book — <b>speed of lookup</b> is what you're being tested on. Beat the clock to the right section. Research shows this is the single biggest skill for open-book tests.</p>
      <a class="btn primary" href="#/race/go">Random section — go!</a>
      <a class="btn" href="#/race/browse">Pick by chapter</a>
      ${totalRaced ? `<div class="dim small" style="margin-top:12px">You've raced <b>${totalRaced}</b> sections. Gold &lt; 25s · Silver &lt; 45s · Bronze &lt; 90s.</div>` : ''}
      <h2>How it works</h2>
      <ol>
        <li>A question asks where the rule lives in the 2026 NEC.</li>
        <li>Tap Chapter → Article → Section as fast as you can.</li>
        <li>The clock stops when you tap the right section. Wrong taps show red.</li>
        <li>Your best time per section is saved. Ghost of your last run shows up next time.</li>
      </ol>
      <h2>Try one from your lessons</h2>
      <div class="list">${sample.map(q => `
        <a class="item" href="#/race/go?q=${encodeURIComponent(q.fullRef)}"><div class="ico">⏱️</div><div class="grow">
        <div class="t">${esc(q.prompt.slice(0, 90))}</div>
        <div class="s">${esc(q.section)} · best ${RACE_BEST.get(q.section) ? fmtMs(RACE_BEST.get(q.section)) : '—'}</div></div></a>`).join('')}</div>`;
    return;
  }

  if (mode === 'browse' && !chNum) {
    app.innerHTML = `<a href="#/race" class="dim">← Race</a><h1>Pick a chapter</h1>
      <div class="list">${Object.entries(window.CODE_TREE).map(([n, c]) => `
        <a class="item" href="#/race/browse/${n}"><div class="ico">${n}</div><div class="grow">
        <div class="t">${esc(c.title)}</div>
        <div class="s">${Object.keys(c.articles).length} articles</div></div></a>`).join('')}</div>`;
    return;
  }
  if (mode === 'browse' && chNum && !artNum) {
    const ch = window.CODE_TREE[chNum]; if (!ch) return views.race(['browse']);
    app.innerHTML = `<a href="#/race/browse" class="dim">← Chapters</a><h1>${esc(ch.title)}</h1>
      <div class="grid2">${Object.entries(ch.articles).map(([a, secs]) => `
        <a class="btn small" href="#/race/browse/${chNum}/${a}">Art ${a} (${secs.length})</a>`).join('')}</div>`;
    return;
  }
  if (mode === 'browse' && chNum && artNum) {
    const ch = window.CODE_TREE[chNum]; const secs = ch?.articles?.[artNum] || [];
    app.innerHTML = `<a href="#/race/browse/${chNum}" class="dim">← ${esc(ch.title)}</a><h1>Article ${esc(artNum)}</h1>
      <p class="dim small">Pick a section to race to.</p>
      <div class="list">${secs.map(s => `
        <a class="item" href="#/race/go?sec=${encodeURIComponent(s)}"><div class="ico">⏱️</div><div class="grow">
        <div class="t">${esc(s)}</div>
        <div class="s">best ${RACE_BEST.get(s) ? fmtMs(RACE_BEST.get(s)) : '—'}</div></div></a>`).join('')}</div>`;
    return;
  }

  // mode === 'go'
  const params = new URLSearchParams(location.hash.split('?')[1] || '');
  let targetRef = params.get('q') || params.get('sec');
  let prompt = '';
  if (!targetRef) {
    // Random pick from the question bank
    const bank = RACE_BANK();
    const q = pick1(bank); targetRef = q.fullRef; prompt = q.prompt;
  } else {
    // Find a lesson question matching this ref, else make a generic prompt
    const q = QUESTIONS.find(x => x.r === targetRef);
    prompt = q ? q.q : `Where is ${targetRef} in the 2026 NEC?`;
  }
  const mSec = /^(\d{2,3})\.(\d{1,3})/.exec(targetRef);
  const targetSection = mSec ? mSec[0] : targetRef;
  const targetArticle = mSec ? mSec[1] : '';
  // Which chapter?
  let targetCh = null;
  for (const [n, c] of Object.entries(window.CODE_TREE)) if (c.articles[targetArticle]) targetCh = n;
  if (!targetCh) {
    app.innerHTML = `<a href="#/race" class="dim">← Race</a><h1>Can't race ${esc(targetRef)}</h1><p>That section isn't on the chapter tree. <a href="#/race">Pick another</a>.</p>`;
    return;
  }

  const startTs = performance.now();
  const state = { step: 'chapter', selCh: null, selArt: null, wrong: new Set(), timer: null };
  const tickEl = () => $('#raceTimer');
  const render = () => {
    const elapsed = performance.now() - startTs;
    const ghost = RACE_RUNS.lastFor(targetSection);
    const pb = RACE_BEST.get(targetSection);
    const header = `<div class="row">
        <a href="#/race" class="dim grow">← Race</a>
        <span id="raceTimer" class="timer" style="color:var(--accent)">${fmtMs(elapsed)}</span></div>
      <div class="q" style="margin-top:4px">${esc(prompt)}</div>
      <div class="dim small">Target: <b>${esc(targetSection)}</b>${ghost ? ` · ghost ${fmtMs(ghost)}` : ''}${pb ? ` · your best ${fmtMs(pb)}` : ''}</div>`;

    if (state.step === 'chapter') {
      app.innerHTML = header + `<h3>Step 1 — Tap the Chapter</h3>
        <div class="grid2">${Object.entries(window.CODE_TREE).map(([n, c]) => {
          const bad = state.wrong.has('c' + n) ? 'match-bad' : '';
          return `<button class="btn ${bad}" data-ch="${n}">${n}. ${esc(c.title.replace('Chapter ' + n + ' — ', ''))}</button>`;
        }).join('')}</div>`;
      app.querySelectorAll('[data-ch]').forEach(b => b.onclick = () => {
        const n = b.dataset.ch;
        if (n !== targetCh) { state.wrong.add('c' + n); render(); return; }
        state.selCh = n; state.step = 'article'; render();
      });
    } else if (state.step === 'article') {
      const ch = window.CODE_TREE[state.selCh];
      app.innerHTML = header + `<h3>Step 2 — Tap the Article in Chapter ${state.selCh}</h3>
        <div class="grid2">${Object.keys(ch.articles).map(a => {
          const bad = state.wrong.has('a' + a) ? 'match-bad' : '';
          return `<button class="btn small ${bad}" data-art="${a}">Art ${a}</button>`;
        }).join('')}</div>
        <button class="btn" id="back">← Back to chapters</button>`;
      $('#back').onclick = () => { state.step = 'chapter'; state.selCh = null; render(); };
      app.querySelectorAll('[data-art]').forEach(b => b.onclick = () => {
        const a = b.dataset.art;
        if (a !== targetArticle) { state.wrong.add('a' + a); render(); return; }
        state.selArt = a; state.step = 'section'; render();
      });
    } else if (state.step === 'section') {
      const secs = window.CODE_TREE[state.selCh].articles[state.selArt];
      app.innerHTML = header + `<h3>Step 3 — Tap the Section in Article ${state.selArt}</h3>
        <div class="grid2">${secs.map(s => {
          const bad = state.wrong.has('s' + s) ? 'match-bad' : '';
          return `<button class="btn small ${bad}" data-sec="${s}">${s}</button>`;
        }).join('')}</div>
        <button class="btn" id="back">← Back to articles</button>`;
      $('#back').onclick = () => { state.step = 'article'; state.selArt = null; render(); };
      app.querySelectorAll('[data-sec]').forEach(b => b.onclick = () => {
        const s = b.dataset.sec;
        if (s !== targetSection) { state.wrong.add('s' + s); render(); return; }
        clearInterval(state.timer);
        const ms = performance.now() - startTs;
        const isPB = RACE_BEST.set(targetSection, ms);
        const beatGhost = ghost => ghost > 0 && ms < ghost;
        const ghost = RACE_RUNS.lastFor(targetSection);
        RACE_RUNS.push(targetSection, ms);
        const [rank, color] = rateMs(ms);
        const wrong = state.wrong.size;
        app.innerHTML = header + `<div class="card" style="text-align:center">
            <div class="out" style="color:${color};font-size:28px">${rank}</div>
            <div class="out" style="font-size:40px;margin:8px 0">${fmtMs(ms)}</div>
            <div class="dim">Section: <b>${esc(targetSection)}</b></div>
            ${wrong ? `<div class="small" style="color:var(--bad)">${wrong} wrong tap${wrong === 1 ? '' : 's'}</div>` : '<div class="small" style="color:var(--good)">Clean run — no wrong taps</div>'}
            ${isPB ? '<div style="color:var(--good);font-weight:700;margin-top:6px">⭐ New personal best</div>' : ''}
            ${ghost && beatGhost(ghost) ? `<div style="color:var(--link)">👻 Beat your ghost (${fmtMs(ghost)})</div>` : ''}
          </div>
          <button class="ref" data-ref="${esc(targetRef)}">Read ${esc(targetRef)} in the book</button>
          <a class="btn primary" href="#/race/go">Race another →</a>
          <a class="btn" href="#/race">Back to Race</a>`;
      });
    }
    // Keep the timer updating
    if (state.step !== 'section' || true) {
      const el = tickEl(); if (el) el.textContent = fmtMs(performance.now() - startTs);
    }
  };
  state.timer = setInterval(() => { const el = tickEl(); if (!document.contains(el)) return clearInterval(state.timer); el.textContent = fmtMs(performance.now() - startTs); }, 100);
  render();
};

/* ---------- code book ---------- */
views.book = async (_, qs) => {
  await loadBook();
  if (!book) {
    app.innerHTML = `<h1>Code Book</h1>
      <div class="card"><b>Import your book (one time)</b>
      <p class="small">Your NEC stays private: it's loaded from your own book file into this phone's storage only. It's never on the website.</p>
      <ol class="small"><li>Get the file <b>NEC-2026-book.necbook</b> onto this iPhone (AirDrop it, or save it to the Files app).</li>
      <li>Tap the button below and pick that file.</li><li>Wait about a minute and keep the app open.</li></ol>
      <label class="btn primary" style="position:relative">Choose book file…<input type="file" id="bf" style="position:absolute;inset:0;opacity:0"></label>
      <div id="imp" class="dim"></div></div>
      <p class="dim small">Until then, every section number in the lessons is still worth looking up in your printed book — finding things fast is the open-book skill the exam tests.</p>`;
    $('#bf').addEventListener('change', async e => {
      const f = e.target.files[0]; if (!f) return;
      const out = $('#imp');
      try {
        await importFile(f, p => { out.textContent = `Importing… ${Math.round(p * 100)}%`; });
        out.textContent = 'Done ✓'; route();
      } catch (err) { out.innerHTML = `<span style="color:var(--bad)">Import failed: ${esc(err.message)}</span>`; }
    });
    return;
  }
  const q = qs.get('q') || '';
  app.innerHTML = `<h1>Code Book</h1><p class="dim small">${esc(book.title)} · ${book.n} pages · on this phone only</p>
    <label for="go">Go to a section, table, or article</label>
    <form id="gof" class="row"><input id="go" placeholder="358.30   Table 310.16   Art 250   Table 4" autocomplete="off" autocapitalize="off" class="grow"><button class="btn small">Go</button></form>
    <label for="sq">Search words</label>
    <form id="sf" class="row"><input id="sq" value="${esc(q)}" placeholder="e.g. ceiling grid" autocomplete="off" class="grow"><button class="btn small">Search</button></form>
    <div id="res"></div>
    <h2>Jump to</h2>
    <div class="grid2">${[['Art 90', 'Intro (90)'], ['Art 100', 'Definitions (100)'], ['Art 110', 'General (110)'], ['Art 300', 'Wiring methods (300)'],
      ['Table 310.16', 'Ampacity 310.16'], ['Art 314', 'Boxes (314)'], ['Art 250', 'Grounding (250)'], ['Ch9 Table 1', 'Chapter 9 tables']]
      .map(([r, t]) => `<button class="btn small ref" style="width:100%" data-ref="${r}">${t}</button>`).join('')}</div>`;
  $('#gof').addEventListener('submit', e => { e.preventDefault(); const v = $('#go').value.trim(); if (v) openRef(v); });
  $('#sf').addEventListener('submit', e => { e.preventDefault(); location.hash = '#/book?q=' + encodeURIComponent($('#sq').value.trim()); });
  if (q) search(q);
};
function search(q) {
  const needle = q.toLowerCase().replace(/\s+/g, ' '), hits = [];
  for (let p = 0; p < book.n && hits.length < 60; p++) {
    const t = book.text[p].replace(/\s+/g, ' '), low = t.toLowerCase(); // phrases can wrap lines
    let at = low.indexOf(needle);
    while (at >= 0 && hits.length < 60) {
      hits.push({ p, s: t.slice(Math.max(0, at - 70), at), m: t.slice(at, at + q.length), e: t.slice(at + q.length, at + q.length + 90) });
      at = low.indexOf(needle, at + 300);
    }
  }
  $('#res').innerHTML = `<p class="dim small">${hits.length >= 60 ? '60+' : hits.length} matches</p>` + hits.map(h =>
    `<a class="hit" href="#/page/${h.p}/0/0"><b>Page ${h.p + 1}</b><div class="small">…${esc(h.s)}<mark>${esc(h.m)}</mark>${esc(h.e)}…</div></a>`).join('');
}

views.page = async ([p, y, c, label]) => {
  await loadBook();
  if (!book) return views.book([], new URLSearchParams());
  p = Math.max(0, Math.min(book.n - 1, +p || 0));
  const zoom = store.get('zoom', 200); // 200% = one column fills a phone screen
  app.innerHTML = `<div class="pager"><button class="btn small" onclick="history.back()">←</button>
      <span class="grow dim small" style="text-align:center">${label ? esc(label) + ' · ' : ''}p. ${p + 1}</span>
      <button class="btn small" id="zm">${zoom}%</button>
      <a class="btn small" href="#/page/${p - 1}/0/0">‹</a><a class="btn small" href="#/page/${p + 1}/0/0">›</a></div>
    <div class="pagewrap"><img id="pg" alt="Code book page ${p + 1}" style="width:${zoom}%"></div>
    <div class="grid2" style="margin-top:8px"><a class="btn" href="#/page/${p - 1}/0/0">‹ Prev page</a><a class="btn" href="#/page/${p + 1}/0/0">Next page ›</a></div>`;
  $('#zm').addEventListener('click', () => {
    const z = { 200: 100, 100: 150, 150: 200 }[store.get('zoom', 200)] || 200;
    store.set('zoom', z); $('#pg').style.width = z + '%'; $('#zm').textContent = z + '%';
  });
  const blob = await DB.get('pages', p), img = $('#pg');
  if (!blob || !img) return;
  img.onload = () => {
    URL.revokeObjectURL(img.src);
    const wrap = img.parentNode; wrap.scrollLeft = +c ? wrap.scrollWidth : 0;
    window.scrollTo(0, img.getBoundingClientRect().top + scrollY + img.offsetHeight * (+y || 0) - 70);
  };
  img.src = URL.createObjectURL(blob);
};

/* ---------- tools ---------- */
const frac = x => { // inches -> nearest 1/16 as 12 3/8"
  const s = x < 0 ? '-' : ''; x = Math.abs(x);
  let w = Math.floor(x), n = Math.round((x - w) * 16), d = 16;
  if (n === 16) { w++; n = 0; }
  while (n && n % 2 === 0) { n /= 2; d /= 2; }
  return s + (w || !n ? w : '') + (n ? `${w ? ' ' : ''}${n}/${d}` : '') + '"';
};
const BEND = { 10: [6, 1 / 16], 22.5: [2.6, 3 / 16], 30: [2, 1 / 4], 45: [1.4, 3 / 8], 60: [1.2, 1 / 2] };
const TAKEUP = { '1/2" EMT': 5, '3/4" EMT': 6, '1" EMT': 8, '1-1/4" EMT': 11 };
const BOXES = [['4" round/oct × 1-1/4"', 12.5], ['4" round/oct × 1-1/2"', 15.5], ['4" round/oct × 2-1/8"', 21.5],
  ['4" square × 1-1/4"', 18.0], ['4" square × 1-1/2"', 21.0], ['4" square × 2-1/8"', 30.3],
  ['4-11/16" sq × 1-1/4"', 25.5], ['4-11/16" sq × 1-1/2"', 29.5], ['4-11/16" sq × 2-1/8"', 42.0],
  ['3×2×2" device', 10.0], ['3×2×2-1/2" device', 12.5], ['3×2×3-1/2" device', 18.0], ['4×2-1/8×1-7/8" device (handy)', 13.0],
  ['FS single gang', 13.5], ['FD single gang', 18.0]];
const VOL = { 18: 1.5, 16: 1.75, 14: 2, 12: 2.25, 10: 2.5, 8: 3, 6: 5 }; // Table 314.16(B)(4), in³ per conductor

views.tools = ([which]) => {
  if (which === 'bend') return bendTool();
  if (which === 'box') return boxTool();
  if (which === 'pack') return packTool();
  app.innerHTML = `<h1>Tools</h1>
    <div class="list">
      <a class="item" href="#/tools/bend"><div class="ico">↪️</div><div class="grow"><div class="t">Bending calculator</div><div class="s">Offsets, rolling offsets, 3-point saddles, 90° stubs</div></div></a>
      <a class="item" href="#/tools/box"><div class="ico">📦</div><div class="grow"><div class="t">Box fill calculator</div><div class="s">Will it fit? 314.16</div></div></a>
      <a class="item" href="#/tools/pack"><div class="ico">🏢</div><div class="grow"><div class="t">Company pack</div><div class="s">${pack ? esc(pack.title) + ' · imported' : 'Import your private company policies'}</div></div></a>
      <a class="item" href="#/progress"><div class="ico">📊</div><div class="grow"><div class="t">My progress</div><div class="s">Scores, streak, reset</div></div></a>
    </div>`;
};
function packTool() {
  app.innerHTML = `<a href="#/tools" class="dim">← Tools</a><h1>Company pack</h1>
    <p class="small dim">A company pack adds your employer's policies, lessons, and quizzes. Like your code book, it's loaded from a file on this phone and stored only here. It's never on the website.</p>
    ${pack ? `<div class="card"><b>${esc(pack.title)}</b><div class="small dim">${pack.modules.length} sections · ${Object.keys(pack.docs).length} policies</div>
      <a class="btn" href="#/learn">Open lessons</a><button class="btn" id="rm" style="color:var(--bad)">Remove pack from this phone</button></div>` : ''}
    <label class="btn primary" style="position:relative">${pack ? 'Replace with a newer pack…' : 'Choose pack file (.necpack)…'}<input type="file" id="pf" style="position:absolute;inset:0;opacity:0"></label>
    <div id="imp" class="dim"></div>`;
  $('#pf').addEventListener('change', async e => {
    const f = e.target.files[0]; if (!f) return;
    try { $('#imp').textContent = 'Importing…'; await importFile(f, () => {}); }
    catch (err) { $('#imp').innerHTML = `<span style="color:var(--bad)">Import failed: ${esc(err.message)}</span>`; }
  });
  $('#rm')?.addEventListener('click', async () => {
    if (!confirm('Remove the company pack (policies, lessons, quizzes) from this phone?')) return;
    await DB.put('meta', [['pack', null]]); location.reload();
  });
}

views.doc = ([id]) => {
  const d = pack?.docs?.[id];
  if (!d) { app.innerHTML = `<h1>Policy not available</h1><p>Import your company pack first.</p><a class="btn" href="#/tools/pack">Company pack</a>`; return; }
  app.innerHTML = `<button class="btn small" onclick="history.back()">← Back</button>
    <h1>${esc(d.title)}</h1><p class="dim small">${esc(pack.title)} · full policy text, exactly as written</p>
    ${(d.images || []).map(src => `<img class="packimg" src="${src}" alt="">`).join('')}
    <div class="doctext">${esc(d.text)}</div>`;
};

function bendTool() {
  app.innerHTML = `<a href="#/tools" class="dim">← Tools</a><h1>Bending calculator</h1>
    <label>What are you bending?</label>
    <select id="k"><option value="off">Offset</option><option value="roll">Rolling offset</option><option value="sad">3-point saddle</option><option value="stub">90° stub-up</option></select>
    <div id="f"></div><div class="card"><div id="o" class="out"></div><div id="n" class="small dim"></div></div>
    <p class="small dim">Uses the field multipliers on most hand benders. Always check your own bender's marks — brands differ a little. See the Pipe Bending lessons for the why.</p>`;
  const fields = {
    off: `<label>Offset depth (inches)</label><input id="d" type="number" inputmode="decimal" value="6">
          <label>Bend angle</label><select id="a">${Object.keys(BEND).map(a => `<option ${a == 30 ? 'selected' : ''}>${a}</option>`).join('')}</select>
          <label>Distance from pipe end to obstruction (optional)</label><input id="x" type="number" inputmode="decimal" placeholder="inches">`,
    roll: `<label>Rise (inches)</label><input id="r" type="number" inputmode="decimal" value="8">
           <label>Roll / sideways (inches)</label><input id="s" type="number" inputmode="decimal" value="6">
           <label>Bend angle</label><select id="a">${Object.keys(BEND).map(a => `<option ${a == 30 ? 'selected' : ''}>${a}</option>`).join('')}</select>`,
    sad: `<label>Obstruction height (inches)</label><input id="d" type="number" inputmode="decimal" value="2">
          <label>Distance from pipe end to center of obstruction (inches)</label><input id="x" type="number" inputmode="decimal" value="30">`,
    stub: `<label>Stub height wanted (inches, to back of the 90)</label><input id="d" type="number" inputmode="decimal" value="12">
           <label>Bender</label><select id="b">${Object.keys(TAKEUP).map(b => `<option>${b}</option>`).join('')}</select>`
  };
  const calc = () => {
    const k = $('#k').value, v = id => parseFloat($('#' + id)?.value), o = $('#o'), n = $('#n');
    if (k === 'off' || k === 'roll') {
      const depth = k === 'roll' ? Math.hypot(v('r'), v('s')) : v('d'), [mult, sh] = BEND[$('#a').value];
      if (!(depth > 0)) { o.textContent = '—'; n.textContent = ''; return; }
      const space = depth * mult, shrink = depth * sh;
      o.innerHTML = `${k === 'roll' ? `True offset: ${frac(depth)}<br>` : ''}Marks ${frac(space)} apart<br>Shrink ${frac(shrink)}`;
      n.innerHTML = v('x') > 0 ? `First mark at <b>${frac(v('x') + shrink)}</b> from the end (obstruction distance + shrink), second mark ${frac(space)} past it.`
        : `Multiplier ${mult} × ${frac(depth)} depth. Shrink ${frac(sh)} per inch of depth.`;
    } else if (k === 'sad') {
      const h = v('d'), x = v('x');
      if (!(h > 0)) { o.textContent = '—'; return; }
      const c = (x || 0) + h * 3 / 16, side = h * 2.5;
      o.innerHTML = `Center mark ${frac(c)}<br>Outer marks ±${frac(side)}`;
      n.innerHTML = `45° at the center mark, 22½° at each outer mark. Center mark moved ahead ${frac(h * 3 / 16)} for shrink (3/16" per inch of height); outer marks are 2½ × height from center.`;
    } else {
      const d = v('d'), t = TAKEUP[$('#b').value];
      if (!(d > t)) { o.textContent = `Stub must be over ${t}"`; return; }
      o.innerHTML = `Mark at ${frac(d - t)}`;
      n.innerHTML = `Take-up (deduct) for ${$('#b').value} is ${t}". Put the bender's arrow on the mark, stub pointing back toward the end you measured from.`;
    }
  };
  const setK = () => { $('#f').innerHTML = fields[$('#k').value]; $('#f').oninput = calc; $('#f').onchange = calc; calc(); };
  $('#k').addEventListener('change', setK); setK();
}
function boxTool() {
  const sizes = Object.keys(VOL).sort((a, b) => b - a);
  app.innerHTML = `<a href="#/tools" class="dim">← Tools</a><h1>Box fill</h1>
    <p class="small dim">Counting rules are in [[314.16(B)]]; volumes per conductor in [[Table 314.16(B)(4)]]; standard box sizes in [[Table 314.16(A)]].</p>
    <label>Insulated conductors in the box, by size</label>
    <div class="grid2">${sizes.map(s => `<div><label>#${s} AWG</label><input type="number" inputmode="numeric" min="0" data-c="${s}" placeholder="0"></div>`).join('')}</div>
    <label>Devices (switches/receptacles on a yoke)</label><input id="dev" type="number" inputmode="numeric" min="0" placeholder="0">
    <label>Internal cable clamps?</label><select id="cl"><option value="0">No</option><option value="1">Yes (any number)</option></select>
    <label>Luminaire studs / hickeys</label><input id="st" type="number" inputmode="numeric" min="0" placeholder="0">
    <label>Equipment grounding conductors (green/bare)</label><input id="eg" type="number" inputmode="numeric" min="0" placeholder="0">
    <label>Box</label><select id="bx">${BOXES.map(([n, v]) => `<option value="${v}">${n} — ${v} in³</option>`).join('')}<option value="x">Other (marked volume)</option></select>
    <input id="bv" type="number" inputmode="decimal" placeholder="Marked volume, in³" style="display:none">
    <div class="card"><div id="o" class="out"></div><div id="n" class="small"></div></div>`;
  app.innerHTML = refs(app.innerHTML);
  const calc = () => {
    const num = el => Math.max(0, parseInt(el?.value) || 0);
    let units = [], big = 0;
    app.querySelectorAll('[data-c]').forEach(el => { const n = num(el), s = +el.dataset.c; if (n) { units.push([n, s, `${n} × #${s}`]); big = big ? Math.min(big, s) : s; } });
    const dev = num($('#dev')), cl = +$('#cl').value, st = num($('#st')), eg = num($('#eg'));
    if (!big && (dev || cl || st || eg)) big = 14;
    let vol = units.reduce((a, [n, s]) => a + n * VOL[s], 0), lines = units.map(([n, s, t]) => `${t} = ${(n * VOL[s]).toFixed(2)}`);
    const add = (count, what) => { if (count) { vol += count * VOL[big]; lines.push(`${what} = ${count} × ${VOL[big]} = ${(count * VOL[big]).toFixed(2)}`); } };
    add(dev * 2, `${dev} device(s), 2 each, sized to largest wire`);
    add(cl, 'Clamps (1 total)');
    add(st, 'Studs/hickeys (1 each)');
    if (eg) add(eg > 4 ? 1 + (eg - 4) / 4 : 1, `EGCs (1 for up to 4, +¼ each over 4)`);
    $('#bv').style.display = $('#bx').value === 'x' ? '' : 'none';
    const box = $('#bx').value === 'x' ? parseFloat($('#bv').value) : +$('#bx').value;
    $('#o').innerHTML = vol ? `Need ${vol.toFixed(2)} in³` + (box ? `<br><span style="color:${vol <= box ? 'var(--good)' : 'var(--bad)'}">${vol <= box ? '✓ Fits' : '✗ Too small'} (${box} in³)</span>` : '') : 'Enter what goes in the box';
    $('#n').innerHTML = lines.join('<br>');
  };
  app.oninput = calc; app.onchange = calc; calc();
}

views.progress = () => {
  const seen = Object.keys(prog.q).length, n = Object.values(prog.q).reduce((a, s) => a + s.n, 0), r = Object.values(prog.q).reduce((a, s) => a + s.r, 0);
  app.innerHTML = `<a href="#/tools" class="dim">← Tools</a><h1>My progress</h1>
    <div class="card"><div class="out">🔥 ${streak()} day streak</div>
    <p>${seen}/${QUESTIONS.length} questions seen · ${n ? Math.round(r / n * 100) : 0}% right overall</p></div>
    ${MODULES.map(m => { const s = moduleStats(m), qs = (m.questions || []).map(q => prog.q[q.id]).filter(Boolean);
      const a = qs.reduce((x, s) => x + s.n, 0), b = qs.reduce((x, s) => x + s.r, 0);
      return `<div class="card"><b>${m.icon} ${esc(m.title)}</b><div class="small dim">${s.done}/${s.total} lessons · ${a ? Math.round(b / a * 100) + '% right' : 'no answers yet'}</div><div class="bar"><i style="width:${s.pct}%"></i></div></div>`; }).join('')}
    <h2>Backup</h2><p class="small dim">Progress is saved on this phone. Copy a backup now and then (paste it in Notes).</p>
    <button class="btn" id="cp">Copy backup</button>
    <button class="btn" id="rs">Restore from backup</button>
    <button class="btn" id="wipe" style="color:var(--bad)">Reset all progress</button>`;
  $('#cp').onclick = async () => { try { await navigator.clipboard.writeText(JSON.stringify(prog)); $('#cp').textContent = 'Copied ✓'; } catch { sheet(`<p>Copy this:</p><textarea style="width:100%;height:160px">${esc(JSON.stringify(prog))}</textarea>`); } };
  $('#rs').onclick = () => { const t = prompt('Paste your backup:'); if (!t) return; try { Object.assign(prog, JSON.parse(t)); save(); route(); } catch { alert("That backup didn't read right."); } };
  $('#wipe').onclick = () => { if (confirm('Erase all lesson progress and quiz history?')) { prog.done = {}; prog.q = {}; prog.days = {}; save(); route(); } };
};

loadPack().then(route);
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  const had = !!navigator.serviceWorker.controller;  // reload once when a new version takes over, so it shows right away
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (had) location.reload(); });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => r.update());
}
