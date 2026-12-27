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
    b.innerHTML = mark + '<span class="t-emoji">' + s.emoji + '</span><span class="t-label">' + s.label + '</span>';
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

    var pi = randomInt(PRAISE.length);
    if (praise) praise.textContent = PRAISE[pi];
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
         '?rel=0&modestbranding=1&playsinline=1';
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
  document.body.appendChild(layer);
  document.body.classList.add('video-open');
  videoLayer = layer;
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
window.addEventListener('offline', function () {
  if (currentSection === 'videos') renderVideos();
});

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeVideo();
});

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
