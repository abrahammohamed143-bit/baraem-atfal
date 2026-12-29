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

/* محتوى الأقسام الجديدة: إيموجي كبير + الاسم، ومقطع صوتي لكل واحد */
var ANIMALS = [
  { e:'🦁', name:'أسد'    },
  { e:'🐱', name:'قطة'    },
  { e:'🐶', name:'كلب'    },
  { e:'🐮', name:'بقرة'   },
  { e:'🐴', name:'حصان'   },
  { e:'🐑', name:'خروف'   },
  { e:'🐘', name:'فيل'    },
  { e:'🐵', name:'قرد'    },
  { e:'🐓', name:'ديك'    },
  { e:'🦆', name:'بطة'    },
  { e:'🐰', name:'أرنب'   },
  { e:'🐟', name:'سمكة'   }
];

var FRUITS = [
  { e:'🍎', name:'تفاحة'  },
  { e:'🍌', name:'موزة'   },
  { e:'🍊', name:'برتقال' },
  { e:'🍇', name:'عنب'    },
  { e:'🍓', name:'فراولة' },
  { e:'🍉', name:'بطيخ'   },
  { e:'🥭', name:'مانجا'  },
  { e:'🍋', name:'ليمون'  },
  { e:'🍑', name:'خوخ'    },
  { e:'🍍', name:'أناناس' }
];

var VEGGIES = [
  { e:'🍅', name:'طماطم'   },
  { e:'🥒', name:'خيار'    },
  { e:'🥕', name:'جزر'     },
  { e:'🥔', name:'بطاطس'   },
  { e:'🧅', name:'بصل'     },
  { e:'🍆', name:'باذنجان' },
  { e:'🫑', name:'فلفل'    },
  { e:'🌽', name:'ذرة'     }
];

var TRANSPORT = [
  { e:'🚗', name:'عربية'        },
  { e:'🚌', name:'أتوبيس'       },
  { e:'✈️', name:'طيارة'        },
  { e:'🚆', name:'قطر'          },
  { e:'🚢', name:'مركب'         },
  { e:'🚲', name:'عجلة'         },
  { e:'🏍️', name:'موتوسيكل'     },
  { e:'🚒', name:'عربية مطافي'  }
];

/* مقاطع تعليمية عربية من قنوات أطفال معروفة، كل واحد متأكدين منه بـ oEmbed.
   الفيديوهات والصور المصغّرة مش بتتخزن في الكاش: محتاجة نت. */
var VIDEOS = [
  { id:'ZnnPhPAWxg4', title:'أنشودة الحروف - ألف أرنب يجري يلعب', ch:'قناة طم طم',        topic:'الحروف' },
  { id:'itFDZmIZ6pg', title:'الحروف العربية مع الحيوانات',              ch:'تعلم مع زكريا',   topic:'الحروف' },
  { id:'jZEfFe9qrxE', title:'أنشودة الأرقام والأعداد العربية',          ch:'قناة أسرتنا',     topic:'الأرقام' },
  { id:'VHaxwR0wgeg', title:'أغنية أجمل الألوان للأطفال',               ch:'قناة طم طم',      topic:'الألوان' },
  { id:'yB6-C6sHSeA', title:'أنشودة الأشكال للأطفال',                   ch:'قناة طم طم',      topic:'الأشكال' },
  { id:'VBpyWz8cMMI', title:'أنشودة الحيوانات',                         ch:'قناة أسرتنا',     topic:'الحيوانات' },
  { id:'Pf1Y0JtfMPU', title:'أنشودة الخضروات',                          ch:'قناة أسرتنا',     topic:'الخضروات' },
  { id:'YyXkAFOyatw', title:'قصة الفيل وأصدقاءه الحيوانات',             ch:'فلاش توونز',      topic:'قصة' }
];

var SECTIONS = [
  { id:'homework', label:'واجبي',         emoji:'📚', color:'#ef6c00', wide:true },
  { id:'deen',    label:'دين',            svg:'crescent', color:'#00897b', clip:'say-yalla' },
  { id:'photos',  label:'صوري',           svg:'photo', color:'#8e24aa', wide:true, clip:'say-yalla' },
  { id:'letters', label:'الحروف العربية', emoji:'🔤', color:'#ef5350' },
  { id:'numbers', label:'الأرقام',        emoji:'🔢', color:'#42a5f5' },
  { id:'colors',  label:'الألوان',        emoji:'🎨', color:'#ffa726' },
  { id:'shapes',  label:'الأشكال',        emoji:'🔺', color:'#66bb6a' },
  { id:'animals', label:'الحيوانات',      emoji:'🦁', color:'#8d6e63' },
  { id:'fruits',  label:'الفاكهة',        emoji:'🍓', color:'#ec407a' },
  { id:'veg',     label:'الخضروات',       emoji:'🥕', color:'#7cb342' },
  { id:'transport', label:'المواصلات',    emoji:'🚌', color:'#5c6bc0' },
  { id:'videos',  label:'فيديوهات',       emoji:'📺', color:'#d81b60', wide:true, clip:'sec-videos' },
  { id:'smart',   label:'ألعاب ذكاء',     emoji:'🧠', color:'#3949ab', wide:true, clip:'sec-game' },
  { id:'game',    label:'العب معايا',     emoji:'🎮', color:'#ab47bc', wide:true },
  { id:'connect', label:'توصيل',          emoji:'🧩', color:'#00897b', wide:true, clip:'say-yalla' }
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
ANIMALS.forEach(function (it, i) { it.clip = 'animal-' + pad2(i + 1); });
FRUITS.forEach(function (it, i) { it.clip = 'fruit-' + pad2(i + 1); });
VEGGIES.forEach(function (it, i) { it.clip = 'veg-' + pad2(i + 1); });
TRANSPORT.forEach(function (it, i) { it.clip = 'trans-' + pad2(i + 1); });
SECTIONS.forEach(function (s) { if (!s.clip) s.clip = 'sec-' + s.id; });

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

function stopAudio() {
  stopClips(null);
  if (typeof QURAN !== 'undefined' && QURAN && QURAN.audio) quranStop();
}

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
  closeVideo();
  view.innerHTML = '';
}

/* ---------------- views ---------------- */

function renderHome() {
  saveLast('home');
  currentSection = 'home';
  setTitle('براعم');
  preloadClips(['sec-letters', 'sec-numbers', 'sec-colors', 'sec-shapes', 'sec-game',
                'sec-animals', 'sec-fruits', 'sec-veg', 'sec-transport', 'sec-homework', 'sec-videos']);
  soundBtn.hidden = true;
  clear();
  var grid = el('div', 'home-grid');
  var hwDone = hwTodayRecord();
  SECTIONS.forEach(function (s) {
    var b = el('button', 'tile' + (s.wide ? ' wide' : '') + (s.id === 'homework' ? ' hw-tile' : ''));
    b.style.background = s.color;
    b.setAttribute('aria-label', s.label);
    var mark = (s.id === 'homework' && hwDone && hwDone.done)
      ? '<span class="t-check" aria-label="خلصت واجب النهاردة">✓</span>' : '';
    var tileIcon = s.svg
      ? '<span class="t-svg">' + (DEEN_ICONS[s.svg] || '') + '</span>'
      : '<span class="t-emoji">' + s.emoji + '</span>';
    b.innerHTML = mark + tileIcon + '<span class="t-label">' + s.label + '</span>';
    b.addEventListener('click', function () {
      tapSound();
      if (s.id === 'videos') {
        openSection(s.id);
        playClip(s.clip);
        return;
      }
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
  if (!grid) return;   /* الطفل خرج من القسم قبل ما السؤال يظهر */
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

/* ---------------- واجبي (homework) ---------------- */

var HW_KEY   = 'atfal:hw';     /* { 'YYYY-MM-DD': { done, answered, stars } } */
var HW_COUNT = 5;
var HW_KINDS = ['letter', 'number', 'color', 'shape', 'item'];

var AR_MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];

function hwDateKey(d) {
  return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
}

function hwArabicDate(d) {
  return toArabicDigits(d.getDate()) + ' ' + AR_MONTHS[d.getMonth()] + ' ' + toArabicDigits(d.getFullYear());
}

function hwHash(s) {
  var h = 2166136261;
  for (var i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/* عشوائية ثابتة: نفس البذرة = نفس المجموعة */
function hwRng(seed) {
  var s = seed >>> 0;
  return function () {
    s = (s + 0x6D2B79F5) >>> 0;
    var t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hwPick(rnd, arr) { return arr[Math.floor(rnd() * arr.length)]; }

function hwPickMany(rnd, arr, n) {
  var a = arr.slice(), out = [];
  while (out.length < n && a.length) out.push(a.splice(Math.floor(rnd() * a.length), 1)[0]);
  return out;
}

function hwShuffle(rnd, arr) {
  var a = arr.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(rnd() * (i + 1));
    var t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

function hwChoices(rnd, right, others) {
  var list = [right].concat(others);
  return hwShuffle(rnd, list);
}

/* مجموعة اليوم: حرف + رقم + لون + شكل + حيوان/فاكهة/خضار/مواصلات،
   بنفس الترتيب والنفس الأسئلة طول اليوم، وبتتغير أول ما اليوم يتغير */
function hwSetFor(key) {
  var rnd = hwRng(hwHash('baraem-hw|' + key));
  var kinds = hwShuffle(rnd, HW_KINDS);
  var out = [];

  kinds.forEach(function (kind) {
    if (kind === 'letter') {
      var t = hwPick(rnd, LETTERS);
      var others = hwPickMany(rnd, LETTERS.filter(function (x) { return x.l !== t.l; }), 2);
      out.push({
        kind: 'letter',
        prompt: 'فين حرف ' + t.name + '؟',
        clips: [t.qclip],
        targetKey: t.l,
        choices: hwChoices(rnd,
          { key: t.l, html: t.l, label: 'حرف ' + t.name },
          others.map(function (x) { return { key: x.l, html: x.l, label: 'حرف ' + x.name }; }))
      });
    } else if (kind === 'number') {
      var n = hwPick(rnd, NUMBERS);
      var othersN = hwPickMany(rnd, NUMBERS.filter(function (x) { return x.n !== n.n; }), 2);
      out.push({
        kind: 'number',
        prompt: 'فين رقم ' + n.name + '؟',
        clips: [n.qclip],
        targetKey: String(n.n),
        choices: hwChoices(rnd,
          { key: String(n.n), html: n.d, label: 'رقم ' + n.name },
          othersN.map(function (x) { return { key: String(x.n), html: x.d, label: 'رقم ' + x.name }; }))
      });
    } else if (kind === 'color') {
      var c = hwPick(rnd, COLORS);
      var othersC = hwPickMany(rnd, COLORS.filter(function (x) { return x.name !== c.name; }), 2);
      out.push({
        kind: 'color',
        prompt: 'فين اللون ' + c.name + '؟',
        clips: [c.clip],
        targetKey: c.name,
        choices: hwChoices(rnd,
          { key: c.name, html: '<span class="swatch" style="background:' + c.hex + '"></span>', label: c.name },
          othersC.map(function (x) {
            return { key: x.name, html: '<span class="swatch" style="background:' + x.hex + '"></span>', label: x.name };
          }))
      });
    } else if (kind === 'shape') {
      var s = hwPick(rnd, SHAPES);
      var othersS = hwPickMany(rnd, SHAPES.filter(function (x) { return x.name !== s.name; }), 2);
      out.push({
        kind: 'shape',
        prompt: 'فين ' + s.name + '؟',
        clips: [s.clip],
        targetKey: s.name,
        choices: hwChoices(rnd,
          { key: s.name, html: '<span class="shape" style="color:' + s.color + '">' + s.svg + '</span>', label: s.name },
          othersS.map(function (x) {
            return { key: x.name, html: '<span class="shape" style="color:' + x.color + '">' + x.svg + '</span>', label: x.name };
          }))
      });
    } else {
      var pools = [ANIMALS, FRUITS, VEGGIES, TRANSPORT];
      var pool = hwPick(rnd, pools);
      var it = hwPick(rnd, pool);
      var othersI = hwPickMany(rnd, pool.filter(function (x) { return x.name !== it.name; }), 2);
      out.push({
        kind: 'item',
        prompt: 'فين ' + it.name + '؟',
        clips: [it.clip],
        targetKey: it.name,
        choices: hwChoices(rnd,
          { key: it.name, html: it.e, label: it.name },
          othersI.map(function (x) { return { key: x.name, html: x.e, label: x.name }; }))
      });
    }
  });

  return out;
}

/* نتيجة كل يوم في localStorage: تعدي غلق التطبيق */
function hwStore() {
  try { return JSON.parse(localStorage.getItem(HW_KEY) || '{}') || {}; } catch (e) { return {}; }
}

function hwRecord(key) {
  var all = hwStore();
  return all[key] || null;
}

function hwSave(key, rec) {
  var all = hwStore();
  all[key] = rec;
  var keys = Object.keys(all).sort();
  while (keys.length > 10) { delete all[keys.shift()]; }
  try { localStorage.setItem(HW_KEY, JSON.stringify(all)); } catch (e) {}
}

function hwTodayRecord() { return hwRecord(hwDateKey(new Date())); }

var hw = { key:'', set:[], idx:0, stars:0, answered:0, locked:false, fun:false };

function renderHomework(playAgain) {
  var key = hwDateKey(new Date());
  var rec = hwRecord(key);

  saveLast('homework');
  currentSection = 'homework';
  setTitle('واجبي');
  soundBtn.hidden = false;

  hw.key = key;
  hw.set = hwSetFor(key);
  hw.fun = !!playAgain;
  hw.idx = 0;
  hw.stars = 0;
  hw.answered = 0;
  hw.locked = false;

  var load = ['say-hw-start', 'say-hw-next', 'say-hw-done', 'say-garreb'].concat(PRAISE_CLIPS);
  hw.set.forEach(function (q) { load = load.concat(q.clips); });
  preloadClips(load);

  if (rec && rec.done && !playAgain) {
    playClip('say-hw-done');
    renderHomeworkDone(rec);
    return;
  }

  /* لو الطفل قفل التطبيق في النص، نكمّل من نفس السؤال */
  if (rec && !playAgain && rec.answered > 0 && rec.answered < HW_COUNT) {
    hw.idx = rec.answered;
    hw.stars = rec.stars || rec.answered;
    hw.answered = rec.answered;
  }

  soundBtn.onclick = function () { playClip('sec-homework'); };
  clear();

  var head = el('div', 'game-head');
  var q = el('div', 'question', '');
  q.id = 'question';
  var stars = el('div', 'stars', '⭐ ٠');
  stars.id = 'stars';
  head.appendChild(q);
  head.appendChild(stars);
  view.appendChild(head);

  var grid = el('div', 'game-grid');
  grid.id = 'hwGrid';
  view.appendChild(grid);

  var praise = el('div', 'praise', '');
  praise.id = 'praise';
  view.appendChild(praise);

  hwShowQuestion(['sec-homework']);
}

function hwShowQuestion(introClips) {
  var q = hw.set[hw.idx];
  if (!q) { hwFinish(); return; }
  hw.locked = false;

  var praise = document.getElementById('praise');
  if (praise) praise.textContent = '';

  var starEl = document.getElementById('stars');
  if (starEl) starEl.textContent = '⭐ ' + toArabicDigits(hw.stars);

  var qEl = document.getElementById('question');
  if (qEl) {
    qEl.innerHTML = '<span class="q-text">' + q.prompt + '</span>' +
                    '<span class="q-step">' + toArabicDigits(hw.idx + 1) + ' من ' + toArabicDigits(HW_COUNT) + '</span>';
  }

  var grid = document.getElementById('hwGrid');
  if (!grid) return;
  grid.innerHTML = '';
  q.choices.forEach(function (c) {
    var b = el('button', 'game-card', c.html);
    b.setAttribute('data-key', c.key);
    b.setAttribute('aria-label', c.label);
    b.addEventListener('click', function () { hwAnswer(b, c, q); });
    grid.appendChild(b);
  });

  preloadClips(q.clips);
  var seq = (introClips || []).concat(q.clips);
  setTimeout(function () {
    if (currentSection === 'homework') playSequence(seq);
  }, 220);
}

function hwAnswer(btn, choice, q) {
  if (hw.locked) return;
  var praise = document.getElementById('praise');

  if (choice.key === q.targetKey) {
    hw.locked = true;
    btn.classList.add('correct');
    hw.stars++;
    hw.answered = hw.idx + 1;

    var starEl = document.getElementById('stars');
    if (starEl) starEl.textContent = '⭐ ' + toArabicDigits(hw.stars);

    var pi = randomInt(PHOTO_PRAISE.length);
    if (praise) praise.textContent = PHOTO_PRAISE[pi];
    happySound();
    playClip(PRAISE_CLIPS[pi]);

    var last = hw.idx >= HW_COUNT - 1;
    if (!hw.fun && !last) {
      hwSave(hw.key, { done: false, answered: hw.answered, stars: hw.stars });
    }

    setTimeout(function () {
      if (currentSection !== 'homework') return;
      if (last) { hwFinish(); return; }
      hw.idx++;
      hwShowQuestion(['say-hw-next']);
    }, 1900);
  } else {
    btn.classList.remove('wrong');
    void btn.offsetWidth;
    btn.classList.add('wrong');
    setTimeout(function () { btn.classList.remove('wrong'); }, 600);
    softWrongSound();
    if (praise) praise.textContent = 'جرّب تاني 🙂';
    playClip('say-garreb');
  }
}

function hwFinish() {
  var rec;
  if (hw.fun) {
    /* اللعب التاني للتسلية بس: مش بيغيّر نتيجة النهاردة */
    rec = hwRecord(hw.key) || { done: true, answered: HW_COUNT, stars: hw.stars };
  } else {
    rec = { done: true, answered: hw.answered, stars: hw.stars };
    hwSave(hw.key, rec);
  }
  happySound();
  playClip('say-hw-done');
  renderHomeworkDone(rec);
}

function renderHomeworkDone(rec) {
  currentSection = 'homework';
  saveLast('homework');
  setTitle('واجبي');
  soundBtn.hidden = false;
  soundBtn.onclick = function () { playClip('say-hw-done'); };
  clear();

  var box = el('div', 'hw-done');
  box.innerHTML =
    '<div class="hw-big">🎉</div>' +
    '<div class="hw-done-title">برافو! خلّصت واجبك النهاردة 🎉</div>' +
    '<div class="hw-done-stars">⭐ ' + toArabicDigits(rec.stars) + ' من ' + toArabicDigits(HW_COUNT) + '</div>';

  var again = el('button', 'tile hw-again');
  again.setAttribute('aria-label', 'العب تاني');
  again.innerHTML = '<span class="t-emoji">🔁</span><span class="t-label">العب تاني</span>';
  again.addEventListener('click', function () {
    tapSound();
    renderHomework(true);
  });
  box.appendChild(again);

  var parent = el('div', 'hw-parent');
  parent.id = 'hwParent';
  parent.innerHTML = 'النهاردة ' + hwArabicDate(new Date()) +
    '<br>جاوبت ' + toArabicDigits(rec.answered) + ' من ' + toArabicDigits(HW_COUNT) +
    ' · نجومك ⭐ ' + toArabicDigits(rec.stars);
  box.appendChild(parent);

  view.appendChild(box);
}

/* ---------------- أقسام المحتوى الجديدة ---------------- */

var CONTENT = {
  animals:   { items: ANIMALS,   title:'الحيوانات' },
  fruits:    { items: FRUITS,    title:'الفاكهة'   },
  veg:       { items: VEGGIES,   title:'الخضروات'  },
  transport: { items: TRANSPORT, title:'المواصلات' }
};

function renderContent(id) {
  var sec = CONTENT[id];
  saveLast(id);
  currentSection = id;
  setTitle(sec.title);
  soundBtn.hidden = false;
  soundBtn.onclick = function () { playClip('sec-' + id); };
  clear();
  preloadClips(sec.items.map(function (x) { return x.clip; }));
  var grid = el('div', 'grid');
  sec.items.forEach(function (item) {
    var b = el('button', 'card');
    b.setAttribute('aria-label', item.name);
    b.innerHTML = '<span class="emoji big">' + item.e + '</span>' +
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

/* ---------------- توصيل ---------------- */

var MATCH_GAMES = [
  { id:'letter', label:'وصّل الحرف بالصورة', emoji:'🔤', color:'#00897b' },
  { id:'animal', label:'وصّل الحيوان باسمه', emoji:'🐾', color:'#8d6e63' }
];

var matchGame = {
  kind:'letter',
  stars:0,
  sel:null,
  locked:false,
  pairs:[],
  promptClip:'say-yalla'
};

function letterFor(item) {
  var ch = item.name.charAt(0);
  for (var i = 0; i < LETTERS.length; i++) {
    if (LETTERS[i].l === ch) return LETTERS[i];
  }
  return null;
}

function allItems() { return ANIMALS.concat(FRUITS, VEGGIES, TRANSPORT); }

function renderConnect() {
  saveLast('connect');
  currentSection = 'connect';
  setTitle('توصيل');
  soundBtn.hidden = false;
  soundBtn.onclick = function () { playClip('say-yalla'); };
  clear();
  var grid = el('div', 'connect-menu');
  MATCH_GAMES.forEach(function (g) {
    var b = el('button', 'tile');
    b.style.background = g.color;
    b.setAttribute('aria-label', g.label);
    b.innerHTML = '<span class="t-emoji">' + g.emoji + '</span>' +
                  '<span class="t-label">' + g.label + '</span>';
    b.addEventListener('click', function () {
      tapSound();
      renderMatch(g.id);
    });
    grid.appendChild(b);
  });
  view.appendChild(grid);
}

function renderMatch(kind) {
  matchGame.kind = kind;
  matchGame.stars = 0;
  matchGame.sel = null;
  matchGame.locked = false;
  matchGame.promptClip = 'say-yalla';
  saveLast('connect');
  currentSection = 'connect';
  setTitle(kind === 'letter' ? 'وصّل الحرف بالصورة' : 'وصّل الحيوان باسمه');
  soundBtn.hidden = false;
  soundBtn.onclick = function () { playClip(matchGame.promptClip); };
  clear();
  preloadClips(['say-garreb', 'say-bravo', 'say-shater', 'say-tamam', 'say-helw', 'say-batal', 'say-yalla']);

  var head = el('div', 'game-head');
  var q = el('div', 'question', kind === 'letter' ? 'دوس على الحرف، وبعدين الصورة' : 'دوس على الصورة، وبعدين الاسم');
  q.id = 'question';
  var stars = el('div', 'stars', '⭐ ٠');
  stars.id = 'stars';
  head.appendChild(q);
  head.appendChild(stars);
  view.appendChild(head);

  var board = el('div', 'match-board');
  board.id = 'matchBoard';
  view.appendChild(board);

  var praise = el('div', 'praise', '');
  praise.id = 'praise';
  view.appendChild(praise);

  playClip('say-yalla');
  setTimeout(newMatchBoard, 900);
}

function pickLetterPairs() {
  var pool = [];
  allItems().forEach(function (it) {
    var L = letterFor(it);
    if (L) pool.push({ item: it, letter: L });
  });
  pool = shuffle(pool);
  var out = [], used = {};
  for (var i = 0; i < pool.length && out.length < 3; i++) {
    var k = pool[i].letter.l;
    if (used[k]) continue;
    used[k] = true;
    out.push({ item: pool[i].item, letter: pool[i].letter, done: false });
  }
  return out;
}

function newMatchBoard() {
  matchGame.locked = false;
  matchGame.sel = null;
  var board = document.getElementById('matchBoard');
  if (!board) return;
  var praise = document.getElementById('praise');
  if (praise) praise.textContent = '';
  board.classList.remove('done');
  board.innerHTML = '';

  if (matchGame.kind === 'letter') {
    matchGame.pairs = pickLetterPairs();
  } else {
    matchGame.pairs = shuffle(ANIMALS).slice(0, 3).map(function (a) {
      return { item: a, done: false };
    });
  }

  var colA = el('div', 'match-col');
  var colB = el('div', 'match-col');
  var i;
  for (i = 0; i < matchGame.pairs.length; i++) colA.appendChild(matchCard(matchGame.pairs[i], 'a'));
  var order = shuffle(matchGame.pairs);
  for (i = 0; i < order.length; i++) colB.appendChild(matchCard(order[i], 'b'));
  board.appendChild(colA);
  board.appendChild(colB);

  preloadClips(matchGame.pairs.map(function (p) { return p.item.clip; }));
}

function matchCard(pair, side) {
  var b = el('button', 'match-card');
  b.setAttribute('data-key', pair.item.name);
  b.setAttribute('data-side', side);

  if (matchGame.kind === 'letter') {
    if (side === 'a') {
      b.className += ' is-glyph';
      b.innerHTML = '<span class="m-glyph">' + pair.letter.l + '</span>';
      b.setAttribute('aria-label', 'حرف ' + pair.letter.name);
    } else {
      b.className += ' is-pic';
      b.innerHTML = '<span class="m-emoji">' + pair.item.e + '</span>' +
                    '<span class="m-word">' + pair.item.name + '</span>';
      b.setAttribute('aria-label', pair.item.name);
    }
  } else {
    if (side === 'a') {
      b.className += ' is-pic';
      b.innerHTML = '<span class="m-emoji">' + pair.item.e + '</span>';
      b.setAttribute('aria-label', pair.item.name);
    } else {
      b.className += ' is-name';
      b.innerHTML = '<span class="m-word big">' + pair.item.name + '</span>';
      b.setAttribute('aria-label', pair.item.name);
    }
  }

  b.addEventListener('click', function () { tapMatchCard(b, side); });
  return b;
}

function pairByKey(key) {
  for (var i = 0; i < matchGame.pairs.length; i++) {
    if (matchGame.pairs[i].item.name === key) return matchGame.pairs[i];
  }
  return null;
}

function shakeCard(b) {
  if (!b) return;
  b.className = b.className.replace(' wrong', '') + ' wrong';
  void b.offsetWidth;
  setTimeout(function () { b.className = b.className.replace(' wrong', ''); }, 520);
}

function tapMatchCard(btn, side) {
  if (matchGame.locked) return;
  if (btn.className.indexOf('locked') !== -1) return;

  if (side === 'a') {
    if (matchGame.sel === btn) {
      btn.className = btn.className.replace(' selected', '');
      matchGame.sel = null;
      return;
    }
    if (matchGame.sel) matchGame.sel.className = matchGame.sel.className.replace(' selected', '');
    matchGame.sel = btn;
    btn.className += ' selected';
    tapSound();
    return;
  }

  var key = btn.getAttribute('data-key');
  var pair = pairByKey(key);

  /* لسه مختارش حرف ولا صورة: نسمّع الاسم بدل ما نعاقب */
  if (!matchGame.sel) {
    tapSound();
    if (pair) playClip(pair.item.clip);
    return;
  }

  if (matchGame.sel.getAttribute('data-key') === key) {
    var selBtn = matchGame.sel;
    selBtn.className = selBtn.className.replace(' selected', '') + ' locked';
    btn.className += ' locked';
    matchGame.sel = null;
    if (pair) pair.done = true;

    matchGame.stars++;
    var starEl = document.getElementById('stars');
    if (starEl) starEl.textContent = '⭐ ' + toArabicDigits(matchGame.stars);

    happySound();
    if (matchGame.kind === 'letter' && pair && pair.letter) playClip(pair.letter.clip);
    else if (pair) playClip(pair.item.clip);

    checkBoardDone();
  } else {
    var wrongBtn = matchGame.sel;
    matchGame.sel = null;
    shakeCard(btn);
    shakeCard(wrongBtn);
    var praise = document.getElementById('praise');
    if (praise) praise.textContent = 'جرّب تاني 🙂';
    softWrongSound();
    playClip('say-garreb');
    matchGame.locked = true;
    setTimeout(function () {
      matchGame.locked = false;
      if (wrongBtn) wrongBtn.className = wrongBtn.className.replace(' selected', '');
    }, 620);
  }
}

function checkBoardDone() {
  for (var i = 0; i < matchGame.pairs.length; i++) {
    if (!matchGame.pairs[i].done) return;
  }
  matchGame.locked = true;
  var board = document.getElementById('matchBoard');
  if (board) board.className += ' done';
  var praise = document.getElementById('praise');
  var pi = randomInt(PRAISE.length);
  if (praise) praise.textContent = PRAISE[pi] + ' خلّصت اللوحة 🎉';
  happySound();
  playClip(PRAISE_CLIPS[pi]);
  setTimeout(newMatchBoard, 2300);
}

/* ---------------- ألعاب ذكاء ---------------- */

var BRAIN_GAMES = [
  { id:'memory', label:'لعبة الذاكرة',  emoji:'🃏', color:'#3949ab' },
  { id:'shapes', label:'أشكال وألوان',  emoji:'🎨', color:'#ef6c00' }
];

var MEM_PAIRS = 4;        /* ٤ أزواج = ٨ كروت */
var SCOL_TOTAL = 5;       /* ٥ أسئلة في لعبة الأشكال والألوان */

var brain = { view:'menu' };

var mem = { stars:0, open:[], locked:false, left:0 };

var scol = { idx:0, stars:0, locked:false, rounds:[], promptClip:'' };

/* شيل كلاس واحد بس من كلاسّات العنصر */
function removeCls(node, cls) {
  if (!node) return;
  var re = new RegExp('(^|\\s)' + cls + '(?=\\s|$)', 'g');
  node.className = node.className.replace(re, ' ').replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '');
}

function pickOne(arr) { return arr[randomInt(arr.length)]; }
function pickMany(arr, n) { return shuffle(arr).slice(0, n); }

function swatchHtml(hex) {
  return '<span class="swatch" style="background:' + hex + '"></span>';
}

function shapeHtml(shape, color) {
  return '<span class="shape" style="color:' + color.hex + '">' + shape.svg + '</span>';
}

/* زر الرجوع لقايمة الألعاب */
function brainMenuButton() {
  var wrap = el('div', 'brain-menu-row');
  var b = el('button', 'tile hw-again brain-back');
  b.setAttribute('aria-label', 'الألعاب');
  b.innerHTML = '<span class="t-emoji">🧠</span><span class="t-label">الألعاب</span>';
  b.addEventListener('click', function () {
    tapSound();
    playClip('say-yalla');
    renderSmart();
  });
  wrap.appendChild(b);
  return wrap;
}

function renderSmart() {
  saveLast('smart');
  currentSection = 'smart';
  brain.view = 'menu';
  setTitle('ألعاب ذكاء');
  soundBtn.hidden = false;
  soundBtn.onclick = function () { playClip('say-yalla'); };
  clear();

  view.appendChild(el('div', 'brain-note', 'اختار لعبة 🧠'));

  var grid = el('div', 'connect-menu');
  BRAIN_GAMES.forEach(function (g) {
    var b = el('button', 'tile');
    b.style.background = g.color;
    b.setAttribute('aria-label', g.label);
    b.innerHTML = '<span class="t-emoji">' + g.emoji + '</span>' +
                  '<span class="t-label">' + g.label + '</span>';
    b.addEventListener('click', function () {
      tapSound();
      if (g.id === 'memory') renderMemory();
      else renderShapeGame();
    });
    grid.appendChild(b);
  });
  view.appendChild(grid);
}

/* ---------- لعبة الذاكرة ---------- */

function renderMemory() {
  saveLast('smart');
  currentSection = 'smart';
  brain.view = 'memory';
  setTitle('لعبة الذاكرة');
  soundBtn.hidden = false;
  soundBtn.onclick = function () { playClip('say-yalla'); };
  clear();
  preloadClips(['say-yalla', 'say-garreb', 'say-bravo', 'say-shater', 'say-tamam',
                'say-helw', 'say-batal']);

  var head = el('div', 'game-head');
  var q = el('div', 'question', 'قلّب الكروت وطلّع الأزواج');
  q.id = 'question';
  var stars = el('div', 'stars', '⭐ ٠');
  stars.id = 'stars';
  head.appendChild(q);
  head.appendChild(stars);
  view.appendChild(head);

  var board = el('div', 'mem-board');
  board.id = 'memBoard';
  view.appendChild(board);

  var praise = el('div', 'praise', '');
  praise.id = 'praise';
  view.appendChild(praise);

  view.appendChild(brainMenuButton());

  playClip('say-yalla');
  setTimeout(function () {
    if (brain.view === 'memory' && currentSection === 'smart') newMemoryBoard();
  }, 900);
}

function newMemoryBoard() {
  mem.stars = 0;
  mem.open = [];
  mem.locked = false;
  mem.left = MEM_PAIRS;

  var board = document.getElementById('memBoard');
  if (!board) return;
  board.classList.remove('done');
  board.innerHTML = '';

  var praise = document.getElementById('praise');
  if (praise) praise.textContent = '';

  var starEl = document.getElementById('stars');
  if (starEl) starEl.textContent = '⭐ ٠';

  var items = pickMany(allItems(), MEM_PAIRS);
  var deck = [];
  items.forEach(function (it) {
    deck.push({ key: it.name, item: it });
    deck.push({ key: it.name, item: it });
  });
  deck = shuffle(deck);

  deck.forEach(function (c) {
    var b = el('button', 'mem-card');
    b.setAttribute('data-key', c.key);
    b.setAttribute('aria-label', 'كارت مقلوب');
    b.innerHTML = '<span class="mem-inner">' +
                    '<span class="mem-back" aria-hidden="true">🌱</span>' +
                    '<span class="mem-face" aria-hidden="true">' + c.item.e + '</span>' +
                  '</span>';
    b.addEventListener('click', function () { tapMemCard(b, c); });
    board.appendChild(b);
  });

  preloadClips(items.map(function (it) { return it.clip; }));
}

function tapMemCard(btn, card) {
  if (mem.locked) return;
  if (btn.className.indexOf('up') !== -1) return;
  if (btn.className.indexOf('matched') !== -1) return;

  btn.className += ' up';
  btn.setAttribute('aria-label', card.item.name);
  tapSound();
  if (!mem.open.length) {
    var oldPraise = document.getElementById('praise');
    if (oldPraise) oldPraise.textContent = '';
  }
  mem.open.push({ btn: btn, card: card });

  if (mem.open.length < 2) return;

  var a = mem.open[0];
  var b = mem.open[1];
  mem.open = [];
  var praise = document.getElementById('praise');

  if (a.card.key === b.card.key) {
    a.btn.className += ' matched';
    b.btn.className += ' matched';
    mem.stars++;
    mem.left--;

    var starEl = document.getElementById('stars');
    if (starEl) starEl.textContent = '⭐ ' + toArabicDigits(mem.stars);

    happySound();
    playClip(a.card.item.clip);
    var pi = randomInt(PRAISE.length);
    if (praise) praise.textContent = a.card.item.name + '! ' + PRAISE[pi];

    if (mem.left <= 0) {
      mem.locked = true;
      var board = document.getElementById('memBoard');
      if (board) board.className += ' done';
      setTimeout(function () {
        if (brain.view === 'memory' && currentSection === 'smart') memDone();
      }, 1500);
    }
    return;
  }

  mem.locked = true;
  a.btn.className += ' miss';
  b.btn.className += ' miss';
  softWrongSound();
  if (praise) praise.textContent = 'جرّب تاني 🙂';

  setTimeout(function () {
    removeCls(a.btn, 'up');
    removeCls(a.btn, 'miss');
    removeCls(b.btn, 'up');
    removeCls(b.btn, 'miss');
    a.btn.setAttribute('aria-label', 'كارت مقلوب');
    b.btn.setAttribute('aria-label', 'كارت مقلوب');
    mem.locked = false;
    var p = document.getElementById('praise');
    if (p) p.textContent = '';
  }, 950);
}

function memDone() {
  happySound();
  playClip('say-bravo');
  brainDone({
    title: 'شاطر! طلّعت كل الأزواج 🎉',
    stars: mem.stars,
    total: MEM_PAIRS,
    againLabel: 'العب تاني',
    onAgain: renderMemory
  });
}

/* ---------- أشكال وألوان ---------- */

function scolRoundColor() {
  var t = pickOne(COLORS);
  var others = pickMany(COLORS.filter(function (x) { return x.name !== t.name; }), 2);
  return {
    prompt: 'فين اللون ' + t.name + '؟',
    clip: t.clip,
    target: 'c:' + t.name,
    choices: shuffle([{ key: 'c:' + t.name, html: swatchHtml(t.hex), label: 'لون ' + t.name }]
      .concat(others.map(function (x) {
        return { key: 'c:' + x.name, html: swatchHtml(x.hex), label: 'لون ' + x.name };
      })))
  };
}

function scolRoundShape() {
  var t = pickOne(SHAPES);
  var others = pickMany(SHAPES.filter(function (x) { return x.name !== t.name; }), 2);
  return {
    prompt: 'فين ' + t.name + '؟',
    clip: t.clip,
    target: 's:' + t.name,
    choices: shuffle([{ key: 's:' + t.name, html: shapeHtml(t, t), label: t.name }]
      .concat(others.map(function (x) {
        return { key: 's:' + x.name, html: shapeHtml(x, x), label: x.name };
      })))
  };
}

/* سؤال مختلط: أشكال ملوّنة، ونسأل مرة على اللون ومرة على الشكل.
   الألوان كلها مختلفة والأشكال كلها مختلفة، فالإجابة دايمًا واحدة. */
function scolRoundMix() {
  var ts = pickOne(SHAPES);
  var tc = pickOne(COLORS);
  var s2 = pickOne(SHAPES.filter(function (x) { return x.name !== ts.name; }));
  var s3 = pickOne(SHAPES.filter(function (x) { return x.name !== ts.name && x.name !== s2.name; }));
  var c2 = pickOne(COLORS.filter(function (x) { return x.name !== tc.name; }));
  var c3 = pickOne(COLORS.filter(function (x) { return x.name !== tc.name && x.name !== c2.name; }));

  var askColor = Math.random() < 0.5;
  var cards = [
    { shape: ts, color: tc },
    { shape: s2, color: c2 },
    { shape: s3, color: c3 }
  ];

  return {
    prompt: askColor ? 'فين اللون ' + tc.name + '؟' : 'فين ' + ts.name + '؟',
    clip: askColor ? tc.clip : ts.clip,
    target: askColor ? 'c:' + tc.name : 's:' + ts.name,
    choices: shuffle(cards.map(function (card) {
      return {
        key: askColor ? 'c:' + card.color.name : 's:' + card.shape.name,
        html: shapeHtml(card.shape, card.color),
        label: card.color.name + ' ' + card.shape.name
      };
    }))
  };
}

function buildScolRounds() {
  return [
    scolRoundColor(),
    scolRoundShape(),
    scolRoundMix(),
    scolRoundColor(),
    scolRoundShape()
  ];
}

function renderShapeGame() {
  saveLast('smart');
  currentSection = 'smart';
  brain.view = 'shapes';
  setTitle('أشكال وألوان');
  soundBtn.hidden = false;
  soundBtn.onclick = function () { playClip(scol.promptClip); };
  clear();
  preloadClips(['say-yalla', 'say-garreb', 'say-bravo', 'say-shater', 'say-tamam',
                'say-helw', 'say-batal']);

  scol.idx = 0;
  scol.stars = 0;
  scol.locked = false;
  scol.rounds = buildScolRounds();
  scol.promptClip = 'say-yalla';

  var head = el('div', 'game-head');
  var q = el('div', 'question', '');
  q.id = 'question';
  var stars = el('div', 'stars', '⭐ ٠');
  stars.id = 'stars';
  head.appendChild(q);
  head.appendChild(stars);
  view.appendChild(head);

  var grid = el('div', 'game-grid');
  grid.id = 'scolGrid';
  view.appendChild(grid);

  var praise = el('div', 'praise', '');
  praise.id = 'praise';
  view.appendChild(praise);

  view.appendChild(brainMenuButton());

  scolShowRound(['say-yalla']);
}

function scolShowRound(introClips) {
  var r = scol.rounds[scol.idx];
  if (!r) { scolFinish(); return; }
  scol.locked = false;

  var praise = document.getElementById('praise');
  if (praise) praise.textContent = '';

  var starEl = document.getElementById('stars');
  if (starEl) starEl.textContent = '⭐ ' + toArabicDigits(scol.stars);

  var qEl = document.getElementById('question');
  if (qEl) {
    qEl.innerHTML = '<span class="q-text">' + r.prompt + '</span>' +
                    '<span class="q-step">' + toArabicDigits(scol.idx + 1) +
                    ' من ' + toArabicDigits(SCOL_TOTAL) + '</span>';
  }

  var grid = document.getElementById('scolGrid');
  if (!grid) return;
  grid.innerHTML = '';
  r.choices.forEach(function (c) {
    var b = el('button', 'game-card', c.html);
    b.setAttribute('data-key', c.key);
    b.setAttribute('aria-label', c.label);
    b.addEventListener('click', function () { scolAnswer(b, c, r); });
    grid.appendChild(b);
  });

  scol.promptClip = r.clip;
  preloadClips([r.clip]);

  var seq = (introClips || []).concat([r.clip]);
  setTimeout(function () {
    if (brain.view === 'shapes' && currentSection === 'smart') playSequence(seq);
  }, 220);
}

function scolAnswer(btn, choice, round) {
  if (scol.locked) return;
  var praise = document.getElementById('praise');

  if (choice.key === round.target) {
    scol.locked = true;
    btn.classList.add('correct');
    scol.stars++;

    var starEl = document.getElementById('stars');
    if (starEl) starEl.textContent = '⭐ ' + toArabicDigits(scol.stars);

    var pi = randomInt(PRAISE.length);
    if (praise) praise.textContent = PRAISE[pi];
    happySound();
    playClip(PRAISE_CLIPS[pi]);

    var last = scol.idx >= SCOL_TOTAL - 1;
    setTimeout(function () {
      if (brain.view !== 'shapes' || currentSection !== 'smart') return;
      if (last) { scolFinish(); return; }
      scol.idx++;
      scolShowRound(['say-hw-next']);
    }, 1900);
  } else {
    removeCls(btn, 'wrong');
    void btn.offsetWidth;
    btn.className += ' wrong';
    setTimeout(function () { removeCls(btn, 'wrong'); }, 600);
    softWrongSound();
    if (praise) praise.textContent = 'جرّب تاني 🙂';
    playClip('say-garreb');
  }
}

function scolFinish() {
  happySound();
  playClip('say-bravo');
  brainDone({
    title: 'شاطر! خلّصت كل الأسئلة 🎉',
    stars: scol.stars,
    total: SCOL_TOTAL,
    againLabel: 'العب تاني',
    onAgain: renderShapeGame
  });
}

/* ---------- شاشة الخلاص ---------- */

function brainDone(o) {
  brain.view = 'done';
  setTitle('ألعاب ذكاء');
  soundBtn.hidden = false;
  soundBtn.onclick = function () { playClip('say-bravo'); };
  clear();

  var box = el('div', 'hw-done brain-done');
  box.innerHTML =
    '<div class="hw-big">🎉</div>' +
    '<div class="hw-done-title">' + o.title + '</div>' +
    '<div class="hw-done-stars">⭐ ' + toArabicDigits(o.stars) + ' من ' +
      toArabicDigits(o.total) + '</div>';

  var again = el('button', 'tile hw-again');
  again.setAttribute('aria-label', o.againLabel);
  again.innerHTML = '<span class="t-emoji">🔁</span><span class="t-label">' + o.againLabel + '</span>';
  again.addEventListener('click', function () {
    tapSound();
    o.onAgain();
  });
  box.appendChild(again);

  var other = el('button', 'tile hw-again brain-other');
  other.setAttribute('aria-label', 'لعبة تانية');
  other.innerHTML = '<span class="t-emoji">🧠</span><span class="t-label">لعبة تانية</span>';
  other.addEventListener('click', function () {
    tapSound();
    renderSmart();
  });
  box.appendChild(other);

  view.appendChild(box);
}

/* ---------------- فيديوهات ---------------- */

var VIDEO_NOTE = 'الفيديوهات محتاجة إنترنت، وممكن يظهر إعلان صغير قبل ما تبدأ.';

function videoThumb(id) { return 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg'; }

function videoEmbed(id) {
  return 'https://www.youtube-nocookie.com/embed/' + id +
         '?rel=0&modestbranding=1&playsinline=1&enablejsapi=1';
}

/* لو التضمين مقفول أو الفيديو مش متاح: بنورّي زرار «افتح في يوتيوب» بوضوح */
function showVideoBlocked() {
  if (!videoLayer) return;
  var box = videoLayer.querySelector('.video-blocked');
  if (box) box.hidden = false;
}

/* على أندرويد بنفتح تطبيق يوتيوب نفسه من خلال الغلاف، وفي المتصفح بنمشي على اللينك عادي */
function openOnYouTube(id) {
  if (window.BaraemApp && window.BaraemApp.openYouTube) {
    try { window.BaraemApp.openYouTube(id); return; } catch (e) {}
  }
  var a = document.createElement('a');
  a.href = 'https://www.youtube.com/watch?v=' + id;
  a.rel = 'noopener noreferrer';
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

var videoLayer = null;

/* بنشيل الـ iframe من الصفحة، وده بيوقّف التشغيل فورًا */
function closeVideo() {
  if (!videoLayer) return;
  var frame = videoLayer.querySelector('iframe');
  if (frame) { try { frame.src = 'about:blank'; } catch (e) {} }
  if (videoLayer.parentNode) videoLayer.parentNode.removeChild(videoLayer);
  videoLayer = null;
  document.body.classList.remove('video-open');
}

/* لاعب واحد بس في المرة: أي فيديو جديد بيقفل اللي قبله */
function openVideo(v) {
  closeVideo();
  stopAudio();

  var layer = el('div', 'video-layer');
  layer.id = 'videoLayer';
  layer.setAttribute('role', 'dialog');
  layer.setAttribute('aria-modal', 'true');
  layer.setAttribute('aria-label', v.title);

  var bar = el('div', 'video-bar');
  var ttl = el('div', 'video-bar-title', v.title);
  var close = el('button', 'video-close', '✕ إغلق');
  close.setAttribute('aria-label', 'اقفل الفيديو');
  close.addEventListener('click', function () { tapSound(); closeVideo(); });
  bar.appendChild(ttl);
  bar.appendChild(close);

  var frameBox = el('div', 'video-frame');
  var frame = document.createElement('iframe');
  frame.src = videoEmbed(v.id);
  frame.title = v.title;
  frame.setAttribute('allow',
    'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen');
  frame.setAttribute('allowfullscreen', '');
  frame.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
  frameBox.appendChild(frame);

  layer.appendChild(bar);
  layer.appendChild(frameBox);
  layer.appendChild(el('div', 'video-blocked',
    'الفيديو مش بيفتح جوه التطبيق. دوس «افتح في يوتيوب» تحت عشان تشوفه في تطبيق يوتيوب.'));
  var blockedBox = layer.querySelector('.video-blocked');
  blockedBox.hidden = true;

  var foot = el('div', 'video-foot');
  var yt = el('button', 'video-yt');
  yt.setAttribute('aria-label', 'افتح الفيديو في يوتيوب');
  yt.innerHTML = deenIconSvg('open') + '<span class="vyt-label">افتح في يوتيوب</span>';
  yt.addEventListener('click', function () { tapSound(); openOnYouTube(v.id); });
  foot.appendChild(yt);
  layer.appendChild(foot);

  document.body.appendChild(layer);
  document.body.classList.add('video-open');
  videoLayer = layer;

  /* لو الإطار مش حمل خالص في ١٠ ثواني، نطلّع الزرار بوضوح */
  var loaded = false;
  frame.addEventListener('load', function () { loaded = true; });
  setTimeout(function () {
    if (videoLayer !== layer) return;
    if (!loaded) showVideoBlocked();
  }, 10000);
}

function videosOfflineBox() {
  var box = el('div', 'videos-offline');
  box.innerHTML =
    '<div class="vo-big">📴</div>' +
    '<div class="vo-title">مفيش إنترنت دلوقتي</div>' +
    '<div class="vo-text">الفيديوهات محتاجة نت عشان تشتغل.<br>باقي التطبيق كله شغال عادي من غير نت.</div>';

  var again = el('button', 'tile hw-again');
  again.setAttribute('aria-label', 'جرّب تاني');
  again.innerHTML = '<span class="t-emoji">🔄</span><span class="t-label">جرّب تاني</span>';
  again.addEventListener('click', function () { tapSound(); renderVideos(); });
  box.appendChild(again);
  return box;
}

function renderVideos() {
  saveLast('videos');
  currentSection = 'videos';
  setTitle('فيديوهات');
  soundBtn.hidden = true;
  stopAudio();
  clear();

  view.appendChild(el('div', 'videos-note', VIDEO_NOTE));

  if (navigator.onLine === false) {
    view.appendChild(videosOfflineBox());
    return;
  }

  var grid = el('div', 'video-grid');
  VIDEOS.forEach(function (v) {
    var b = el('button', 'video-card');
    b.setAttribute('aria-label', v.title);
    b.innerHTML =
      '<span class="vc-thumb">' +
        '<img src="' + videoThumb(v.id) + '" alt="" width="480" height="360" loading="lazy">' +
        '<span class="vc-play" aria-hidden="true">▶</span>' +
      '</span>' +
      '<span class="vc-text">' +
        '<span class="vc-title">' + v.title + '</span>' +
        '<span class="vc-ch">' + v.ch + ' · ' + v.topic + '</span>' +
      '</span>';
    var img = b.querySelector('img');
    if (img) {
      img.addEventListener('error', function () {
        var th = b.querySelector('.vc-thumb');
        if (th) th.className += ' no-thumb';
      });
    }
    b.addEventListener('click', function () { tapSound(); openVideo(v); });
    grid.appendChild(b);
  });
  view.appendChild(grid);
}

/* لو النت قطع أو رجع والتطبيق واقف على الفيديوهات، الشاشة تتحدّث لوحدها */
window.addEventListener('online', function () {
  if (currentSection === 'videos') renderVideos();
});
/* يوتيوب بيبلّغ إن الفيديو مش هيتشغّل جوه التطبيق (منع التضمين أو الفيديو مش متاح) */
window.addEventListener('message', function (e) {
  if (!videoLayer) return;
  if (typeof e.origin !== 'string' || e.origin.indexOf('youtube') === -1) return;
  var d = e.data, s = '';
  try { s = typeof d === 'string' ? d : JSON.stringify(d); } catch (err) { s = ''; }
  if (s && s.indexOf('onError') !== -1) showVideoBlocked();
});

window.addEventListener('offline', function () {
  if (currentSection === 'videos') renderVideos();
});

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeVideo();
});

/* ---------------- دين ---------------- */
var DEEN_BASMALA = "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ";
var DEEN_NOTE = "كل آية ودعاء هنا مكتوب بنصه من المصدر، والمصدر مكتوب تحت كل حاجة. واللي محتاج تفصيل أو فيه كلام بين العلماء مكتوب عليه: تحتاج مراجعة شيخ.";

/* السور: النص من المصحف العثماني (مصحف المدينة)، والتلاوة بصوت مشاري العفاسي */
var DEEN_SURAHS = [
  { n: 1, name: "الفاتحة", ayahs: ["بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ", "ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ", "ٱلرَّحْمَٰنِ ٱلرَّحِيمِ", "مَٰلِكِ يَوْمِ ٱلدِّينِ", "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", "ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ", "صِرَٰطَ ٱلَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ ٱلْمَغْضُوبِ عَلَيْهِمْ وَلَا ٱلضَّآلِّينَ"] },
  { n: 103, name: "العصر", ayahs: ["وَٱلْعَصْرِ", "إِنَّ ٱلْإِنسَٰنَ لَفِى خُسْرٍ", "إِلَّا ٱلَّذِينَ ءَامَنُوا۟ وَعَمِلُوا۟ ٱلصَّٰلِحَٰتِ وَتَوَاصَوْا۟ بِٱلْحَقِّ وَتَوَاصَوْا۟ بِٱلصَّبْرِ"] },
  { n: 105, name: "الفيل", ayahs: ["أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَٰبِ ٱلْفِيلِ", "أَلَمْ يَجْعَلْ كَيْدَهُمْ فِى تَضْلِيلٍۢ", "وَأَرْسَلَ عَلَيْهِمْ طَيْرًا أَبَابِيلَ", "تَرْمِيهِم بِحِجَارَةٍۢ مِّن سِجِّيلٍۢ", "فَجَعَلَهُمْ كَعَصْفٍۢ مَّأْكُولٍۭ"] },
  { n: 106, name: "قريش", ayahs: ["لِإِيلَٰفِ قُرَيْشٍ", "إِۦلَٰفِهِمْ رِحْلَةَ ٱلشِّتَآءِ وَٱلصَّيْفِ", "فَلْيَعْبُدُوا۟ رَبَّ هَٰذَا ٱلْبَيْتِ", "ٱلَّذِىٓ أَطْعَمَهُم مِّن جُوعٍۢ وَءَامَنَهُم مِّنْ خَوْفٍۭ"] },
  { n: 107, name: "الماعون", ayahs: ["أَرَءَيْتَ ٱلَّذِى يُكَذِّبُ بِٱلدِّينِ", "فَذَٰلِكَ ٱلَّذِى يَدُعُّ ٱلْيَتِيمَ", "وَلَا يَحُضُّ عَلَىٰ طَعَامِ ٱلْمِسْكِينِ", "فَوَيْلٌۭ لِّلْمُصَلِّينَ", "ٱلَّذِينَ هُمْ عَن صَلَاتِهِمْ سَاهُونَ", "ٱلَّذِينَ هُمْ يُرَآءُونَ", "وَيَمْنَعُونَ ٱلْمَاعُونَ"] },
  { n: 108, name: "الكوثر", ayahs: ["إِنَّآ أَعْطَيْنَٰكَ ٱلْكَوْثَرَ", "فَصَلِّ لِرَبِّكَ وَٱنْحَرْ", "إِنَّ شَانِئَكَ هُوَ ٱلْأَبْتَرُ"] },
  { n: 109, name: "الكافرون", ayahs: ["قُلْ يَٰٓأَيُّهَا ٱلْكَٰفِرُونَ", "لَآ أَعْبُدُ مَا تَعْبُدُونَ", "وَلَآ أَنتُمْ عَٰبِدُونَ مَآ أَعْبُدُ", "وَلَآ أَنَا۠ عَابِدٌۭ مَّا عَبَدتُّمْ", "وَلَآ أَنتُمْ عَٰبِدُونَ مَآ أَعْبُدُ", "لَكُمْ دِينُكُمْ وَلِىَ دِينِ"] },
  { n: 110, name: "النصر", ayahs: ["إِذَا جَآءَ نَصْرُ ٱللَّهِ وَٱلْفَتْحُ", "وَرَأَيْتَ ٱلنَّاسَ يَدْخُلُونَ فِى دِينِ ٱللَّهِ أَفْوَاجًۭا", "فَسَبِّحْ بِحَمْدِ رَبِّكَ وَٱسْتَغْفِرْهُ ۚ إِنَّهُۥ كَانَ تَوَّابًۢا"] },
  { n: 111, name: "المسد", ayahs: ["تَبَّتْ يَدَآ أَبِى لَهَبٍۢ وَتَبَّ", "مَآ أَغْنَىٰ عَنْهُ مَالُهُۥ وَمَا كَسَبَ", "سَيَصْلَىٰ نَارًۭا ذَاتَ لَهَبٍۢ", "وَٱمْرَأَتُهُۥ حَمَّالَةَ ٱلْحَطَبِ", "فِى جِيدِهَا حَبْلٌۭ مِّن مَّسَدٍۭ"] },
  { n: 112, name: "الإخلاص", ayahs: ["قُلْ هُوَ ٱللَّهُ أَحَدٌ", "ٱللَّهُ ٱلصَّمَدُ", "لَمْ يَلِدْ وَلَمْ يُولَدْ", "وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌۢ"] },
  { n: 113, name: "الفلق", ayahs: ["قُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ", "مِن شَرِّ مَا خَلَقَ", "وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ", "وَمِن شَرِّ ٱلنَّفَّٰثَٰتِ فِى ٱلْعُقَدِ", "وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ"] },
  { n: 114, name: "الناس", ayahs: ["قُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ", "مَلِكِ ٱلنَّاسِ", "إِلَٰهِ ٱلنَّاسِ", "مِن شَرِّ ٱلْوَسْوَاسِ ٱلْخَنَّاسِ", "ٱلَّذِى يُوَسْوِسُ فِى صُدُورِ ٱلنَّاسِ", "مِنَ ٱلْجِنَّةِ وَٱلنَّاسِ"] },
];

var DEEN_TOPICS = [
  { id: "wudu", label: "الوضوء", color: "#26a69a", icon: "water" },
  { id: "salah", label: "الصلاة", color: "#5c6bc0", icon: "mosque" },
  { id: "videos", label: "فيديوهات", color: "#d81b60", icon: "play" },
  { id: "pillars", label: "أركان الإسلام", color: "#8d6e63", icon: "pillars" },
  { id: "surahs", label: "سور قصيرة", color: "#43a047", icon: "book" },
  { id: "duas", label: "أدعية وأذكار", color: "#fb8c00", icon: "hands" },
  { id: "adab", label: "آداب إسلامية", color: "#7e57c2", icon: "heart" },
];

var DEEN_PAGES = {
  "wudu": [
    { h: "الوضوء قبل الصلاة", verses: ["يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوٓا۟ إِذَا قُمْتُمْ إِلَى ٱلصَّلَوٰةِ فَٱغْسِلُوا۟ وُجُوهَكُمْ وَأَيْدِيَكُمْ إِلَى ٱلْمَرَافِقِ وَٱمْسَحُوا۟ بِرُءُوسِكُمْ وَأَرْجُلَكُمْ إِلَى ٱلْكَعْبَيْنِ …"], cite: "سورة المائدة ٦ — مصحف المدينة" },
    { h: "خطوات الوضوء", lines: ["نغسل الكفين ثلاث مرات.", "نتمضمض (ماء في الفم) ونستنشق (ماء في الأنف).", "نغسل الوجه ثلاث مرات.", "نغسل اليدين مع المرافق ثلاث مرات.", "نمسح الرأس بالماء مرة واحدة.", "نغسل الرجلين مع الكعبين ثلاث مرات.", "نقول دعاء بعد الوضوء."], numbered: true, cite: "صحيح البخاري ١٥٩ — وضوء عثمان بن عفان رضي الله عنه" },
    { h: "دعاء بعد الوضوء", verses: ["أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ"], cite: "سنن أبي داود ١٦٩، وصحيح مسلم ٢٣٤" },
    { h: "محتاج مراجعة شيخ", lines: ["حاجات زي مسح الأذنين، والتسمية قبل الوضوء، والمسح على الجوارب: المصادر اللي عندنا ساكتة عنها أو فيها كلام بين العلماء، فمش كتبناها هنا. اسأل شيخ."], sheikh: true },
  ],
  "salah": [
    { h: "الصلوات الخمس وعدد ركعاتها", lines: ["الفجر: ركعتين.", "الظهر: أربع ركعات.", "العصر: أربع ركعات.", "المغرب: ثلاث ركعات.", "العشاء: أربع ركعات.", "المجموع: سبعتاشر ركعة في اليوم."], cite: "ابن باز — حكم صلاة الفجر ووقتها (فتوى ١٧٤٦٤)" },
    { h: "مواقيت الصلاة", verses: ["أَقِمِ ٱلصَّلَوٰةَ لِدُلُوكِ ٱلشَّمْسِ إِلَىٰ غَسَقِ ٱلَّيْلِ وَقُرْءَانَ ٱلْفَجْرِ ۖ إِنَّ قُرْءَانَ ٱلْفَجْرِ كَانَ مَشْهُودًۭا"], lines: ["الفجر قبل ما تطلع الشمس، الظهر بعد ما الشمس تزول عن وسط السما، العصر بعد الظهر، المغرب بعد ما تغيب الشمس، والعشاء في الليل. المواعيد بالدقيقة بناخدها من أذان الجامع أو من تطبيق مواقيت الصلاة."], cite: "سورة الإسراء ٧٨" },
    { h: "كيف أصلي؟", lines: ["أتوضأ وأستقبل القبلة.", "أقول: الله أكبر.", "أقرأ الفاتحة، وأقرأ معاها سورة قصيرة أحفظها.", "أركع وأقول: سبحان ربي العظيم.", "أقوم من الركوع وأقول: سمع الله لمن حمده، ربنا ولك الحمد.", "أسجد سجدتين وأقول: سبحان ربي الأعلى، وبين السجدتين أقول: رب اغفر لي.", "بعد الركعة التانية أجلس وأقرأ التحيات (التشهد الأول)، وبعدها أقوم أكمل باقي الركعات.", "في آخر الصلاة أجلس وأقرأ التحيات وأصلي على النبي، وبعدها أسلم: السلام عليكم ورحمة الله، على اليمين وعلى الشمال."], numbered: true, cite: "ابن باز — صفة صلاة النبي صلى الله عليه وسلم (فتوى ١٢٣٨٨) وحكم صلاة الفجر ووقتها" },
    { h: "محتاج مراجعة شيخ", lines: ["السنن والنوافل، وأحكام السهو في الصلاة، وصلاة الجماعة: محتاجة تفصيل من شيخ أو من كتاب فقه."], sheikh: true },
  ],
  "pillars": [
    { h: "أركان الإسلام خمسة", verses: ["بُنِيَ الإِسْلَامُ عَلَى خَمْسٍ: شَهَادَةِ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللَّهِ، وَإِقَامِ الصَّلَاةِ، وَإِيتَاءِ الزَّكَاةِ، وَالْحَجِّ، وَصَوْمِ رَمَضَانَ"], cite: "صحيح البخاري ٨" },
    { h: "١. الشهادتان", lines: ["أشهد إن مفيش إله غير الله، وإن محمدًا رسول الله."], cite: "صحيح البخاري ٨" },
    { h: "٢. الصلاة", lines: ["خمس صلوات كل يوم، في أوقاتها."], cite: "صحيح البخاري ٨" },
    { h: "٣. الزكاة", lines: ["بنطلع جزء من فلوسنا للفقرا والمحتاجين."], cite: "صحيح البخاري ٨" },
    { h: "٤. الصوم", lines: ["بنصوم رمضان من الفجر للمغرب."], cite: "صحيح البخاري ٨" },
    { h: "٥. الحج", lines: ["بنروح مكة ونطوف بالكعبة، للي يقدر."], cite: "صحيح البخاري ٨" },
    { h: "محتاج مراجعة شيخ", lines: ["تفاصيل الزكاة (نصابها ومقدارها) وأحكام الحج خطوة خطوة: محتاجة شيخ."], sheikh: true },
  ],
  "duas": [
    { h: "قبل الأكل", verses: ["بِسْمِ اللَّهِ"], lines: ["وقال النبي صلى الله عليه وسلم: «يا غلامُ، سمِّ اللهَ، وكُلْ بيمينك، وكُلْ مما يليك»."], cite: "صحيح البخاري ٥٣٧٦" },
    { h: "بعد الأكل", verses: ["الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا الطَّعَامَ وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ"], cite: "سنن أبي داود ٤٠٢٣" },
    { h: "عند النوم", verses: ["بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا"], cite: "صحيح البخاري ٦٣٢٤" },
    { h: "عند الاستيقاظ", verses: ["الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ"], cite: "صحيح البخاري ٦٣٢٤" },
    { h: "عند الخروج من البيت", verses: ["بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ"], cite: "سنن أبي داود ٥٠٩٥" },
    { h: "بعد الوضوء", verses: ["أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ"], cite: "سنن أبي داود ١٦٩، وصحيح مسلم ٢٣٤" },
    { h: "دعاء نحبه", verses: ["اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى"], cite: "صحيح مسلم ٢٧٢١" },
    { h: "تسبيح خفيف على اللسان", verses: ["سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ"], cite: "صحيح البخاري ٦٤٠٦" },
    { h: "كنز من كنوز الجنة", verses: ["لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ"], cite: "صحيح البخاري ٦٣٨٤" },
    { h: "لما أحب أتعلم", verses: ["… وَقُل رَّبِّ زِدْنِى عِلْمًۭا"], cite: "سورة طه ١١٤" },
    { h: "دعاء لبابا وماما", verses: ["… وَقُل رَّبِّ ٱرْحَمْهُمَا كَمَا رَبَّيَانِى صَغِيرًۭا"], cite: "سورة الإسراء ٢٤" },
  ],
  "adab": [
    { h: "السلام", verses: ["وَإِذَا حُيِّيتُم بِتَحِيَّةٍۢ فَحَيُّوا۟ بِأَحْسَنَ مِنْهَآ أَوْ رُدُّوهَآ ۗ إِنَّ ٱللَّهَ كَانَ عَلَىٰ كُلِّ شَىْءٍ حَسِيبًا"], lines: ["نسلم ونقول: السلام عليكم ورحمة الله، والرد واجب.", "وقال النبي صلى الله عليه وسلم: «أفشوا السلام بينكم»."], cite: "سورة النساء ٨٦ — صحيح مسلم ٥٤" },
    { h: "الأكل", lines: ["نقول بسم الله قبل ما نأكل، ونأكل باليمين، ومن اللي قدامنا.", "وبعد الأكل نقول: الحمد لله."], cite: "صحيح البخاري ٥٣٧٦ — سنن أبي داود ٤٠٢٣" },
    { h: "بر الوالدين", verses: ["وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوٓا۟ إِلَّآ إِيَّاهُ وَبِٱلْوَٰلِدَيْنِ إِحْسَٰنًا ۚ إِمَّا يَبْلُغَنَّ عِندَكَ ٱلْكِبَرَ أَحَدُهُمَآ أَوْ كِلَاهُمَا فَلَا تَقُل لَّهُمَآ أُفٍّۢ وَلَا تَنْهَرْهُمَا وَقُل لَّهُمَا قَوْلًۭا كَرِيمًۭا", "وَٱخْفِضْ لَهُمَا جَنَاحَ ٱلذُّلِّ مِنَ ٱلرَّحْمَةِ وَقُل رَّبِّ ٱرْحَمْهُمَا كَمَا رَبَّيَانِى صَغِيرًۭا"], lines: ["بابا وماما تعبوا معانا، وربنا أمرنا نحسن إليهم ونقول لهم كلام حلو."], cite: "سورة الإسراء ٢٣-٢٤" },
    { h: "النظافة", lines: ["وقال النبي صلى الله عليه وسلم: «الطُّهُورُ شَطْرُ الإِيمَانِ»."], cite: "صحيح مسلم ٢٢٣" },
  ],
};

/* ---------------- أيقونات SVG (مش إيموجي) ---------------- */

var DEEN_ICONS = {
  crescent: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.6 14.6A8.6 8.6 0 1 1 9.9 3.1a7 7 0 0 0 10.7 11.5z"/></svg>',
  water: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c3.4 3.9 6 7.1 6 9.9a6 6 0 0 1-12 0C6 10.1 8.6 6.9 12 3z"/></svg>',
  mosque: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.6c2.3 2.1 3.5 3.6 3.5 5.4h-7c0-1.8 1.2-3.3 3.5-5.4z"/><path d="M5 21v-6.5a7 7 0 0 1 14 0V21"/><path d="M3 21h18"/><path d="M12 14v7"/></svg>',
  pillars: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21V8M12 21V8M19 21V8"/><path d="M3 21h18M3 8h18M3 8l9-4.5L21 8"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6.6C10.4 5.2 8.2 4.6 4.8 4.6v13.2c3.4 0 5.6.6 7.2 2 1.6-1.4 3.8-2 7.2-2V4.6c-3.4 0-5.6.6-7.2 2z"/><path d="M12 6.6v13.2"/></svg>',
  hands: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.2 21V9.4a1.9 1.9 0 0 1 3.8 0v3.1"/><path d="M15.8 21V9.4a1.9 1.9 0 0 0-3.8 0v3.1"/><path d="M5 12.4V16a5.6 5.6 0 0 0 5.6 5.6h2.8A5.6 5.6 0 0 0 19 16v-3.6"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.4S4.4 15.9 4.4 10.9A4.3 4.3 0 0 1 12 8a4.3 4.3 0 0 1 7.6 2.9c0 5-7.6 9.5-7.6 9.5z"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.2v13.6L19 12z"/></svg>',
  open: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6"/><path d="M20 4l-8.5 8.5"/><path d="M18 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/></svg>',
  photo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="15" rx="3"/><circle cx="8.6" cy="9.6" r="1.7"/><path d="M21 15.6l-4.4-4.4L6.8 19.4"/></svg>',
  camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8.2h2.9L8.4 6h7.2l1.5 2.2H20a1 1 0 0 1 1 1v8.6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.2a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.6" r="3.4"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3.4l2.7 5.5 6 .9-4.3 4.2 1 6-5.4-2.8-5.4 2.8 1-6L3.3 9.8l6-.9z"/></svg>',
  refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11.4A8 8 0 1 0 18.2 17"/><path d="M20.4 4.6v6.4h-6.4"/></svg>',
  game: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.6" y="7.4" width="18.8" height="9.2" rx="4.6"/><path d="M8 10.6v2.8M6.6 12h2.8"/><circle cx="16.2" cy="11.4" r="1"/><circle cx="18" cy="13.4" r="1"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>'
};

function deenIconSvg(name) {
  return '<span class="deen-svg">' + (DEEN_ICONS[name] || '') + '</span>';
}

/* ---------------- شاشات قسم دين ---------------- */

var deenView = 'menu';

function deenBackRow() {
  var row = el('div', 'deen-back-row');
  var b = el('button', 'tile hw-again deen-back');
  b.setAttribute('aria-label', 'رجوع لقسم دين');
  b.innerHTML = deenIconSvg('back') + '<span class="t-label">رجوع</span>';
  b.addEventListener('click', function () { tapSound(); renderDeen(); });
  row.appendChild(b);
  return row;
}

function renderDeen() {
  saveLast('deen');
  currentSection = 'deen';
  deenView = 'menu';
  setTitle('دين');
  soundBtn.hidden = true;
  stopAudio();
  clear();

  view.appendChild(el('div', 'deen-note', DEEN_NOTE));

  var grid = el('div', 'deen-menu');
  DEEN_TOPICS.forEach(function (t) {
    var b = el('button', 'deen-topic');
    b.style.background = t.color;
    b.setAttribute('aria-label', t.label);
    b.innerHTML = '<span class="dt-ic">' + (DEEN_ICONS[t.icon] || '') + '</span>' +
                  '<span class="dt-label">' + t.label + '</span>';
    b.addEventListener('click', function () {
      tapSound();
      if (t.id === 'surahs') renderDeenSurahs();
      else if (t.id === 'videos') renderDeenVideos();
      else renderDeenPage(t.id);
    });
    grid.appendChild(b);
  });
  view.appendChild(grid);
}

function deenCard(c) {
  var card = el('div', 'deen-card' + (c.sheikh ? ' deen-need' : ''));
  if (c.h) card.appendChild(el('div', 'deen-h', c.h));
  if (c.verses) {
    c.verses.forEach(function (v) {
      card.appendChild(el('div', 'deen-ayah', v));
    });
  }
  if (c.lines) {
    var box = el(c.numbered ? 'ol' : 'div', c.numbered ? 'deen-steps' : 'deen-lines');
    c.lines.forEach(function (t) {
      box.appendChild(el(c.numbered ? 'li' : 'div', 'deen-line', t));
    });
    card.appendChild(box);
  }
  if (c.cite) card.appendChild(el('div', 'deen-cite', 'المصدر: ' + c.cite));
  return card;
}

function renderDeenPage(id) {
  var topic = null;
  DEEN_TOPICS.forEach(function (t) { if (t.id === id) topic = t; });
  if (!topic || !DEEN_PAGES[id]) { renderDeen(); return; }

  saveLast('deen');
  currentSection = 'deen';
  deenView = id;
  setTitle(topic.label);
  soundBtn.hidden = true;
  stopAudio();
  clear();

  var wrap = el('div', 'deen-page');
  DEEN_PAGES[id].forEach(function (c) { wrap.appendChild(deenCard(c)); });
  view.appendChild(wrap);
  view.appendChild(deenBackRow());
}

/* ---------------- فيديوهات دين: الوضوء والصلاة ----------------
   فيديوهات كرتون من قنوات عربية معروفة. كل واحد اتأكدنا منه بـ oEmbed
   (العنوان واسم القناة)، والمدة اتأكدت من نتيجة البحث، والتضمين شغال.
   مفيش فيديو من حد تاني متحمّل جوه التطبيق: كلهم بيتفرجوا من يوتيوب نفسه. */

var DEEN_VIDEOS_NOTE = 'الفيديوهات دي بتاعة أصحابها على يوتيوب، ومحتاجة إنترنت؛ باقي التطبيق شغال من غير نت.';

var DEEN_VIDEO_GROUPS = [
  { id: 'wudu',  label: 'الوضوء', icon: 'water'  },
  { id: 'salah', label: 'الصلاة', icon: 'mosque' }
];

var DEEN_VIDEOS = [
  { g:'wudu', id:'y3Hd5srW_ak', ch:'Learn with Zakaria - تعلم مع زكريا', len:'٢:٢٧',
    title:'تعلم كيفية الوضوء للاطفال | تعليم الوضوء للاطفال بطريقة سهلة - كارتون تعليم الوضوء مع زكريا' },
  { g:'wudu', id:'5Abk7EU5EJI', ch:'Osratouna tv - قناة أسرتنا', len:'٢:٢٣',
    title:'تعلم كيفية الوضوء مع رامي | تعليم الوضوء للأطفال | شرح كيفية الوضوء بطريقة سهلة' },
  { g:'salah', id:'edL3W38ODd4', ch:'Learn with Zakaria - تعلم مع زكريا', len:'٧:٠٤',
    title:'تعلم كيفية الصلاة مع زكريا | تعليم الصلاة للاطفال بطريقة سهلة - كارتون تعليم الصلاة للاطفال' },
  { g:'salah', id:'Fm2RFyK3TEw', ch:'Osratouna tv - قناة أسرتنا', len:'١٠:٢٥',
    title:'تعلم كيفية الصلاة مع رامي | تعليم الصلاة للأطفال | شرح كيفية الصلاة الصحيحة' },
  { g:'salah', id:'L2F_myEd8ag', ch:'Learn with Zakaria - تعلم مع زكريا', len:'١٠:٤٥',
    title:'كيفية صلاة الظهر و العصر مع زكريا | تعليم الصلاة للاطفال بطريقة سهلة - المسلم الصغير' }
];

function deenVideoCard(v) {
  var b = el('button', 'video-card');
  b.setAttribute('aria-label', v.title + ' — ' + v.ch + ' — ' + v.len);
  b.innerHTML =
    '<span class="vc-thumb">' +
      '<img src="' + videoThumb(v.id) + '" alt="" width="480" height="360" loading="lazy">' +
      '<span class="vc-play" aria-hidden="true">' + DEEN_ICONS.play + '</span>' +
    '</span>' +
    '<span class="vc-text">' +
      '<span class="vc-title">' + v.title + '</span>' +
      '<span class="vc-ch">' + v.ch + ' · ' + v.len + '</span>' +
    '</span>';
  var img = b.querySelector('img');
  if (img) {
    img.addEventListener('error', function () {
      var th = b.querySelector('.vc-thumb');
      if (th) th.className += ' no-thumb';
    });
  }
  b.addEventListener('click', function () { tapSound(); openVideo(v); });
  return b;
}

function renderDeenVideos() {
  saveLast('deen');
  currentSection = 'deen';
  deenView = 'videos';
  setTitle('فيديوهات دين');
  soundBtn.hidden = true;
  stopAudio();
  clear();

  view.appendChild(el('div', 'deen-note dv-note', DEEN_VIDEOS_NOTE));

  if (navigator.onLine === false) {
    view.appendChild(videosOfflineBox());
    view.appendChild(deenBackRow());
    return;
  }

  DEEN_VIDEO_GROUPS.forEach(function (g) {
    var sec = el('section', 'dv-group');
    var h = el('div', 'dv-h');
    h.innerHTML = deenIconSvg(g.icon) + '<span>' + g.label + '</span>';
    sec.appendChild(h);

    var grid = el('div', 'video-grid dv-grid');
    DEEN_VIDEOS.forEach(function (v) {
      if (v.g === g.id) grid.appendChild(deenVideoCard(v));
    });
    sec.appendChild(grid);
    view.appendChild(sec);
  });

  view.appendChild(deenBackRow());
}

/* ---------------- سور قصيرة: تلاوة الشيخ وترديد الأطفال ---------------- */

/* التلاوة: المصحف المعلم — الشيخ محمد صديق المنشاوي والأطفال بيرددوا وراه.
   كل آية مقسومة ملفين: (a) الشيخ، (b) الأطفال. الاتنين من نفس التسجيل المنشور. */
var QURAN_BASE = 'audio/quran/';
var QURAN_POS_KEY = 'atfal:quranPos';
var QURAN_ATTRIB = 'تلاوة: الشيخ محمد صديق المنشاوي، والأطفال بيرددوا وراه — المصحف المعلم. المصدر: Quran.com';

var QICON = {
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.2v13.6L19 12z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6.4" y="5" width="4.2" height="14" rx="1.3"/><rect x="13.4" y="5" width="4.2" height="14" rx="1.3"/></svg>',
  repeat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16.5 3.5 20 7l-3.5 3.5"/><path d="M20 7H7.8A4.3 4.3 0 0 0 3.5 11.3"/><path d="M7.5 20.5 4 17l3.5-3.5"/><path d="M4 17h12.2a4.3 4.3 0 0 0 4.3-4.3"/></svg>',
  prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
  next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>'
};

var QURAN = {
  ch: 0, v: 1, mode: 'listen', gapSel: 'auto', loop: false,
  playing: false, phase: 'idle', audio: null,
  gapTimer: null, gapEndAt: 0, gapTotal: 0,
  beatTimer: null, ui: null
};

function qSurah(n) {
  var s = null;
  DEEN_SURAHS.forEach(function (x) { if (x.n === n) s = x; });
  return s;
}

function quranSaved() {
  try {
    var raw = localStorage.getItem(QURAN_POS_KEY);
    if (!raw) return null;
    var p = JSON.parse(raw);
    if (!p || !qSurah(p.ch)) return null;
    return p;
  } catch (e) { return null; }
}

function quranRemember(ch, v) {
  try { localStorage.setItem(QURAN_POS_KEY, JSON.stringify({ ch: ch, v: v })); } catch (e) {}
}

function qSrc(ch, v, part) {
  return QURAN_BASE + 's' + ch + '-v' + v + '-' + part + '.mp3';
}

function qClearTimers() {
  if (QURAN.gapTimer) { clearInterval(QURAN.gapTimer); QURAN.gapTimer = null; }
  if (QURAN.beatTimer) { clearTimeout(QURAN.beatTimer); QURAN.beatTimer = null; }
}

function qReleaseAudio() {
  if (QURAN.audio) {
    try {
      QURAN.audio.pause();
      QURAN.audio.removeAttribute('src');
      QURAN.audio.load();
    } catch (e) {}
    QURAN.audio = null;
  }
}

/* --- واجهة --- */

function qUi() {
  if (!QURAN.ui || !QURAN.ui.play || !document.body.contains(QURAN.ui.play)) return null;
  return QURAN.ui;
}

function qStatus(txt, kind) {
  var u = qUi();
  if (!u) return;
  u.statusTxt.textContent = txt;
  u.status.className = 'q-status' + (kind ? ' q-' + kind : '');
}

function qPaint() {
  var u = qUi();
  if (!u) return;
  u.play.innerHTML = QURAN.playing ? QICON.pause : QICON.play;
  u.play.setAttribute('aria-label', QURAN.playing ? 'وقّف الصوت' : 'شغّل الصوت');
  u.rep.className = 'q-btn q-rep' + (QURAN.loop ? ' q-on' : '');
  u.rep.setAttribute('aria-pressed', QURAN.loop ? 'true' : 'false');
  u.modeListen.className = 'q-mode' + (QURAN.mode === 'listen' ? ' q-on' : '');
  u.modeHifz.className = 'q-mode' + (QURAN.mode === 'hifz' ? ' q-on' : '');
  u.gaps.hidden = QURAN.mode !== 'hifz';
  for (var i = 0; i < u.gapChips.length; i++) {
    var g = u.gapChips[i];
    g.className = 'q-chip' + (String(QURAN.gapSel) === g.getAttribute('data-gap') ? ' q-on' : '');
  }
  if (u.list) {
    var rows = u.list.children;
    for (var j = 0; j < rows.length; j++) {
      if (j === QURAN.v - 1) rows[j].classList.add('q-now');
      else rows[j].classList.remove('q-now');
    }
  }
}

function qScrollToVerse() {
  var u = qUi();
  if (!u || !u.list) return;
  var row = u.list.children[QURAN.v - 1];
  if (row && row.scrollIntoView) {
    try { row.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { row.scrollIntoView(); }
  }
}

/* --- التشغيل --- */

function qPhase(part) {
  qClearTimers();
  qReleaseAudio();
  var s = qSurah(QURAN.ch);
  if (!s) return;
  var a = new Audio(qSrc(QURAN.ch, QURAN.v, part));
  a.preload = 'auto';
  QURAN.audio = a;
  QURAN.phase = part;
  QURAN.playing = true;
  qStatus('بيحضّر الصوت…', 'load');
  qPaint();

  a.addEventListener('playing', function () {
    if (QURAN.audio !== a) return;
    qStatus(part === 'a' ? 'الشيخ بيقرأ الآية ' + toArabicDigits(QURAN.v)
                         : 'الأطفال بيرددوا وراه', part);
    qPaint();
  });
  a.addEventListener('ended', function () {
    if (QURAN.audio !== a) return;
    qEnded();
  });
  a.addEventListener('error', function () {
    if (QURAN.audio !== a) return;
    QURAN.playing = false;
    qStatus('الصوت مش موجود على الجهاز — دوس تاني', 'warn');
    qPaint();
  });

  var p = a.play();
  if (p && typeof p.catch === 'function') {
    p.catch(function () {
      if (QURAN.audio !== a) return;
      QURAN.playing = false;
      qStatus('دوس على زرار التشغيل تسمع', 'warn');
      qPaint();
    });
  }
}

function qGapStart(ms) {
  QURAN.phase = 'gap';
  QURAN.gapEndAt = Date.now() + ms;
  QURAN.gapTotal = ms;
  qGapTick();
  QURAN.gapTimer = setInterval(qGapTick, 200);
}

function qGapTick() {
  var left = QURAN.gapEndAt - Date.now();
  if (left <= 0) {
    if (QURAN.gapTimer) { clearInterval(QURAN.gapTimer); QURAN.gapTimer = null; }
    if (QURAN.playing) qPhase('b');
    return;
  }
  qStatus('دورك تقولها… ' + toArabicDigits(Math.ceil(left / 1000)), 'gap');
}

function qGapMs(sheikhSec) {
  if (QURAN.gapSel === 'auto') {
    var ms = Math.round(sheikhSec * 1400);
    return Math.min(15000, Math.max(2500, ms));
  }
  return parseInt(QURAN.gapSel, 10) * 1000;
}

function qEnded() {
  if (!QURAN.playing) return;
  if (QURAN.phase === 'a') {
    var sec = QURAN.audio ? QURAN.audio.duration || 3 : 3;
    if (QURAN.mode === 'hifz') {
      qGapStart(qGapMs(sec));
    } else {
      QURAN.beatTimer = setTimeout(function () {
        QURAN.beatTimer = null;
        if (QURAN.playing) qPhase('b');
      }, 220);
    }
    return;
  }
  /* خلص كلام الأطفال */
  if (QURAN.loop) { qPhase('a'); return; }
  var s = qSurah(QURAN.ch);
  if (s && QURAN.v < s.ayahs.length) {
    QURAN.v++;
    quranRemember(QURAN.ch, QURAN.v);
    qPaint();
    qScrollToVerse();
    qPhase('a');
    return;
  }
  QURAN.playing = false;
  QURAN.phase = 'done';
  qStatus('خلصت السورة — برافو!', 'done');
  qPaint();
}

function quranStart(ch, v, autoplay) {
  var s = qSurah(ch);
  if (!s) return;
  QURAN.ch = ch;
  QURAN.v = Math.min(Math.max(1, v), s.ayahs.length);
  QURAN.phase = 'idle';
  QURAN.playing = false;
  qClearTimers();
  qReleaseAudio();
  quranRemember(ch, QURAN.v);
  qPaint();
  qScrollToVerse();
  if (autoplay) qPhase('a');
  else qStatus('دوس على التشغيل تسمع الآية', 'idle');
}

function quranToggle() {
  initAudio();
  if (QURAN.playing) {
    /* إيقاف مؤقت: بيسيب المكان زي ما هو */
    if (QURAN.phase === 'gap') {
      QURAN.gapTotal = Math.max(0, QURAN.gapEndAt - Date.now());
      if (QURAN.gapTimer) { clearInterval(QURAN.gapTimer); QURAN.gapTimer = null; }
      QURAN.playing = false;
      qStatus('وقفنا — دوس تاني تكمل', 'idle');
    } else if (QURAN.audio) {
      try { QURAN.audio.pause(); } catch (e) {}
      QURAN.playing = false;
      qStatus('وقفنا — دوس تاني تكمل', 'idle');
    } else {
      QURAN.playing = false;
      qStatus('دوس على التشغيل تسمع الآية', 'idle');
    }
    qPaint();
    return;
  }
  /* تشغيل / إكمال من نفس المكان */
  if (QURAN.phase === 'gap') {
    QURAN.playing = true;
    qGapStart(Math.max(300, QURAN.gapTotal || 2000));
    qPaint();
    return;
  }
  if (QURAN.audio && QURAN.phase !== 'done' && QURAN.phase !== 'idle') {
    QURAN.playing = true;
    var a = QURAN.audio;
    var p = a.play();
    if (p && typeof p.catch === 'function') {
      p.catch(function () { qPhase(QURAN.phase === 'b' ? 'b' : 'a'); });
    }
    qPaint();
    return;
  }
  qPhase('a');
}

function quranStep(dir) {
  var s = qSurah(QURAN.ch);
  if (!s) return;
  var was = QURAN.playing;
  var v = QURAN.v + dir;
  if (v < 1) v = 1;
  if (v > s.ayahs.length) v = s.ayahs.length;
  quranStart(QURAN.ch, v, was);
}

function quranStop() {
  qClearTimers();
  qReleaseAudio();
  QURAN.playing = false;
  QURAN.phase = 'idle';
}

/* --- الشاشات --- */

function renderDeenSurahs() {
  saveLast('deen');
  currentSection = 'deen';
  deenView = 'surahs';
  setTitle('سور قصيرة');
  soundBtn.hidden = true;
  stopAudio();
  clear();

  view.appendChild(el('div', 'deen-note',
    'دوس على السورة. الشيخ بيقرأ الآية، وبعدها الأطفال بيرددوا وراها — وتقدر توقف وتكمّل في أي وقت.'));

  var saved = quranSaved();
  if (saved) {
    var sm = qSurah(saved.ch);
    var resume = el('button', 'q-resume');
    resume.innerHTML = QICON.play + '<span>كمّل من سورة ' + sm.name + ' — آية ' + toArabicDigits(saved.v) + '</span>';
    resume.addEventListener('click', function () {
      tapSound();
      renderQuranSurah(saved.ch, saved.v);
    });
    view.appendChild(resume);
  }

  var wrap = el('div', 'deen-page q-surahs');
  DEEN_SURAHS.forEach(function (s) {
    var b = el('button', 'q-surah');
    b.setAttribute('aria-label', 'سورة ' + s.name);
    var txt = el('span', 'q-surah-txt');
    txt.appendChild(el('span', 'q-surah-name', s.name));
    txt.appendChild(el('span', 'q-surah-meta', toArabicDigits(s.ayahs.length) + ' آيات'));
    b.appendChild(txt);
    b.appendChild(el('span', 'q-surah-ic', QICON.play));
    b.addEventListener('click', function () {
      tapSound();
      renderQuranSurah(s.n, 1);
    });
    wrap.appendChild(b);
  });
  view.appendChild(wrap);
  view.appendChild(deenBackRow());
}

function renderQuranSurah(n, startVerse) {
  var s = qSurah(n);
  if (!s) { renderDeenSurahs(); return; }
  saveLast('deen');
  currentSection = 'deen';
  deenView = 'surah';
  setTitle(s.name);
  soundBtn.hidden = true;
  stopAudio();
  clear();

  var wrap = el('div', 'deen-page quran-page');

  var head = el('div', 'q-head');
  head.appendChild(el('div', 'q-head-name', 'سورة ' + s.name));
  head.appendChild(el('div', 'q-head-sub', QURAN_ATTRIB));
  wrap.appendChild(head);

  var list = el('div', 'q-list');
  s.ayahs.forEach(function (a, i) {
    var row = el('div', 'q-ayah');
    row.appendChild(el('div', 'q-ayah-text', a));
    row.appendChild(el('span', 'q-aynum', toArabicDigits(i + 1)));
    row.addEventListener('click', function () {
      tapSound();
      quranStart(n, i + 1, true);
    });
    list.appendChild(row);
  });
  wrap.appendChild(list);

  /* شريط التشغيل */
  var bar = el('div', 'q-player');

  var modes = el('div', 'q-modes');
  var mListen = el('button', 'q-mode', 'سماع');
  var mHifz = el('button', 'q-mode', 'تحفيظ');
  mListen.addEventListener('click', function () { tapSound(); QURAN.mode = 'listen'; qPaint(); });
  mHifz.addEventListener('click', function () { tapSound(); QURAN.mode = 'hifz'; qPaint(); });
  modes.appendChild(mListen);
  modes.appendChild(mHifz);
  bar.appendChild(modes);

  var status = el('div', 'q-status');
  var statusTxt = el('span', 'q-status-txt', '');
  status.appendChild(el('span', 'q-dot'));
  status.appendChild(statusTxt);
  bar.appendChild(status);

  var ctrl = el('div', 'q-controls');
  var prev = el('button', 'q-btn q-prev');
  prev.innerHTML = QICON.prev;
  prev.setAttribute('aria-label', 'الآية اللي قبلها');
  var play = el('button', 'q-btn q-play');
  play.innerHTML = QICON.play;
  play.setAttribute('aria-label', 'شغّل الصوت');
  var rep = el('button', 'q-btn q-rep');
  rep.innerHTML = QICON.repeat;
  rep.setAttribute('aria-label', 'كرّر الآية');
  var next = el('button', 'q-btn q-next');
  next.innerHTML = QICON.next;
  next.setAttribute('aria-label', 'الآية اللي بعدها');

  prev.addEventListener('click', function () { tapSound(); quranStep(-1); });
  next.addEventListener('click', function () { tapSound(); quranStep(1); });
  play.addEventListener('click', function () { tapSound(); quranToggle(); });
  rep.addEventListener('click', function () {
    tapSound();
    QURAN.loop = !QURAN.loop;
    qPaint();
  });

  ctrl.appendChild(prev);
  ctrl.appendChild(play);
  ctrl.appendChild(rep);
  ctrl.appendChild(next);
  bar.appendChild(ctrl);

  var gaps = el('div', 'q-gaps');
  var gapChips = [];
  [['auto', 'زي مدة الآية'], ['3', '٣ ثوانٍ'], ['6', '٦ ثوانٍ'], ['10', '١٠ ثوانٍ']].forEach(function (g) {
    var c = el('button', 'q-chip', g[1]);
    c.setAttribute('data-gap', g[0]);
    c.addEventListener('click', function () { tapSound(); QURAN.gapSel = g[0]; qPaint(); });
    gapChips.push(c);
    gaps.appendChild(c);
  });
  bar.appendChild(gaps);
  wrap.appendChild(bar);

  view.appendChild(wrap);
  view.appendChild(deenBackRow());

  QURAN.ui = {
    list: list, play: play, rep: rep, status: status, statusTxt: statusTxt,
    modeListen: mListen, modeHifz: mHifz, gaps: gaps, gapChips: gapChips
  };

  quranStart(n, startVerse || 1, false);
  if (startVerse && startVerse > 1) qScrollToVerse();
}

/* ---------------- صوري: صور الطفل وألعابه ----------------
   الصور بتتخزن على الجهاز بس (IndexedDB)، ومش بتترفع لأي مكان.
   بنحفظ نسخة مصغّرة (أقصى طول ٩٠٠ بكسل) عشان حجم التطبيق يفضل معقول،
   والصورة الأصلية في الجاليري مش بنلمسها. */

var PHOTO_DB_NAME  = 'baraem-photos';
var PHOTO_STORE    = 'photos';
var PHOTO_MAX_SIDE = 900;    /* أقصى طول للنسخة المتخزنة */
var PHOTO_QUALITY  = 0.82;
var PHOTO_LIMIT    = 40;     /* أقصى عدد صور */
var PHOTO_MEM_PAIRS    = 4;  /* زي لعبة الذاكرة العادية: ٤ أزواج */
var PHOTO_FIND_ROUNDS  = 5;  /* زي لعبة الأشكال والألوان: ٥ أسئلة */
var PHOTO_FIND_CHOICES = 3;
var PHOTO_MEM_MIN  = 2;
var PHOTO_FIND_MIN = 3;

var PHOTOS_NOTE = 'الصور دي متخزنة على الجهاز بس، ومش بتترفع لأي مكان.';

/* كلام التشجيع هنا من غير إيموجي، والأصوات هي نفس أصوات باقي الألعاب */
var PHOTO_PRAISE = ['برافو!', 'شاطر!', 'تمام كده!', 'حلو أوي!', 'أنت بطل!'];
var photoState = { loaded:false, view:'menu', items:[], busy:false };
var photoMem  = { stars:0, open:[], locked:false, left:0 };
var photoFind = { idx:0, stars:0, locked:false, rounds:[] };

function photoStarsHtml(n) {
  return '<span class="pstar">' + DEEN_ICONS.star + '</span> ' + toArabicDigits(n);
}

/* ---------- التخزين على الجهاز ---------- */

function photoDb() {
  return new Promise(function (resolve, reject) {
    if (!window.indexedDB) { reject(new Error('no-idb')); return; }
    var req = window.indexedDB.open(PHOTO_DB_NAME, 1);
    req.onupgradeneeded = function () {
      var db = req.result;
      if (!db.objectStoreNames.contains(PHOTO_STORE)) {
        db.createObjectStore(PHOTO_STORE, { keyPath: 'id' });
      }
    };
    req.onsuccess = function () { resolve(req.result); };
    req.onerror = function () { reject(req.error || new Error('db')); };
  });
}

function photoAll() {
  return photoDb().then(function (db) {
    return new Promise(function (resolve, reject) {
      var out = [];
      var tx = db.transaction(PHOTO_STORE, 'readonly');
      var req = tx.objectStore(PHOTO_STORE).openCursor();
      req.onsuccess = function () {
        var cur = req.result;
        if (cur) { out.push(cur.value); cur.continue(); }
        else { try { db.close(); } catch (e) {} resolve(out); }
      };
      req.onerror = function () { try { db.close(); } catch (e) {} reject(req.error); };
    });
  });
}

function photoPut(rec) {
  return photoDb().then(function (db) {
    return new Promise(function (resolve, reject) {
      var tx = db.transaction(PHOTO_STORE, 'readwrite');
      tx.objectStore(PHOTO_STORE).put(rec);
      tx.oncomplete = function () { try { db.close(); } catch (e) {} resolve(rec.id); };
      tx.onerror = function () { try { db.close(); } catch (e) {} reject(tx.error); };
    });
  });
}

function photoDel(id) {
  return photoDb().then(function (db) {
    return new Promise(function (resolve, reject) {
      var tx = db.transaction(PHOTO_STORE, 'readwrite');
      tx.objectStore(PHOTO_STORE).delete(id);
      tx.oncomplete = function () { try { db.close(); } catch (e) {} resolve(true); };
      tx.onerror = function () { try { db.close(); } catch (e) {} reject(tx.error); };
    });
  });
}

function photoLoad() {
  if (photoState.loaded) return Promise.resolve(photoState.items);
  return photoAll().then(function (items) {
    items.sort(function (a, b) { return a.addedAt - b.addedAt; });
    photoState.items = items;
    photoState.loaded = true;
    return items;
  }).catch(function () {
    photoState.items = [];
    photoState.loaded = true;
    return [];
  });
}

/* ---------- اختيار الصور من الجاليري ---------- */

var photoInput = null;

function photoPicker() {
  if (!photoInput) {
    photoInput = document.createElement('input');
    photoInput.type = 'file';
    photoInput.accept = 'image/*';
    photoInput.multiple = true;
    photoInput.setAttribute('aria-hidden', 'true');
    photoInput.style.position = 'fixed';
    photoInput.style.left = '-9999px';
    photoInput.addEventListener('change', function () {
      var files = [].slice.call(photoInput.files || []);
      photoInput.value = '';
      if (files.length) photoImport(files);
    });
    document.body.appendChild(photoInput);
  }
  return photoInput;
}

function photoPick() {
  photoPicker().click();
}

/* بنصغّر الصورة على كانفس وبنحفظ JPEG. الأصل مش بيتغير. */
function photoShrink(file) {
  return new Promise(function (resolve, reject) {
    var url = URL.createObjectURL(file);
    var img = new Image();
    var done = false;
    function finish(fn, arg) {
      if (done) return;
      done = true;
      try { URL.revokeObjectURL(url); } catch (e) {}
      fn(arg);
    }
    img.onload = function () {
      try {
        var w = img.naturalWidth || img.width;
        var h = img.naturalHeight || img.height;
        if (!w || !h) { finish(reject, new Error('size')); return; }
        var scale = Math.min(1, PHOTO_MAX_SIDE / Math.max(w, h));
        var cw = Math.max(1, Math.round(w * scale));
        var ch = Math.max(1, Math.round(h * scale));
        var c = document.createElement('canvas');
        c.width = cw;
        c.height = ch;
        c.getContext('2d').drawImage(img, 0, 0, cw, ch);
        finish(resolve, { src: c.toDataURL('image/jpeg', PHOTO_QUALITY), w: cw, h: ch });
      } catch (e) { finish(reject, e); }
    };
    img.onerror = function () { finish(reject, new Error('load')); };
    img.src = url;
  });
}

function photoImport(files) {
  if (photoState.busy) return;
  photoState.busy = true;
  tapSound();

  var room = Math.max(0, PHOTO_LIMIT - photoState.items.length);
  var list = files.slice(0, room);
  var skipped = files.length - list.length;

  if (!list.length) {
    photoState.busy = false;
    photoFlash('وصلت للحد الأقصى (' + toArabicDigits(PHOTO_LIMIT) + ' صورة). امسح صورة عشان تضيف غيرها.');
    return;
  }

  photoFlash('بنجهّز ' + toArabicDigits(list.length) + ' صورة…');

  var added = 0, failed = 0;
  var chain = Promise.resolve();
  list.forEach(function (file) {
    chain = chain.then(function () {
      return photoShrink(file).then(function (small) {
        var rec = {
          id: 'p' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8),
          src: small.src,
          w: small.w,
          h: small.h,
          addedAt: Date.now()
        };
        return photoPut(rec).then(function () {
          added++;
          photoState.items.push(rec);
        });
      }).catch(function () { failed++; });
    });
  });

  chain.then(function () {
    photoState.items.sort(function (a, b) { return a.addedAt - b.addedAt; });
    photoState.busy = false;
    var msg = 'ضفنا ' + toArabicDigits(added) + ' صورة';
    if (failed) msg += '، و' + toArabicDigits(failed) + ' مش عرفنا نقراها';
    if (skipped > 0) msg += '، وفيه ' + toArabicDigits(skipped) + ' زيادة عن الحد';
    renderPhotos();
    photoFlash(msg);
  });
}

function photoFlash(msg) {
  var box = document.getElementById('photoFlash');
  if (!box) return;
  box.textContent = msg;
  box.hidden = false;
}

/* ---------- الشاشة الرئيسية للصور ---------- */

function renderPhotos() {
  saveLast('photos');
  currentSection = 'photos';
  photoState.view = 'menu';
  setTitle('صوري');
  soundBtn.hidden = true;
  stopAudio();
  clear();

  view.appendChild(el('div', 'photo-note', PHOTOS_NOTE));

  var flash = el('div', 'photo-flash', '');
  flash.id = 'photoFlash';
  flash.hidden = true;
  view.appendChild(flash);

  var holder = el('div', 'photo-holder');
  holder.id = 'photoHolder';
  view.appendChild(holder);

  /* لو التخزين اتأخر أو وقف، بنرسم برضه باللي عندنا بدل ما الشاشة تفضل فاضية */
  var painted = false;
  function paintMenu() {
    if (painted) return;
    painted = true;
    if (currentSection !== 'photos' || photoState.view !== 'menu') return;
    photoPaintMenu(holder);
  }
  photoLoad().then(paintMenu).catch(paintMenu);
  setTimeout(paintMenu, 1500);
}

function photoPaintMenu(holder) {
  holder.innerHTML = '';

  if (!photoState.items.length) {
    holder.appendChild(photoEmptyBox());
    return;
  }

  var games = el('div', 'photo-games');
  games.appendChild(photoGameTile('memory', 'لعبة الذاكرة', 'camera', PHOTO_MEM_MIN,
    'لاقي كل صورتين زي بعض'));
  games.appendChild(photoGameTile('find', 'فين الصورة', 'photo', PHOTO_FIND_MIN,
    'دوس على الصورة اللي فوق'));
  holder.appendChild(games);

  var head = el('div', 'photo-head');
  head.appendChild(el('span', 'ph-count', 'صوري (' + toArabicDigits(photoState.items.length) + ')'));
  head.appendChild(photoAddButton('أضف صور'));
  holder.appendChild(head);

  var grid = el('div', 'photo-grid');
  photoState.items.forEach(function (p) { grid.appendChild(photoThumb(p)); });
  holder.appendChild(grid);

  if (photoState.items.length >= PHOTO_LIMIT) {
    holder.appendChild(el('div', 'photo-hint',
      'وصلت للحد الأقصى (' + toArabicDigits(PHOTO_LIMIT) + ' صورة). امسح صورة عشان تضيف غيرها.'));
  }
}

function photoAddButton(label) {
  var b = el('button', 'photo-add');
  b.setAttribute('aria-label', label);
  b.innerHTML = deenIconSvg('plus') + '<span>' + label + '</span>';
  b.addEventListener('click', function () { tapSound(); photoPick(); });
  return b;
}

function photoGameTile(id, label, icon, need, hint) {
  var enough = photoState.items.length >= need;
  var b = el('button', 'photo-game' + (enough ? '' : ' need'));
  b.setAttribute('aria-label', label);
  b.innerHTML =
    '<span class="pg-ic">' + deenIconSvg(icon) + '</span>' +
    '<span class="pg-label">' + label + '</span>' +
    '<span class="pg-hint">' +
      (enough ? hint : 'محتاج ' + toArabicDigits(need) + ' صور على الأقل') +
    '</span>';
  b.addEventListener('click', function () {
    tapSound();
    if (!enough) { renderPhotoNeed(id); return; }
    if (id === 'memory') renderPhotoMemory();
    else renderPhotoFind();
  });
  return b;
}

function photoThumb(p) {
  var box = el('div', 'photo-thumb');
  var img = document.createElement('img');
  img.src = p.src;
  img.alt = '';
  img.loading = 'lazy';
  box.appendChild(img);

  var del = el('button', 'photo-del');
  del.setAttribute('aria-label', 'امسح الصورة');
  del.innerHTML = DEEN_ICONS.trash;
  del.addEventListener('click', function (ev) {
    if (ev && ev.stopPropagation) ev.stopPropagation();
    tapSound();
    var ok = true;
    try { ok = window.confirm('نمسح الصورة دي من التطبيق؟ الصورة الأصلية في الجاليري مش بتتأثر.'); } catch (e) { ok = true; }
    if (!ok) return;
    photoDel(p.id).then(function () {
      photoState.items = photoState.items.filter(function (x) { return x.id !== p.id; });
      renderPhotos();
    }).catch(function () { photoFlash('مش عرفنا نمسح الصورة. جرّب تاني.'); });
  });
  box.appendChild(del);
  return box;
}

function photoEmptyBox() {
  var box = el('div', 'photo-empty');
  box.innerHTML =
    '<div class="pe-ic">' + deenIconSvg('photo') + '</div>' +
    '<div class="pe-title">لسه مفيش صور</div>' +
    '<div class="pe-text">دوس «أضف صور» واختار صور ابنك من الجاليري.</div>';
  box.appendChild(photoAddButton('أضف صور'));
  return box;
}

function photosBackRow() {
  var row = el('div', 'deen-back-row');
  var b = el('button', 'tile hw-again deen-back');
  b.setAttribute('aria-label', 'رجوع لصوري');
  b.innerHTML = deenIconSvg('back') + '<span class="t-label">رجوع</span>';
  b.addEventListener('click', function () { tapSound(); renderPhotos(); });
  row.appendChild(b);
  return row;
}

function renderPhotoNeed(id) {
  photoState.view = 'need';
  setTitle('صوري');
  soundBtn.hidden = true;
  stopAudio();
  clear();

  var need = id === 'memory' ? PHOTO_MEM_MIN : PHOTO_FIND_MIN;
  var have = photoState.items.length;
  var box = el('div', 'photo-empty');
  box.innerHTML =
    '<div class="pe-ic">' + deenIconSvg(id === 'memory' ? 'camera' : 'photo') + '</div>' +
    '<div class="pe-title">' + (id === 'memory' ? 'لعبة الذاكرة' : 'فين الصورة') + '</div>' +
    '<div class="pe-text">اللعبة دي محتاجة ' + toArabicDigits(need) + ' صور على الأقل، وعندك ' +
      toArabicDigits(have) + '.</div>';
  box.appendChild(photoAddButton('أضف صور'));
  view.appendChild(box);
  view.appendChild(photosBackRow());
}

/* ---------- لعبة الذاكرة بصوره ---------- */

function renderPhotoMemory() {
  saveLast('photos');
  currentSection = 'photos';
  photoState.view = 'memory';
  setTitle('لعبة الذاكرة');
  soundBtn.hidden = true;
  stopAudio();
  clear();
  preloadClips(['say-yalla', 'say-bravo', 'say-shater', 'say-tamam', 'say-helw', 'say-batal']);

  var head = el('div', 'game-head');
  var q = el('div', 'question', 'قلّب الكروت وطلّع أزواج الصور');
  q.id = 'question';
  var stars = el('div', 'stars', photoStarsHtml(0));
  stars.id = 'stars';
  head.appendChild(q);
  head.appendChild(stars);
  view.appendChild(head);

  var board = el('div', 'mem-board');
  board.id = 'memBoard';
  view.appendChild(board);

  var praise = el('div', 'praise', '');
  praise.id = 'praise';
  view.appendChild(praise);

  view.appendChild(photosBackRow());

  playClip('say-yalla');
  setTimeout(function () {
    if (photoState.view === 'memory' && currentSection === 'photos') photoMemoryBoard();
  }, 900);
}

function photoMemoryBoard() {
  photoMem.stars = 0;
  photoMem.open = [];
  photoMem.locked = false;

  var board = document.getElementById('memBoard');
  if (!board) return;
  board.classList.remove('done');
  board.innerHTML = '';

  var praise = document.getElementById('praise');
  if (praise) praise.textContent = '';

  var starEl = document.getElementById('stars');
  if (starEl) starEl.innerHTML = photoStarsHtml(0);

  var pairs = Math.min(PHOTO_MEM_PAIRS, photoState.items.length);
  photoMem.left = pairs;

  var picks = shuffle(photoState.items).slice(0, pairs);
  var deck = [];
  picks.forEach(function (p) {
    deck.push({ key: p.id, photo: p });
    deck.push({ key: p.id, photo: p });
  });
  deck = shuffle(deck);

  deck.forEach(function (c) {
    var b = el('button', 'mem-card');
    b.setAttribute('data-key', c.key);
    b.setAttribute('aria-label', 'كارت مقلوب');
    b.innerHTML = '<span class="mem-inner">' +
                    '<span class="mem-back" aria-hidden="true">' + DEEN_ICONS.camera + '</span>' +
                    '<span class="mem-face mem-photo" aria-hidden="true">' +
                      '<img src="' + c.photo.src + '" alt="">' +
                    '</span>' +
                  '</span>';
    b.addEventListener('click', function () { photoTapMem(b, c); });
    board.appendChild(b);
  });
}

function photoTapMem(btn, card) {
  if (photoMem.locked) return;
  if (btn.className.indexOf('up') !== -1) return;
  if (btn.className.indexOf('matched') !== -1) return;

  btn.className += ' up';
  tapSound();
  var praise = document.getElementById('praise');
  if (!photoMem.open.length && praise) praise.textContent = '';
  photoMem.open.push({ btn: btn, card: card });

  if (photoMem.open.length < 2) return;

  var a = photoMem.open[0];
  var b = photoMem.open[1];
  photoMem.open = [];

  if (a.card.key === b.card.key) {
    a.btn.className += ' matched';
    b.btn.className += ' matched';
    photoMem.stars++;
    photoMem.left--;

    var starEl = document.getElementById('stars');
    if (starEl) starEl.innerHTML = photoStarsHtml(photoMem.stars);

    happySound();
    var pi = randomInt(PHOTO_PRAISE.length);
    playClip(PRAISE_CLIPS[pi]);
    if (praise) praise.textContent = PHOTO_PRAISE[pi];

    if (photoMem.left <= 0) {
      photoMem.locked = true;
      var board = document.getElementById('memBoard');
      if (board) board.className += ' done';
      setTimeout(function () {
        if (photoState.view === 'memory' && currentSection === 'photos') photoMemDone();
      }, 1500);
    }
    return;
  }

  photoMem.locked = true;
  a.btn.className += ' miss';
  b.btn.className += ' miss';
  softWrongSound();
  if (praise) praise.textContent = 'جرّب تاني';

  setTimeout(function () {
    removeCls(a.btn, 'up');
    removeCls(a.btn, 'miss');
    removeCls(b.btn, 'up');
    removeCls(b.btn, 'miss');
    a.btn.setAttribute('aria-label', 'كارت مقلوب');
    b.btn.setAttribute('aria-label', 'كارت مقلوب');
    photoMem.locked = false;
    var p = document.getElementById('praise');
    if (p) p.textContent = '';
  }, 950);
}

function photoMemDone() {
  happySound();
  playClip('say-bravo');
  photoDone({
    title: 'شاطر! طلّعت كل أزواج الصور',
    stars: photoMem.stars,
    total: Math.min(PHOTO_MEM_PAIRS, photoState.items.length),
    onAgain: renderPhotoMemory
  });
}

/* ---------- فين الصورة ---------- */

function photoFindBuildRounds() {
  var rounds = [];
  for (var i = 0; i < PHOTO_FIND_ROUNDS; i++) {
    var t = pickOne(photoState.items);
    var others = pickMany(photoState.items.filter(function (p) { return p.id !== t.id; }),
                          PHOTO_FIND_CHOICES - 1);
    rounds.push({
      target: t,
      choices: shuffle([{ key: t.id, photo: t }].concat(others.map(function (p) {
        return { key: p.id, photo: p };
      })))
    });
  }
  return rounds;
}

function renderPhotoFind() {
  saveLast('photos');
  currentSection = 'photos';
  photoState.view = 'find';
  setTitle('فين الصورة');
  soundBtn.hidden = true;
  stopAudio();
  clear();
  preloadClips(['say-yalla', 'say-bravo', 'say-shater', 'say-tamam', 'say-helw', 'say-batal', 'say-garreb']);

  photoFind.idx = 0;
  photoFind.stars = 0;
  photoFind.locked = false;
  photoFind.rounds = photoFindBuildRounds();

  var head = el('div', 'game-head');
  var q = el('div', 'question', '');
  q.id = 'question';
  var stars = el('div', 'stars', photoStarsHtml(0));
  stars.id = 'stars';
  head.appendChild(q);
  head.appendChild(stars);
  view.appendChild(head);

  var target = el('div', 'find-target');
  target.id = 'findTarget';
  view.appendChild(target);

  var grid = el('div', 'game-grid find-grid');
  grid.id = 'findGrid';
  view.appendChild(grid);

  var praise = el('div', 'praise', '');
  praise.id = 'praise';
  view.appendChild(praise);

  view.appendChild(photosBackRow());

  photoFindRound(['say-yalla']);
}

function photoFindRound(introClips) {
  var r = photoFind.rounds[photoFind.idx];
  if (!r) { photoFindFinish(); return; }
  photoFind.locked = false;

  var praise = document.getElementById('praise');
  if (praise) praise.textContent = '';

  var starEl = document.getElementById('stars');
  if (starEl) starEl.innerHTML = photoStarsHtml(photoFind.stars);

  var qEl = document.getElementById('question');
  if (qEl) {
    qEl.innerHTML = '<span class="q-text">فين الصورة دي؟</span>' +
                    '<span class="q-step">' + toArabicDigits(photoFind.idx + 1) +
                    ' من ' + toArabicDigits(PHOTO_FIND_ROUNDS) + '</span>';
  }

  var target = document.getElementById('findTarget');
  if (target) {
    target.innerHTML = '<img src="' + r.target.src + '" alt="">';
  }

  var grid = document.getElementById('findGrid');
  if (!grid) return;
  grid.innerHTML = '';
  r.choices.forEach(function (c) {
    var b = el('button', 'game-card find-card');
    b.setAttribute('data-key', c.key);
    b.setAttribute('aria-label', 'صورة');
    b.innerHTML = '<img src="' + c.photo.src + '" alt="">';
    b.addEventListener('click', function () { photoFindAnswer(b, c, r); });
    grid.appendChild(b);
  });

  var seq = (introClips || []).concat(['say-hw-next']);
  setTimeout(function () {
    if (photoState.view === 'find' && currentSection === 'photos') playSequence(seq);
  }, 220);
}

function photoFindAnswer(btn, choice, round) {
  if (photoFind.locked) return;
  var praise = document.getElementById('praise');

  if (choice.key === round.target.id) {
    photoFind.locked = true;
    btn.classList.add('correct');
    photoFind.stars++;

    var starEl = document.getElementById('stars');
    if (starEl) starEl.innerHTML = photoStarsHtml(photoFind.stars);

    var pi = randomInt(PRAISE.length);
    if (praise) praise.textContent = PRAISE[pi];
    happySound();
    playClip(PRAISE_CLIPS[pi]);

    var last = photoFind.idx >= photoFind.rounds.length - 1;
    setTimeout(function () {
      if (photoState.view !== 'find' || currentSection !== 'photos') return;
      if (last) { photoFindFinish(); return; }
      photoFind.idx++;
      photoFindRound(['say-hw-next']);
    }, 1900);
  } else {
    removeCls(btn, 'wrong');
    void btn.offsetWidth;
    btn.className += ' wrong';
    setTimeout(function () { removeCls(btn, 'wrong'); }, 600);
    softWrongSound();
    if (praise) praise.textContent = 'جرّب تاني';
    playClip('say-garreb');
  }
}

function photoFindFinish() {
  happySound();
  playClip('say-bravo');
  photoDone({
    title: 'شاطر! لقيت كل الصور',
    stars: photoFind.stars,
    total: PHOTO_FIND_ROUNDS,
    onAgain: renderPhotoFind
  });
}

/* شاشة الخلاص: نفس شكل brainDone بالظبط، بس بأيقونات SVG من غير إيموجي */
function photoDone(o) {
  photoState.view = 'done';
  setTitle('صوري');
  soundBtn.hidden = true;
  soundBtn.onclick = null;
  stopAudio();
  clear();

  var box = el('div', 'hw-done brain-done');
  box.innerHTML =
    '<div class="hw-big pdone-ic">' + DEEN_ICONS.star + '</div>' +
    '<div class="hw-done-title">' + o.title + '</div>' +
    '<div class="hw-done-stars">' + photoStarsHtml(o.stars) + ' من ' +
      toArabicDigits(o.total) + '</div>';

  var again = el('button', 'tile hw-again');
  again.setAttribute('aria-label', 'العب تاني');
  again.innerHTML = '<span class="t-svg">' + DEEN_ICONS.refresh + '</span>' +
                    '<span class="t-label">العب تاني</span>';
  again.addEventListener('click', function () { tapSound(); o.onAgain(); });
  box.appendChild(again);

  var other = el('button', 'tile hw-again brain-other');
  other.setAttribute('aria-label', 'لعبة تانية');
  other.innerHTML = '<span class="t-svg">' + DEEN_ICONS.game + '</span>' +
                    '<span class="t-label">لعبة تانية</span>';
  other.addEventListener('click', function () { tapSound(); renderPhotos(); });
  box.appendChild(other);

  view.appendChild(box);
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
  else if (id === 'connect') renderConnect();
  else if (id === 'smart') renderSmart();
  else if (id === 'videos') renderVideos();
  else if (id === 'homework') renderHomework();
  else if (id === 'deen') renderDeen();
  else if (id === 'photos') renderPhotos();
  else if (CONTENT[id]) renderContent(id);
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
