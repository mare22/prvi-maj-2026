/* Prvi Maj 2026 — Tara / Zaovine
   Čuva stanje u localStorage. Bez backend-a. */

const STORAGE_KEY = 'prvi-maj-2026:v1';
const TRIP_START_ISO = '2026-05-01T06:00:00+02:00';

const DEFAULT_DATA = {
  place: "Konak Mandića avlija",
  place_desc: "Zaovine, Tara. Imaju tanjiraču, gril za prase i kotlić. Dolazak najavljen između 9 i 11h.",
  shopping: "Metro → Podrum pića → Aman / Papuk / Mandić. Meso i ostala sranja. Kiflice (Nina) idu u frižider sa patronama.",

  transport: [
    { car: "🚙 Honda", plan: "06:00 — Đura + Nina\n06:20 — Ivana" },
    { car: "🚗 Kanta (Peugeot)", plan: "06:00 — Coa (NBGD)\n06:15 — Mane" },
    { car: "🚐 Kinez — svojim kolima", plan: "Ide ranije u Čačak po prase, stiže direkt na Taru" },
  ],

  meals: [
    { day: "1. maj", rows: [
      { label: "Doručak", val: "Usput, lagano" },
      { label: "Ručak",   val: "🐷 PRASE NA RAŽNJU" },
      { label: "Veče",    val: "🍖 Roštilj dok se prase peče" },
    ]},
    { day: "2. maj", rows: [
      { label: "Doručak", val: "🥐 Ninine kiflice + meze Trajković (pečenica, vrat, kulen, paprika u pavlaci)" },
      { label: "Ručak",   val: "🍲 Coina čorba (kotlić) + mladi krompirići" },
      { label: "Veče",    val: "🔥 Roštilj NOĆU — obavezno" },
    ]},
    { day: "3. maj", rows: [
      { label: "Doručak", val: "🥧 Smrznuta pita / peciva iz rerne" },
      { label: "Pokupiti se", val: "Lagano se dižemo, pakujemo i pravac BG" },
    ]},
  ],

  lists: {
    oprema: {
      emoji: "🛠️",
      title: "Oprema",
      items: [
        "Sekač za prase", "Produžni kabal", "Nož oštar", "Ražanj + motor",
        "Daska za sečenje", "Zvučnik (Mane)", "Jednokratni ovali", "Drva",
        "Ćumur", "Hepo kocke", "Ubrusi", "Toalet papir", "Kese za đubre",
        "Frižider + patrone (za kiflice)",
      ],
    },
    namirnice: {
      emoji: "🛒",
      title: "Namirnice",
      items: [
        "So, biber, Vegeta", "Krompiri (2–3 kg mladi)", "Svinjska mast",
        "Kafa", "Tompusi", "Kisela voda", "Sok Koca", "Soda voda",
        "Smrznuta pita / peciva", "Ninine kiflice (2 kg)",
        "Meze Trajković", "Prase (Kinez, Čačak)", "Meso za roštilj",
      ],
    },
    pice: {
      emoji: "🍺",
      title: "Piće",
      items: [
        "Orfelin vino paket", "Pivo — gajba #1", "Pivo — gajba #2",
        "Pivo — gajba #3", "Pivo — gajba #4", "Pivo — gajba #5",
        "Rakija",
      ],
    },
    corba: {
      emoji: "🍲",
      title: "Čorba (x2)",
      items: [
        "3 šargarepe", "1/2 celera", "2 crna luka", "500 g teletine",
        "Pavlaka", "Žumance", "Peršun", "Ulje",
      ],
    },
    zabava: {
      emoji: "🎲",
      title: "Zabava",
      items: [
        "Catan (obavezno)", "Maretov profi poker set",
        "Lopta za mini fudbal", "Frizbi", "Badminton",
      ],
    },
  },

  // checkbox state, keyed by "listKey:itemText"
  checked: {},

  ekipa: [
    { name: "Aki",   color: "#2F5D3A" },
    { name: "Marko", color: "#E8743C" },
    { name: "Đura",  color: "#C6363C" },
    { name: "Mane",  color: "#22366B" },
    { name: "Coa",   color: "#F5C242" },
    { name: "Kinez", color: "#8B4A2B" },
    { name: "Nina",  color: "#B24CB2" },
    { name: "Ivana", color: "#3E8E87" },
  ],

  gallery: [
    { src: "assets/img/group-photo.jpg",     cap: "Ekipa ispod drveta 🌳" },
    { src: "assets/img/pig-spit-green.jpg",  cap: "Prase u pravoj zelenoj priči 🌿" },
    { src: "assets/img/pig-spit-kotlic.jpg", cap: "Prase + kotlić combo 🍲" },
    { src: "assets/img/pig-done.jpg",        cap: "Zlatno, pečeno, zasluženo 🏆" },
    { src: "assets/img/pig-prep.jpg",        cap: "Ženska ekipa sređuje prase 💪" },
    { src: "assets/img/beer-table.jpg",      cap: "Pivo pod granom 🍺" },
    { src: "assets/img/flag-pose.jpg",       cap: "Za otadžbinu 🇷🇸" },
    { src: "assets/img/pig-selfie.jpg",      cap: "Selfi s prasetom 🤳🐷" },
  ],
};

/* ---------- state ---------- */
let state = loadLocal();
let _writeTimer = null;
let _lastPushedV = state._v || 0;

function loadLocal() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return clone(DEFAULT_DATA);
    return deepMerge(clone(DEFAULT_DATA), JSON.parse(raw));
  } catch (e) {
    console.warn("loadLocal failed", e);
    return clone(DEFAULT_DATA);
  }
}
function cacheLocal() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
}
function clone(x) { return JSON.parse(JSON.stringify(x)); }
function deepMerge(base, over) {
  if (Array.isArray(over)) return over;
  if (typeof over !== 'object' || over === null) return over;
  const out = Array.isArray(base) ? [] : { ...base };
  for (const k in over) out[k] = (k in base) ? deepMerge(base[k], over[k]) : over[k];
  return out;
}

/* ---------- remote sync (JSONBin) ---------- */
const CFG = window.PRVI_MAJ_CONFIG || {};
const SYNC_ON = !!(CFG.jsonbin && CFG.jsonbin.binId && CFG.jsonbin.accessKey);

function syncBadge(cls, label) {
  const el = byId('sync-badge');
  if (!el) return;
  el.classList.remove('is-ok','is-busy','is-err','is-offline');
  if (cls) el.classList.add(cls);
  byId('sync-label').textContent = label;
}

async function remoteFetch() {
  const r = await fetch(`${CFG.jsonbin.base}/${CFG.jsonbin.binId}/latest`, {
    headers: { 'X-Access-Key': CFG.jsonbin.accessKey },
    cache: 'no-store',
  });
  if (!r.ok) throw new Error('fetch ' + r.status);
  const j = await r.json();
  return j.record;
}

async function remotePush(data) {
  const r = await fetch(`${CFG.jsonbin.base}/${CFG.jsonbin.binId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'X-Access-Key': CFG.jsonbin.accessKey,
    },
    body: JSON.stringify(data),
  });
  if (!r.ok) throw new Error('push ' + r.status);
  return r.json();
}

let _writing = false;
let _pendingWrite = false;

async function _doWrite() {
  if (_writing) { _pendingWrite = true; return; }
  _writing = true;
  syncBadge('is-busy', 'Čuvam…');
  try {
    const snap = clone(state);
    await remotePush(snap);
    _lastPushedV = snap._v;
    if (snap._v === state._v) syncBadge('is-ok', 'Sinhrono');
  } catch (e) {
    console.warn('push failed', e);
    syncBadge('is-err', 'Offline');
  } finally {
    _writing = false;
    if (_pendingWrite) {
      _pendingWrite = false;
      _doWrite();
    }
  }
}

function save() {
  state._v = (state._v || 0) + 1;
  state._updatedAt = new Date().toISOString();
  cacheLocal();
  if (!SYNC_ON) return;
  clearTimeout(_writeTimer);
  syncBadge('is-busy', 'Čuvam…');
  _writeTimer = setTimeout(() => {
    _writeTimer = null;
    _doWrite();
  }, CFG.writeDebounceMs || 600);
}

function isUserTyping() {
  const a = document.activeElement;
  if (!a) return false;
  if (a.isContentEditable) return true;
  if (a.tagName === 'TEXTAREA') return true;
  if (a.tagName === 'INPUT' && a.value && a.value.length > 0) return true;
  return false;
}

async function pullAndMerge() {
  if (!SYNC_ON) return;
  try {
    const remote = await remoteFetch();
    if (!remote || typeof remote !== 'object') return;
    const remoteV = remote._v || 0;
    const localV = state._v || 0;
    if (remoteV > localV && !_writeTimer && !_writing && !_pendingWrite && state._v <= _lastPushedV) {
      if (isUserTyping() || document.querySelector('dialog[open]')) {
        setTimeout(pullAndMerge, 1500);
        return;
      }
      state = deepMerge(clone(DEFAULT_DATA), remote);
      _lastPushedV = state._v;
      cacheLocal();
      renderAll();
      syncBadge('is-ok', 'Ažurirano');
    } else {
      syncBadge('is-ok', 'Sinhrono');
    }
  } catch (e) {
    console.warn('[sync] pull failed', e);
    syncBadge('is-err', 'Offline');
  }
}

async function initSync() {
  if (!SYNC_ON) { syncBadge('is-offline', 'Lokalno'); return; }
  syncBadge('is-busy', 'Učitavam…');
  try {
    const remote = await remoteFetch();
    if (remote && (remote._v || 0) >= (state._v || 0)) {
      state = deepMerge(clone(DEFAULT_DATA), remote);
      _lastPushedV = state._v || 0;
      cacheLocal();
      renderAll();
    }
    syncBadge('is-ok', 'Sinhrono');
  } catch (e) {
    console.warn('initial fetch failed', e);
    syncBadge('is-err', 'Offline');
  }
  setInterval(pullAndMerge, CFG.pollMs || 15000);
}

/* ---------- countdown ---------- */
function updateCountdown() {
  const target = new Date(TRIP_START_ISO).getTime();
  const now = Date.now();
  let diff = Math.max(0, target - now);
  const d = Math.floor(diff / 86400000); diff -= d*86400000;
  const h = Math.floor(diff / 3600000);  diff -= h*3600000;
  const m = Math.floor(diff / 60000);    diff -= m*60000;
  const s = Math.floor(diff / 1000);
  const pad = (n) => n.toString().padStart(2,'0');
  byId('cd-d').textContent = d;
  byId('cd-h').textContent = pad(h);
  byId('cd-m').textContent = pad(m);
  byId('cd-s').textContent = pad(s);
}
function byId(id){ return document.getElementById(id); }

/* ---------- inline edit ---------- */
const dlg = byId('edit-dialog');
const dlgInput = byId('dlg-input');
const dlgTitle = byId('dlg-title');

function openEditor(title, initial) {
  return new Promise((resolve) => {
    dlgTitle.textContent = title;
    dlgInput.value = initial || '';
    const handler = (e) => {
      dlg.removeEventListener('close', handler);
      resolve(dlg.returnValue === 'save' ? dlgInput.value.trim() : null);
    };
    dlg.addEventListener('close', handler);
    dlg.showModal();
    setTimeout(()=>dlgInput.focus(), 50);
  });
}

function bindEditables() {
  document.querySelectorAll('.editable[data-k]').forEach(el => {
    el.textContent = state[el.dataset.k] || '';
    el.addEventListener('click', async () => {
      const v = await openEditor('Izmeni', state[el.dataset.k]);
      if (v !== null && v !== '') { state[el.dataset.k] = v; save(); el.textContent = v; }
    });
  });
}

/* ---------- transport ---------- */
function renderTransport() {
  const tbody = document.querySelector('#transport-table tbody');
  tbody.innerHTML = '';
  state.transport.forEach((row, i) => {
    const tr = document.createElement('tr');
    const tdC = document.createElement('td'); tdC.textContent = row.car;
    const tdP = document.createElement('td');
    tdP.classList.add('editable');
    tdP.style.whiteSpace = 'pre-line';
    tdP.textContent = row.plan;
    tdP.addEventListener('click', async () => {
      const v = await openEditor(`Raspored — ${row.car}`, row.plan);
      if (v !== null && v !== '') { state.transport[i].plan = v; save(); tdP.textContent = v; }
    });
    tr.append(tdC, tdP);
    tbody.appendChild(tr);
  });
}

/* ---------- meals ---------- */
function renderMeals() {
  const root = byId('meals');
  root.innerHTML = '';
  state.meals.forEach((day, di) => {
    const card = document.createElement('div');
    card.className = 'meal';
    const h = document.createElement('h4'); h.textContent = day.day;
    card.appendChild(h);
    day.rows.forEach((r, ri) => {
      const row = document.createElement('div'); row.className = 'meal__row';
      const lab = document.createElement('div'); lab.className = 'meal__label'; lab.textContent = r.label;
      const val = document.createElement('div'); val.className = 'meal__val editable'; val.textContent = r.val;
      val.addEventListener('click', async () => {
        const v = await openEditor(`${day.day} — ${r.label}`, r.val);
        if (v !== null && v !== '') { state.meals[di].rows[ri].val = v; save(); val.textContent = v; }
      });
      row.append(lab, val);
      card.appendChild(row);
    });
    root.appendChild(card);
  });
}

/* ---------- tabs + lists ---------- */
function renderLists() {
  const tabs = byId('tabs');
  const lists = byId('lists');
  tabs.innerHTML = '';
  lists.innerHTML = '';

  const keys = Object.keys(state.lists);
  keys.forEach((key, idx) => {
    const L = state.lists[key];

    const btn = document.createElement('button');
    btn.className = 'tab' + (idx === 0 ? ' is-active' : '');
    btn.textContent = `${L.emoji} ${L.title}`;
    btn.dataset.target = key;
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('is-active'));
      document.querySelectorAll('.list').forEach(l => l.classList.remove('is-active'));
      btn.classList.add('is-active');
      document.querySelector(`.list[data-list="${key}"]`).classList.add('is-active');
    });
    tabs.appendChild(btn);

    const listEl = document.createElement('div');
    listEl.className = 'list' + (idx === 0 ? ' is-active' : '');
    listEl.dataset.list = key;

    L.items.forEach(item => listEl.appendChild(makeItem(key, item)));

    // add-row
    const addRow = document.createElement('div');
    addRow.className = 'add-row';
    const input = document.createElement('input');
    input.type = 'text'; input.placeholder = `Dodaj u „${L.title}”…`;
    const addBtn = document.createElement('button');
    addBtn.textContent = '+ Dodaj';
    const doAdd = () => {
      const v = input.value.trim(); if (!v) return;
      state.lists[key].items.push(v); save();
      listEl.insertBefore(makeItem(key, v), addRow);
      input.value = ''; input.focus();
      updateProgress();
    };
    addBtn.addEventListener('click', doAdd);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') doAdd(); });
    addRow.append(input, addBtn);
    listEl.appendChild(addRow);

    lists.appendChild(listEl);
  });
  updateProgress();
}

function makeItem(listKey, text) {
  const wrap = document.createElement('label');
  wrap.className = 'item';
  const key = `${listKey}:${text}`;

  const box = document.createElement('input');
  box.type = 'checkbox'; box.className = 'item__box';
  box.checked = !!state.checked[key];

  const lbl = document.createElement('span');
  lbl.className = 'item__label'; lbl.textContent = text;
  lbl.addEventListener('click', async (e) => {
    if (e.target !== lbl) return;
    // let checkbox toggle; only edit if they double-tap
  });
  // long-press / double-click to edit
  let pressTimer = null;
  const startPress = () => {
    pressTimer = setTimeout(() => editItem(listKey, text, lbl, box), 550);
  };
  const cancelPress = () => { if (pressTimer) { clearTimeout(pressTimer); pressTimer = null; } };
  lbl.addEventListener('touchstart', startPress, { passive: true });
  lbl.addEventListener('touchend', cancelPress);
  lbl.addEventListener('touchmove', cancelPress);
  lbl.addEventListener('dblclick', () => editItem(listKey, text, lbl, box));

  const del = document.createElement('button');
  del.type = 'button'; del.className = 'item__del'; del.textContent = '×';
  del.setAttribute('aria-label', 'Obriši');
  del.addEventListener('click', (e) => {
    e.preventDefault();
    const curText = lbl.textContent;
    if (!confirm(`Obrisati „${curText}” ?`)) return;
    const arr = state.lists[listKey].items;
    const i = arr.indexOf(curText);
    if (i >= 0) arr.splice(i, 1);
    delete state.checked[`${listKey}:${curText}`];
    save();
    wrap.remove();
    updateProgress();
  });

  box.addEventListener('change', () => {
    const curText = lbl.textContent;
    state.checked[`${listKey}:${curText}`] = box.checked;
    save();
    updateProgress();
    if (box.checked) {
      wrap.classList.add('is-done');
    } else {
      wrap.classList.remove('is-done');
    }
  });

  wrap.append(box, lbl, del);
  return wrap;
}

async function editItem(listKey, oldText, lbl, box) {
  const curText = lbl.textContent;
  const v = await openEditor('Izmeni stavku', curText);
  if (v === null || v === '') return;
  const arr = state.lists[listKey].items;
  const i = arr.indexOf(curText);
  if (i >= 0) arr[i] = v;
  // migrate checked state under new key
  const oldKey = `${listKey}:${curText}`;
  const newKey = `${listKey}:${v}`;
  if (state.checked[oldKey] !== undefined) {
    state.checked[newKey] = state.checked[oldKey];
    delete state.checked[oldKey];
  }
  lbl.textContent = v;
  save();
}

/* ---------- progress + confetti ---------- */
function updateProgress() {
  let total = 0, done = 0;
  Object.entries(state.lists).forEach(([k, L]) => {
    L.items.forEach(it => {
      total++;
      if (state.checked[`${k}:${it}`]) done++;
    });
  });
  const pct = total ? Math.round(done / total * 100) : 0;
  byId('progress-fill').style.width = pct + '%';
  byId('progress-text').textContent = `${done} / ${total} (${pct}%)`;
  if (total > 0 && done === total && !window._confettiFired) {
    window._confettiFired = true;
    confetti();
    setTimeout(() => { window._confettiFired = false; }, 4000);
  }
  if (done < total) window._confettiFired = false;
}

function confetti() {
  const root = byId('confetti-root');
  const colors = ['#E8743C','#C6363C','#F5C242','#2F5D3A','#22366B','#ffffff'];
  for (let i = 0; i < 120; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = Math.random() * 100 + 'vw';
    piece.style.background = colors[Math.floor(Math.random()*colors.length)];
    piece.style.animationDelay = (Math.random() * .6) + 's';
    piece.style.animationDuration = (2 + Math.random() * 2) + 's';
    piece.style.transform = `rotate(${Math.random()*360}deg)`;
    piece.style.width = (6 + Math.random()*8) + 'px';
    piece.style.height = (10 + Math.random()*14) + 'px';
    piece.style.borderRadius = Math.random() > .5 ? '2px' : '50%';
    root.appendChild(piece);
    setTimeout(()=> piece.remove(), 4200);
  }
}

/* ---------- ekipa ---------- */
function renderEkipa() {
  const ul = byId('ekipa-list');
  ul.innerHTML = '';
  state.ekipa.forEach((p, i) => {
    const li = document.createElement('li');
    const av = document.createElement('span');
    av.className = 'avatar'; av.textContent = p.name.slice(0,1).toUpperCase();
    av.style.background = p.color;
    const nm = document.createElement('span'); nm.textContent = p.name;
    const rm = document.createElement('button');
    rm.className = 'rm'; rm.textContent = '×';
    rm.setAttribute('aria-label', 'Obriši ' + p.name);
    rm.addEventListener('click', () => {
      if (!confirm(`Ukloniti ${p.name}?`)) return;
      state.ekipa.splice(i, 1); save(); renderEkipa();
    });
    li.append(av, nm, rm);
    ul.appendChild(li);
  });
}
byId('add-person').addEventListener('click', async () => {
  const v = await openEditor('Novi član ekipe', '');
  if (!v) return;
  const colors = ['#2F5D3A','#E8743C','#C6363C','#22366B','#F5C242','#8B4A2B','#B24CB2','#3E8E87'];
  state.ekipa.push({ name: v, color: colors[state.ekipa.length % colors.length] });
  save(); renderEkipa();
});

/* ---------- gallery ---------- */
function renderGallery() {
  const root = byId('gallery');
  root.innerHTML = '';
  state.gallery.forEach(g => {
    const fig = document.createElement('figure');
    const img = document.createElement('img');
    img.src = g.src; img.alt = g.cap; img.loading = 'lazy';
    const cap = document.createElement('figcaption'); cap.textContent = g.cap;
    fig.append(img, cap);
    fig.addEventListener('click', () => openLightbox(g.src, g.cap));
    root.appendChild(fig);
  });
}
function openLightbox(src, alt) {
  const lb = byId('lightbox');
  byId('lightbox-img').src = src;
  byId('lightbox-img').alt = alt;
  lb.hidden = false;
}
byId('lightbox').addEventListener('click', (e) => {
  if (e.target.id === 'lightbox' || e.target.classList.contains('lightbox__close')) {
    byId('lightbox').hidden = true;
  }
});

/* ---------- tools ---------- */
byId('export-btn').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = `prvi-maj-2026-${Date.now()}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 500);
});
byId('import-btn').addEventListener('click', () => byId('import-file').click());
byId('import-file').addEventListener('change', async (e) => {
  const f = e.target.files?.[0]; if (!f) return;
  try {
    const text = await f.text();
    const parsed = JSON.parse(text);
    state = deepMerge(clone(DEFAULT_DATA), parsed);
    save();
    renderAll();
    alert('Učitano!');
  } catch (err) {
    alert('Greška pri učitavanju: ' + err.message);
  }
});
byId('reset-btn').addEventListener('click', () => {
  if (!confirm('Vraćamo na početno stanje? Ovo menja stanje za SVE u ekipi.')) return;
  const prevV = state._v || 0;
  state = clone(DEFAULT_DATA);
  state._v = prevV; // save() will bump
  renderAll();
  save();
});

/* ---------- render all ---------- */
function renderAll() {
  bindEditables();
  renderTransport();
  renderMeals();
  renderLists();
  renderEkipa();
  renderGallery();
}

byId('year').textContent = new Date().getFullYear();

renderAll();
updateCountdown();
setInterval(updateCountdown, 1000);
initSync();
