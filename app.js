var DAYS = [
  { id: "g1", tab: "Lun", name: "Torso A", focus: "Petto/Schiena + Laterali + Avambracci", ex: [
    ["Incline Machine Press", "2×6-8", "40", "per parte · 42,5 spottati", "Fibre claveari. Discesa controllata, sfiora il petto alto."],
    ["Seated Cable Row (Pulley)", "2×6-8", "75", "", "Presa a staffe o barra dritta. Gomiti a 45-60°, chiudi le scapole."],
    ["Pec Fly Chest", "2×6-8", "55", "", "Focus fibre medie/basse. Petto aperto e scapole depresse."],
    ["Iliac Lat Pulldown", "2×8-10", "75", "", "Unilaterale al cavo. Segui la linea del gran dorsale."],
    ["Alzate Laterali al Cavo Basso dietro", "2×8-10", "25", "", "Cavo dietro la schiena, allungamento del deltoide."],
    ["Hammer Curl sbarra dritta", "2×8-10", "40", "", "Priorità avambracci: focus brachiale e brachioradiale."],
    ["Avambracci sbarra dritta dietro la schiena", "2×8-10", "80", "", "Avambracci appoggiati; fletti i polsi in alto."]
  ]},
  { id: "g2", tab: "Mar", name: "Limbs A", focus: "Bicipiti/Tricipiti + Spalle + Addominali", ex: [
    ["Preacher Curl Manubri su Scott", "2×6-8", "15", "", "Eccentrica lenta e controllata; massimo allungamento."],
    ["Push Down con Vulken singolo/doppio", "2×6-8", "20 / 40", "singolo / doppio", "Carico controllato, senza slancio."],
    ["Incline Dumbbell Curl", "2×6-8", "15", "", "Panca a 45°. Massimo allungamento in partenza."],
    ["Tricep Overhead Extension", "2×8-10", "15", "", "Cavo alto con corda; enfatizza l'allungamento del capo lungo."],
    ["Shoulder Press al Multipower", "2×6-8", "15", "", "Panca a 75-80°. Gomiti leggermente chiusi."],
    ["Reverse Pec Deck", "3×8-10", "30", "", "Guida con i gomiti; focus deltoide posteriore."],
    ["Addominali al cavo", "2-3×8-10", "80", "", "Controlla la flessione del busto."]
  ]},
  { id: "g3", tab: "Mer", name: "Legs Heavy", focus: "Gambe, sessione pesante", ex: [
    ["Squat al Multipower", "3×6-8", "25", "per parte", "Priorità quadricipiti. Profondità controllata e stabile."],
    ["Hack Squat", "3×6-8", "50", "per parte", "ROM ampio mantenendo appoggio stabile."],
    ["Leg Curl", "2×6-8", "50", "", "Ritorno controllato; evita slanci."],
    ["Stacchi Rumeni (RDL)", "2×6-8", "35", "per parte", "Bacino indietro, schiena neutra, allunga i femorali."],
    ["Calf Raise", "2×8-10", "30", "per parte", "Pausa in allungamento e contrazione completa."],
    ["Alzate Laterali al Cavo Basso dietro", "2×8-10", "25", "", "Cavo dietro la schiena, allungamento del deltoide."]
  ]},
  { id: "g4", tab: "Gio", name: "Upper Body", focus: "Petto/Schiena + Spalle + Braccia", ex: [
    ["Lat Pulldown", "2×6-8", "80", "", "Presa larga; gomiti verso i fianchi."],
    ["Chest Press Machine", "2×6-8", "100", "", "Petto aperto e scapole controllate."],
    ["Seated Cable Row (Pulley)", "2×6-8", "75", "", "Tira verso il busto, senza slancio."],
    ["Pec Fly Chest", "2×6-8", "55", "", "Focus fibre medie/basse. Petto aperto e scapole depresse."],
    ["Push Down con Vulken doppio", "2×6-8", "40", "doppio", "Carico controllato, senza slancio."],
    ["Preacher Curl Manubri su Scott", "2×6-8", "15", "", "Eccentrica controllata."],
    ["Tricep Overhead Extension", "2×8-10", "15", "", "Cavo alto con corda; focus capo lungo."],
    ["Hammer Curl sbarra dritta", "2×8-10", "40", "", "Focus brachiale e brachioradiale."],
    ["Reverse Pec Deck", "3×8-10", "30", "", "Guida con i gomiti; focus deltoide posteriore."],
    ["Shoulder Press al Multipower", "3×6-8", "15", "", "Panca a 75-80°. Gomiti leggermente chiusi."]
  ]},
  { id: "g5", tab: "Ven", name: "Legs Light", focus: "Gambe, sessione leggera", ex: [
    ["Squat al Multipower", "3×10-12", "25", "per parte", "Seduta leggera: lascia 3-4 ripetizioni in riserva."],
    ["Leg Extension", "2×6-8", "90", "", "Controlla salita e discesa, senza slancio."],
    ["Leg Curl", "2×10-12", "50", "", "Controlla il ritorno."],
    ["Abduttori alla Macchina", "2×10-12", "60", "", "Focus gluteo medio; movimento controllato."],
    ["Adduttori alla Macchina", "2×10-12", "65", "", "Pausa breve in chiusura, senza rimbalzi."],
    ["Calf Raise", "2×10-12", "30", "per parte", "ROM completo e pausa in allungamento."],
    ["Alzate Laterali al Cavo Basso dietro", "2×8-10", "25", "", "Cavo dietro la schiena, allungamento del deltoide."],
    ["Addominali al cavo", "2-3×8-10", "80", "", "Controlla la flessione del busto."]
  ]}
];

window.addEventListener("error", function (e) {  var b = document.getElementById("errbar"); if (b) { b.hidden = false; b.textContent = "Errore: " + (e.message || "") + " (riga " + (e.lineno || "?") + ")"; } });
function setsOf(k, need) { return state.sets[k] !== undefined ? state.sets[k] : (state.done[k] ? need : 0); }
var tapId = "", tapAt = 0, tokN = 0, wantTok = {}, inSet = false;
function guardSets() {
  if (state.sets.__g) return;
  var raw0 = state.sets;
  state.sets = new Proxy(raw0, {
    get: function (o, k) { return k === "__g" ? true : o[k]; },
    set: function (o, k, v) { if (!inSet && Date.now() - tapAt < 2500) noteBug("set " + String(k) + "=" + v); o[k] = v; return true; },
    deleteProperty: function (o, k) { if (!inSet && Date.now() - tapAt < 2500) noteBug("del " + String(k)); delete o[k]; return true; }
  });
}
function noteBug(w) { try { if (!state.profile.dbg) state.profile.dbg = w + " | " + new Error().stack.split("\n").slice(2, 7).join(" < ").slice(0, 700); } catch (e) {} }
function bindTap(el, id, fn) {
  el.addEventListener("click", function (ev) {
    ev.stopPropagation();
    var t = Date.now();
    if (tapId === id && t - tapAt < 1500) return;
    tapId = id; tapAt = t; fn();
  });
}
function changeSets(d, i, delta, curNeed, curMx) {
  var k = keyOf(d, i), cur = setsOf(k, curNeed), base = state.sn[k] || curMx;
  var T = Math.max(1, Math.min(6, base + delta));
  if (T === base) return;
  state.sn[k] = T;
  if (cur > T) cur = T;
  if (cur > 0) state.sets[k] = cur;
  setProgress(d, i, cur, T);
}
function setProgress(d, i, n, need) {
  var k = keyOf(d, i), day = DAYS[d], before = setsOf(k, need), done = n >= need;
  var ts0 = (state.time[day.id] || {}).s || Date.now();
  guardSets(); inSet = true;
  if (n > 0) state.sets[k] = n; else delete state.sets[k];
  inSet = false;
  if (done) state.done[k] = true; else delete state.done[k];
  if (n > 0 && state.skip[k]) delete state.skip[k];
  try { trackDay(d, done); } catch (e1) {}
  if (n > 0) { var t2 = state.time[day.id] || (state.time[day.id] = {}); if (!t2.s) t2.s = ts0; }
  try { persist(); } catch (e2) {}
  var y = window.pageYOffset || document.documentElement.scrollTop || 0;
  renderDay(); window.scrollTo(0, y);
  requestAnimationFrame(function () { window.scrollTo(0, y); });
  checkAch();
  if (n > before) startRest(restFor(d, i));
  var tok = wantTok[k] = ++tokN;
  setTimeout(function () {
    if (wantTok[k] !== tok || (n > 0 ? n : undefined) === state.sets[k]) return;
    noteBug("annullato " + k + " voluto " + n + " trovato " + state.sets[k]);
    guardSets(); inSet = true;
    if (n > 0) state.sets[k] = n; else delete state.sets[k];
    inSet = false;
    if (n >= need) state.done[k] = true; else delete state.done[k];
    persist(); renderDay();
  }, 600);
}
var restT = null, restEnd = 0;
function restDefault(e) {
  var reps = (/(\d+)-(\d+)/.exec(e[1]) || [0, 6, 8]), hi = +reps[2], big = /Squat|Hack|Stacchi|Press Machine|Chest Press|Row|Pulldown|Shoulder Press|Leg Press/i.test(e[0]) && !/Curl|Extension|Push Down|Alzate|Pec Deck/i.test(e[0]);
  var sec = hi <= 8 ? 90 : hi <= 10 ? 75 : 60;
  if (big) sec += 30;
  if (/Calf|Alzate|Addominali|Avambracci/i.test(e[0])) sec = Math.min(sec, 60);
  return sec;
}
function restBase(d, i) { var v = state.rest[keyOf(d, i)], pr = prof().prefs.rest; return v > 0 ? v : (pr > 0 ? pr : restDefault(exAt(d, i))); }
function restFor(d, i) { var v = restBase(d, i); return state.quick && state.quick[DAYS[d].id] ? Math.min(v, 75) : v; }
function fmtRest(sec) { return Math.floor(sec / 60) + ":" + (sec % 60 < 10 ? "0" : "") + (sec % 60); }
function startRest(sec) {
  var el = document.getElementById("rest"); if (!el) return;
  restEnd = Date.now() + sec * 1000; el.hidden = false;
  clearInterval(restT);
  function tick() {
    var left = Math.round((restEnd - Date.now()) / 1000);
    if (left > 0) { el.textContent = "Recupero " + Math.floor(left / 60) + ":" + (left % 60 < 10 ? "0" : "") + (left % 60) + "  ✕"; return; }
    el.textContent = "Recupero finito  ✕";
    try { if (navigator.vibrate) navigator.vibrate([200, 100, 200]); } catch (e) {}
    clearInterval(restT);
    setTimeout(function () { if (Date.now() - restEnd >= 7000) el.hidden = true; }, 7500);
  }
  tick(); restT = setInterval(tick, 1000);
}
var DAYS0 = JSON.parse(JSON.stringify(DAYS));
var LS_KEY = "scheda-torso-limbs-v1";
var state = { loads: {}, done: {}, hist: [], rate: {}, sub: {}, time: {}, cal: {}, order: {}, rot: {}, ts: 0, skip: {}, rest: {}, sets: {}, sn: {}, reps: {}, plan: {}, profile: {}, archive: [] };
var current = 0, STATS = 5, OTHER = 6, moreSec = "c", statMode = "w", editing = false, draft = null, mapMode = "", statSec = "w";
var openNotes = {}, openMore = {};
var docRef = null, saveTimer = null, saving = false, dirty = false, remoteReady = false;

function h(tag, attrs) {
  var el = document.createElement(tag);
  for (var k in (attrs || {})) {
    if (k === "text") el.textContent = attrs[k];
    else if (k.slice(0, 2) === "on") el.addEventListener(k.slice(2), attrs[k]);
    else el.setAttribute(k, attrs[k]);
  }
  for (var i = 2; i < arguments.length; i++) if (arguments[i]) el.appendChild(arguments[i]);
  return el;
}

/* storage: this device always, shared store when the viewer has it */
/* older saves were keyed by row number: carry them over to the exercise name */
var LEGACY = {
  g1: ["Incline Machine Press", "Seated Cable Row (Pulley)", "Pec Fly Chest", "Iliac Lat Pulldown", "Alzate Laterali al Cavo Basso dietro", "Hammer Curl sbarra dritta", "Avambracci sbarra dritta dietro la schiena"],
  g2: ["Preacher Curl Manubri su Scott", "Push Down con Vulken singolo/doppio", "Incline Dumbbell Curl", "Tricep Overhead Extension", "Addominali al cavo"],
  g3: ["Squat al Multipower", "Hack Squat", "Leg Curl", "Stacchi Rumeni (RDL)", "Calf Raise"],
  g4: ["Chest Press Machine", "Seated Cable Row (Pulley)", "Lat Pulldown", "Alzate Laterali al Cavo Basso dietro", "Preacher Curl Manubri su Scott", "Tricep Overhead Extension", "Shoulder Press al Multipower", "Reverse Pec Deck", "Hammer Curl sbarra dritta", "Avambracci sbarra dritta dietro la schiena"],
  g5: ["Squat al Multipower", "Leg Extension", "Leg Curl", "Abduttori alla Macchina", "Adduttori alla Macchina", "Calf Raise", "Addominali al cavo"]
};
function migrate() {
  var changed = false;
  ["loads", "done"].forEach(function (part) {
    Object.keys(state[part]).forEach(function (k) {
      var m = /^(g\d)-(\d+)$/.exec(k);
      if (!m || !LEGACY[m[1]]) return;
      var nm = LEGACY[m[1]][+m[2]], nk = m[1] + "-" + nm;
      if (nm && !(nk in state[part])) state[part][nk] = state[part][k];
      delete state[part][k]; changed = true;
    });
  });
  return changed;
}
try { var raw = localStorage.getItem(LS_KEY); if (raw) { var p = JSON.parse(raw); state.loads = p.loads || {}; state.done = p.done || {}; state.hist = Array.isArray(p.hist) ? p.hist : []; state.rate = p.rate || {}; state.sub = p.sub || {}; state.time = p.time || {}; state.cal = p.cal || {}; state.order = p.order || {}; state.rot = p.rot || {}; state.ts = p.ts || 0; state.skip = p.skip || {}; state.rest = p.rest || {}; state.sets = p.sets || {}; state.sn = p.sn || {}; state.reps = p.reps || {}; state.plan = p.plan || {}; state.profile = p.profile || {}; state.archive = Array.isArray(p.archive) ? p.archive : []; state.feel = p.feel || {}; state.fav = p.fav || {}; state.quick = p.quick || {}; state.body = p.body || {}; } } catch (e) {}
if (!state.skip) state.skip = {};
if (!state.rest) state.rest = {};
if (!state.sets) state.sets = {};
if (!state.sn) state.sn = {};
if (!state.reps) state.reps = {};
if (!state.plan) state.plan = {};
if (!state.profile) state.profile = {};
if (!Array.isArray(state.archive)) state.archive = [];
if (!state.feel || typeof state.feel !== "object") state.feel = {};
if (!state.fav || typeof state.fav !== "object") state.fav = {};
if (!state.quick || typeof state.quick !== "object") state.quick = {};
if (!state.body || typeof state.body !== "object") state.body = {};
if (!Array.isArray(state.body.w)) state.body.w = [];
if (!Array.isArray(state.body.m)) state.body.m = [];
function applyPlan() {
  DAYS.forEach(function (day, di) {
    var src = state.plan[day.id] || DAYS0[di];
    day.name = src.name; day.focus = src.focus; day.ex = JSON.parse(JSON.stringify(src.ex));
  });
}
applyPlan();
migrate();

function persist() {
  state.ts = Date.now();
  try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch (e) {}
  try { idbSave(); } catch (e3) {}
  if (!docRef) return;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(flush, 500);
}
function flush() {
  saveTimer = null;
  if (!remoteReady) { saveTimer = setTimeout(flush, 800); return; }
  if (saving) { dirty = true; return; }
  saving = true;
  Promise.race([new Promise(function (r) { setTimeout(r, 8000); }), docRef.set({ loads: state.loads, done: state.done, hist: state.hist, rate: state.rate, sub: state.sub, time: state.time, cal: state.cal, order: state.order, rot: state.rot, ts: state.ts, skip: state.skip, rest: state.rest, sets: state.sets, sn: state.sn, reps: state.reps, plan: state.plan, profile: state.profile, archive: state.archive, feel: state.feel, fav: state.fav, quick: state.quick, body: state.body }).catch(function () {})]).then(function () {
    saving = false;
    if (dirty) { dirty = false; flush(); }
  });
}

/* quick substitutions: alternatives per exercise (used when a machine is busy) */
var ALTS = {
  "Squat al Multipower": ["Leg Press (45° o Orizzontale)", "Affondi al Multipower", "Affondi Bulgari al Multipower"],
  "Hack Squat": ["Leg Press (45° o Orizzontale)", "Leg Extension", "Affondi al Multipower", "Affondi Bulgari al Multipower"],
  "Leg Curl": ["Leg Curl Seduto", "Leg Curl in Piedi"],
  "Leg Extension": ["Leg Press piedi bassi", "Sissy Squat"],
  "Stacchi Rumeni (RDL)": ["Stacchi Rumeni con Manubri", "Good Morning al Multipower"],
  "Calf Raise": ["Calf Raise alla Leg Press", "Calf Raise al Multipower"],
  "Abduttori alla Macchina": ["Abduttori ai Cavi"],
  "Adduttori alla Macchina": ["Adduttori ai Cavi"],
  "Incline Machine Press": ["Chest Press Machine", "Panca Inclinata con Manubri"],
  "Chest Press Machine": ["Panca Piana al Multipower", "Panca Piana con Manubri"],
  "Pec Fly Chest": ["Croci ai Cavi", "Croci con Manubri"],
  "Seated Cable Row (Pulley)": ["Row alla Macchina", "Pulley a Braccio Singolo"],
  "Iliac Lat Pulldown": ["Lat Pulldown a Braccio Singolo", "Trazioni Assistite"],
  "Lat Pulldown": ["Lat Pulldown Presa Neutra", "Trazioni Assistite"],
  "Alzate Laterali al Cavo Basso dietro": ["Alzate Laterali con Manubri", "Lateral Raise alla Macchina"],
  "Shoulder Press al Multipower": ["Shoulder Press con Manubri", "Shoulder Press alla Macchina"],
  "Reverse Pec Deck": ["Alzate Posteriori ai Cavi", "Alzate Posteriori con Manubri"],
  "Preacher Curl Manubri su Scott": ["Preacher Curl alla Macchina", "Curl ai Cavi"],
  "Incline Dumbbell Curl": ["Curl ai Cavi Bassi", "Curl con Manubri in Piedi"],
  "Hammer Curl sbarra dritta": ["Hammer Curl con Manubri", "Hammer Curl con Corda"],
  "Avambracci sbarra dritta dietro la schiena": ["Curl Polsi con Manubri", "Curl Polsi al Cavo"],
  "Push Down con Vulken singolo/doppio": ["Push Down con Corda", "Push Down con Barra Dritta"],
  "Push Down con Vulken doppio": ["Push Down con Corda", "Push Down con Barra Dritta"],
  "Tricep Overhead Extension": ["Overhead Extension con Manubrio", "French Press"],
  "Addominali al cavo": ["Crunch alla Macchina", "Crunch a Terra con Carico"]
};
function baseKey(d, i) { return DAYS[d].id + "-" + DAYS[d].ex[i][0]; }
var ALTINFO = {
  "Affondi Bulgari al Multipower": ["12,5", "per parte", "Accosciata profonda per quadricipiti e glutei sotto fatica cumulativa."],
  "Leg Press (45° o Orizzontale)": ["140", "", "Gambe pesanti. Piedi medio-bassi, discesa profonda, talloni saldi."],
  "Calf Raise alla Leg Press": ["30", "per parte", "2 secondi di fermo isometrico in massimo allungamento."],
  "Pulley a Braccio Singolo": ["35", "", "Tira la sbarra alta verso lo sterno, gomiti alti. Focus trapezi medi e romboidi."]
};
function exAt(d, i) {
  var b = DAYS[d].ex[i], s = state.sub[baseKey(d, i)] || state.rot[baseKey(d, i)];
  if (!s) return b;
  var inf = ALTINFO[s];
  return [s, b[1], inf ? inf[0] : "", (inf && inf[1] ? inf[1] + " · " : "") + "al posto di " + b[0], inf ? inf[2] : "Sostituisce «" + b[0] + "»: stesso schema di serie e ripetizioni."];
}
function keyOf(d, i) { return DAYS[d].id + "-" + exAt(d, i)[0]; }
function loadOf(d, i) {
  var k = keyOf(d, i);
  return Object.prototype.hasOwnProperty.call(state.loads, k) ? state.loads[k] : exAt(d, i)[2];
}

var lastDay = -1;
function goTab(n, hash) { editing = false; current = n; location.hash = hash; renderTabs(); renderDay(); window.scrollTo(0, 0); }
function renderTabs() {
  var nav = document.getElementById("tabs"), bn = document.getElementById("bnav");
  if (current < DAYS.length) lastDay = current;
  nav.textContent = ""; bn.textContent = "";
  nav.hidden = current >= DAYS.length;
  DAYS.forEach(function (d, i) {
    var b = h("button", { class: "tab", role: "tab", id: "tab-" + d.id, "aria-selected": i === current ? "true" : "false",
      onclick: function () { editing = false; current = i; location.hash = d.id; renderTabs(); renderDay(); } },
      h("b", { text: d.tab }), h("span", { text: d.name }));
    nav.appendChild(b);
  });
  function item(id, label, on, fn) { bn.appendChild(h("button", { class: "bn", role: "tab", id: id, "aria-selected": on ? "true" : "false", text: label, onclick: fn })); }
  item("tab-train", "Allenamento", current < DAYS.length, function () {
    if (current < DAYS.length) { window.scrollTo(0, 0); return; }
    var wd = new Date().getDay(), n = lastDay >= 0 ? lastDay : ((wd >= 1 && wd <= 5) ? wd - 1 : 0);
    goTab(n, DAYS[n].id);
  });
  item("tab-storico", "Statistiche", current === STATS, function () { goTab(STATS, "storico"); });
  item("tab-altro", "Altro", current === OTHER, function () { goTab(OTHER, "altro"); });
}

function updateProgress(d) {
  var n = DAYS[d].ex.length, c = 0;
  for (var i = 0; i < n; i++) if (state.done[keyOf(d, i)]) c++;
  var t = document.getElementById("progtxt"), b = document.getElementById("progbar");
  var sk = 0; for (var q = 0; q < n; q++) if (state.skip[keyOf(d, q)]) sk++;
  if (t) t.textContent = c + " / " + n + " fatti" + (sk ? " · " + sk + (sk === 1 ? " saltato" : " saltati") : "");
  if (b) b.style.width = (n ? (100 * c / n) : 0) + "%";
  updateDur();
}

function renderDay() {
  if (current === STATS) { renderStats(); return; }
  if (current === OTHER) { renderMore(); return; }
  if (editing) { renderEditor(); return; }
  var d = current, day = DAYS[d];
  var view = document.getElementById("view");
  view.textContent = "";
  view.setAttribute("role", "tabpanel");
  view.setAttribute("aria-labelledby", "tab-" + day.id);

  view.appendChild(h("div", { class: "dayhead" },
    h("h2", { text: "Giorno " + (d + 1) + " · " + day.name }),
    h("div", { class: "focus", text: day.focus }),
    h("div", { class: "prog" }, h("span", { id: "progtxt" }), h("div", { class: "bar" }, h("i", { id: "progbar" }))),
    h("div", { class: "wmeta", id: "durtxt" })
  ));

  view.appendChild(todayCard(d));
  var table = h("div", { class: "table" });
  table.appendChild(h("div", { class: "cols", "aria-hidden": "true" },
    h("span", { text: "✓" }), h("span", { text: "Esercizio" }), h("span", { text: "Serie" }), h("span", { text: "Kg" })));

  var nextSeen = false;
  ordOf(d).forEach(function (i, pos) {
    var e = exAt(d, i), k = keyOf(d, i);
    var isNext = !state.done[k] && !state.skip[k] && !nextSeen; if (isNext) nextSeen = true;
    var row = h("div", { class: "row" + (state.done[k] ? " done" : state.skip[k] ? " skipped" : isNext ? " next" : "") });
    var sm = /^(\d+)(?:-(\d+))?/.exec(e[1]) || [0, 2], need = +sm[1] || 1, mx = +(sm[2] || sm[1]) || need, defNeed = need, defMx = mx;
    if (state.sn[k]) { need = state.sn[k]; mx = need; }
    var nowSets = setsOf(k, need), serieTxt = state.sn[k] ? e[1].replace(/^\d+(?:-\d+)?(?=×)/, String(state.sn[k])) : e[1];
    var check = h("button", { class: "check", type: "button", "aria-pressed": state.done[k] ? "true" : "false", "aria-label": "Fatto: " + e[0], text: state.done[k] ? "✓" : "" });
    bindTap(check, k, function () { setProgress(d, i, state.done[k] ? 0 : Math.max(need, setsOf(k, need)), need); });
    var dots = h("div", { class: "dots" }, h("span", { class: "dl", text: "Serie" }));
    for (var jj = 1; jj <= mx; jj++) (function (j) {
      var on = j <= nowSets;
      var sb2 = h("button", { class: "sd" + (on ? " on" : "") + (j > need ? " opt" : ""), type: "button", "aria-pressed": on ? "true" : "false", "aria-label": "Serie " + j + " di " + e[0], text: String(j) });
      bindTap(sb2, k + "#" + j, function () { var cur = setsOf(k, need); setProgress(d, i, cur === j ? j - 1 : j, need); });
      dots.appendChild(sb2);
    })(jj);
    if (mx < 6) { var addB = h("button", { class: "sd add", type: "button", "aria-label": "Aggiungi una serie", text: "+" }); bindTap(addB, k + "#add", function () { changeSets(d, i, 1, need, defMx); }); dots.appendChild(addB); }
    var tSpan = h("span", { class: "t" }, h("span", { class: "n", text: String(pos + 1).padStart(2, "0") }), document.createTextNode(e[0]));
    if (state.fav[e[0]]) tSpan.appendChild(h("span", { class: "fv", text: state.fav[e[0]] > 0 ? " ♥" : " ✕" }));
    var nameChildren = [tSpan];
    if (e[3]) nameChildren.push(h("span", { class: "tag", text: e[3] }));
    var pr = h("span", { class: "pr", text: "Nuovo record" });
    pr.hidden = !isPR(k, loadOf(d, i));
    nameChildren.push(pr);
    var name = h("button", { class: "name", "aria-expanded": openNotes[k] ? "true" : "false",
      onclick: function () {
        openNotes[k] = !openNotes[k];
        name.setAttribute("aria-expanded", openNotes[k] ? "true" : "false");
        var n = row.querySelector(".note");
        if (n) n.hidden = !openNotes[k];
      } });
    nameChildren.forEach(function (c) { name.appendChild(c); });
    var kg = h("input", { class: "kg", type: "text", inputmode: "decimal", enterkeyhint: "done", autocomplete: "off", placeholder: "—",
      id: "kg-" + k, "aria-label": "Carico in kg: " + e[0] });
    kg.value = loadOf(d, i);
    kg.addEventListener("focus", function () { setTimeout(function () { kg.select(); }, 0); });
    kg.addEventListener("input", function () { state.loads[k] = kg.value; pr.hidden = !isPR(k, kg.value); persist(); });
    kg.addEventListener("keydown", function (ev) { if (ev.key === "Enter") kg.blur(); });
    row.appendChild(check); row.appendChild(name);
    row.appendChild(h("div", { class: "serie", text: serieTxt }));
    row.appendChild(kg);
    row.appendChild(dots);
    var bk = baseKey(d, i), bname = DAYS[d].ex[i][0];
    var swapBtn = h("button", { class: "mvb", type: "button", text: (state.sub[bk] || state.rot[bk]) ? "⇄ Cambia o ripristina" : "⇄ Sostituisci" });
    var opts = h("div", { class: "opts" });
    opts.hidden = true;
    swapBtn.addEventListener("click", function () { opts.hidden = !opts.hidden; });
    function pick(name) { if (name) { state.sub[bk] = name; delete state.rot[bk]; } else { delete state.sub[bk]; delete state.rot[bk]; } persist(); renderDay(); }
    if (state.sub[bk] || state.rot[bk]) opts.appendChild(h("button", { class: "opt", text: "↺ Torna a " + bname, onclick: function () { pick(null); } }));
    var used = {};
    day.ex.forEach(function (_x, j) { used[exAt(d, j)[0]] = 1; });
    (ALTS[bname] || []).filter(function (a) { return !used[a]; }).sort(function (x, y) { return (state.fav[y] || 0) - (state.fav[x] || 0); }).forEach(function (a) { var f = state.fav[a] || 0; opts.appendChild(h("button", { class: "opt", text: (f > 0 ? "♥ " : "") + a + (f < 0 ? " · da evitare" : ""), onclick: function () { pick(a); } })); });
    var mvOrd = ordOf(d), atTop = mvOrd.indexOf(i) === 0, atEnd = mvOrd.indexOf(i) === mvOrd.length - 1;
    var bUp = h("button", { class: "mvb", text: "↑ Su", onclick: function () { moveEx(d, i, -1); } });
    var bDown = h("button", { class: "mvb", text: "↓ Giù", onclick: function () { moveEx(d, i, 1); } });
    var bEnd = h("button", { class: "mvb", text: "⤓ In fondo", onclick: function () { moveEx(d, i, 0); } });
    if (atTop) bUp.disabled = true;
    if (atEnd) { bDown.disabled = true; bEnd.disabled = true; }
    var bSkip = h("button", { class: "mvb", text: state.skip[k] ? "↺ Rimetti da fare" : "⊘ Saltato / non fatto", onclick: function () {
      if (state.skip[k]) delete state.skip[k];
      else { var was = !!state.done[k]; delete state.done[k]; delete state.sets[k]; state.skip[k] = true; if (was) trackDay(d, false); }
      persist(); renderDay();
    } });
    var rv0 = restFor(d, i), rtxt = h("span", { class: "rv", text: "Recupero " + fmtRest(rv0) });
    function setRest(delta) { var v = Math.max(15, Math.min(300, restFor(d, i) + delta)); state.rest[k] = v; rtxt.textContent = "Recupero " + fmtRest(v); persist(); }
    var restRow = h("div", { class: "mv rr" }, h("button", { class: "mvb", type: "button", text: "− 15 s", onclick: function () { setRest(-15); } }), rtxt, h("button", { class: "mvb", type: "button", text: "+ 15 s", onclick: function () { setRest(15); } }));
    var serRow = h("div", { class: "mv rr" },
      h("button", { class: "mvb", type: "button", text: "− serie", onclick: function () { changeSets(d, i, -1, need, defMx); } }),
      h("span", { class: "rv", text: mx + (mx === 1 ? " serie" : " serie") }),
      h("button", { class: "mvb", type: "button", text: "+ serie", onclick: function () { changeSets(d, i, 1, need, defMx); } }));
    var repIn = h("input", { class: "repin", type: "text", inputmode: "numeric", placeholder: "—", "aria-label": "Ripetizioni fatte nell'ultima serie: " + e[0] });
    repIn.value = state.reps[k] || "";
    repIn.addEventListener("input", function () { var v = parseInt(repIn.value, 10); if (v > 0 && v <= 50) state.reps[k] = v; else delete state.reps[k]; persist(); });
    repIn.addEventListener("keydown", function (ev) { if (ev.key === "Enter") repIn.blur(); });
    var repRow = h("div", { class: "mv rr" }, h("span", { class: "rv", text: "Ripetizioni ultima serie" }), repIn);
    function setFav(v) { if (state.fav[e[0]] === v) delete state.fav[e[0]]; else state.fav[e[0]] = v; persist(); renderDay(); }
    var favRow = h("div", { class: "mv" },
      h("button", { class: "mvb", type: "button", "aria-pressed": state.fav[e[0]] > 0 ? "true" : "false", text: "♥ Mi piace", onclick: function () { setFav(1); } }),
      h("button", { class: "mvb", type: "button", "aria-pressed": state.fav[e[0]] < 0 ? "true" : "false", text: "✕ Da evitare", onclick: function () { setFav(-1); } }));
    var libId = libIdFor(e[0]);
    var libBtn = libId ? h("button", { class: "mvb", type: "button", text: "📖 Scheda dell'esercizio", onclick: function () { openLib(libId); } }) : null;
    var more = h("details", { class: "sec more" }, h("summary", { text: "Altro" }), libBtn || h("span"), h("div", { text: e[4] }), restRow, repRow, toolsBlock(kg), h("div", { class: "mv" }, bEnd));
    more.open = !!openMore[k];
    more.addEventListener("toggle", function () { openMore[k] = more.open; });
    var note = h("div", { class: "note" }, h("div", { class: "mv" }, swapBtn, bSkip), opts, serRow, h("div", { class: "mv" }, bUp, bDown), favRow, more);
    note.hidden = !openNotes[k];
    row.appendChild(note);
    var sg = state.feel[isoOf(new Date())] === 1 ? null : suggestFor(d, i);
    if (sg) {
      var sb = h("button", { class: "sugg", text: "↑ Prova " + fmt(sg.to) + " kg (+" + fmt(sg.to - sg.from) + ") · tocca per applicare" });
      sb.addEventListener("click", function () { kg.value = fmt(sg.to); state.loads[k] = kg.value; pr.hidden = !isPR(k, kg.value); sb.hidden = true; persist(); });
      row.appendChild(sb);
    }
    var rv = rotationFor(d, i);
    if (rv) {
      var rb = h("button", { class: "sugg", text: "↻ Fermo da 4 settimane: prova «" + rv.name + "»" });
      rb.addEventListener("click", function () {
        delete state.sub[bk];
        if (rv.name === rv.base) delete state.rot[bk]; else state.rot[bk] = rv.name;
        persist(); renderDay();
      });
      row.appendChild(rb);
    }
    table.appendChild(row);
  });
  view.appendChild(table);

  var armed = false, timer = null;
  var reset = h("button", { class: "reset", text: "Azzera i ✓ di questo giorno",
    onclick: function () {
      if (!armed) {
        armed = true; reset.classList.add("armed"); reset.textContent = "Tocca di nuovo per confermare";
        timer = setTimeout(function () { armed = false; reset.classList.remove("armed"); reset.textContent = "Azzera i ✓ di questo giorno"; }, 3500);
        return;
      }
      clearTimeout(timer);
      day.ex.forEach(function (_, i) { delete state.done[keyOf(d, i)]; delete state.skip[keyOf(d, i)]; delete state.sets[keyOf(d, i)]; delete state.sn[keyOf(d, i)]; delete state.reps[keyOf(d, i)]; });
      delete state.time[day.id]; delete state.quick[day.id];
      var tdy = isoOf(new Date());
      if (state.cal[tdy] && state.cal[tdy].id === day.id) delete state.cal[tdy];
      persist(); renderDay();
    } });
  view.appendChild(ratingBlock(day));
  view.appendChild(copyButton("Copia questo giorno per le Note", function () { return dayText(d); }));
  view.appendChild(h("button", { class: "reset", type: "button", text: "✎ Modifica questo giorno della scheda", onclick: function () { openEditor(d); } }));
  view.appendChild(reset);
  view.appendChild(weekResetButton());
  updateProgress(d);
}

/* ---------- statistics ---------- */
var MONTHS = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];
function p2(n) { return (n < 10 ? "0" : "") + n; }
function isoOf(d) { return d.getFullYear() + "-" + p2(d.getMonth() + 1) + "-" + p2(d.getDate()); }
function mondayOf(d) { var x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; }
function num(v) { var n = parseFloat(String(v == null ? "" : v).replace(",", ".")); return isNaN(n) ? null : n; }
function fmt(n) { return String(Math.round(n * 100) / 100).replace(".", ","); }
function pct(a, b) { return b ? Math.round(100 * a / b) : 0; }
function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
function dayLabel(iso) { var p = iso.split("-"); return (+p[2]) + " " + MONTHS[+p[1] - 1].slice(0, 3); }
function keyLabel(k) {
  var i = k.indexOf("-"), id = k.slice(0, i), name = k.slice(i + 1), tab = "";
  DAYS.forEach(function (d) { if (d.id === id) tab = d.tab; });
  return name + (tab ? " (" + tab + ")" : "");
}
function mbar(p, full) {
  var i = h("i"); i.style.width = p + "%";
  if (full) i.style.background = "var(--done-ink)";
  return h("div", { class: "mbar" }, i);
}
function weekNow() {
  var days = {}, done = 0, total = 0, loads = {}, dn = {}, tm = {};
  DAYS.forEach(function (day, di) {
    var n = day.ex.length, c = 0;
    day.ex.forEach(function (_, i) { var k = keyOf(di, i); if (state.done[k]) { c++; dn[k] = 1; } loads[k] = String(loadOf(di, i)); });
    days[day.id] = { d: c, n: n }; done += c; total += n;
    var t = state.time[day.id];
    if (t && t.s && t.e) tm[day.id] = Math.max(1, Math.round((t.e - t.s) / 60000));
  });
  return { days: days, done: done, total: total, loads: loads, dn: dn, tm: tm };
}
function archiveWeek() {
  var w = weekNow(), now = new Date();
  state.hist.push({ iso: isoOf(now), wk: isoOf(mondayOf(now)), days: w.days, done: w.done, total: w.total, loads: w.loads, dn: w.dn, tm: w.tm, rate: state.rate, rp: JSON.parse(JSON.stringify(state.reps)) });
  state.done = {}; state.rate = {}; state.time = {}; state.sub = {}; state.order = {}; state.skip = {}; state.quick = {}; state.sets = {}; state.sn = {}; state.reps = {};
  persist(); renderDay(); checkAch();
}
function weekResetButton() {
  var armed = false, timer = null, idle = "Azzera settimana";
  var btn = h("button", { class: "reset week", text: idle });
  btn.addEventListener("click", function () {
    var w = weekNow();
    if (!w.done) {
      btn.textContent = "Nessun esercizio segnato in questa settimana";
      setTimeout(function () { btn.textContent = idle; }, 2500);
      return;
    }
    if (!armed) {
      armed = true; btn.classList.add("armed");
      btn.textContent = "Tocca di nuovo: salvo la settimana (" + w.done + "/" + w.total + ") e tolgo i ✓";
      timer = setTimeout(function () { armed = false; btn.classList.remove("armed"); btn.textContent = idle; }, 4000);
      return;
    }
    clearTimeout(timer);
    archiveWeek();
  });
  return btn;
}
function sessionsOf(rec) {
  var n = 0, t = 0;
  Object.keys(rec.days).forEach(function (id) { t++; if (rec.days[id].n && rec.days[id].d === rec.days[id].n) n++; });
  return [n, t];
}
function changes(base, end) {
  var out = [];
  Object.keys(end.loads).forEach(function (k) {
    var a = num(end.loads[k]), b = num(base.loads[k]);
    if (a !== null && b !== null && a !== b) out.push({ k: k, from: b, to: a });
  });
  out.sort(function (x, y) { return (y.to - y.from) - (x.to - x.from); });
  return out;
}
/* progression advice, records, votes, copy for Notes */
function stepFor(ex) {
  var ps = prof().prefs.step; if (ps === 2.5 || ps === 5) return ps;
  if (/per parte/.test(ex[3])) return 2.5;
  if (/manubri|Dumbbell/i.test(ex[0])) return 2.5;
  if (/Alzate|Overhead|Push Down|Reverse Pec|Hammer|Avambracci|Shoulder Press/i.test(ex[0])) return 2.5;
  return 5;
}
function suggestFor(d, i) {
  var k = keyOf(d, i), cur = num(loadOf(d, i)), hs = state.hist;
  if (cur === null || hs.length < 2) return null;
  var a = hs[hs.length - 1], b = hs[hs.length - 2];
  if (!a.dn || !b.dn || !a.dn[k] || !b.dn[k]) return null;
  if (num(a.loads[k]) !== cur || num(b.loads[k]) !== cur) return null;
  return { from: cur, to: cur + stepFor(exAt(d, i)) };
}
function isPR(k, v) {
  var n = num(v), m = null;
  if (n === null) return false;
  state.hist.forEach(function (r) { var x = num(r.loads[k]); if (x !== null && (m === null || x > m)) m = x; });
  return m !== null && n > m;
}
function records() {
  var best = {}, out = [];
  state.hist.forEach(function (r) {
    Object.keys(r.loads).forEach(function (k) {
      var n = num(r.loads[k]), b = best[k];
      if (n === null) return;
      if (!b) best[k] = { first: n, max: n, wk: r.wk };
      else if (n > b.max) { b.max = n; b.wk = r.wk; }
    });
  });
  Object.keys(best).forEach(function (k) { var b = best[k]; if (b.max > b.first) out.push({ k: k, first: b.first, max: b.max, wk: b.wk }); });
  out.sort(function (x, y) { return x.wk < y.wk ? 1 : x.wk > y.wk ? -1 : (y.max - y.first) - (x.max - x.first); });
  return out;
}
function avgOf(vals) { if (!vals.length) return null; var s = 0; vals.forEach(function (v) { s += v; }); return s / vals.length; }
function rateVals(rate) { return Object.keys(rate || {}).map(function (k) { return rate[k]; }).filter(function (v) { return v > 0; }); }
function voteTxt(rate) { var a = avgOf(rateVals(rate)); return a === null ? "" : " · voto " + fmt(Math.round(a * 10) / 10); }
function voteMany(recs) { var v = []; recs.forEach(function (r) { v = v.concat(rateVals(r.rate)); }); var a = avgOf(v); return a === null ? "" : " · voto " + fmt(Math.round(a * 10) / 10); }
var DAYNAMES = { Lun: "LUNEDÌ", Mar: "MARTEDÌ", Mer: "MERCOLEDÌ", Gio: "GIOVEDÌ", Ven: "VENERDÌ" };
function dayText(d) {
  var day = DAYS[d];
  var lines = ["GIORNO " + (d + 1) + ": " + DAYNAMES[day.tab] + " – " + day.name.toUpperCase() + " (" + day.focus + ")", "", "ESERCIZIO\tSERIE & TARGET REPS\tCARICO\tNOTE TECNICHE"];
  ordOf(d).forEach(function (i) {
    var e = exAt(d, i), v = String(loadOf(d, i)).trim();
    var kg = state.skip[keyOf(d, i)] ? "Saltato" : v ? v + " kg" + (/per parte/.test(e[3]) ? " per parte" : "") : "Da definire";
    lines.push(e[0] + "\t" + e[1].replace("×", "x") + "\t" + kg + "\t" + e[4]);
  });
  return lines.join("\n");
}
function allText() {
  var parts = ["SCHEDA TORSO/LIMBS SU 5 GIORNI"];
  DAYS.forEach(function (_, d) { parts.push(dayText(d)); });
  return parts.join("\n\n");
}
function copyButton(label, textFn) {
  var btn = h("button", { class: "reset", text: label });
  btn.addEventListener("click", function () {
    var text = textFn();
    function ok() { btn.textContent = "Copiato ✓"; setTimeout(function () { btn.textContent = label; }, 2000); }
    function fallback() {
      var ta = h("textarea", { class: "ta", readonly: "readonly", rows: "8", "aria-label": "Testo da copiare" });
      ta.value = text; btn.parentNode.insertBefore(ta, btn.nextSibling); ta.focus(); ta.select();
      btn.textContent = "Seleziona il testo qui sotto e copia";
    }
    try { navigator.clipboard.writeText(text).then(ok, fallback); } catch (e) { fallback(); }
  });
  return btn;
}
function ratingBlock(day) {
  var wrap = h("div", { class: "card rate" }), grid = h("div", { class: "rategrid", role: "group", "aria-label": "Voto da 1 a 5" }), btns = [];
  wrap.appendChild(h("div", { class: "cardlabel", text: "Com'è andato l'allenamento?" }));
  [1, 2, 3, 4, 5].forEach(function (n) {
    var b = h("button", { class: "rb", text: String(n), "aria-label": "Voto " + n, "aria-pressed": state.rate[day.id] === n ? "true" : "false" });
    b.addEventListener("click", function () {
      if (state.rate[day.id] === n) delete state.rate[day.id]; else state.rate[day.id] = n;
      btns.forEach(function (x, j) { x.setAttribute("aria-pressed", state.rate[day.id] === j + 1 ? "true" : "false"); });
      persist();
      var y2 = window.pageYOffset || document.documentElement.scrollTop || 0;
      renderDay(); window.scrollTo(0, y2);
    });
    btns.push(b); grid.appendChild(b);
  });
  wrap.appendChild(grid);
  wrap.appendChild(h("div", { class: "wmeta", text: "1 = pessimo, 5 = ottimo" }));
  return wrap;
}




/* ---------- backup, safe storage, install hint, screen on ---------- */
var IS_PWA = !!document.querySelector('link[rel="manifest"]');
var BKEYS = ["loads", "done", "hist", "rate", "sub", "time", "cal", "order", "rot", "skip", "rest", "sets", "sn", "reps", "plan", "profile", "archive", "feel", "fav", "quick", "body"];
function backupObj() { var o = {}; BKEYS.forEach(function (k) { o[k] = state[k]; }); return { app: "scheda-torso-limbs", version: 1, exported: new Date().toISOString(), state: o }; }
function lastBackupTxt() { try { var t = localStorage.getItem("scheda-last-backup"); return t ? "Ultimo backup: " + dayLabel(t.slice(0, 10)) : "Non hai ancora salvato nessun backup."; } catch (e) { return ""; } }
function exportBackup(done) {
  var name = "scheda-backup-" + isoOf(new Date()) + ".json", blob = new Blob([JSON.stringify(backupObj())], { type: "application/json" });
  function ok() { try { localStorage.setItem("scheda-last-backup", isoOf(new Date())); } catch (e) {} done(true); }
  function viaAnchor() { try { var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { try { URL.revokeObjectURL(a.href); a.remove(); } catch (e) {} }, 1500); ok(); } catch (e) { done(false); } }
  if (dlFn) { dlFn.save({ filename: name, data: blob }).then(ok, function () { done(false); }); return; }
  try {
    var f = new File([blob], name, { type: "application/json" });
    if (navigator.canShare && navigator.canShare({ files: [f] })) { navigator.share({ files: [f], title: "Backup scheda" }).then(ok, function (e) { if (e && e.name === "AbortError") done(false); else viaAnchor(); }); return; }
  } catch (e2) {}
  viaAnchor();
}
function applyBackup(o) {
  BKEYS.forEach(function (k) { if (o.state[k] !== undefined) state[k] = o.state[k]; });
  if (!Array.isArray(state.hist)) state.hist = [];
  ["loads", "done", "rate", "sub", "time", "cal", "order", "rot", "skip", "rest", "sets", "sn", "reps", "plan", "profile"].forEach(function (k) { if (!state[k] || typeof state[k] !== "object") state[k] = {}; });
  if (!Array.isArray(state.archive)) state.archive = [];
if (!state.feel || typeof state.feel !== "object") state.feel = {};
if (!state.fav || typeof state.fav !== "object") state.fav = {};
if (!state.quick || typeof state.quick !== "object") state.quick = {};
if (!state.body || typeof state.body !== "object") state.body = {};
if (!Array.isArray(state.body.w)) state.body.w = [];
if (!Array.isArray(state.body.m)) state.body.m = [];
  applyPlan(); migrate(); persist(); renderTabs(); renderDay(); applyPrefs(); refreshWho(); renderExpiry(); checkAch();
}
function backupSection(msg) {
  var wrap = h("div", {}, h("div", { class: "edl", text: "Dati e backup" }));
  var last = h("div", { class: "wmeta", text: lastBackupTxt() });
  var exp = h("button", { class: "aibtn alt mt", type: "button", text: "Salva un backup in un file" });
  exp.addEventListener("click", function () { exportBackup(function (okk) { msg.textContent = okk ? "Backup salvato." : "Backup non salvato."; last.textContent = lastBackupTxt(); }); });
  var fin = h("input", { type: "file", accept: "application/json,.json" }); fin.style.display = "none";
  var imp = h("button", { class: "aibtn alt mt", type: "button", text: "Ripristina da un file di backup" });
  imp.addEventListener("click", function () { fin.click(); });
  var go = h("button", { class: "aibtn mt", type: "button" }); go.hidden = true;
  fin.addEventListener("change", function () {
    var f = fin.files && fin.files[0]; if (!f) return;
    var rd = new FileReader();
    rd.onload = function () {
      try {
        var o = JSON.parse(rd.result);
        if (!o || o.app !== "scheda-torso-limbs" || !o.state || typeof o.state !== "object") throw new Error("x");
        var nc = o.state.cal ? Object.keys(o.state.cal).length : 0, nh = Array.isArray(o.state.hist) ? o.state.hist.length : 0;
        go.textContent = "Sostituisci i dati attuali (" + nc + (nc === 1 ? " allenamento, " : " allenamenti, ") + nh + (nh === 1 ? " settimana)" : " settimane)"); go.hidden = false; msg.textContent = "Il file è valido. Tocca il tasto blu per sostituire i dati di adesso.";
        go.onclick = function () { applyBackup(o); go.hidden = true; msg.textContent = "Dati ripristinati."; };
      } catch (e) { go.hidden = true; msg.textContent = "Questo file non è un backup della scheda."; }
    };
    rd.onerror = function () { msg.textContent = "Non riesco a leggere il file."; };
    rd.readAsText(f);
  });
  wrap.appendChild(last); wrap.appendChild(exp); wrap.appendChild(imp); wrap.appendChild(fin); wrap.appendChild(go);
  return wrap;
}
var wl = null;
function wakeOn() { try { return IS_PWA && localStorage.getItem("scheda-wake") !== "0"; } catch (e) { return IS_PWA; } }
function keepAwake() {
  try {
    if (!wakeOn() || !navigator.wakeLock || document.visibilityState !== "visible" || (wl && !wl.released)) return;
    navigator.wakeLock.request("screen").then(function (l) { wl = l; l.addEventListener("release", function () { wl = null; }); }).catch(function () {});
  } catch (e) {}
}
function wakeSection() {
  var b = h("button", { class: "aibtn alt", type: "button" });
  function lab() { b.textContent = "Schermo sempre acceso: " + (wakeOn() ? "sì" : "no"); }
  b.addEventListener("click", function () {
    var on = !wakeOn();
    try { localStorage.setItem("scheda-wake", on ? "1" : "0"); } catch (e) {}
    if (on) keepAwake(); else { try { if (wl) wl.release(); } catch (e2) {} wl = null; }
    lab();
  });
  lab();
  return h("div", {}, h("div", { class: "edl", text: "Schermo" }), b, h("div", { class: "wmeta", text: "Evita che lo schermo si spenga mentre ti alleni." }));
}
var idbT = null;
function idbOpen(cb) { try { var r = indexedDB.open("scheda-db", 1); r.onupgradeneeded = function () { r.result.createObjectStore("kv"); }; r.onsuccess = function () { cb(r.result); }; r.onerror = function () { cb(null); }; } catch (e) { cb(null); } }
function idbSave() {
  clearTimeout(idbT);
  idbT = setTimeout(function () { idbOpen(function (db) { if (!db) return; try { db.transaction("kv", "readwrite").objectStore("kv").put(JSON.stringify(state), "state"); } catch (e) {} }); }, 500);
}
function idbRestore() {
  idbOpen(function (db) {
    if (!db) return;
    try {
      var q = db.transaction("kv").objectStore("kv").get("state");
      q.onsuccess = function () {
        if (!q.result) return;
        var empty = !Object.keys(state.loads).length && !Object.keys(state.done).length && !state.hist.length && !Object.keys(state.sets).length && !Object.keys(state.cal).length;
        if (!empty) return;
        try { applyBackup({ state: JSON.parse(q.result) }); } catch (e) {}
      };
    } catch (e) {}
  });
}
function installHint() {
  try {
    if (!IS_PWA || navigator.standalone || (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches)) return;
    if (!/iPhone|iPad|iPod/.test(navigator.userAgent)) return;
    if (localStorage.getItem("scheda-hint") === "1") return;
  } catch (e) { return; }
  var box = h("div", { class: "card" }, h("div", { class: "cardlabel", text: "Installa l'app" }),
    h("div", { class: "wmeta", text: "In Safari tocca Condividi (il quadrato con la freccia) e poi «Aggiungi alla schermata Home»: si apre a schermo intero, come un'app." }));
  box.appendChild(h("button", { class: "aibtn alt", type: "button", text: "Ho capito", onclick: function () { try { localStorage.setItem("scheda-hint", "1"); } catch (e) {} box.remove(); } }));
  var wrap = document.querySelector(".wrap"); if (wrap) wrap.insertBefore(box, document.getElementById("tabs"));
}


/* ---------- goal, achievements, toast, schede archive ---------- */
function toast(text) {
  var t = document.getElementById("toast"); if (!t) return;
  t.textContent = text; t.hidden = false;
  clearTimeout(toast._t); toast._t = setTimeout(function () { t.hidden = true; }, 4500);
}
function weekSessions() {
  var mon = isoOf(mondayOf(new Date())), n = 0;
  Object.keys(state.cal).forEach(function (k) { var e = state.cal[k]; if (e && e.d > 0 && isoOf(mondayOf(isoToDate(k))) === mon) n++; });
  return n;
}
function ringEl(frac, sz, txt) {
  var NS = "http://www.w3.org/2000/svg";
  function el(tag, a) { var n = document.createElementNS(NS, tag); for (var k in a) n.setAttribute(k, a[k]); return n; }
  var svg = el("svg", { viewBox: "0 0 100 100", width: sz, height: sz, role: "img", "aria-label": "Obiettivo " + txt }), R = 42, C = 2 * Math.PI * R;
  var tr = el("circle", { cx: 50, cy: 50, r: R, fill: "none", "stroke-width": 11 }); tr.setAttribute("style", "stroke: var(--line);"); svg.appendChild(tr);
  var pg = el("circle", { cx: 50, cy: 50, r: R, fill: "none", "stroke-width": 11, "stroke-linecap": "round", "stroke-dasharray": C, "stroke-dashoffset": C * (1 - Math.max(0, Math.min(1, frac))), transform: "rotate(-90 50 50)" });
  pg.setAttribute("style", "stroke: " + (frac >= 1 ? "var(--done-ink)" : "var(--accent)") + ";"); svg.appendChild(pg);
  var tx = el("text", { x: 50, y: 59, "text-anchor": "middle", "font-size": 26, "font-weight": 700 }); tx.setAttribute("style", "fill: var(--ink); font-family: var(--head-font);"); tx.textContent = txt; svg.appendChild(tx);
  return svg;
}
function goalRow() {
  var g = prof().goal, n = weekSessions();
  return h("div", { class: "drow" }, h("span", { class: "dn", text: "Obiettivo" }), mbar(pct(Math.min(n, g), g), n >= g), h("span", { class: "dc", text: n + "/" + g }));
}
function bestStreak() {
  var hs = state.hist.filter(function (r) { return sessionsOf(r)[0] >= 4; }), best = 0, run = 0;
  for (var i = 0; i < hs.length; i++) {
    if (i > 0 && Math.round((new Date(hs[i].wk) - new Date(hs[i - 1].wk)) / 86400000) === 7) run++; else run = 1;
    if (run > best) best = run;
  }
  return best;
}
function achList() {
  var keys = Object.keys(state.cal).filter(function (k) { return state.cal[k] && state.cal[k].d > 0; }), sess = keys.length, fullN = 0, early = 0, weeks = {};
  keys.forEach(function (k) {
    var e = state.cal[k]; if (e.n && e.d === e.n) fullN++;
    if (e.s && new Date(e.s).getHours() < 10) early++;
    var wk = isoOf(mondayOf(isoToDate(k))); weeks[wk] = (weeks[wk] || 0) + 1;
  });
  var g = prof().goal, goalWeeks = 0; Object.keys(weeks).forEach(function (w) { if (weeks[w] >= g) goalWeeks++; });
  var perfect = state.hist.filter(function (r) { return r.total > 0 && r.done === r.total; }).length;
  var totalEx = weekNow().done; state.hist.forEach(function (r) { totalEx += r.done || 0; });
  var fore = 0; function cf(o) { Object.keys(o || {}).forEach(function (k) { if (/Avambracci|Hammer Curl/i.test(k)) fore++; }); }
  state.hist.forEach(function (r) { cf(r.dn); }); cf(state.done);
  var recs = records().length, club = 0; rmNow().forEach(function (r) { if (r.est > club) club = r.est; });
  var bs = bestStreak();
  return [
    { id: "s1", icon: "👟", title: "Primo passo", desc: "Registra il primo allenamento", cur: sess, goal: 1 },
    { id: "full1", icon: "✅", title: "Giro completo", desc: "Finisci tutti gli esercizi di un giorno", cur: fullN, goal: 1 },
    { id: "s10", icon: "🔟", title: "10 allenamenti", desc: "Dieci sessioni registrate", cur: sess, goal: 10 },
    { id: "s25", icon: "💪", title: "25 allenamenti", desc: "Venticinque sessioni", cur: sess, goal: 25 },
    { id: "s50", icon: "🔥", title: "50 allenamenti", desc: "Cinquanta sessioni", cur: sess, goal: 50 },
    { id: "s100", icon: "🏆", title: "100 allenamenti", desc: "Cento sessioni", cur: sess, goal: 100 },
    { id: "perf", icon: "⭐", title: "Settimana perfetta", desc: "Tutti gli esercizi di una settimana", cur: perfect, goal: 1 },
    { id: "st2", icon: "📅", title: "2 settimane di fila", desc: "Almeno 4 sessioni a settimana", cur: bs, goal: 2 },
    { id: "st4", icon: "📆", title: "4 settimane di fila", desc: "Un mese di costanza", cur: bs, goal: 4 },
    { id: "st8", icon: "🗓️", title: "8 settimane di fila", desc: "Due mesi senza mollare", cur: bs, goal: 8 },
    { id: "rec1", icon: "📈", title: "Primo record", desc: "Aumenta un carico", cur: recs, goal: 1 },
    { id: "rec10", icon: "🚀", title: "10 record", desc: "Dieci carichi aumentati", cur: recs, goal: 10 },
    { id: "goal1", icon: "🎯", title: "Obiettivo centrato", desc: "Raggiungi gli allenamenti della settimana", cur: goalWeeks, goal: 1 },
    { id: "goal4", icon: "🏅", title: "Obiettivo 4 volte", desc: "Quattro settimane con l'obiettivo centrato", cur: goalWeeks, goal: 4 },
    { id: "ex100", icon: "💯", title: "100 esercizi", desc: "Cento esercizi completati", cur: totalEx, goal: 100 },
    { id: "ex500", icon: "🦍", title: "500 esercizi", desc: "Cinquecento esercizi completati", cur: totalEx, goal: 500 },
    { id: "fore", icon: "🤜", title: "Avambracci d'acciaio", desc: "10 esercizi di avambracci e hammer", cur: fore, goal: 10 },
    { id: "early", icon: "🌅", title: "Mattiniero", desc: "5 allenamenti iniziati prima delle 10", cur: early, goal: 5 },
    { id: "club", icon: "🔱", title: "Club dei 100 kg", desc: "Un massimale stimato da 100 kg", cur: Math.floor(club), goal: 100 }
  ];
}
var medalBusy = false;
function showMedal(items) {
  if (!items || !items.length) return;
  if (medalBusy) { showMedal._q = (showMedal._q || []).concat(items); return; }
  medalBusy = true;
  var i = 0, total = items.length, ovl, prevFocus = document.activeElement;
  function close() {
    document.removeEventListener("keydown", onKey, true);
    if (ovl.parentNode) ovl.parentNode.removeChild(ovl);
    i++;
    if (i < total) { draw(); return; }
    medalBusy = false;
    try { if (prevFocus && prevFocus.focus) prevFocus.focus(); } catch (e) {}
    var q = showMedal._q; showMedal._q = null; if (q && q.length) showMedal(q);
  }
  function onKey(ev) { if (ev.key === "Escape" || ev.key === "Enter") { ev.preventDefault(); ev.stopPropagation(); close(); } }
  function draw() {
    var m = items[i];
    ovl = h("div", { class: "mdl", role: "dialog", "aria-modal": "true", "aria-label": "Traguardo: " + m.title });
    ovl.appendChild(h("div", { class: "mdrays" }));
    var cols = ["#ffd24a", "#ff6b6b", "#4dabf7", "#69db7c", "#f783ac", "#ffffff"];
    for (var k = 0; k < 30; k++) {
      var c = h("span", { class: "mdf" });
      c.style.left = (Math.random() * 100) + "%"; c.style.background = cols[k % cols.length];
      c.style.setProperty("--d", (2.6 + Math.random() * 2.2).toFixed(2) + "s"); c.style.setProperty("--t", (0.4 + Math.random() * 1.4).toFixed(2) + "s");
      c.style.setProperty("--dx", Math.round(Math.random() * 120 - 60) + "px"); c.style.setProperty("--r", Math.round(360 + Math.random() * 540) + "deg");
      ovl.appendChild(c);
    }
    var btn = h("button", { class: "mdb", type: "button", text: i + 1 < total ? "Avanti" : "Continua", onclick: close });
    ovl.appendChild(h("div", { class: "mdc" },
      h("div", { class: "mdm" }, h("div", { class: "rb l" }), h("div", { class: "rb r" }), h("div", { class: "mdd" }, h("i", { text: m.icon }))),
      h("div", { class: "mdk", text: m.kicker || "Nuovo traguardo" }),
      h("div", { class: "mdt", text: m.title }),
      h("div", { class: "mds", text: m.desc }),
      total > 1 ? h("div", { class: "mdn", text: (i + 1) + " di " + total }) : null,
      btn));
    document.body.appendChild(ovl);
    document.addEventListener("keydown", onKey, true);
    try { if (navigator.vibrate) navigator.vibrate([30, 50, 70]); } catch (e) {}
    setTimeout(function () { try { btn.focus(); } catch (e) {} }, 1200);
  }
  draw();
}
function checkAch() {
  try {
    var first = false;
    if (!state.profile.ach) { state.profile.ach = {}; first = true; }
    var news = [], changed = first;
    achList().forEach(function (a) { if (a.cur >= a.goal && !state.profile.ach[a.id]) { state.profile.ach[a.id] = isoOf(new Date()); news.push(a); changed = true; } });
    var wk = isoOf(mondayOf(new Date())), g = prof().goal, n = weekSessions(), hit = n >= g, items = [];
    if (state.profile.gm === undefined) { state.profile.gm = hit ? wk : ""; changed = true; }
    else if (hit && state.profile.gm !== wk) {
      state.profile.gm = wk; changed = true;
      if (!first && !news.some(function (a) { return /^goal/.test(a.id); }))
        items.push({ icon: "🎯", kicker: "Obiettivo centrato", title: "Obiettivo della settimana", desc: n + (n === 1 ? " allenamento" : " allenamenti") + " su " + g + ": ottimo lavoro!" });
    }
    if (changed) persist();
    if (!first) news.forEach(function (a) { items.push({ icon: a.icon, title: a.title, desc: a.desc }); });
    if (items.length) showMedal(items);
  } catch (e) {}
}
function snapPlan(name, auto) {
  return { id: "a" + Date.now(), name: name, date: isoOf(new Date()), auto: !!auto, days: DAYS.map(function (day) {
    return { id: day.id, name: day.name, focus: day.focus, ex: day.ex.map(function (e) {
      var k = day.id + "-" + e[0], kg = Object.prototype.hasOwnProperty.call(state.loads, k) ? String(state.loads[k]) : e[2];
      return [e[0], e[1], kg, e[3], e[4]];
    }) };
  }) };
}
function useSnap(sn) {
  var auto = snapPlan("Prima del cambio · " + dayLabel(isoOf(new Date())), true);
  state.archive = state.archive.filter(function (x) { return !x.auto; });
  state.archive.unshift(auto);
  if (sn === "orig") { state.plan = {}; }
  else sn.days.forEach(function (sd) {
    state.plan[sd.id] = { name: sd.name, focus: sd.focus, ex: JSON.parse(JSON.stringify(sd.ex)) };
    sd.ex.forEach(function (e) { if (e[2] !== "") state.loads[sd.id + "-" + e[0]] = e[2]; });
    delete state.order[sd.id];
  });
  if (sn === "orig") state.order = {};
  applyPlan(); persist(); renderTabs(); renderDay();
}
function archiveCard() {
  var card = h("div", { class: "card" });
  card.appendChild(h("div", { class: "cardlabel", text: "Archivio schede" }));
  card.appendChild(h("div", { class: "wmeta", text: "Salva la scheda com'è adesso (esercizi, serie e carichi) e tornaci quando cambi piano. Le spunte della settimana restano." }));
  var inp = h("input", { class: "edi", type: "text", maxlength: "30", placeholder: "Nome, es. Dicembre", autocomplete: "off", "aria-label": "Nome della scheda da salvare" });
  var msg = h("div", { class: "wmeta" });
  var save = h("button", { class: "aibtn", type: "button", text: "Salva la scheda attuale" });
  save.addEventListener("click", function () {
    var nm = inp.value.trim() || ("Scheda del " + dayLabel(isoOf(new Date())));
    if (state.archive.filter(function (x) { return !x.auto; }).length >= 12) { msg.textContent = "Hai già 12 schede salvate: eliminane una."; return; }
    state.archive.push(snapPlan(nm.slice(0, 30), false)); persist(); renderStats();
  });
  card.appendChild(inp); card.appendChild(save); card.appendChild(msg);
  function row(title, meta, onUse, onDel) {
    var armU = false, tU = null, armD = false, tD = null;
    var use = h("button", { class: "mvb", type: "button", text: "Usa" });
    use.addEventListener("click", function () {
      if (!armU) { armU = true; use.textContent = "Tocca di nuovo"; tU = setTimeout(function () { armU = false; use.textContent = "Usa"; }, 3000); return; }
      clearTimeout(tU); onUse();
    });
    var btns = [use];
    if (onDel) {
      var del = h("button", { class: "mvb", type: "button", text: "Elimina" });
      del.addEventListener("click", function () {
        if (!armD) { armD = true; del.textContent = "Tocca di nuovo"; tD = setTimeout(function () { armD = false; del.textContent = "Elimina"; }, 3000); return; }
        clearTimeout(tD); onDel();
      });
      btns.push(del);
    }
    var info = h("span", {}, document.createTextNode(title), h("div", { class: "wmeta", text: meta }));
    return h("div", { class: "chg" }, info, h("div", { class: "mv" }, btns[0], btns[1]));
  }
  card.appendChild(row("Scheda originale", "Come te l'avevo preparata. I carichi restano quelli di adesso.", function () { useSnap("orig"); msg.textContent = ""; }, null));
  state.archive.forEach(function (sn, idx) {
    var nex = sn.days.reduce(function (a, d) { return a + d.ex.length; }, 0);
    card.appendChild(row(sn.name, (sn.auto ? "Copia automatica · " : "") + dayLabel(sn.date) + " · " + sn.days.length + " giorni · " + nex + " esercizi",
      function () { useSnap(sn); }, function () { state.archive.splice(idx, 1); persist(); renderStats(); }));
  });
  return card;
}

/* ---------- profile ---------- */
var PEMO = ["💪", "🏋️", "🔥", "⚡", "🦁", "🐺", "🦍", "🐂", "🚀", "🎯", "🏆", "🧠"];
var PCOL = ["#2447E0", "#0E8F5A", "#D9480F", "#B3261E", "#7B3FE4", "#0B7285", "#131A2A"];
function prof() {
  var p = state.profile || {}, pr = p.prefs || {};
  return { name: (p.name || "Nicholas"), emoji: p.emoji || "", color: p.color || "", photo: p.photo || "", expiry: p.expiry || "2027-11-30",
    goal: p.goal >= 1 && p.goal <= 7 ? p.goal : 5,
    prefs: { rest: pr.rest > 0 ? pr.rest : 0, step: pr.step === 2.5 || pr.step === 5 ? pr.step : 0, theme: pr.theme === "dark" || pr.theme === "light" ? pr.theme : "auto", xl: !!pr.xl } };
}
function applyPrefs() {
  try {
    var pr = prof().prefs, r = document.documentElement;
    if (pr.theme === "auto") r.removeAttribute("data-theme"); else r.setAttribute("data-theme", pr.theme);
    document.body.classList.toggle("xl", pr.xl);
  } catch (e) {}
}
function pname() { return prof().name; }
function avatarEl(sz, p) {
  p = p || prof();
  var box = h("span", { class: "av", "aria-hidden": "true" });
  box.style.cssText = "width:" + sz + "px;height:" + sz + "px;border-radius:50%;display:grid;place-items:center;font:700 " + Math.round(sz * 0.5) + "px var(--head-font);background:" + (p.color || "var(--accent)") + ";" + (p.color ? "" : "color:var(--accent-ink);");
  if (p.photo) { var im = h("img", { alt: "" }); im.src = p.photo; box.appendChild(im); }
  else box.appendChild(document.createTextNode(p.emoji || p.name.trim().charAt(0).toUpperCase() || "N"));
  return box;
}
function refreshWho() {
  var w = document.getElementById("who"); if (!w) return;
  w.textContent = ""; w.appendChild(avatarEl(30)); w.appendChild(h("span", { text: " " + pname() }));
  w.lastChild.style.marginLeft = "8px";
  w.style.display = "flex"; w.style.alignItems = "center";
}
var ITM = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];
function renderExpiry() {
  var el = document.getElementById("expiry"); if (!el) return;
  var iso = prof().expiry, m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) { el.hidden = true; return; }
  var ex = new Date(+m[1], +m[2] - 1, +m[3]), now = new Date(), t0 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  var days = Math.round((ex - t0) / 86400000), when = (+m[3]) + " " + ITM[+m[2] - 1] + " " + m[1];
  el.hidden = false; el.className = "expiry";
  if (days < 0) { el.textContent = "Abbonamento scaduto il " + when; el.classList.add("x7"); return; }
  var txt = "Abbonamento scade il " + when;
  if (days <= 30) {
    txt += days === 0 ? " · scade oggi" : days === 1 ? " · manca 1 giorno" : " · mancano " + days + " giorni";
    if (days <= 7) el.classList.add("x7"); else if (days <= 15) el.classList.add("x15");
  }
  el.textContent = txt;
}
function heroSub() {
  var ks = Object.keys(state.cal).filter(function (k) { return state.cal[k] && state.cal[k].d > 0; }).sort();
  return ks.length ? "In palestra dal " + dayLabel(ks[0]) + " · " + (state.hist.length + (weekSessions() > 0 ? 1 : 0)) + " settimane" : "Il tuo profilo";
}
function openProfile() {
  var d = prof(), ovl = h("div", { class: "ovl", role: "dialog", "aria-modal": "true", "aria-label": "Profilo" }), sheet = h("div", { class: "sheet prof" });
  var msg = h("div", { class: "wmeta" });
  var pP = h("div", { class: "psec" }), pO = h("div", { class: "psec" }), pF = h("div", { class: "psec" }), pD = h("div", { class: "psec" }), tiles = h("div", { class: "ptiles" });
  var prevHold = h("div", { class: "phead" });
  function drawPrev() { prevHold.textContent = ""; prevHold.appendChild(avatarEl(72, d)); prevHold.appendChild(h("div", {}, h("h2", { text: d.name || "Il tuo nome" }), h("div", { class: "wmeta", text: heroSub() }))); }
  var nameIn = h("input", { class: "edi", type: "text", maxlength: "20", autocomplete: "off", "aria-label": "Nome" }); nameIn.value = d.name;
  nameIn.addEventListener("input", function () { d.name = nameIn.value; drawPrev(); });
  var file = h("input", { type: "file", accept: "image/*" }); file.style.display = "none";
  file.addEventListener("change", function () {
    var f = file.files && file.files[0]; if (!f) return;
    var rd = new FileReader();
    rd.onload = function () {
      var im = new Image();
      im.onload = function () {
        try {
          var S = 160, cv = document.createElement("canvas"); cv.width = S; cv.height = S;
          var side = Math.min(im.width, im.height), sx = (im.width - side) / 2, sy = (im.height - side) / 2;
          cv.getContext("2d").drawImage(im, sx, sy, side, side, 0, 0, S, S);
          d.photo = cv.toDataURL("image/jpeg", 0.82); msg.textContent = ""; drawPrev();
        } catch (e) { msg.textContent = "Non riesco a usare questa foto."; }
      };
      im.onerror = function () { msg.textContent = "Non riesco a leggere questa foto."; };
      im.src = rd.result;
    };
    rd.onerror = function () { msg.textContent = "Non riesco a leggere questa foto."; };
    rd.readAsDataURL(f);
  });
  var emoRow = h("div", { class: "emos" }), swRow = h("div", { class: "sws" });
  function drawPick() {
    emoRow.textContent = ""; swRow.textContent = "";
    var ini = h("button", { class: "emo", type: "button", text: (d.name.trim().charAt(0) || "N").toUpperCase(), "aria-pressed": !d.photo && !d.emoji ? "true" : "false", "aria-label": "Usa l'iniziale" });
    ini.addEventListener("click", function () { d.emoji = ""; d.photo = ""; drawPrev(); drawPick(); });
    emoRow.appendChild(ini);
    PEMO.forEach(function (e) {
      var b = h("button", { class: "emo", type: "button", text: e, "aria-pressed": !d.photo && d.emoji === e ? "true" : "false", "aria-label": "Avatar " + e });
      b.addEventListener("click", function () { d.emoji = e; d.photo = ""; drawPrev(); drawPick(); });
      emoRow.appendChild(b);
    });
    PCOL.forEach(function (c) {
      var b = h("button", { class: "sw", type: "button", "aria-pressed": d.color === c ? "true" : "false", "aria-label": "Colore " + c });
      b.style.background = c;
      b.addEventListener("click", function () { d.color = c; drawPrev(); drawPick(); });
      swRow.appendChild(b);
    });
  }
  var exIn = h("input", { class: "edi", type: "date", "aria-label": "Scadenza abbonamento" }); exIn.value = d.expiry;
  exIn.addEventListener("input", function () { d.expiry = exIn.value; });
  var keys = Object.keys(state.cal).filter(function (k) { return state.cal[k] && state.cal[k].d > 0; }).sort();
  var summary = h("div", { class: "wmeta", text: keys.length ? keys.length + (keys.length === 1 ? " allenamento registrato" : " allenamenti registrati") + " · primo il " + dayLabel(keys[0]) + " · " + state.hist.length + (state.hist.length === 1 ? " settimana archiviata" : " settimane archiviate") : "Nessun allenamento registrato per ora." });
  function close() { if (ovl.parentNode) ovl.parentNode.removeChild(ovl); }
  var photoBtn = h("button", { class: "aibtn alt", type: "button", text: "Scegli una foto", onclick: function () { file.click(); } });
  var rmPhoto = h("button", { class: "aibtn alt", type: "button", text: "Togli la foto", onclick: function () { d.photo = ""; drawPrev(); drawPick(); } });
  sheet.appendChild(prevHold); sheet.appendChild(tiles);
  var nav = h("div", { class: "seg4", role: "group", "aria-label": "Sezioni del profilo" }), secs = { p: pP, o: pO, f: pF, d: pD };
  function showSec(k) {
    Object.keys(secs).forEach(function (x) { secs[x].hidden = x !== k; });
    nav.textContent = "";
    [["p", "Profilo"], ["o", "Obiettivi"], ["f", "Preferenze"], ["d", "Dati"]].forEach(function (o) {
      nav.appendChild(h("button", { class: "segb", type: "button", text: o[1], "aria-pressed": o[0] === k ? "true" : "false", onclick: function () { showSec(o[0]); } }));
    });
  }
  sheet.appendChild(nav); sheet.appendChild(pP); sheet.appendChild(pO); sheet.appendChild(pF); sheet.appendChild(pD);
  pP.appendChild(field("Nome", nameIn));
  pP.appendChild(h("div", {}, h("div", { class: "edl", text: "Foto" }), h("div", { class: "mv" }, photoBtn, rmPhoto)));
  pP.appendChild(file);
  pP.appendChild(h("div", {}, h("div", { class: "edl", text: "Avatar e colore" }), emoRow, h("div", { class: "mt" }), swRow));
  var wsess = weekSessions(), gHold = h("div", { class: "phead" });
  function drawGoal() {
    gHold.textContent = "";
    gHold.appendChild(ringEl(wsess / d.goal, 72, wsess + "/" + d.goal));
    var minus = h("button", { class: "mvb", type: "button", text: "−", "aria-label": "Un allenamento in meno", onclick: function () { if (d.goal > 1) { d.goal--; drawGoal(); } } });
    var plus = h("button", { class: "mvb", type: "button", text: "+", "aria-label": "Un allenamento in più", onclick: function () { if (d.goal < 7) { d.goal++; drawGoal(); } } });
    gHold.appendChild(h("div", {}, h("div", { class: "wmeta", text: "Allenamenti a settimana" }), h("div", { class: "mv rr" }, minus, h("span", { class: "rv", text: d.goal + (d.goal === 1 ? " allenamento" : " allenamenti") }), plus)));
  }
  drawGoal();
  pO.appendChild(h("div", {}, h("div", { class: "edl", text: "Obiettivo settimanale" }), gHold));
  var al = achList(), aon = al.filter(function (a) { return a.cur >= a.goal; }).length;
  var nT = keys.length;
  [[String(nT), nT === 1 ? "Allenamento" : "Allenamenti"], [String(bestStreak()), "Miglior serie di settimane"], [aon + "/" + al.length, "Traguardi"]].forEach(function (t) {
    tiles.appendChild(h("div", { class: "ptile" }, h("b", { text: t[0] }), h("span", { text: t[1] })));
  });
  var det = h("details", { class: "sec" }, h("summary", { text: "Traguardi · " + aon + "/" + al.length })); det.open = true;
  var bg = h("div", { class: "badges" });
  al.forEach(function (a) {
    var on = a.cur >= a.goal;
    var bdEl = h("div", { class: "bd" + (on ? " on" : "") }, h("div", { class: "bi", text: a.icon }), h("b", { text: a.title }), h("span", { text: on ? a.desc : a.desc + " · " + Math.min(a.cur, a.goal) + "/" + a.goal }));
    if (on) {
      bdEl.setAttribute("role", "button"); bdEl.setAttribute("tabindex", "0");
      var when = state.profile.ach && state.profile.ach[a.id] ? new Date(state.profile.ach[a.id] + "T12:00:00").toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" }) : "";
      var play = function () { showMedal([{ icon: a.icon, title: a.title, desc: a.desc, kicker: when ? "Ottenuto il " + when : "Traguardo ottenuto" }]); };
      bdEl.addEventListener("click", play);
      bdEl.addEventListener("keydown", function (ev) { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); play(); } });
    }
    bg.appendChild(bdEl);
  });
  det.appendChild(bg); pO.appendChild(det);
  var pdet = h("details", { class: "sec" }, h("summary", { text: "Preferenze" }));
  function chips(label, opts, get, set) {
    var wrap = h("div", {}, h("div", { class: "edl", text: label })), row = h("div", { class: "chips mt" });
    function draw() {
      row.textContent = "";
      opts.forEach(function (o) {
        var b = h("button", { class: "segb", type: "button", text: o[1], "aria-pressed": get() === o[0] ? "true" : "false" });
        b.addEventListener("click", function () { set(o[0]); draw(); });
        row.appendChild(b);
      });
    }
    draw(); wrap.appendChild(row); return wrap;
  }
  pdet.appendChild(chips("Recupero standard", [[0, "Automatico"], [60, "60 s"], [90, "90 s"], [120, "2 min"], [180, "3 min"]], function () { return d.prefs.rest; }, function (v) { d.prefs.rest = v; }));
  pdet.appendChild(h("div", { class: "mt" }));
  pdet.appendChild(chips("Salto di carico proposto", [[0, "Automatico"], [2.5, "2,5 kg"], [5, "5 kg"]], function () { return d.prefs.step; }, function (v) { d.prefs.step = v; }));
  pdet.appendChild(h("div", { class: "mt" }));
  pdet.appendChild(chips("Tema", [["auto", "Come il telefono"], ["light", "Chiaro"], ["dark", "Scuro"]], function () { return d.prefs.theme; }, function (v) { d.prefs.theme = v; }));
  pdet.appendChild(h("div", { class: "mt" }));
  pdet.appendChild(chips("Tasti grandi", [[false, "No"], [true, "Sì"]], function () { return d.prefs.xl; }, function (v) { d.prefs.xl = v; }));
  pdet.appendChild(h("div", { class: "wmeta mt", text: "Il recupero scelto per un singolo esercizio ha sempre la precedenza. Le preferenze si applicano quando salvi il profilo." }));
  pdet.open = true; pF.appendChild(pdet);
  pD.appendChild(field("Scadenza abbonamento", exIn));
  pD.appendChild(summary);
  pD.appendChild(h("button", { class: "aibtn alt", type: "button", text: "Guida all'app", onclick: function () { openGuide(); } }));
  pD.appendChild(backupSection(msg));
  if (IS_PWA) pD.appendChild(wakeSection());
  sheet.appendChild(msg);
  var foot = h("div", { class: "pfoot" });
  foot.appendChild(h("button", { class: "aibtn", type: "button", text: "Salva profilo", onclick: function () {
    var nm = (d.name || "").trim();
    if (!nm) { msg.textContent = "Scrivi un nome."; return; }
    d.name = nm.slice(0, 20);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d.expiry || "")) d.expiry = prof().expiry;
    state.profile = { name: d.name, emoji: d.emoji, color: d.color, photo: d.photo, expiry: d.expiry, goal: d.goal, prefs: d.prefs, ach: (state.profile && state.profile.ach) || undefined, gm: state.profile && state.profile.gm, guide: (state.profile && state.profile.guide) || 1 };
    persist(); applyPrefs(); refreshWho(); renderExpiry(); close();
    if (current === STATS) renderDay();
  } }));
  foot.appendChild(h("button", { class: "reset", type: "button", text: "Chiudi senza salvare", onclick: close }));
  sheet.appendChild(foot); showSec("p");
  ovl.appendChild(sheet);
  ovl.addEventListener("click", function (ev) { if (ev.target === ovl) close(); });
  drawPrev(); drawPick();
  document.body.appendChild(ovl);
}


/* ---------- condividi scheda ---------- */
function nhash(n) {
  var x = 2166136261;
  for (var i = 0; i < n.length; i++) { x ^= n.charCodeAt(i); x = Math.imul(x, 16777619) >>> 0; }
  var t = (x % 46656).toString(36); while (t.length < 3) t = "0" + t; return t;
}
function catalog() {
  var byName = {}, byHash = {};
  DAYS0.forEach(function (d) { d.ex.forEach(function (e) { if (!byName[e[0]]) byName[e[0]] = e; if (!byHash[nhash(e[0])]) byHash[nhash(e[0])] = e; }); });
  return { byName: byName, byHash: byHash };
}
function planCode() {
  var cat = catalog(), sx = function (t) { return String(t == null ? "" : t).replace(/×/g, "x"); }, enc = encodeURIComponent;
  var out = DAYS.map(function (day) {
    var o0 = DAYS0.filter(function (d) { return d.id === day.id; })[0] || {};
    var ex = day.ex.map(function (e) {
      var c = (o0.ex || []).filter(function (x) { return x[0] === e[0]; })[0] || cat.byName[e[0]];
      if (c && (cat.byHash[nhash(e[0])] || [])[0] === e[0] && (e[3] || "") === (c[3] || "") && (e[4] || "") === (c[4] || "")) return "k" + nhash(e[0]) + enc(sx(e[1]));
      return "u" + [enc(e[0]), enc(sx(e[1])), enc(e[3] || ""), enc(e[4] || "")].join("|");
    });
    return [day.id, day.name === o0.name ? "" : enc(day.name), day.focus === o0.focus ? "" : enc(day.focus), ex.join(",")].join("|");
  });
  return "SCHEDA2:" + out.join(";");
}
function parseCode(txt) {
  var t = String(txt || "").trim();
  var ids = DAYS0.map(function (d) { return d.id; }), days = [], dec = function (x) { return decodeURIComponent(x); };
  var un = function (x) { return String(x).replace(/(\d)x(\d)/g, "$1×$2"); };
  try {
    var m2 = t.replace(/\s+/g, "").match(/SCHEDA2:(.+)/);
    if (m2) {
      var cat = catalog();
      m2[1].split(";").slice(0, 7).forEach(function (ds) {
        var p = ds.split("|"), d0 = DAYS0.filter(function (d) { return d.id === p[0]; })[0];
        if (!d0) return;
        var ex = [];
        (ds.split("|").slice(3).join("|")).split(",").slice(0, 20).forEach(function (en) {
          if (!en) return;
          if (en.charAt(0) === "k") {
            var hh = en.slice(1, 4), c = d0.ex.filter(function (x) { return nhash(x[0]) === hh; })[0] || cat.byHash[hh]; if (!c) return;
            ex.push([c[0], un(dec(en.slice(4))), "", c[3] || "", c[4] || ""]);
          } else if (en.charAt(0) === "u") {
            var q = en.slice(1).split("|"), nm = dec(q[0] || "").trim(); if (!nm) return;
            ex.push([nm.slice(0, 60), un(dec(q[1] || "")).slice(0, 12), "", dec(q[2] || "").slice(0, 60), dec(q[3] || "").slice(0, 200)]);
          }
        });
        if (ex.length) days.push({ id: d0.id, name: (p[1] ? dec(p[1]) : d0.name).slice(0, 30), focus: (p[2] ? dec(p[2]) : d0.focus).slice(0, 60), ex: ex });
      });
      return days.length ? days : null;
    }
    var t1 = t.replace(/\s+/g, ""), i = t1.indexOf("SCHEDA1:"); if (i < 0) return null;
    var o = JSON.parse(decodeURIComponent(escape(atob(t1.slice(i + 8)))));
    if (!o || !Array.isArray(o.days)) return null;
    o.days.slice(0, 7).forEach(function (d) {
      if (!d || ids.indexOf(d.id) < 0 || !Array.isArray(d.ex)) return;
      var ex = [];
      d.ex.slice(0, 20).forEach(function (e) {
        if (!Array.isArray(e) || typeof e[0] !== "string" || !e[0].trim()) return;
        ex.push([String(e[0]).slice(0, 60), String(e[1] == null ? "" : e[1]).slice(0, 12), "", String(e[3] == null ? "" : e[3]).slice(0, 20), String(e[4] == null ? "" : e[4]).slice(0, 200)]);
      });
      if (ex.length) days.push({ id: d.id, name: String(d.name || "").slice(0, 30), focus: String(d.focus || "").slice(0, 60), ex: ex });
    });
    return days.length ? days : null;
  } catch (e) { return null; }
}
function shareCardPlan() {
  var card = h("div", { class: "card" });
  card.appendChild(h("div", { class: "cardlabel", text: "Condividi la scheda" }));
  card.appendChild(h("div", { class: "wmeta", text: "Copia il codice e mandalo a un amico (WhatsApp, messaggi). Contiene esercizi e serie, non i tuoi carichi né i tuoi dati." }));
  card.appendChild(copyButton("Copia il codice della scheda", planCode));
  card.appendChild(h("div", { class: "edl mt", text: "Hai ricevuto un codice?" }));
  var ta = h("textarea", { class: "ta", rows: "3", placeholder: "Incolla qui il codice SCHEDA2:…", "aria-label": "Codice scheda da importare" });
  var msg = h("div", { class: "wmeta" });
  var go = h("button", { class: "aibtn", type: "button", text: "Aggiungi all'archivio" });
  go.addEventListener("click", function () {
    var days = parseCode(ta.value);
    if (!days) { msg.textContent = "Codice non valido: copialo di nuovo per intero."; return; }
    if (state.archive.filter(function (x) { return !x.auto; }).length >= 12) { msg.textContent = "Hai già 12 schede salvate: eliminane una."; return; }
    state.archive.push({ id: "a" + Date.now(), name: "Ricevuta · " + dayLabel(isoOf(new Date())), date: isoOf(new Date()), auto: false, days: days });
    persist(); renderStats();
  });
  card.appendChild(ta); card.appendChild(go); card.appendChild(msg);
  card.appendChild(h("div", { class: "wmeta", text: "La scheda ricevuta finisce nell'archivio: tocca «Usa» per attivarla. Prima ne salvo una copia della tua." }));
  return card;
}

/* ---------- guida ---------- */
var GUIDE = [
  ["✅", "Spunta gli esercizi", "Tocca il quadrato a destra per segnare un esercizio come fatto in un colpo. Per tenere il conto serie per serie, tocca i numeri 1, 2, 3: l'esercizio è fatto quando le hai finite e parte il timer di recupero."],
  ["📝", "Tocca il nome", "Si apre il pannello dell'esercizio: nota tecnica, cambio delle serie, recupero, ripetizioni per il massimale stimato, «Salta», «Sostituisci» e spostamento."],
  ["🏋️", "Carichi e settimana", "Tocca la cella gialla per cambiare il carico. A fine settimana vai in Statistiche → Settimana e tocca «Azzera settimana»: salva lo storico e riparti da zero."],
  ["📊", "Statistiche e profilo", "Statistiche ha quattro sezioni: Settimana, Forza, Scheda, Storico. In alto a destra, nel tuo profilo, trovi obiettivo, traguardi, preferenze e backup dei dati."]
];
function openGuide(done) {
  var ovl = h("div", { class: "ovl", role: "dialog", "aria-modal": "true", "aria-label": "Guida" }), sheet = h("div", { class: "sheet" });
  var i = 0, body = h("div", { class: "gd" }), dots = h("div", { class: "gdots" });
  var next = h("button", { class: "aibtn", type: "button" });
  function close() { markGuide(); if (ovl.parentNode) ovl.parentNode.removeChild(ovl); if (done) done(); }
  function draw() {
    var g = GUIDE[i]; body.textContent = ""; dots.textContent = "";
    body.appendChild(h("div", { class: "gi", text: g[0] })); body.appendChild(h("h2", { text: g[1] })); body.appendChild(h("p", { text: g[2] }));
    GUIDE.forEach(function (x, j) { dots.appendChild(h("span", { class: "gdot" + (j === i ? " on" : "") })); });
    next.textContent = i === GUIDE.length - 1 ? "Ho capito" : "Avanti";
  }
  next.addEventListener("click", function () { if (i < GUIDE.length - 1) { i++; draw(); } else close(); });
  sheet.appendChild(body); sheet.appendChild(dots); sheet.appendChild(next);
  sheet.appendChild(h("button", { class: "reset", type: "button", text: "Salta la guida", onclick: close }));
  ovl.appendChild(sheet); draw(); document.body.appendChild(ovl);
}
function guideSeen() {
  try { if (localStorage.getItem("scheda-guide")) return true; } catch (e) {}
  return !!(state.profile && state.profile.guide);
}
function markGuide() {
  try { localStorage.setItem("scheda-guide", "1"); } catch (e) {}
  if (!state.profile) state.profile = {};
  if (!state.profile.guide) { state.profile.guide = 1; try { persist(); } catch (e2) {} }
}
function maybeGuide() {
  if (guideSeen()) return;
  var p = state.profile || {}, n = function (o) { return Object.keys(o || {}).length; };
  var used = n(state.cal) || (state.hist || []).length || n(state.done) || n(state.sets) || n(state.loads) || n(state.feel) || n(state.skip) || n(state.sub) || n(state.rate)
    || ((state.body && ((state.body.w || []).length || (state.body.m || []).length)) ? 1 : 0) || p.photo || p.emoji || p.color || (p.name && p.name !== "Nicholas");
  markGuide();
  if (!used) openGuide();
}


/* ---------- oggi: stanchezza + versione veloce ---------- */
function lastVote(dayId) { var r = state.hist[state.hist.length - 1]; return r && r.rate && r.rate[dayId] > 0 ? r.rate[dayId] : 0; }
function quickKeep(d) {
  var ord = ordOf(d), keepN = Math.ceil(ord.length * 0.6), keep = {};
  ord.map(function (i, pos) { var k = keyOf(d, i); return { i: i, s: (state.done[k] ? 0 : 1) * 100 + pos }; })
    .sort(function (a, b) { return a.s - b.s; }).slice(0, keepN).forEach(function (x) { keep[x.i] = 1; });
  return keep;
}
function estMin(d, keep) {
  var t = 0;
  ordOf(d).forEach(function (i) {
    if (keep && !keep[i]) return;
    var k = keyOf(d, i), e = exAt(d, i), sm = /^(\d+)/.exec(e[1]), sets = state.sn[k] || (sm ? +sm[1] : 2), rest = restBase(d, i);
    if (keep) rest = Math.min(rest, 75);
    t += sets * (rest + 40);
  });
  return Math.max(5, Math.round(t / 300) * 5);
}
function pruneFeel() { var ks = Object.keys(state.feel).sort(); while (ks.length > 90) delete state.feel[ks.shift()]; }
function todayCard(d) {
  var day = DAYS[d], iso = isoOf(new Date()), card = h("div", { class: "card tc" });
  card.appendChild(h("div", { class: "cardlabel", text: "Come ti senti oggi?" }));
  var row = h("div", { class: "feel", role: "group", "aria-label": "Come ti senti oggi" });
  function rerender() { persist(); var y2 = window.pageYOffset || document.documentElement.scrollTop || 0; renderDay(); window.scrollTo(0, y2); }
  [[1, "😴 Stanco"], [2, "🙂 Normale"], [3, "💪 Carico"]].forEach(function (o) {
    row.appendChild(h("button", { class: "segb", type: "button", text: o[1], "aria-pressed": state.feel[iso] === o[0] ? "true" : "false",
      onclick: function () { if (state.feel[iso] === o[0]) delete state.feel[iso]; else { state.feel[iso] = o[0]; pruneFeel(); } rerender(); } }));
  });
  card.appendChild(row);
  var f = state.feel[iso], lv = lastVote(day.id), tx = "";
  if (f === 1) tx = "Giornata no: tieni i carichi di sempre, oggi non ti propongo aumenti." + (lv && lv <= 2 ? " Anche la volta scorsa è stata dura (" + lv + "/5): resta leggero." : " Se vuoi accorciare, usa la versione veloce.");
  else if (f === 2) tx = "Segui la scheda come da programma.";
  else if (f === 3) tx = "Giornata buona: dove le serie ti escono facili prova l'aumento proposto." + (lv >= 4 ? " La volta scorsa è andata bene (" + lv + "/5): è il giorno per spingere." : "");
  if (tx) card.appendChild(h("div", { class: "wmeta", text: tx }));
  var active = !!state.quick[day.id], keep = quickKeep(d), n = ordOf(d).length, kn = Object.keys(keep).length;
  var qb = h("button", { class: "reset", type: "button", "aria-pressed": active ? "true" : "false",
    text: active ? "⏱ Versione veloce attiva · tocca per tornare alla scheda intera" : "⏱ Versione veloce · ~" + estMin(d, keep) + " min invece di ~" + estMin(d, null) + " min" });
  qb.style.marginTop = "10px";
  qb.addEventListener("click", function () {
    if (active) {
      (state.quick[day.id] || []).forEach(function (k) { delete state.skip[k]; });
      delete state.quick[day.id];
    } else {
      var list = [];
      ordOf(d).forEach(function (i) { var k = keyOf(d, i); if (!keep[i] && !state.done[k] && !state.skip[k]) { state.skip[k] = true; delete state.sets[k]; list.push(k); } });
      state.quick[day.id] = list;
    }
    rerender();
  });
  card.appendChild(qb);
  if (!active) card.appendChild(h("div", { class: "wmeta", text: "Tiene " + kn + " esercizi su " + n + " (i primi della lista, già fatti inclusi), mette gli altri come «saltato» e porta il recupero a 75 s al massimo. Si può annullare." }));
  return card;
}
function favCard() {
  var names = Object.keys(state.fav).filter(function (n) { return state.fav[n]; });
  if (!names.length) return null;
  var card = h("div", { class: "card" });
  card.appendChild(h("div", { class: "cardlabel", text: "Preferiti e da evitare" }));
  names.sort(function (a, b) { return state.fav[b] - state.fav[a]; }).forEach(function (n) {
    var del = h("button", { class: "mvb", type: "button", text: "Togli" });
    del.addEventListener("click", function () { delete state.fav[n]; persist(); renderStats(); });
    card.appendChild(h("div", { class: "chg" }, h("span", { text: (state.fav[n] > 0 ? "♥ " : "✕ ") + n }), del));
  });
  card.appendChild(h("div", { class: "wmeta", text: "Nei sostituti i preferiti compaiono per primi e quelli da evitare per ultimi. Li imposti toccando il nome di un esercizio." }));
  return card;
}

/* ---------- riepilogo settimana ---------- */
function recapData() {
  var now = new Date(), mon = mondayOf(now), prev = new Date(mon); prev.setDate(prev.getDate() - 7);
  var pm = isoOf(prev), cm = isoOf(mon), cur = weekNow(), hs = state.hist, rec = null, base = null, live = false, wkIso = cm;
  if (cur.done > 0) {
    live = true; rec = { done: cur.done, total: cur.total, days: cur.days, loads: cur.loads, rate: state.rate }; base = hs[hs.length - 1];
    var hasThisWeek = Object.keys(state.cal).some(function (k) { var e = state.cal[k]; return e && e.d > 0 && isoOf(mondayOf(isoToDate(k))) === cm; });
    wkIso = (now.getDay() === 1 && !hasThisWeek) ? pm : cm;
  } else if (hs.length) {
    var last = hs[hs.length - 1];
    if (last.wk === pm || last.wk === cm) { rec = last; base = hs[hs.length - 2]; wkIso = last.wk; }
  }
  if (!rec) return null;
  var sessions = 0;
  Object.keys(state.cal).forEach(function (k) { var e = state.cal[k]; if (e && e.d > 0 && isoOf(mondayOf(isoToDate(k))) === wkIso) sessions++; });
  var up = base ? changes(base, rec).filter(function (c) { return c.to > c.from; }) : [];
  var sk = live ? Object.keys(state.skip).filter(function (k) { return state.skip[k]; }).length : 0;
  return { rec: rec, live: live, sessions: sessions, up: up, skipped: sk, vote: avgOf(rateVals(rec.rate)), wk: wkIso };
}
function openRecap() {
  var r = recapData(), ovl = h("div", { class: "ovl", role: "dialog", "aria-modal": "true", "aria-label": "Riepilogo della settimana" }), sheet = h("div", { class: "sheet" });
  function close() { if (ovl.parentNode) ovl.parentNode.removeChild(ovl); }
  sheet.appendChild(h("h2", { text: "Riepilogo della settimana" }));
  if (!r) {
    sheet.appendChild(h("div", { class: "wmeta", text: "Non c'è ancora nessuna settimana da riassumere: segna qualche esercizio e torna qui." }));
  } else {
    var goal = prof().goal, p = r.rec;
    sheet.appendChild(h("div", { class: "wmeta", text: "Settimana del " + dayLabel(r.wk) }));
    sheet.appendChild(h("div", { class: "phead" }, ringEl(r.sessions / goal, 72, r.sessions + "/" + goal),
      h("div", {}, h("b", { text: r.sessions >= goal ? "Obiettivo centrato" : r.sessions + (r.sessions === 1 ? " allenamento" : " allenamenti") + " su " + goal }),
        h("div", { class: "wmeta", text: p.done + "/" + p.total + " esercizi · " + pct(p.done, p.total) + "%" }))));
    var lines = [];
    if (r.vote !== null) lines.push("Voto medio: " + fmt(Math.round(r.vote * 10) / 10) + " / 5");
    if (r.skipped) lines.push(r.skipped + (r.skipped === 1 ? " esercizio saltato" : " esercizi saltati"));
    lines.forEach(function (t) { sheet.appendChild(h("div", { class: "wmeta", text: t })); });
    if (r.up.length) {
      var c = h("div", {}, h("div", { class: "edl", text: "Carichi saliti" }));
      r.up.slice(0, 5).forEach(function (u) { c.appendChild(h("div", { class: "chg" }, h("span", { text: keyLabel(u.k) }), h("b", { text: fmt(u.from) + " → " + fmt(u.to) + " kg" }))); });
      sheet.appendChild(c);
    } else sheet.appendChild(h("div", { class: "wmeta", text: "Nessun carico è salito rispetto alla settimana prima: va bene anche così." }));
    var wk = h("div", {}, h("div", { class: "edl", text: "Giorni" }));
    DAYS.forEach(function (day) { var s = p.days && p.days[day.id]; if (s) wk.appendChild(h("div", { class: "drow" }, h("span", { class: "dn", text: day.tab + " · " + day.name }), mbar(pct(s.d, s.n), s.n > 0 && s.d === s.n), h("span", { class: "dc", text: s.d + "/" + s.n }))); });
    sheet.appendChild(wk);
    if (r.live) {
      sheet.appendChild(h("button", { class: "aibtn", type: "button", text: "Archivia e riparti da zero", onclick: function () { archiveWeek(); close(); } }));
      sheet.appendChild(h("div", { class: "wmeta", text: "Salva la settimana nello storico e toglie le spunte." }));
    }
  }
  sheet.appendChild(h("button", { class: r && r.live ? "reset" : "aibtn", type: "button", text: r && r.live ? "Più tardi" : "Chiudi", onclick: close }));
  ovl.appendChild(sheet); ovl.addEventListener("click", function (ev) { if (ev.target === ovl) close(); });
  document.body.appendChild(ovl);
}
function maybeRecap() {
  var now = new Date(); if (now.getDay() !== 1) return;
  var iso = isoOf(now);
  try { if (localStorage.getItem("scheda-recap") === iso) return; } catch (e) { return; }
  if (document.querySelector(".ovl") || !recapData()) return;
  try { localStorage.setItem("scheda-recap", iso); } catch (e2) {}
  openRecap();
}

/* ---------- importa scheda da testo ---------- */
function parsePlanText(text) {
  var lines = String(text || "").replace(/\r/g, "").split("\n"), days = [], cur = null, warn = [], setsRx = /(\d+)\s*[x×*]\s*(\d+(?:\s*[-–]\s*\d+)?)/i;
  var hdRx = /^\s*(?:[#*•\-]+\s*)?(?:giorno|day)\s*([1-7])\b(.*)$/i, wdRx = /^\s*(?:[#*•\-]+\s*)?(luned[iì]|marted[iì]|mercoled[iì]|gioved[iì]|venerd[iì]|sabato|domenica)(?![a-zà-ù])(.*)$/i;
  var anyHeader = lines.some(function (l) { return !setsRx.test(l) && (hdRx.test(l) || wdRx.test(l)); });
  function newDay(rest, fallback) {
    var t = String(rest || "").replace(/^[\s·–—:\-|)\].]+/, ""), par = /\(([^)]*)\)/.exec(t);
    var nm = t.replace(/\([^)]*\)/, "").replace(/[\s·–—:\-|*#]+$/, "").trim();
    if (nm.length > 2 && nm === nm.toUpperCase() && nm !== nm.toLowerCase()) nm = nm.toLowerCase().replace(/(^|\s)(\S)/g, function (x, a, b) { return a + b.toUpperCase(); });
    cur = { name: (nm || fallback).slice(0, 30), focus: par ? par[1].slice(0, 60) : "", ex: [] }; days.push(cur);
  }
  var blank = 0;
  lines.forEach(function (raw) {
    var l = raw.trim();
    if (!l) { blank++; return; }
    var isEx = setsRx.test(l), hm = !isEx && (hdRx.exec(l) || wdRx.exec(l));
    if (hm) { newDay(hm[2], DAYS0[days.length] ? DAYS0[days.length].name : "Giorno " + (days.length + 1)); blank = 0; return; }
    if (!isEx) { blank++; return; }
    if (!cur || (!anyHeader && blank > 0 && cur.ex.length)) newDay("", DAYS0[days.length] ? DAYS0[days.length].name : "Giorno " + (days.length + 1));
    blank = 0;
    var body = l.replace(/^\s*(?:[-•*·>]|\d{1,2}[.)])\s*/, ""), m = setsRx.exec(body);
    var name = body.slice(0, m.index).replace(/[\s@\-–—:|,]+$/, "").replace(/\([^)]*\)/g, "").trim();
    var after = body.slice(m.index + m[0].length);
    if (!name) name = after.replace(/\([^)]*\)/g, "").replace(/\d+(?:[.,]\d+)?\s*kg/ig, "").replace(/^[\s@\-–—:|,]+|[\s@\-–—:|,]+$/g, "").trim();
    if (!name) return;
    var kgm = /(\d+(?:[.,]\d+)?)\s*kg/i.exec(body), note = /\(([^)]*)\)/.exec(body), side = /per parte|per lato|\/lato/i.test(body);
    cur.ex.push([name.slice(0, 60), (m[1] + "×" + m[2].replace(/\s+/g, "").replace("–", "-")), kgm ? kgm[1].replace(".", ",") : "", side ? "per parte" : "", note ? note[1].replace(/per parte,?\s*/i, "").trim().slice(0, 200) : ""]);
  });
  days = days.filter(function (d) { return d.ex.length; });
  if (days.length > 5) { warn.push("Ho letto " + days.length + " giorni: tengo solo i primi 5."); days = days.slice(0, 5); }
  days.forEach(function (d) { if (d.ex.length > 20) { warn.push(d.name + ": tengo solo i primi 20 esercizi."); d.ex = d.ex.slice(0, 20); } });
  return { days: days.map(function (d, i) { return { id: DAYS0[i].id, name: d.name, focus: d.focus || DAYS0[i].focus, ex: d.ex }; }), warn: warn };
}
function importTextCard() {
  var card = h("div", { class: "card" });
  card.appendChild(h("div", { class: "cardlabel", text: "Importa una scheda da testo" }));
  card.appendChild(h("div", { class: "wmeta", text: "Incolla una scheda scritta altrove (messaggi, note, PDF copiato). Ogni giorno inizia con «Giorno 1», «Lunedì» o simili; ogni esercizio sta su una riga con serie e ripetizioni, per esempio «Lat Pulldown 3x8-10 60 kg»." }));
  var ta = h("textarea", { class: "ta", rows: "6", placeholder: "Giorno 1 - Torso\nChest Press 3x8-10 50 kg\n…", "aria-label": "Testo della scheda da importare" });
  var out = h("div", { class: "wmeta" }), found = null;
  var add = h("button", { class: "aibtn", type: "button", text: "Aggiungi all'archivio" }); add.hidden = true;
  var read = h("button", { class: "aibtn alt", type: "button", text: "Leggi la scheda" });
  read.addEventListener("click", function () {
    found = parsePlanText(ta.value); out.textContent = ""; add.hidden = true;
    if (!found.days.length) { out.textContent = "Non trovo esercizi. Scrivi ogni esercizio con serie e ripetizioni, per esempio «Squat 3x6-8»."; return; }
    var n = found.days.reduce(function (a, d) { return a + d.ex.length; }, 0);
    out.appendChild(h("div", { text: "Ho letto " + found.days.length + (found.days.length === 1 ? " giorno" : " giorni") + " e " + n + " esercizi:" }));
    found.days.forEach(function (d) { out.appendChild(h("div", { text: "• " + d.name + " — " + d.ex.length + " (" + d.ex.slice(0, 3).map(function (e) { return e[0]; }).join(", ") + (d.ex.length > 3 ? "…" : "") + ")" })); });
    found.warn.forEach(function (w) { out.appendChild(h("div", { text: "⚠ " + w })); });
    add.hidden = false;
  });
  add.addEventListener("click", function () {
    if (!found || !found.days.length) return;
    if (state.archive.filter(function (x) { return !x.auto; }).length >= 12) { out.textContent = "Hai già 12 schede salvate: eliminane una."; return; }
    state.archive.push({ id: "a" + Date.now(), name: "Importata · " + dayLabel(isoOf(new Date())), date: isoOf(new Date()), auto: false, days: found.days });
    persist(); renderStats();
  });
  card.appendChild(ta); card.appendChild(read); card.appendChild(out); card.appendChild(add);
  card.appendChild(h("div", { class: "wmeta", text: "La scheda letta finisce nell'archivio: controllala e tocca «Usa» per attivarla. I giorni che non importi restano come sono." }));
  return card;
}

/* ---------- punteggio di forza ---------- */
function serieOfKey(k) {
  for (var di = 0; di < DAYS.length; di++) for (var i = 0; i < DAYS[di].ex.length; i++) if (keyOf(di, i) === k) return exAt(di, i)[1];
  return "";
}
function scoreOf(loads, rp) {
  var best = {};
  Object.keys(loads || {}).forEach(function (k) {
    var name = k.slice(k.indexOf("-") + 1); if (!MAINRX.test(name)) return;
    var w = num(loads[k]); if (w === null || w <= 0) return;
    var r = (rp && rp[k]) || topReps(serieOfKey(k)), est = epley(w, r);
    if (!best[name] || est > best[name]) best[name] = est;
  });
  var names = Object.keys(best), sum = 0; names.forEach(function (n) { sum += best[n]; });
  return names.length ? { v: Math.round(sum), n: names.length } : null;
}
function strengthCard() {
  var pts = [];
  state.hist.slice(-11).forEach(function (r) { var s = scoreOf(r.loads, r.rp); if (s) pts.push({ v: s.v, l: dayLabel(r.wk) }); });
  var nowL = {}; DAYS.forEach(function (d, di) { d.ex.forEach(function (_, i) { nowL[keyOf(di, i)] = loadOf(di, i); }); });
  var now = scoreOf(nowL, state.reps); if (!now) return null;
  pts.push({ v: now.v, l: "ora" });
  var card = h("div", { class: "card" });
  card.appendChild(h("div", { class: "cardlabel", text: "Punteggio di forza" }));
  var prev = pts.length > 1 ? pts[pts.length - 2].v : null, dl = prev === null ? null : now.v - prev;
  card.appendChild(h("div", { class: "big" }, h("b", { text: String(now.v) }), h("span", { text: " punti" + (dl ? (dl > 0 ? " · ▲ +" : " · ▼ ") + dl + " dalla settimana scorsa" : (dl === 0 ? " · invariato" : "")) })));
  if (pts.length > 1) {
    var NS = "http://www.w3.org/2000/svg", W = 300, H = 56, mn = Math.min.apply(null, pts.map(function (p) { return p.v; })), mx = Math.max.apply(null, pts.map(function (p) { return p.v; })), rg = Math.max(1, mx - mn);
    var svg = document.createElementNS(NS, "svg"); svg.setAttribute("viewBox", "0 0 " + W + " " + H); svg.setAttribute("width", "100%"); svg.setAttribute("role", "img"); svg.setAttribute("aria-label", "Andamento del punteggio di forza");
    var d = pts.map(function (p, i) { return (i ? "L" : "M") + (6 + i * (W - 12) / (pts.length - 1)).toFixed(1) + " " + (H - 6 - (p.v - mn) / rg * (H - 12)).toFixed(1); }).join(" ");
    var pl = document.createElementNS(NS, "path"); pl.setAttribute("d", d); pl.setAttribute("fill", "none"); pl.setAttribute("stroke-width", "3"); pl.setAttribute("stroke-linecap", "round"); pl.setAttribute("stroke-linejoin", "round"); pl.setAttribute("style", "stroke: var(--accent);");
    svg.appendChild(pl); card.appendChild(svg);
  }
  card.appendChild(h("div", { class: "wmeta", text: "Somma dei massimali stimati (" + now.n + " esercizi principali). Sale quando aumenti carichi o ripetizioni, quindi è un solo numero da guardare nel tempo. Se sostituisci un esercizio principale il totale può cambiare." }));
  return card;
}

/* ---------- dischi e riscaldamento ---------- */
var PLATES = [25, 20, 15, 10, 5, 2.5, 1.25];
function barKg() { try { var v = parseFloat(localStorage.getItem("scheda-bar")); return v >= 0 ? v : 20; } catch (e) { return 20; } }
function plateText(total, bar) {
  if (total === null || total <= 0) return "Scrivi un carico per vedere i dischi.";
  if (total < bar) return "Il carico è sotto il peso del bilanciere (" + fmt(bar) + " kg).";
  var per = (total - bar) / 2, left = per, used = [];
  PLATES.forEach(function (p) { while (left + 1e-9 >= p) { used.push(p); left -= p; } });
  var got = bar + 2 * (per - left);
  if (!used.length) return "Solo il bilanciere (" + fmt(bar) + " kg).";
  return "Per lato: " + used.map(fmt).join(" + ") + (left > 1e-6 ? " · con i dischi standard arrivi a " + fmt(got) + " kg" : "");
}
function warmText(w) {
  if (w === null || w < 30) return "Serve un carico da 30 kg in su.";
  var seen = {}, out = [];
  [[0.4, 10], [0.6, 5], [0.8, 3]].forEach(function (s) { var x = Math.round(w * s[0] / 2.5) * 2.5; if (x >= 10 && x < w && !seen[x]) { seen[x] = 1; out.push(fmt(x) + " kg × " + s[1]); } });
  return out.length ? out.join("  ·  ") : "Il carico è troppo basso per un riscaldamento a parte.";
}
function toolsBlock(kg) {
  var wrap = h("div", { class: "tools" });
  var wl = h("div", { class: "wmeta" }), pl = h("div", { class: "wmeta" }), bar = barKg();
  var chips = h("div", { class: "chips" });
  function draw() {
    var w = num(kg.value);
    wl.textContent = "Riscaldamento: " + warmText(w);
    pl.textContent = plateText(w, bar);
    chips.textContent = "";
    chips.appendChild(h("span", { class: "wmeta", text: "Bilanciere" }));
    [0, 15, 20].forEach(function (b) {
      var bt = h("button", { class: "segb", type: "button", text: b ? b + " kg" : "Nessuno", "aria-pressed": bar === b ? "true" : "false" });
      bt.addEventListener("click", function () { bar = b; try { localStorage.setItem("scheda-bar", String(b)); } catch (e) {} draw(); });
      chips.appendChild(bt);
    });
  }
  kg.addEventListener("input", draw); draw();
  wrap.appendChild(wl); wrap.appendChild(pl); wrap.appendChild(chips);
  return wrap;
}

/* ---------- altro: corpo ---------- */
function twoTap(btn, label, fn) {
  var armed = false, t = null;
  btn.addEventListener("click", function () {
    if (!armed) { armed = true; btn.textContent = "Tocca di nuovo"; t = setTimeout(function () { armed = false; btn.textContent = label; }, 3000); return; }
    clearTimeout(t); fn();
  });
}
function sparkEl(pts, w, hh) {
  var NS = "http://www.w3.org/2000/svg", svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 " + w + " " + hh); svg.setAttribute("width", "100%"); svg.setAttribute("role", "img");
  if (pts.length < 2) return svg;
  var vs = pts.map(function (p) { return p.v; }), mn = Math.min.apply(null, vs), mx = Math.max.apply(null, vs), rg = Math.max(0.5, mx - mn), pad = 6;
  var d = pts.map(function (p, i) { return (i ? "L" : "M") + (pad + i * (w - 2 * pad) / (pts.length - 1)).toFixed(1) + " " + (hh - pad - (p.v - mn) / rg * (hh - 2 * pad)).toFixed(1); }).join(" ");
  var pl = document.createElementNS(NS, "path"); pl.setAttribute("d", d); pl.setAttribute("fill", "none"); pl.setAttribute("stroke-width", "3"); pl.setAttribute("stroke-linecap", "round"); pl.setAttribute("stroke-linejoin", "round"); pl.setAttribute("style", "stroke: var(--accent);");
  svg.appendChild(pl);
  var last = pts[pts.length - 1], c = document.createElementNS(NS, "circle");
  c.setAttribute("cx", (pad + (pts.length - 1) * (w - 2 * pad) / (pts.length - 1)).toFixed(1)); c.setAttribute("cy", (hh - pad - (last.v - mn) / rg * (hh - 2 * pad)).toFixed(1)); c.setAttribute("r", "4"); c.setAttribute("style", "fill: var(--accent);");
  svg.appendChild(c); return svg;
}
function signed(x, u) { var r = Math.round(x * 10) / 10; return (r > 0 ? "+" : r < 0 ? "−" : "") + fmt(Math.abs(r)) + " " + u; }
function weightCard() {
  var card = h("div", { class: "card" }), W = state.body.w;
  card.appendChild(h("div", { class: "cardlabel", text: "Peso corporeo" }));
  var sorted = W.slice().sort(function (a, b) { return a.d < b.d ? -1 : 1; });
  if (sorted.length) {
    var last = sorted[sorted.length - 1];
    card.appendChild(h("div", { class: "big" }, h("b", { text: fmt(last.kg) }), h("span", { text: " kg · " + dayLabel(last.d) })));
    function ago(days) {
      var lim = new Date(isoToDate(last.d)); lim.setDate(lim.getDate() - days); var li = isoOf(lim), ref = null;
      sorted.forEach(function (e) { if (e.d <= li) ref = e; });
      return ref;
    }
    var parts = [], r7 = ago(7), r30 = ago(30);
    if (r7) parts.push(signed(last.kg - r7.kg, "kg") + " in 7 giorni");
    if (r30) parts.push(signed(last.kg - r30.kg, "kg") + " in 30 giorni");
    if (parts.length) card.appendChild(h("div", { class: "wmeta", text: parts.join(" · ") }));
    if (sorted.length > 1) card.appendChild(sparkEl(sorted.slice(-30).map(function (e) { return { v: e.kg }; }), 300, 64));
  } else card.appendChild(h("div", { class: "empty", text: "Segna il tuo peso quando vuoi: meglio sempre alla stessa ora (per esempio al mattino). Qui vedrai l'andamento." }));
  var kg = h("input", { class: "edi", type: "text", inputmode: "decimal", placeholder: "kg, es. 78,4", autocomplete: "off", "aria-label": "Peso in kg" });
  var dt = h("input", { class: "edi", type: "date", "aria-label": "Data della pesata" }); dt.value = isoOf(new Date());
  var msg = h("div", { class: "wmeta" });
  var sv = h("button", { class: "aibtn", type: "button", text: "Salva peso" });
  sv.addEventListener("click", function () {
    var v = num(kg.value);
    if (v === null || v < 20 || v > 400) { msg.textContent = "Scrivi un peso valido, per esempio 78,4."; return; }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dt.value)) { msg.textContent = "Scegli la data."; return; }
    state.body.w = state.body.w.filter(function (e) { return e.d !== dt.value; });
    state.body.w.push({ d: dt.value, kg: Math.round(v * 10) / 10 });
    state.body.w.sort(function (a, b) { return a.d < b.d ? -1 : 1; });
    if (state.body.w.length > 800) state.body.w = state.body.w.slice(-800);
    persist(); renderMore();
  });
  card.appendChild(h("div", { class: "mt" })); card.appendChild(kg); card.appendChild(dt); card.appendChild(sv); card.appendChild(msg);
  sorted.slice(-5).reverse().forEach(function (e) {
    var del = h("button", { class: "mvb", type: "button", text: "Elimina" });
    twoTap(del, "Elimina", function () { state.body.w = state.body.w.filter(function (x) { return x.d !== e.d; }); persist(); renderMore(); });
    card.appendChild(h("div", { class: "chg" }, h("span", { text: dayLabel(e.d) + " · " + fmt(e.kg) + " kg" }), del));
  });
  return card;
}
var MEAS = [["braccio", "Braccio"], ["avambraccio", "Avambraccio"], ["spalle", "Spalle"], ["petto", "Petto"], ["vita", "Vita"], ["fianchi", "Fianchi"], ["coscia", "Coscia"], ["polpaccio", "Polpaccio"]];
function measCard() {
  var card = h("div", { class: "card" });
  card.appendChild(h("div", { class: "cardlabel", text: "Misure (cm)" }));
  var M = state.body.m.slice().sort(function (a, b) { return a.d < b.d ? -1 : 1; }), any = false;
  MEAS.forEach(function (mm) {
    var pts = M.filter(function (e) { return e.v && e.v[mm[0]] > 0; }).map(function (e) { return { d: e.d, v: e.v[mm[0]] }; });
    if (!pts.length) return; any = true;
    var l = pts[pts.length - 1], p = pts.length > 1 ? pts[pts.length - 2] : null;
    var row = h("div", { class: "chg" }, h("span", {}, document.createTextNode(mm[1]), h("div", { class: "wmeta", text: p ? "prima " + fmt(p.v) + " cm (" + dayLabel(p.d) + ")" : dayLabel(l.d) })),
      h("b", { text: fmt(l.v) + " cm" + (p && l.v !== p.v ? " · " + signed(l.v - p.v, "") : "") }));
    card.appendChild(row);
    if (pts.length > 1) { var sp = sparkEl(pts.slice(-12), 300, 36); card.appendChild(sp); }
  });
  if (!any) card.appendChild(h("div", { class: "empty", text: "Misura con il metro sempre negli stessi punti e alla stessa ora. Scrivi solo quelle che ti interessano." }));
  var inputs = {}, grid = h("div", { class: "mgrid" });
  MEAS.forEach(function (mm) {
    var i = h("input", { class: "edi", type: "text", inputmode: "decimal", placeholder: "—", autocomplete: "off", "aria-label": mm[1] + " in cm" }); inputs[mm[0]] = i;
    grid.appendChild(h("label", { class: "edf" }, h("span", { class: "edl", text: mm[1] }), i));
  });
  var dt = h("input", { class: "edi", type: "date", "aria-label": "Data delle misure" }); dt.value = isoOf(new Date());
  var msg = h("div", { class: "wmeta" });
  var sv = h("button", { class: "aibtn", type: "button", text: "Salva misure" });
  sv.addEventListener("click", function () {
    var v = {}, n = 0;
    MEAS.forEach(function (mm) { var x = num(inputs[mm[0]].value); if (x !== null && x >= 5 && x <= 250) { v[mm[0]] = Math.round(x * 10) / 10; n++; } });
    if (!n) { msg.textContent = "Scrivi almeno una misura in cm."; return; }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dt.value)) { msg.textContent = "Scegli la data."; return; }
    var ex = state.body.m.filter(function (e) { return e.d === dt.value; })[0];
    if (ex) { Object.keys(v).forEach(function (k) { ex.v[k] = v[k]; }); } else state.body.m.push({ d: dt.value, v: v });
    if (state.body.m.length > 400) state.body.m = state.body.m.slice(-400);
    persist(); renderMore();
  });
  card.appendChild(h("div", { class: "mt" })); card.appendChild(grid); card.appendChild(dt); card.appendChild(sv); card.appendChild(msg);
  if (state.body.m.length) {
    var del = h("button", { class: "reset", type: "button", text: "Elimina l'ultima rilevazione di misure" });
    twoTap(del, "Elimina l'ultima rilevazione di misure", function () { var ls = state.body.m.slice().sort(function (a, b) { return a.d < b.d ? -1 : 1; }).pop(); state.body.m = state.body.m.filter(function (e) { return e !== ls; }); persist(); renderMore(); });
    card.appendChild(del);
  }
  return card;
}

/* foto progressi: salvate solo su questo telefono (IndexedDB), non nel backup */
function photoDB(cb) {
  try {
    var rq = indexedDB.open("scheda-photos", 1);
    rq.onupgradeneeded = function () { rq.result.createObjectStore("p", { keyPath: "id" }); };
    rq.onsuccess = function () { cb(rq.result); };
    rq.onerror = function () { cb(null); };
  } catch (e) { cb(null); }
}
function photoAll(cb) { photoDB(function (db) { if (!db) return cb(null); try { var r = db.transaction("p").objectStore("p").getAll(); r.onsuccess = function () { cb(r.result || []); }; r.onerror = function () { cb(null); }; } catch (e) { cb(null); } }); }
function photoPut(o, cb) { photoDB(function (db) { if (!db) return cb(false); try { var t = db.transaction("p", "readwrite"); t.objectStore("p").put(o); t.oncomplete = function () { cb(true); }; t.onerror = function () { cb(false); }; } catch (e) { cb(false); } }); }
function photoDel(id, cb) { photoDB(function (db) { if (!db) return cb(false); try { var t = db.transaction("p", "readwrite"); t.objectStore("p").delete(id); t.oncomplete = function () { cb(true); }; t.onerror = function () { cb(false); }; } catch (e) { cb(false); } }); }
function photoCard() {
  var card = h("div", { class: "card" });
  card.appendChild(h("div", { class: "cardlabel", text: "Foto dei progressi" }));
  card.appendChild(h("div", { class: "wmeta", text: "Le foto restano solo su questo telefono: non vanno online e non entrano nel backup. Scatta con la stessa luce e la stessa posa." }));
  var file = h("input", { type: "file", accept: "image/*" }); file.style.display = "none";
  var msg = h("div", { class: "wmeta" }), body = h("div", {});
  var add = h("button", { class: "aibtn", type: "button", text: "Aggiungi una foto", onclick: function () { file.click(); } });
  file.addEventListener("change", function () {
    var f = file.files && file.files[0]; if (!f) return;
    var rd = new FileReader();
    rd.onload = function () {
      var im = new Image();
      im.onload = function () {
        try {
          var S = 640, sc = Math.min(1, S / Math.max(im.width, im.height)), cv = document.createElement("canvas");
          cv.width = Math.round(im.width * sc); cv.height = Math.round(im.height * sc);
          cv.getContext("2d").drawImage(im, 0, 0, cv.width, cv.height);
          var o = { id: "p" + Date.now(), d: isoOf(new Date()), img: cv.toDataURL("image/jpeg", 0.75) };
          photoPut(o, function (ok) { if (ok) draw(); else msg.textContent = "Non riesco a salvare la foto su questo telefono."; });
        } catch (e) { msg.textContent = "Non riesco a usare questa foto."; }
      };
      im.onerror = function () { msg.textContent = "Non riesco a leggere questa foto."; };
      im.src = rd.result;
    };
    rd.onerror = function () { msg.textContent = "Non riesco a leggere questa foto."; };
    rd.readAsDataURL(f); file.value = "";
  });
  function draw() {
    photoAll(function (list) {
      body.textContent = "";
      if (list === null) { body.appendChild(h("div", { class: "wmeta", text: "Le foto non sono disponibili in questo browser." })); return; }
      list.sort(function (a, b) { return a.id < b.id ? -1 : 1; });
      if (!list.length) { body.appendChild(h("div", { class: "empty", text: "Ancora nessuna foto." })); return; }
      var grid = h("div", { class: "pgrid" });
      list.slice().reverse().forEach(function (p) {
        var im = h("img", { src: p.img, alt: "Foto del " + dayLabel(p.d) }), del = h("button", { class: "mvb", type: "button", text: "Elimina" });
        twoTap(del, "Elimina", function () { photoDel(p.id, draw); });
        grid.appendChild(h("div", { class: "pcell" }, im, h("div", { class: "wmeta", text: dayLabel(p.d) }), del));
      });
      body.appendChild(grid);
      if (list.length > 1) {
        body.appendChild(h("div", { class: "edl mt", text: "Confronto" }));
        var a = h("select", { class: "edi", "aria-label": "Prima" }), b = h("select", { class: "edi", "aria-label": "Dopo" }), out = h("div", { class: "pcmp" });
        list.forEach(function (p, i) { a.appendChild(h("option", { value: String(i), text: "Prima · " + dayLabel(p.d) })); b.appendChild(h("option", { value: String(i), text: "Dopo · " + dayLabel(p.d) })); });
        a.value = "0"; b.value = String(list.length - 1);
        function cmp() { out.textContent = ""; [list[+a.value], list[+b.value]].forEach(function (p) { out.appendChild(h("div", {}, h("img", { src: p.img, alt: "Foto del " + dayLabel(p.d) }), h("div", { class: "wmeta", text: dayLabel(p.d) }))); }); }
        a.addEventListener("change", cmp); b.addEventListener("change", cmp); cmp();
        body.appendChild(a); body.appendChild(b); body.appendChild(out);
      }
    });
  }
  card.appendChild(add); card.appendChild(file); card.appendChild(msg); card.appendChild(body); draw();
  return card;
}

/* ---------- altro (hub) ---------- */
function renderMore() {
  var view = document.getElementById("view");
  view.textContent = "";
  view.setAttribute("role", "tabpanel"); view.setAttribute("aria-labelledby", "tab-altro");
  view.appendChild(h("div", { class: "dayhead" }, h("h2", { text: "Altro" }), h("div", { class: "focus", text: "Corpo e strumenti" })));
  var secs = [["c", "Corpo"]];
  if (typeof LIB !== "undefined" && LIB.length) secs.push(["l", "Libreria"]);
  if (secs.length > 1) {
    var nav = h("div", { class: "seg", role: "group", "aria-label": "Sezioni" });
    secs.forEach(function (o) { nav.appendChild(h("button", { class: "segb", type: "button", text: o[1], "aria-pressed": moreSec === o[0] ? "true" : "false", onclick: function () { moreSec = o[0]; renderMore(); window.scrollTo(0, 0); } })); });
    view.appendChild(nav);
  } else moreSec = "c";
  if (moreSec === "l" && typeof libView === "function") libView(view);
  else { view.appendChild(weightCard()); view.appendChild(measCard()); view.appendChild(photoCard()); }
}

/* ---------- libreria esercizi ---------- */
var LIBDATA = {"lib":[{"id":"chest-press-machine","t":"Chest Press alla macchina","g":"Petto","p":["Grande pettorale"],"s":["Tricipiti","Deltoidi anteriori","Dentato anteriore","Core"],"e":["Regola il sedile in modo che le impugnature siano all'altezza del centro del petto.","Siediti con la schiena completamente appoggiata e porta le scapole indietro e in basso.","Impugna con i polsi dritti e i piedi ben appoggiati.","Espira e spingi in avanti fino a quasi estendere le braccia, senza bloccare i gomiti.","Fai una breve pausa e riporta le impugnature indietro lentamente, con controllo."],"r":["Lasciare che le spalle si arrotondino in avanti e si stacchino dallo schienale durante la spinta.","Inarcare la zona lombare o portare la testa fuori asse.","Bloccare i gomiti in alto o piegare i polsi."],"c":["Tieni le scapole 'incollate' allo schienale per tutta la serie.","Scegli un carico che ti permetta una discesa lenta e controllata.","Per aumentare la difficoltà puoi lavorare a un braccio per volta."],"v":[["A un braccio","Utile per aumentare la richiesta di stabilità del busto o riequilibrare i due lati."],["Presa neutra/stretta (se la macchina lo permette)","Da usare se la presa classica ti dà fastidio alle spalle."]],"sf":"Regola bene il sedile prima di iniziare e non forzare l'escursione se senti la spalla instabile. Evita di bloccare i gomiti a fine spinta.","ev":"In una ricerca EMG sponsorizzata da ACE su nove esercizi per il petto, la chest press alla macchina ha mostrato un'attivazione del grande pettorale inferiore all'80% rispetto alla panca con bilanciere (riferimento 100). Le fonti la presentano comunque come un'opzione stabile e adatta a lavorare con controllo.","f":[["ACE Fitness - Seated Chest Press","https://www.acefitness.org/resources/everyone/exercise-library/188/seated-chest-press/"],["ACE - An Evidence-Based Approach to Training the Chest","https://www.acefitness.org/resources/pros/expert-articles/8972/be-a-chest-day-champion-an-evidence-based-approach-to-training-the-chest/"]]},{"id":"incline-press","t":"Panca inclinata (macchina e manubri)","g":"Petto","p":["Grande pettorale (porzione clavicolare, alta)"],"s":["Deltoidi anteriori","Tricipiti","Piccolo pettorale","Dentato anteriore","Core"],"e":["Imposta la panca a circa 30-45 gradi e siediti con la schiena ben appoggiata.","Porta le scapole indietro e mantieni la colonna neutra.","Parti con i manubri all'altezza del petto, gomiti a circa 45 gradi dal busto.","Spingi verso l'alto e leggermente in avanti, fermandoti prima di bloccare i gomiti.","Scendi con controllo fino all'altezza del petto, mantenendo tensione."],"r":["Usare un'inclinazione troppo alta, che sposta il lavoro sulle spalle.","Inarcare la schiena per spingere più carico.","Far rimbalzare i pesi o lasciarli cadere velocemente."],"c":["Resta intorno ai 30-45 gradi di inclinazione per tenere il petto protagonista.","Trova una posizione dei gomiti comoda per le spalle: né troppo larghi né incollati ai fianchi.","Alla macchina cerca la stessa posizione di scapole: bloccate e ferme sullo schienale."],"v":[["Incline Machine Press","Quando vuoi spingere vicino al cedimento con una traiettoria guidata e stabile."],["Panca inclinata con manubri","Per una traiettoria più libera e un lavoro più simmetrico dei due lati."]],"sf":"Mantieni un carico controllabile e non bloccare i gomiti a fine spinta. Usa un'inclinazione moderata per non sovraccaricare la spalla.","ev":"Rodríguez-Ridao e colleghi (2020, 30 soggetti allenati) hanno rilevato la massima attivazione EMG della parte alta del pettorale a 30 gradi di inclinazione, mentre il deltoide anteriore aumentava con inclinazioni maggiori. ACE descrive la panca inclinata con manubri come mirata alla parte alta del petto.","f":[["NASM - Two-Arm Incline Dumbbell Chest Press","https://www.nasm.org/resource-center/exercise-library/two-arm-incline-dumbbell-chest-press"],["Rodríguez-Ridao et al. 2020 - Five bench inclinations, EMG (PMC)","https://pmc.ncbi.nlm.nih.gov/articles/PMC7579505"],["ACE - An Evidence-Based Approach to Training the Chest","https://www.acefitness.org/resources/pros/expert-articles/8972/be-a-chest-day-champion-an-evidence-based-approach-to-training-the-chest/"]]},{"id":"flat-bench","t":"Panca piana (Multipower e manubri)","g":"Petto","p":["Grande pettorale (porzioni media e inferiore)"],"s":["Tricipiti","Deltoidi anteriori","Dentato anteriore"],"e":["Sdraiati sulla panca con piedi saldi a terra e scapole portate indietro e in basso a contatto con la panca.","Impugna i manubri (o il bilanciere del Multipower) con polsi neutri e parti con le braccia distese.","Inspira e scendi lentamente verso il centro del petto, con i gomiti leggermente angolati.","Espira e spingi fino a ristendere le braccia, senza arcare la zona lombare.","Mantieni testa, spalle e bacino a contatto con la panca per tutta la serie."],"r":["Far rimbalzare i pesi sul petto.","Inarcare eccessivamente la schiena e staccare i glutei.","Piegare i polsi o perdere il controllo dei manubri."],"c":["Gomiti più stretti spostano più lavoro sui tricipiti, più larghi sul petto.","Con carichi impegnativi fatti aiutare da uno spotter per prendere e restituire i manubri.","Controlla sempre la discesa: è tempo sotto tensione utile per il petto."],"v":[["Panca piana con manubri","Per una traiettoria più libera e per lavorare in modo equilibrato sui due lati."],["Panca piana al Multipower","Quando vuoi una traiettoria guidata per spingere forte con meno richiesta di stabilizzazione; regola bene la posizione della panca rispetto al bilanciere."]],"sf":"Usa sempre i fermi di sicurezza al Multipower e uno spotter con i carichi alti. Mantieni i polsi dritti e non cercare di sollevare più di quanto controlli.","ev":"Rodríguez-Ridao e colleghi (2020) hanno trovato la massima attivazione di porzione media e inferiore del pettorale sulla panca piana, con valori che calavano all'aumentare dell'inclinazione. Christian e colleghi (2023) hanno confrontato diverse modalità di chest press (bilanciere e manubri, in inclinazioni diverse), senza includere però le macchine guidate.","f":[["ACE Fitness - Chest Press (manubri)","https://www.acefitness.org/resources/everyone/exercise-library/19/chest-press/"],["Rodríguez-Ridao et al. 2020 - Five bench inclinations, EMG (PMC)","https://pmc.ncbi.nlm.nih.gov/articles/PMC7579505"],["Christian et al. 2023 - Activation during various chest press modalities (PubMed)","https://pubmed.ncbi.nlm.nih.gov/36026487/"],["ACE - An Evidence-Based Approach to Training the Chest","https://www.acefitness.org/resources/pros/expert-articles/8972/be-a-chest-day-champion-an-evidence-based-approach-to-training-the-chest/"]]},{"id":"pec-fly","t":"Croci / Pec Fly","g":"Petto","p":["Grande pettorale"],"s":["Deltoidi anteriori","Muscoli stabilizzatori della scapola"],"e":["Regola il pec deck (o i cavi, poco sopra l'altezza delle spalle) in modo da partire con le braccia aperte ai lati.","Mantieni i gomiti leggermente flessi e il petto alto.","Porta le mani davanti a te in un arco controllato.","Fai una pausa di circa un secondo quando le mani si incontrano.","Torna indietro lentamente fino alla posizione di partenza, senza perdere tensione."],"r":["Aprire le braccia troppo indietro fino a sovraccaricare la spalla.","Spingere con i gomiti molto piegati trasformando il gesto in una pressata.","Accorciare l'escursione o fare rimbalzi quando arriva la fatica."],"c":["Mantieni la stessa lieve flessione del gomito per tutta la serie.","Controlla sia la chiusura sia il ritorno, con una breve pausa al picco.","Metti il pec deck a fine allenamento, dopo i multiarticolari, per accumulare volume con buona stabilità."],"v":[["Pec deck (macchina)","Traiettoria guidata, ideale per spingere vicino al cedimento in sicurezza."],["Croci ai cavi","Mantengono tensione costante e permettono di variare altezza e angolo di lavoro."],["Croci con manubri","Per una traiettoria libera, con carichi più leggeri e controllo accurato."]],"sf":"Non forzare l'apertura oltre il punto in cui la spalla resta stabile e tieni i gomiti sempre leggermente flessi. Usa carichi che consentano un controllo completo.","ev":"Nella ricerca EMG sponsorizzata da ACE sul grande pettorale, il pec deck ha ottenuto 98 rispetto alla panca con bilanciere (100), e l'incrocio ai cavi in avanti 93; la croce con manubri su panca inclinata è rimasta sotto l'80%. ACE considera i primi tre esercizi quasi intercambiabili in una seduta per il petto.","f":[["ACE Fitness - Standing Chest Fly (cavi)","https://www.acefitness.org/resources/everyone/exercise-library/160/standing-chest-fly/"],["ACE - An Evidence-Based Approach to Training the Chest","https://www.acefitness.org/resources/pros/expert-articles/8972/be-a-chest-day-champion-an-evidence-based-approach-to-training-the-chest/"]]},{"id":"seated-row","t":"Rematore seduto (pulley e macchina)","g":"Schiena","p":["Gran dorsale","Romboidi"],"s":["Trapezio medio","Deltoidi posteriori","Bicipiti","Avambracci"],"e":["Siediti con i piedi sulla pedana, schiena dritta e petto alto; regola il sedile in modo che le impugnature siano a metà torace.","Contrai il core e porta le spalle indietro e in basso.","Tira le impugnature verso il busto portando i gomiti indietro e avvicinando le scapole.","Pausa breve in contrazione, senza inclinarti all'indietro.","Estendi le braccia lentamente, fermandoti poco prima della completa estensione per mantenere tensione."],"r":["Dondolare il busto e usare lo slancio.","Tirare solo con le braccia, senza muovere le scapole.","Arrotondare le spalle o inclinarsi troppo in avanti nel ritorno."],"c":["Usa un peso che puoi controllare: carichi troppo alti rendono il movimento sporco.","Resta con il petto alto e il busto quasi fermo.","Lavora a 8-12 ripetizioni per ipertrofia, secondo l'indicazione NASM."],"v":[["Seated Cable Row (pulley)","Il classico, con maniglia o barra: buona scelta per volume e progressione."],["A braccio singolo","Utile per correggere squilibri e aumentare l'escursione di ciascun lato."],["Row alla macchina","Con il supporto del petto riduce la richiesta sul busto e aiuta a concentrarsi sulla schiena."]],"sf":"Mantieni la colonna neutra e non forzare l'estensione finale con le spalle arrotondate. Evita carichi che ti obbligano a dondolare.","ev":"Uno studio del 2020 su 20 adulti poco allenati ha visto che le istruzioni verbali di concentrarsi sulla schiena hanno aumentato di circa il 15% l'attività del gran dorsale solo nelle prime ripetizioni, con effetto limitato nel resto della serie. Le schede NASM e ACE indicano gran dorsale e romboidi come motori principali.","f":[["NASM - Seated Machine Row Close Grip","https://www.nasm.org/resource-center/exercise-library/seated-machine-row-close-grip"],["ACE Fitness - Seated High Back Row","https://www.acefitness.org/education-and-resources/lifestyle/exercise-library/46/seated-high-back-row"],["Mind-Muscle Connection in a Seated Row (PubMed, 2020)","https://pubmed.ncbi.nlm.nih.gov/32448047/"]]},{"id":"lat-pulldown","t":"Lat Pulldown","g":"Schiena","p":["Gran dorsale"],"s":["Grande rotondo","Romboidi","Trapezio","Deltoidi posteriori","Bicipiti","Brachiale","Brachioradiale"],"e":["Blocca le cosce sotto il cuscino, piedi piatti e busto leggermente inclinato indietro (circa 20-30 gradi).","Impugna la barra o le maniglie e abbassa le scapole per iniziare il movimento.","Tira verso la parte alta del petto, portando i gomiti in basso e verso i fianchi.","Fermati quando la barra arriva al petto o i gomiti iniziano ad andare dietro al busto.","Risali lentamente fino alla completa estensione delle braccia, lasciando salire un po' le scapole."],"r":["Tirare la barra dietro la nuca.","Dondolare il busto o inarcare la zona lombare per muovere più carico.","Alzare le spalle verso le orecchie o proiettare la testa in avanti."],"c":["Pensa a portare i gomiti verso il basso, non a tirare con le mani.","Controlla il ritorno invece di lasciare risalire la barra di scatto.","Se la mobilità della spalla è limitata, accorcia leggermente l'escursione finale."],"v":[["Braccio singolo","Per concentrarsi su un lato alla volta e regolare l'escursione di ciascun braccio."],["Presa neutra","Spesso più comoda per le spalle e con una traiettoria naturale di trazione."],["Iliac Lat Pulldown","Traiettoria che porta i gomiti verso l'anca, pensata per sentire il gran dorsale lungo le sue fibre; usala con carichi moderati e buon controllo."]],"sf":"Evita la versione dietro la nuca, che non offre vantaggi chiari e carica collo e spalle. Mantieni la schiena neutra e non allenarti sopra un dolore alla spalla.","ev":"In uno studio del 2009 su 24 uomini allenati, l'attività del gran dorsale non differiva tra pulldown davanti, dietro la nuca e con maniglia a V, e gli autori hanno consigliato la versione davanti. Secondo NASM, la presa neutra è spesso la più amica delle spalle.","f":[["NASM - Biomechanics of the Lat Pulldown","https://blog.nasm.org/biomechanics-of-the-lat-pulldown"],["NASM - The Biomechanics of the Lat Pulldown: Muscles, Grip and Form","https://www.nasm.org/resource-center/blog/training/the-biomechanics-of-the-lat-pulldown-muscles-grip-and-form"],["ACE Fitness - Seated Lat Pulldown","https://www.acefitness.org/resources/everyone/exercise-library/158/seated-lat-pulldown/"],["EMG analysis of three types of lat pull-down (PubMed, 2009)","https://pubmed.ncbi.nlm.nih.gov/19855327/"]]},{"id":"assisted-pullup","t":"Trazioni assistite","g":"Schiena","p":["Gran dorsale","Romboidi"],"s":["Bicipiti","Trapezio medio","Deltoidi posteriori","Muscoli dell'avambraccio"],"e":["Imposta l'assistenza (contrappeso o banda) in modo da poter fare le ripetizioni previste con buona forma.","Impugna la sbarra poco più larga delle spalle e parti da braccia distese.","Contrai il core e porta le scapole indietro e in basso.","Tira portando i gomiti verso le costole fino ad avere il mento sopra la sbarra.","Scendi lentamente fino alla posizione di partenza, mantenendo tensione sulla schiena."],"r":["Dondolare o usare lo slancio.","Non completare l'escursione, senza scendere a braccia distese.","Tirare solo con le braccia senza coinvolgere le scapole."],"c":["Riduci gradualmente l'assistenza man mano che diventi più forte.","Parti sempre da una posizione di sospensione con scapole attive.","Un intervallo tipico indicato da NASM è 3-5 serie da 5-10 ripetizioni, da adattare."],"v":[["Macchina assistita","Permette di regolare con precisione l'aiuto, ideale per progredire verso la trazione libera."],["Presa neutra o larga","Da scegliere in base a comfort e obiettivo; in uno studio le diverse versioni di trazione hanno dato attività simili del gran dorsale."]],"sf":"Evita rimbalzi e strappi, specie in basso quando le spalle sono più vulnerabili. Controlla la discesa invece di lasciarti cadere.","ev":"Uno studio del 2017 su 15 soggetti allenati (Snarr e colleghi) ha trovato attività simile di gran dorsale, bicipite e deltoide posteriore tra trazione tradizionale e due varianti con sospensione/asciugamano. Non riguarda la macchina assistita, ma indica che il gesto coinvolge in modo marcato la schiena.","f":[["NASM - Band Assisted Pull-Up","https://www.nasm.org/resource-center/exercise-library/band-assisted-pull-up"],["Snarr et al. 2017 - EMG of pull-up variations (PMC)","https://pmc.ncbi.nlm.nih.gov/articles/PMC5548150"]]},{"id":"lateral-raise","t":"Alzate laterali","g":"Spalle","p":["Deltoide laterale (medio)"],"s":["Deltoide anteriore","Deltoide posteriore","Cuffia dei rotatori"],"e":["Parti con le braccia lungo i fianchi (manubri o maniglia del cavo) e il busto stabile.","Mantieni i gomiti quasi estesi o leggermente flessi.","Solleva il braccio di lato fino all'altezza della spalla, circa 90 gradi.","Fai una breve pausa senza usare lo slancio.","Scendi lentamente fino alla posizione iniziale."],"r":["Usare troppo peso e dondolare il busto.","Alzare le spalle verso le orecchie.","Lasciar cadere il peso nella discesa."],"c":["Alza i gomiti più che le mani, pensando di 'spingere verso l'esterno'.","Dosi ripetizioni nella fascia 12-16, come nello studio sul cavo.","Scegli il peso prima di partire e abbassa in modo controllato."],"v":[["Manubri","Semplice e disponibile ovunque; la resistenza è massima verso la parte alta."],["Cavo basso dietro la schiena","La tensione è presente anche in basso; funziona bene se il carrello è all'altezza della mano."],["Macchina","Con cuscinetti sopra i gomiti, guida il movimento e rende facile il controllo."]],"sf":"Non cercare di alzare oltre l'altezza della spalla con carichi che ti fanno dondolare. Mantieni un tempo di discesa lento.","ev":"Larsen e colleghi (2025, 24 allenati, 8 settimane) hanno rilevato aumenti simili dello spessore del deltoide laterale (circa 3-5%) con alzate laterali ai cavi e con manubri. Nella ricerca EMG di ACE, l'alzata laterale a braccio piegato ha dato circa 77% di attivazione del deltoide medio.","f":[["ACE Fitness - Lateral Shoulder Raise (macchina)","https://www.acefitness.org/resources/everyone/exercise-library/295/lateral-shoulder-raise/"],["ACE - Evidence-Based Approach to Training the Deltoids","https://www.acefitness.org/resources/pros/expert-articles/9074/smart-shoulder-solutions-an-evidence-based-approach-to-training-the-deltoids/"],["ACE - Dynamite Delts: Top Shoulder Exercises","https://www.acefitness.org/continuing-education/prosource/research-special-issue-2015/5320/dynamite-delts-ace-research-identifies-top-shoulder-exercises/"],["Larsen et al. 2025 - Dumbbell vs cable lateral raises (PMC)","https://pmc.ncbi.nlm.nih.gov/articles/PMC12277279/"]]},{"id":"shoulder-press","t":"Shoulder Press","g":"Spalle","p":["Deltoidi anteriori","Deltoide laterale"],"s":["Tricipiti","Gran dorsale (controllo della discesa)","Muscoli stabilizzatori della scapola","Addominali"],"e":["Regola il sedile in modo che le impugnature siano all'altezza delle spalle o poco sopra.","Siediti con schiena appoggiata, piedi a terra e scapole indietro e in basso.","Espira e spingi sopra la testa fino a quasi estendere i gomiti, senza bloccarli.","Breve pausa in alto.","Scendi lentamente, usando i dorsali per controllare, fino alla posizione di partenza."],"r":["Inarcare la schiena o spingere i lombari contro lo schienale.","Bloccare i gomiti in alto.","Lasciare cadere il peso nella discesa o piegare i polsi."],"c":["Tieni la testa allineata con la colonna.","Controlla la discesa: la posizione sopra la testa è relativamente instabile.","Per aumentare la difficoltà lavora a un braccio per volta o senza appoggio dello schienale."],"v":[["Manubri","Traiettoria libera e lavoro simmetrico dei due lati, con maggiore richiesta di controllo."],["Multipower","Percorso guidato per spingere più carico con meno stabilizzazione richiesta."],["Macchina (anche presa stretta)","La presa stretta con gomiti in avanti sposta lavoro sui tricipiti e può risultare più comoda per le spalle."]],"sf":"Non bloccare i gomiti e non inarcare la schiena. Chi ha fastidi alla spalla può preferire varianti con gomiti in avanti o alzate laterali.","ev":"Nella ricerca EMG di ACE (16 partecipanti), la shoulder press con manubri ha dato la massima attivazione del deltoide anteriore, circa 74% della contrazione massima, con attivazione laterale intorno al 62%.","f":[["ACE Fitness - Seated Shoulder Press","https://www.acefitness.org/resources/everyone/exercise-library/186/seated-shoulder-press/"],["ACE Fitness - Seated Machine Close-Grip Shoulder Press","https://www.acefitness.org/resources/everyone/exercise-library/187/seated-machine-close-grip-shoulder-press/"],["ACE - Evidence-Based Approach to Training the Deltoids","https://www.acefitness.org/resources/pros/expert-articles/9074/smart-shoulder-solutions-an-evidence-based-approach-to-training-the-deltoids/"],["ACE - Dynamite Delts: Top Shoulder Exercises","https://www.acefitness.org/continuing-education/prosource/research-special-issue-2015/5320/dynamite-delts-ace-research-identifies-top-shoulder-exercises/"]]},{"id":"rear-delt","t":"Deltoide posteriore","g":"Spalle","p":["Deltoide posteriore"],"s":["Deltoide laterale","Romboidi","Trapezio medio","Muscoli sottospinato e rotondo minore"],"e":["Imposta la macchina (o i cavi, o inclinati in avanti con manubri) in modo che le braccia partano davanti a te.","Mantieni il petto fermo, la schiena neutra e le scapole stabili.","Apri le braccia verso l'esterno e leggermente indietro, con gomiti quasi estesi.","Fermati quando le braccia sono all'altezza del busto, senza portare le scapole in retrazione eccessiva.","Torna lentamente alla posizione di partenza."],"r":["Usare lo slancio del busto invece del deltoide.","Spingere troppo indietro con le scapole, riducendo il lavoro sul deltoide.","Scegliere un carico troppo alto che accorcia l'escursione."],"c":["Pensa a muovere le braccia, non a stringere le scapole.","Resta lento nella fase di ritorno.","Usa carichi leggeri-moderati e serie di 10-15 ripetizioni."],"v":[["Reverse Pec Deck","Percorso guidato e supporto del petto: ottimo per concentrarsi sul deltoide posteriore."],["Alzate posteriori ai cavi","Mantengono tensione lungo tutto il movimento e permettono di lavorare a un braccio."],["Alzate posteriori con manubri","Semplici e accessibili; usa un peso moderato per mantenere il controllo."]],"sf":"Usa carichi leggeri-moderati e movimenti controllati. Non strappare e non estendere le spalle oltre il comfort.","ev":"Nella ricerca EMG di ACE (16 partecipanti), l'alzata posteriore da seduto ha dato la massima attivazione del deltoide posteriore, circa 73% della contrazione massima, seguita dal rematore su panca inclinata a 45 gradi (circa 69%). Lo studio non includeva la reverse fly alla macchina.","f":[["ACE - Evidence-Based Approach to Training the Deltoids","https://www.acefitness.org/resources/pros/expert-articles/9074/smart-shoulder-solutions-an-evidence-based-approach-to-training-the-deltoids/"],["ACE - Dynamite Delts: Top Shoulder Exercises","https://www.acefitness.org/continuing-education/prosource/research-special-issue-2015/5320/dynamite-delts-ace-research-identifies-top-shoulder-exercises/"]]},{"id":"hammer-curl","t":"Hammer Curl","g":"Bicipiti","p":["Bicipite brachiale","Brachioradiale"],"s":["Brachiale","Muscoli stabilizzatori di polso e spalla"],"e":["In piedi, un manubrio per mano lungo i fianchi con i palmi rivolti verso le cosce (presa neutra) e gomiti estesi.","Addome contratto, spalle basse e indietro, gomiti fermi accanto al busto.","Fletti i gomiti portando i manubri verso la parte anteriore delle spalle, con polsi dritti.","Scendi lentamente fino a estendere di nuovo i gomiti, mantenendo la stessa presa.","Puoi lavorare con entrambe le braccia insieme oppure alternandole."],"r":["Far avanzare i gomiti durante la salita","Inarcare la schiena o dondolare il busto per aiutarsi","Alzare le spalle o piegare i polsi"],"c":["Mantieni la presa neutra per tutta la ripetizione, dall'inizio alla fine.","Controlla la discesa invece di lasciar cadere il peso.","Con la corda al cavo o la sbarra EZ puoi cambiare sensazione di carico, ma la tecnica resta la stessa."],"v":[["Manubri simultanei","Utile quando vuoi fare serie più rapide e con ritmo costante."],["Manubri alternati","Utile per concentrarti su un braccio alla volta e correggere squilibri."],["Corda al cavo","Utile per avere un carico continuo dal cavo e una presa neutra naturale."],["Sbarra EZ/dritta","Utile se preferisci caricare di più con entrambe le mani sulla stessa barra."]],"sf":"Scegli un carico che ti permetta di tenere busto fermo e polsi dritti. Evita di far oscillare il corpo per completare le ripetizioni.","ev":"In uno studio EMG sui curl con diverse prese (Coratella e colleghi, 2023) la presa supinata ha dato più eccitazione di bicipite e brachioradiale in salita rispetto alla neutra, ma con differenze contenute per il brachioradiale. Physiopedia descrive il brachioradiale come flessore del gomito che stabilizza nelle posizioni intermedie dell'avambraccio.","f":[["ExRx.net - Dumbbell Hammer Curl","https://exrx.net/WeightExercises/Brachioradialis/DBHammerCurl"],["ACE Fitness - Hammer Curl","https://www.acefitness.org/exercise-library-details/2/10/"],["Physiopedia - Brachioradialis","https://exercises.physio-pedia.com/elbow/brachioradialis"],["Coratella et al. 2023 - Biceps Brachii and Brachioradialis Excitation in Biceps Curl (PubMed)","https://pubmed.ncbi.nlm.nih.gov/36976950/"]]},{"id":"preacher-curl","t":"Preacher Curl (panca Scott)","g":"Bicipiti","p":["Bicipite brachiale"],"s":["Brachiale","Brachioradiale","Deltoide anteriore"],"e":["Regola il sedile in modo che i gomiti siano allineati al perno della macchina (o appoggia le braccia al cuscino inclinato con i manubri).","Impugna con presa piena, polsi allineati agli avambracci, spalle basse e indietro.","Fletti i gomiti portando le maniglie verso il petto, senza muovere il busto.","Fai una breve pausa in alto.","Scendi lentamente fino a braccia quasi distese, con il retro degli avambracci che sfiora il cuscino."],"r":["Staccare il busto dallo schienale e dondolare all'indietro","Usare un peso eccessivo e rimbalzare in basso","Bloccare del tutto i gomiti in fondo"],"c":["Regola con cura la posizione del sedile prima di iniziare.","Scendi in modo controllato, senza lasciar cadere il carico.","Prova la versione a un braccio per lavorare i due lati in modo uniforme."],"v":[["Macchina Scott","Utile per avere una traiettoria guidata e una regolazione precisa del sedile."],["Manubri alla panca Scott","Utile per carichi più liberi e per lavorare un braccio alla volta."]],"sf":"Mantieni il basso schiena fermo e non spingere il tronco indietro per aiutarti. Evita di scendere con strappo nella fase finale di distensione.","ev":"Nello studio EMG di Oliveira e colleghi (2009) sul capo lungo del bicipite, il preacher curl con manubri ha dato attivazione elevata solo su un breve tratto di angoli del gomito, mentre curl in piedi e curl inclinato l'hanno mantenuta su tutto il movimento. In un test commissionato da ACE (Porcari, Università del Wisconsin-La Crosse) l'esercizio è stato confrontato con altri curl, e il curl di concentrazione ha mostrato l'attivazione del bicipite più alta.","f":[["ACE Fitness - Seated Biceps Curl (macchina)","https://www.acefitness.org/resources/everyone/exercise-library/184/seated-biceps-curl/"],["Oliveira et al. 2009 - Shoulder position and biceps brachii EMG in dumbbell curls (JSSM)","https://www.jssm.org/jssm-08-24.xml-Fulltext"],["ACE Fitness - New study reveals best biceps exercises","https://www.acefitness.org/blog/4989/new-study-reveals-best-biceps-exercises"],["Physiopedia - Biceps brachii","https://www.physio-pedia.com/Biceps_brachii"]]},{"id":"incline-db-curl","t":"Incline Dumbbell Curl","g":"Bicipiti","p":["Bicipite brachiale (soprattutto capo lungo)"],"s":["Brachiale","Brachioradiale","Deltoide anteriore"],"e":["Siediti su una panca inclinata con schiena e testa appoggiate, un manubrio per mano e le braccia che pendono lungo il corpo.","Spalle basse e indietro, polsi dritti.","Fletti i gomiti portando i manubri verso le spalle, con la presa supinata.","Evita di spostare i gomiti in avanti e non inarcare la schiena.","Scendi lentamente fino a braccia quasi distese."],"r":["Muovere i gomiti in avanti per scaricare il bicipite","Inarcare la schiena staccandola dalla panca","Accorciare la discesa e perdere il tratto di allungamento"],"c":["Scegli un'inclinazione che senti confortevole e mantienila costante tra le sessioni.","Regola la presa in modo che i polsi restino dritti.","Usa carichi moderati per controllare la discesa."],"v":[["Manubri alternati","Utile se vuoi concentrarti su un braccio per volta."],["Manubri simultanei","Utile per serie più rapide con ritmo costante."]],"sf":"Tieni il busto appoggiato alla panca e i polsi in linea con gli avambracci. Scegli un peso che non ti faccia dondolare le spalle.","ev":"Nello studio di Oliveira e colleghi (2009) il curl su panca inclinata ha mantenuto una buona attivazione del capo lungo del bicipite lungo tutto il range del gomito, simile al curl in piedi. Il test ACE ha incluso l'incline curl tra gli esercizi confrontati, con il curl di concentrazione che ha prodotto l'attivazione del bicipite più alta.","f":[["Oliveira et al. 2009 - Shoulder position and biceps brachii EMG in dumbbell curls (JSSM)","https://www.jssm.org/jssm-08-24.xml-Fulltext"],["ACE Fitness - New study reveals best biceps exercises","https://www.acefitness.org/blog/4989/new-study-reveals-best-biceps-exercises"],["ACE Fitness - Seated Biceps Curl con manubri","https://www.acefitness.org/resources/everyone/exercise-library/44/seated-biceps-curl/"],["Physiopedia - Biceps brachii","https://www.physio-pedia.com/Biceps_brachii"]]},{"id":"cable-curl","t":"Curl ai cavi","g":"Bicipiti","p":["Bicipite brachiale"],"s":["Brachiale","Brachioradiale","Deltoide anteriore"],"e":["Imposta il cavo in basso e afferra la barra o la maniglia con presa supinata.","In piedi, addome contratto, gomiti vicini ai fianchi.","Fletti i gomiti portando l'impugnatura verso le spalle, senza far oscillare il busto.","Fai una breve pausa in alto.","Scendi con controllo fino a quasi estendere il braccio."],"r":["Dondolare il busto per spingere il carico","Lasciar avanzare i gomiti","Perdere il controllo nella discesa e far tornare il peso di scatto"],"c":["Posizionati abbastanza lontano dal cavo da avere tensione fin dalla partenza.","Mantieni una postura stabile per tutta la serie.","Usa un carico che permetta ripetizioni pulite."],"v":[["Cavo basso con barra","Utile per carichi maggiori con entrambe le braccia."],["Cavo a un braccio","Utile per lavorare un lato per volta."]],"sf":"Mantieni una posizione stabile con i piedi ben piantati. Evita di lasciar scivolare il carico in modo incontrollato.","ev":"Uno studio esplorativo su 11 uomini allenati (Parpa e colleghi, 2025) ha trovato un'attività EMG del bicipite più alta nel curl con manubri che in una versione particolare di curl ai cavi, ma il campione è piccolo e riguarda solo l'effetto acuto. Il curl ai cavi è stato incluso anche tra gli esercizi confrontati nel test ACE, dove il curl di concentrazione ha dato l'attivazione più alta.","f":[["Parpa et al. 2025 - Dumbbell vs Bayesian Cable Curls (PMC)","https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12550948/"],["ACE Fitness - New study reveals best biceps exercises","https://www.acefitness.org/blog/4989/new-study-reveals-best-biceps-exercises"],["Physiopedia - Biceps brachii","https://www.physio-pedia.com/Biceps_brachii"]]},{"id":"db-curl","t":"Curl con manubri","g":"Bicipiti","p":["Bicipite brachiale"],"s":["Brachiale","Brachioradiale","Deltoide anteriore"],"e":["In piedi, un manubrio per mano ai lati del corpo con i palmi rivolti verso le cosce.","Gomiti fermi lungo i fianchi.","Solleva un manubrio ruotando l'avambraccio finché il palmo guarda la spalla.","Scendi lentamente alla posizione di partenza.","Ripeti con l'altro braccio, oppure alterna i lati."],"r":["Dondolare il busto per dare slancio","Avanzare troppo i gomiti","Perdere la rotazione del polso e curlare con il polso piegato"],"c":["Puoi alternare le braccia, farle insieme oppure combinare i due schemi.","In alto i gomiti possono avanzare leggermente, ma gli avambracci non dovrebbero superare la verticale.","Abbassa con controllo."],"v":[["Alternato con rotazione","Utile per sentire bene il bicipite lavorando un braccio alla volta."],["Simultaneo","Utile per serie più rapide con entrambe le braccia."]],"sf":"Scegli un carico che ti permetta di mantenere il busto fermo e i gomiti vicini ai fianchi.","ev":"Oliveira e colleghi (2009) hanno trovato per il curl con manubri in piedi un'attivazione del capo lungo del bicipite crescente fino a circa il 95% del massimo registrato, simile al curl inclinato. Marcolin e colleghi (2018) hanno invece rilevato che il curl alternato con manubri ha dato meno attivazione di bicipite e brachioradiale rispetto al curl con barra EZ.","f":[["ExRx.net - Dumbbell Curl","https://exrx.net/WeightExercises/Biceps/DBCurl"],["ACE Fitness - Seated Biceps Curl con manubri","https://www.acefitness.org/resources/everyone/exercise-library/44/seated-biceps-curl/"],["Oliveira et al. 2009 - Shoulder position and biceps brachii EMG in dumbbell curls (JSSM)","https://www.jssm.org/jssm-08-24.xml-Fulltext"],["Marcolin et al. 2018 - EMG of biceps brachii and brachioradialis in three curl variants (PeerJ)","https://peerj.com/articles/5165"]]},{"id":"wrist-curl-behind","t":"Avambracci con sbarra dietro la schiena","g":"Avambracci","p":["Flessori del carpo (flessore radiale del carpo, flessore ulnare del carpo)"],"s":["Flessori delle dita"],"e":["In piedi, tieni una sbarra dritta dietro la schiena con presa supinata, braccia distese lungo il corpo.","Lascia che la sbarra scenda verso le dita, restando controllato.","Chiudi la presa e fletti i polsi portando la sbarra verso l'alto.","Torna lentamente in basso, senza far oscillare il corpo."],"r":["Muovere le braccia o il busto invece dei soli polsi","Lasciar scivolare la sbarra verso le punte delle dita senza controllo","Usare un carico troppo alto che riduce il range del polso"],"c":["Parti con un peso leggero e concentrati sul movimento di polso.","Mantieni gomiti e spalle fermi.","Stringi bene la sbarra sia in salita sia in discesa."],"v":[["Sbarra dietro la schiena","Utile per variare la posizione rispetto al curl polsi classico."]],"sf":"Tieni una presa salda sulla sbarra e non farla rotolare verso le dita. Evita carichi che ti facciano perdere il controllo.","ev":"Non sono state aperte fonti specifiche su questa variante dietro la schiena: la scheda si basa sul curl polsi con manubri (ACE) e sull'indicazione di Physiopedia che i flessori del polso sono il flessore radiale e il flessore ulnare del carpo.","f":[["ACE Fitness - Dumbbell Wrist Curl (flexion)","https://www.acefitness.org/resources/everyone/exercise-library/30/dumbbell-wrist-curl-flexion/"],["Physiopedia - Manual Muscle Testing: Wrist Flexion","https://physio-pedia.com/Manual_Muscle_Testing:_Wrist_Flexion"]]},{"id":"wrist-curl","t":"Curl polsi","g":"Avambracci","p":["Flessori del carpo (flessore radiale del carpo, flessore ulnare del carpo)"],"s":["Flessori delle dita"],"e":["Inginocchiati e appoggia gli avambracci su una panca, con gomiti a circa 90 gradi e i manubri che pendono oltre il bordo.","Palmi rivolti verso l'alto, polsi neutri.","Lascia scendere lentamente i polsi in estensione, senza muovere braccia e busto.","Fai una breve pausa in basso.","Fletti i polsi riportando i manubri verso di te."],"r":["Lasciar rotolare i manubri verso la punta delle dita in discesa","Muovere gli avambracci o il busto","Usare un peso troppo pesante che toglie controllo"],"c":["Stringi forte i manubri in tutte e due le fasi.","Muoviti lentamente.","Scegli un carico che permetta di completare tutto il range."],"v":[["Manubri","Utile per lavorare un polso per volta con facile regolazione del carico."],["Cavo","Utile per mantenere tensione costante sul polso."]],"sf":"Non lasciar rotolare i pesi verso la punta delle dita: la fonte ACE indica che aumenta il rischio di perdere il controllo del carico. Usa pesi gestibili.","ev":"La pagina ACE identifica i flessori dell'avambraccio come i muscoli bersaglio del curl polsi con manubri. Physiopedia indica il flessore radiale e il flessore ulnare del carpo come i muscoli della flessione del polso.","f":[["ACE Fitness - Dumbbell Wrist Curl (flexion)","https://www.acefitness.org/resources/everyone/exercise-library/30/dumbbell-wrist-curl-flexion/"],["Physiopedia - Manual Muscle Testing: Wrist Flexion","https://physio-pedia.com/Manual_Muscle_Testing:_Wrist_Flexion"]]},{"id":"pushdown","t":"Push Down tricipiti","g":"Tricipiti","p":["Tricipite brachiale (tutti e tre i capi)"],"s":["Gran dorsale (se i gomiti vanno avanti)","Muscoli stabilizzatori di core e scapole"],"e":["Imposta il cavo sopra la testa e impugna corda, barra o maniglia con presa piena.","Piedi a larghezza anche, addome contratto, busto eretto, scapole basse e indietro.","Parti con i gomiti ai fianchi, polsi neutri e in linea con gli avambracci.","Estendi i gomiti spingendo l'attrezzo verso il basso, con le braccia ferme.","Fai una breve pausa in basso senza bloccare i gomiti.","Torna su lentamente finché i gomiti non iniziano a spostarsi in avanti."],"r":["Far avanzare i gomiti coinvolgendo il gran dorsale","Bloccare i gomiti in fondo","Lasciar risalire il carico di scatto"],"c":["Tieni i gomiti vicini ai fianchi per tutta la serie.","Controlla la risalita.","Puoi lavorare un braccio per volta con la maniglia singola."],"v":[["Corda","Utile per aprire le mani in fondo e avere un movimento fluido."],["Barra dritta","Utile per usare carichi più elevati."],["Maniglia singola","Utile per lavorare un braccio alla volta."],["Maniglia doppia","Utile per una presa più neutra e indipendente delle due mani."]],"sf":"Tieni busto e spalle stabili e polsi dritti. Non far salire troppo l'attrezzo se i gomiti perdono la posizione.","ev":"Nel confronto di Maeo e colleghi (2023), 12 settimane di estensioni al cavo con braccia sopra la testa hanno prodotto più ipertrofia del tricipite rispetto alla posizione da pushdown. Nel test EMG commissionato da ACE (Università del Wisconsin-La Crosse) i pushdown con barra e corda non sono risultati tra gli esercizi a maggiore attivazione, ma restano un'opzione di tricipiti.","f":[["ACE Fitness - Triceps Pushdowns","https://www.acefitness.org/resources/everyone/exercise-library/185/triceps-pushdowns/"],["ACE - Study highlights most effective triceps exercises","https://www.acefitness.org/about-ace/press-room/press-releases/2718/american-council-on-exercise-study-highlights-most-effective-triceps-exercises/"],["Physiopedia - Triceps brachii","https://www.physio-pedia.com/Triceps_brachii"],["Maeo et al. - Triceps hypertrophy overhead vs neutral arm position (Eur J Sport Sci)","https://informahealthcare.com/doi/full/10.1080/17461391.2022.2100279"]]},{"id":"overhead-ext","t":"Overhead Extension tricipiti","g":"Tricipiti","p":["Tricipite brachiale (capo lungo in particolare)"],"s":["Capo laterale e mediale del tricipite","Muscoli stabilizzatori di core e spalle"],"e":["In piedi con appoggio sfalsato, tieni un manubrio con entrambe le mani.","Addome contratto, scapole basse e indietro, testa allineata alla colonna.","Spingi il manubrio sopra la testa fino a braccia verticali, senza bloccare del tutto i gomiti.","Fletti lentamente i gomiti abbassando il manubrio dietro la testa fino a circa 90 gradi.","Fermati prima che le braccia vadano indietro, poi risali."],"r":["Muovere le braccia e il busto invece dei soli avambracci","Lasciar cadere il peso dietro la testa","Far toccare il manubrio alla nuca o perdere il controllo"],"c":["Tieni gomiti ravvicinati e braccia ferme.","Controlla la discesa.","Con il cavo sopra la testa puoi mantenere tensione continua."],"v":[["Manubrio a due mani","Utile per una versione semplice e stabile."],["Cavo sopra la testa","Utile per tensione più costante lungo il range."]],"sf":"Non lasciar toccare il manubrio sulla nuca e usa un carico che ti permetta di controllare la discesa.","ev":"Maeo e colleghi (2023) hanno trovato, in 21 adulti, che 12 settimane di estensioni al cavo sopra la testa hanno dato più crescita del tricipite (capo lungo circa +28,5% contro +19,6%) rispetto alla posizione da pushdown. Uno studio del 2018 ha trovato che il capo lungo produce più forza e attivazione a spalla neutra, mentre il capo mediale prevale con spalla a 90 gradi o più.","f":[["ACE Fitness - Standing Dumbbell Triceps Extension","https://www.acefitness.org/exercise-library-details/2/74/"],["Maeo et al. - Triceps hypertrophy overhead vs neutral arm position (Eur J Sport Sci)","https://informahealthcare.com/doi/full/10.1080/17461391.2022.2100279"],["Physiopedia - Triceps brachii","https://www.physio-pedia.com/Triceps_brachii"],["PubMed - Different role of each head of the triceps in elbow extension (2018)","https://pubmed.ncbi.nlm.nih.gov/29503079/"]]},{"id":"french-press","t":"French Press","g":"Tricipiti","p":["Tricipite brachiale"],"s":["Deltoide anteriore e muscoli stabilizzatori della spalla"],"e":["Sdraiato su panca piana con piedi ben appoggiati, impugna il bilanciere con presa prona.","Spingi il bilanciere finché i gomiti sono distesi e la barra è sopra il viso, con polsi neutri.","Fletti lentamente i gomiti abbassando la barra verso la fronte o leggermente dietro la testa.","Fermati appena sopra la fronte o quando le braccia iniziano a spostarsi indietro.","Estendi i gomiti tornando alla posizione iniziale."],"r":["Muovere i gomiti avanti e indietro","Divaricare troppo i gomiti","Piegare i polsi invece di mantenerli neutri"],"c":["Mantieni le braccia verticali al pavimento.","Tieni i gomiti larghi circa quanto le spalle.","Scendi lentamente e con controllo."],"v":[["Bilanciere dritto o EZ","Utile per scegliere la presa più comoda per i polsi."],["Manubri","Utile per movimenti più liberi e indipendenti tra i due lati."]],"sf":"Scegli un carico che ti permetta di mantenere braccia verticali e polsi neutri. Fermati prima che la barra vada troppo dietro.","ev":"Nel test EMG commissionato da ACE (Università del Wisconsin-La Crosse) il lying triceps extension con bilanciere non è risultato tra gli esercizi con la maggiore attivazione. Lo studio sulle teste del tricipite (2018) indica che il capo lungo è più coinvolto con la spalla a 0 gradi e il capo mediale con spalla a 90 gradi o più.","f":[["ACE Fitness - Lying Barbell Triceps Extensions","https://www.acefitness.org/resources/everyone/exercise-library/36/lying-barbell-triceps-extensions"],["ACE - Study highlights most effective triceps exercises","https://www.acefitness.org/about-ace/press-room/press-releases/2718/american-council-on-exercise-study-highlights-most-effective-triceps-exercises/"],["Physiopedia - Triceps brachii","https://www.physio-pedia.com/Triceps_brachii"],["PubMed - Different role of each head of the triceps in elbow extension (2018)","https://pubmed.ncbi.nlm.nih.gov/29503079/"]]},{"id":"smith-squat","t":"Squat al Multipower","g":"Quadricipiti","p":["Quadricipite femorale","Grande gluteo"],"s":["Ischiocrurali","Adduttori","Gastrocnemio","Soleo"],"e":["Posiziona i piedi leggermente avanti rispetto alla barra, a larghezza spalle o poco più, con la barra sui trapezi.","Sgancia la barra, inspira e irrigidisci il busto.","Scendi flettendo ginocchia e anche insieme, con il busto abbastanza verticale e i talloni appoggiati.","Raggiungi una profondità che riesci a controllare (cosce almeno parallele se la mobilità lo permette).","Spingi con tutto il piede per risalire, senza rimbalzare in basso."],"r":["Piedi troppo avanti o troppo indietro rispetto alla barra, con lombare o ginocchia in posizione scomoda.","Scendere troppo poco per caricare di più.","Staccare i talloni o far collassare le ginocchia verso l'interno."],"c":["Prova la posizione dei piedi con il carico leggero: i piedi un po' avanti rendono il movimento più stabile e più centrato sui quadricipiti.","Usa i ganci di sicurezza regolati sotto il punto più basso della discesa.","Mantieni sempre la stessa posizione dei piedi tra le serie per confrontare i progressi."],"v":[["Piedi più avanti, busto verticale","Quando vuoi dare più lavoro ai quadricipiti."],["Piedi più sotto la barra","Quando vuoi coinvolgere di più glutei e anche, con un movimento più simile allo squat libero."]],"sf":"La barra segue una traiettoria fissa, quindi trova la posizione dei piedi più comoda prima di caricare. Usa i fermi di sicurezza e non andare a cedimento senza controllo.","ev":"In uno studio su 16 atleti (Svensson e coll., 2022) lo squat a bilanciere libero ha attivato i quadricipiti più dello squat al multipower, mentre il grande gluteo non è cambiato in modo significativo. Un lavoro sugli squat monolaterali (van den Tillaar e Larsen, 2020) ha trovato in genere meno attivazione di gluteo e vasto mediale al multipower; per la crescita dei quadricipiti la profondità intorno a 90-100° di flessione sembra già molto efficace (Stronger By Science).","f":[["Svensson, Aasa, Strong 2022 - Squat con bilanciere libero vs Smith machine (Front Sports Act Living)","https://pmc.ncbi.nlm.nih.gov/articles/PMC9745169"],["van den Tillaar, Larsen 2020 - Squat monolaterali, free weight vs Smith machine","https://pmc.ncbi.nlm.nih.gov/articles/PMC7365712"],["Stronger By Science - Squat depth","https://www.strongerbyscience.com/squat-depth/"]]},{"id":"hack-squat","t":"Hack Squat","g":"Quadricipiti","p":["Quadricipite femorale","Vasto laterale","Vasto mediale"],"s":["Grande gluteo","Adduttori","Ischiocrurali"],"e":["Appoggia schiena e spalle allo schienale, con i piedi sulla pedana a larghezza spalle.","Sgancia i blocchi mantenendo il busto ben aderente.","Scendi in modo controllato flettendo le ginocchia, seguendo la direzione delle punte dei piedi.","Fermati alla profondità in cui bacino e schiena restano appoggiati.","Spingi sulla pedana e risali senza bloccare di scatto le ginocchia."],"r":["Scendere con velocità e rimbalzare sul fondo.","Staccare il bacino dallo schienale o i talloni dalla pedana.","Ginocchia che cedono verso l'interno durante la spinta."],"c":["Piedi più bassi e stretti spostano il lavoro sul quadricipite, piedi più alti e larghi chiamano più i glutei (indicazione pratica, non una regola rigida).","Cerca una profondità tra 90° e oltre, purché la schiena resti appoggiata.","Usa un tempo di discesa controllato di 2-3 secondi."],"v":[["Piedi bassi sulla pedana","Quando vuoi enfatizzare i quadricipiti."],["Piedi più alti e larghi","Quando vuoi coinvolgere di più glutei e adduttori."]],"sf":"Regola lo schienale e i blocchi di sicurezza prima di iniziare. Non caricare più di quanto riesci a controllare in discesa.","ev":"Non ho trovato nelle fonti ammesse uno studio diretto sull'hack squat. In generale, nello squat l'attivazione dei quadricipiti è risultata massima intorno a 90° di flessione del ginocchio (Marchetti e coll., 2016), e la crescita dei quadricipiti sembra massimizzata intorno a 90-100° (Stronger By Science).","f":[["Marchetti e coll. 2016 - Attivazione muscolare a tre angoli del ginocchio nello squat isometrico","https://pmc.ncbi.nlm.nih.gov/articles/PMC4967668"],["Stronger By Science - Squat depth","https://www.strongerbyscience.com/squat-depth/"],["Physiopedia - Quadriceps Muscle","https://www.physio-pedia.com/Quadriceps_Muscle"]]},{"id":"leg-press","t":"Leg Press","g":"Quadricipiti","p":["Quadricipite femorale","Vasto mediale","Vasto laterale"],"s":["Retto femorale","Grande gluteo","Ischiocrurali","Adduttori"],"e":["Siediti con schiena e bacino ben appoggiati e i piedi sulla pedana, a larghezza spalle.","Sgancia i fermi e porta il carico con le ginocchia quasi distese, senza bloccarle.","Scendi in modo controllato finché le ginocchia sono ben flesse, senza che il bacino si stacchi dallo schienale.","Spingi con tutto il piede fino a ritornare in alto.","Ripeti mantenendo ginocchia allineate alle punte dei piedi."],"r":["Scendere troppo, facendo arrotondare il bacino e sollevare i glutei.","Bloccare le ginocchia in alto con il carico sopra.","Rimbalzare in basso o fare escursioni minime solo per mettere più peso."],"c":["Con i piedi bassi sulla pedana punti di più ai quadricipiti, ma la differenza dalle altre posizioni è piccola: scegli la posizione che senti più comoda.","Prova sia la pressa a 45° sia quella orizzontale e scegli quella dove stai meglio.","Usa un'escursione ampia ma controllata invece di aumentare il carico con mezze ripetizioni."],"v":[["Pressa a 45°","Quando vuoi poter caricare molto con buona stabilità."],["Pressa orizzontale","Quando preferisci una posizione più seduta e un movimento più lineare."],["Piedi bassi","Quando vuoi dare più enfasi ai quadricipiti."]],"sf":"Non staccare mai il bacino dal sedile e non bloccare le ginocchia in alto. Imposta bene i fermi di sicurezza prima della serie.","ev":"Una revisione sistematica di 12 studi sull'attività EMG nella leg press indica che vasto mediale e laterale sono i più attivi e che modificare altezza o larghezza dei piedi cambia poco l'attività dei muscoli della coscia; gli autori consigliano una posizione comoda. Secondo Stronger By Science, studi sulla leg press con escursione parziale o completa hanno mostrato crescita simile dei quadricipiti, ma i dati sono pochi.","f":[["Revisione sistematica sull'attività EMG durante la leg press (PMC7369968)","https://pmc.ncbi.nlm.nih.gov/articles/PMC7369968/"],["Stronger By Science - Squat depth","https://www.strongerbyscience.com/squat-depth/"]]},{"id":"lunges","t":"Affondi al Multipower","g":"Gambe","p":["Quadricipite femorale","Grande gluteo"],"s":["Ischiocrurali","Medio gluteo","Adduttori","Gastrocnemio"],"e":["Posizionati sotto la barra del multipower con un piede avanti e uno indietro, busto eretto.","Sgancia la barra e controlla che il piede anteriore sia abbastanza avanti da far restare il tallone appoggiato.","Scendi flettendo entrambe le ginocchia in verticale, senza spingere il ginocchio anteriore verso l'interno.","Fermati quando il ginocchio posteriore è vicino al pavimento.","Spingi con il piede anteriore per tornare su, poi ripeti e cambia gamba."],"r":["Passo troppo corto, con il tallone anteriore che si stacca.","Perdere il controllo del busto o spostare il peso sulla punta.","Ginocchio anteriore che collassa verso l'interno."],"c":["Un passo lungo coinvolge di più glutei e ischiocrurali; un passo più corto lascia più lavoro ai quadricipiti.","Con il busto eretto resta più carico sul quadricipite; inclinarlo in avanti sposta lavoro su gluteo e ischiocrurali.","Usa i fermi di sicurezza e tieni un ritmo costante."],"v":[["Passo corto, busto eretto","Quando vuoi concentrarti sui quadricipiti."],["Passo lungo","Quando vuoi coinvolgere di più glutei e ischiocrurali."]],"sf":"Regola il passo e i fermi con carico leggero e scegli un carico con cui controlli ogni ripetizione. Mantieni equilibrio e allineamento di ginocchio e piede.","ev":"Uno studio di laboratorio su 10 adulti (JOSPT, 2008) ha riscontrato che inclinare il busto in avanti nell'affondo aumenta l'attività di grande gluteo e bicipite femorale, mentre l'estensione del busto non cambia molto. Un lavoro più recente (Escamilla e coll., 2025) mostra che un passo lungo aumenta l'attività di vasti, gluteo e ischiocrurali rispetto a un passo corto.","f":[["Studio su inclinazione del busto nell'affondo (JOSPT 2008, PubMed 18591759)","https://pubmed.ncbi.nlm.nih.gov/18591759/"],["Escamilla e coll. 2025 - Lunghezza del passo negli affondi (J Funct Morphol Kinesiol)","https://pmc.ncbi.nlm.nih.gov/articles/PMC11843896/"]]},{"id":"bulgarian","t":"Affondi bulgari","g":"Gambe","p":["Quadricipite femorale","Grande gluteo"],"s":["Medio gluteo","Ischiocrurali","Adduttori","Gastrocnemio"],"e":["Appoggia il collo del piede posteriore su una panca dietro di te, con la barra del multipower sui trapezi.","Fai un passo avanti con l'altro piede, abbastanza lontano da tenere il tallone appoggiato.","Scendi flettendo il ginocchio anteriore con il busto stabile.","Raggiungi una profondità controllata, con il ginocchio anteriore allineato al piede.","Spingi con la gamba davanti per risalire, poi completa tutte le ripetizioni e cambia lato."],"r":["Piede anteriore troppo vicino alla panca, con il ginocchio che si sposta troppo avanti e il tallone che si stacca.","Usare la gamba dietro per spingere invece della gamba davanti.","Perdere l'allineamento del bacino e inclinare il busto di lato."],"c":["Regola la distanza dei piedi con carico leggero finché senti stabilità e lavoro nella gamba davanti.","Un busto più eretto lascia più lavoro ai quadricipiti, uno più inclinato chiama più glutei.","Parti con il lato più debole e fai lo stesso numero di ripetizioni sull'altro."],"v":[["Piede posteriore su panca","La versione standard, per un lavoro unilaterale sui quadricipiti e sui glutei."],["Split squat con piede a terra","Quando vuoi più stabilità o meno richiesta di ischiocrurali."]],"sf":"Il multipower stabilizza la barra ma non l'equilibrio del bacino: usa carichi con cui resti stabile e regola i fermi di sicurezza prima di iniziare.","ev":"Mausehund e coll. (2019) hanno riscontrato attività simile di grande gluteo e vasto laterale tra split squat con piede posteriore rialzato, split squat e squat monolaterale; il rialzo del piede posteriore ha aumentato il rapporto di attivazione ischiocrurali/quadricipiti. Per i quadricipiti, nello split squat tradizionale l'attivazione è risultata maggiore che nello squat monolaterale inclinato in avanti (Knoll e coll., 2019).","f":[["Mausehund, Skard, Krosshaug 2019 - Attivazione muscolare negli esercizi monolaterali con bilanciere","https://pubmed.ncbi.nlm.nih.gov/29870422/"],["Knoll e coll. 2019 - Varianti di squat monolaterale e attivazione muscolare","https://pmc.ncbi.nlm.nih.gov/articles/PMC6719809"],["van den Tillaar, Larsen 2020 - Squat monolaterali, free weight vs Smith machine","https://pmc.ncbi.nlm.nih.gov/articles/PMC7365712"]]},{"id":"sissy-squat","t":"Sissy Squat","g":"Quadricipiti","p":["Quadricipite femorale","Retto femorale"],"s":["Addominali (stabilizzazione)","Gastrocnemio"],"e":["Tieniti a un appoggio stabile con i piedi a larghezza anche e i talloni leggermente sollevati.","Inclina tutto il corpo indietro mantenendo la linea tra spalle, bacino e ginocchia.","Flettiti con le ginocchia che avanzano verso la punta dei piedi, scendendo in modo controllato.","Fermati alla profondità che controlli senza perdere l'allineamento.","Risali contraendo i quadricipiti, tornando in posizione eretta."],"r":["Piegare il bacino in avanti invece di mantenere il busto allineato.","Scendere troppo in fretta o cadere nella parte bassa.","Fare l'esercizio senza appoggio quando non si è pronti per l'equilibrio."],"c":["Inizia con un appoggio saldo e un'escursione ridotta, aumentandola in modo progressivo.","Usa il peso corporeo per diverse settimane prima di pensare a un sovraccarico.","Mantieni un ritmo lento e controllato."],"v":[["Con appoggio alla mano","Quando stai imparando il movimento o l'equilibrio è il limite."],["Con sovraccarico al petto","Solo dopo aver padroneggiato il movimento a corpo libero."]],"sf":"Esercizio impegnativo per le ginocchia: parti con escursione ridotta, appoggio sicuro e ripetizioni controllate.","ev":"Non ho trovato nelle fonti ammesse studi specifici sul sissy squat. Dalle fonti lette: il retto femorale è l'unico quadricipite che attraversa anche l'anca (Physiopedia), e in uno studio su squat in isometria (Lee e coll., 2022) un esercizio con ginocchia molto avanzate ha attivato più il retto femorale rispetto ad altri squat.","f":[["Physiopedia - Rectus Femoris","https://www.physio-pedia.com/Rectus_Femoris"],["Physiopedia - Quadriceps Muscle","https://www.physio-pedia.com/Quadriceps_Muscle"],["Lee e coll. 2022 - Attività di quadricipiti e ischiocrurali in varie forme di squat","https://pmc.ncbi.nlm.nih.gov/articles/PMC8783452"]]},{"id":"leg-extension","t":"Leg Extension","g":"Quadricipiti","p":["Quadricipite femorale","Retto femorale","Vasto laterale","Vasto mediale","Vasto intermedio"],"s":["Tibiale anteriore (stabilizzazione del piede)"],"e":["Regola lo schienale in modo che il ginocchio sia allineato con l'asse della macchina.","Posiziona il cuscinetto sopra le caviglie e blocca il bacino sul sedile.","Estendi le ginocchia fino a quasi distenderle, contraendo i quadricipiti.","Fai una breve pausa in alto.","Scendi lentamente fino a una buona flessione del ginocchio, senza far sbattere i pesi."],"r":["Usare slancio o sollevare il bacino dal sedile.","Scendere troppo velocemente nella fase eccentrica.","Posizionare male lo schienale e perdere la tensione sul quadricipite."],"c":["Se la macchina lo consente, reclina lo schienale: un'anca meno flessa sembra favorire il retto femorale.","Cerca un'escursione ampia, con una discesa controllata.","Usa la leg extension a fine allenamento come complemento a squat e pressa."],"v":[["Schienale più reclinato","Quando vuoi dare più lavoro al retto femorale."],["Unilaterale","Quando vuoi correggere differenze tra le gambe o regolare meglio il carico."]],"sf":"Regola con cura macchina e schienale e usa carichi che permettono un controllo totale in discesa; evita rimbalzi.","ev":"Nello studio di Larsen e coll. (preprint, 2024) con 22 uomini, l'estensione eseguita con anca meno flessa (40° contro 90°) ha dato più crescita del retto femorale, senza differenze nel vasto laterale. Altri lavori mostrano che la leg extension tende a spostare la crescita del quadricipite verso la parte distale (Earp e coll., 2023) e che le serie a drop-set hanno aumentato lo spessore del retto femorale (Varović e coll., 2021).","f":[["Larsen e coll. 2024 (preprint) - Angolo dell'anca nella leg extension","https://doi.org/10.51224/SRXIV.407"],["Earp e coll. 2023 - Ipertrofia in catena aperta vs chiusa (Front Physiol)","https://pmc.ncbi.nlm.nih.gov/articles/PMC10043166/"],["Varović e coll. 2021 - Drop set e ipertrofia regionale in leg extension","https://pmc.ncbi.nlm.nih.gov/articles/PMC8473065"],["Physiopedia - Rectus Femoris","https://www.physio-pedia.com/Rectus_Femoris"]]},{"id":"leg-curl","t":"Leg Curl","g":"Femorali","p":["Bicipite femorale (capo lungo e breve)","Semitendinoso","Semimembranoso"],"s":["Gastrocnemio","Muscoli estensori lombari (solo come stabilizzatori)"],"e":["Regola la macchina in modo che l'asse del ginocchio sia allineato al perno e il cuscinetto poggi sulla parte bassa del polpaccio, non sul tallone.","Impugna leggermente le maniglie e contrai l'addome per tenere il bacino fermo.","Espira e piega le ginocchia portando il cuscinetto verso i glutei, con movimento lento e controllato.","Sali fino a ginocchia piegate oltre i 90 gradi o cuscinetto vicino ai glutei, fai una breve pausa.","Scendi lentamente fino alla posizione di partenza senza far cadere il carico."],"r":["Inarcare la schiena e sollevare il bacino per aiutarsi a salire.","Posizionare il cuscinetto sul tallone o troppo in alto.","Usare un carico troppo alto con ripetizioni rimbalzate e discesa non controllata."],"c":["Se non riesci a tenere ferma la zona lombare, riduci il carico.","Controlla la fase di discesa: è li che il femorale lavora allungato.","Puoi lavorare una gamba alla volta per correggere differenze di forza tra i due lati."],"v":[["Leg curl seduto","Scegli questa versione quando vuoi tenere i femorali più allungati (anca flessa) e privilegiare l'ipertrofia."],["Leg curl sdraiato","Utile se la macchina da seduto non è disponibile o per variare l'angolo dell'anca."],["Leg curl in piedi (cavo o macchina, una gamba)","Da usare per lavoro unilaterale; richiede equilibrio e un carico moderato, mantenendo busto fermo."]],"sf":"Mantieni busto e bacino stabili e scegli un carico che permetta di controllare tutto il movimento. Evita rimbalzi e strappi nella fase di inversione.","ev":"In uno studio di Maeo e colleghi (2020, 12 settimane, risonanza magnetica) il leg curl da seduto ha fatto crescere il volume dei femorali più di quello da prono (circa 14% contro 9%), con differenze soprattutto nei muscoli biarticolari. Gli autori lo collegano al maggiore allungamento dei femorali con l'anca flessa.","f":[["ACE Fitness - Lying Hamstrings Curl","https://www.acefitness.org/resources/everyone/exercise-library/153/lying-hamstrings-curl/"],["ACE Fitness - Standing Hamstrings Curl","https://www.acefitness.org/education-and-resources/lifestyle/exercise-library/132/standing-hamstrings-curl"],["Maeo et al. 2020 - Hamstrings hypertrophy after training at long vs short muscle lengths (PMC)","https://pmc.ncbi.nlm.nih.gov/articles/PMC7969179"],["Physiopedia - Hamstrings","https://www.physio-pedia.com/Hamstrings"]]},{"id":"rdl","t":"Stacchi rumeni (RDL)","g":"Femorali","p":["Bicipite femorale","Semitendinoso","Semimembranoso","Grande gluteo"],"s":["Erettori spinali","Grande adduttore","Gastrocnemio","Trapezio","Flessori dell'avambraccio"],"e":["Parti in piedi con piedi alla larghezza delle anche, presa prona sul bilanciere (o manubri) appoggiato davanti alle cosce e ginocchia leggermente flesse.","Alza il petto, porta le scapole in basso e mantieni la schiena distesa.","Spingi il bacino indietro per scendere, facendo scorrere il carico vicino alle cosce.","Scendi finché senti tensione dietro le cosce (all'incirca altezza ginocchio o metà stinco), senza arrotondare la schiena.","Risali spingendo i talloni nel pavimento e portando il bacino avanti, con il carico sempre vicino al corpo."],"r":["Arrotondare la zona lombare invece di piegarsi dall'anca.","Fletter troppo le ginocchia trasformando il movimento in uno squat.","Lasciare il carico lontano dalle gambe, aumentando lo stress sulla schiena."],"c":["Guarda il pavimento davanti a te invece dello specchio, per non caricare il collo.","Immagina di spingere il bacino indietro: se le ginocchia avanzano, stai sbagliando schema.","Parti dal rack con il bilanciere ad altezza coscia invece di sollevarlo da terra a ogni ripetizione."],"v":[["RDL con bilanciere o Multipower","Il Multipower guida la traiettoria e permette di concentrarsi sulla spinta indietro del bacino con carichi alti."],["RDL con manubri","Permette di tenere il carico vicino alle gambe e di lavorare con più libertà di movimento delle spalle."]],"sf":"Mantieni la colonna lunga e neutra per tutta la ripetizione e scendi solo fino a dove riesci a controllare la posizione. Scegli un carico con cui il carico resta vicino al corpo.","ev":"Le fonti descrivono lo stacco rumeno come un esercizio di estensione d'anca che coinvolge femorali e glutei, con il massimo allungamento quando testa e bacino si allontanano al massimo. Non ho letto studi specifici che quantifichino l'ipertrofia di questo esercizio.","f":[["ACE Fitness - Romanian Deadlift","https://www.acefitness.org/resources/everyone/exercise-library/317/romanian-deadlift/"],["ACE - Technique Series: Romanian Deadlift","https://www.acefitness.org/continuing-education/prosource/january-2016/5767/ace-technique-series-romanian-deadlift/"],["Physiopedia - Hamstrings","https://www.physio-pedia.com/Hamstrings"]]},{"id":"good-morning","t":"Good Morning","g":"Femorali","p":["Bicipite femorale","Semitendinoso","Semimembranoso","Erettori spinali"],"s":["Grande gluteo","Grande adduttore"],"e":["Posiziona la barra del Multipower sulla parte alta della schiena, piedi alla larghezza delle anche e ginocchia leggermente flesse.","Irrigidisci addome e tieni il petto alto, schiena neutra.","Spingi il bacino indietro e inclina il busto in avanti, con ginocchia quasi ferme.","Scendi fino a sentire un buon allungamento dei femorali, senza arrotondare la schiena.","Risali portando il bacino in avanti e riallineando il busto."],"r":["Arrotondare la schiena in fondo al movimento.","Piegare molto le ginocchia, trasformandolo in uno squat.","Usare carichi troppo pesanti con ampiezza ridotta e poca tecnica."],"c":["Parti con carichi leggeri per imparare lo schema dell'hinge d'anca.","Usa i fermi di sicurezza del Multipower all'altezza giusta.","Mantieni lo sguardo in avanti-basso e il collo neutro."],"v":[["Good Morning al Multipower","Traiettoria guidata e fermi di sicurezza: utile per concentrarsi sull'hinge senza gestire l'equilibrio del bilanciere libero."]],"sf":"Esercizio impegnativo per la schiena: usa carichi moderati, schiena neutra e fermi di sicurezza regolati. Se non riesci a mantenere la posizione, riduci il carico.","ev":"Uno studio di Vigotsky e colleghi (2015) su 15 sollevatori ha visto che l'attività EMG di femorali ed erettori spinali tende a salire con il carico, mentre la flessione di anca e lombare cambia poco; il ginocchio si flette un po' di più con carichi alti.","f":[["Vigotsky et al. 2015 - Effects of load on good morning kinematics and EMG activity (PeerJ)","https://peerj.com/articles/708"],["Physiopedia - Hamstrings","https://www.physio-pedia.com/Hamstrings"]]},{"id":"calf-raise","t":"Calf Raise","g":"Polpacci","p":["Gastrocnemio (mediale e laterale)","Soleo"],"s":["Tibiale anteriore (antagonista)"],"e":["Regola macchina, pad e carico in modo che il peso sia gestibile.","Appoggia l'avampiede sulla pedana con il tallone libero di scendere.","Spingi sulle dita il più in alto possibile, mantenendo le gambe tese.","Fai una breve pausa in alto.","Scendi lentamente fino a sentire l'allungamento completo del polpaccio."],"r":["Rimbalzare nella fase bassa senza controllare l'allungamento.","Piegare le ginocchia per spingere con le cosce.","Fare ripetizioni corte senza salire e scendere al massimo."],"c":["Fai una breve pausa nella posizione di massimo allungamento.","Scendi lentamente: non lasciar cadere il peso.","Mantieni le caviglie dritte, senza farle cadere verso l'interno o l'esterno."],"v":[["Calf raise in piedi","Da preferire quando l'obiettivo è il gastrocnemio, che lavora con il ginocchio esteso."],["Calf raise alla Leg Press","Comodo per caricare molto e per stabilità, mantenendo le ginocchia quasi tese."],["Calf raise al Multipower","Traiettoria guidata, utile per focalizzarsi sul movimento delle caviglie."]],"sf":"Mantieni le gambe tese e il carico sotto controllo, soprattutto in discesa. Regola bene pad e seduta prima di partire.","ev":"In uno studio di Kinoshita e colleghi (2023, 14 adulti, 12 settimane, risonanza magnetica) il calf raise in piedi ha fatto crescere i gastrocnemi molto più di quello da seduto (circa 12% e 9% contro meno del 2%), mentre il soleo è cresciuto in modo simile nelle due versioni.","f":[["Kinoshita et al. 2023 - Triceps surae hypertrophy standing vs seated calf raise (Frontiers in Physiology)","https://www.frontiersin.org/articles/10.3389/fphys.2023.1272106/full"],["ACE Fitness - Calf Raise (weight machine)","https://acefitness.org/resources/everyone/exercise-library/294/calf-raise"]]},{"id":"abductors","t":"Abduttori","g":"Glutei","p":["Gluteo medio","Gluteo piccolo"],"s":["Tensore della fascia lata","Grande gluteo (fibre superiori)"],"e":["Regola la macchina o il cavo (cavigliera) in modo da avere un buon range di movimento.","Siediti o mettiti in piedi con schiena dritta e core attivo.","Apri le gambe (o porta la gamba di lato) con movimento controllato.","Fai una breve pausa alla massima apertura.","Torna lentamente alla posizione di partenza senza far sbattere i pesi."],"r":["Dondolare il busto per spingere con lo slancio.","Usare carichi eccessivi con range di movimento ridotto.","Tornare indietro troppo veloce lasciando cadere il carico."],"c":["Mantieni busto stabile e bacino fermo durante tutta la serie.","Con il cavo, tieni una leggera flessione del ginocchio d'appoggio.","Fai ripetizioni lente e controllate."],"v":[["Abduttori alla macchina","Stabile e facile da caricare: ottima per iniziare e per serie al cedimento."],["Abduzione al cavo","Permette lavoro unilaterale e angolo di trazione diverso, ma richiede più equilibrio."]],"sf":"Mantieni il busto stabile e scegli un carico che permetta di controllare l'apertura e il ritorno senza strappi.","ev":"Uno studio EMG (2019, 10 adulti sani, fili sottili) ha trovato che l'abduzione d'anca contro resistenza in catena aperta attiva molto le porzioni del gluteo medio, in particolare quella posteriore. Un altro studio EMG (Krommes e colleghi, 2017) ha misurato attività elevata del gluteo medio nell'abduzione con partner.","f":[["Rehabilitation Exercises for the Gluteus Medius Muscle Segments: An EMG Study (J Sport Rehabil 2019)","https://pubmed.ncbi.nlm.nih.gov/30747561/"],["Krommes et al. 2017 - EMG of Hölmich groin program exercises (IJSPT, PMC)","https://pmc.ncbi.nlm.nih.gov/articles/PMC5455186"]]},{"id":"adductors","t":"Adduttori","g":"Adduttori","p":["Adduttore lungo","Adduttore breve","Grande adduttore","Gracile","Pettineo"],"s":["Addominali","Gluteo medio (stabilizzatore del bacino)"],"e":["Regola la macchina o la cavigliera del cavo (puleggia bassa) in modo che il carico tiri la gamba verso l'esterno.","Mantieni schiena dritta e ginocchio d'appoggio leggermente flesso.","Porta la gamba verso il centro del corpo fino a incrociare davanti all'altra gamba (cavo) o a chiudere le cosce (macchina).","Fai una pausa di un secondo per tenere la tensione.","Lascia tornare lentamente la gamba nella posizione iniziale."],"r":["Lasciare che il carico richiami la gamba in modo incontrollato.","Inclinare il busto di lato per compensare.","Partire con un carico troppo alto e un range ridotto."],"c":["Mantieni la schiena dritta e il ginocchio d'appoggio non bloccato.","Usa la pausa a metà movimento per mantenere la tensione sull'interno coscia.","Controlla bene il ritorno, è metà del lavoro."],"v":[["Adduttori alla macchina","Comoda per serie con carichi progressivi e senza problemi di equilibrio."],["Adduzione al cavo","Utile per lavoro unilaterale e per un movimento più libero."]],"sf":"Parti con carichi moderati e un range di apertura che controlli bene, evitando di forzare l'apertura iniziale.","ev":"Uno studio EMG su calciatori (Krommes e colleghi, 2017) ha trovato la maggiore attività dell'adduttore lungo negli esercizi di adduzione (con palla tra le ginocchia e adduzione con partner), con livelli sufficienti a essere considerati allenanti.","f":[["ACE Fitness - Standing Hip Adduction","https://www.acefitness.org/resources/everyone/exercise-library/104/standing-hip-adduction/"],["Krommes et al. 2017 - EMG of Hölmich groin program exercises (IJSPT, PMC)","https://pmc.ncbi.nlm.nih.gov/articles/PMC5455186"]]},{"id":"cable-crunch","t":"Addominali al cavo / Crunch alla macchina","g":"Addome","p":["Retto dell'addome"],"s":["Obliqui esterni","Obliqui interni","Flessori d'anca"],"e":["Imposta la fune sulla puleggia alta e inginocchiati davanti al cavo, tenendo la fune ai lati della testa.","Contrai l'addome e fissa il bacino.","Fletti il busto in avanti avvicinando le costole al bacino.","Fai una breve pausa a fine movimento.","Risali lentamente controllando il carico."],"r":["Tirare con le braccia invece di flettere il busto.","Spostare il bacino indietro e muovere l'anca invece della colonna.","Usare un carico troppo alto con ripetizioni brusche."],"c":["Pensa a portare il petto verso il bacino, non verso il pavimento.","Mantieni il bacino fermo per tutta la serie.","Usa un carico che ti permetta ripetizioni lente e complete."],"v":[["Cable crunch in ginocchio","Permette di regolare il carico con precisione, adatto a serie di ipertrofia."],["Crunch alla macchina","Guida il movimento e riduce la necessità di equilibrio, utile per principianti."]],"sf":"Contrai l'addome e muovi il busto in modo controllato, evitando di tirare con forza con le braccia o di strappare.","ev":"Non ho letto studi EMG specifici sul cable crunch. Studi EMG sugli esercizi addominali (Escamilla e colleghi, 2006; Clark e colleghi, 2003) mostrano che curl up e crunch attivano bene il retto dell'addome, senza differenze significative tra porzione alta e bassa.","f":[["An electromyographic analysis of commercial and common abdominal exercises (JOSPT 2006)","https://pubmed.ncbi.nlm.nih.gov/16494072/"],["Clark et al. 2003 - EMG of upper and lower rectus abdominis (J Strength Cond Res)","https://pubmed.ncbi.nlm.nih.gov/12930172/"]]},{"id":"weighted-crunch","t":"Crunch a terra con carico","g":"Addome","p":["Retto dell'addome"],"s":["Obliqui esterni","Obliqui interni","Flessori d'anca"],"e":["Sdraiati a terra con ginocchia flesse e piedi appoggiati, tenendo il carico sul petto.","Contrai l'addome e fissa la zona lombare a terra.","Solleva spalle e parte alta della schiena avvicinando le costole al bacino.","Fai una breve pausa in alto.","Scendi lentamente senza rilassarti completamente."],"r":["Tirare il collo con le mani o trascinare la testa in avanti.","Alzarsi troppo trasformando il crunch in sit-up.","Rimbalzare a terra senza controllo."],"c":["Mantieni il mento leggermente staccato dal petto, sguardo verso il soffitto.","Aumenta il carico solo quando le ripetizioni sono controllate.","Concentrati sul movimento delle costole verso il bacino."],"v":[["Crunch con disco sul petto","Progressione semplice con carico fisso quando il crunch libero diventa facile."],["Crunch con manubrio","Utile per regolare il carico in piccoli step."]],"sf":"Esegui il movimento lento e controllato, senza forzare il collo, e scegli un carico che non faccia perdere la posizione.","ev":"Non ho letto studi EMG specifici sul crunch con sovraccarico. Studi sugli esercizi addominali (Escamilla e colleghi, 2006; Clark e colleghi, 2003) indicano che il crunch e il curl up attivano bene il retto dell'addome, in modo simile nelle porzioni alta e bassa.","f":[["An electromyographic analysis of commercial and common abdominal exercises (JOSPT 2006)","https://pubmed.ncbi.nlm.nih.gov/16494072/"],["Clark et al. 2003 - EMG of upper and lower rectus abdominis (J Strength Cond Res)","https://pubmed.ncbi.nlm.nih.gov/12930172/"]]}],"map":{"Incline Machine Press":"incline-press","Panca Inclinata con Manubri":"incline-press","Seated Cable Row (Pulley)":"seated-row","Row alla Macchina":"seated-row","Pulley a Braccio Singolo":"seated-row","Pec Fly Chest":"pec-fly","Croci ai Cavi":"pec-fly","Croci con Manubri":"pec-fly","Iliac Lat Pulldown":"lat-pulldown","Lat Pulldown":"lat-pulldown","Lat Pulldown a Braccio Singolo":"lat-pulldown","Lat Pulldown Presa Neutra":"lat-pulldown","Alzate Laterali al Cavo Basso dietro":"lateral-raise","Alzate Laterali con Manubri":"lateral-raise","Lateral Raise alla Macchina":"lateral-raise","Hammer Curl sbarra dritta":"hammer-curl","Hammer Curl con Manubri":"hammer-curl","Hammer Curl con Corda":"hammer-curl","Avambracci sbarra dritta dietro la schiena":"wrist-curl-behind","Preacher Curl Manubri su Scott":"preacher-curl","Preacher Curl alla Macchina":"preacher-curl","Push Down con Vulken singolo/doppio":"pushdown","Push Down con Vulken doppio":"pushdown","Push Down con Corda":"pushdown","Push Down con Barra Dritta":"pushdown","Incline Dumbbell Curl":"incline-db-curl","Tricep Overhead Extension":"overhead-ext","Overhead Extension con Manubrio":"overhead-ext","Shoulder Press al Multipower":"shoulder-press","Shoulder Press con Manubri":"shoulder-press","Shoulder Press alla Macchina":"shoulder-press","Reverse Pec Deck":"rear-delt","Alzate Posteriori ai Cavi":"rear-delt","Alzate Posteriori con Manubri":"rear-delt","Addominali al cavo":"cable-crunch","Crunch alla Macchina":"cable-crunch","Squat al Multipower":"smith-squat","Hack Squat":"hack-squat","Leg Curl":"leg-curl","Leg Curl Seduto":"leg-curl","Leg Curl in Piedi":"leg-curl","Stacchi Rumeni (RDL)":"rdl","Stacchi Rumeni con Manubri":"rdl","Calf Raise":"calf-raise","Calf Raise alla Leg Press":"calf-raise","Calf Raise al Multipower":"calf-raise","Chest Press Machine":"chest-press-machine","Leg Extension":"leg-extension","Abduttori alla Macchina":"abductors","Abduttori ai Cavi":"abductors","Adduttori alla Macchina":"adductors","Adduttori ai Cavi":"adductors","Leg Press (45° o Orizzontale)":"leg-press","Leg Press piedi bassi":"leg-press","Affondi al Multipower":"lunges","Affondi Bulgari al Multipower":"bulgarian","Sissy Squat":"sissy-squat","Good Morning al Multipower":"good-morning","Panca Piana al Multipower":"flat-bench","Panca Piana con Manubri":"flat-bench","Trazioni Assistite":"assisted-pullup","Curl con Manubri in Piedi":"db-curl","Curl ai Cavi":"cable-curl","Curl ai Cavi Bassi":"cable-curl","Curl Polsi con Manubri":"wrist-curl","Curl Polsi al Cavo":"wrist-curl","French Press":"french-press","Crunch a Terra con Carico":"weighted-crunch"}};
var LIB = LIBDATA.lib, LIBMAP = LIBDATA.map, libQ = "", libG = "Tutti";
function libIdFor(name) { return LIBMAP[name] || null; }
function libEntry(id) { for (var i = 0; i < LIB.length; i++) if (LIB[i].id === id) return LIB[i]; return null; }
function libInPlan(id) {
  var out = [];
  DAYS.forEach(function (day, di) { day.ex.forEach(function (_, i) { var e = exAt(di, i); if (libIdFor(e[0]) === id) out.push({ day: day, di: di, i: i, name: e[0] }); }); });
  return out;
}
function libList(box) {
  box.textContent = "";
  var q = libQ.trim().toLowerCase(), n = 0;
  LIB.filter(function (x) { return (libG === "Tutti" || x.g === libG) && (!q || (x.t + " " + x.g + " " + x.p.join(" ") + " " + x.s.join(" ") + " " + x.v.map(function (v) { return v[0]; }).join(" ")).toLowerCase().indexOf(q) >= 0); })
    .sort(function (a, b) { return a.t.localeCompare(b.t, "it"); })
    .forEach(function (x) {
      n++;
      var inp = libInPlan(x.id).length;
      var b = h("button", { class: "libitem", type: "button" }, h("span", { class: "lt", text: x.t }), h("span", { class: "ls", text: x.g + " · " + x.p.slice(0, 2).join(", ") + (inp ? " · nella tua scheda" : "") }));
      b.addEventListener("click", function () { openLib(x.id); });
      box.appendChild(b);
    });
  if (!n) box.appendChild(h("div", { class: "wmeta", text: "Nessun esercizio trovato." }));
}
function libView(view) {
  var card = h("div", { class: "card" });
  card.appendChild(h("div", { class: "cardlabel", text: "Libreria esercizi" }));
  card.appendChild(h("div", { class: "wmeta", text: LIB.length + " schede che coprono tutti gli esercizi e i sostituti della tua scheda: muscoli, esecuzione, errori, consigli, varianti e fonti." }));
  var box = h("div", { class: "libbox" });
  var q = h("input", { class: "edi", type: "search", placeholder: "Cerca (es. bicipiti, curl, multipower)", "aria-label": "Cerca un esercizio" }); q.value = libQ;
  q.addEventListener("input", function () { libQ = q.value; libList(box); });
  var chips = h("div", { class: "chips" });
  var groups = ["Tutti"]; ["Petto", "Schiena", "Spalle", "Bicipiti", "Avambracci", "Tricipiti", "Addome", "Quadricipiti", "Gambe", "Femorali", "Glutei", "Polpacci", "Adduttori"].forEach(function (g) { if (LIB.some(function (x) { return x.g === g; })) groups.push(g); });
  function drawChips() {
    chips.textContent = "";
    groups.forEach(function (g) {
      var c = h("button", { class: "segb", type: "button", text: g, "aria-pressed": libG === g ? "true" : "false" });
      c.addEventListener("click", function () { libG = g; drawChips(); libList(box); });
      chips.appendChild(c);
    });
  }
  drawChips(); libList(box);
  card.appendChild(q); card.appendChild(chips); view.appendChild(card); view.appendChild(box);
  view.appendChild(h("div", { class: "wmeta", text: "Contenuti riassunti con parole nostre da fonti pubbliche (ACE, NASM, Physiopedia, Stronger By Science, studi su PubMed/PMC). Sono indicazioni generali e non sostituiscono un istruttore o un medico." }));
}
function openLib(id) {
  var x = libEntry(id); if (!x) return;
  var ovl = h("div", { class: "ovl", role: "dialog", "aria-modal": "true", "aria-label": x.t }), sheet = h("div", { class: "sheet libsheet" });
  function close() { if (ovl.parentNode) ovl.parentNode.removeChild(ovl); }
  function sec(title, node) { sheet.appendChild(h("div", { class: "edl lbh", text: title })); sheet.appendChild(node); }
  function ul(a, ordered) { var l = h(ordered ? "ol" : "ul", { class: "lbl" }); a.forEach(function (t) { l.appendChild(h("li", { text: t })); }); return l; }
  sheet.appendChild(h("h2", { text: x.t }));
  sheet.appendChild(h("div", { class: "wmeta", text: x.g }));
  var mus = h("div", { class: "lbm" });
  x.p.forEach(function (m) { mus.appendChild(h("span", { class: "lbp", text: m })); });
  x.s.forEach(function (m) { mus.appendChild(h("span", { class: "lbs", text: m })); });
  sec("Muscoli (principali · secondari)", mus);
  var mine = libInPlan(id);
  if (mine.length) {
    var w = h("div", {});
    mine.forEach(function (m) { var ld = loadOf(m.di, m.i); w.appendChild(h("div", { class: "chg" }, h("span", { text: m.day.tab + " · " + m.name }), h("b", { text: ld ? fmt(num(ld)) + " kg" : "—" }))); });
    sec("Nella tua scheda", w);
  }
  sec("Come si esegue", ul(x.e, true));
  sec("Errori comuni", ul(x.r));
  sec("Consigli", ul(x.c));
  var vv = h("div", {}); x.v.forEach(function (v) { vv.appendChild(h("div", { class: "lbv" }, h("b", { text: v[0] }), h("span", { text: v[1] }))); });
  sec("Varianti", vv);
  sec("Sicurezza", h("div", { class: "wmeta", text: x.sf }));
  sec("Cosa dicono le fonti", h("div", { class: "wmeta", text: x.ev }));
  var src = h("div", { class: "lbsrc" });
  x.f.forEach(function (f) {
    var host = f[1].replace(/^https:\/\//, "").split("/")[0].replace(/^www\./, "");
    src.appendChild(h("div", {}, h("a", { href: f[1], target: "_blank", rel: "noopener noreferrer", text: f[0] }), h("span", { class: "wmeta", text: " · " + host })));
  });
  sec("Fonti", src);
  sheet.appendChild(h("button", { class: "aibtn", type: "button", text: "Chiudi", onclick: close }));
  ovl.appendChild(sheet); ovl.addEventListener("click", function (ev) { if (ev.target === ovl) close(); });
  document.body.appendChild(ovl);
}


/* ---------- habits ---------- */
var WDN = ["Lunedì", "Martedì", "Mercoledì", "Giovedì", "Venerdì", "Sabato", "Domenica"], WDS = ["L", "M", "M", "G", "V", "S", "D"];
function isoToDate(iso) { var p = iso.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
function wdIdx(dt) { return (dt.getDay() + 6) % 7; }
function hhmm(min) { return p2(Math.floor(min / 60) % 24) + ":" + p2(Math.round(min % 60)); }
function habitsCard() {
  var card = h("div", { class: "card" });
  card.appendChild(h("div", { class: "cardlabel", text: "Le tue abitudini" }));
  var keys = Object.keys(state.cal).filter(function (k) { return state.cal[k] && state.cal[k].d > 0; }).sort();
  if (!keys.length) { card.appendChild(h("div", { class: "empty", text: "Dopo i primi allenamenti registrati compaiono qui i tuoi giorni e orari preferiti, la durata e i giorni che salti." })); return card; }
  var counts = [0, 0, 0, 0, 0, 0, 0], starts = [], full = 0, thisMon = isoOf(mondayOf(new Date()));
  keys.forEach(function (k) {
    var e = state.cal[k], dt = isoToDate(k), wi = wdIdx(dt);
    counts[wi]++; if (e.n && e.d === e.n) full++;
    var s = e.s;
    if (!s && isoOf(mondayOf(dt)) === thisMon && e.id === "g" + (wi + 1) && state.time[e.id] && state.time[e.id].s) s = state.time[e.id].s;
    if (s) starts.push(s);
  });
  card.appendChild(h("div", { class: "big" }, h("b", { text: String(keys.length) }), h("span", { text: (keys.length === 1 ? " allenamento registrato" : " allenamenti registrati") + " · " + full + (full === 1 ? " completo" : " completi") })));
  var mx = Math.max.apply(null, counts), best = counts.indexOf(mx), bars = h("div", { class: "hb", role: "img", "aria-label": "Allenamenti per giorno della settimana" });
  counts.forEach(function (c, i) {
    var col = h("div", { class: "hbc" + (c === mx && mx > 0 ? " top" : "") }, h("b", { text: c ? String(c) : "" }), h("i"), h("span", { text: WDS[i] }));
    col.querySelector("i").style.height = (mx ? Math.max(4, Math.round(56 * c / mx)) : 4) + "px";
    bars.appendChild(col);
  });
  card.appendChild(bars);
  card.appendChild(h("div", { class: "wmeta", text: "Il giorno in cui ti alleni di più è " + WDN[best].toLowerCase() + " (" + counts[best] + (counts[best] === 1 ? " volta" : " volte") + ")." }));
  if (starts.length) {
    var mins = starts.map(function (t) { var dt = new Date(t); return dt.getHours() * 60 + dt.getMinutes(); }), avg = mins.reduce(function (a, b) { return a + b; }, 0) / mins.length;
    var b = [0, 0, 0]; mins.forEach(function (m) { b[m < 720 ? 0 : m < 1080 ? 1 : 2]++; });
    var part = avg < 720 ? "la mattina" : avg < 1080 ? "il pomeriggio" : "la sera";
    card.appendChild(h("div", { class: "pill3" }, h("div", {}, h("b", { text: String(b[0]) }), document.createTextNode("mattina")), h("div", {}, h("b", { text: String(b[1]) }), document.createTextNode("pomeriggio")), h("div", {}, h("b", { text: String(b[2]) }), document.createTextNode("sera"))));
    card.appendChild(h("div", { class: "wmeta", text: "Di solito inizi " + part + ", verso le " + hhmm(avg) + " (su " + starts.length + (starts.length === 1 ? " allenamento con l'ora registrata" : " allenamenti con l'ora registrata") + ")." }));
  } else card.appendChild(h("div", { class: "wmeta", text: "L'orario in cui inizi lo registro dai prossimi allenamenti." }));
  var durs = []; state.hist.forEach(function (r) { Object.keys(r.tm || {}).forEach(function (id) { durs.push(r.tm[id]); }); });
  Object.keys(state.time).forEach(function (id) { var t = state.time[id]; if (t && t.s && t.e) durs.push(Math.max(1, Math.round((t.e - t.s) / 60000))); });
  if (durs.length) card.appendChild(h("div", { class: "wmeta", text: "Durata media: " + minTxt(Math.round(avgOf(durs))) + " · la più lunga " + minTxt(Math.max.apply(null, durs)) + " · la più corta " + minTxt(Math.min.apply(null, durs)) + "." }));
  if (state.hist.length) {
    var per = {};
    DAYS.forEach(function (day) { per[day.id] = { full: 0, part: 0, skip: 0 }; });
    state.hist.forEach(function (r) { Object.keys(r.days || {}).forEach(function (id) { var x = r.days[id]; if (!per[id]) return; if (x.n && x.d === x.n) per[id].full++; else if (x.d > 0) per[id].part++; else per[id].skip++; }); });
    var worst = null;
    DAYS.forEach(function (day) { var p = per[day.id], bad = p.skip * 2 + p.part; if (bad > 0 && (!worst || bad > worst.bad)) worst = { day: day, p: p, bad: bad }; });
    card.appendChild(h("div", { class: "cardlabel", text: "Giorni più saltati" }));
    DAYS.forEach(function (day) {
      var p = per[day.id];
      card.appendChild(h("div", { class: "chg" }, h("span", { text: day.tab + " · " + day.name }), h("b", { text: p.full + (p.full === 1 ? " completo" : " completi") + " · " + p.part + (p.part === 1 ? " parziale" : " parziali") + " · " + p.skip + (p.skip === 1 ? " saltato" : " saltati") })));
    });
    card.appendChild(h("div", { class: "wmeta", text: worst ? "Il giorno che salti o accorci più spesso è " + worst.day.name + " (" + worst.day.tab + ")." : "Nelle settimane archiviate non hai saltato nessun giorno." }));
  }
  return card;
}

/* ---------- estimated 1RM on the main lifts ---------- */
var MAINRX = /^(Lat Pulldown|Chest Press Machine|Squat al Multipower|Leg Extension|Pec Fly Chest|Seated Cable Row \(Pulley\))$/;
function topReps(serie) { var m = /(\d+)(?:-(\d+))?\s*$/.exec(String(serie).split("×").pop() || ""); return m ? +(m[2] || m[1]) : 8; }
function epley(w, r) { return r <= 1 ? w : w * (1 + r / 30); }
function r05(x) { return Math.round(x * 2) / 2; }
function rmNow() {
  var out = {};
  DAYS.forEach(function (day, di) {
    day.ex.forEach(function (_, i) {
      var e = exAt(di, i), k = keyOf(di, i);
      if (!MAINRX.test(e[0])) return;
      var w = num(loadOf(di, i)); if (w === null || w <= 0) return;
      var r = state.reps[k] || topReps(e[1]), est = r05(epley(w, r));
      if (!out[e[0]] || est > out[e[0]].est) out[e[0]] = { name: e[0], w: w, r: r, real: !!state.reps[k], est: est, tag: /per parte/.test(e[3]) ? "per parte" : "", key: k, serie: e[1] };
    });
  });
  return Object.keys(out).map(function (n) { return out[n]; });
}
function rmPrev(row) {
  var hs = state.hist; if (!hs.length) return null;
  var last = hs[hs.length - 1], w = num(last.loads && last.loads[row.key]);
  if (w === null || w <= 0) return null;
  var r = (last.rp && last.rp[row.key]) || topReps(row.serie);
  return r05(epley(w, r));
}
function rmCard() {
  var card = h("div", { class: "card" });
  card.appendChild(h("div", { class: "cardlabel", text: "Massimali stimati (1RM)" }));
  var rows = rmNow();
  if (!rows.length) { card.appendChild(h("div", { class: "empty", text: "Appena hai i carichi di Lat Pulldown, Chest Press, Squat, Leg Extension, Pec Fly e Pulley compare qui la stima." })); return card; }
  rows.sort(function (a, b) { return b.est - a.est; });
  rows.forEach(function (r) {
    var prev = rmPrev(r), delta = prev === null ? null : r05(r.est - prev);
    var chip = delta === null || delta === 0 ? null : h("span", { class: "pr", text: (delta > 0 ? "▲ +" : "▼ ") + fmt(delta) });
    card.appendChild(h("div", { class: "chg" },
      h("span", {}, document.createTextNode(r.name + (r.tag ? " (" + r.tag + ")" : "")), h("div", { class: "wmeta", text: fmt(r.w) + " kg × " + r.r + " rip." + (r.real ? "" : " (stima sul massimo dello schema)") })),
      h("b", {}, document.createTextNode("≈ " + fmt(r.est) + " kg "), chip)));
  });
  card.appendChild(h("div", { class: "wmeta", text: "Formula di Epley: kg × (1 + ripetizioni ÷ 30). Per risultati più realistici scrivi le ripetizioni fatte nell'ultima serie: tocca il nome dell'esercizio e compila «Ripetizioni ultima serie». È una stima, più affidabile tra 3 e 8 ripetizioni; il valore è per parte dove indicato." }));
  return card;
}

/* ---------- muscle map ---------- */
var MUS = [["petto", "Petto"], ["spalle", "Spalle"], ["dorsali", "Dorsali"], ["bicipiti", "Bicipiti"], ["tricipiti", "Tricipiti"], ["avambracci", "Avambracci"], ["addominali", "Addominali"], ["quadricipiti", "Quadricipiti"], ["femorali", "Femorali"], ["glutei", "Glutei"], ["adduttori", "Adduttori"], ["polpacci", "Polpacci"]];
var MRULES = [
  [/Calf/i, ["polpacci"]], [/Leg Curl/i, ["femorali"]], [/Stacchi Rumeni|Good Morning/i, ["femorali", "glutei"]],
  [/Leg Extension|Sissy/i, ["quadricipiti"]], [/Squat|Hack|Leg Press|Affondi/i, ["quadricipiti", "glutei"]],
  [/Abduttori/i, ["glutei"]], [/Adduttori/i, ["adduttori"]],
  [/Tricep|Push Down|Overhead Extension|French Press/i, ["tricipiti"]],
  [/Curl Polsi|Avambracci/i, ["avambracci"]], [/Hammer Curl/i, ["bicipiti", "avambracci"]], [/Curl/i, ["bicipiti"]],
  [/Shoulder Press|Alzate|Lateral Raise|Reverse Pec/i, ["spalle"]],
  [/Pec Fly|Croci|Chest Press|Incline Machine Press|Panca (Piana|Inclinata)/i, ["petto"]],
  [/Pulldown|Row|Pulley|Trazioni/i, ["dorsali"]], [/Addominali|Crunch/i, ["addominali"]]
];
function groupsOf(name) { for (var i = 0; i < MRULES.length; i++) if (MRULES[i][0].test(name)) return MRULES[i][1]; return []; }
function seriesMin(serie) { var m = /^(\d+)/.exec(serie); return m ? +m[1] : 2; }
function muscleData() {
  var done = {}, plan = {};
  MUS.forEach(function (m) { done[m[0]] = 0; plan[m[0]] = 0; });
  DAYS.forEach(function (day, di) {
    day.ex.forEach(function (_, i) {
      var e = exAt(di, i), k = keyOf(di, i), g = groupsOf(e[0]);
      if (state.skip[k]) return;
      var need = state.sn[k] || seriesMin(e[1]), dn = setsOf(k, need);
      g.forEach(function (x) { plan[x] += need; done[x] += dn; });
    });
  });
  return { done: done, plan: plan };
}
function bodySvg(tOf) {
  var NS = "http://www.w3.org/2000/svg";
  function el(tag, a) { var n = document.createElementNS(NS, tag); for (var k in a) n.setAttribute(k, a[k]); return n; }
  var svg = el("svg", { viewBox: "0 0 300 300", role: "img", "aria-label": "Mappa muscolare, fronte e retro" });
  svg.style.width = "100%"; svg.style.maxWidth = "360px"; svg.style.alignSelf = "center";
  function paint(n, g) {
    var t = g ? tOf(g) : -1;
    n.setAttribute("style", g ? (t > 0 ? "fill: var(--accent); fill-opacity: " + (0.3 + 0.7 * t) + ";" : "fill: var(--line); fill-opacity: 0.7;") : "fill: var(--line); fill-opacity: 0.4;");
    n.setAttribute("stroke", "none");
    svg.appendChild(n);
  }
  function R(g, x, y, w, hh, r) { paint(el("rect", { x: x, y: y, width: w, height: hh, rx: r }), g); }
  function E(g, cx, cy, rx, ry) { paint(el("ellipse", { cx: cx, cy: cy, rx: rx, ry: ry }), g); }
  paint(el("circle", { cx: 75, cy: 20, r: 13 }), null); paint(el("circle", { cx: 225, cy: 20, r: 13 }), null);
  E("spalle", 47, 52, 13, 10); E("spalle", 103, 52, 13, 10);
  R("petto", 52, 60, 22, 22, 8); R("petto", 76, 60, 22, 22, 8);
  R("addominali", 60, 86, 30, 46, 9);
  E("bicipiti", 36, 82, 8, 18); E("bicipiti", 114, 82, 8, 18);
  E("avambracci", 30, 122, 7, 18); E("avambracci", 120, 122, 7, 18);
  R("quadricipiti", 50, 140, 24, 64, 11); R("quadricipiti", 76, 140, 24, 64, 11);
  R("adduttori", 70, 150, 10, 42, 5);
  R("polpacci", 52, 210, 18, 58, 9); R("polpacci", 80, 210, 18, 58, 9);
  E("spalle", 197, 52, 13, 10); E("spalle", 253, 52, 13, 10);
  R("dorsali", 205, 40, 40, 22, 10); R("dorsali", 202, 64, 46, 40, 12);
  E("tricipiti", 186, 82, 8, 18); E("tricipiti", 264, 82, 8, 18);
  E("avambracci", 180, 122, 7, 18); E("avambracci", 270, 122, 7, 18);
  R("glutei", 204, 110, 42, 28, 12);
  R("femorali", 200, 142, 24, 62, 11); R("femorali", 226, 142, 24, 62, 11);
  R("polpacci", 202, 210, 20, 58, 9); R("polpacci", 228, 210, 20, 58, 9);
  [["Fronte", 75], ["Retro", 225]].forEach(function (l) {
    var t = el("text", { x: l[1], y: 292, "text-anchor": "middle", "font-size": "12", "font-weight": "700" });
    t.setAttribute("style", "fill: var(--muted); font-family: var(--body-font);"); t.textContent = l[0]; svg.appendChild(t);
  });
  return svg;
}
function muscleCard() {
  var md = muscleData(), anyDone = false, maxPlan = 1;
  MUS.forEach(function (m) { if (md.done[m[0]] > 0) anyDone = true; if (md.plan[m[0]] > maxPlan) maxPlan = md.plan[m[0]]; });
  var mode = mapMode || (anyDone ? "d" : "p");
  var card = h("div", { class: "card" });
  card.appendChild(h("div", { class: "cardlabel", text: "Mappa muscolare · serie della settimana" }));
  var seg = h("div", { class: "seg", role: "group", "aria-label": "Vista mappa" });
  [["d", "Fatte"], ["p", "Pianificate"]].forEach(function (o) {
    seg.appendChild(h("button", { class: "segb", type: "button", text: o[1], "aria-pressed": mode === o[0] ? "true" : "false", onclick: function () { mapMode = o[0]; renderStats(); } }));
  });
  card.appendChild(seg);
  function tOf(g) {
    if (mode === "p") return md.plan[g] / maxPlan;
    return md.plan[g] > 0 ? Math.min(1, md.done[g] / md.plan[g]) : (md.done[g] > 0 ? 1 : 0);
  }
  card.appendChild(bodySvg(tOf));
  MUS.forEach(function (m) {
    var g = m[0], p = md.plan[g], d = md.done[g];
    card.appendChild(h("div", { class: "mrow" },
      h("span", { class: "dn", text: m[1] }),
      mbar(mode === "p" ? Math.round(100 * p / maxPlan) : (p > 0 ? Math.min(100, Math.round(100 * d / p)) : 0), mode === "d" && p > 0 && d >= p),
      h("span", { class: "dc", text: d + "/" + p })));
  });
  card.appendChild(h("div", { class: "wmeta", text: "Colore più intenso = più serie. «Fatte» confronta le serie completate con quelle pianificate (cambiano con le serie che aggiungi o togli); «Pianificate» mostra come la scheda distribuisce il volume. Gli esercizi con più muscoli contano per ognuno (Hammer Curl: bicipiti e avambracci; Squat: quadricipiti e glutei)." }));
  return card;
}

/* ---------- editor of the plan ---------- */
function planCard() {
  var card = h("div", { class: "card" });
  card.appendChild(h("div", { class: "cardlabel", text: "Modifica la scheda" }));
  card.appendChild(h("div", { class: "wmeta", text: "Aggiungi, togli o cambia esercizi, serie, kg e note di un giorno." }));
  var grid = h("div", { class: "opts" });
  DAYS.forEach(function (day, di) {
    grid.appendChild(h("button", { class: "opt", type: "button", text: "✎ " + day.tab + " · " + day.name, onclick: function () { editing = false; current = di; location.hash = day.id; renderTabs(); openEditor(di); } }));
  });
  card.appendChild(grid);
  return card;
}
function openEditor(d) {
  var day = DAYS[d];
  draft = { name: day.name, focus: day.focus, ex: day.ex.map(function (e) {
    var k = day.id + "-" + e[0];
    return { orig: e[0], name: e[0], serie: e[1], kg: String(Object.prototype.hasOwnProperty.call(state.loads, k) ? state.loads[k] : e[2]), tag: e[3] || "", note: e[4] || "" };
  }) };
  editing = true; renderDay(); window.scrollTo(0, 0);
}
function field(label, input) { return h("label", { class: "edf" }, h("span", { class: "edl", text: label }), input); }
function renderEditor() {
  var d = current, day = DAYS[d], view = document.getElementById("view");
  view.textContent = "";
  view.appendChild(h("div", { class: "dayhead" }, h("h2", { text: "Modifica · Giorno " + (d + 1) }), h("div", { class: "focus", text: "Cambia quello che vuoi, poi tocca «Salva modifiche»." })));
  var msg = h("div", { class: "wmeta", id: "edmsg" });
  var nameIn = h("input", { class: "edi", type: "text", "aria-label": "Nome del giorno" }); nameIn.value = draft.name;
  nameIn.addEventListener("input", function () { draft.name = nameIn.value; });
  var focIn = h("input", { class: "edi", type: "text", "aria-label": "Focus del giorno" }); focIn.value = draft.focus;
  focIn.addEventListener("input", function () { draft.focus = focIn.value; });
  view.appendChild(h("div", { class: "card" }, field("Nome del giorno", nameIn), field("Focus muscolare", focIn)));
  draft.ex.forEach(function (x, idx) {
    var n = h("input", { class: "edi", type: "text", autocomplete: "off" }); n.value = x.name; n.addEventListener("input", function () { x.name = n.value; });
    var se = h("input", { class: "edi", type: "text", placeholder: "2×6-8", autocomplete: "off" }); se.value = x.serie; se.addEventListener("input", function () { x.serie = se.value; });
    var kg = h("input", { class: "edi", type: "text", inputmode: "decimal", placeholder: "kg", autocomplete: "off" }); kg.value = x.kg; kg.addEventListener("input", function () { x.kg = kg.value; });
    var tg = h("input", { class: "edi", type: "text", placeholder: "es. per parte", autocomplete: "off" }); tg.value = x.tag; tg.addEventListener("input", function () { x.tag = tg.value; });
    var nt = h("textarea", { class: "edi", rows: "2" }); nt.value = x.note; nt.addEventListener("input", function () { x.note = nt.value; });
    var armed = false, tm = null;
    var del = h("button", { class: "mvb", type: "button", text: "Elimina" });
    del.addEventListener("click", function () {
      if (!armed) { armed = true; del.textContent = "Tocca di nuovo"; tm = setTimeout(function () { armed = false; del.textContent = "Elimina"; }, 3000); return; }
      clearTimeout(tm); draft.ex.splice(idx, 1); renderEditor();
    });
    var up = h("button", { class: "mvb", type: "button", text: "↑", onclick: function () { if (idx > 0) { var t = draft.ex[idx]; draft.ex[idx] = draft.ex[idx - 1]; draft.ex[idx - 1] = t; renderEditor(); } } });
    var dn = h("button", { class: "mvb", type: "button", text: "↓", onclick: function () { if (idx < draft.ex.length - 1) { var t = draft.ex[idx]; draft.ex[idx] = draft.ex[idx + 1]; draft.ex[idx + 1] = t; renderEditor(); } } });
    if (idx === 0) up.disabled = true; if (idx === draft.ex.length - 1) dn.disabled = true;
    view.appendChild(h("div", { class: "card" },
      h("div", { class: "cardlabel", text: "Esercizio " + (idx + 1) }),
      field("Nome", n),
      h("div", { class: "edrow" }, field("Serie", se), field("Kg", kg)),
      field("Etichetta (opzionale)", tg), field("Nota tecnica", nt),
      h("div", { class: "mv" }, up, dn, del)));
  });
  view.appendChild(h("button", { class: "aibtn alt", type: "button", text: "+ Aggiungi esercizio", onclick: function () { draft.ex.push({ orig: null, name: "", serie: "2×6-8", kg: "", tag: "", note: "" }); renderEditor(); window.scrollTo(0, document.body.scrollHeight); } }));
  view.appendChild(msg);
  view.appendChild(h("button", { class: "aibtn mt", type: "button", text: "Salva modifiche", onclick: saveEditor }));
  view.appendChild(h("button", { class: "reset", type: "button", text: "Annulla", onclick: function () { editing = false; renderDay(); window.scrollTo(0, 0); } }));
  var rArmed = false, rT = null;
  var rb = h("button", { class: "reset", type: "button", text: "Ripristina la scheda originale di questo giorno" });
  rb.addEventListener("click", function () {
    if (!rArmed) { rArmed = true; rb.classList.add("armed"); rb.textContent = "Tocca di nuovo per confermare"; rT = setTimeout(function () { rArmed = false; rb.classList.remove("armed"); rb.textContent = "Ripristina la scheda originale di questo giorno"; }, 3500); return; }
    clearTimeout(rT); delete state.plan[day.id]; delete state.order[day.id]; applyPlan(); persist(); editing = false; renderTabs(); renderDay(); window.scrollTo(0, 0);
  });
  view.appendChild(rb);
}
function saveEditor() {
  var d = current, day = DAYS[d], msg = document.getElementById("edmsg"), seen = {}, out = [];
  function bad(t) { msg.textContent = t; msg.style.color = "var(--warn-ink)"; msg.style.fontWeight = "700"; }
  if (!draft.ex.length) { bad("Serve almeno un esercizio."); return; }
  for (var i = 0; i < draft.ex.length; i++) {
    var x = draft.ex[i], nm = x.name.trim();
    if (!nm) { bad("L'esercizio " + (i + 1) + " non ha un nome."); return; }
    if (seen[nm]) { bad("«" + nm + "» compare due volte in questo giorno."); return; }
    seen[nm] = 1;
  }
  var id = day.id, mig = ["loads", "done", "sets", "skip", "sn", "rest", "reps"];
  draft.ex.forEach(function (x) {
    var nm = x.name.trim(), serie = (x.serie.trim() || "2×6-8").replace(/x/gi, "×"), kg = x.kg.trim();
    if (x.orig && x.orig !== nm) {
      mig.forEach(function (p) { var a = id + "-" + x.orig, b = id + "-" + nm; if (state[p][a] !== undefined && state[p][b] === undefined) { state[p][b] = state[p][a]; delete state[p][a]; } });
      if (state.sub[id + "-" + x.orig] !== undefined && state.sub[id + "-" + nm] === undefined) { state.sub[id + "-" + nm] = state.sub[id + "-" + x.orig]; delete state.sub[id + "-" + x.orig]; }
    }
    if (kg !== "") state.loads[id + "-" + nm] = kg; else delete state.loads[id + "-" + nm];
    out.push([nm, serie, kg, x.tag.trim(), x.note.trim()]);
  });
  state.plan[id] = { name: draft.name.trim() || day.name, focus: draft.focus.trim(), ex: out };
  delete state.order[id];
  applyPlan(); persist(); editing = false; renderTabs(); renderDay(); window.scrollTo(0, 0);
}

/* exercise order for today, variant rotation, summary image */
function ordOf(d) {
  var n = DAYS[d].ex.length, o = state.order[DAYS[d].id], seen = {}, ok = Array.isArray(o) && o.length === n, i;
  if (ok) o.forEach(function (x) { if (x >= 0 && x < n && !seen[x]) seen[x] = 1; else ok = false; });
  if (!ok) { o = []; for (i = 0; i < n; i++) o.push(i); }
  return o;
}
function moveEx(d, i, dir) {
  var id = DAYS[d].id, o = ordOf(d).slice(), p = o.indexOf(i);
  if (dir === 0) { o.splice(p, 1); o.push(i); }
  else {
    var q = p + dir;
    if (q < 0 || q >= o.length) return;
    var t = o[p]; o[p] = o[q]; o[q] = t;
  }
  var ident = o.every(function (v, x) { return v === x; });
  if (ident) delete state.order[id]; else state.order[id] = o;
  persist(); renderDay();
}
function rotationFor(d, i) {
  var hs = state.hist, k = keyOf(d, i), cur = num(loadOf(d, i));
  if (cur === null || hs.length < 4) return null;
  var last = hs.slice(-4);
  for (var j = 0; j < last.length; j++) {
    if (!last[j].dn || !last[j].dn[k] || num(last[j].loads[k]) !== cur) return null;
  }
  var base = DAYS[d].ex[i][0], used = {}, now = exAt(d, i)[0];
  DAYS[d].ex.forEach(function (_x, x) { used[exAt(d, x)[0]] = 1; });
  var cands = [base].concat(ALTS[base] || []).filter(function (n) { return n !== now && (n === base || !used[n]); });
  if (!cands.length) return null;
  return { name: cands[hs.length % cands.length], base: base };
}
function summaryData() {
  var w = weekNow();
  if (w.done > 0) return { src: { done: w.done, total: w.total, days: w.days, tm: w.tm, rate: state.rate }, label: "Questa settimana" };
  if (state.hist.length) { var r = state.hist[state.hist.length - 1]; return { src: r, label: "Settimana del " + dayLabel(r.wk) }; }
  return null;
}
function rr(x, a, b, w, hh, r) {
  x.beginPath(); x.moveTo(a + r, b);
  x.arcTo(a + w, b, a + w, b + hh, r); x.arcTo(a + w, b + hh, a, b + hh, r);
  x.arcTo(a, b + hh, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath();
}
function drawCard(sd) {
  var s = sd.src, p = pct(s.done, s.total), ses = sessionsOf(s), now = new Date();
  var ad = avgOf(Object.keys(s.tm || {}).map(function (k) { return s.tm[k]; })), rv = avgOf(rateVals(s.rate));
  var ym = now.getFullYear() + "-" + p2(now.getMonth() + 1), mn = 0, mf = 0;
  Object.keys(state.cal).forEach(function (k) { if (k.slice(0, 7) === ym) { mn++; if (state.cal[k].d === state.cal[k].n) mf++; } });
  var recs = records().slice(0, 3), sk = streak();
  var W = 1080, H = 1350, cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  var x = cv.getContext("2d");
  var HF = '"Space Grotesk", system-ui, sans-serif', BF = '"Inter", system-ui, sans-serif';
  var BG = "#0E1320", PANEL = "#172033", INK = "#EAF0FB", MUTED = "#96A2BA", ACC = "#86A0FF", GRN = "#86E8AB", TRACK = "#2A3550";
  function t(txt, px, py, size, color, weight, font, align) {
    x.font = (weight || 600) + " " + size + "px " + (font || BF); x.fillStyle = color; x.textAlign = align || "left"; x.textBaseline = "alphabetic";
    x.fillText(txt, px, py);
  }
  function fit(txt, size, weight, maxW) {
    x.font = weight + " " + size + "px " + BF;
    var out = txt;
    while (x.measureText(out).width > maxW && out.length > 4) out = out.slice(0, -2);
    return out === txt ? txt : out.trim() + "…";
  }
  x.fillStyle = BG; x.fillRect(0, 0, W, H);
  t(pname().toUpperCase(), 60, 120, 34, ACC, 700, HF);
  t("Scheda Torso / Limbs", 60, 195, 64, INK, 700, HF);
  t(sd.label, 60, 250, 34, MUTED, 500);
  var cx = 540, cy = 540, R = 185;
  x.lineWidth = 34; x.lineCap = "round";
  x.strokeStyle = TRACK; x.beginPath(); x.arc(cx, cy, R, 0, Math.PI * 2); x.stroke();
  if (p > 0) { x.strokeStyle = GRN; x.beginPath(); x.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * p / 100); x.stroke(); }
  t(p + "%", cx, cy + 36, p >= 100 ? 96 : 130, INK, 700, HF, "center");
  t(s.done + " / " + s.total + " esercizi", cx, cy + 105, 34, MUTED, 500, BF, "center");
  var stats = [
    ["Sessioni", ses[0] + "/" + ses[1]],
    ["Durata media", ad !== null ? minTxt(Math.round(ad)) : "–"],
    ["Voto medio", rv !== null ? fmt(Math.round(rv * 10) / 10) + " / 5" : "–"]
  ];
  stats.forEach(function (it, n) {
    var bx = 60 + n * 330;
    x.fillStyle = PANEL; rr(x, bx, 800, 300, 150, 22); x.fill();
    t(it[0], bx + 150, 850, 26, MUTED, 600, BF, "center");
    t(it[1], bx + 150, 920, it[1].length > 7 ? 40 : 54, INK, 700, HF, "center");
  });
  t(sk > 0 ? sk + (sk === 1 ? " settimana" : " settimane") + " di fila con almeno 4 sessioni" : "Serie in costruzione", 60, 1030, 32, sk > 0 ? INK : MUTED, 600, BF);
  t("RECORD PERSONALI", 60, 1100, 26, MUTED, 700, BF);
  if (!recs.length) t("Nessun record ancora", 60, 1155, 34, MUTED, 500, BF);
  recs.forEach(function (r, n) {
    var y = 1155 + n * 52;
    t(fit(keyLabel(r.k), 34, 500, 600), 60, y, 34, INK, 500, BF);
    t(fmt(r.first) + " → " + fmt(r.max) + " kg", 1020, y, 34, GRN, 700, BF, "right");
  });
  t(cap(MONTHS[now.getMonth()]) + " " + now.getFullYear() + " · " + mn + (mn === 1 ? " allenamento" : " allenamenti") + " (" + mf + (mf === 1 ? " completo)" : " completi)"), 60, 1310, 28, MUTED, 500, BF);
  return cv;
}
function shareCard() {
  var card = h("div", { class: "card" });
  var info = h("div", { class: "wmeta", text: "Una card con i numeri della settimana, da salvare e condividere." });
  var holder = h("div");
  var btn = h("button", { class: "aibtn", text: "Crea immagine riepilogo" });
  btn.addEventListener("click", function () {
    var sd = summaryData();
    if (!sd) { info.textContent = "Segna prima qualche esercizio: serve almeno una settimana con dei dati."; return; }
    btn.disabled = true;
    var fonts = document.fonts ? ['700 64px "Space Grotesk"', '500 34px "Inter"', '600 34px "Inter"', '700 34px "Inter"'].map(function (f) { return document.fonts.load(f); }) : [];
    Promise.all(fonts).catch(function () {}).then(function () {
      var cv = drawCard(sd);
      holder.textContent = "";
      var img = h("img", { class: "shareimg", alt: "Riepilogo della settimana" });
      img.src = cv.toDataURL("image/png");
      holder.appendChild(img);
      info.textContent = "Tieni premuto sull'immagine per salvarla" + (dlFn ? ", oppure usa «Salva immagine»." : ".");
      if (dlFn) {
        var sv = h("button", { class: "aibtn alt mt", text: "Salva immagine" });
        sv.addEventListener("click", function () {
          cv.toBlob(function (blob) {
            if (!blob) return;
            dlFn.save({ filename: "riepilogo-settimana.png", data: blob })
              .then(function () { sv.textContent = "Salvata ✓"; })
              .catch(function (e) { sv.textContent = e && e.code === "declined" ? "Salvataggio annullato" : "Qui non riesco a salvare: tieni premuto sull'immagine"; });
          }, "image/png");
        });
        holder.appendChild(sv);
      }
    }).then(function () { btn.disabled = false; });
  });
  card.appendChild(h("div", { class: "cardlabel", text: "Immagine riepilogo" }));
  card.appendChild(info);
  card.appendChild(holder);
  card.appendChild(btn);
  return card;
}

/* weekly comment written by Claude (only where the viewer can ask Claude) */
var sampleFn = null, dlFn = null;
function aiPrompt(w) {
  var days = DAYS.map(function (d) {
    var s = w.days[d.id];
    return d.tab + " " + d.name + ": " + s.d + "/" + s.n + " esercizi" + (w.tm[d.id] ? ", " + w.tm[d.id] + " min" : "") + (state.rate[d.id] ? ", voto " + state.rate[d.id] + "/5" : "");
  });
  var prev = state.hist.slice(-4).map(function (r) {
    var x = sessionsOf(r);
    return "settimana del " + dayLabel(r.wk) + ": " + r.done + "/" + r.total + " esercizi, " + x[0] + "/" + x[1] + " sessioni complete" + voteTxt(r.rate).replace(" · ", ", ") + durTxt(r.tm).replace(" · ", ", ");
  });
  var last = state.hist.length ? state.hist[state.hist.length - 1] : null;
  var ch = last ? changes(last, { loads: w.loads }).map(function (c) { return keyLabel(c.k) + " " + fmt(c.from) + " -> " + fmt(c.to) + " kg"; }) : [];
  var rec = records().slice(0, 5).map(function (r) { return keyLabel(r.k) + " " + fmt(r.first) + " -> " + fmt(r.max) + " kg"; });
  return [
    "Sei un coach che commenta la settimana di allenamento di " + pname() + " (dagli del tu), che segue una scheda Torso/Limbs su 5 giorni (priorità dichiarata: avambracci).",
    "Scrivi in italiano, 4-6 frasi brevi, tono diretto e concreto. Dì cosa è andato bene, cosa migliorare e una cosa concreta da fare la prossima settimana.",
    "Usa solo i dati qui sotto: se un dato manca, non inventarlo e non nominarlo. Niente consigli medici, niente titoli, grassetto, elenchi o emoji.",
    "",
    "QUESTA SETTIMANA (finora): " + w.done + "/" + w.total + " esercizi",
    days.join("\n"),
    "",
    "SETTIMANE PRECEDENTI SALVATE:",
    prev.length ? prev.join("\n") : "nessuna",
    "",
    "CARICHI CAMBIATI RISPETTO ALL'ULTIMA SETTIMANA SALVATA: " + (ch.length ? ch.join("; ") : "nessuno"),
    "RECORD PERSONALI: " + (rec.length ? rec.join("; ") : "nessuno ancora"),
    "SETTIMANE CONSECUTIVE CON ALMENO 4 SESSIONI COMPLETE: " + streak()
  ].join("\n");
}
function aiCard() {
  var card = h("div", { class: "card" });
  var out = h("div", { class: "aiout", text: "Un commento breve su com'è andata la settimana, scritto da Claude in base ai tuoi dati." });
  var btn = h("button", { class: "aibtn", text: "Chiedi a Claude" });
  btn.addEventListener("click", function () {
    var w = weekNow();
    if (!w.done && !state.hist.length) { out.textContent = "Segna prima qualche esercizio: mi servono dei dati per commentare."; return; }
    btn.disabled = true; out.textContent = "Sto leggendo la tua settimana…";
    sampleFn(aiPrompt(w), { cache: false, onText: function (t) { out.textContent = t.text; } })
      .then(function (r) { out.textContent = r.text; })
      .catch(function (e) {
        var c = e && e.code;
        if (c === "not_granted") { out.textContent = "Non hai dato il permesso: il commento non è disponibile."; }
        else if (c === "rate_limited") { out.textContent = "Troppe richieste: riprova tra un minuto."; }
        else { out.textContent = (e && e.text) ? e.text : "Non sono riuscito a scrivere il commento. Riprova più tardi."; }
      })
      .then(function () { btn.disabled = false; });
  });
  card.appendChild(h("div", { class: "cardlabel", text: "Commento di Claude" }));
  card.appendChild(out);
  card.appendChild(btn);
  return card;
}

/* workout duration, calendar, streak */
function minTxt(m) { return m >= 60 ? Math.floor(m / 60) + " h " + p2(m % 60) + " min" : m + " min"; }
function durTxt(tm) {
  var v = Object.keys(tm || {}).map(function (k) { return tm[k]; }), a = avgOf(v);
  return a === null ? "" : " · " + minTxt(Math.round(a)) + " medi";
}
function durMany(recs) {
  var v = [];
  recs.forEach(function (r) { Object.keys(r.tm || {}).forEach(function (k) { v.push(r.tm[k]); }); });
  var a = avgOf(v);
  return a === null ? "" : " · " + minTxt(Math.round(a)) + " medi";
}
function doneCount(d) { var n = 0; DAYS[d].ex.forEach(function (_, i) { if (state.done[keyOf(d, i)]) n++; }); return n; }
function trackDay(d, on) {
  var day = DAYS[d], c = doneCount(d), tm = state.time[day.id] || (state.time[day.id] = {}), iso = isoOf(new Date());
  if (on) { if (!tm.s) tm.s = Date.now(); if (c === day.ex.length) tm.e = Date.now(); }
  else { delete tm.e; if (c === 0) delete state.time[day.id]; }
  if (c > 0) state.cal[iso] = { id: day.id, d: c, n: day.ex.length, s: tm.s || (state.cal[iso] && state.cal[iso].s) || Date.now() };
  else if (state.cal[iso] && state.cal[iso].id === day.id) delete state.cal[iso];
}
function updateDur() {
  var el = document.getElementById("durtxt");
  if (!el || current === STATS || current === OTHER) return;
  var tm = state.time[DAYS[current].id], t = "";
  if (tm && tm.s) {
    if (tm.e) t = "Durata allenamento: " + minTxt(Math.max(1, Math.round((tm.e - tm.s) / 60000)));
    else if (Date.now() - tm.s < 3 * 3600000) t = "In corso da " + minTxt(Math.max(0, Math.round((Date.now() - tm.s) / 60000)));
  }
  el.textContent = t;
}
function streak() {
  var hs = state.hist, n = 0;
  for (var i = hs.length - 1; i >= 0; i--) {
    if (sessionsOf(hs[i])[0] < 4) break;
    if (i < hs.length - 1 && Math.round((new Date(hs[i + 1].wk) - new Date(hs[i].wk)) / 86400000) !== 7) break;
    n++;
  }
  return n;
}
var calY = null, calM = null;
function calendarCard() {
  var now = new Date();
  if (calY === null) { calY = now.getFullYear(); calM = now.getMonth(); }
  var card = h("div", { class: "card" });
  card.appendChild(h("div", { class: "calhead" },
    h("button", { class: "calnav", text: "‹", "aria-label": "Mese precedente", onclick: function () { calM--; if (calM < 0) { calM = 11; calY--; } renderStats(); } }),
    h("b", { text: cap(MONTHS[calM]) + " " + calY }),
    h("button", { class: "calnav", text: "›", "aria-label": "Mese successivo", onclick: function () { calM++; if (calM > 11) { calM = 0; calY++; } renderStats(); } })));
  var grid = h("div", { class: "cal" });
  ["L", "M", "M", "G", "V", "S", "D"].forEach(function (x) { grid.appendChild(h("span", { class: "cw", text: x })); });
  var first = (new Date(calY, calM, 1).getDay() + 6) % 7, dim = new Date(calY, calM + 1, 0).getDate(), tdy = isoOf(now), n = 0, full = 0;
  for (var i = 0; i < first; i++) grid.appendChild(h("span"));
  for (var dd = 1; dd <= dim; dd++) {
    var iso = calY + "-" + p2(calM + 1) + "-" + p2(dd), c = state.cal[iso], cls = "cd";
    if (c) { n++; if (c.d === c.n) { cls += " full"; full++; } else cls += " part"; }
    if (iso === tdy) cls += " today";
    grid.appendChild(h("span", { class: cls, text: String(dd) }));
  }
  card.appendChild(grid);
  card.appendChild(h("div", { class: "wmeta", text: n + (n === 1 ? " allenamento" : " allenamenti") + " nel mese · " + full + (full === 1 ? " completo" : " completi") + " · verde = completo, blu = parziale" }));
  var sk = streak();
  if (sk > 0) card.appendChild(h("div", { class: "wmeta", text: "Serie in corso: " + sk + (sk === 1 ? " settimana" : " settimane") + " con almeno 4 sessioni complete" }));
  return card;
}

function renderStats() {
  var view = document.getElementById("view");
  view.textContent = "";
  view.setAttribute("role", "tabpanel");
  view.setAttribute("aria-labelledby", "tab-storico");
  var hist = state.hist, w = weekNow();

  view.appendChild(h("div", { class: "dayhead" },
    h("h2", { text: "Statistiche" }),
    h("div", { class: "focus", text: "Come sta andando la scheda" })));

  var nav = h("div", { class: "seg4", role: "group", "aria-label": "Sezioni statistiche" });
  [["w", "Settimana"], ["f", "Forza"], ["s", "Scheda"], ["h", "Storico"]].forEach(function (o) {
    nav.appendChild(h("button", { class: "segb", type: "button", text: o[1], "aria-pressed": statSec === o[0] ? "true" : "false",
      onclick: function () { statSec = o[0]; renderStats(); window.scrollTo(0, 0); } }));
  });
  view.appendChild(nav);
  if (statSec === "w") weekSection(view, w);
  else if (statSec === "f") forceSection(view);
  else if (statSec === "s") planSection(view);
  else histSection(view, hist);
}

function weekSection(view, w) {
  var card = h("div", { class: "card" });
  card.appendChild(h("div", { class: "cardlabel", text: "Questa settimana" }));
  card.appendChild(h("div", { class: "big" }, h("b", { text: w.done + " / " + w.total }), h("span", { text: " esercizi · " + pct(w.done, w.total) + "%" })));
  card.appendChild(mbar(pct(w.done, w.total)));
  DAYS.forEach(function (day) {
    var s = w.days[day.id];
    card.appendChild(h("div", { class: "drow" },
      h("span", { class: "dn", text: day.tab + " · " + day.name }),
      mbar(pct(s.d, s.n), s.n > 0 && s.d === s.n),
      h("span", { class: "dc", text: s.d + "/" + s.n })));
  });
  card.appendChild(goalRow());
  var ar = avgOf(rateVals(state.rate));
  if (ar !== null) card.appendChild(h("div", { class: "wmeta", text: "Voto medio degli allenamenti: " + fmt(Math.round(ar * 10) / 10) + " / 5" }));
  var tv = Object.keys(w.tm).map(function (x) { return w.tm[x]; }), ad = avgOf(tv);
  if (ad !== null) card.appendChild(h("div", { class: "wmeta", text: "Durata media allenamenti: " + minTxt(Math.round(ad)) }));
  view.appendChild(card);
  view.appendChild(weekResetButton());
  view.appendChild(h("button", { class: "reset", type: "button", text: "Riepilogo della settimana", onclick: openRecap }));
  view.appendChild(calendarCard());
  view.appendChild(habitsCard());
}

function forceSection(view) {
  var sc = strengthCard(); if (sc) view.appendChild(sc);
  view.appendChild(rmCard());
  var recs = records();
  if (recs.length) {
    var rc = h("div", { class: "card" });
    rc.appendChild(h("div", { class: "cardlabel", text: "Record personali" }));
    recs.slice(0, 10).forEach(function (r) {
      rc.appendChild(h("div", { class: "chg" }, h("span", { text: keyLabel(r.k) }), h("b", { text: fmt(r.first) + " → " + fmt(r.max) + " kg · " + dayLabel(r.wk) })));
    });
    view.appendChild(rc);
  }
  view.appendChild(muscleCard());
}

function planSection(view) {
  view.appendChild(planCard());
  view.appendChild(archiveCard());
  var fc = favCard(); if (fc) view.appendChild(fc);
  view.appendChild(shareCardPlan());
  view.appendChild(importTextCard());
  view.appendChild(copyButton("Copia tutta la scheda per le Note", allText));
}

function histSection(view, hist) {
  if (sampleFn) view.appendChild(aiCard());
  view.appendChild(shareCard());
  var seg = h("div", { class: "seg", role: "group", "aria-label": "Vista storico" });
  [["w", "Settimane"], ["m", "Mesi"]].forEach(function (o) {
    seg.appendChild(h("button", { class: "segb", text: o[1], "aria-pressed": statMode === o[0] ? "true" : "false",
      onclick: function () { statMode = o[0]; renderStats(); } }));
  });
  view.appendChild(seg);

  if (!hist.length) {
    view.appendChild(h("div", { class: "card" },
      h("div", { class: "empty", text: "Qui compare lo storico. A fine settimana tocca «Azzera settimana»: salvo quanti esercizi hai fatto, i carichi di quel momento, e da lì in poi vedi settimane, mesi e come salgono i pesi." })));
    return;
  }

  if (statMode === "w") {
    var recent = hist.slice(-4), rd = 0, rt = 0;
    recent.forEach(function (r) { rd += r.done; rt += r.total; });
    var list = h("div", { class: "card" });
    list.appendChild(h("div", { class: "cardlabel", text: "Settimane archiviate · media ultime " + recent.length + ": " + pct(rd, rt) + "%" }));
    for (var i = hist.length - 1; i >= Math.max(0, hist.length - 12); i--) {
      var r = hist[i], prev = hist[i - 1], x = sessionsOf(r), up = prev ? changes(prev, r).filter(function (c) { return c.to > c.from; }).length : 0;
      list.appendChild(h("div", { class: "wrow" },
        h("div", { class: "whead" }, h("span", { text: "Settimana del " + dayLabel(r.wk) }), h("span", { text: pct(r.done, r.total) + "%" })),
        mbar(pct(r.done, r.total), r.total > 0 && r.done === r.total),
        h("div", { class: "wmeta", text: r.done + "/" + r.total + " esercizi · " + x[0] + "/" + x[1] + " sessioni complete" + (up ? " · ↑ " + up + (up === 1 ? " carico" : " carichi") : "") + voteTxt(r.rate) + durTxt(r.tm) })));
    }
    view.appendChild(list);
    return;
  }

  var months = {}, order = [];
  hist.forEach(function (rec, idx) {
    var m = rec.wk.slice(0, 7);
    if (!months[m]) { months[m] = { recs: [], first: idx }; order.push(m); }
    months[m].recs.push(rec); months[m].last = idx;
  });
  order.reverse().forEach(function (m) {
    var g = months[m], done = 0, total = 0, s = 0, st = 0, parts = m.split("-");
    g.recs.forEach(function (r) { done += r.done; total += r.total; var x = sessionsOf(r); s += x[0]; st += x[1]; });
    var mc = h("div", { class: "card" });
    mc.appendChild(h("div", { class: "whead" }, h("span", { text: cap(MONTHS[+parts[1] - 1]) + " " + parts[0] }), h("span", { text: pct(done, total) + "%" })));
    mc.appendChild(mbar(pct(done, total)));
    mc.appendChild(h("div", { class: "wmeta", text: g.recs.length + (g.recs.length === 1 ? " settimana" : " settimane") + " · " + done + "/" + total + " esercizi · " + s + "/" + st + " sessioni complete" + voteMany(g.recs) + durMany(g.recs) }));
    var base = g.first > 0 ? hist[g.first - 1] : hist[g.first], end = hist[g.last];
    if (base === end) {
      mc.appendChild(h("div", { class: "wmeta", text: "Serve un'altra settimana archiviata per confrontare i carichi." }));
    } else {
      var ch = changes(base, end);
      if (!ch.length) mc.appendChild(h("div", { class: "wmeta", text: "Nessun carico cambiato nel mese." }));
      else {
        mc.appendChild(h("div", { class: "cardlabel", text: "Carichi cambiati" }));
        ch.slice(0, 10).forEach(function (c) {
          mc.appendChild(h("div", { class: "chg" }, h("span", { text: keyLabel(c.k) }), h("b", { text: fmt(c.from) + " → " + fmt(c.to) + " kg" })));
        });
      }
    }
    view.appendChild(mc);
  });
}


/* start */
(function () {
  var hash = (location.hash || "").replace("#", "");
  for (var i = 0; i < DAYS.length; i++) if (DAYS[i].id === hash) current = i;
  if (hash === "storico") current = STATS;
  else if (hash === "altro") current = OTHER;
  else if (!hash) { var wd = new Date().getDay(); current = (wd >= 1 && wd <= 5) ? wd - 1 : STATS; }
  renderTabs(); renderDay();
  applyPrefs(); refreshWho(); renderExpiry();
  setTimeout(checkAch, 800);
  setTimeout(maybeGuide, 2600);
  setTimeout(maybeRecap, 1600);
  document.getElementById("who").addEventListener("click", openProfile);
  installHint();
  if (IS_PWA) { try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e5) {} keepAwake(); document.addEventListener("visibilitychange", keepAwake); document.addEventListener("click", keepAwake, true); }
  if (!raw) idbRestore();
  setInterval(updateDur, 30000);
  document.getElementById("rest").addEventListener("click", function () { clearInterval(restT); this.hidden = true; });
  window.addEventListener("hashchange", function () {
    var hh = (location.hash || "").replace("#", "");
    if (hh === "storico" && current !== STATS) { current = STATS; renderTabs(); renderDay(); }
    if (hh === "altro" && current !== OTHER) { current = OTHER; renderTabs(); renderDay(); }
    for (var j = 0; j < DAYS.length; j++) if (DAYS[j].id === hh && j !== current) { current = j; renderTabs(); renderDay(); }
  });

  function canon(o) { return JSON.stringify(o, function (k, v) { if (v && typeof v === "object" && !Array.isArray(v)) { var r = {}; Object.keys(v).sort().forEach(function (x) { r[x] = v[x]; }); return r; } return v; }); }
  var lastTouch = 0;
  var touchedEver = false;
  document.addEventListener("pointerdown", function () { lastTouch = Date.now(); touchedEver = true; }, true);
  var c = window.claude;
  if (!c || !c.use) return;
  c.use("sample").then(function (s) { if (!s) return; sampleFn = s; if (current === STATS) renderStats(); }).catch(function () {});
  c.use("downloads").then(function (s) { if (s) dlFn = s; }).catch(function () {});
  c.use("db").then(function (db) {
    if (!db) return;
    docRef = db.doc("gym/state");
    var first = true;
    setTimeout(function () { remoteReady = true; }, 5000);
    docRef.onSnapshot(function (snap) {
      if (snap.metadata && (snap.metadata.hasPendingWrites || snap.metadata.fromCache)) return;
      var wasReady = remoteReady; remoteReady = true;
      if (saving || dirty || (wasReady && (saveTimer || Date.now() - lastTouch < 2500))) return;
      if (snap.exists) {
        var data = snap.data() || {};
        var ae = document.activeElement;
        if (ae && ae.tagName === "INPUT") return;
        var rts = data.ts || 0, empty = !Object.keys(state.loads).length && !Object.keys(state.done).length && !state.hist.length;
        empty = empty && !Object.keys(state.sets || {}).length && !Object.keys(state.cal || {}).length;
        if (!(first && empty) || rts <= (state.ts || 0) || touchedEver) { first = false; return; }
        var newLoads = data.loads || {}, newDone = data.done || {}, newHist = Array.isArray(data.hist) ? data.hist : [], newRate = data.rate || {}, newExtra = { sub: data.sub || {}, time: data.time || {}, cal: data.cal || {}, order: data.order || {}, rot: data.rot || {}, skip: data.skip || {} };
        if (canon(newLoads) !== canon(state.loads) || canon(newDone) !== canon(state.done) || canon(newHist) !== canon(state.hist) || canon(newRate) !== canon(state.rate) || canon(newExtra) !== canon({ sub: state.sub, time: state.time, cal: state.cal, order: state.order, rot: state.rot, skip: state.skip })) {
          state.loads = newLoads; state.done = newDone; state.hist = newHist; state.rate = newRate; state.sub = newExtra.sub; state.time = newExtra.time; state.cal = newExtra.cal; state.order = newExtra.order; state.rot = newExtra.rot; state.skip = newExtra.skip; state.rest = data.rest || {}; state.sets = data.sets || {}; state.sn = data.sn || {}; state.reps = data.reps || {}; state.plan = data.plan || {}; state.profile = data.profile || {}; state.archive = Array.isArray(data.archive) ? data.archive : []; state.feel = data.feel || {}; state.fav = data.fav || {}; state.quick = data.quick || {}; state.body = data.body || {}; applyPlan(); try { applyPrefs(); refreshWho(); renderExpiry(); } catch (e9) {} state.ts = rts; if (migrate()) persist();
          try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch (e) {}
          renderDay();
        }
      } else if (first && (Object.keys(state.loads).length || Object.keys(state.done).length)) {
        flush();
      }
      first = false;
    }, function () { docRef = null; });
  }).catch(function () {});
})();