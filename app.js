'use strict';

/* ---------------- data ---------------- */

var LETTERS = [
  { l:'أ', name:'ألف',  w:'أسد',    e:'🦁' },
  { l:'ب', name:'باء',  w:'بطة',    e:'🦆' },
  { l:'ت', name:'تاء',  w:'تفاحة',  e:'🍎' },
  { l:'ث', name:'ثاء',  w:'ثعلب',   e:'🦊' },
  { l:'ج', name:'جيم',  w:'جمل',    e:'🐪' },
  { l:'ح', name:'حاء',  w:'حصان',   e:'🐴' },
  { l:'خ', name:'خاء',  w:'خروف',   e:'🐑' },
  { l:'د', name:'دال',  w:'دب',     e:'🐻' },
  { l:'ذ', name:'ذال',  w:'ذئب',    e:'🐺' },
  { l:'ر', name:'راء',  w:'ريشة',   e:'🪶' },
  { l:'ز', name:'زاي',  w:'زرافة',  e:'🦒' },
  { l:'س', name:'سين',  w:'سمكة',   e:'🐟' },
  { l:'ش', name:'شين',  w:'شمس',    e:'☀️' },
  { l:'ص', name:'صاد',  w:'صوص',    e:'🐤' },
  { l:'ض', name:'ضاد',  w:'ضفدع',   e:'🐸' },
  { l:'ط', name:'طاء',  w:'طيارة',  e:'✈️' },
  { l:'ظ', name:'ظاء',  w:'ظرف',    e:'✉️' },
  { l:'ع', name:'عين',  w:'عنب',    e:'🍇' },
  { l:'غ', name:'غين',  w:'غزال',   e:'🦌' },
  { l:'ف', name:'فاء',  w:'فيل',    e:'🐘' },
  { l:'ق', name:'قاف',  w:'قطة',    e:'🐱' },
  { l:'ك', name:'كاف',  w:'كتاب',   e:'📖' },
  { l:'ل', name:'لام',  w:'ليمون',  e:'🍋' },
  { l:'م', name:'ميم',  w:'موزة',   e:'🍌' },
  { l:'ن', name:'نون',  w:'نحلة',   e:'🐝' },
  { l:'ه', name:'هاء',  w:'هدية',   e:'🎁' },
  { l:'و', name:'واو',  w:'وردة',   e:'🌹' },
  { l:'ي', name:'ياء',  w:'يد',     e:'✋' }
];

var NUM_EMOJI = ['⭐','🍓','🐥','🎈','🍎','🐟','🌸','🚗','🍪','🦋'];

var NUMBERS = [
  { d:'١',  n:1,  name:'واحد'   },
  { d:'٢',  n:2,  name:'اتنين'  },
  { d:'٣',  n:3,  name:'تلاتة'  },
  { d:'٤',  n:4,  name:'أربعة'  },
  { d:'٥',  n:5,  name:'خمسة'   },
  { d:'٦',  n:6,  name:'ستة'    },
  { d:'٧',  n:7,  name:'سبعة'   },
  { d:'٨',  n:8,  name:'تمانية' },
  { d:'٩',  n:9,  name:'تسعة'   },
  { d:'١٠', n:10, name:'عشرة'   }
];

var COLORS = [
  { name:'أحمر',    hex:'#e53935' },
  { name:'أزرق',    hex:'#1e88e5' },
  { name:'أصفر',    hex:'#fdd835' },
  { name:'أخضر',    hex:'#43a047' },
  { name:'برتقالي', hex:'#fb8c00' },
  { name:'بنفسجي',  hex:'#8e24aa' },
  { name:'وردي',    hex:'#ec407a' },
  { name:'بني',     hex:'#795548' },
  { name:'أبيض',    hex:'#ffffff' },
  { name:'أسود',    hex:'#111111' }
];

var SHAPES = [
  { name:'دايرة',   color:'#e53935', svg:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="currentColor"/></svg>' },
  { name:'مربع',    color:'#1e88e5', svg:'<svg viewBox="0 0 100 100"><rect x="14" y="14" width="72" height="72" rx="8" fill="currentColor"/></svg>' },
  { name:'مثلث',    color:'#43a047', svg:'<svg viewBox="0 0 100 100"><polygon points="50,8 94,88 6,88" fill="currentColor"/></svg>' },
  { name:'مستطيل',  color:'#fb8c00', svg:'<svg viewBox="0 0 100 100"><rect x="8" y="26" width="84" height="48" rx="6" fill="currentColor"/></svg>' },
  { name:'نجمة',    color:'#fdd835', svg:'<svg viewBox="0 0 100 100"><polygon points="50,6 61,38 95,38 68,58 78,92 50,72 22,92 32,58 5,38 39,38" fill="currentColor"/></svg>' },
  { name:'قلب',     color:'#ec407a', svg:'<svg viewBox="0 0 100 100"><path d="M50 88 C10 60 12 24 34 24 C44 24 50 32 50 38 C50 32 56 24 66 24 C88 24 90 60 50 88 Z" fill="currentColor"/></svg>' }
];

var SECTIONS = [
  { id:'letters', label:'الحروف العربية', emoji:'🔤', color:'#ef5350' },
  { id:'numbers', label:'الأرقام',        emoji:'🔢', color:'#42a5f5' },
  { id:'colors',  label:'الألوان',        emoji:'🎨', color:'#ffa726' },
  { id:'shapes',  label:'الأشكال',        emoji:'🔺', color:'#66bb6a' },
  { id:'game',    label:'العب معايا',     emoji:'🎮', color:'#ab47bc', wide:true }
];

/* one bundled clip per item, matching the files in audio/ */
function pad2(n) { return (n < 10 ? '0' : '') + n; }

LETTERS.forEach(function (it, i) {
  it.clip  = 'letter-' + pad2(i + 1);
  it.qclip = 'q-letter-' + pad2(i + 1);
});
NUMBERS.forEach(function (it, i) {
  it.clip  = 'number-' + pad2(i + 1);
  it.qclip = 'q-number-' + pad2(i + 1);
});
COLORS.forEach(function (it, i) { it.clip = 'color-' + pad2(i + 1); });
SHAPES.forEach(function (it, i) { it.clip = 'shape-' + pad2(i + 1); });
SECTIONS.forEach(function (s) { s.clip = 'sec-' + s.id; });

var STORE_KEY = 'atfal:lastSection';

/* ---------------- dom ---------------- */

var view    = document.getElementById('view');
var titleEl = document.getElementById('title');
var homeBtn = document.getElementById('homeBtn');
var soundBtn= document.getElementById('soundBtn');

/* ---------------- sound ---------------- */

var audioCtx = null;

function initAudio() {
  if (!audioCtx) {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (AC) { try { audioCtx = new AC(); } catch (e) { audioCtx = null; } }
  }
  if (audioCtx && audioCtx.state === 'suspended') { audioCtx.resume(); }
}

function tone(freq, delay, dur, gain, type) {
  if (!audioCtx) return;
  var o = audioCtx.createOscillator();
  var g = audioCtx.createGain();
  o.type = type || 'sine';
  o.frequency.value = freq;
  var t0 = audioCtx.currentTime + delay;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.linearRampToValueAtTime(gain, t0 + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g);
  g.connect(audioCtx.destination);
  o.start(t0);
  o.stop(t0 + dur + 0.05);
}

function happySound() {
  initAudio();
  [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) {
    tone(f, i * 0.085, 0.28, 0.13, 'triangle');
  });
}

function softWrongSound() {
  initAudio();
  tone(392.00, 0,    0.18, 0.09, 'sine');
  tone(311.13, 0.15, 0.24, 0.08, 'sine');
}

function tapSound() {
  initAudio();
  tone(880, 0, 0.07, 0.05, 'triangle');
}

/* ---------------- bundled voice clips ---------------- */

var AUDIO_BASE = 'audio/';

var clips   = {};   /* src -> HTMLAudioElement (preloaded, reused) */
var missing = {};   /* src -> true when the file could not be loaded */

var currentSection = 'home';

function clipEl(name) {
  var src = AUDIO_BASE + name + '.mp3';
  var a = clips[src];
  if (a) return a;
  a = new Audio();
  a.preload = 'auto';
  a.src = src;
  a.addEventListener('error', function () { missing[src] = true; });
  clips[src] = a;
  return a;
}

function stopClips(keep) {
  for (var src in clips) {
    if (clips[src] === keep) continue;
    try {
      if (!clips[src].paused) clips[src].pause();
      clips[src].currentTime = 0;
    } catch (e) {}
  }
}

function stopAudio() { stopClips(null); }

/* plays a clip, or a list of clips back to back, one at a time.
   Anything already playing stops first, and a missing file just stays silent. */
var playToken = 0;

function playSequence(names) {
  if (!names) return;
  if (typeof names === 'string') names = [names];
  if (!names.length) return;

  stopClips(null);
  var token = ++playToken;
  var i = 0;

  function step() {
    if (token !== playToken) return;
    while (i < names.length && missing[AUDIO_BASE + names[i] + '.mp3']) i++;
    if (i >= names.length) return;

    var a;
    try { a = clipEl(names[i++]); } catch (e) { return; }

    var onEnd = function () {
      a.removeEventListener('ended', onEnd);
      if (token === playToken) step();
    };
    a.addEventListener('ended', onEnd);

    try { a.currentTime = 0; } catch (e) {}
    var p = a.play();
    if (p && typeof p.catch === 'function') {
      p.catch(function () {
        a.removeEventListener('ended', onEnd);
        if (token === playToken) step();
      });
    }
  }

  step();
}

function playClip(name) { playSequence(name); }

function preloadClips(names) {
  if (!names) return;
  for (var i = 0; i < names.length; i++) {
    try { clipEl(names[i]); } catch (e) {}
  }
}

/* ---------------- helpers ---------------- */

function el(tag, cls, html) {
  var n = document.createElement(tag);
  if (cls) n.className = cls;
  if (html !== undefined) n.innerHTML = html;
  return n;
}

function saveLast(id) {
  try { localStorage.setItem(STORE_KEY, id); } catch (e) {}
}

function readLast() {
  try { return localStorage.getItem(STORE_KEY) || 'home'; } catch (e) { return 'home'; }
}

function setTitle(t) { titleEl.textContent = t; }

function clear() {
  view.innerHTML = '';
}

/* ---------------- views ---------------- */

function renderHome() {
  saveLast('home');
  currentSection = 'home';
  setTitle('براعم');
  preloadClips(['sec-letters', 'sec-numbers', 'sec-colors', 'sec-shapes', 'sec-game']);
  soundBtn.hidden = true;
  clear();
  var grid = el('div', 'home-grid');
  SECTIONS.forEach(function (s) {
    var b = el('button', 'tile' + (s.wide ? ' wide' : ''));
    b.style.background = s.color;
    b.setAttribute('aria-label', s.label);
    b.innerHTML = '<span class="t-emoji">' + s.emoji + '</span><span class="t-label">' + s.label + '</span>';
    b.addEventListener('click', function () {
      tapSound();
      playClip(s.clip);
      openSection(s.id);
    });
    grid.appendChild(b);
  });
  view.appendChild(grid);
}

function renderLetters() {
  saveLast('letters');
  currentSection = 'letters';
  setTitle('الحروف العربية');
  soundBtn.hidden = false;
  soundBtn.onclick = function () { playClip('sec-letters'); };
  clear();
  preloadClips(LETTERS.map(function (x) { return x.clip; }));
  var grid = el('div', 'grid');
  LETTERS.forEach(function (item) {
    var b = el('button', 'card');
    b.setAttribute('aria-label', item.l + ' ' + item.w);
    b.innerHTML = '<span class="glyph">' + item.l + '</span>' +
                  '<span class="emoji">' + item.e + '</span>' +
                  '<span class="word">' + item.w + '</span>';
    b.addEventListener('click', function () {
      tapSound();
      b.classList.remove('pop');
      void b.offsetWidth;
      b.classList.add('pop');
      playClip(item.clip);
    });
    grid.appendChild(b);
  });
  view.appendChild(grid);
}

function renderNumbers() {
  saveLast('numbers');
  currentSection = 'numbers';
  setTitle('الأرقام');
  soundBtn.hidden = false;
  soundBtn.onclick = function () { playClip('sec-numbers'); };
  clear();
  preloadClips(NUMBERS.map(function (x) { return x.clip; }));
  var grid = el('div', 'grid');
  NUMBERS.forEach(function (item) {
    var dots = '';
    for (var i = 0; i < item.n; i++) dots += '<span>' + NUM_EMOJI[item.n - 1] + '</span>';
    var b = el('button', 'card');
    b.setAttribute('aria-label', item.d + ' ' + item.name);
    b.innerHTML = '<span class="glyph">' + item.d + '</span>' +
                  '<span class="count">' + dots + '</span>' +
                  '<span class="word">' + item.name + '</span>';
    b.addEventListener('click', function () {
      tapSound();
      b.classList.remove('pop');
      void b.offsetWidth;
      b.classList.add('pop');
      playClip(item.clip);
    });
    grid.appendChild(b);
  });
  view.appendChild(grid);
}

function renderColors() {
  saveLast('colors');
  currentSection = 'colors';
  setTitle('الألوان');
  soundBtn.hidden = false;
  soundBtn.onclick = function () { playClip('sec-colors'); };
  clear();
  preloadClips(COLORS.map(function (x) { return x.clip; }));
  var grid = el('div', 'grid');
  COLORS.forEach(function (c) {
    var b = el('button', 'card');
    b.setAttribute('aria-label', c.name);
    b.innerHTML = '<span class="swatch" style="background:' + c.hex + '"></span>' +
                  '<span class="word">' + c.name + '</span>';
    b.addEventListener('click', function () {
      tapSound();
      b.classList.remove('pop');
      void b.offsetWidth;
      b.classList.add('pop');
      playClip(c.clip);
    });
    grid.appendChild(b);
  });
  view.appendChild(grid);
}

function renderShapes() {
  saveLast('shapes');
  currentSection = 'shapes';
  setTitle('الأشكال');
  soundBtn.hidden = false;
  soundBtn.onclick = function () { playClip('sec-shapes'); };
  clear();
  preloadClips(SHAPES.map(function (x) { return x.clip; }));
  var grid = el('div', 'grid');
  SHAPES.forEach(function (s) {
    var b = el('button', 'card');
    b.setAttribute('aria-label', s.name);
    b.innerHTML = '<span class="shape" style="color:' + s.color + '">' + s.svg + '</span>' +
                  '<span class="word">' + s.name + '</span>';
    b.addEventListener('click', function () {
      tapSound();
      b.classList.remove('pop');
      void b.offsetWidth;
      b.classList.add('pop');
      playClip(s.clip);
    });
    grid.appendChild(b);
  });
  view.appendChild(grid);
}

/* ---------------- game ---------------- */

var PRAISE = ['برافو! 🌟', 'شاطر! 👏', 'تمام كده! 🎉', 'حلو أوي! 💖', 'أنت بطل! 🏅'];
var PRAISE_CLIPS = ['say-bravo', 'say-shater', 'say-tamam', 'say-helw', 'say-batal'];

var game = {
  round: 0,
  stars: 0,
  target: null,
  locked: false,
  promptText: '',
  promptClip: '',
  options: []
};

function renderGame() {
  saveLast('game');
  currentSection = 'game';
  setTitle('العب معايا');
  game.stars = 0;
  clear();
  preloadClips(['say-yalla', 'say-garreb', 'say-bravo', 'say-shater', 'say-tamam', 'say-helw', 'say-batal']);

  var head = el('div', 'game-head');
  var q = el('div', 'question', 'استنى شوية…');
  q.id = 'question';
  var stars = el('div', 'stars', '⭐ ٠');
  stars.id = 'stars';
  head.appendChild(q);
  head.appendChild(stars);
  view.appendChild(head);

  var grid = el('div', 'game-grid');
  grid.id = 'gameGrid';
  view.appendChild(grid);

  var praise = el('div', 'praise', '');
  praise.id = 'praise';
  view.appendChild(praise);

  soundBtn.hidden = false;
  soundBtn.onclick = function () { playClip(game.promptClip); };

  game.promptClip = 'say-yalla';
  playClip('say-yalla');
  setTimeout(nextRound, 1500);
}

function randomInt(max) { return Math.floor(Math.random() * max); }

function nextRound() {
  game.round++;
  game.locked = false;
  var praise = document.getElementById('praise');
  if (praise) praise.textContent = '';

  var useLetters = Math.random() < 0.5;
  var pool, target, choices;

  if (useLetters) {
    var idx = randomInt(LETTERS.length);
    target = LETTERS[idx];
    pool = LETTERS.filter(function (x) { return x.l !== target.l; });
    choices = shuffle(pool).slice(0, 2).map(function (x) { return { id: x.l, label: x.l }; });
    choices.push({ id: target.l, label: target.l });
    game.promptText = 'فين حرف ' + target.name + '؟';
  } else {
    var n = 1 + randomInt(10);
    target = NUMBERS[n - 1];
    pool = NUMBERS.filter(function (x) { return x.n !== target.n; });
    choices = shuffle(pool).slice(0, 2).map(function (x) { return { id: String(x.n), label: x.d }; });
    choices.push({ id: String(target.n), label: target.d });
    game.promptText = 'فين رقم ' + target.name + '؟';
  }

  game.promptClip = target.qclip;
  preloadClips([game.promptClip]);
  game.options = shuffle(choices);
  game.target = String(target.n !== undefined ? target.n : target.l);

  var grid = document.getElementById('gameGrid');
  grid.innerHTML = '';
  game.options.forEach(function (opt) {
    var b = el('button', 'game-card', opt.label);
    b.setAttribute('data-id', opt.id);
    b.addEventListener('click', function () { answer(b, opt.id); });
    grid.appendChild(b);
  });

  var q = document.getElementById('question');
  if (q) q.textContent = game.promptText;

  setTimeout(function () { playClip(game.promptClip); }, 260);
}

function shuffle(a) {
  var arr = a.slice();
  for (var i = arr.length - 1; i > 0; i--) {
    var j = randomInt(i + 1);
    var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
  }
  return arr;
}

function answer(btn, id) {
  if (game.locked) return;
  var praise = document.getElementById('praise');

  if (id === game.target) {
    game.locked = true;
    btn.classList.add('correct');
    game.stars++;
    var starEl = document.getElementById('stars');
    if (starEl) starEl.textContent = '⭐ ' + toArabicDigits(game.stars);
    var pi = randomInt(PRAISE.length);
    var msg = PRAISE[pi];
    if (praise) praise.textContent = msg;
    happySound();
    playClip(PRAISE_CLIPS[pi]);
    setTimeout(nextRound, 1600);
  } else {
    btn.classList.remove('wrong');
    void btn.offsetWidth;
    btn.classList.add('wrong');
    softWrongSound();
    if (praise) praise.textContent = 'جرّب تاني 🙂';
    playClip('say-garreb');
  }
}

function toArabicDigits(n) {
  var map = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  return String(n).split('').map(function (d) { return map[+d] || d; }).join('');
}

/* ---------------- routing ---------------- */

function openSection(id) {
  if (id !== 'home') {
    try { history.replaceState(null, '', '#' + id); } catch (e) {}
  } else {
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
  }
  if (id === 'letters') renderLetters();
  else if (id === 'numbers') renderNumbers();
  else if (id === 'colors') renderColors();
  else if (id === 'shapes') renderShapes();
  else if (id === 'game') renderGame();
  else renderHome();
}

homeBtn.addEventListener('click', function () {
  initAudio();
  tapSound();
  stopAudio();
  renderHome();
});

/* first touch unlocks audio on iOS */
document.addEventListener('touchstart', initAudio, { once: true, passive: true });
document.addEventListener('click', initAudio, { once: true });

/* boot */
(function boot() {
  var fromHash = (location.hash || '').replace('#', '');
  var valid = SECTIONS.some(function (s) { return s.id === fromHash; });
  var last = valid ? fromHash : readLast();
  if (last && last !== 'home') openSection(last);
  else renderHome();
})();

/* service worker */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('sw.js').catch(function () {});
  });
}
