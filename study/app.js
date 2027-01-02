/* ذاكرلي — حساب ← ترحيب ← لوحة ← فصول ← باب ← امتحان */
(function () {
  'use strict';
  /* كل حساب وليه تقدمه، والمخزن كله في store.js */
  var DB = {};
  function save() { try { Store.setProgress(DB); } catch (e) {} }
  function authed() { return !!(window.Store && Store.currentUser()); }
  function S(sid) { if (!DB[sid]) DB[sid] = {}; return DB[sid]; }
  var campScope = '';
  function P(sid, n) {
    var s = S(sid);
    var k = 'p' + ((sid === 'camps' && campScope) ? campScope + ':' : '') + n;
    if (!s[k]) s[k] = {};
    return s[k];
  }
  function subjRaw(id) { return (window.SUBJECTS || []).filter(function (s) { return s.id === id; })[0]; }
  /* المسار: علوم أو رياضة أو أدبي — اللي مساره مش محدد بيشوف علوم */
  var TRACKS = [['science', 'علوم'], ['math', 'رياضة'], ['literary', 'أدبي'], ['azhar-science', 'أزهر علمي'], ['azhar-literary', 'أزهر أدبي']];
  var TRACK_KEYS = ['science', 'math', 'literary', 'azhar-science', 'azhar-literary'];
  /* أزهر بقى مسارين: علمي وأدبي. القيم القديمة (طب/هندسة/آداب) بتتحول للمسار الصح */
  var TRACK_OLD = { 'azhar-med': 'azhar-science', 'azhar-eng': 'azhar-science', 'azhar-lit': 'azhar-literary', 'azhar-science': 'azhar-science', 'azhar-literary': 'azhar-literary' };
  function TRACK_AR(t) { for (var i = 0; i < TRACKS.length; i++) if (TRACKS[i][0] === t) return TRACKS[i][1]; if (t === 'azhar') return 'أزهر'; return 'علوم'; }

  /* ---------- اشتراك المنصة: ١٥٠ جنيه/سنة شامل المعسكرات + ٣ دروس تجربة ---------- */
  var PLAT = { ready: false, ok: false, free: 0, until: null, asked: false, FREE: 3 };
  function platOK() { return !!PLAT.ok; }
  /* قبل ما نوصل للسيرفر (أو لو فشل) بنفتح — الفشل الآمن إننا منقفلش على حد بالغلط */
  function platLeft() { return PLAT.ready ? (PLAT.free || 0) : PLAT.FREE; }
  function platLoad(cb) {
    PLAT.asked = true;
    if (!window.Store || !Store.rpc) { return cb && cb(); }
    Store.rpc('platform_state', {}).then(function (st) {
      st = st || {};
      PLAT.ok = !!st.ok;
      PLAT.free = (st.free_left == null ? 0 : st.free_left);
      PLAT.until = st.until || null;
      PLAT.ready = true;
      cb && cb();
    }, function () { PLAT.ok = false; PLAT.ready = false; cb && cb(); });
  }
  function platUntilTxt() {
    try { return PLAT.until ? fmtDate(String(PLAT.until).slice(0, 10)) : ''; } catch (e) { return ''; }
  }
  function lockPage(title, sub) {
    setTheme('theme-light');
    app.innerHTML = '<div class="light">' + crumbs('الاشتراك') +
      '<div class="lhead"><div class="lhi"><b>' + esc(title) + '</b><span>' + esc(sub) + '</span></div></div>' +
      '<div style="background:var(--paper);border:2.5px solid var(--ink);border-radius:20px;padding:16px;box-shadow:3px 3px 0 var(--ink);color:var(--ink);margin:12px 0">' +
        '<b style="display:block;font-size:17px;margin-bottom:8px">منصة ذاكرلي باشتراك</b>' +
        '<div style="font-size:15px;line-height:1.9">الاشتراك ' + ar(150) + ' جنيه للسنة كلها، وشامل المعسكرات.</div>' +
        '<div style="font-size:15px;line-height:1.9">معاك ' + ar(PLAT.FREE) + ' دروس تجربة، واللي مشترك في المعسكر يقدر يكمّل محتوى السنة بـ' + ar(100) + ' جنيه بس.</div>' +
      '</div>' +
      '<div class="nextbar"><a class="btn btn-cobalt" href="#/subscribe">اشترك وافتح المحتوى</a></div>' +
      '</div>';
    window.scrollTo(0, 0);
  }
  function myTrack() {
    var u = (window.Store && Store.currentUser && Store.currentUser()) || {};
    var t = TRACK_OLD[u.track] || u.track;
    /* مسار أزهر قديم من غير تحديد (azhar): بيشوف مواد المسارين لحد ما يختار، عشان متخسرش مادة */
    if (t === 'azhar') return 'azhar';
    if (TRACK_KEYS.indexOf(t) >= 0) return t;
    return 'science';
  }
  /* شريط المسار: بيبان في اللوحة وفي المواد — أي طالب يقدر يغيّر مساره بضغطة */
  function trackChipsHTML() {
    var cur = myTrack();
    return '<div class="trkbar" id="trkbar"><span class="trklab">مسارك</span>' +
      TRACKS.map(function (p) {
        return '<button type="button" class="trkbtn' + (cur === p[0] ? ' on' : '') + '" data-tk="' + p[0] + '">' + p[1] + '</button>';
      }).join('') + '</div>';
  }
  function wireTrackChips(rerender) {
    var bar = document.getElementById('trkbar');
    if (!bar) return;
    var btns = [].slice.call(bar.querySelectorAll('.trkbtn'));
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var tk = b.getAttribute('data-tk');
        if (!tk || tk === myTrack()) return;
        btns.forEach(function (x) { x.disabled = true; });
        Store.setTrack(tk).then(function () {
          toast('مسارك بقى ' + TRACK_AR(tk));
          rerender();
        }, function (e) {
          btns.forEach(function (x) { x.disabled = false; });
          toast((e && e.message) || 'مش قادر أغيّر المسار، جرب تاني');
        });
      });
    });
  }
  function trackOk(s) {
    var t = (s && s.tracks) || null;
    if (!t || !t.length) return true;
    var mine = myTrack();
    if (mine === 'azhar') return t.indexOf('azhar-science') >= 0 || t.indexOf('azhar-literary') >= 0;
    return t.indexOf(mine) >= 0;
  }
  function subj(id) { var s = subjRaw(id); return (s && trackOk(s)) ? s : null; }
  /* مادة موجودة بس مش في مسار الطالب: صفحة واضحة بدل ما نرجّعه لقائمة المواد */
  function outOfTrack(sid) { var s = subjRaw(sid); return !!(s && !trackOk(s)); }
  function renderOutOfTrack(sid) {
    var s = subjRaw(sid) || {};
    setTheme('theme-light');
    app.innerHTML = '<div class="light">' + crumbs(s.name || '') +
      '<div class="lhead"><div class="lhi"><b>' + esc(s.name || 'المادة') + '</b><span>المادة دي مش في مسارك</span></div></div>' +
      '<div class="soon"><span>مسار تاني</span></div>' +
      '<div class="nextbar"><a class="btn" href="#/subjects">شوف موادك</a></div>' +
      '</div>';
    window.scrollTo(0, 0);
  }
  function content(sid, n) { return (window.CONTENT && window.CONTENT[sid] && window.CONTENT[sid][n]) || null; }
  function part(sid, n) { var s = subj(sid); if (!s) return null; return (s.parts || []).filter(function (p) { return p.n === n; })[0]; }
  function chap(sid, n) { var s = subj(sid); if (!s) return null; return (s.chapters || []).filter(function (c) { return c.n === n; })[0]; }
  /* مبدأ المنصة: ماينفعش يظهر صف مفيش وراه حاجة شغالة */
  function hasFilm(p) { return !!(p && (p.file || p.vid || (p.files && p.files.length))); }
  function chQ(sid, c) { return c.exam != null ? ((((content(sid, c.exam) || {}).exam) || {}).questions || []).length : 0; }
  function anyFilm(x) { return Array.isArray(x) ? x.some(hasFilm) : hasFilm(x); }
  function chapShown(sid, c) { return c.map === true || chQ(sid, c) > 0 || (c.parts || []).some(hasFilm) || anyFilm(c.review) || (c.probs || []).some(hasFilm); }
  function shownChapters(s) { return (s.chapters || []).filter(function (c) { return !c.hidden && chapShown(s.id, c); }); }
  /* مادة مخفية من القوايم (زي الفلسفة وعلم النفس بعد تغيير منهج الأدبي) — المحتوى بيفضل موجود بالرابط */
  function subjShown(s) { return !(s && s.hidden) && shownChapters(s).length > 0; }
  function shownSubjects() { return (window.SUBJECTS || []).filter(function (s) { return trackOk(s) && subjShown(s); }); }
  function points() {
    var n = 0;
    Object.keys(DB).forEach(function (sid) { Object.keys(DB[sid]).forEach(function (k) { var p = DB[sid][k]; if (p.exam && p.exam.best != null) n += p.exam.best * 10; }); });
    return n;
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  /* زرار المساعدة على واتساب — رقم مستر علي */
  var WA_NUM = '201226585929';
  /* جروبات الواتساب: ولاد وبنات. اللينك بيتغير من هنا وبس.
     لو نوع الطالب مش متسجل، مفيش لينك خالص — بنوريه رسالة محايدة. */
  var WA_GROUPS = {
    male: 'https://chat.whatsapp.com/K81geo6kPFU8RsBbHNgQKZ',
    female: 'https://chat.whatsapp.com/KjLEYihN2hsEJKfoydc1K0?s=cl&p=a&iam=2',
    any: ''
  };
  var WA_NEUTRAL = 'حدد نوعك في حسابك عشان نوصلك بجروبك';
  function waGroupUrl() {
    var u = (window.Store && Store.currentUser && Store.currentUser()) || {};
    return WA_GROUPS[u.gender] || WA_GROUPS.any || '';
  }
  var WA_GICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.87.52 3.62 1.42 5.12L2 22l5.18-1.58c1.44.78 3.08 1.22 4.86 1.22 5.44 0 9.84-4.4 9.84-9.84S17.48 2 12.04 2Zm5.72 13.9c-.24.68-1.4 1.3-1.94 1.36-.54.06-1.06.24-2.9-.6-2.2-1-3.6-3.3-3.72-3.46-.12-.16-.9-1.2-.9-2.28 0-1.08.56-1.6.76-1.82.2-.22.44-.28.58-.28.14 0 .28 0 .4.02.14.02.32-.04.5.38.18.42.62 1.5.68 1.62.06.12.1.26.02.42-.08.16-.12.26-.24.4-.12.14-.26.3-.36.4-.12.12-.24.26-.1.5.14.24.62 1.02 1.32 1.64.9.8 1.66 1.06 1.9 1.18.24.12.38.1.52-.06.14-.16.6-.7.76-.94.16-.24.32-.2.54-.12.22.08 1.4.66 1.64.78.24.12.4.18.46.28.06.1.06.58-.18 1.26Z"/></svg>';
  /* زرار جروب واتساب المنصة — بيفتح في تاب جديد */
  function waGroupBtn(extra) {
    var url = waGroupUrl();
    var cls = 'wagroup' + (extra ? ' ' + extra : '');
    if (!url) return '<a class="' + cls + '" href="#/me">' + WA_GICON + '<span>' + WA_NEUTRAL + '</span></a>';
    return '<a class="' + cls + '" href="' + url + '" target="_blank" rel="noopener">' + WA_GICON + '<span>انضم لجروب ذاكرلي</span></a>';
  }
  var WA_GROUP_AT = Date.parse('2026-12-26T13:00:00Z');
  var NEW_FEATURES_AT = Date.parse('2026-12-26T21:00:00+02:00');
  var PLATFORM_NOTICE_AT = Date.parse('2026-12-31T22:30:00+02:00');
  var WA_BANNER_KEY = 'wa_group_banner_seen_v1';
  /* بانر جروب الواتساب: بيظهر لحد ما الطالب يدوس عليه أو يقفله */
  function waBanner() {
    var seen = false;
    try { seen = localStorage.getItem(WA_BANNER_KEY) === '1'; } catch (e) {}
    if (seen) return '';
    return '<div class="wabanner" id="wabanner">' +
      '<span class="wb-ic">' + WA_GICON + '</span>' +
      '<span class="wb-tx"><b>' + (waGroupUrl() ? 'انضم لجروب ذاكرلي على واتساب' : 'جروبك على واتساب') + '</b><small>' + (waGroupUrl() ? 'كل جديد ومهم يوصلك هناك الأول' : WA_NEUTRAL) + '</small></span>' +
      (waGroupUrl()
        ? '<a class="wb-go" id="wajoin" href="' + waGroupUrl() + '" target="_blank" rel="noopener">انضم</a>'
        : '<a class="wb-go" href="#/me">حسابي</a>') +
      '<button class="wb-x" id="wax" type="button" aria-label="اقفل">✕</button></div>';
  }
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t) return;
    var x = t.closest ? t.closest('#wax') : null;
    if (x) {
      try { localStorage.setItem(WA_BANNER_KEY, '1'); } catch (err) {}
      var b = document.getElementById('wabanner'); if (b) b.remove();
      return;
    }
    var j = t.closest ? t.closest('#wajoin') : null;
    if (j) { try { localStorage.setItem(WA_BANNER_KEY, '1'); } catch (err2) {} }
  });
  function waLink(text) { return 'https://wa.me/' + WA_NUM + '?text=' + encodeURIComponent(text); }
  /* زرار «كلمني على واتساب» للاشتراك — بيروح على رقم مستر علي ومعاه كود الطالب */
  function waSubLink() {
    var u = (window.Store && Store.currentUser && Store.currentUser()) || {};
    return waLink('عايز أشترك في معسكرات ذاكرلي' + (u.code ? ' — كود الطالب: ' + u.code : ''));
  }
  function waSubBtn(cls) {
    return '<a class="' + (cls || 'btn btn-cobalt btn-block') + '" href="' + waSubLink() + '" target="_blank" rel="noopener">✆ كلمني على واتساب</a>';
  }
  function waHelp() {
    var u = (window.Store && Store.currentUser && Store.currentUser()) || {};
    var t = 'نسيت باسورد حسابي على المنصة';
    if (u.name) t += ' — الاسم: ' + u.name;
    if (u.code) t += ' والكود: ' + u.code;
    return waLink(t);
  }
  function toast(msg) {
    var el = document.querySelector('.toast');
    if (!el) { el = document.createElement('div'); el.className = 'toast'; document.body.appendChild(el); }
    el.textContent = msg; el.classList.add('on');
    clearTimeout(el._t); el._t = setTimeout(function () { el.classList.remove('on'); }, 2000);
  }
  function fmtTime(s) { var m = Math.floor(s / 60), r = s % 60; return ('0' + m).slice(-2) + ':' + ('0' + r).slice(-2); }
  function todayKey() { var d = new Date(); return ('0' + d.getDate()).slice(-2) + ('0' + (d.getMonth() + 1)).slice(-2); }
  function makeCode(sid, n, score, total) {
    var s = subj(sid), pre = (s && s.code) || 'XX';
    var body = 'AH-' + pre + 'P' + n + '-' + ar(score) + '/' + ar(total) + '-' + todayKey();
    var sum = 0; for (var i = 0; i < body.length; i++) sum = (sum * 31 + body.charCodeAt(i)) % 1296;
    return body + '-' + ('0' + sum.toString(36).toUpperCase()).slice(-2);
  }

  /* ---------- أدوات العرض ---------- */
  var IC = {
    play: '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',
    video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2.5" y="5" width="14" height="14" rx="3"/><path d="M16.5 10.5 21.5 8v8l-5-2.5z"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/></svg>',
    medal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="9" r="5.5"/><path d="M8.5 14 7 21l5-2.5L17 21l-1.5-7"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 6.5S10 4 5 4v14c5 0 7 2.5 7 2.5S14 18 19 18V4c-5 0-7 2.5-7 2.5z"/><path d="M12 6.5v14"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/></svg>',
    bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 9a6 6 0 1 1 12 0c0 4 1.5 5.5 2 6H4c.5-.5 2-2 2-6z"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>',
    card: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="M2.5 10h19"/></svg>',
    exam: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M9 8h6M9 12h6M9 16h3"/></svg>',
    /* أسهم مرسومة، مش حروف، عشان اتجاهها مايتقلبش في الصفحة العربي */
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5 8 12l7 7"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>'
  };
  var PI = {
    home: '<i class="pi pi-home"></i>', board: '<i class="pi pi-board"></i>', study: '<i class="pi pi-study"></i>',
    sprint: '<i class="pi pi-sprint"></i>', subjects: '<i class="pi pi-subjects"></i>', bell: '<i class="pi pi-bell"></i>',
    calendar: '<i class="pi pi-calendar"></i>', card: '<i class="pi pi-card"></i>', user: '<i class="pi pi-user"></i>',
    back: '<i class="pi pi-back"></i>', search: '<i class="pi pi-search"></i>', login: '<i class="pi pi-login"></i>',
    logout: '<i class="pi pi-logout"></i>', menu: '<i class="pi pi-menu"></i>', close: '<i class="pi pi-close"></i>',
    play: '<i class="pi pi-play"></i>', exam: '<i class="pi pi-exam"></i>', medal: '<i class="pi pi-medal"></i>'
  };
  /* ---------- تثبيت التطبيق على الجهاز (PWA) ---------- */
  var IC_INSTALL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5v10.5"/><path d="M7.6 10 12 14.4 16.4 10"/><path d="M4.5 17.5V19a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-1.5"/></svg>';
  var deferredInstall = null;
  function isStandalone() {
    try { return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true; } catch (e) { return false; }
  }
  function isIOSDevice() {
    var ua = navigator.userAgent || '';
    return /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }
  function isSamsungBrowser() { return /SamsungBrowser/i.test(navigator.userAgent || ''); }
  function isAndroidDevice() { return /Android/i.test(navigator.userAgent || ''); }
  function installStepsHTML() {
    if (isIOSDevice()) return 'على الآيفون (سفاري): دوس زرار المشاركة <b>⤴</b> اللي تحت في المتصفح، وبعدين اختار <b>«إضافة إلى الشاشة الرئيسية»</b>.';
    if (isSamsungBrowser()) return 'على سامسونج إنترنت: دوس <b>⋮</b> تحت، واختار <b>«إضافة صفحة إلى»</b> ← <b>«الشاشة الرئيسية»</b>.';
    if (isAndroidDevice()) return 'على كروم للأندرويد: دوس <b>⋮</b> فوق، واختار <b>«تثبيت التطبيق»</b> (أو <b>«إضافة إلى الشاشة الرئيسية»</b>).';
    return 'على كروم للكمبيوتر: دوس أيقونة التثبيت في شريط العنوان، أو <b>⋮</b> ← <b>«تثبيت التطبيق»</b>.';
  }
  function installHTML() {
    return '<div class="installwrap" data-install hidden>' +
      '<button class="btn-install" type="button" data-install-btn>' + IC_INSTALL + '<span>ثبت التطبيق على جهازك</span></button>' +
      '<div class="install-steps" data-install-steps hidden></div>' +
    '</div>';
  }
  function wireInstall() {
    var wrap = document.querySelector('[data-install]');
    if (!wrap) return;
    if (isStandalone()) { wrap.hidden = true; return; }
    wrap.hidden = false;
    var btn = wrap.querySelector('[data-install-btn]');
    var steps = wrap.querySelector('[data-install-steps]');
    if (steps) steps.innerHTML = installStepsHTML();
    if (!btn || btn.getAttribute('data-wired') === '1') return;
    btn.setAttribute('data-wired', '1');
    btn.addEventListener('click', function () {
      if (deferredInstall) {
        try { var pr = deferredInstall.prompt(); if (pr && pr.catch) pr.catch(function () {}); } catch (e) {}
        if (deferredInstall.userChoice && deferredInstall.userChoice.then) {
          deferredInstall.userChoice.then(function () { deferredInstall = null; wireInstall(); }, function () {});
        }
        return;
      }
      if (steps) steps.hidden = !steps.hidden;
    });
  }
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); deferredInstall = e;
    wireInstall();
  });
  window.addEventListener('appinstalled', function () {
    deferredInstall = null;
    var wrap = document.querySelector('[data-install]');
    if (wrap) wrap.hidden = true;
  });

  /* تحويل الأرقام اللاتينية لعربية-هندية في النصوص الظاهرة (بنسيب الأكواد والحقول الإنجليزية) */
  function arFix(root) {
    if (!root) return;
    var skip = 'input,textarea,select,script,style,iframe,code,pre,.code,[dir="ltr"],.ucode,.dh-code,.ltr';
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var n, list = [];
    while ((n = walker.nextNode())) list.push(n);
    list.forEach(function (t) {
      if (!/[0-9]/.test(t.nodeValue)) return;
      if (/[A-Za-z]/.test(t.nodeValue)) return;   /* أكواد وروابط وكلام إنجليزي زي ما هو */
      var el = t.parentElement;
      if (!el || el.closest(skip)) return;
      t.nodeValue = ar(t.nodeValue);
    });
  }
  function ring(pct, size, stroke, cls, track) {
    var r = (size - stroke) / 2, c = 2 * Math.PI * r, off = c * (1 - Math.max(0, Math.min(100, pct)) / 100), m = size / 2;
    return '<svg class="ring ' + (cls || '') + '" width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '" aria-hidden="true">' +
      '<circle cx="' + m + '" cy="' + m + '" r="' + r + '" fill="none" stroke="' + (track || 'rgba(255,255,255,.22)') + '" stroke-width="' + stroke + '"/>' +
      '<circle cx="' + m + '" cy="' + m + '" r="' + r + '" fill="none" stroke="currentColor" stroke-width="' + stroke + '" stroke-linecap="round" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '" transform="rotate(-90 ' + m + ' ' + m + ')"/>' +
      '<text class="ring-t" x="' + m + '" y="' + (m + 1) + '" text-anchor="middle" dominant-baseline="middle">' + ar(pct) + '٪</text></svg>';
  }
  function examPct(sid, c) {
    if (c.exam == null) return 0;
    var st = P(sid, c.exam).exam;
    if (!st || st.best == null || !st.total) return 0;
    return Math.round(st.best / st.total * 100);
  }
  function subjStats(s) {
    var chs = shownChapters(s), done = 0, exams = 0;
    chs.forEach(function (c) { if (c.exam != null && content(s.id, c.exam)) exams++; if (examPct(s.id, c) > 0 || (c.exam != null && P(s.id, c.exam).exam && P(s.id, c.exam).exam.best != null)) done++; });
    return { total: chs.length, done: done, exams: exams };
  }
  function allStats() {
    var total = 0, done = 0, exams = 0, videos = 0, best = 0;
    shownSubjects().forEach(function (s) {
      var st = subjStats(s); total += st.total; done += st.done; exams += st.exams;
      shownChapters(s).forEach(function (c) {
        videos += (c.parts || []).length;
        if (c.exam != null) { var e = P(s.id, c.exam).exam; if (e && e.best != null && e.total) best = Math.max(best, Math.round(e.best / e.total * 100)); }
      });
    });
    return { total: total, done: done, exams: exams, videos: videos, best: best, subjects: shownSubjects().length };
  }

  document.documentElement.setAttribute('data-build', 'v19');
  var app = document.getElementById('app');
  var examTimer = null;
  function go(h) { location.hash = h; }
  /* بالِت الألوان: ?pal=1 / 2 / 3 (بيتغير من غير ما يتلمس أي حاجة تانية) */
  try { var _pm = (location.search || '').match(/[?&]pal=(\d)/); if (_pm) document.documentElement.className = 'pal-' + _pm[1]; } catch (e) {}

  function setTheme(c) { document.body.className = c; document.documentElement.setAttribute('data-theme', c); }
  window.addEventListener('hashchange', function () { route(); arFix(app); });

  /* ---------- صفحة المالك: الإحصائيات + توليد أكواد الاشتراك ---------- */
  function renderOwner() {
    setTheme('theme-dash');
    app.innerHTML = '<div class="app">' +
      '<header class="appbar">' +
        '<a class="mk mkp" href="#/home" aria-label="ذاكرلي"></a>' +
        '<span class="appbar-title">الإحصائيات</span>' +
      '</header>' +
      '<section style="padding:16px 16px 40px">' +
        '<div id="owmsg" style="font-size:15px;color:#666;padding:10px 0">بنتأكد من الصلاحية…</div>' +
        '<div id="owbody" style="display:none">' +
          '<div id="owstats" style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:4px 0 6px"></div>' +
          '<h2 class="sec-t" style="margin:22px 0 6px">توليد أكواد الاشتراك</h2>' +
          '<p style="color:#666;font-size:14.5px;margin:0 0 10px">كل كود بيستخدم مرة واحدة على حساب واحد.</p>' +
          '<label style="display:block;margin:10px 0 6px;font-weight:700">النوع</label>' +
          '<select id="owkind" style="width:100%;padding:12px;border-radius:12px;border:2px solid #ddd;font-size:16px;font-family:inherit">' +
            '<option value="full">سنوي — المنصة كلها (١٥٠ جنيه)</option>' +
            '<option value="camp">معسكرات منتصف العام</option>' +
          '</select>' +
          '<label style="display:block;margin:14px 0 6px;font-weight:700">عدد الأكواد</label>' +
          '<input id="owcount" type="number" min="1" max="100" value="10" dir="ltr" style="width:100%;padding:12px;border-radius:12px;border:2px solid #ddd;font-size:16px">' +
          '<button id="owgo" class="btn btn-cobalt" style="margin-top:16px;width:100%">ولّد الأكواد</button>' +
          '<div id="owout" style="margin-top:16px"></div>' +
        '</div>' +
      '</section></div>';
    if (!window.Store || !Store.rpc || !Store.currentUser()) { location.hash = '#/login'; return; }
    Store.rpc('owner_visits', {}).then(function (res) {
      var v = (res && res[0]) || res || {};
      var box = document.getElementById('owstats');
      function cell(lbl, val) {
        return '<div style="background:#f2f8f3;border:2px solid #cfe3d4;border-radius:14px;padding:12px;text-align:center">' +
          '<div style="font-size:26px;font-weight:800;color:#14683f">' + ar(val || 0) + '</div>' +
          '<div style="font-size:13.5px;color:#5a6b60;margin-top:2px">' + lbl + '</div></div>';
      }
      if (box) box.innerHTML = cell('زوار النهاردة', v.today_visitors) + cell('زيارات النهاردة', v.today_hits) +
        cell('زوار الأسبوع', v.week_visitors) + cell('زيارات الأسبوع', v.week_hits) +
        cell('كل الزوار', v.all_visitors) + cell('كل الزيارات', v.all_hits);
      var m = document.getElementById('owmsg'); if (m) m.style.display = 'none';
      var b = document.getElementById('owbody'); if (b) b.style.display = 'block';
      var go = document.getElementById('owgo');
      if (!go) return;
      go.onclick = function () {
        var n = parseInt((document.getElementById('owcount').value || '0'), 10);
        var kind = document.getElementById('owkind').value;
        var out = document.getElementById('owout');
        if (!n || n < 1 || n > 100) { out.textContent = 'اكتب عدد من ١ لـ ١٠٠'; return; }
        out.textContent = 'بنجهز…';
        var fn = kind === 'camp' ? 'owner_issue_camp_codes' : 'owner_issue_platform_codes';
        var args = kind === 'camp' ? { p_n: n } : { p_n: n, p_kind: 'full', p_price: 150 };
        Store.rpc(fn, args).then(function (res2) {
          var list = Array.isArray(res2) ? res2 : [res2];
          out.innerHTML = '<div style="background:#f2f8f3;border:2px solid #cfe3d4;border-radius:14px;padding:14px">' +
            '<div style="font-weight:700;margin-bottom:10px">' + ar(list.length) + ' كود جديد — مستخدمينش</div>' +
            '<pre id="owlist" dir="ltr" style="font-size:18px;line-height:2;margin:0;white-space:pre-wrap;font-family:monospace">' + list.join('\n') + '</pre>' +
            '<button id="owcopy" class="btn btn-cobalt" style="margin-top:12px;width:100%">انسخ الكل</button></div>';
          var cp = document.getElementById('owcopy');
          if (cp) cp.onclick = function () {
            var txt = list.join('\n');
            if (navigator.clipboard) navigator.clipboard.writeText(txt).then(function () { toast('اتنسخ'); }, function () { toast(txt); });
            else toast(txt);
          };
        }, function (e) {
          out.textContent = 'حصل خطأ: ' + ((e && (e.message || e.error_description)) || e);
        });
      };
    }, function () {
      var m = document.getElementById('owmsg');
      if (m) m.textContent = 'الصفحة دي لصاحب المنصة بس.';
    });
  }

  function route() {
    if (examTimer) { clearInterval(examTimer); examTimer = null; }
    if (window.__sprintStop) { try { window.__sprintStop(); } catch (e) {} window.__sprintStop = null; }
    setTheme('');
    var seg = (location.hash || '#/').replace(/^#/, '').split('/').filter(Boolean);
    /* الجيولوجيا اتشالت مادة في ٢٠٢٧ ومحتواها بقى الباب السابع في الأحياء:
       أي رابط قديم للجيولوجيا يوصل لباب «الأحياء وعلوم الأرض» بدل صفحة فاضية */
    if (seg[0] === 's' && seg[1] === 'geology') { go('#/s/biology/c/7'); return; }
    if (!seg.length) { if (authed()) { go('#/home'); return; } return renderLanding(); }
    if (seg[0] === 'login') return renderLogin();
    if (seg[0] === 'signup') return renderSignup();
    if (seg[0] === 'forgot') return renderForgot();
    /* لودو مع صاحبك: الرابط بالكود بيفتح من غير حساب — صاحبك مش لازم يعمل حساب عشان يلعب */
    if (seg[0] === 'break') return renderBreak(seg[1] || '');
    /* قسم القرآن والتفسير: مفتوحين من غير حساب — أقسام تعليمية مالها بيانات طلبة */
    if (seg[0] === 'quran' || seg[0] === 'tafseer') { if (window.Quran && window.Quran.render) return window.Quran.render(seg); }
    if (!authed()) { go('#/'); return; }
    /* أول مرة بعد الدخول: بنجيب بيانات لوحة الطلبة والنقاط من السيرفر وبعدين نرسم تاني */
    if (!campAccessAsked) { campLoadAccess(function () { route(); }); return; }
    if (!PLAT.asked) { platLoad(function () { route(); }); return; }
    if (!window.__xhyd && window.Extras && window.Extras.hydrate) {
      window.__xhyd = 1;
      window.Extras.hydrate().then(function (ok) { if (ok) { route(); arFix(app); } });
    }
    if (seg[0] === 'home') return renderDash();
    if (seg[0] === 'subjects') return renderSubjects();
    if (seg[0] === 'soon') return renderSoon(seg[1] || '');
    if (seg[0] === 'me') return renderMe();
    if (seg[0] === 'owner' || seg[0] === 'stats') return renderOwner();
    if (seg[0] === 'schedule') return renderSchedule();
    if (seg[0] === 'notifs') return renderNotifs();
    if (seg[0] === 'notes') return renderNotes();
    if (seg[0] === 'interactive') return renderInteractive(seg[1] || '', parseInt(seg[2] || '', 10));
    if (seg[0] === 'subs') return renderSubs();
    if (seg[0] === 'board') { if (seg[1] === 'p' && seg[2]) return renderPost(seg[2]); return renderBoard(); }
    if (seg[0] === 'honor') return renderHonor();
    if (seg[0] === 'study') return renderStudy();
    if (seg[0] === 'sprint') return renderSprint();
    if (seg[0] === 'plan') return renderPlan();
    if (seg[0] === 'ask') return renderAsk();
    if (seg[0] === 'camps') {
      if (seg[1] && seg[2] === 'd' && seg[3]) {
        var cdn = parseInt(seg[3], 10);
        if (seg[4] === 'exam') return renderCampExam(seg[1], cdn);
        if (seg[4] === 'booklet') return renderCampBooklet(seg[1], cdn);
        return renderCampDay(seg[1], cdn);
      }
      if (seg[1] && seg[2] === 'booklet') return renderCampBooklet(seg[1], 0);
      if (seg[1]) return renderCamp(seg[1]);
      return renderCamps();
    }
    if (seg[0] === 'subscribe') return renderSubscribe();
    if (seg[0] === 'ministry') return renderMinistry();
    if (seg[0] === 's' && seg[1]) {
      if (seg[2] === 'c' && seg[3]) return renderChapter(seg[1], parseInt(seg[3], 10));
      if (seg[2] === 'p' && seg[3] && seg[4] === 'exam') return renderExam(seg[1], parseInt(seg[3], 10));
      return renderChapters(seg[1]);
    }
    renderLanding();
  }

  /* ---------- ١ الترحيب ---------- */
  function renderLanding() {
    setTheme('theme-landing');
    var st = allStats();
    var subs = (window.SUBJECTS || []).filter(function (s) { return trackOk(s) && subjShown(s); });
    var mq = subs.map(function (s) { return '<span>' + esc(s.name) + '</span>'; }).join('') +
             subs.map(function (s) { return '<span>' + esc(s.name) + '</span>'; }).join('');
    app.innerHTML =
      '<div class="bismillah-bar"><p class="bismillah">بسم الله الرحمن الرحيم</p></div>' +
      '<header class="topbar">' +
        '<a class="brand" href="#/"><span class="mk mkp"></span><span>ذاكرلي</span></a>' +
        '<a class="btn btn-sm btn-cobalt" href="#/login">' + PI.login + ' سجل دخولك</a>' +
      '</header>' +
      '<div class="land">' +
        waBanner() +
        '<section class="hero">' +
          '<div class="hero-txt">' +
            '<span class="kicker">✧ تالتة ثانوي · ' + st.subjects + ' مواد · ' + st.total + ' باب</span>' +
            '<h1 class="display">ذاكرلي <span class="hl">المنهج كله</span><br>في مكان واحد</h1>' +
            '<p class="tagline">افهم · حل · امتحن · واعرف درجتك</p>' +
            '<p class="lede">مرحباً بك. تالتة ثانوي: امتحان بعد كل باب، ودرجتك على طول.</p>' +
            '<p class="lede" style="font-weight:800;background:#fff7e6;border:2px solid #f0c36d;border-radius:14px;padding:10px 12px;color:#7a5a00">المنصة باشتراك — ' + ar(150) + ' جنيه في السنة، شامل المعسكرات. ومعاك ' + ar(3) + ' دروس تجربة.</p>' +
            installHTML() +
            '<div class="cta-row">' +
              '<a class="btn btn-cobalt btn-lg" href="#/login">سجل دخولك <b>←</b></a>' +
              '<a class="btn btn-lime btn-lg" href="#/login">ابدأ الآن</a>' +
              waGroupBtn('wa-inrow') +
            '</div>' +
            '<div class="stat-grid">' +
              '<div class="scard"><b>' + st.subjects + '</b><span>مواد</span></div>' +
              '<div class="scard"><b>' + st.total + '</b><span>باب</span></div>' +
              '<div class="scard"><b>' + st.exams + '</b><span>امتحان</span></div>' +
              '<div class="scard"><b>' + st.videos + '</b><span>فيديو</span></div>' +
            '</div>' +
          '</div>' +
          '<div class="hero-art">' +
            '<div class="art-frame">' +
              '<span class="art-tag">منصة من طالب</span>' +
              '<span class="art-badge mkp"></span>' +
              '<div class="art-screen">' +
                '<div class="art-bar"><i></i><i></i><i></i></div>' +
                '<div class="art-video"><span class="art-play">▶</span></div>' +
                '<div class="art-lines"><span></span><span></span></div>' +
              '</div>' +
              '<span class="art-pill cobalt">ذاكرلي</span>' +
              '<span class="art-pill verm">امتحان بعد كل باب</span>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section class="howto">' +
          '<div class="sec-head">' +
            '<span class="kicker tang">دقيقة واحدة</span>' +
            '<h2 class="display">إزاي تستخدم ذاكرلي؟</h2>' +
            '<p>فيديو قصير: تعمل حسابك وتختار مسارك، تلاقي الملزمة والامتحان، وتستخدم «واقف فين؟» و«اسأل ذاكرلي».</p>' +
          '</div>' +
          '<div class="howto-wrap">' +
            '<video class="howto-vid" src="https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@e0c0ef7/videos/zakerly-howto.mp4" poster="videos/zakerly-howto-shot.jpg" controls playsinline preload="none"></video>' +
          '</div>' +
        '</section>' +

        '<div class="marquee"><div class="mq-track">' + mq + '</div></div>' +

        '<section class="sec">' +
          '<div class="sec-head">' +
            '<span class="kicker tang">الخدمات</span>' +
            '<h2 class="display">إيه اللي في ذاكرلي؟</h2>' +
            '<p>كل حاجة محتاجها للمنهج في مكان واحد: شرح، مسائل محلولة، ملازم، وامتحان بعد كل باب.</p>' +
          '</div>' +
          '<div class="fgrid">' +
            '<article class="fcard"><span class="fnum">01</span><span class="fic cobalt">' + IC.video + '</span>' +
              '<h3>فيديو شرح لكل درس</h3><p>المنهج مقسّم أبواب ودروس بالترتيب، وكل درس وراه فيديو شرح.</p></article>' +
            '<article class="fcard"><span class="fnum">02</span><span class="fic verm">' + IC.book + '</span>' +
              '<h3>مسائل محلولة</h3><p>فيديو حل أهم الأسئلة وأسئلة الثانوية العامة اللي فاتت بعد كل باب.</p></article>' +
            '<article class="fcard"><span class="fnum">03</span><span class="fic lime">' + IC.card + '</span>' +
              '<h3>ملازم PDF لكل باب</h3><p>ملزمة تحت فيديوهات الباب تفتحها من الموبايل في أي وقت.</p></article>' +
            '<article class="fcard"><span class="fnum">04</span><span class="fic tang">' + IC.exam + '</span>' +
              '<h3>امتحان ودرجة على طول</h3><p>امتحان بعد كل باب وكل درس، ودرجتك وكود التسليم بيظهروا فورًا.</p></article>' +
            '<article class="fcard"><span class="fnum">05</span><span class="fic cobalt">' + IC.chart + '</span>' +
              '<h3>متابعة تقدمك</h3><p>كل باب خلصته ودرجتك محفوظين في حسابك، وتشوفهم في أي وقت.</p></article>' +
            '<article class="fcard"><span class="fnum">06</span><span class="fic lime">' + IC.bell + '</span>' +
              '<h3>دعم على واتساب</h3><p>لو وقفت في حاجة، كلمنا على واتساب من جوه المنصة على طول.</p></article>' +
          '</div>' +
        '</section>' +

        '<section class="sec">' +
          '<div class="sec-head">' +
            '<span class="kicker cobalt">إزاي تبدأ</span>' +
            '<h2 class="display">تلات خطوات وتبدأ</h2>' +
          '</div>' +
          '<div class="steps">' +
            '<div class="step"><span class="snum">١</span><div><b>اعمل حسابك</b><span>اسمك ورقمك ومحافظتك ومسارك (علوم ولا رياضة ولا أدبي).</span></div></div>' +
            '<div class="step"><span class="snum">٢</span><div><b>اختار مادتك</b><span>الأبواب مرتّبة زي الكتاب، ادخل الباب اللي إنت فيه.</span></div></div>' +
            '<div class="step"><span class="snum">٣</span><div><b>شوف وامتحن</b><span>شوف الفيديو، نزّل الملزمة، وامتحن وشوف درجتك.</span></div></div>' +
          '</div>' +
        '</section>' +

        '<section class="sec">' +
          '<div class="who">' +
            '<img class="who-photo" src="img/ali.jpg" alt="على احمد صلاح" width="630" height="786" loading="lazy">' +
            '<div class="who-txt">' +
              '<h2 class="display">مين ورا ذاكرلي</h2>' +
              '<p>أنا علي، طالب في تالتة ثانوي. عملت ذاكرلي عشان ألمّ المنهج في مكان واحد وأذاكر بترتيب.</p>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section class="cta-band">' +
          '<h2 class="display">ابدأ مذاكرتك دلوقتي</h2>' +
          '<p>الحساب مجاني، وبيدخل برقم تليفونك. المنصة نفسها باشتراك — ' + ar(150) + ' جنيه في السنة شامل المعسكرات، ومعاك ' + ar(3) + ' دروس تجربة.</p>' +
          '<a class="btn btn-lg" href="#/login">سجل دخولك</a>' +
        '</section>' +

        '<div class="land-foot">' +
          '<a class="btn" href="' + waLink('محتاج مساعدة في منصة ذاكرلي') + '" target="_blank" rel="noopener">✆ كلمنا على واتساب</a>' +
          '<p>ذاكرلي — تالتة ثانوي ٢٠٢٧ · كل المواد</p>' +
        '</div>' +
      '</div>';
    wireInstall();
    window.scrollTo(0, 0);
  }

  var GOVS = ['القاهرة','الجيزة','الإسكندرية','القليوبية','الشرقية','الدقهلية','الغربية','المنوفية','البحيرة','كفر الشيخ','دمياط','بورسعيد','الإسماعيلية','السويس','شمال سيناء','جنوب سيناء','البحر الأحمر','الفيوم','بني سويف','المنيا','أسيوط','سوهاج','قنا','الأقصر','أسوان','الوادي الجديد','مطروح'];

  function ageOf(bd) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(bd || '')) return null;
    var p = bd.split('-'), y = +p[0], m = +p[1], d = +p[2];
    if (m < 1 || m > 12 || d < 1 || d > 31) return null;
    var t = new Date();
    var age = t.getFullYear() - y;
    var mm = (t.getMonth() + 1) - m;
    if (mm < 0 || (mm === 0 && t.getDate() < d)) age--;
    if (age < 0 || age > 120) return null;
    return age;
  }
  function ymd(d) {
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  function fieldErr(id, msg) {
    var el = document.getElementById('e_' + id);
    if (el) el.textContent = msg || '';
  }
  function eyeToggle() {
    var b = document.getElementById('eye');
    if (!b) return;
    b.addEventListener('click', function () {
      var show = b.getAttribute('data-on') !== '1';
      b.setAttribute('data-on', show ? '1' : '0');
      b.textContent = show ? 'خبّي' : 'ورّي';
      ['pw', 'pw2'].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.type = show ? 'text' : 'password';
      });
    });
  }

  function signupScreen() {
    setTheme('theme-landing');
    var govs = GOVS.map(function (g) { return '<option value="' + g + '">' + g + '</option>'; }).join('');
    app.innerHTML =
      '<div class="land"><div class="glow g1"></div><div class="glow g2"></div>' +
        '<div class="brand"><span class="mark mkp"></span><span>ذاكرلي</span></div>' +
        '<div class="land-in login">' +
        '<h1>اعمل حسابك</h1>' +
        '<div class="fld"><span>الاسم</span>' +
          '<input id="nm" class="codein txt" type="text" autocomplete="name" placeholder="اسمك">' +
          '<em class="fmsg" id="e_nm"></em></div>' +
        '<div class="fld"><span>رقم التليفون</span>' +
          '<input id="ph" class="codein txt" type="tel" inputmode="tel" dir="ltr" autocomplete="tel" placeholder="01xxxxxxxxx">' +
          '<em class="fmsg" id="e_ph"></em></div>' +
        '<div class="fld"><span>المحافظة</span>' +
          '<select id="gov" class="codein txt"><option value="">اختار المحافظة</option>' + govs + '</select>' +
          '<em class="fmsg" id="e_gov"></em></div>' +
        '<div class="fld"><span>مسارك</span>' +
          '<select id="trk" class="codein txt"><option value="">اختار مسارك</option>' +
            '<option value="science">علوم — أحياء وكيمياء وفيزياء</option>' +
            '<option value="literary">أدبي — عربي وإنجليزي وتاريخ وجغرافيا وفلسفة وعلم نفس وإحصاء</option>' +
            '<option value="azhar-science">أزهر علمي — رياضيات وأحياء وكيمياء وفيزياء + مواد الأزهر الشرعية</option>' +
            '<option value="azhar-literary">أزهر أدبي — جغرافيا واقتصاد وإحصاء + مواد الأزهر الشرعية</option>' +
            '<option value="math">رياضة — رياضيات وكيمياء وفيزياء</option></select>' +
          '<em class="fmsg" id="e_trk"></em></div>' +
        '<div class="fld"><span>النوع</span>' +
          '<select id="gnd" class="codein txt"><option value="">اختار</option><option value="male">ذكر</option><option value="female">أنثى</option></select>' +
          '<em class="fmsg" id="e_gnd"></em></div>' +
        '<div class="fld"><span>تاريخ الميلاد</span>' +
          '<input id="bd" class="codein txt" type="date">' +
          '<em class="fmsg" id="e_bd"></em></div>' +
        '<div class="fld"><span>الباسورد</span>' +
          '<div class="pwrow"><input id="pw" class="codein txt" type="password" autocomplete="new-password" placeholder="٨ حروف على الأقل">' +
          '<button class="eye" id="eye" type="button">ورّي</button></div>' +
          '<em class="fmsg" id="e_pw"></em></div>' +
        '<div class="fld"><span>تأكيد الباسورد</span>' +
          '<input id="pw2" class="codein txt" type="password" autocomplete="new-password" placeholder="اكتبه تاني">' +
          '<em class="fmsg" id="e_pw2"></em></div>' +
        '<button class="btn-yellow" id="go">اعمل الحساب</button>' +
        '<a class="alt" href="#/login">عندك حساب؟ <b>ادخل</b></a>' +
      '</div></div>';

    var bd = document.getElementById('bd');
    var now = new Date();
    bd.min = ymd(new Date(now.getFullYear() - 60, now.getMonth(), now.getDate()));
    bd.max = ymd(new Date(now.getFullYear() - 10, now.getMonth(), now.getDate()));
    eyeToggle();

    var btn = document.getElementById('go');
    btn.addEventListener('click', function () {
      var v = {
        name: document.getElementById('nm').value,
        phone: document.getElementById('ph').value,
        governorate: document.getElementById('gov').value,
        track: document.getElementById('trk').value,
        gender: document.getElementById('gnd').value,
        birthdate: bd.value,
        password: document.getElementById('pw').value,
        password2: document.getElementById('pw2').value
      };
      var e = {};
      var nm = (v.name || '').replace(/\s+/g, ' ').trim();
      if (!nm) e.nm = 'اكتب اسمك';
      else if (nm.length < 3) e.nm = 'الاسم ٣ حروف على الأقل';
      var phd = String(v.phone || '').replace(/[^0-9]/g, '');
      if (!phd) e.ph = 'اكتب رقم تليفونك';
      else if (!/^(01[0125][0-9]{8}|1[0125][0-9]{8}|201[0125][0-9]{8})$/.test(phd)) e.ph = 'اكتب رقم مصري صح، زي 01xxxxxxxxx';
      if (!v.governorate) e.gov = 'اختار المحافظة';
      if (!v.track) e.trk = 'اختار مسارك: علوم ولا رياضة ولا أدبي';
      if (!v.gender) e.gnd = 'اختار النوع';
      if (!v.birthdate) e.bd = 'اختار تاريخ الميلاد';
      else {
        var age = ageOf(v.birthdate);
        if (age == null) e.bd = 'التاريخ مش صح';
        else if (age < 10) e.bd = 'السن لازم ١٠ سنين على الأقل';
        else if (age > 60) e.bd = 'التاريخ ده قديم أوي، راجعه';
      }
      if (!v.password) e.pw = 'اكتب كلمة السر';
      else if (v.password.length < 8) e.pw = 'كلمة السر ٨ حروف على الأقل';
      if (!v.password2) e.pw2 = 'أكد كلمة السر';
      else if (v.password2 !== v.password) e.pw2 = 'كلمتين السر مش زي بعض';

      var ids = ['nm', 'ph', 'gov', 'trk', 'gnd', 'bd', 'pw', 'pw2'];
      var bad = ids.filter(function (k) { return e[k]; })[0];
      ids.forEach(function (k) { fieldErr(k, e[k]); });
      if (bad) { var f = document.getElementById(bad); if (f && f.focus) f.focus(); return; }

      btn.disabled = true; btn.textContent = 'بنجهّز حسابك…';
      Store.createAccount({
        name: nm, phone: v.phone, governorate: v.governorate, gender: v.gender,
        birthdate: v.birthdate, password: v.password, track: v.track
      }).then(function (u) {
        DB = Store.getProgress() || {};
        codeScreen(u);
      }, function (err) {
        btn.disabled = false; btn.textContent = 'اعمل الحساب';
        fieldErr('pw', (err && err.message) || 'حصلت مشكلة، جرب تاني');
      });
    });
    document.getElementById('pw2').addEventListener('keydown', function (ev) { if (ev.key === 'Enter') btn.click(); });
    window.scrollTo(0, 0);
  }

  function codeScreen(u) {
    setTheme('theme-landing');
    app.innerHTML =
      '<div class="land"><div class="glow g1"></div><div class="glow g2"></div>' +
        '<div class="brand"><span class="mark mkp"></span><span>ذاكرلي</span></div>' +
        '<div class="land-in login">' +
        '<h1>حسابك جاهز يا ' + esc(u.name) + '</h1>' +
        '<p class="hint">بتدخل المنصة برقم تليفونك والباسورد. وده كودك في المنصة، بيظهر في الداشبورد.</p>' +
        '<div class="newcode"><b>' + esc(u.code) + '</b><button id="cp" type="button">انسخ</button></div>' +
        '<button class="btn-yellow" id="go">يلا ندخل</button>' +
      '</div></div>';
    document.getElementById('cp').addEventListener('click', function () {
      var c = u.code;
      if (navigator.clipboard) navigator.clipboard.writeText(c).then(function () { toast('اتنسخ'); }, function () { toast(c); });
      else toast(c);
    });
    document.getElementById('go').addEventListener('click', function () { go('#/home'); });
    window.scrollTo(0, 0);
  }

  function loginScreen() {
    setTheme('theme-landing');
    app.innerHTML =
      '<div class="land"><div class="glow g1"></div><div class="glow g2"></div>' +
        '<div class="brand"><span class="mark mkp"></span><span>ذاكرلي</span></div>' +
        '<div class="land-in login">' +
        '<h1>ادخل بحسابك</h1>' +
        '<div class="fld"><span>رقم التليفون</span>' +
          '<input id="cd" class="codein txt" type="tel" inputmode="tel" dir="ltr" autocomplete="username" placeholder="01xxxxxxxxx">' +
          '<em class="fmsg" id="e_cd"></em></div>' +
        '<div class="fld"><span>الباسورد</span>' +
          '<div class="pwrow"><input id="pw" class="codein txt" type="password" autocomplete="current-password" placeholder="كلمة السر">' +
          '<button class="eye" id="eye" type="button">ورّي</button></div>' +
          '<em class="fmsg" id="e_pw"></em></div>' +
        '<button class="btn-yellow" id="go">دخول</button>' +
        '<p class="hint">عندك كود من الأول؟ اكتبه مكان الرقم.</p>' +
        '<a class="btn btn-block" style="margin-top:12px" href="#/forgot">نسيت الباسورد؟ اعمل واحد جديد</a>' +
        '<p class="hint" style="margin-top:8px">مش لاقي حسابك؟ <a href="' + waLink('محتاج مساعدة في حسابي على المنصة') + '" target="_blank" rel="noopener">كلم مستر علي على واتساب</a></p>' +
        '<a class="alt" href="#/signup">معندكش حساب؟ <b>اعمل حساب</b></a>' +
      '</div></div>';
    eyeToggle();
    var btn = document.getElementById('go');
    var send = function () {
      var cd = document.getElementById('cd').value;
      var pw = document.getElementById('pw').value;
      fieldErr('cd', ''); fieldErr('pw', '');
      if (!cd.trim()) { fieldErr('cd', 'اكتب رقمك'); return; }
      if (!pw) { fieldErr('pw', 'اكتب كلمة السر'); return; }
      btn.disabled = true; btn.textContent = 'بندخل…';
      Store.signIn(cd, pw).then(function () {
        DB = Store.getProgress() || {};
        go('#/home');
        askPhone();
      }, function (err) {
        btn.disabled = false; btn.textContent = 'دخول';
        fieldErr('pw', (err && err.message) || 'حصلت مشكلة، جرب تاني');
      });
    };
    btn.addEventListener('click', send);
    document.getElementById('pw').addEventListener('keydown', function (e) { if (e.key === 'Enter') send(); });
    window.scrollTo(0, 0);
  }

  /* ---------- ١ب استعادة كلمة السر بسؤال الأمان ---------- */
  var REC_Q = [
    'اسم مدرستك الابتدائية؟',
    'اسم أول صاحب ليك في المدرسة؟',
    'اسم الشارع اللي ساكن فيه؟',
    'اسم مدرسك المفضل؟',
    'اسم أول لعبة كنت بتحبها؟'
  ];

  function forgotScreen() {
    setTheme('theme-landing');
    app.innerHTML =
      '<div class="land"><div class="glow g1"></div><div class="glow g2"></div>' +
        '<div class="brand"><span class="mark mkp"></span><span>ذاكرلي</span></div>' +
        '<div class="land-in login">' +
        '<h1>استعادة كلمة السر</h1>' +
        '<p class="hint">اكتب رقم تليفونك (أو كودك)، وبعدها سؤال الأمان أو كود من الدعم، وتحط كلمة سر جديدة.</p>' +
        '<div class="fld"><span>رقم التليفون أو الكود</span>' +
          '<input id="fid" class="codein txt" type="tel" inputmode="tel" dir="ltr" autocomplete="username" placeholder="01xxxxxxxxx">' +
          '<em class="fmsg" id="e_fid"></em></div>' +
        '<button class="btn-yellow" id="fgo">التالي</button>' +
        '<div id="fstep2"></div>' +
        '<a class="alt" href="#/login">رجعت أفتكرها؟ <b>دخول</b></a>' +
        '<a class="wa-btn" href="' + waLink('محتاج مساعدة في استعادة باسورد حسابي على المنصة') + '" target="_blank" rel="noopener">' +
          '<span class="wa-ic">✆</span> مش لاقي حسابك؟ كلم مستر علي على واتساب</a>' +
      '</div></div>';
    window.scrollTo(0, 0);
    var btn = document.getElementById('fgo');
    btn.addEventListener('click', function () {
      var id = document.getElementById('fid').value;
      fieldErr('fid', '');
      if (!String(id).trim()) { fieldErr('fid', 'اكتب رقمك'); return; }
      btn.disabled = true; btn.textContent = 'بندور…';
      Store.recoveryQuestion(id).then(function (q) {
        btn.disabled = false; btn.textContent = 'التالي';
        if (q === 'NOUSER') {
          document.getElementById('fstep2').innerHTML = '<p class="hint" style="color:#b42318;line-height:1.8">مفيش حساب بالرقم أو الكود ده. راجع الرقم اللي سجلت بيه، أو كلم مستر علي على واتساب.</p>';
          return;
        }
        if (q === 'NOQ' || !q) { forgotStepCode(id); return; }
        forgotStep2(id, q);
      }, function (e) {
        btn.disabled = false; btn.textContent = 'التالي';
        fieldErr('fid', (e && e.message) || 'حصلت مشكلة، جرب تاني');
      });
    });
    document.getElementById('fid').addEventListener('keydown', function (e) { if (e.key === 'Enter') btn.click(); });
  }

  /* الحساب اللي ملوش سؤال أمان: كود استرجاع من الدعم، والطالب بيختار باسورده بنفسه */
  function forgotStepCode(ident) {
    var box = document.getElementById('fstep2');
    box.innerHTML =
      '<div style="background:#fff8e6;border:1.5px solid #ffe1a1;border-radius:14px;padding:12px 14px;margin:0 0 14px;text-align:right">' +
        '<div style="font-size:14.5px;color:#7a5a00;line-height:1.8">الحساب ده ملوش سؤال أمان، فمحتاج كود استرجاع من الدعم.</div></div>' +
      '<div class="fld"><span>كود الاسترجاع</span>' +
        '<input id="fcode" class="codein txt" dir="ltr" autocomplete="one-time-code" placeholder="XXXX-XXXX" style="text-align:center;letter-spacing:2px;font-weight:900"><em class="fmsg" id="e_fcode"></em></div>' +
      '<div class="fld"><span>كلمة السر الجديدة</span><input id="cpw1" class="codein txt" type="password" autocomplete="new-password" placeholder="٨ حروف على الأقل"><em class="fmsg" id="e_cpw1"></em></div>' +
      '<div class="fld"><span>الجديدة تاني</span><input id="cpw2" class="codein txt" type="password" autocomplete="new-password"><em class="fmsg" id="e_cpw2"></em></div>' +
      '<button class="btn-yellow" id="creset" style="width:100%">حط كلمة السر الجديدة</button>';
    var first = document.getElementById('fgo');
    if (first) first.style.display = 'none';
    var idf = document.getElementById('fid');
    if (idf) idf.readOnly = true;
    var b = document.getElementById('creset');
    b.addEventListener('click', function () {
      var c = document.getElementById('fcode').value;
      var p1 = document.getElementById('cpw1').value;
      var p2 = document.getElementById('cpw2').value;
      fieldErr('fcode', ''); fieldErr('cpw1', ''); fieldErr('cpw2', '');
      if (!String(c).trim()) return fieldErr('fcode', 'اكتب كود الاسترجاع');
      if (String(p1).length < 8) return fieldErr('cpw1', 'كلمة السر ٨ حروف على الأقل');
      if (p1 !== p2) return fieldErr('cpw2', 'الكلمتين مش زي بعض');
      b.disabled = true; b.textContent = 'بنحفظ…';
      Store.resetWithCode(ident, c, p1).then(function () {
        var pf = document.getElementById('fid');
        if (pf && pf.closest('.fld')) pf.closest('.fld').style.display = 'none';
        box.innerHTML =
          '<div style="background:#e9f9ef;border:1.5px solid #b7e4c7;border-radius:18px;padding:18px 14px;text-align:center;margin:16px 0">' +
            '<div style="font-size:35px;line-height:1">✅</div>' +
            '<b style="display:block;margin-top:8px;font-size:20px;color:#0f5132">كلمة السر اتغيرت</b>' +
            '<span style="display:block;margin-top:4px;font-size:15px;color:#3d6b52">ادخل بكلمة السر الجديدة دلوقتي</span>' +
          '</div>' +
          '<a class="btn-yellow" href="#/login" style="display:block;text-align:center;text-decoration:none;line-height:44px">دخول</a>';
        window.scrollTo(0, 0);
      }, function (e) {
        b.disabled = false; b.textContent = 'حط كلمة السر الجديدة';
        var m = String((e && e.message) || 'حصلت مشكلة، جرب تاني');
        if (/الكود|كود/.test(m)) fieldErr('fcode', m); else fieldErr('cpw1', m);
      });
    });
  }

  function forgotStep2(ident, q) {
    var box = document.getElementById('fstep2');
    box.innerHTML =
      '<div class="fld"><span>سؤال الأمان بتاعك</span>' +
        '<div class="codein txt" style="background:#f6f2ff;border:1.5px solid #ddd6ee;font-weight:700">' + esc(q) + '</div></div>' +
      '<div class="fld"><span>الإجابة</span><input id="fans" class="codein txt" autocomplete="off" placeholder="اكتب إجابتك"><em class="fmsg" id="e_fans"></em></div>' +
      '<div class="fld"><span>كلمة السر الجديدة</span><input id="fpw1" class="codein txt" type="password" autocomplete="new-password" placeholder="٨ حروف على الأقل"><em class="fmsg" id="e_fpw1"></em></div>' +
      '<div class="fld"><span>الجديدة تاني</span><input id="fpw2" class="codein txt" type="password" autocomplete="new-password"><em class="fmsg" id="e_fpw2"></em></div>' +
      '<button class="btn-yellow" id="freset" style="width:100%">حط كلمة السر الجديدة</button>';
    var first = document.getElementById('fgo');
    if (first) first.style.display = 'none';
    var idf = document.getElementById('fid');
    if (idf) idf.readOnly = true;
    var b = document.getElementById('freset');
    b.addEventListener('click', function () {
      var a = document.getElementById('fans').value;
      var p1 = document.getElementById('fpw1').value;
      var p2 = document.getElementById('fpw2').value;
      fieldErr('fans', ''); fieldErr('fpw1', ''); fieldErr('fpw2', '');
      if (!String(a).trim()) return fieldErr('fans', 'اكتب إجابتك');
      if (String(p1).length < 8) return fieldErr('fpw1', 'كلمة السر ٨ حروف على الأقل');
      if (p1 !== p2) return fieldErr('fpw2', 'الكلمتين مش زي بعض');
      b.disabled = true; b.textContent = 'بنحفظ…';
      Store.resetPassword(ident, a, p1).then(function () {
        var pfld = document.getElementById('fid');
        if (pfld && pfld.closest('.fld')) pfld.closest('.fld').style.display = 'none';
        box.innerHTML =
          '<div style="background:#e9f9ef;border:1.5px solid #b7e4c7;border-radius:18px;padding:18px 14px;text-align:center;margin:16px 0">' +
            '<div style="font-size:35px;line-height:1">✅</div>' +
            '<b style="display:block;margin-top:8px;font-size:20px;color:#0f5132">كلمة السر اتغيرت</b>' +
            '<span style="display:block;margin-top:4px;font-size:15px;color:#3d6b52">ادخل بكلمة السر الجديدة دلوقتي</span>' +
          '</div>' +
          '<a class="btn-yellow" href="#/login" style="display:block;text-align:center;text-decoration:none;line-height:44px">دخول</a>';
        window.scrollTo(0, 0);
      }, function (e) {
        b.disabled = false; b.textContent = 'حط كلمة السر الجديدة';
        var m = String((e && e.message) || 'حصلت مشكلة، جرب تاني');
        if (/الإجابة/.test(m)) fieldErr('fans', m); else fieldErr('fpw1', m);
      });
    });
  }

  function renderLogin() { loginScreen(); }
  function renderForgot() { forgotScreen(); }
  function renderSignup() { signupScreen(); }

  /* ---------- ٢ لوحة الطالب ---------- */
  function hello() {
    var u = (window.Store && Store.currentUser()) || {};
    var nm = (u.name || '').trim();
    return nm ? 'أهلاً بيك يا <em>' + esc(nm.split(' ')[0]) + '</em>' : 'أهلاً بيك';
  }

  function renderDash() {
    setTimeout(campDailyNotify, 1500);
    setTheme('theme-dash');
    var st = allStats();
    var u = (window.Store && Store.currentUser()) || {};
    app.innerHTML = '<div class="app">' +
      '<header class="appbar">' +
        '<a class="mk mkp" href="#/home" aria-label="ذاكرلي"></a>' +
        '<span class="appbar-title">لوحة الطالب</span>' +
        bellHtml() +
        '<button class="ic" id="out" aria-label="خروج">' + PI.logout + '</button>' +
      '</header>' +
      waBanner() +
      '<section class="dash-hero">' +
        '<div class="dh-top"><span class="kicker">تالتة ثانوي</span>' +
          '<span class="dh-code">كودك ' + esc(u.code || '') + '</span></div>' +
        '<h1 class="display">' + hello() + '</h1>' +
        '<p>كل حاجة محفوظة في حسابك: الدروس اللي شوفتها، وامتحاناتك ودرجاتك.</p>' +
        installHTML() +
        '<div class="dh-stats">' +
          '<div class="dh-stat hi"><b>' + points() + '</b><span>نقاطك</span></div>' +
          '<div class="dh-stat"><b>' + ar(st.done) + '/' + ar(st.total) + '</b><span>فصول خلصتها</span></div>' +
          '<div class="dh-stat"><b>' + ar(st.best) + '٪</b><span>أفضل نتيجة</span></div>' +
        '</div>' +
      '</section>' +
      waGroupBtn('wa-wide') +
      annBanner() +
      '<div class="trkhome">' + trackChipsHTML() + '</div>' +
      campBanner() +
      '<h2 class="sec-t">روح فين؟</h2>' +
      '<div class="qgrid">' +
        '<a class="qcard wide cobalt" href="#/subjects"><span class="qi">' + PI.subjects + '</span>' +
          '<b>الدروس والمحاضرات</b><span>' + st.total + ' باب في ' + st.subjects + ' مواد</span></a>' +
        '<a class="qcard" href="#/interactive"><span class="qi">' + PI.play + '</span><b>المحتوى التفاعلي</b><span>تدريب سريع</span></a>' +
        '<a class="qcard" href="#/notes"><span class="qi">' + PI.bell + '</span><b>خلي بالك</b><span>اللي فاضل عليك</span></a>' +
        '<a class="qcard wide lime" href="#/plan"><span class="qi">' + PI.sprint + '</span><b>واقف فين؟</b><span>خطة النهاردة بالساعة</span></a>' +
        '<a class="qcard wide cobalt" href="#/ask"><span class="qi">' + PI.exam + '</span><b>اسأل ذاكرلي</b><span>اكتب سؤالك وهتلاقي الشرح</span></a>' +
        '<a class="qcard" href="#/schedule"><span class="qi">' + PI.calendar + '</span><b>جدول المحاضرات</b><span>اللي نزل جديد</span></a>' +
        '<a class="qcard" href="#/camps"><span class="qi">' + PI.medal + '</span><b>المعسكرات</b><span>مراجعة مكثفة يوم بيوم</span></a>' +
        '<a class="qcard" href="#/me"><span class="qi">' + PI.user + '</span><b>خاص بي</b><span>بياناتك وامتحاناتك</span></a>' +
        '<a class="qcard" href="#/subs"><span class="qi">' + PI.card + '</span><b>اشتراكاتي</b><span>تقدمك في المواد</span></a>' +
        '<a class="qcard wide cobalt" href="#/board"><span class="qi">' + PI.board + '</span>' +
          '<b>لوحة الطلبة</b><span>اشرح · اطلب مساعدة · ساعد غيرك</span></a>' +
        '<a class="qcard" href="#/study"><span class="qi">' + PI.study + '</span><b>طريقة المذاكرة</b><span>٩ مسارات · ٣٦ محطة</span></a>' +
        '<a class="qcard" href="#/honor"><span class="qi">' + PI.medal + '</span><b>لوحة الشرف</b><span>نقاطك وشاراتك</span></a>' +
        '<a class="qcard" href="#/sprint"><span class="qi">' + PI.sprint + '</span><b>سبرنت المذاكرة</b><span>لعبة أوفلاين</span></a>' +
        '<a class="qcard wide lime" href="#/break"><span class="qi">' + PI.play + '</span>' +
          '<b>استراحة · لودو</b><span>العب مع الكمبيوتر أو صاحبك</span></a>' +
      '</div>' +
      '<button class="btn-out" id="out2">تسجيل خروج</button>' +
    '</div>';
    var out = function () { Store.signOut(); DB = {}; go('#/'); };
    document.getElementById('out').addEventListener('click', out);
    document.getElementById('out2').addEventListener('click', out);
    wireTrackChips(renderDash);
    wireAnn();
    wireInstall();
    window.scrollTo(0, 0);
  }

  /* ---------- ٢ز استراحة · لودو ---------- */
  function loadLudo(cb) {
    if (window.Ludo) return cb(null);
    var s = document.createElement('script');
    s.src = 'ludo.js?v=209';
    s.onload = function () { cb(null); };
    s.onerror = function () { cb(new Error('load')); };
    document.head.appendChild(s);
  }
  function renderBreak(code) {
    setTheme('theme-dash');
    var head = '<div class="strip"><a class="ic" href="#/home" aria-label="رجوع">' + IC.back + '</a><span class="strip-brand">استراحة</span></div>';
    app.innerHTML = '<div class="dash">' + head + '<div class="empty" style="padding:34px 16px">بيتحمّل…</div></div>';
    loadLudo(function (err) {
      if (err || !window.Ludo) {
        app.innerHTML = '<div class="dash">' + head + '<div style="margin:18px 16px;background:#fff;border-radius:18px;padding:18px;color:#4a4463">مش قادر أحمّل اللعبة، جرب تاني.</div></div>';
        return;
      }
      Ludo.mount(app, { code: code || '' });
    });
    window.scrollTo(0, 0);
  }

  function renderSoon(what) {
    setTheme('theme-dash');
    var names = { interactive: 'المحتوى التفاعلي', notes: 'خلي بالك', me: 'خاص بي', subs: 'اشتراكاتي', feedback: 'شاركنا رأيك' };
    app.innerHTML = '<div class="dash"><div class="strip"><a class="ic" href="#/home">' + IC.back + '</a><span class="strip-brand">' + esc(names[what] || '') + '</span></div>' +
      '<div class="soon"><span>قريب</span></div></div>';
    window.scrollTo(0, 0);
  }

  /* ---------- ٢ب خاص بي ---------- */
  function fmtDate(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    return d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear();
  }
  function examRows() {
    var out = [];
    (window.SUBJECTS || []).forEach(function (s) {
      Object.keys(DB[s.id] || {}).forEach(function (k) {
        var e = DB[s.id][k] && DB[s.id][k].exam;
        if (!e || e.best == null) return;
        var n = parseInt(String(k).replace(/^p/, ''), 10);
        var kind = 'امتحان', nm = '';
        if (String(k) === 'practice') { kind = 'تدريب'; nm = 'المحتوى التفاعلي'; }
        (s.chapters || []).forEach(function (c) {
          if (c.exam === n) { kind = 'امتحان الباب'; nm = c.name; }
        });
        if (!nm) {
          (s.chapters || []).forEach(function (c) {
            (c.parts || []).forEach(function (p) { if (p.exam === n && !nm) { kind = 'امتحان الدرس'; nm = p.t; } });
          });
        }
        out.push({ subj: s.name, kind: kind, name: nm || 'امتحان', best: e.best, total: e.total, at: e.at || '' });
      });
    });
    out.sort(function (a, b) { return (Date.parse(b.at) || 0) - (Date.parse(a.at) || 0); });
    return out;
  }

  function renderMe() {
    setTheme('theme-dash');
    var u = (window.Store && Store.currentUser()) || {};
    var st = allStats();
    var h = '<div class="dash">' +
      '<div class="strip"><a class="ic" href="#/home">' + IC.back + '</a><span class="strip-brand">خاص بي</span></div>' +
      '<div class="dcode" style="margin-top:6px"><span>اسمك في المنصة</span><b id="menm">' + esc(u.name || '') + '</b></div>' +
      '<div class="dcode"><span>كودك في المنصة</span><b>' + esc(u.code || '') + '</b></div>' +
      '<div class="dcode"><span>رقم الدخول</span><b dir="ltr">' + (u.phone ? '01•••••' + String(u.phone).slice(-4) : '—') + '</b></div>' +
      '<div class="achievements">' +
        '<div class="ach"><span class="spark">★</span><b>' + points() + '</b><span>نقاطك</span></div>' +
        '<div class="ach"><b>' + ar(st.done) + '/' + ar(st.total) + '</b><span>فصول خلصتها</span></div>' +
        '<div class="ach"><b>' + ar(st.best) + '٪</b><span>أفضل نتيجة</span></div>' +
      '</div>' +
      '<div id="medet" style="background:var(--paper);border:2.5px solid var(--ink);border-radius:20px;padding:14px 16px;margin:12px 0;box-shadow:3px 3px 0 var(--ink);color:var(--ink)">' +
        '<div class="merow"><span>المحافظة</span><b id="megov" style="color:var(--ink)">…</b></div>' +
        '<div class="merow"><span>النوع</span><b id="megnd" style="color:var(--ink)">…</b></div>' +
        '<div class="merow"><span>تاريخ الميلاد</span><b id="mebd" style="color:var(--ink)">…</b></div>' +
        '<div class="merow"><span>اشتراك المعسكرات</span><b id="mecamp" style="color:var(--ink)">…</b></div>' +
        '<div class="merow"><span>مسارك</span>' +
          '<select id="metrk" class="codein txt" style="max-width:62%;padding:8px 10px;font-size:15px">' +
            '<option value="science">علوم</option><option value="math">رياضة</option><option value="literary">أدبي</option><option value="azhar-science">أزهر علمي</option><option value="azhar-literary">أزهر أدبي</option></select></div>' +
      '</div>' +
      '<h2 class="sec-t" style="font-size:18px">امتحاناتك</h2>' +
      '<div id="meex" style="background:var(--paper);border:2.5px solid var(--ink);border-radius:20px;padding:6px 14px;box-shadow:3px 3px 0 var(--ink);color:var(--ink)"></div>' +
      '<h2 class="sec-t" style="font-size:18px">تغيير كلمة السر</h2>' +
      '<div style="background:#fff;border-radius:18px;padding:14px 16px 18px;box-shadow:0 6px 20px rgba(60,20,120,.08);color:var(--ink)">' +
        '<div class="fld"><span>كلمة السر الحالية</span><input id="opw" class="codein txt"  type="password" autocomplete="current-password"><em class="fmsg" id="e_opw"></em></div>' +
        '<div class="fld"><span>كلمة السر الجديدة</span><input id="npw" class="codein txt"  type="password" autocomplete="new-password" placeholder="٨ حروف على الأقل"><em class="fmsg" id="e_npw"></em></div>' +
        '<div class="fld"><span>الجديدة تاني</span><input id="npw2" class="codein txt"  type="password" autocomplete="new-password"><em class="fmsg" id="e_npw2"></em></div>' +
        '<button class="btn-yellow" id="pwgo" style="width:100%">احفظ كلمة السر</button>' +
      '</div>' +
      '<h2 class="sec-t" style="font-size:18px">سؤال الأمان</h2>' +
      '<div style="background:#fff;border-radius:18px;padding:14px 16px 18px;box-shadow:0 6px 20px rgba(60,20,120,.08);color:var(--ink)">' +
        '<p id="reqst" style="font-size:15px;color:var(--muted);line-height:1.8;margin:0 0 10px">…</p>' +
        '<div class="fld"><span>اختار سؤال</span>' +
          '<select id="rq" class="codein txt" style="padding:9px 10px;font-size:15.5px"></select></div>' +
        '<div class="fld"><span>الإجابة</span>' +
          '<input id="ra" class="codein txt"  autocomplete="off" placeholder="اكتب إجابتك"><em class="fmsg" id="e_ra"></em></div>' +
        '<button class="btn-yellow" id="rgo" style="width:100%">احفظ سؤال الأمان</button>' +
      '</div>' +
      '<a class="wa-btn" id="wahelp" href="' + esc(waHelp()) + '" target="_blank" rel="noopener">' +
        '<span class="wa-ic">✆</span> مش لاقي حسابك؟ كلم مستر علي على واتساب</a>' +
    '</div>';
    app.innerHTML = h;
    window.scrollTo(0, 0);

    var mec = document.getElementById('mecamp');
    if (mec) {
      if (campAccessFail) mec.textContent = 'مش قادر أتأكد دلوقتي — جرّب تاني';
      else if (campPaid) {
        mec.textContent = 'مشترك ✓';
        try { Store.campSince().then(function (d) {
          if (d) mec.textContent = 'مشترك ✓ — من ' + fmtDate(String(d).slice(0, 10));
        }, function () {}); } catch (err) {}
      } else if (CCFG().enabled) mec.textContent = 'مش مشترك — ' + ar(CCFG().price) + ' جنيه لكل المواد';
      else mec.textContent = 'المعسكرات مفتوحة للكل';
    }
    /* بيانات الحساب من صفه في السيرفر */
    if (window.Store && Store.fullProfile) {
      Store.fullProfile().then(function (p) {
        if (!p) return;
        var g = document.getElementById('megov'), gd = document.getElementById('megnd'), bd = document.getElementById('mebd'), nm = document.getElementById('menm');
        if (g) g.textContent = p.governorate || '—';
        if (gd) gd.textContent = p.gender === 'male' ? 'ذكر' : p.gender === 'female' ? 'أنثى' : '—';
        if (bd) bd.textContent = p.birthdate ? fmtDate(p.birthdate) : '—';
        if (nm && p.name) nm.textContent = p.name;
      }).catch(function () {
        ['megov', 'megnd', 'mebd'].forEach(function (id) { var el = document.getElementById(id); if (el) el.textContent = '—'; });
      });
    }

    /* كل امتحان بدرجته وتاريخه */
    var ex = document.getElementById('meex'), rows = examRows();
    if (!rows.length) {
      ex.innerHTML = '<div style="padding:16px 0;color:var(--muted);text-align:center">لسه ما عملتش أي امتحان. أول ما تخلّص امتحان، درجتك وتاريخها هيظهروا هنا.</div>';
    } else {
      ex.innerHTML = rows.map(function (r) {
        var pct = r.total ? Math.round(r.best / r.total * 100) : 0;
        return '<div style="display:flex;align-items:center;gap:10px;padding:11px 0;border-bottom:2px solid var(--butter)">' +
          '<span style="flex:1;min-width:0"><b style="display:block;font-size:15.5px">' + esc(r.name) + '</b>' +
          '<span style="font-size:13.5px;color:var(--muted)">' + esc(r.subj) + ' · ' + esc(r.kind) + (r.at ? ' · ' + fmtDate(r.at) : '') + '</span></span>' +
          '<b style="font-size:16.5px;color:var(--cobalt-d)">' + ar(r.best) + '/' + (r.total == null ? '—' : ar(r.total)) + '</b>' +
          '<span style="font-size:13.5px;color:var(--muted);min-width:34px;text-align:left">' + ar(pct) + '٪</span></div>';
      }).join('');
    }

    /* المسار: علوم / رياضة */
    var trksel = document.getElementById('metrk');
    if (trksel) {
      trksel.value = myTrack();
      trksel.addEventListener('change', function () {
        var v = trksel.value;
        trksel.disabled = true;
        Store.setTrack(v).then(function () {
          toast('مسارك بقى ' + TRACK_AR(v));
          setTimeout(function () { location.reload(); }, 700);
        }, function (e) {
          trksel.disabled = false;
          trksel.value = myTrack();
          toast((e && e.message) || 'مش قادر أغيّر المسار، جرب تاني');
        });
      });
    }

    /* تغيير كلمة السر */
    document.getElementById('pwgo').addEventListener('click', function () {
      var o = document.getElementById('opw').value, n1 = document.getElementById('npw').value, n2 = document.getElementById('npw2').value;
      fieldErr('opw', ''); fieldErr('npw', ''); fieldErr('npw2', '');
      if (!o) return fieldErr('opw', 'اكتب كلمة السر الحالية');
      if (String(n1).length < 8) return fieldErr('npw', 'كلمة السر الجديدة ٨ حروف على الأقل');
      if (n1 !== n2) return fieldErr('npw2', 'الكلمتين مش زي بعض');
      var btn = document.getElementById('pwgo');
      btn.disabled = true; btn.textContent = 'بيتحفظ…';
      Store.changePassword(o, n1).then(function () {
        btn.disabled = false; btn.textContent = 'احفظ كلمة السر';
        document.getElementById('opw').value = ''; document.getElementById('npw').value = ''; document.getElementById('npw2').value = '';
        toast('كلمة السر اتغيرت');
      }).catch(function (e) {
        btn.disabled = false; btn.textContent = 'احفظ كلمة السر';
        var m = String((e && e.message) || 'مش قادر أغيّر كلمة السر، جرب تاني');
        if (/الحالية/.test(m)) fieldErr('opw', m); else toast(m);
      });
    });

    /* سؤال الأمان: بيتحفظ عشان لو نسيت الباسورد تعمل واحد جديد لوحدك */
    var rqSel = document.getElementById('rq');
    if (rqSel) {
      REC_Q.forEach(function (q) {
        var o = document.createElement('option');
        o.value = q; o.textContent = q; rqSel.appendChild(o);
      });
      Store.myRecovery().then(function (q) {
        var el = document.getElementById('reqst');
        if (!el) return;
        if (q) {
          el.textContent = 'سؤالك الحالي: ' + q + ' — تقدر تغيّره من هنا في أي وقت.';
          rqSel.value = q;
        } else {
          el.innerHTML = '<b style="color:#b42318">لسه ملوش سؤال أمان.</b> حطه دلوقتي عشان لو نسيت كلمة السر تعمل واحدة جديدة لوحدك من غير ما تكلم حد.';
        }
      });
      document.getElementById('rgo').addEventListener('click', function () {
        var q = rqSel.value, a = document.getElementById('ra').value;
        fieldErr('ra', '');
        if (!String(a).trim()) return fieldErr('ra', 'اكتب إجابة سؤال الأمان');
        var b = document.getElementById('rgo');
        b.disabled = true; b.textContent = 'بيتحفظ…';
        Store.setRecovery(q, a).then(function () {
          b.disabled = false; b.textContent = 'احفظ سؤال الأمان';
          document.getElementById('ra').value = '';
          var el = document.getElementById('reqst');
          if (el) el.textContent = 'سؤالك الحالي: ' + q + ' — تقدر تغيّره من هنا في أي وقت.';
          toast('سؤال الأمان اتحفظ');
        }, function (e) {
          b.disabled = false; b.textContent = 'احفظ سؤال الأمان';
          fieldErr('ra', (e && e.message) || 'مش قادر أحفظ سؤال الأمان، جرب تاني');
        });
      });
    }
  }





  /* ---------- ٢و اشتراكاتي ---------- */
  function renderSubs() {
    setTheme('theme-dash');
    var h = '<div class="dash">' +
      '<div class="strip"><a class="ic" href="#/home">' + IC.back + '</a><span class="strip-brand">اشتراكاتي</span></div>' +
      '<p style="color:var(--muted);margin:6px 4px 12px;font-size:15px;line-height:1.7">منصة ذاكرلي باشتراك — ' + ar(150) + ' جنيه للسنة كلها وشامل المعسكرات. معاك ' + ar(3) + ' دروس تجربة.</p>' +
      '<div style="background:var(--paper);border:2.5px solid var(--ink);border-radius:20px;padding:6px 14px;box-shadow:3px 3px 0 var(--ink);color:var(--ink)">';
    shownSubjects().forEach(function (s) {
      var st = subjStats(s), pct = st.total ? Math.round(st.done / st.total * 100) : 0;
      h += '<a href="#/s/' + s.id + '" style="display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:2px solid var(--butter);text-decoration:none;color:inherit">' +
        '<span style="flex:1;min-width:0"><b style="display:block;font-size:15.5px">' + esc(s.name) + '</b>' +
        '<span style="font-size:13.5px;color:var(--muted)">خلّصت ' + ar(st.done) + ' من ' + ar(st.total) + ' باب</span></span>' +
        '<span style="font-size:15.5px;font-weight:900;color:var(--cobalt-d)">' + ar(pct) + '٪</span></a>';
    });
    h += '</div>' +
      '<p style="color:var(--muted);margin:16px 4px 10px;font-size:15px;line-height:1.7">عايز تشترك في المعسكرات؟ كلمنا على واتساب وهنبعتلك كود على حسابك.</p>' +
      waSubBtn() + '</div>';
    app.innerHTML = h;
    window.scrollTo(0, 0);
  }

  /* ---------- ٢هـ المحتوى التفاعلي: تدريب ---------- */
  function poolFor(sid, n) {
    var c = chap(sid, n), out = [];
    if (!c) return out;
    function add(k) {
      var ex = (((content(sid, k) || {}).exam) || {});
      (ex.questions || []).forEach(function (q) { out.push(q); });
    }
    if (c.exam != null) add(c.exam);
    (c.parts || []).forEach(function (p) { if (p.exam != null) add(p.exam); });
    return out;
  }
  function renderInteractive(sid, n) {
    setTheme('theme-dash');
    var head = '<div class="strip"><a class="ic" href="' + (sid ? '#/interactive' : '#/home') + '">' + IC.back + '</a><span class="strip-brand">المحتوى التفاعلي</span></div>';
    if (sid && n) return runPractice(sid, n, head);
    if (sid) {
      var s = subj(sid);
      if (!s) return renderInteractive('', 0);
      var h = '<div class="dash">' + head +
        '<p style="color:var(--muted);margin:6px 4px 12px;font-size:15px">اختار الباب اللي عايز تتدرب عليه.</p>' +
        '<div style="background:var(--paper);border:2.5px solid var(--ink);border-radius:20px;padding:6px 14px;box-shadow:3px 3px 0 var(--ink);color:var(--ink)">';
      var any = false;
      shownChapters(s).forEach(function (c) {
        var q = poolFor(sid, c.n);
        if (!q.length) return;
        any = true;
        h += '<a href="#/interactive/' + sid + '/' + c.n + '" style="display:flex;align-items:center;gap:10px;padding:12px 0;border-bottom:2px solid var(--butter);text-decoration:none;color:inherit">' +
          '<span style="flex:1;min-width:0"><b style="display:block;font-size:15.5px">' + esc(c.name) + '</b>' +
          '<span style="font-size:13.5px;color:var(--muted)">' + (q.length >= 10 ? '١٠ أسئلة عشوائية' : q.length + ' سؤال') + '</span></span>' +
          '<i class="chev">' + IC.next + '</i></a>';
      });
      if (!any) h += '<div style="padding:16px 0;color:var(--muted);text-align:center">مفيش أسئلة في المادة دي لسه.</div>';
      h += '</div></div>';
      app.innerHTML = h; window.scrollTo(0, 0); return;
    }
    var h2 = '<div class="dash">' + head +
      '<p style="color:var(--muted);margin:6px 4px 12px;font-size:15px">تدريب سريع: ١٠ أسئلة عشوائية من الباب، وكل سؤال بيقولك صح ولا غلط على طول.</p>' +
      '<div style="background:var(--paper);border:2.5px solid var(--ink);border-radius:20px;padding:6px 14px;box-shadow:3px 3px 0 var(--ink);color:var(--ink)">';
    shownSubjects().forEach(function (s) {
      var q = 0;
      shownChapters(s).forEach(function (c) { q += poolFor(s.id, c.n).length; });
      if (!q) return;
      h2 += '<a href="#/interactive/' + s.id + '" style="display:flex;align-items:center;gap:10px;padding:12px 0;border-bottom:2px solid var(--butter);text-decoration:none;color:inherit">' +
        '<span style="flex:1;min-width:0"><b style="display:block;font-size:15.5px">' + esc(s.name) + '</b>' +
        '<span style="font-size:13.5px;color:var(--muted)">' + q + ' سؤال متاح</span></span><i class="chev">' + IC.next + '</i></a>';
    });
    h2 += '</div></div>';
    app.innerHTML = h2; window.scrollTo(0, 0);
  }

  function runPractice(sid, n, head) {
    var s = subj(sid), c = chap(sid, n);
    if (!s || !c) return renderInteractive(sid, 0);
    var pool = poolFor(sid, n);
    var qs = prepQuestions(shuffleArr(pool).slice(0, 10), { shuffle: true });
    var total = qs.length, i = 0, score = 0, ans = new Array(total).fill(-1);
    var letters = ['أ', 'ب', 'ج', 'د', 'هـ', 'و', 'ز', 'ح', 'ط', 'ي'];
    var h = '<div class="dash">' + head +
      '<p style="color:var(--muted);margin:6px 4px 10px;font-size:14.5px">' + esc(s.name) + ' · ' + esc(c.name) + '</p>' +
      (pool.length < 10 ? '<p style="color:var(--verm-d);margin:0 4px 10px;font-size:14.5px">الباب ده فيه ' + pool.length + ' سؤال بس، فالتدريب هيكون ' + pool.length + ' أسئلة.</p>' : '') +
      '<div style="background:#fff;border-radius:18px;padding:16px 14px;box-shadow:0 6px 20px rgba(60,20,120,.08);color:var(--ink)" id="pwrap"></div></div>';
    app.innerHTML = h;
    var wrap = document.getElementById('pwrap');

    function draw() {
      var q = qs[i];
      var opts = q.o.map(function (o, k) {
        var cls = 'opt';
        if (ans[i] >= 0) {
          if (k === q.c) cls += ' right';
          else if (k === ans[i]) cls += ' wrong';
        }
        return '<button class="' + cls + '" data-k="' + k + '"><span class="kbd">' + letters[k] + '</span><span dir="auto">' + o + '</span></button>';
      }).join('');
      wrap.innerHTML = '<div style="display:flex;justify-content:space-between;font-size:14px;color:var(--muted);margin-bottom:8px">' +
          '<span>سؤال ' + ar(i + 1) + ' من ' + ar(total) + '</span><span>صح: ' + ar(score) + '</span></div>' +
        '<p dir="auto" style="font-size:17.5px;font-weight:800;margin:6px 0 12px;text-align:start">' + q.q + '</p>' +
        '<div class="opts">' + opts + '</div>' +
        '<div id="fb" style="min-height:26px;font-size:14.5px;font-weight:800;margin:10px 2px"></div>' +
        '<div class="nextbar"><button class="btn" id="pnx">' + (i === total - 1 ? 'خلص' : 'التالي') + '</button></div>';
      Array.prototype.forEach.call(wrap.querySelectorAll('.opt'), function (b) {
        b.addEventListener('click', function () {
          if (ans[i] >= 0) return;
          ans[i] = parseInt(b.getAttribute('data-k'), 10);
          var ok = ans[i] === q.c;
          if (ok) score++;
          draw();
          var fb = document.getElementById('fb');
          if (fb) { fb.textContent = ok ? 'صح' : 'غلط · الصح: ' + q.o[q.c]; fb.style.color = ok ? '#0f9d58' : '#d93025'; }
        });
      });
      document.getElementById('pnx').addEventListener('click', function () {
        if (ans[i] < 0) { toast('اختار إجابة الأول'); return; }
        if (i < total - 1) { i++; draw(); return; }
        finishP();
      });
    }
    function finishP() {
      var p = P(sid, 'practice');
      if (!p.exam || score > p.exam.best) p.exam = { best: score, total: total, at: new Date().toISOString() };
      else p.exam.at = new Date().toISOString();
      save();
      var pct = Math.round(score / total * 100);
      wrap.innerHTML = '<div style="text-align:center;padding:6px 0 4px">' +
          '<b style="font-size:35px;color:var(--cobalt-d)">' + ar(score) + '/' + ar(total) + '</b>' +
          '<div style="color:var(--muted);font-size:14.5px;margin-top:4px">' + ar(pct) + '٪ صح</div></div>' +
        '<div style="margin-top:14px">' + qs.map(function (q, k) {
          var ok = ans[k] === q.c;
          return '<div style="padding:8px 0;border-bottom:2px solid var(--butter);font-size:14.5px">' +
            '<b>' + (k + 1) + '. ' + q.q + '</b>' +
            '<div style="color:' + (ok ? '#0f9d58' : '#d93025') + ';margin-top:2px">' + (ok ? 'صح' : 'غلط · اخترت: ' + q.o[ans[k]] + ' · الصح: ' + q.o[q.c]) + '</div></div>';
        }).join('') + '</div>' +
        '<div class="nextbar"><button class="btn" id="pagain">تاني</button></div>';
      document.getElementById('pagain').addEventListener('click', function () { renderInteractive(sid, n); });
      window.scrollTo(0, 0);
    }
    draw();
  }

  /* ---------- ٢د خلي بالك ---------- */
  function pendingGroups() {
    var out = [];
    shownSubjects().forEach(function (s) {
      var chs = [];
      shownChapters(s).forEach(function (c) {
        var items = [];
        var cq = chQ(s.id, c);
        var cst = c.exam != null ? P(s.id, c.exam).exam : null;
        if (cq && !(cst && cst.best != null)) {
          items.push({ kind: 'امتحان الباب', name: c.name, q: cq, href: '#/s/' + s.id + '/p/' + c.exam + '/exam' });
        }
        (c.parts || []).forEach(function (p) {
          if (p.exam == null) return;
          var q = ((((content(s.id, p.exam) || {}).exam) || {}).questions || []).length;
          if (!q) return;
          var st = P(s.id, p.exam).exam;
          if (st && st.best != null) return;
          var lbl = ((((content(s.id, p.exam) || {}).exam) || {}).label) || p.t;
          items.push({ kind: 'امتحان الدرس', name: lbl, q: q, href: '#/s/' + s.id + '/p/' + p.exam + '/exam' });
        });
        if (items.length) chs.push({ chapter: c.name, items: items });
      });
      if (chs.length) out.push({ subj: s.name, chapters: chs });
    });
    return out;
  }
  function renderNotes() {
    setTheme('theme-dash');
    var groups = pendingGroups(), total = 0;
    groups.forEach(function (g) { g.chapters.forEach(function (c) { total += c.items.length; }); });
    var h = '<div class="dash">' +
      '<div class="strip"><a class="ic" href="#/home">' + IC.back + '</a><span class="strip-brand">خلي بالك</span></div>' +
      '<p style="color:var(--muted);margin:6px 4px 12px;font-size:15px;line-height:1.6">' +
        (total ? 'اللي لسه فاضل عليك، بالترتيب زي الكتاب. كل صف بيفتح امتحانه.' : 'مفيش حاجة فاضلة عليك دلوقتي.') +
      '</p>';
    groups.forEach(function (g) {
      h += '<h2 class="sec-t" style="font-size:18px">' + esc(g.subj) + '</h2>' +
        '<div style="background:var(--paper);border:2.5px solid var(--ink);border-radius:20px;padding:6px 14px;box-shadow:3px 3px 0 var(--ink);color:var(--ink)">';
      g.chapters.forEach(function (c) {
        h += '<div style="padding:10px 0 2px;border-bottom:2px solid var(--butter)">' +
          '<b style="display:block;font-size:15px;color:var(--cobalt-d);margin-bottom:4px">' + esc(c.chapter) + '</b>';
        c.items.forEach(function (it) {
          h += '<a href="' + it.href + '" style="display:flex;align-items:center;gap:10px;padding:9px 0;text-decoration:none;color:inherit">' +
            '<span class="ti" style="flex:0 0 auto;opacity:.7">' + IC.exam + '</span>' +
            '<span style="flex:1;min-width:0"><b style="display:block;font-size:15px">' + esc(it.name) + '</b>' +
            '<span style="font-size:13px;color:var(--muted)">' + esc(it.kind) + ' · ' + it.q + ' سؤال</span></span>' +
            '<i class="chev">' + IC.next + '</i></a>';
        });
        h += '</div>';
      });
      h += '</div>';
    });
    h += '</div>';
    app.innerHTML = h;
    window.scrollTo(0, 0);
  }

  /* ---------- الإشعارات: بتتولد من نشر الدروس نفسه ---------- */
  /* كل فيديو ليه وقت نشر كامل في publish-dates (تاريخ + ساعة). الدروس اللي نزلت في نفس المادة
     خلال ساعة من أول واحد بتتجمع في إشعار واحد. التواريخ القديمة (يوم بس) مش بتعمل إشعار. */
  var NOTIF_WINDOW = 3600000;
  function notifList() {
    var rows = lectureRows().filter(function (r) { return /\d{2}:\d{2}/.test(r.date) && r.t; });
    var by = {};
    rows.forEach(function (r) { (by[r.sid] = by[r.sid] || []).push(r); });
    var out = [];
    Object.keys(by).forEach(function (sid) {
      var list = by[sid].slice().sort(function (a, b) { return a.t - b.t; });
      var cur = null;
      list.forEach(function (r) {
        if (!cur || r.t - cur.start > NOTIF_WINDOW) { cur = { sid: sid, subj: r.subj, start: r.t, last: r.t, items: [] }; out.push(cur); }
        cur.items.push(r); cur.last = Math.max(cur.last, r.t);
      });
    });
    out.forEach(function (n) {
      n.key = n.sid + '@' + new Date(n.start).toISOString();
      n.count = n.items.length;
      var f = n.items[0];
      n.title = n.count === 1 ? 'درس جديد في ' + n.subj : n.count + ' دروس جديدة في ' + n.subj;
      n.body = n.count === 1 ? f.lesson : n.items.slice(0, 3).map(function (x) { return x.lesson; }).join(' · ') + (n.count > 3 ? ' و' + (n.count - 3) + ' كمان' : '');
      n.href = '#/s/' + f.sid + '/c/' + f.cn;
    });
    campsList().forEach(function (cp) {
      var s0 = campStart(cp).getTime(), now = Date.now();
      if (now < s0 - 7 * 86400000) return;
      out.push({ sid: 'camps', subj: 'المعسكرات', start: s0, last: Math.min(now, s0 + 3 * 86400000), count: 1,
        key: 'camp:' + cp.id,
        title: 'معسكر جديد: ' + cp.name + ' — ' + cp.sub,
        body: ar((cp.days || []).length) + ' معسكرات من ' + campDateTxt(campStart(cp)) + ' لـ ' + campDateTxt(campDayDate(cp, (cp.days || []).length)) + ' · كل معسكر بيفتح ٦ الصبح',
        href: '#/camps/' + cp.id });
    });
    out.push({ sid: 'pay', subj: 'اشتراك المنصة', start: PLATFORM_NOTICE_AT, last: PLATFORM_NOTICE_AT, count: 1,
      key: 'platform-paid-2026-12-31',
      title: 'منصة ذاكرلي بقت بفلوس',
      body: 'الاشتراك ١٥٠ جنيه للسنة كلها وشامل المعسكرات. الفترة اللي فاتت كانت تجربة مجانية وخلصت، ومعاك ٣ دروس تجربة. واللي مشترك في المعسكر يقدر يكمّل محتوى السنة بـ١٠٠ جنيه بس.',
      href: '#/subscribe' });
    out.push({ sid: 'new', subj: 'جديد في ذاكرلي', start: NEW_FEATURES_AT, last: NEW_FEATURES_AT, count: 1,
      key: 'new-features-2026-12-26',
      title: 'جديد في ذاكرلي: مسار أدبي · واقف فين؟ · اسأل ذاكرلي',
      body: 'مسار أدبي كامل، و«واقف فين؟» يقولك تذاكر إيه النهاردة بالساعة، و«اسأل ذاكرلي» يجاوبك على سؤالك في أي مادة',
      href: '#/home' });
    out.push({ sid: 'wa', subj: 'جروب ذاكرلي', start: WA_GROUP_AT, last: WA_GROUP_AT, count: 1,
      key: 'wa-group-2026-12-26',
      title: 'جروب ذاكرلي على واتساب اتعمل',
      body: 'انضم لجروب المنصة على واتساب — كل جديد يوصلك هناك',
      href: waGroupUrl() || '#/me', ext: !!waGroupUrl() });
    out.sort(function (a, b) { return b.last - a.last; });
    return out.slice(0, 30);
  }
  function unreadNotifs() {
    var rd = (window.Store && Store.getReads && Store.getReads()) || {};
    return notifList().filter(function (n) { return (rd[n.key] || 0) < n.count; });
  }
  function bellHtml() {
    var u = unreadNotifs().length;
    return '<a class="ic" id="bell" href="#/notifs" aria-label="الإشعارات" style="position:relative">' + PI.bell +
      (u ? '<b id="bellc" style="position:absolute;top:-5px;left:-5px;min-width:18px;height:18px;padding:0 4px;border-radius:9px;background:#ef4444;color:#fff;font-size:12.5px;line-height:18px;text-align:center">' + u + '</b>' : '') + '</a>';
  }
  var VAPID_PUBLIC = (window.VAPID_PUBLIC_KEY || 'BEc-UkK5sPukwqGHgreFD3kQQD_WwUYCRaQplNJ6-s6y-7sQf1-0qcmUF0TT8Tjum7zxcwmrPKEv__-mISQQIJg');
  function b64u(s) {
    var p = '='.repeat((4 - s.length % 4) % 4), b = (s + p).replace(/-/g, '+').replace(/_/g, '/'), r = atob(b), a = new Uint8Array(r.length);
    for (var i = 0; i < r.length; i++) a[i] = r.charCodeAt(i);
    return a;
  }
  function pushState() {
    var standalone = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
    var ios = /iphone|ipad|ipod/i.test(navigator.userAgent || '');
    if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) return ios && !standalone ? 'ios-install' : 'unsupported';
    if (Notification.permission === 'denied') return 'denied';
    return Notification.permission === 'granted' ? 'granted' : 'ask';
  }
  function usedEnough() {
    var o = (window.Store && Store.getOpened && Store.getOpened()) || {};
    return Object.keys(o).length >= 2 || examRows().length >= 1;
  }
  function pushCardHtml() {
    var st = pushState();
    var box = 'background:#fff;border-radius:18px;padding:14px 16px;margin:0 0 14px;box-shadow:0 6px 20px rgba(60,20,120,.08);color:var(--ink)';
    if (st === 'unsupported') return '';
    if (st === 'denied') return '<div style="' + box + '"><b>الإشعارات مقفولة على الجهاز ده</b><p style="margin:6px 0 0;font-size:14.5px;line-height:1.7;color:var(--muted)">لو قفلتها بالغلط: على كروم اضغط علامة القفل اللي جنب اسم الموقع فوق، واختار «الإشعارات» ← «السماح»، وبعدين اعمل تحديث للصفحة. على الآيفون: الإعدادات ← الإشعارات ← ذاكرلي ← اسمح.</p></div>';
    if (st === 'ios-install') return '<div style="' + box + '"><b>إشعارات الدروس الجديدة</b><p style="margin:6px 0 0;font-size:14.5px;line-height:1.7;color:var(--muted)">على الآيفون: افتح المنصة من Safari، اضغط زر المشاركة، واختار «إضافة إلى الشاشة الرئيسية»، وافتحها من هناك وفعّل الإشعارات.</p></div>';
    if (st === 'granted') return '<div style="' + box + '"><b>إشعارات الدروس الجديدة</b><p id="pushmsg" style="margin:6px 0 0;font-size:14.5px;color:var(--muted)">مفعّلة على الجهاز ده.</p></div>';
    if (!usedEnough()) return '';
    return '<div style="' + box + '"><b>عايز تعرف أول ما ينزل درس جديد؟</b><p id="pushmsg" style="margin:6px 0 10px;font-size:14.5px;line-height:1.7;color:var(--muted)">فعّل الإشعارات وهيجيلك تنبيه على الجهاز لما درس ينزل. وتقدر توقفها في أي وقت.<br>لو فاتح المنصة من جوه فيسبوك أو واتساب، افتحها الأول من كروم أو سفاري عشان الإشعارات تشتغل.</p><button class="btn-blue" id="pushon" type="button">فعّل الإشعارات</button></div>';
  }
  function wirePush() {
    var b = document.getElementById('pushon');
    if (!b) return;
    b.addEventListener('click', function () {
      var msg = document.getElementById('pushmsg');
      b.disabled = true;
      Notification.requestPermission().then(function (perm) {
        if (perm !== 'granted') throw new Error('الإذن مش متاح، تقدر تفعّله من إعدادات المتصفح');
        return navigator.serviceWorker.ready;
      }).then(function (reg) {
        return reg.pushManager.getSubscription().then(function (s) { return s || reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64u(VAPID_PUBLIC) }); });
      }).then(function (sub) { return Store.savePush(sub); }).then(function () {
        if (msg) msg.textContent = 'تمام، الإشعارات اتفعّلت على الجهاز ده.';
        b.style.display = 'none';
      }).catch(function (e) {
        b.disabled = false;
        if (msg) msg.textContent = String((e && e.message) || 'حصلت مشكلة، جرب تاني');
      });
    });
  }
  function ago(t) {
    var m = Math.round((Date.now() - t) / 60000);
    if (m < 1) return 'دلوقتي';
    if (m < 60) return 'من ' + m + ' دقيقة';
    var h = Math.round(m / 60);
    if (h < 24) return 'من ' + h + ' ساعة';
    return fmtDate(new Date(t).toISOString());
  }
  function renderNotifs() {
    setTheme('theme-dash');
    var list = notifList(), rd = Store.getReads() || {};
    var h = '<div class="dash"><div class="strip"><a class="ic" href="#/home">' + IC.back + '</a><span class="strip-brand">الإشعارات</span></div>' +
      '<div style="height:10px"></div>' + pushCardHtml();
    if (!list.length) {
      h += '<div style="background:var(--paper);border:2.5px solid var(--ink);border-radius:20px;padding:18px;text-align:center;color:var(--muted)">مفيش إشعارات لسه. أول ما ينزل درس جديد هتلاقيه هنا.</div>';
    } else {
      h += '<div style="background:var(--paper);border:2.5px solid var(--ink);border-radius:20px;padding:6px 14px;box-shadow:3px 3px 0 var(--ink);color:var(--ink)">' + list.map(function (n) {
        var un = (rd[n.key] || 0) < n.count;
        return '<a class="notif" data-unread="' + (un ? '1' : '0') + '" href="' + n.href + '"' + (n.ext ? ' target="_blank" rel="noopener"' : '') + ' style="display:flex;align-items:center;gap:10px;padding:12px 0;border-bottom:2px solid var(--butter);text-decoration:none;color:inherit">' +
          '<span style="width:9px;height:9px;border-radius:50%;flex:0 0 9px;background:' + (un ? '#ef4444' : 'transparent') + '"></span>' +
          '<span style="flex:1;min-width:0"><b style="display:block;font-size:15.5px">' + esc(n.title) + '</b>' +
          '<span style="font-size:14px;color:var(--muted)">' + esc(n.body) + '</span></span>' +
          '<span style="font-size:13.5px;color:var(--cobalt-d);font-weight:800">' + ago(n.last) + '</span></a>';
      }).join('') + '</div>';
    }
    app.innerHTML = h + '</div>';
    window.scrollTo(0, 0);
    wirePush();
    var un = list.filter(function (n) { return (rd[n.key] || 0) < n.count; }).map(function (n) { return { key: n.key, count: n.count }; });
    if (un.length) Store.markNotifsRead(un);
  }

/* ---------- اسأل ذاكرلي ---------- */
  /* تنضيف رد المساعد: نشيل رموز Markdown اللي بتظهر للطالب */
  function askClean(t, keepLatin) {
    var s = String(t == null ? '' : t);
    s = s.replace(/\r/g, '');
    if (keepLatin) {
      /* مادة الإنجليزي: بنسيب الحروف اللاتينية وبس بنشيل النجوم والرموز الزايدة */
      s = s.replace(/[*#`_^~|<>]/g, '');
      s = s.replace(/[ \t]{2,}/g, ' ');
      s = s.replace(/[ \t]+$/gm, '');
      s = s.replace(/\n{3,}/g, '\n\n');
      return s.trim();
    }
    s = s.replace(/[*#"'`_^~|<>(){}\[\]]/g, '');      /* رموز إنجليزية */
    s = s.replace(/[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*/g, '');  /* أي كلمة فيها حرف لاتيني تتشال بالكامل (H2O, biotic, DNA) */
    s = s.replace(/[ \t]{2,}/g, ' ');
    s = s.replace(/[ \t]+([،؛؟.!:])/g, '$1');
    s = s.replace(/^\s*[\-•]\s*/gm, '• ');
    s = s.replace(/[ \t]+$/gm, '');
    s = s.replace(/\n{3,}/g, '\n\n');
    s = s.replace(/^\s*•\s*$/gm, '');
    s = s.replace(/[ ]{2,}/g, ' ');
    s = s.replace(/\n\s*\n/g, '\n');
    return s.trim();
  }
  function askPrompt(q) {
    return 'انت مدرّس مصري بتشرح لتلميذ تالتة ثانوي (الثانوية العامة المصرية، نظام حديث ٢٠٢٧). ' +
      'اتكلم بالعامية المصرية البسيطة زي ما بتتكلم صاحبك، مش فصحى. ' +
      'اشرح خطوة خطوة في أجزاء صغيرة، وكل جزء بمثال من المنهج المصري. ' +
      'ممنوع أي كلمة إنجليزية أو حروف لاتينية أو رموز زي النجوم والأقواس. ' +
      'اكتب المعادلات الكيميائية والرموز العلمية بالكلمات العربية (ميّة، أكسجين، ثاني أكسيد الكربون) مش بالحروف اللاتينية. ' +
      'في الآخر اسأله سؤال واحد يتأكد إنه فهم. ' +
      'لو السؤال عام أو مش واضح (زي «منهج الأحياء»)، اسأله يحدد الدرس أو الفصل بدل ما تخترع إجابة. ' +
      'لو مش متأكد من معلومة، قول إنك مش متأكد. ' +
      'اكتب كل الرد بالعربي فقط. السؤال: ' + q;
  }

  /* سلسلة مزوّدين مجانيين من غير مفتاح: لو واحد رفض أو وصل للحد بنجرّب اللي بعده */
  var ASK_PROVIDERS = [
    function (p) { return 'https://text.pollinations.ai/' + encodeURIComponent(p) + '?model=openai'; },
    function (p) { return 'https://text.pollinations.ai/' + encodeURIComponent(p) + '?model=mistral'; },
    function (p) { return 'https://text.pollinations.ai/' + encodeURIComponent(p) + '?model=openai-fast'; }
  ];
  /* مكتبة إجابات المنصة: بندوّر بالكلمات المفتاحية واسم الدرس الأول */
  var ASK_ORD = { 'الأول': '1', 'أول': '1', 'الأولى': '1', 'اول': '1', 'التاني': '2', 'التانية': '2', 'الثاني': '2', 'الثانية': '2', 'التالت': '3', 'التالتة': '3', 'الثالث': '3', 'الثالثة': '3', 'الرابع': '4', 'الرابعة': '4', 'الخامس': '5', 'الخامسة': '5', 'السادس': '6', 'السادسة': '6' };
  function askNorm(w) {
    var x = String(w || '');
    if (ASK_ORD[x]) return ASK_ORD[x];
    if (/^وال/.test(x)) x = x.slice(1);   /* والإدارة ← الإدارة */
    if (/^ال/.test(x) && x.length > 4) x = x.slice(2);
    return x;
  }
  function askLibFind(q) {
    var lib = window.ASK_LIB || [];
    if (!lib.length) return null;
    var INTENT = ['أسباب', 'نتائج', 'أهمية', 'أنواع', 'فرق', 'مشكلة', 'حل'];
    var words = String(q || '').replace(/[^\u0600-\u06FFA-Za-z0-9\s]/g, ' ').split(/\s+/)
      .filter(function (w) { return w.length > 2 || /^[0-9\u0660-\u0669]+$/.test(w); }).map(askNorm);
    if (!words.length) return null;
    /* سؤال عام زي «منهج الأحياء» يروح للموديل يسأل عن الدرس، مش إجابة درس عشوائي */
    if (words.length <= 3 && words.indexOf('منهج') >= 0) return null;
    var best = null, bestScore = 0, bestHits = 0, bestKeyLen = 0;
    for (var i = 0; i < lib.length; i++) {
      var it = lib[i];
      var keys = (it.k || []).map(askNorm);
      var score = 0, hits = 0, keyLen = 0;
      for (var j = 0; j < words.length; j++) {
        if (INTENT.indexOf(words[j]) >= 0) continue;   /* كلمات النية بتتحسب لوحدها */
        for (var x = 0; x < keys.length; x++) {
          if (keys[x].indexOf(words[j]) >= 0 || words[j].indexOf(keys[x]) >= 0) {
            var isNum = /^[0-9]+$/.test(words[j]) || /^[0-9]+$/.test(keys[x]);
            score += isNum ? 6 : Math.min(words[j].length, keys[x].length);
            keyLen = Math.max(keyLen, keys[x].length); hits++; break;
          }
        }
      }
      /* مادة الإنجليزي: بنطابق الكلمات اللاتينية على نص الإجابة نفسها */
      if (it.s === 'english') {
        for (var L = 0; L < words.length; L++) {
          var lw = words[L];
          if (!/^[A-Za-z]{3,}$/.test(lw)) continue;
          if (String(it.a || '').toLowerCase().indexOf(lw.toLowerCase()) >= 0) { score += lw.length; hits++; }
        }
      }
      if (hits === 0) continue;                        /* لازم كلمة محتوى واحدة على الأقل */
      for (var n = 0; n < INTENT.length; n++) {
        if (words.indexOf(INTENT[n]) < 0) continue;
        if (String(it.a || '').indexOf(INTENT[n]) >= 0) score += 3;
        for (var y = 0; y < keys.length; y++) {
          if (keys[y].indexOf(INTENT[n]) >= 0) { score += 5; break; }   /* كلمة النية موجودة في كلمات الدرس نفسه */
        }
      }
      if (score > bestScore) { bestScore = score; best = it; bestHits = hits; bestKeyLen = keyLen; }
    }
    /* كلمة واحدة تكفي لو السؤال قصير والكلمة المطابقة اسم واضح (٤ حروف أو أكتر) */
    return (bestHits >= 2 || bestScore >= 6 || (words.length <= 2 && bestKeyLen >= 3)) ? best : null;
  }
  function askKey(q) { return String(q || '').replace(/\s+/g, ' ').trim().toLowerCase(); }
  function askCacheGet(q) {
    try {
      var all = JSON.parse(localStorage.getItem('zk_ask_cache') || '{}');
      var hit = all[askKey(q)];
      return hit && hit.a ? hit.a : '';
    } catch (e) { return ''; }
  }
  function askCacheSet(q, a) {
    try {
      var all = JSON.parse(localStorage.getItem('zk_ask_cache') || '{}');
      all[askKey(q)] = { a: a, t: Date.now() };
      var keys = Object.keys(all);
      if (keys.length > 200) { keys.sort(function (x, y) { return (all[x].t || 0) - (all[y].t || 0); }).slice(0, keys.length - 200).forEach(function (k) { delete all[k]; }); }
      localStorage.setItem('zk_ask_cache', JSON.stringify(all));
    } catch (e) {}
  }
  function askOnce(url, ms) {
    return new Promise(function (resolve, reject) {
      var done = false;
      var t = setTimeout(function () { if (!done) { done = true; reject(new Error('timeout')); } }, ms);
      fetch(url).then(function (r) { return r.text(); }).then(function (x) {
        if (done) return;
        done = true; clearTimeout(t);
        var s = String(x || '');
        if (!s || /Free limit reached|rate limit|Missing API key|402|429/i.test(s.slice(0, 300))) return reject(new Error('limit'));
        resolve(s);
      }, function (e) { if (!done) { done = true; clearTimeout(t); reject(e); } });
    });
  }
  /* بيرجع الرد أو بيرفض بـ limit / net */
  function askFetch(prompt) {
    var i = 0;
    function next() {
      if (i >= ASK_PROVIDERS.length) return Promise.reject(new Error('limit'));
      var url = ASK_PROVIDERS[i++](prompt);
      return askOnce(url, 22000).then(function (t) {
        /* لو الرد فاضي أو ضعيف بعد التنضيف، جرّب المزوّد اللي بعده */
        if (askClean(t).replace(/\s/g, '').length < 40) throw new Error('weak');
        return t;
      }).catch(function () { return next(); });
    }
    return next();
  }
  function renderAsk() {
    setTheme('theme-light');
    app.innerHTML = '<div class="app">' +
      '<header class="appbar">' +
        '<a class="ic" href="#/home" aria-label="رجوع">' + PI.back + '</a>' +
        '<span class="appbar-title">اسأل ذاكرلي</span>' +
        '<a class="mk mkp" href="#/home" aria-label="ذاكرلي"></a>' +
      '</header>' +
      '<div class="page-head">' +
        '<span class="kicker cobalt">مساعدك في أي مادة</span>' +
        '<h1 class="display">اسأل ذاكرلي</h1>' +
        '<p>اكتب سؤالك زي ما هو — مسألة رياضيات، أو معنى كلمة، أو تفسير ظاهرة — وهتلاقي الشرح خطوة بخطوة.</p>' +
      '</div>' +
      '<div class="askbox">' +
        '<textarea id="askq" class="codein txt" rows="4" placeholder="مثال: عايز أفهم ليه الجسم اللي على سطح مائل بيتحرك؟ أو: احسب تسارع عربية سرعتها من ٠ لـ٢٠ م/ث في ٤ ثواني"></textarea>' +
        '<button class="btn btn-cobalt btn-block" id="askgo" type="button">اسأل</button>' +
        '<div class="askhint">الرد من مساعد مجاني (نص بس، مش صور). لو المساعد مشغول، استنى نص دقيقة واضغط «اسأل تاني» — الإجابات اللي اتسألت قبل كده بترجع على طول.</div>' +
      '</div>' +
      '<div id="askout"></div></div>';
    window.scrollTo(0, 0);
    var out = document.getElementById('askout');
    document.getElementById('askgo').addEventListener('click', function () {
      var q = (document.getElementById('askq').value || '').trim();
      if (q.length < 4) { out.innerHTML = '<div class="note">اكتب سؤالك الأول.</div>'; return; }
      var btn = document.getElementById('askgo');
      btn.disabled = true; btn.textContent = 'بيفكر…';
      out.innerHTML = '<div class="askwait">ذاكرلي بيقرا سؤالك…</div>';
      function showAnswer(t, fromCache, fromLib) {
        btn.disabled = false; btn.textContent = 'اسأل تاني';
        /* الإنجليزي بس هو اللي بيظهر بحروفه اللاتينية */
        var keepLatin = (fromLib && lib && lib.s === 'english') || /[A-Za-z]/.test(q);
        out.innerHTML = (fromLib ? '<div class="askhint asklibtag">من شرح المنصة</div>' : (fromCache ? '<div class="askhint">إجابة محفوظة من سؤال زي ده.</div>' : '')) +
          '<div class="askans">' + esc(askClean(t, keepLatin)).replace(/\n/g, '<br>') + '</div>' +
          '<button class="btn btn-lime btn-block" id="askagain" type="button">اسأل سؤال تاني</button>';
        var ag = document.getElementById('askagain');
        if (ag) ag.addEventListener('click', function () { document.getElementById('askq').value = ''; document.getElementById('askq').focus(); out.innerHTML = ''; });
      }
      var lib = askLibFind(q);
      if (lib) { showAnswer(lib.a, false, true); return; }
      var cached = askCacheGet(q);
      if (cached) { showAnswer(cached, true); return; }
      askFetch(askPrompt(q)).then(function (t) {
        askCacheSet(q, t);
        showAnswer(t, false);
      }, function (e) {
        btn.disabled = false; btn.textContent = 'اسأل تاني';
        out.innerHTML = (e && e.message === 'limit')
          ? '<div class="note">المساعد المجاني مزنوق دلوقتي (الخدمة المجانية بتسمح برد واحد كل ٤٥ ثانية لكل شبكة). استنى نص دقيقة واضغط «اسأل تاني».</div>'
          : '<div class="note">معرفتش أوصل للمساعد. اتأكد من النت وجرّب تاني.</div>';
      });
    });
  }

/* ---------- واقف فين؟ — خطة النهاردة بالساعة ---------- */
  function planIsDone(sid, examN) {
    if (examN == null) return false;
    var e = P(sid, examN).exam;
    return !!(e && e.best != null);
  }
  function planRemaining(sid, c) {
    return (c.parts || []).filter(function (p) { return hasFilm(p) && !planIsDone(sid, p.exam); });
  }
  function planNextChapter(sid, cn) {
    var subs = shownSubjects();
    for (var i = 0; i < subs.length; i++) {
      if (subs[i].id !== sid) continue;
      var chs = shownChapters(subs[i]);
      for (var j = 0; j < chs.length; j++) {
        if (chs[j].n === cn) return chs[j + 1] || null;
      }
    }
    return null;
  }
  function buildPlan(sid, cn, hours) {
    var s = subj(sid);
    if (!s) return null;
    var chs = shownChapters(s), c = null;
    chs.forEach(function (x) { if (x.n === cn) c = x; });
    if (!c) return null;
    var total = Math.round(hours * 60);
    var rem = planRemaining(sid, c);
    var nx = null;
    if (!rem.length) { nx = planNextChapter(sid, cn); if (nx) rem = planRemaining(sid, nx.n); }
    var target = nx || c;
    var blocks = [];
    var used = 0;
    blocks.push({ m: 5, k: 'goal', t: 'اكتب هدفك في سطر: النهاردة هخلص ' + ar(Math.min(rem.length, Math.max(1, Math.floor((total - 25) / 40)))) + ' درس من «' + target.name + '»' });
    used += 5;
    var i = 0, round = 1;
    while (used + 30 <= total - 20 && i < rem.length) {
      blocks.push({ m: 30, k: 'study', t: 'ذاكرة: ' + rem[i].t, href: '#/s/' + sid + '/c/' + target.n, note: 'اقفل الموبايل، واكتب اللي فهمته في ٣ نقط' });
      used += 30; i++;
      if (used + 10 <= total - 20 && i < rem.length) {
        blocks.push({ m: 10, k: 'break', t: 'استراحة — قوم اتمشى أو اشرب حاجة، من غير موبايل' });
        used += 10;
      }
      round++;
    }
    if (used + 20 <= total) {
      var exN = target.exam != null ? target.exam : null;
      blocks.push({
        m: 20, k: 'exam',
        t: exN != null ? 'امتحن نفسك على اللي خلصته' : 'امتحن نفسك: ١٠ أسئلة من اللي ذاكرته',
        href: exN != null ? ('#/s/' + sid + '/p/' + exN + '/exam') : ('#/s/' + sid + '/c/' + target.n),
        note: 'من غير ما تفتح الملزمة — ده اللي بيقولك إنت واقف فين بجد'
      });
      used += 20;
    }
    var left = total - used;
    if (left >= 10) {
      blocks.push({ m: left, k: 'review', t: 'مراجعة سريعة: اقرأ اللي كتبته النهاردة، وعلّم على اللي لسه مش ثابت' });
      used += left;
    }
    return { blocks: blocks, chapter: target, subject: s, done: i, remaining: rem.length };
  }
  function planClock(startMin) {
    var h = Math.floor(startMin / 60) % 24, m = startMin % 60;
    var ap = h < 12 ? 'ص' : 'م', hh = h % 12; if (!hh) hh = 12;
    return ar(hh) + ':' + (m < 10 ? '٠' + ar(m) : ar(m)) + ' ' + ap;
  }
  function renderPlan() {
    setTheme('theme-light');
    var subs = shownSubjects();
    var now = new Date(), start = now.getHours() * 60 + now.getMinutes();
    var h = '<div class="app">' +
      '<header class="appbar">' +
        '<a class="ic" href="#/home" aria-label="رجوع">' + PI.back + '</a>' +
        '<span class="appbar-title">واقف فين؟</span>' +
        '<a class="mk mkp" href="#/home" aria-label="ذاكرلي"></a>' +
      '</header>' +
      '<div class="page-head">' +
        '<span class="kicker">خطة النهاردة</span>' +
        '<h1 class="display">واقف فين؟</h1>' +
        '<p>قوللي إنت خلصت لحد فين وكام ساعة فاضلة عندك النهاردة، وأنا أقسّمهالك بالساعة: تذاكر إيه، وامتى تستريح، وامتى تمتحن نفسك.</p>' +
      '</div>' +
      '<div class="planform">' +
        '<div class="pfrow"><span>المادة</span><select id="pls" class="codein txt">' +
          subs.map(function (s) { return '<option value="' + esc(s.id) + '">' + esc(s.name) + '</option>'; }).join('') +
        '</select></div>' +
        '<div class="pfrow"><span>إنت واقف في</span><select id="plc" class="codein txt"></select></div>' +
        '<div class="pfrow"><span>ساعات فاضلة النهاردة</span><select id="plh" class="codein txt">' +
          [1, 2, 3, 4, 5, 6].map(function (n) { return '<option value="' + n + '"' + (n === 2 ? ' selected' : '') + '>' + ar(n) + (n === 1 ? ' ساعة' : ' ساعات') + '</option>'; }).join('') +
        '</select></div>' +
        '<button class="btn btn-cobalt btn-block" id="plgo" type="button">اعمل خطة النهاردة</button>' +
      '</div>' +
      '<div id="plout"></div></div>';
    app.innerHTML = h;
    window.scrollTo(0, 0);
    var selS = document.getElementById('pls'), selC = document.getElementById('plc');
    function fillChapters() {
      var s = subj(selS.value);
      var chs = s ? shownChapters(s) : [];
      selC.innerHTML = chs.map(function (c) { return '<option value="' + c.n + '">الباب ' + ar(c.n) + ' — ' + esc(c.name) + '</option>'; }).join('') ||
        '<option value="">مفيش أبواب</option>';
    }
    fillChapters();
    selS.addEventListener('change', fillChapters);
    document.getElementById('plgo').addEventListener('click', function () {
      var cn = parseInt(selC.value, 10);
      var hrs = parseInt(document.getElementById('plh').value, 10) || 2;
      var p = buildPlan(selS.value, cn, hrs);
      var out = document.getElementById('plout');
      if (!p) { out.innerHTML = '<div class="note">اختار مادة وباب الأول.</div>'; return; }
      var t = start, rows = '';
      p.blocks.forEach(function (b) {
        var from = t, to = t + b.m;
        t = to;
        rows += '<div class="planrow k-' + b.k + '">' +
          '<div class="pl-time"><b>' + planClock(from) + '</b><span>' + planClock(to) + '</span></div>' +
          '<div class="pl-tx"><b>' + esc(b.t) + '</b>' + (b.note ? '<small>' + esc(b.note) + '</small>' : '') +
          (b.href ? '<a class="pl-go" href="' + esc(b.href) + '">افتح</a>' : '') + '</div>' +
          '<div class="pl-min">' + ar(b.m) + ' د</div></div>';
      });
      out.innerHTML = '<h2 class="sec-t">خطتك من ' + planClock(start) + ' لحد ' + planClock(t) + '</h2>' +
        '<div class="planbox">' + rows + '</div>' +
        '<div class="note">الخطة على «' + esc(p.chapter.name) + '» — فاضل فيها ' + ar(p.remaining) + ' درس. لو خلصت بدري، كمّل اللي بعدها؛ ولو اتأخرت، كمّل بكرة من نفس النقطة.</div>' +
        '<a class="btn btn-lime btn-block" href="#/s/' + esc(selS.value) + '/c/' + p.chapter.n + '">روح للباب وابدأ</a>';
      out.scrollIntoView({ block: 'start' });
    });
  }

  /* ---------- ٢ج جدول المحاضرات ---------- */
  function baseName(f) { return String(f || '').split('/').pop(); }
  function lectureRows() {
    var dates = window.PUBLISH_DATES || {}, out = [];
    shownSubjects().forEach(function (s) {
      shownChapters(s).forEach(function (c) {
        (c.parts || []).forEach(function (p) {
          if (!hasFilm(p)) return;
          var f = plist(p)[0];
          out.push({
            subj: s.name, chapter: c.name, lesson: p.t,
            date: dates[baseName(f)] || '',
            t: Date.parse(dates[baseName(f)] || '') || 0,
            sid: s.id, cn: c.n
          });
        });
      });
    });
    out.sort(function (a, b) { return b.t - a.t; });
    return out;
  }
  function renderSchedule() {
    setTheme('theme-dash');
    var rows = lectureRows();
    var up = (window.SCHEDULE_UPCOMING || []).filter(function (u) { return u && u.date; });
    var h = '<div class="dash">' +
      '<div class="strip"><a class="ic" href="#/home">' + IC.back + '</a><span class="strip-brand">جدول المحاضرات</span></div>' +
      '<p style="color:var(--muted);margin:6px 4px 12px;font-size:15px;line-height:1.6">المحاضرات اللي نزلت فعلًا على المنصة، الأحدث الأول.</p>' +
      '<div style="background:var(--paper);border:2.5px solid var(--ink);border-radius:20px;padding:6px 14px;box-shadow:3px 3px 0 var(--ink);color:var(--ink)">';
    if (!rows.length) {
      h += '<div style="padding:16px 0;color:var(--muted);text-align:center">مفيش محاضرات منزّلة لحد دلوقتي.</div>';
    } else {
      h += rows.map(function (r) {
        return '<a href="#/s/' + r.sid + '/c/' + r.cn + '" style="display:flex;align-items:center;gap:10px;padding:11px 0;border-bottom:2px solid var(--butter);text-decoration:none;color:inherit">' +
          '<span style="flex:1;min-width:0"><b style="display:block;font-size:15.5px">' + esc(r.lesson) + '</b>' +
          '<span style="font-size:13.5px;color:var(--muted)">' + esc(r.subj) + ' · ' + esc(r.chapter) + '</span></span>' +
          (r.date ? '<span style="font-size:14px;color:var(--cobalt-d);font-weight:800">' + fmtDate(r.date) + '</span>' : '') +
          '<i class="chev">' + IC.next + '</i></a>';
      }).join('');
    }
    h += '</div>';
    if (up.length) {
      h += '<h2 class="sec-t" style="font-size:18px">الجاي</h2>' +
        '<div style="background:var(--paper);border:2.5px solid var(--ink);border-radius:20px;padding:6px 14px;box-shadow:3px 3px 0 var(--ink);color:var(--ink)">' +
        up.map(function (u) {
          return '<div style="display:flex;align-items:center;gap:10px;padding:11px 0;border-bottom:2px solid var(--butter)">' +
            '<span style="flex:1;min-width:0"><b style="display:block;font-size:15.5px">' + esc(u.lesson || '') + '</b>' +
            '<span style="font-size:13.5px;color:var(--muted)">' + esc(u.subj || '') + (u.chapter ? ' · ' + esc(u.chapter) : '') + '</span></span>' +
            '<span style="font-size:14px;color:var(--cobalt-d);font-weight:800">' + fmtDate(u.date) + '</span></div>';
        }).join('') + '</div>';
    }
    h += '</div>';
    app.innerHTML = h;
    window.scrollTo(0, 0);
  }

  /* ---------- ٣ المواد ---------- */
  function crumbs(tail) {
    return '<div class="crumbs"><a href="#/home">الرئيسية</a><i>/</i><a href="#/subjects">دروس</a>' + (tail ? '<i>/</i><span>' + esc(tail) + '</span>' : '') + '</div>';
  }

  /* ---------- قايمة المواد ---------- */
  function subjVideos(s) {
    var n = 0;
    shownChapters(s).forEach(function (c) { n += (c.parts || []).filter(hasFilm).length; });
    return n;
  }
  function renderSubjects() {
    setTheme('theme-light');
    var subs = shownSubjects();
    var st = allStats();
    var h = '<div class="app">' +
      '<header class="appbar">' +
        '<a class="ic" href="#/home" aria-label="رجوع">' + PI.back + '</a>' +
        '<span class="appbar-title">المواد</span>' +
        '<a class="mk mkp" href="#/home" aria-label="ذاكرلي"></a>' +
      '</header>' +
      '<div class="page-head"><span class="kicker cobalt">' + subs.length + ' مواد · ' + st.total + ' باب</span>' +
        '<h1 class="display">اختار مادتك</h1>' +
        '<p>الأبواب مرتّبة زي الكتاب. ادخل الباب اللي إنت فيه.</p></div>' +
      trackChipsHTML() +
      (window.MINISTRY_MODELS ? '<a class="pdfrow" href="#/ministry" style="margin:12px 14px 2px">' +
        '<span class="pi">و</span><span class="pn">نماذج الوزارة الرسمية — كل المواد</span><span class="pa">افتح</span></a>' : '') +
      '<div class="slist">';
    subs.forEach(function (s, i) {
      var sst = subjStats(s), pct = sst.total ? Math.round(sst.done / sst.total * 100) : 0;
      var vids = subjVideos(s);
      var v = (i % 4) + 1;
      h += '<a class="subjcard v' + v + '" href="#/s/' + s.id + '">' +
        '<div class="sc-top">' +
          '<span class="sc-badge">' + esc(s.name.replace(/^ال/, '').slice(0, 1)) + '</span>' +
          '<span class="sc-t"><b>' + esc(s.name) + '</b><span>' + sst.total + ' باب · ' + sst.exams + ' امتحان' + (vids ? ' · ' + vids + ' فيديو' : '') + '</span></span>' +
          '<span class="sc-go">' + IC.next + '</span>' +
        '</div>' +
        '<div class="sc-bar"><i style="width:' + pct + '%"></i></div>' +
        '<div class="sc-meta">' +
          '<span class="chip' + (pct ? ' lime' : '') + '">' + (pct ? 'خلّصت ' + ar(pct) + '٪' : 'لسه ما بدأتش') + '</span>' +
          (sst.done ? '<span class="chip grey">' + ar(sst.done) + ' من ' + ar(sst.total) + ' خلصوا</span>' : '') +
        '</div></a>';
    });
    h += '</div></div>';
    app.innerHTML = h;
    window.scrollTo(0, 0);
    wireTrackChips(renderSubjects);
  }

  /* ---------- نماذج الوزارة ---------- */
  function ministryList(sid) {
    var M = window.MINISTRY_MODELS;
    return (M && M.subjects && M.subjects[sid]) || [];
  }
  function ministryRow(m) {
    return '<a class="pdfrow" href="' + esc(m.url) + '" target="_blank" rel="noopener">' +
      '<span class="pi">PDF</span><span class="pn">' + esc(m.t) + '</span><span class="pa">تحميل</span></a>';
  }
  function ministrySection(sid) {
    var list = ministryList(sid);
    if (!list.length) return '';
    var M = window.MINISTRY_MODELS;
    var h = '<h2 class="sec-t">نماذج الوزارة</h2>' +
      '<div class="srcnote">' + esc(M.note || '') + '</div>';
    list.forEach(function (m) { h += ministryRow(m); });
    return h;
  }
  function renderMinistry() {
    setTheme('theme-light');
    var M = window.MINISTRY_MODELS || {};
    var subs = (window.SUBJECTS || []).filter(function (s) { return trackOk(s) && ministryList(s.id).length; });
    var total = subs.reduce(function (a, s) { return a + ministryList(s.id).length; }, 0);
    var h = '<div class="app">' +
      '<header class="appbar">' +
        '<a class="ic" href="#/subjects" aria-label="رجوع">' + PI.back + '</a>' +
        '<span class="appbar-title">نماذج الوزارة</span>' +
        '<a class="mk mkp" href="#/home" aria-label="ذاكرلي"></a>' +
      '</header>' +
      '<div class="page-head"><span class="kicker cobalt">' + ar(total) + ' نموذج · ' + ar(subs.length) + ' مواد · ' + esc(M.year || '') + '</span>' +
        '<h1 class="display">نماذج الوزارة</h1>' +
        '<p>' + esc(M.note || '') + '</p></div>';
    subs.forEach(function (s) {
      h += '<h2 class="sec-t">' + esc(s.name) + '</h2>';
      ministryList(s.id).forEach(function (m) { h += ministryRow(m); });
    });
    h += '</div>';
    app.innerHTML = h;
    window.scrollTo(0, 0);
  }

  /* ---------- أدوات الفيديوهات ---------- */
  function plist(p) { return (p.files && p.files.length) ? p.files : (p.file ? [p.file] : []); }
  function pdfRowHTML(pdf) {
    if (PLAT.ready && !platOK()) {
      return '<a class="pdfrow" href="#/subscribe">' +
        '<span class="pi">PDF</span><span class="pn">' + esc(pdf.t) + '</span><span class="pa">مقفول</span></a>';
    }
    return '<a class="pdfrow" href="' + esc(pdf.url) + '" target="_blank" rel="noopener">' +
      '<span class="pi">PDF</span><span class="pn">' + esc(pdf.t) + '</span><span class="pa">تحميل</span></a>';
  }
  function vlistHTML(parts, sid) {
    var h = '<div class="vlist">', lastU = '';
    (parts || []).forEach(function (p) {
      if (p.u && p.u !== lastU) {
        lastU = p.u;
        h += '<div class="vunit">' + esc(p.u) + '</div>';
      }
      if (!p.file && !p.vid && !plist(p).length) {
        h += '<div class="vpart vsoon">' +
          '<span class="vinfo"><span class="vname">' + esc(p.t) + '</span><span class="vmeta">' + (p.code ? esc(p.code) + ' \u00b7 ' : '') + (p.dur ? '\u23f1 ' + esc(p.dur) : '\u0628\u064a\u062a\u062c\u0647\u0632') + '</span></span>' +
          '<span class="chip">\u0642\u0631\u064a\u0628\u064b\u0627</span></div>';
        return;
      }
      var th = (p.file || plist(p).length)
        ? (p.poster
            ? '<span class="vthumb"><img src="' + esc(p.poster) + '" alt="" loading="lazy" width="86" height="52" onerror="this.style.opacity=0"><span class="vp">' + IC.play + '</span></span>'
            : '<span class="vthumb vfile"><span class="vp">' + IC.play + '</span></span>')
        : '<span class="vthumb"><img src="https://i.ytimg.com/vi/' + esc(p.vid) + '/mqdefault.jpg" alt="" loading="lazy" width="86" height="52" onerror="this.style.opacity=0"><span class="vp">' + IC.play + '</span></span>';
      var vfile = (p.file || p.vid || ''); if (/^https?:/.test(vfile)) vfile = 'videos/' + vfile.split('/').pop();
      var vkey = sid ? (sid + '/' + vfile) : '';
      var seen = vkey && window.Store && Store.getOpened && Store.getOpened()[vkey];
      var dattr = ' data-key="' + esc(vkey) + '" data-title="' + esc(p.t || '') + '"';
      var btn = (p.file || plist(p).length)
        ? '<button class="btn-blue" data-files="' + esc(plist(p).join('|')) + '" data-poster="' + esc(p.poster || '') + '" data-start="' + (p.start || 0) + '"' + dattr + '>\u0645\u0634\u0627\u0647\u062f\u0629</button>'
        : '<button class="btn-blue" data-vid="' + esc(p.vid) + '" data-start="' + (p.start || 0) + '"' + dattr + '>\u0645\u0634\u0627\u0647\u062f\u0629</button>';
      h += '<div class="vpart">' + th +
        '<span class="vinfo"><span class="vname">' + esc(p.t) + '</span><span class="vmeta">' + (seen ? '\u0634\u0648\u0641\u062a \u00b7 ' : '') + (p.dur ? '\u23f1 ' + esc(p.dur) : '') + '</span></span>' +
        btn + '</div>';
      if (p.pdf) {
        h += pdfRowHTML(p.pdf);
      }
      if (p.exam != null && sid && (p.file || plist(p).length)) {
        var pc = (content(sid, p.exam) || {}).exam || {}, pq = (pc.questions || []).length, pst = P(sid, p.exam).exam;
        if (pq) {
          h += '<a class="task" href="#/s/' + sid + '/p/' + p.exam + '/exam">' +
            '<span class="ti">' + IC.exam + '</span>' +
            '<span class="tname">' + esc(pc.label || 'امتحان الدرس') + '<small>' + pq + ' \u0633\u0624\u0627\u0644' + (pst && pst.best != null ? ' \u00b7 \u062f\u0631\u062c\u062a\u0643 ' + pst.best + '/' + pst.total : '') + '</small></span>' +
            '<span class="chip ready">\u0627\u0628\u062f\u0623</span></a>';
        }
      }
    });
    return h + '</div>';
  }
  function wirePlayers() {
    Array.prototype.forEach.call(document.querySelectorAll('.btn-blue[data-vid],.btn-blue[data-files]'), function (b) {
      b.addEventListener('click', function () {
        if (!platOK() && platLeft() <= 0) {
          lockPage('الدرس ده مقفول', 'معاك ' + ar(PLAT.FREE) + ' دروس تجربة بس — اشترك عشان تكمّل');
          return;
        }
        var vid = b.getAttribute('data-vid'), fl = (b.getAttribute('data-files') || '').split('|').filter(Boolean), poster = b.getAttribute('data-poster') || '', st0 = parseInt(b.getAttribute('data-start') || '0', 10);
        var list = b.parentNode && b.parentNode.parentNode;
        if (!list) return;
        var w = list.nextElementSibling;
        if (!w || String(w.className).indexOf('vwrap') < 0) { w = document.createElement('div'); w.className = 'vwrap'; list.parentNode.insertBefore(w, list.nextSibling); }
        if (fl.length) {
          w.innerHTML = '<div class="player"><video controls playsinline preload="metadata" autoplay' + (poster ? ' poster="' + esc(poster) + '"' : '') + ' src="' + esc(fl[0]) + (st0 ? '#t=' + st0 : '') + '"></video></div>';
          if (fl.length > 1) {
            var vd = w.querySelector('video'), nx = 1;
            vd.addEventListener('ended', function () { if (nx < fl.length) { vd.src = fl[nx++]; vd.play(); } });
          }
        } else {
          w.innerHTML = '<div class="player"><iframe src="https://www.youtube.com/embed/' + encodeURIComponent(vid) + '?rel=0&modestbranding=1&playsinline=1&autoplay=1' + (st0 ? '&start=' + st0 : '') + '" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>';
        }
        var vkey = b.getAttribute('data-key') || '';
        if (vkey && window.Store && Store.markOpened) {
          Store.markOpened(vkey, b.getAttribute('data-title') || '');
          if (!platOK() && PLAT.ready && PLAT.free > 0) { PLAT.free = PLAT.free - 1; }
          var vm = b.parentNode && b.parentNode.querySelector('.vmeta');
          if (vm && vm.textContent.indexOf('\u0634\u0648\u0641\u062a') < 0) {
            vm.textContent = '\u0634\u0648\u0641\u062a \u00b7 ' + vm.textContent;
          }
        }
        w.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });
  }

  /* ---------- ٤ قايمة الأبواب ---------- */
  function subjVariant(sid) {
    var i = 0;
    shownSubjects().forEach(function (s, k) { if (s.id === sid) i = k; });
    return (i % 4) + 1;
  }
  function renderChapters(sid) {
    var s = subj(sid); if (!s) { if (outOfTrack(sid)) return renderOutOfTrack(sid); return renderSubjects(); }
    setTheme('theme-light');
    var sst = subjStats(s), spct = sst.total ? Math.round(sst.done / sst.total * 100) : 0;
    var vids = subjVideos(s);
    var v = subjVariant(sid);
    var heroCls = v === 2 ? ' ink' : v === 3 ? ' lime' : v === 4 ? ' tang' : '';
    var h = '<div class="app">' +
      '<header class="appbar">' +
        '<a class="ic" href="#/subjects" aria-label="رجوع">' + PI.back + '</a>' +
        '<span class="appbar-title">' + esc(s.name) + '</span>' +
        '<a class="mk mkp" href="#/home" aria-label="ذاكرلي"></a>' +
      '</header>' +
      '<div class="chero' + heroCls + '">' +
        '<span class="kicker' + (v === 3 || v === 4 ? '' : ' lime') + '">' + sst.total + ' باب · ' + sst.exams + ' امتحان</span>' +
        '<h1 class="display">' + esc(s.name) + '</h1>' +
        '<p>' + (vids ? vids + ' فيديو شرح ومسائل محلولة' : 'دروس وامتحانات') + '</p>' +
        '<div class="chero-bar"><i style="width:' + spct + '%"></i></div>' +
      '</div>' +
      '<h2 class="sec-t">الأبواب</h2>' +
      '<div class="clist">';
    /* القرآن الكريم: مدخل لدروس التلاوة والتفسير قبل أبواب المادة */
    if (sid === 'quran' || sid === 'tafseer') {
      var qzT = sid === 'tafseer' ? 'التفسير — شرح مبسط' : 'دروس القرآن الكريم — آية آية';
      var qzC = sid === 'tafseer'
        ? '<span class="chip">شرح مبسط</span><span class="chip grey">شرح مبسط للآية</span><span class="chip grey">اختبار معاني</span>'
        : '<span class="chip">تلاوة قارئ</span><span class="chip grey">تفسير ميسّر</span><span class="chip grey">اختبار تسميع</span>';
      h += '<a class="ccard" href="#/' + sid + '"><span class="ccnum">' + (sid === 'tafseer' ? 'ت' : 'ق') + '</span>' +
        '<span class="cc-body"><b>' + qzT + '</b>' +
        '<span class="cc-meta">' + qzC + '</span></span>' +
        '<span class="cc-arrow">' + IC.next + '</span></a>';
    }
    shownChapters(s).forEach(function (c) {
      var st = c.exam != null ? P(sid, c.exam).exam : null;
      var exm = c.exam != null ? (content(sid, c.exam) || {}).exam : null;
      var exq = exm ? ((exm.questions) || []).length : 0;
      var pct = examPct(sid, c);
      var nv = (c.parts || []).filter(hasFilm).length;
      var done = !!(st && st.best != null);
      h += '<a class="ccard' + (done ? ' done' : '') + '" href="#/s/' + sid + '/c/' + c.n + '">' +
        '<span class="ccnum">' + c.n + '</span>' +
        '<span class="cc-body">' +
          '<b>' + esc(c.name) + '</b>' +
          '<span class="cc-meta">' +
            (nv ? '<span class="chip">' + nv + ' فيديو</span>' : '') +
            (exq ? '<span class="chip grey">امتحان ' + exq + ' سؤال</span>' : '') +
            (c.units && c.units.length ? '<span class="chip grey">' + c.units.length + ' وحدة</span>' : '') +
            (done ? '<span class="chip lime">درجتك ' + st.best + '/' + st.total + '</span>' : '') +
          '</span>' +
          (pct > 0 ? '<span class="cc-bar"><i style="width:' + pct + '%"></i></span>' : '') +
        '</span>' +
        '<span class="cc-arrow">' + IC.next + '</span>' +
      '</a>';
    });
    h += '</div>';
    (s.extras || []).forEach(function (g) {
      if (!g.parts || !g.parts.length) return;
      h += '<h2 class="sec-t">' + esc(g.t) + '</h2>' +
        (g.src ? '<div class="srcnote">' + esc(g.src) + '</div>' : '') +
        vlistHTML(g.parts, sid) + '<div class="vwrap"></div>';
    });
    h += ministrySection(sid);
    h += '</div>';
    app.innerHTML = h;
    wirePlayers();
    var _chList = shownChapters(s);
    wireFeedback(sid, 'c' + (_chList.length ? _chList[_chList.length - 1].n : 0));
    window.scrollTo(0, 0);
  }

  /* ---------- طلب رقم التليفون للحسابات القديمة ---------- */
  function askPhone() {
    if (!window.Store || !Store.needsPhone || !Store.needsPhone()) return;
    if (document.getElementById('phsheet')) return;
    var sheet = document.createElement('div');
    sheet.className = 'fbsheet';
    sheet.id = 'phsheet';
    sheet.innerHTML = '<div class="fbbox">' +
      '<b>حط رقم تليفونك</b>' +
      '<p style="font-size:14.5px;color:#5f5a73;margin:8px 0 12px;line-height:1.8">حسابك مسجل بكود من الأول. اكتب رقم الموبايل مرة واحدة عشان يبقى ظاهر في حسابك.</p>' +
      '<input class="codein txt" id="phn" type="tel" inputmode="tel" dir="ltr" placeholder="01xxxxxxxxx" style="border:1.5px solid #d9d2ea;color:#2b1450;background:#fff">' +
      '<em class="fbmsg" id="phmsg"></em>' +
      '<button type="button" class="fbsave" id="phsave">احفظ الرقم</button>' +
      '</div>';
    document.body.appendChild(sheet);
    var inp = document.getElementById('phn');
    var msg = document.getElementById('phmsg');
    var btn = document.getElementById('phsave');
    inp.focus();
    var save = function () {
      msg.textContent = 'بيتحفظ…';
      msg.classList.remove('bad');
      btn.disabled = true;
      Store.setPhone(inp.value).then(function () {
        msg.textContent = 'تم، رقمك اتحفظ';
        setTimeout(function () { if (sheet.parentNode) sheet.parentNode.removeChild(sheet); }, 900);
      }, function (e) {
        btn.disabled = false;
        msg.textContent = (e && e.message) || 'مش قادر أحفظ رقمك، جرب تاني';
        msg.classList.add('bad');
      });
    };
    btn.addEventListener('click', save);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') save(); });
  }

  /* ---------- تقييم الدرس ---------- */
  function wireFeedback(sid, key) {
    var b = document.getElementById('fbq');
    if (!b) return;
    var saved = (window.Store && Store.getFeedback) ? Store.getFeedback()[sid + '/' + key] : null;
    if (saved) b.textContent = 'قيّمت الدرس ده ' + saved + ' من ٥ · غيّر تقييمك';
    b.addEventListener('click', function () {
      var old = document.querySelector('.fbsheet');
      if (old) old.parentNode.removeChild(old);
      var cur = (Store.getFeedback ? Store.getFeedback()[sid + '/' + key] : 0) || 0;
      var curNote = (Store.getNote ? Store.getNote(sid, key) : '') || '';
      var picked = cur;
      var sheet = document.createElement('div');
      sheet.className = 'fbsheet';
      sheet.innerHTML = '<div class="fbbox"><b>الدرس ده ساعدك؟</b>' +
        '<div class="fbstars">' + [1, 2, 3, 4, 5].map(function (n) {
          return '<button type="button" data-n="' + n + '" class="' + (n <= cur ? 'on' : '') + '">★</button>';
        }).join('') + '</div>' +
        '<textarea class="fbnote" id="fbnote" rows="3" maxlength="800" placeholder="ملاحظة (اختياري)"></textarea>' +
        '<em class="fbmsg" id="fbmsg"></em>' +
        '<button type="button" class="fbsave" id="fbsave">احفظ</button>' +
        '<button type="button" class="fbcancel" id="fbcancel">إلغاء</button></div>';
      document.body.appendChild(sheet);
      document.getElementById('fbnote').value = curNote;
      document.getElementById('fbcancel').addEventListener('click', function () { sheet.parentNode.removeChild(sheet); });
      Array.prototype.forEach.call(sheet.querySelectorAll('.fbstars button'), function (st) {
        st.addEventListener('click', function () {
          var n = parseInt(st.getAttribute('data-n'), 10);
          picked = n;
          Array.prototype.forEach.call(sheet.querySelectorAll('.fbstars button'), function (x) {
            x.classList.toggle('on', parseInt(x.getAttribute('data-n'), 10) <= n);
          });
          var m0 = document.getElementById('fbmsg');
          if (m0) { m0.textContent = ''; m0.classList.remove('bad'); }
        });
      });
      document.getElementById('fbsave').addEventListener('click', function () {
        var msg = document.getElementById('fbmsg');
        var btn = document.getElementById('fbsave');
        if (!picked) {
          if (msg) { msg.textContent = 'اختار عدد النجوم الأول'; msg.classList.add('bad'); }
          return;
        }
        var noteEl = document.getElementById('fbnote');
        var note = noteEl ? noteEl.value : '';
        if (msg) { msg.textContent = 'بيتحفظ…'; msg.classList.remove('bad'); }
        if (btn) btn.disabled = true;
        Store.saveFeedback(sid, key, picked, note).then(function () {
          if (msg) { msg.textContent = 'شكرًا، تقييمك اتسجل'; msg.classList.remove('bad'); }
          b.textContent = 'قيّمت الدرس ده ' + picked + ' من ٥ · غيّر تقييمك';
          setTimeout(function () { if (sheet.parentNode) sheet.parentNode.removeChild(sheet); }, 900);
        }).catch(function (e) {
          if (btn) btn.disabled = false;
          if (msg) { msg.textContent = String((e && e.message) || 'مش قادر أحفظ تقييمك، جرب تاني'); msg.classList.add('bad'); }
        });
      });
    });
  }

  /* ---------- ٥ الباب ---------- */
  function renderChapter(sid, n) {
    var s = subj(sid), c = chap(sid, n);
    if (!s) { if (outOfTrack(sid)) return renderOutOfTrack(sid); return renderSubjects(); }
    if (!c) return renderChapters(sid);
    setTheme('theme-light');
    var ex = c.exam != null ? content(sid, c.exam) : null;
    var exMeta = ex ? ((ex.exam || {}).questions || []).length : 0;
    var st = c.exam != null ? P(sid, c.exam).exam : null;
    var pct = examPct(sid, c);
    var partsAll = (c.parts || []), parts = partsAll.filter(hasFilm), total = parts.length;
    var probsN = (c.probs || []).filter(hasFilm).length;
    var metaBits = [];
    if (total) metaBits.push(total + ' فيديو');
    if (probsN) metaBits.push(probsN + ' مسألة محلولة');
    if (exMeta) metaBits.push('امتحان ' + exMeta + ' سؤال');
    var h = '<div class="app">' +
      '<header class="appbar">' +
        '<a class="ic" href="#/s/' + sid + '" aria-label="رجوع">' + PI.back + '</a>' +
        '<span class="appbar-title">' + esc(s.name) + '</span>' +
        '<a class="mk mkp" href="#/home" aria-label="ذاكرلي"></a>' +
      '</header>' +
      '<div class="lhead">' +
        '<div class="lhi">' +
          '<span class="kicker cobalt">الباب ' + c.n + '</span>' +
          '<b>' + esc(c.name) + '</b>' +
          '<span>' + (metaBits.join(' · ') || 'بيتجهّز') + '</span>' +
        '</div>' +
        (pct > 0 ? ring(pct, 60, 5) : (st && st.best != null ? '<span class="badge-hero">' + st.best + '/' + st.total + '</span>' : '')) +
      '</div>';
    if (c.review) {
      var rvs = Array.isArray(c.review) ? c.review : [c.review];
      rvs.forEach(function (rv) {
        h += '<h2 class="sec-t">' + esc(rv.label || 'مراجعة الباب') + '</h2>' +
          (rv.label ? '' : '<div class="srcnote">المراجعة ' + plist(rv).length + ' أجزاء بتشتغل ورا بعض · ' + esc(rv.dur || '') + '</div>') +
          vlistHTML([rv], sid) + '<div class="vwrap"></div>';
        if (rv.pdf) {
          h += pdfRowHTML(rv.pdf);
        }
      });
    }
    if (partsAll.length) {
      h += '<h2 class="sec-t">' + (total === partsAll.length ? 'الفيديوهات (' + total + ')' : 'الدروس (' + partsAll.length + ')') + '</h2>' +
        (c.vsrc ? '<div class="srcnote">' + esc(c.vsrc) + '</div>' : '') +
        vlistHTML(partsAll, sid) + '<div class="vwrap"></div>';
    }
    if ((c.probs || []).length) {
      var probs = c.probs.filter(hasFilm);
      if (probs.length) {
        h += '<h2 class="sec-t">مسائل محلولة (' + probs.length + ')</h2>' +
          '<div class="srcnote">' + (partsAll.length ? 'حل أسئلة الباب خطوة بخطوة، جزء ورا جزء.' : 'فيديو الشرح لسه بينزل — اللي تحت ده حل الأسئلة على مستوى الامتحان.') + '</div>' +
          vlistHTML(probs, sid) + '<div class="vwrap"></div>';
      }
    }
    /* الفرع اللي لسه مفيهوش فيديو: بنعرض وحداته ودروسه بترتيب كتاب الوزارة، من غير أي درس فاضي */
    if (c.units && c.units.length && !partsAll.length) {
      h += '<h2 class="sec-t">وحدات الفرع (' + c.units.length + ')</h2>' +
        '<div class="srcnote">الوحدات والدروس بترتيب كتاب الوزارة. الدرس بيتفتح هنا أول ما فيديوه يخلص.</div>' +
        '<div class="panel">' +
        c.units.map(function (u) {
          return '<div class="unitrow"><b>' + esc(u.name) + '</b>' +
            (u.lessons || []).map(function (l) {
              return '<div class="urow"><span dir="ltr" class="ucode">' + esc(l.code || '') + '</span>' +
                '<span>' + esc(l.t) + '</span></div>';
            }).join('') + '</div>';
        }).join('') + '</div>';
    }
    if (c.pdf) {
      h += '<a class="pdfrow" href="' + esc(c.pdf.url) + '" target="_blank" rel="noopener">' +
        '<span class="pi">PDF</span><span class="pn">' + esc(c.pdf.t) + '</span><span class="pa">تحميل</span></a>';
    }
    h += (ex ? '<h2 class="sec-t">المهام المطلوبة</h2>' +
      '<div class="task"><span class="ti">' + IC.exam + '</span>' +
              '<span class="tname">الامتحان ' + exMeta + ' سؤال<small>' + (st && st.best != null ? 'أحسن نتيجة ' + st.best + '/' + st.total : 'جاهز للبدء') + '</small></span>' +
              (st && st.best != null ? '<span class="chip done">خلصت</span>' : '<span class="chip ready">جاهز</span>') +
              '<a class="btn-blue" href="#/s/' + sid + '/p/' + c.exam + '/exam">' + (st && st.best != null ? 'تاني' : 'ابدأ') + '</a></div>'
           : '') +
      '<button class="feedback" id="fbq" type="button">شاركنا رأيك في هذا الدرس</button>' +
      '</div>';
    app.innerHTML = h;
    wirePlayers();
    wireFeedback(sid, 'c' + c.n);
    window.scrollTo(0, 0);
  }

  /* ---------- امتحان ---------- */
  function renderExam(sid, n) {
    if (PLAT.ready && !platOK()) { return lockPage('الامتحان مقفول', 'الامتحانات للمشتركين — اشترك عشان تمتحن وتشوف درجتك'); }
    var s = subj(sid), c = content(sid, n), p = part(sid, n);
    if (!s) { if (outOfTrack(sid)) return renderOutOfTrack(sid); return renderSubjects(); }
    if (!c || !((c.exam || {}).questions || []).length) {
      setTheme('theme-light');
      var backCh = 1, backName = s.name;
      (s.chapters || []).forEach(function (x) {
        if (x.exam === n) { backCh = x.n; backName = x.name; }
        (x.parts || []).forEach(function (pt) { if (pt.exam === n) { backCh = x.n; backName = x.name; } });
      });
      app.innerHTML = '<div class="light">' + crumbs(s.name) +
        '<div class="lhead"><div class="lhi"><b>' + esc((p && p.t) || backName) + '</b><span>الامتحان ده لسه مش جاهز</span></div></div>' +
        '<div class="soon"><span>قريب</span></div>' +
        '<div class="nextbar"><a class="btn" href="#/s/' + sid + '/c/' + backCh + '">ارجع للباب</a></div>' +
        '</div>';
      window.scrollTo(0, 0);
      return;
    }
    setTheme('theme-exam');
    var ex = c.exam || {}, qs = ex.questions || [];
    var mcqN = qs.filter(function (q) { return !(q.essay || !q.o || !q.o.length); }).length;
    var essN = qs.length - mcqN;
    var ch = null; (s.chapters || []).forEach(function (x) { if (x.exam === n) ch = x; });
    var lesson = null;
    if (!ch) { (s.chapters || []).forEach(function (x) { (x.parts || []).forEach(function (pt) { if (pt.exam === n) lesson = { title: pt.t, chapter: x.name }; }); }); }
    var backH = '#/s/' + sid + '/c/' + (ch ? ch.n : 1);
    var exName = esc(ex.label || (ch ? ch.name : (lesson ? lesson.title : 'امتحان')));
    var h = '<div class="app">' +
      '<header class="appbar">' +
        '<a class="ic" href="' + backH + '" aria-label="رجوع">' + PI.back + '</a>' +
        '<span class="appbar-title">امتحان</span>' +
        '<a class="mk mkp" href="#/home" aria-label="ذاكرلي"></a>' +
      '</header>' +
      '<div class="lhead"><div class="lhi"><span class="kicker verm">امتحان</span><b>' + exName + '</b>' +
      '<span>' + qs.length + ' سؤال · ' + (ex.minutes || 15) + ' دقيقة</span></div>' +
      (examPct(sid, ch || { exam: n }) > 0 ? ring(examPct(sid, ch || { exam: n }), 60, 5) : '') + '</div>';
    if (!qs.length) { app.innerHTML = h + '<div class="soon"><span>قريب</span></div></div>'; return; }
    var st = P(sid, n).exam;
    h += (st && st.best != null ? '<div class="exbar"><span>أحسن نتيجة</span><b>' + st.best + '/' + st.total + '</b></div>' : '') + '<div id="body"></div></div>';
    app.innerHTML = h;
    window.scrollTo(0, 0);
    var body = document.getElementById('body');
    body.innerHTML = '<div class="exintro"><div class="exam-intro">' +
        '<h2>جاهز تبدأ؟</h2>' +
        '<p>' + (st && st.best != null ? 'أحسن نتيجة ليك ' + ar(st.best) + ' من ' + ar(st.total) + '. تقدر تعيده في أي وقت.' : 'اقرا السؤال كويس واختار الإجابة الصح.' + (essN ? ' وفي آخر الامتحان ' + ar(essN) + ' سؤال مقالي بتكتب إجابتك فيه.' : '') + ' الوقت بيبدأ أول ما تدوس ابدأ.') + '</p>' +
        '<div class="exstats">' +
          '<div><b>' + qs.length + '</b><span>سؤال</span></div>' +
          '<div><b>' + (ex.minutes || 15) + '</b><span>دقيقة</span></div>' +
          '<div><b>' + (mcqN * 10) + '</b><span>نقطة</span></div>' +
        '</div>' +
      '</div></div><div class="nextbar"><button class="btn" id="start">ابدأ الامتحان</button></div>';
    document.getElementById('start').addEventListener('click', function () { runExam(body, sid, n, prepQuestions(qs, ex), ex); });
  }

  function shuffleArr(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  /* امتحان التسميع: ترتيب الأسئلة والاختيارات بيتلخبط كل محاولة */
  function prepQuestions(qs, ex) {
    var list = qs.map(function (q) {
      if (q.essay || !q.o || !q.o.length) return { q: q.q, e: q.e, a: q.a || '', essay: true };
      return { q: q.q, e: q.e, o: q.o.slice(), c: q.c };
    });
    /* كل امتحان على المنصة بيترتب من جديد كل محاولة: الأسئلة والاختيارات */

    list = list.map(function (q) {
      if (q.essay) return q;
      var idx = q.o.map(function (_, k) { return k; });
      idx = shuffleArr(idx);
      return { q: q.q, e: q.e, o: idx.map(function (k) { return q.o[k]; }), c: idx.indexOf(q.c) };
    });
    /* الأسئلة المقالية بتتحط في آخر الامتحان دايماً */
    return shuffleArr(list.filter(function (q) { return !q.essay; })).concat(list.filter(function (q) { return q.essay; }));
  }

  function runExam(body, sid, n, qs, ex) {
    var total = qs.length, mins = ex.minutes || 15, i = 0, ans = new Array(total).fill(-1), txt = new Array(total).fill(''), left = mins * 60;
    var letters = ['أ', 'ب', 'ج', 'د', 'هـ', 'و', 'ز', 'ح', 'ط', 'ي'];
    body.innerHTML = '<div class="exam-hd"><span class="timer" id="tmrw"><span class="dot"></span><span id="tmr">' + ar(fmtTime(left)) + '</span></span>' +
      '<span class="qcnt"><b id="cntn">' + ar(1) + '</b> من ' + ar(total) + '</span></div>' +
      '<div class="qprog"><i id="qp" style="width:' + (100 / total).toFixed(2) + '%"></i></div>' +
      '<p class="qtext" id="qt" dir="auto"></p><div class="opts" id="op"></div>' +
      '<div class="nextbar"><button class="btn" id="nx">التالي</button></div>';
    examTimer = setInterval(function () {
      left--; var t = document.getElementById('tmr'); if (t) t.textContent = ar(fmtTime(left));
      var w = document.getElementById('tmrw');
      if (w && left <= 60) w.classList.add('warn');
      if (left <= 0) { clearInterval(examTimer); examTimer = null; finish(); }
    }, 1000);

    function draw() {
      document.getElementById('cntn').textContent = ar(i + 1);
      document.getElementById('qp').style.width = Math.round((i + 1) / total * 100) + '%';
      var q = qs[i];
      document.getElementById('qt').innerHTML = q.q + (q.essay ? ' <span style="display:inline-block;font-size:12px;padding:3px 10px;border-radius:999px;background:rgba(255,210,63,.18);color:#ffd23f;vertical-align:middle">سؤال مقالي</span>' : '');
      if (q.essay) {
        document.getElementById('op').innerHTML = '<textarea id="esx" dir="auto" rows="7" placeholder="اكتب إجابتك هنا…" style="width:100%;box-sizing:border-box;margin-top:14px;padding:14px;border-radius:14px;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.06);color:inherit;font:inherit;line-height:1.9;resize:vertical">' + esc(txt[i] || '') + '</textarea>';
        var ta = document.getElementById('esx');
        ta.addEventListener('input', function () { txt[i] = ta.value; });
      } else {
        document.getElementById('op').innerHTML = q.o.map(function (o, k) {
          return '<button class="opt' + (ans[i] === k ? ' sel' : '') + '" data-k="' + k + '"><span class="kbd">' + letters[k] + '</span><span dir="auto">' + o + '</span></button>';
        }).join('');
        Array.prototype.forEach.call(document.querySelectorAll('.opt'), function (b) {
          b.addEventListener('click', function () { ans[i] = parseInt(b.getAttribute('data-k'), 10); draw(); });
        });
      }
      document.getElementById('nx').textContent = i === total - 1 ? 'سلّم' : 'التالي';
      arFix(document.getElementById('app') || document.body);
    }
    document.getElementById('nx').addEventListener('click', function () {
      if (i < total - 1) { i++; draw(); return; }
      var miss = 0; qs.forEach(function (q, k) { if (!q.essay && ans[k] < 0) miss++; });
      if (miss && !confirm('فاضل ' + miss + ' سؤال. تسلّم؟')) return;
      clearInterval(examTimer); examTimer = null; finish();
    });
    draw();

    function finish() {
      var score = 0, wrong = [], essays = [], mcqTotal = 0;
      qs.forEach(function (q, k) {
        if (q.essay) { essays.push({ q: q, t: (txt[k] || '').trim() }); return; }
        mcqTotal++;
        if (ans[k] === q.c) score++; else wrong.push({ q: q, a: ans[k] });
      });
      var p = P(sid, n);
      if (!p.exam) p.exam = { best: score, total: mcqTotal, at: new Date().toISOString(), tries: 1 };
      else {
        p.exam.tries = (p.exam.tries || 1) + 1;
        if (score > p.exam.best) { p.exam.best = score; p.exam.total = mcqTotal; }
        p.exam.at = new Date().toISOString();
      }
      /* شبكة أمان: بعد ٣ محاولات اليوم اللي بعده بيفتح، والامتحان بيتسجل إنه محتاج مراجعة */
      if (sid === 'camps' && p.exam.total && (p.exam.best / p.exam.total) < 0.5 && (p.exam.tries || 0) >= 3) {
        if (!p.exam.review) {
          p.exam.review = true;
          if (!DB.camps) DB.camps = {};
          var rv = DB.camps.review || (DB.camps.review = []);
          rv.push({ day: n, best: p.exam.best, total: p.exam.total, at: new Date().toISOString() });
        }
      }
      save();
      var hd = document.querySelector('.lhead'); if (hd) hd.style.display = 'none';
      var pct = mcqTotal ? Math.round(score / mcqTotal * 100) : 0;
      var r = 74, c2 = 2 * Math.PI * r, off = c2 * (1 - pct / 100);
      var h = '<div class="res">' +
        '<div class="resring"><svg width="172" height="172" viewBox="0 0 172 172" aria-hidden="true">' +
          '<circle cx="86" cy="86" r="' + r + '" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="12"/>' +
          '<circle cx="86" cy="86" r="' + r + '" fill="none" stroke="url(#g1)" stroke-width="12" stroke-linecap="round" stroke-dasharray="' + c2.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '"/>' +
          '<defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd23f"/><stop offset="1" stop-color="#4bf7a1"/></linearGradient></defs>' +
        '</svg><div class="rt"><b>' + ar(score) + '/' + ar(mcqTotal) + '</b><span>' + ar(pct) + '٪</span></div></div>' +
        '<div class="resline">' + (pct >= 80 ? 'ممتاز، كمّل كده' : pct >= 50 ? 'كويس، راجع اللي غلط' : 'راجع الباب تاني') + '</div>' +
        '<div class="pts">★ +' + ar(score * 10) + ' نقطة</div>' +
      '</div>';
      if (wrong.length) {
        h += '<div class="revhead">راجع اللي غلط (' + ar(wrong.length) + ')</div>' + wrong.map(function (w, k) {
          return '<div class="rev"><p class="qq" dir="auto">' + ar(k + 1) + '. ' + w.q.q + '</p>' +
            (w.a != null && w.a >= 0 ? '<p class="why" dir="auto">اخترت: ' + w.q.o[w.a] + '</p>' : '<p class="why">سيبتها فاضية</p>') +
            '<p class="aa" dir="auto">الصح: ' + w.q.o[w.q.c] + '</p>' + (w.q.e ? '<p class="why">' + w.q.e + '</p>' : '') + '</div>';
        }).join('');
      }
      if (essays.length) {
        h += '<div class="revhead">الأسئلة المقالية (' + ar(essays.length) + ') — قارن إجابتك بالنموذج</div>' + essays.map(function (w, k) {
          return '<div class="rev"><p class="qq" dir="auto">' + ar(k + 1) + '. ' + w.q.q + '</p>' +
            '<p class="why" dir="auto">' + (w.t ? 'إجابتك: ' + esc(w.t) : 'سيبتها فاضية') + '</p>' +
            (w.q.a ? '<p class="aa" dir="auto">الإجابة النموذجية: ' + w.q.a + '</p>' : '') +
            (w.q.e ? '<p class="why" dir="auto">' + w.q.e + '</p>' : '') + '</div>';
        }).join('');
      }
      body.innerHTML = h;
      arFix(body);
      var bar = document.createElement('div');
      bar.className = 'nextbar';
      bar.innerHTML = '<button class="btn" id="code">كود التسليم</button>';
      body.appendChild(bar);
      document.getElementById('code').addEventListener('click', function () {
        var code = makeCode(sid, n, score, mcqTotal);
        P(sid, n).shamel = { code: code, at: new Date().toISOString() }; save();
        var d = document.createElement('div');
        d.className = 'codebox';
        d.innerHTML = '<b>' + esc(code) + '</b><button id="cp">انسخ</button>';
        body.appendChild(d);
        d.querySelector('#cp').addEventListener('click', function () {
          if (navigator.clipboard) navigator.clipboard.writeText(code).then(function () { toast('اتنسخ'); }, function () { toast(code); });
          else toast(code);
        });
        window.scrollTo(0, document.body.scrollHeight);
      });
      window.scrollTo(0, 0);
    }
  }

  /* ---------- اشتراك المعسكرات ---------- */
  function CCFG() {
    var c = window.CAMP_CONFIG || { price: 50, vodafone: '', whatsapp: '', firstFree: false, ownerOpen: true };
    /* سعر بميعاد: أي طالب جديد بعد الميعاد بيدفع السعر الجديد، واللي اشترك قبل كده زي ما هو */
    try {
      var sch = c.priceSchedule || [], p = c.price, now = Date.now(), changed = false;
      for (var i = 0; i < sch.length; i++) {
        var t = Date.parse(sch[i].at);
        if (!isNaN(t) && now >= t && typeof sch[i].price === 'number' && sch[i].price !== p) { p = sch[i].price; changed = true; }
      }
      if (changed) { var o = {}; for (var k in c) o[k] = c[k]; o.price = p; return o; }
    } catch (e) {}
    return c;
  }
  var campPaid = false, campAccessAsked = false, campAccessFail = false, campSince = '', campOwner = false;
  function campLoadAccess(cb) {
    if (campAccessAsked) { if (cb) cb(campPaid); return; }
    campAccessAsked = true;
    if (!window.Store || !Store.rpc || !Store.currentUser()) { if (cb) cb(false); return; }
    /* صاحب المنصة بيدخل كل المعسكرات من غير اشتراك — بنعرفه من دالة الإحصائيات
       اللي السيرفر بيرجّعها للمالك بس (غير كده بترجع خطأ صلاحية) */
    function ownerCheck(then) {
      Store.rpc('owner_visits', {}).then(function () { then(true); }, function () { then(false); });
    }
    var _u0 = (Store.currentUser && Store.currentUser()) || null;
    var _ck = _u0 && _u0.id ? ('alowa-campok-' + _u0.id) : '';
    Store.rpc('camp_has_access', { p_camp: 'all' }).then(function (v) {
      campAccessFail = false; campPaid = !!v;
      /* كاش محلي بعد تأكيد السيرفر: لو السيرفر وقع أو الصلاحية اتأخرت، الطالب اللي دفع مايتقفلش */
      try {
        if (campPaid && _ck) localStorage.setItem(_ck, '1');
        if (!campPaid && _ck && localStorage.getItem(_ck) === '1') { campPaid = true; }
      } catch (e) {}
      if (campPaid) {
        try { Store.campSince().then(function (d) { campSince = d || ''; }, function () {}); } catch (e) {}
      }
      /* بنسأل على صاحب المنصة في كل الأحوال، لأن الاستثناء لازم يفتح الأيام كمان مش الاشتراك بس */
      ownerCheck(function (isOwner) {
        if (isOwner) { campOwner = true; campPaid = true; campSince = ''; }
        /* احتياطي: رقم صاحب المنصة نفسه بيفتح من غير كود حتى لو فحص المالك فشل */
        if (!campPaid) {
          try {
            var own = String((CCFG().ownerPhone || CCFG().whatsapp) || '').replace(/\D/g, '');
            var uu = Store.currentUser && Store.currentUser();
            var ph = String((uu && uu.phone) || '').replace(/\D/g, '');
            if (own && ph && (ph === own || ph.slice(-9) === own.slice(-9))) { campOwner = true; campPaid = true; campSince = ''; }
          } catch (e) {}
        }
        /* أرقام مفتوحة مؤقتًا من الإعدادات (بصمة الرقم، مش الرقم نفسه) */
        var _cfg = CCFG();
        if (!campPaid && _cfg.paidHashes && _cfg.paidHashes.length && Store.currentUser()) {
          try {
            var ph = String((Store.currentUser() || {}).phone || '').replace(/\D/g, '');
            var cands = [ph, ph.replace(/^0/, '20')];
            var enc = new TextEncoder();
            Promise.all(cands.map(function (x) {
              return crypto.subtle.digest('SHA-256', enc.encode(x)).then(function (b) {
                return Array.prototype.map.call(new Uint8Array(b), function (y) { return ('0' + y.toString(16)).slice(-2); }).join('').slice(0, 32);
              });
            })).then(function (hs) {
              var hit = hs.some(function (h) { return _cfg.paidHashes.indexOf(h) >= 0; });
              if (hit) { campPaid = true; campSince = 'مؤقت'; }
              if (cb) cb(campPaid);
            }, function () { if (cb) cb(campPaid); });
            return;
          } catch (e) {}
        }
        if (cb) cb(campPaid);
      });
    }, function () {
      campAccessFail = true; campPaid = false;
      try { if (_ck && localStorage.getItem(_ck) === '1') { campPaid = true; campAccessFail = false; } } catch (e) {}
      if (cb) cb(campPaid);
    });
  }
  function campRetry() {
    campAccessAsked = false; campAccessFail = false; campPaid = false;
    campLoadAccess(function () { route(); });
  }
  /* لو التحقق من الاشتراك فشل، منعرضش «مقفول» في سكوت */
  function campFailHtml() {
    if (!campAccessFail) return '';
    return '<div class="paywall" style="background:#fff4f2;border-color:#d94a3d">' +
      '<b>مش قادر أتأكد من اشتراكك</b>' +
      '<p>النت قطع أو السيرفر مش بيرد. اشتراكك زي ما هو — جرّب تاني.</p>' +
      '<button class="btn btn-cobalt btn-block" id="campretry" type="button">جرّب تاني</button>' +
      '</div>';
  }
  if (!window.__campRetryBound) {
    window.__campRetryBound = 1;
    document.addEventListener('click', function (e) {
      var t = e.target;
      while (t && t !== document) {
        if (t.id === 'campretry') { e.preventDefault(); campRetry(); return; }
        t = t.parentNode;
      }
    });
  }
  function campUnlocked(d) {
    var c = CCFG();
    if (!c.enabled) return true;
    if (campPaid) return true;
    if (c.firstFree && d && d.n === 1) return true;
    return false;
  }
  function campPaywallHtml(cp) {
    var c = CCFG();
    return '<div class="paywall">' +
      '<span class="pw-ic">' + IC_LOCK + '</span>' +
      '<b>المعسكرات بالاشتراك</b>' +
      '<p>' + ar(c.price) + ' جنيه مرة واحدة — كل معسكرات منتصف العام في كل المواد، ودائم على حسابك. فيديو الشرح، فيديو الحل، الملزمة، وامتحان كل معسكر.</p>' +
      '<a class="btn btn-cobalt btn-block" href="#/subscribe">اشترك دلوقتي</a>' +
      waGroupBtn() +
      '</div>';
  }

  /* ---------- المعسكرات: مراجعة مكثفة يوم بيوم ---------- */
  var CAMP_MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  var CAMP_WD = ['الأحد', 'الاتنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة', 'السبت'];
  function campsList() { return window.CAMPS || []; }
  function campById(id) { return campsList().filter(function (c) { return c.id === id && c.status !== 'soon'; })[0] || null; }
  function campStart(cp) { var p = String(cp.start || '').split('-'); return new Date(Date.UTC(+p[0] || 2026, (+p[1] || 1) - 1, +p[2] || 1)); }
  function campDayDate(cp, n) {
    var d = (cp.days || []).filter(function (x) { return x.n === n; })[0];
    if (d && d.date) { var p = String(d.date).split('-'); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])); }
    return new Date(campStart(cp).getTime() + (n - 1) * 86400000);
  }
  function campDateTxt(d) { return CAMP_WD[d.getUTCDay()] + ' ' + ar(d.getUTCDate()) + ' ' + CAMP_MONTHS[d.getUTCMonth()]; }
  /* كل يوم بيفتح ٦ صباحاً بتوقيت مصر */
  function cairoOffsetMs(at) {
    try {
      var dtf = new Intl.DateTimeFormat('en-US', { timeZone: 'Africa/Cairo', hour12: false, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
      var p = {};
      dtf.formatToParts(new Date(at)).forEach(function (x) { p[x.type] = x.value; });
      var asUTC = Date.UTC(+p.year, +p.month - 1, +p.day, (+p.hour) % 24, +p.minute, +p.second);
      return asUTC - at;
    } catch (e) { return 2 * 3600000; }
  }
  function campOpenAt(cp, n) {
    var d = campDayDate(cp, n);
    /* ساعة الفتح بتيجي من المعسكر نفسه (openHour في camps.js) — ٦ يعني ٦ الصبح بتوقيت مصر */
    var hh = (cp && typeof cp.openHour === 'number') ? cp.openHour : 6;
    var guess = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), hh, 0, 0);
    return guess - cairoOffsetMs(guess);
  }
  /* اليوم الحالي في المعسكر: ١ أول ما يفتح أول يوم، و٠ قبل ما يبدأ */
  function campTodayIndex(cp) {
    var idx = 0;
    (cp.days || []).forEach(function (d) { if (Date.now() >= campOpenAt(cp, d.n)) idx = d.n; });
    return idx;
  }
  function campIsNew(cp) { var i = campTodayIndex(cp); return i <= 3; }
  var IC_LOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7.8a4 4 0 0 1 8 0v2.7"/></svg>';
  /* كل يوم بيفتح في يومه: الأيام اللي فاتت مفتوحة، واللي جاي مقفول لحد تاريخه */
  function campDayOpen(cp, n) { return campOwner || Date.now() >= campOpenAt(cp, n); }
  function campDayLocked(cp, n) { if (campOwner) return false; return (!campDayOpen(cp, n) && !campDone(n, cp)) || !campPrevDone(cp, n); }
  /* تقدّم كل معسكر منفصل: المفتاح = معرف المعسكر + رقم اليوم */
  function campP(n, cp0) {
    var s = DB.camps || {};
    var cp = cp0 || null;
    if (!cp) { var ctx = campDayCtx(n); cp = ctx ? ctx.cp : null; }
    var k = 'p' + (cp && cp.id ? cp.id + ':' : '') + n;
    return s[k] || {};
  }
  /* بنك أسئلة اليوم: بنك المعسكر لو متسجل باسمه، وبعدها امتحان المادة اللي بنفس الرقم.
     بنك الأحياء متسجل بأرقام الأيام (C.camps[1..7])، وكان بياخد مكان امتحانات الكيمياء
     والفيزياء والعربي والإنجليزي لأن أرقام امتحاناتهم نفس الأرقام. */
  function campEx(cp, d) {
    var C = window.CONTENT || {};
    var subj = (d && d.subj) || (cp && cp.subject) || '';
    var own = (C.camps || {})[(cp && cp.id) || ''];
    if (own && own[d.exam]) return own[d.exam];
    if (subj === 'biology' || subj === 'geology') {
      var byDay = (C.camps || {})[d.exam];
      if (byDay) return byDay;
    }
    return ((C[subj] || {})[d.exam]) || {};
  }
  function campDone(n, cp0) { var e = campP(n, cp0).exam; return !!(e && e.best != null); }

  /* ---------- خطوات اليوم + القفل بالسلسلة + عدّاد الأيام ---------- */
  /* اليوم اللي بعده بيفتح لما خطوات اليوم اللي قبله تخلص — بس الخطوات المتاحة بس.
     أي مكوّن لسه مش موجود (فيديو ما اتعملش، أو امتحان لسه ما اتنزلش) مايقفلش الطالب. */
  function campDayCtx(n) {
    var list = campsList();
    for (var i = 0; i < list.length; i++) {
      var ds = list[i].days || [];
      for (var j = 0; j < ds.length; j++) if (ds[j].n === n) return { cp: list[i], d: ds[j] };
    }
    return null;
  }
  function campAvail(n, cp0, d0) {
    var d = d0 || null, cp = cp0 || null;
    if (!d || !cp) { var ctx = campDayCtx(n); if (!d) d = ctx ? ctx.d : null; if (!cp) cp = ctx ? ctx.cp : null; }
    var ex = false, so = false;
    campDayBlocks(cp || {}, d || {}).forEach(function (b) {
      var f = (b && b.films) || {};
      if (f.explain || (f.explainParts && f.explainParts.length)) ex = true;
      if (f.solve) so = true;
    });
    var qn = 0;
    try { qn = (((campEx(cp || {}, d || {}) || {}).exam || {}).questions || []).length; } catch (e) { qn = 0; }
    return { ex: ex, so: so, exam: qn > 0, qn: qn };
  }
  function campSteps(n, cp0, d0) {
    var cpS = cp0 || (campDayCtx(n) || {}).cp || null;
    var p = campP(n, cpS), st = p.steps || {}, e = p.exam, av = campAvail(n, cp0, d0);
    var passed = !!(e && e.best != null && e.total && (e.best / e.total) >= 0.5);
    /* بعد ٣ محاولات من غير نجاح: بنعدّي الطالب عشان امتحان بايظ مايحبسوش */
    var gaveUp = !!(e && !passed && (e.tries || 0) >= 3);
    return { ex: !!st.ex, so: !!st.so, exam: (passed || gaveUp), best: e && e.best != null ? e.best : null, total: e ? e.total : null, av: av, tries: e && e.tries ? e.tries : 0, review: !!(e && e.review), passed: passed };
  }
  function campStepsNeed(n, cp0, d0) { var a = campAvail(n, cp0, d0); return (a.ex ? 1 : 0) + (a.so ? 1 : 0) + (a.exam ? 1 : 0); }
  function campStepsCount(n, cp0, d0) {
    var s = campSteps(n, cp0, d0), a = s.av;
    return ((a.ex && s.ex) ? 1 : 0) + ((a.so && s.so) ? 1 : 0) + ((a.exam && s.exam) ? 1 : 0);
  }
  function campDayComplete(n, cp0, d0) {
    var need = campStepsNeed(n, cp0, d0);
    if (!need) return true;
    return campStepsCount(n, cp0, d0) >= need;
  }
  function campPrevDone(cp, n) { if (n <= 1) return true; var d = ((cp && cp.days) || []).filter(function (x) { return x.n === n - 1; })[0]; return campDayComplete(n - 1, cp, d); }
  function campDayKey(dt) { return dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0'); }
  /* ترحيل قديم: التقدم كان متخزن برقم اليوم بس. بننقله للمعسكر الشغال دلوقتي لو واحد بس */
  function campMigrateLegacy() {
    try {
      var all = DB.camps; if (!all) return;
      var now = Date.now();
      var active = campsList().filter(function (cp) {
        return cp.status !== 'soon' && (cp.days || []).length && campStart(cp).getTime() <= now;
      });
      if (active.length !== 1) return;
      var cp = active[0], changed = false;
      Object.keys(all).forEach(function (k) {
        var m = /^p(\d+)$/.exec(k);
        if (!m) return;
        var nk = 'p' + cp.id + ':' + m[1];
        if (!all[nk]) { all[nk] = all[k]; changed = true; }
        delete all[k];
      });
      if (changed) save();
    } catch (e) {}
  }

  function campMarkStep(n, key, cpId) {
    var all = DB.camps || (DB.camps = {});
    var k = 'p' + (cpId ? cpId + ':' : '') + n;
    var p = all[k] || (all[k] = {});
    p.steps = p.steps || {};
    if (p.steps[key]) return;
    p.steps[key] = true;
    if (campDayComplete(n)) campTouchStreak();
    save();
    try { route(); } catch (e) {}
  }
  function campStreak() {
    var st = (DB.camps || {}).streak || { n: 0, last: null };
    if (!st.last) return { n: 0, last: null };
    var last = new Date(st.last + 'T00:00:00');
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var gap = Math.round((today - last) / 86400000);
    return { n: gap > 1 ? 0 : st.n, last: st.last, gap: gap };
  }
  function campTouchStreak() {
    var all = DB.camps || (DB.camps = {});
    var st = all.streak || { n: 0, last: null };
    var now = new Date(), key = campDayKey(now);
    if (st.last === key) return;
    var y = new Date(now.getTime() - 86400000);
    st.n = (st.last === campDayKey(y)) ? (st.n + 1) : 1;
    st.last = key;
    all.streak = st;
  }
  /* إشعار يومي في ساعة يختارها الطالب — افتراضي ٦ الصبح */
  function campNotifCfg() {
    var c = (DB.camps || {}).notif;
    if (!c) c = { h: 6, on: true };
    if (typeof c.h !== 'number') c.h = 6;
    if (c.on == null) c.on = true;
    return c;
  }
  function campNotifSet(h, on) {
    var all = DB.camps || (DB.camps = {});
    all.notif = { h: h, on: on !== false, last: (all.notif || {}).last || null };
    save();
    try { route(); } catch (e) {}
  }
  function campTodayDay(cp) { var i = campTodayIndex(cp); return (cp.days || []).filter(function (d) { return d.n === i; })[0] || null; }
  function campTodayPending() {
    var list = campsList().filter(function (c) { return c.status !== 'soon'; });
    for (var i = 0; i < list.length; i++) {
      var d = campTodayDay(list[i]);
      if (d && !campDayComplete(d.n, list[i], d)) return { cp: list[i], d: d };
    }
    return null;
  }
  function campDailyNotify() {
    try {
      if (!authed()) return;
      var c = campNotifCfg();
      if (!c.on) return;
      var now = new Date(), today = campDayKey(now);
      if (c.last === today) return;
      if (now.getHours() < c.h) return;
      var pend = campTodayPending();
      if (!pend) return;
      var all = DB.camps || (DB.camps = {});
      all.notif = { h: c.h, on: c.on, last: today };
      save();
      if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
        try {
          new Notification('ذاكرلي — معسكر النهاردة', { body: 'يوم ' + ar(pend.d.n) + ': ' + campDayTitle(pend.cp, pend.d) + ' — خطواتك ' + ar(campStepsCount(pend.d.n, pend.cp, pend.d)) + ' من ' + ar(campStepsNeed(pend.d.n, pend.cp, pend.d) || 0), icon: 'img/zakerly-icon-192.png', tag: 'camp-day' });
        } catch (e) {}
      }
    } catch (e) {}
  }
  function campNotifRow() {
    var c = campNotifCfg();
    var hours = '';
    for (var h = 5; h <= 23; h++) hours += '<option value="' + h + '"' + (c.h === h ? ' selected' : '') + '>' + ar(h) + ':٠٠</option>';
    return '<div class="notifrow"><span class="nr-ic">⏰</span><span class="nr-tx"><b>تذكير المعسكر اليومي</b><small>هنفكّرك بخطوات يومك في الساعة اللي تختارها</small></span>' +
      '<select id="notifh" class="nr-sel">' + hours + '</select>' +
      '<button type="button" class="nr-btn' + (c.on ? ' on' : '') + '" id="notifon">' + (c.on ? 'شغال' : 'مقفول') + '</button></div>';
  }
  /* باب اليوم من قايمة المواد الخام — مش من مواد المسار، عشان صفحة اليوم تفتح لأي طالب */
  function campChap(cp, n, subj) {
    var s = subjRaw(subj || (cp && cp.subject));
    return (s && s.chapters && s.chapters[n - 1]) ? s.chapters[n - 1] : null;
  }
  /* يوم المعسكر ممكن يغطي أكتر من باب في نفس اليوم:
     d.more = [{ ch: 2, parts: [1,2], films: { explain, explainMin, alt, solve, solveMin } }] */
  /* أفلام الدروس بتاعة باب معيّن — بتتستخدم في يوم معسكر مالوش فيلم معسكر طويل */
  function campLessonFilms(cp, chN, subj) {
    var c = campChap(cp, chN, subj);
    if (!c) return null;
    var parts = (c.parts || []).filter(function (p) { return p.film || p.file; });
    if (!parts.length) return null;
    return { explainParts: parts.map(function (p) { return { u: p.film || p.file, min: durMin(p.dur), label: p.t || '' }; }) };
  }
  /* يوم ممكن ياخد أفلام أكتر من باب (lessonChs: [1,2]) */
  function campLessonFilmsMulti(cp, chs, subj) {
    var all = [];
    (chs || []).forEach(function (chN) {
      var lf = campLessonFilms(cp, chN, subj);
      if (lf && lf.explainParts) all = all.concat(lf.explainParts);
    });
    return all.length ? { explainParts: all } : null;
  }
  function campDayBlocks(cp, d) {
    var own = (d && d.films) || (cp && cp.films) || null;
    var dsub = (d && d.subj) || (cp && cp.subject);
    if (d && (d.lessonCh || (d.lessonChs && d.lessonChs.length)) && !(own && (own.explain || (own.explainParts && own.explainParts.length)))) {
      var lf = (d.lessonChs && d.lessonChs.length) ? campLessonFilmsMulti(cp, d.lessonChs, dsub) : campLessonFilms(cp, d.lessonCh, dsub);
      if (lf) own = own ? { explainParts: lf.explainParts, solve: own.solve, solveMin: own.solveMin, alt: own.alt } : lf;
    }
    var out = [{ ch: (d && d.ch) || null, parts: (d && d.parts) || null, films: own, subj: dsub }];
    ((d && d.more) || []).forEach(function (m) {
      out.push({ ch: m.ch || null, parts: m.parts || null, films: m.films || null, subj: m.subj || dsub });
    });
    return out;
  }
  function campDayMins(blocks) {
    var ex = 0, so = 0;
    (blocks || []).forEach(function (b) {
      var f = (b && b.films) || {};
      if (f.explainParts && f.explainParts.length) f.explainParts.forEach(function (pt) { ex += (pt.min || 0); });
      else ex += (f.explainMin || 0);
      so += (f.solveMin || 0);
    });
    return { ex: ex, so: so, all: ex + so };
  }
  function campStepsHtml(cp, d) {
    var st = campSteps(d.n, cp, d);
    var fl = d.films || cp.films || {};
    var _m = campDayMins(campDayBlocks(cp, d));
    function row(done, icon, title, sub, key, extra) {
      return '<div class="dstep' + (done ? ' on' : '') + '">' +
        '<span class="ds-chk">' + (done ? '✓' : '') + '</span>' +
        '<span class="ds-tx"><b>' + title + '</b><small>' + sub + '</small></span>' +
        (done ? '<span class="ds-done">اتعمل</span>'
              : (extra || '<button type="button" class="ds-btn" data-step="' + key + '">علّم كخلاص</button>')) +
        '</div>';
    }
    var av = st.av || { ex: !!fl.explain, so: !!fl.solve, exam: true };
    var need = campStepsNeed(d.n, cp, d);
    var h = '<div class="dsteps"><div class="ds-h"><b>خطوات اليوم</b><span>' + (need ? ar(campStepsCount(d.n, cp, d)) + ' من ' + ar(need) : 'مفيش خطوات متاحة النهاردة') + '</span></div>';
    function soon(icon, title) {
      return '<div class="dstep soon"><span class="ds-chk">' + icon + '</span>' +
        '<span class="ds-tx"><b>' + title + '</b><small>مش متاح دلوقتي، ومش مطلوب منك عشان تكمّل</small></span></div>';
    }
    h += av.ex ? row(st.ex, '▶', 'اتفرج على فيديو الشرح', ar(_m.ex || fl.explainMin || 0) + ' دقيقة', 'ex')
               : soon('▶', 'فيديو الشرح');
    h += av.so ? row(st.so, '▶', 'اتفرج على فيديو الحل', ar(_m.so || fl.solveMin || 0) + ' دقيقة', 'so')
               : soon('▶', 'فيديو الحل');
    h += av.exam ? row(st.exam, '✎', 'اعمل امتحان اليوم', st.best != null ? ('أحسن نتيجة ' + ar(st.best) + '/' + ar(st.total || 0) + (st.passed ? ' ✓' : (st.review ? ' · محتاج مراجعة' : ' · محتاج ٥٠٪ على الأقل · محاولة ' + ar(Math.min(st.tries + 1, 3)) + ' من ٣'))) : 'امتحان ' + ar(av.qn) + ' سؤال', 'exam',
      '<a class="ds-btn go" href="#/camps/' + esc(cp.id) + '/d/' + d.n + '/exam">' + (st.best != null ? 'عيد' : 'ابدأ') + '</a>')
               : soon('✎', 'امتحان اليوم');
    if (campDayComplete(d.n, cp, d)) {
      var nxt = (cp.days || []).filter(function (x) { return x.n === d.n + 1; })[0];
      h += '<div class="ds-note ok">خلصت خطوات اليوم ✓' + (nxt ? ' — يوم ' + ar(nxt.n) + ' اتفتح.' : ' — خلصت المعسكر كله.') + '</div>';
    } else {
      h += '<div class="ds-note">اليوم اللي بعده مش بيفتح غير لما الخطوات المتاحة تتعلّم.</div>';
    }
    h += '</div>';
    return h;
  }
  function campQTotal(cp) {
    var n = 0;
    (cp.days || []).forEach(function (d) { n += (((campEx(cp, d) || {}).exam || {}).questions || []).length; });
    return n;
  }
  function campProgress(cp) {
    var done = 0, best = 0, total = 0;
    (cp.days || []).forEach(function (d) {
      var e = campP(d.n, cp).exam;
      if (e && e.best != null) { best += e.best; total += (e.total || 0); }
      if (campDayComplete(d.n, cp, d)) done++;
    });
    var n = (cp.days || []).length || 1;
    return { done: done, total: n, best: best, qtotal: total, pct: Math.round(done / n * 100) };
  }
  function campDayTitle(cp, d) {
    if (d.title) return d.title;
    if (d.kind === 'final') return 'الامتحان الشامل على الترم الأول';
    if (d.kind === 'review') return 'مراجعة عامة على الأبواب الأربعة';
    var c = chap((d.subj || cp.subject), d.ch);
    if (!c) return '';
    return (d.parts || []).map(function (pn) { return (c.parts[pn - 1] || {}).t || ''; }).filter(Boolean).join(' + ');
  }
  function durMin(s) { var m = String(s || '').match(/(\d+):(\d+)/); return m ? (+m[1]) : 0; }

  /* بانر المعسكر في لوحة الطالب */
  /* إعلان الميزات الجديدة في اللوحة — بيقفله الطالب ومش بيرجعله تاني */
  var ANN_KEY = 'zk_ann_2026_12';
  function annHidden() { try { return localStorage.getItem(ANN_KEY) === '1'; } catch (e) { return false; } }
  function annBanner() {
    if (annHidden()) return '';
    function row(href, t, s, ic) {
      return '<a class="annrow" href="' + href + '"><span class="annic">' + ic + '</span>' +
        '<span class="annt"><b>' + t + '</b><span>' + s + '</span></span>' +
        '<span class="anngo">' + IC.next + '</span></a>';
    }
    return '<section class="anncard" id="anncard">' +
      '<button class="annx" id="annx" type="button" aria-label="اقفل">✕</button>' +
      '<div class="annhead"><span class="annk">جديد</span><h2>تلاتة جداد في ذاكرلي</h2></div>' +
      row('#/subjects', 'مسار «أدبي»', 'عربي وإنجليزي وتاريخ وجغرافيا — غيّر مسارك من هنا بضغطة', '🎓') +
      row('#/plan', '«واقف فين؟»', 'خطة النهاردة بالساعة — تذاكر إيه دلوقتي بالظبط', '🧭') +
      row('#/ask', '«اسأل ذاكرلي»', 'اكتب سؤالك في أي مادة والشرح يوصلك بالعربي', '💬') +
      '</section>';
  }
  function wireAnn() {
    var x = document.getElementById('annx');
    if (!x) return;
    x.addEventListener('click', function () {
      try { localStorage.setItem(ANN_KEY, '1'); } catch (e) {}
      var c = document.getElementById('anncard');
      if (c) c.parentNode.removeChild(c);
    });
  }
  /* كارت واحد لكل المعسكرات: الطالب بيدخل صفحة المعسكرات ويشوف اللي في مساره بس */
  function campBanner() {
    var list = campsList();
    if (!list.length) return '';
    var n = list.filter(function (c) { return c.status !== 'soon'; }).length || list.length;
    var done = 0, total = 0;
    list.forEach(function (c) { var pr = campProgress(c); done += pr.done; total += pr.total; });
    var pct = total ? Math.round(done / total * 100) : 0;
    var paid = campPaid || CCFG().firstFree || !CCFG().enabled;
    return '<div class="campbanner">' +
      '<a class="cb-link" href="#/camps">' +
      '<div class="cb-top"><span class="cb-k">معسكرات</span>' + (campIsNew(list[0]) ? '<span class="camp-new">جديد</span>' : '') +
        '<span class="cb-state">' + ar(n) + ' معسكرات — واحد في كل مادة</span></div>' +
      '<b>معسكرات منتصف العام</b>' +
      '<span class="cb-dates">أحياء، كيمياء، فيزياء، رياضيات، جغرافيا، تاريخ، عربي، إنجليزي · كل معسكر بيفتح ٦ الصبح</span>' +
      '<div class="cbar"><i style="width:' + pct + '%"></i></div>' +
      '<span class="cb-cta">ادخل المعسكرات ←</span>' +
      '</a>' +
      (campStreak().n ? '<div class="cb-streak">🔥 أيام ورا بعض: <b>' + ar(campStreak().n) + '</b></div>' : '') +
      (paid ? '' : '<a class="cb-sub" href="#/subscribe">اشترك في المعسكرات</a>') +
      '</div>';
  }

  function renderCamps() {
    setTheme('theme-light');
    var list = campsList();
    var h = '<div class="app">' +
      '<header class="appbar">' +
        '<a class="ic" href="#/home" aria-label="رجوع">' + PI.back + '</a>' +
        '<span class="appbar-title">المعسكرات</span>' +
        '<a class="mk mkp" href="#/home" aria-label="ذاكرلي"></a>' +
      '</header>' +
      '<div class="page-head">' +
        '<span class="kicker">مراجعة مكثفة قبل الامتحان</span>' +
        '<h1 class="display">المعسكرات</h1>' +
        '<p>المعسكرات ورا بعض: كل معسكر باب كامل في يومه — شرح كامل، فيديو حل، امتحان المعسكر، والملزمة. وآخر معسكر امتحانين شاملين وامتحان المعسكر الشامل. كل معسكر بيفتح ٦ الصبح يومه.</p>' +
      '</div>' +
      '<div class="streakbar"><span class="stk-ic">🔥</span><span class="stk-tx"><b>' + ar(campStreak().n) + ' يوم ورا بعض</b><small>' + (campStreak().n ? 'كمّل النهاردة عشان السلسلة متقطعش' : 'ابدأ سلسلتك: خلّص خطوات يوم واحد النهاردة') + '</small></span></div>' +
      campNotifRow();
    h += campFailHtml();
    var live = list.filter(function (c) { return c.status !== 'soon'; });
    var soon = list.filter(function (c) { return c.status === 'soon'; });
    h += '<div class="camps">' +
      (live.length ? live.map(campCard).join('') : '') +
      (soon.length ? '<div class="campsec-h">معسكرات بتتجهّز</div>' + soon.map(campCardSoon).join('') : '') +
      (!list.length ? '<div class="empty"><b>مفيش معسكرات لسه</b></div>' : '') + '</div>' +
      '<div class="sec-t" style="margin-top:18px">عايز تشترك أو عندك سؤال؟</div>' +
      '<p style="color:var(--muted);font-size:14.5px;line-height:1.8;margin:0 0 10px">كلمنا على واتساب، وهنبعتلك كود الاشتراك على حسابك.</p>' +
      waSubBtn();
    app.innerHTML = h + '</div>';
    var nsel = document.getElementById('notifh');
    if (nsel) nsel.addEventListener('change', function () { campNotifSet(+this.value, campNotifCfg().on); });
    var non = document.getElementById('notifon');
    if (non) non.addEventListener('click', function () {
      var c = campNotifCfg();
      if (!c.on && typeof Notification !== 'undefined' && Notification.permission === 'default') {
        try { Notification.requestPermission().then(function () { campNotifSet(c.h, true); }); return; } catch (e) {}
      }
      campNotifSet(c.h, !c.on);
    });
    window.scrollTo(0, 0);
  }

  function campCard(cp) {
    var pr = campProgress(cp);
    return '<a class="campcard" href="#/camps/' + esc(cp.id) + '">' +
      '<div class="campcard-top"><span class="kicker cobalt">معسكر</span>' +
        (campIsNew(cp) ? '<span class="camp-new">جديد</span>' : '') +
        '<span class="camp-days-chip">' + ar(pr.total) + ' يوم</span></div>' +
      '<h3>' + esc(cp.name) + ' — ' + esc(cp.sub) + '</h3>' +
      '<p>' + esc(cp.blurb) + '</p>' +
      '<div class="campmeta"><span>' + campDateTxt(campStart(cp)) + '</span><span>لحد ' + campDateTxt(campDayDate(cp, pr.total)) + '</span></div>' +
      '<div class="cbar"><i style="width:' + pr.pct + '%"></i></div>' +
      '<div class="campfoot"><b>' + ar(pr.done) + ' من ' + ar(pr.total) + ' معسكر خلصته</b><span class="campcta">' + (campPaid || CCFG().firstFree || !CCFG().enabled ? 'ادخل المعسكر ←' : 'اشترك ' + ar(CCFG().price) + ' جنيه ←') + '</span></div>' +
      '</a>';
  }

  function campCardSoon(cp) {
    return '<div class="campcard soon">' +
      '<div class="campcard-top"><span class="kicker">' + esc(cp.sub) + '</span><span class="camp-soon-chip">قريب</span></div>' +
      '<h3>' + esc(cp.name) + ' — ' + esc(cp.sub) + '</h3>' +
      '<p>' + esc(cp.blurb || '') + '</p>' +
      '<div class="campsoon-note">المحتوى بيتجهّز — أول ما يخلص هيفتح بنفس النظام: يوم بيوم، ٦ الصبح.</div>' +
      '</div>';
  }

  /* كارت اشتراك المنصة فوق صفحة الاشتراك */
  function platSubHTML() {
    var c = CCFG();
    var wa = (c.whatsapp || c.vodafone || '').replace(/[^0-9]/g, '');
    var ucode = ((window.Store && Store.currentUser && Store.currentUser()) || {}).code || '';
    if (platOK()) {
      return '<div class="subhero">' +
        '<span class="kicker lime-k">اشتراك المنصة</span>' +
        '<h1>انت مشترك ✓</h1>' +
        '<p>كل الدروس والملازم والامتحانات في كل المواد مفتوحة على حسابك — وكل المعسكرات كمان.</p>' +
        '<div class="price"><b>✓</b><span>مفعّل</span><small>' + (platUntilTxt() ? 'الاشتراك لحد ' + esc(platUntilTxt()) : 'الاشتراك شغال على الحساب ده') + '</small></div>' +
      '</div>';
    }
    return '<div class="subhero">' +
        '<span class="kicker">اشتراك المنصة</span>' +
        '<h1>افتح المنصة كلها</h1>' +
        '<p>كل الدروس والملازم والامتحانات في كل المواد — وشامل المعسكرات كمان.</p>' +
        '<div class="price"><b>' + ar(150) + '</b><span>جنيه</span><small>السنة كلها — شامل المعسكرات</small></div>' +
        '<div style="background:#fff7e6;border:2px solid #f0c36d;border-radius:14px;padding:12px;margin:12px 0;font-size:14.5px;line-height:1.8;color:#7a5a00">' +
          'معاك ' + ar(PLAT.FREE) + ' دروس تجربة' + (PLAT.ready ? ' — فاضل منها ' + ar(platLeft()) : '') + '.<br>' +
          'مشترك في المعسكر؟ كمّل محتوى السنة بـ<b>' + ar(100) + ' جنيه بس</b> (كود ترقية).' +
        '</div>' +
      '</div>' +
      '<h2 class="sec-t">خطوات الاشتراك</h2>' +
      '<div class="steps">' +
        '<div class="stp"><span>١</span><div><b>حوّل ' + ar(150) + ' جنيه على فودافون كاش</b><small>أو ' + ar(100) + ' جنيه لو مشترك في المعسكر (ترقية)</small></div></div>' +
        '<div class="stp"><span>٢</span><div><b>الرقم</b><div class="paynum"><b dir="ltr">' + esc(c.vodafone || '') + '</b>' +
          (c.vodafone ? '<button class="cpbtn" id="pnum" type="button">انسخ الرقم</button>' : '') + '</div></div></div>' +
        '<div class="stp"><span>٣</span><div><b>ابعت صورة التحويل على واتساب الدعم</b>' +
          (wa ? '<a class="wabtn" href="https://wa.me/2' + esc(wa) + '?text=' + encodeURIComponent('اشتراك منصة ذاكرلي — ' + ucode) + '" target="_blank" rel="noopener">افتح واتساب</a>' : '') + '</div></div>' +
        '<div class="stp"><span>٤</span><div><b>هيوصلك كود — اكتبه تحت</b><small>الكود بيتفتح على حسابك مرة واحدة</small></div></div>' +
      '</div>' +
      '<h2 class="sec-t">عندك كود؟</h2>' +
      '<div class="codebox">' +
        '<input id="pcode" class="codein" placeholder="A13151" autocomplete="off" spellcheck="false" dir="ltr">' +
        '<button class="btn btn-cobalt" id="predeem" type="button">فعّل الكود</button>' +
        '<div class="cmsg" id="pmsg"></div>' +
      '</div>' +
      '<div class="subnote">الاشتراك بيفتح المنصة كلها على الحساب اللي بيدخل الكود لمدة سنة من يوم التفعيل — ومش بيتنقل لحساب تاني.</div>';
  }
  function wirePlat() {
    var c = CCFG();
    var cp = document.getElementById('pnum');
    if (cp) cp.onclick = function () {
      if (navigator.clipboard) navigator.clipboard.writeText(c.vodafone).then(function () { toast('اتنسخ'); }, function () { toast(c.vodafone); });
      else toast(c.vodafone);
    };
    var b = document.getElementById('predeem');
    if (!b) return;
    b.onclick = function () {
      var val = (document.getElementById('pcode').value || '').trim().toUpperCase().replace(/\s+/g, '');
      var msg = document.getElementById('pmsg');
      if (!val) { msg.className = 'cmsg err'; msg.textContent = 'اكتب الكود الأول'; return; }
      msg.className = 'cmsg'; msg.textContent = 'بنتأكد من الكود...';
      Store.rpc('platform_redeem', { p_code: val }).then(function (res) {
        if (res === 'ok' || res === 'mine') {
          PLAT.ok = true;
          msg.className = 'cmsg ok'; msg.textContent = 'تمام، اشتراك المنصة اتفعّل على حسابك';
          platLoad(function () { setTimeout(function () { route(); }, 1400); });
          return;
        }
        msg.className = 'cmsg err';
        msg.textContent = res === 'used' ? 'الكود ده مستخدم قبل كده — لو إنت اللي دفعته، ابعتلنا رقمك على واتساب'
          : res === 'bad' ? 'الكود غلط، راجع الحروف'
          : res === 'login' ? 'سجّل دخول الأول وبعدها اكتب الكود تاني'
          : 'مش قادر أتحقق من الكود دلوقتي، جرّب تاني';
      }, function () { msg.className = 'cmsg err'; msg.textContent = 'مش قادر أتحقق من الكود دلوقتي، جرّب تاني'; });
    };
  }

  function renderSubscribe() {
    setTheme('theme-light');
    var c = CCFG();
    var plat = platSubHTML();
    if (campPaid) {
      var when = campSince ? fmtDate(String(campSince).slice(0, 10)) : '';
      app.innerHTML = '<div class="app">' +
        '<header class="appbar">' +
          '<a class="ic" href="#/camps" aria-label="رجوع">' + PI.back + '</a>' +
          '<span class="appbar-title">الاشتراك</span>' +
          '<a class="mk mkp" href="#/home" aria-label="ذاكرلي"></a>' +
        '</header>' +
        plat +
        '<div class="subhero">' +
          '<span class="kicker lime-k">معسكرات منتصف العام</span>' +
          '<h1>انت مشترك في المعسكرات ✓</h1>' +
          '<p>كل معسكرات منتصف العام في كل المواد مفتوحة على حسابك — الحالية واللي تيجي بعد كده. فيديو الشرح، فيديو الحل، الملزمة، وامتحان كل معسكر.</p>' +
          '<div class="price"><b>✓</b><span>مفعّل</span><small>' + (when ? 'الاشتراك اتفعّل ' + esc(when) : 'الاشتراك شغال على الحساب ده') + ' — ومش محتاج كود تاني</small></div>' +
        '</div>' +
        '<a class="btn btn-cobalt btn-block" href="#/camps">روح للمعسكرات</a>' +
        '<div class="subnote">لو الاشتراك مش ظاهر جوه أي معسكر، اقفل الصفحة وافتحها تاني — أو اضغط «جرّب تاني» لو ظهرت لك رسالة إننا مش قادرين نتأكد.</div>' +
        '</div>';
      window.scrollTo(0, 0);
      wirePlat();
      return;
    }
    var wa = (c.whatsapp || c.vodafone || '').replace(/[^0-9]/g, '');
    var h = '<div class="app">' +
      '<header class="appbar">' +
        '<a class="ic" href="#/camps" aria-label="رجوع">' + PI.back + '</a>' +
        '<span class="appbar-title">الاشتراك</span>' +
        '<a class="mk mkp" href="#/home" aria-label="ذاكرلي"></a>' +
      '</header>' +
      plat +
      '<div class="subhero">' +
        '<span class="kicker lime-k">معسكرات منتصف العام (اختياري)</span>' +
        '<h1>المعسكرات لوحدها</h1>' +
        '<p>كل معسكرات منتصف العام في كل المواد — أحياء وجيولوجيا، وكيمياء، وفيزيا، وعربي، وإنجليزي، ورياضة — وأي مادة تيجي بعد كده. فيديو شرح لكل باب، فيديو حل، الملزمة PDF، وامتحان على كل معسكر مع عدّاد تقدّم وشهادة.</p>' +
        '<div class="price"><b>' + ar(c.price) + '</b><span>جنيه</span><small>مرة واحدة — كل المواد، ودائم على حسابك</small></div>' +
      '</div>' +
      '<h2 class="sec-t">خطوات الاشتراك</h2>' +
      '<div class="steps">' +
        '<div class="stp"><span>١</span><div><b>حوّل ' + ar(c.price) + ' جنيه على فودافون كاش</b><small>من محفظتك أو أي تطبيق تحويل</small></div></div>' +
        '<div class="stp"><span>٢</span><div><b>الرقم</b><div class="paynum"><b dir="ltr">' + esc(c.vodafone || 'الرقم هيظهر هنا') + '</b>' +
          (c.vodafone ? '<button class="cpbtn" id="cpnum" type="button">انسخ الرقم</button>' : '') + '</div></div></div>' +
        '<div class="stp"><span>٣</span><div><b>ابعت صورة التحويل على واتساب الدعم</b>' +
          (wa ? '<a class="wabtn" href="https://wa.me/2' + esc(wa) + '?text=' + encodeURIComponent('اشتراك معسكرات ذاكرلي — ' + (Store.currentUser() || {}).code) + '" target="_blank" rel="noopener">افتح واتساب</a>' : '<small>هيتحدد قريب</small>') +
          '</div></div>' +
        '<div class="stp"><span>٤</span><div><b>هيوصلك كود — اكتبه تحت</b><small>الكود بيتفتح على حسابك مرة واحدة</small></div></div>' +
      '</div>' +
      '<h2 class="sec-t">عندك كود؟</h2>' +
      '<div class="codebox">' +
        '<input id="ccode" class="codein" placeholder="A13151" autocomplete="off" spellcheck="false" dir="ltr">' +
        '<button class="btn btn-cobalt" id="credeem" type="button">فعّل الكود</button>' +
        '<div class="cmsg" id="cmsg"></div>' +
      '</div>' +
      '<div class="subnote">الاشتراك بيفتح كل معسكرات منتصف العام في كل المواد على الحساب اللي بيدخل الكود — الحالية واللي تيجي بعد كده — ومش بيتنقل لحساب تاني.</div>' +
      '</div>';
    app.innerHTML = h;
    window.scrollTo(0, 0);
    wirePlat();
    var cp = document.getElementById('cpnum');
    if (cp) cp.onclick = function () {
      if (navigator.clipboard) navigator.clipboard.writeText(c.vodafone).then(function () { toast('اتنسخ'); }, function () { toast(c.vodafone); });
      else toast(c.vodafone);
    };
    document.getElementById('credeem').onclick = function () {
      var val = (document.getElementById('ccode').value || '').trim().toUpperCase().replace(/\s+/g, '');
      var msg = document.getElementById('cmsg');
      if (!val) { msg.className = 'cmsg err'; msg.textContent = 'اكتب الكود الأول'; return; }
      msg.className = 'cmsg'; msg.textContent = 'بنتأكد من الكود...';
      Store.rpc('camp_redeem', { p_code: val }).then(function (res) {
        if (res === 'ok' || res === 'mine') {
          campPaid = true;
          msg.className = 'cmsg ok';
          msg.textContent = 'تمام، الاشتراك اتفعّل على حسابك';
          /* بنتأكد إن التفعيل اتسجل على السيرفر فعلًا، مش على الجهاز بس */
          Store.rpc('camp_has_access', { p_camp: 'all' }).then(function (v) {
            try {
              var uu = (Store.currentUser && Store.currentUser()) || null;
              if (v && uu && uu.id) localStorage.setItem('alowa-campok-' + uu.id, '1');
            } catch (e) {}
            if (!v) { msg.className = 'cmsg err'; msg.textContent = 'الكود اتقبل بس الاشتراك لسه ما اتسجلش على الحساب — ابعتلنا رقم تليفونك على واتساب ونظبطه فورًا'; }
          }, function () {});
          setTimeout(function () { go('#/camps/midyear-bio-geo'); }, 1600);
          return;
        }
        msg.className = 'cmsg err';
        msg.textContent = res === 'used' ? 'الكود ده مستخدم قبل كده — لو إنت اللي دفعته ودفعت تاني، ابعتلنا رقمك على واتساب' : res === 'bad' ? 'الكود غلط، راجع الحروف' : res === 'login' ? 'سجّل دخول الأول وبعدها اكتب الكود تاني' : 'مش قادر أتحقق من الكود دلوقتي، جرّب تاني';
        if (res === 'login') {
          var _lb = document.getElementById('cmsg');
          if (_lb) { _lb.innerHTML = _lb.textContent + ' <a href="#/login" style="color:#1d4ed8;font-weight:800;text-decoration:underline">دخول</a>'; }
        }
      }, function () { msg.className = 'cmsg err'; msg.textContent = 'مش قادر أتحقق من الكود دلوقتي، جرّب تاني'; });
    };
  }

  function renderCamp(id) {
    var cp = campById(id);
    if (!cp) return renderCamps();
    setTheme('theme-light');
    var pr = campProgress(cp), idx = campTodayIndex(cp), next = null, nextLocked = null;
    cp.days.forEach(function (d) {
      if (!next && campDayOpen(cp, d.n) && !campDayComplete(d.n, cp, d)) next = d;
      if (!nextLocked && campDayLocked(cp, d.n)) nextLocked = d;
    });
    var h = '<div class="app">' +
      '<header class="appbar">' +
        '<a class="ic" href="#/camps" aria-label="رجوع">' + PI.back + '</a>' +
        '<span class="appbar-title">' + esc(cp.name) + '</span>' +
        '<a class="mk mkp" href="#/home" aria-label="ذاكرلي"></a>' +
      '</header>' +
      '<div class="camphero">' +
        '<div class="chrow">' +
          '<div class="chinfo">' +
            '<span class="kicker cobalt">' + esc(cp.sub) + '</span>' + (campIsNew(cp) ? ' <span class="camp-new">جديد</span>' : '') +
            '<h1>' + esc(cp.name) + '</h1>' +
            '<span class="chdates">' + campDateTxt(campStart(cp)) + ' ← ' + campDateTxt(campDayDate(cp, pr.total)) + ' · كل يوم بيفتح ٦ الصبح</span>' +
          '</div>' +
          '<div class="chring">' + ring(pr.pct, 84, 8, '', 'rgba(36,71,255,.16)') + '</div>' +
        '</div>' +
        '<p class="chblurb">' + esc(cp.blurb) + '</p>' +
        '<div class="chstats">' +
          '<div><b>' + ar(pr.total) + '</b><span>معسكر</span></div>' +
          '<div><b>' + ar(campQTotal(cp)) + '</b><span>سؤال</span></div>' +
          '<div><b>' + ar(pr.done) + '</b><span>معسكر خلصته</span></div>' +
        '</div>' +
        '<div class="campctas">' +
        (next ? '<a class="btn btn-cobalt btn-block" href="#/camps/' + esc(cp.id) + '/d/' + next.n + '">' + (pr.done ? 'كمّل من اليوم ' + ar(next.n) : 'ابدأ من اليوم ' + ar(next.n)) + '</a>'
              : (pr.done >= pr.total ? '<div class="campdone">خلصت المعسكر كله — شوف شهادتك تحت</div>'
                 : '<div class="camplock-note">' + IC_LOCK + '<span>مفيش معسكر مفتوح دلوقتي. أول معسكر جاي بيفتح ' + esc(nextLocked ? campDateTxt(campDayDate(cp, nextLocked.n)) : '—') + ' ٦ الصبح</span></div>')) +
        waGroupBtn() + '</div>' +
      '</div>';
    if (!campPaid && CCFG().enabled && !CCFG().firstFree) h += campPaywallHtml(cp);
    h += campFailHtml();
    if (cp.booklet) {
      if (!campPaid && CCFG().enabled) {
        h += '<a class="campdl locked" href="#/camps/' + esc(cp.id) + '/booklet">' +
          '<span class="dl-ic lock">' + IC_LOCK + '</span>' +
          '<span class="dl-tx"><b>ملزمة المعسكر — PDF</b><small>بيفتح مع اشتراك المعسكرات · شرح + رسومات + أسئلة وإجابات</small></span>' +
          '<span class="dl-go lock">للمشتركين</span></a>';
      } else
      h += '<a class="campdl" href="#/camps/' + esc(cp.id) + '/booklet">' +
        '<span class="dl-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v10.5"/><path d="M7.6 10.4 12 14.8l4.4-4.4"/><path d="M4.5 18.5V19a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-.5"/></svg></span>' +
        '<span class="dl-tx"><b>ملزمة المعسكر — PDF</b><small>شرح كل يوم + أهم النقط + الأسئلة والإجابات</small></span>' +
        '<span class="dl-go">تحميل</span></a>';
    }
    var bls = (cp.days || []).filter(function (x) { return x.booklet; });
    if (bls.length) {
      h += '<h2 class="sec-t">ملازم المعسكرات (' + ar(bls.length) + ')</h2><div style="display:grid;gap:0">' +
        bls.map(function (d) {
          /* ملزمة المعسكر الأول مفتوحة للكل، والباقي للمشتركين */
          /* كل ملزمة بتعدي على صفحة التحقق — اللينك المباشر للـ PDF مايتعرضش هنا */
          if (!campPaid && CCFG().enabled) {
            return '<a class="campdl locked" href="#/camps/' + esc(cp.id) + '/d/' + d.n + '/booklet">' +
              '<span class="dl-ic lock">' + IC_LOCK + '</span>' +
              '<span class="dl-tx"><b>ملزمة المعسكر ' + ar(d.n) + ' — ' + esc(campDayTitle(cp, d)) + '</b><small>بيفتح مع اشتراك المعسكرات · شرح + رسومات + أسئلة وإجابات</small></span>' +
              '<span class="dl-go lock">للمشتركين</span></a>';
          }
          return '<a class="campdl" href="#/camps/' + esc(cp.id) + '/d/' + d.n + '/booklet">' +
            '<span class="dl-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v10.5"/><path d="M7.6 10.4 12 14.8l4.4-4.4"/><path d="M4.5 18.5V19a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-.5"/></svg></span>' +
            '<span class="dl-tx"><b>ملزمة المعسكر ' + ar(d.n) + ' — ' + esc(campDayTitle(cp, d)) + '</b><small>شرح + رسومات + أسئلة وإجابات · PDF</small></span>' +
            '<span class="dl-go">تحميل</span></a>';
        }).join('') + '</div>';
    }
    if (cp.scheduleImg) {
      h += '<a class="campdl light" href="' + esc(cp.scheduleImg) + '" target="_blank" rel="noopener">' +
        '<span class="dl-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3.5v3M16 3.5v3"/></svg></span>' +
        '<span class="dl-tx"><b>جدول المعسكر — صورة</b><small>٧ معسكرات وتواريخها، تنزلها أو تنشرها</small></span>' +
        '<span class="dl-go">تحميل</span></a>';
    }
    if (pr.done >= pr.total) h += campCert(cp);
    h += '<h2 class="sec-t">المعسكرات (' + ar(pr.total) + ')</h2>' +
      '<div class="campdays">' + cp.days.map(function (d) { return campDayRow(cp, d, idx); }).join('') + '</div>';
    app.innerHTML = h + '</div>';
    window.scrollTo(0, 0);
  }

  function campDayRow(cp, d, idx) {
    /* «خلصت» مش معناها إنه دخل الامتحان — معناها إن اليوم اتكمّل (الامتحان اتعدّى) */
    var done = campDayComplete(d.n, cp, d), isToday = idx === d.n, locked = campDayLocked(cp, d.n);
    var chn = d.ch ? campChap(cp, d.ch, d.subj) : null;
    var _cn = campDayBlocks(cp, d).map(function (b) { return b.ch ? (campChap(cp, b.ch, b.subj) || {}).name : null; }).filter(Boolean);
    var ex = campEx(cp, d);
    var qn = ((ex.exam || {}).questions || []).length;
    var inner = '<span class="cdn">' + (locked ? IC_LOCK : (done ? '✓' : ar(d.n))) + '</span>' +
      '<span class="cdinfo"><b>' + esc(campDayTitle(cp, d)) + '</b>' +
        '<small>' + campDateTxt(campDayDate(cp, d.n)) + (_cn.length ? ' · ' + esc(_cn.join(' + ')) : '') + ' · خطوات ' + ar(campStepsCount(d.n, cp, d)) + '/' + ar(campStepsNeed(d.n, cp, d) || 0) + (d.booklet ? ' · ملزمة PDF' : '') + '</small></span>' +
      (locked ? (campDayOpen(cp, d.n) ? '<span class="chip lock">خلّص اليوم اللي قبله الأول</span>'
                                     : '<span class="chip lock">بتفتح ' + esc(campDateTxt(campDayDate(cp, d.n))) + ' ٦ص</span>')
              : isToday ? '<span class="chip ready">النهاردة</span>' : (done ? '<span class="chip done">خلصت</span>' : ''));
    if (locked) return '<div class="campday locked">' + inner + '</div>';
    return '<a class="campday' + (done ? ' done' : '') + (isToday ? ' today' : '') + '" href="#/camps/' + esc(cp.id) + '/d/' + d.n + '">' + inner + '</a>';
  }

  function campCert(cp) {
    var u = (window.Store && Store.currentUser()) || {};
    return '<div class="campcert">' +
      '<span class="cc-k">شهادة إتمام</span>' +
      '<b>' + esc(cp.name) + ' — ' + esc(cp.sub) + '</b>' +
      '<span class="cc-name">' + esc(u.name || '') + '</span>' +
      '<span class="cc-meta">' + ar((cp.days || []).length) + ' معسكرات · من ' + campDateTxt(campStart(cp)) + ' لـ ' + campDateTxt(campDayDate(cp, (cp.days || []).length)) + '</span>' +
      '<span class="cc-line"></span>' +
      '<span class="cc-badge">★ بادج المعسكر</span>' +
      '</div>';
  }

  /* صفحة القفل: نفس الصفحة ليوم المعسكر ولا امتحانه — الاتنين بيقفوا هنا من غير اشتراك */
  function campLockedPage(cp, d) {
    var chn0 = d.ch ? campChap(cp, d.ch, d.subj) : null;
    var _cn0 = campDayBlocks(cp, d).map(function (b) { return b.ch ? (campChap(cp, b.ch, b.subj) || {}).name : null; }).filter(Boolean);
    return '<div class="app">' +
      '<header class="appbar">' +
        '<a class="ic" href="#/camps/' + esc(cp.id) + '" aria-label="رجوع">' + PI.back + '</a>' +
        '<span class="appbar-title">' + esc(campDayTitle(cp, d)) + '</span>' +
        '<a class="mk mkp" href="#/home" aria-label="ذاكرلي"></a>' +
      '</header>' +
      '<div class="lhead"><div class="lhi"><span class="kicker">' + esc(campDateTxt(campDayDate(cp, d.n))) + '</span>' +
        '<b>' + esc(campDayTitle(cp, d)) + '</b><span>' + (_cn0.length ? esc(_cn0.join(' + ')) + ' · ' : '') + 'امتحان ' + ar((((campEx(cp, d) || {}).exam || {}).questions || []).length) + ' سؤال</span></div></div>' +
      campFailHtml() +
      '<div class="lockprev">' +
        '<div class="lp-row"><span class="lp-ic">' + PI.play + '</span><span class="lp-tx"><b>فيديو الشرح — الباب كامل</b><small>مقفول · بيتفتح مع الاشتراك</small></span><span class="lp-lock">' + IC_LOCK + '</span></div>' +
        '<div class="lp-row"><span class="lp-ic">' + PI.play + '</span><span class="lp-tx"><b>فيديو الحل والمسائل</b><small>مقفول · بيتفتح مع الاشتراك</small></span><span class="lp-lock">' + IC_LOCK + '</span></div>' +
        (chn0 && chn0.pdf ? '<div class="lp-row"><span class="lp-ic">PDF</span><span class="lp-tx"><b>' + esc(chn0.pdf.t) + '</b><small>مقفولة · بتتفتح مع الاشتراك</small></span><span class="lp-lock">' + IC_LOCK + '</span></div>' : '') +
      '</div>' +
      campPaywallHtml(cp) +
      '</div>';
  }

  function renderCampDay(id, n) {
    var cp = campById(id);
    if (!cp) return renderCamps();
    var d = cp.days.filter(function (x) { return x.n === n; })[0];
    if (!d) return renderCamp(cp.id);
    setTheme('theme-light');
    if (!campUnlocked(d)) { app.innerHTML = campLockedPage(cp, d); window.scrollTo(0, 0); return; }
    if (campDayLocked(cp, d.n)) {
      var prevD = ((cp.days) || []).filter(function (x) { return x.n === d.n - 1; })[0];
      app.innerHTML = '<div class="app">' +
        '<header class="appbar">' +
          '<a class="ic" href="#/camps/' + esc(cp.id) + '" aria-label="رجوع">' + PI.back + '</a>' +
          '<span class="appbar-title">المعسكر ' + ar(d.n) + '</span>' +
          '<a class="mk mkp" href="#/home" aria-label="ذاكرلي"></a>' +
        '</header>' +
        '<div class="camplocked">' + IC_LOCK +
          '<b>اليوم ده لسه مقفول</b>' +
          (!campPrevDone(cp, d.n)
            ? '<p>عشان يفتح، خلّص خطوات اليوم اللي قبله المتاحة على المنصة — وتعدّي ٥٠٪ في امتحانه لو الامتحان نزل.</p>'
            : '<p>بيفتح ' + esc(campDateTxt(campDayDate(cp, d.n))) + ' الساعة ٦ الصبح بتوقيت مصر. كل يوم بيفتح في يومه، والأيام اللي فاتت بتفضل مفتوحة.</p>') +
          '<span class="cl-date">' + (campPrevDone(cp, d.n) ? 'يفتح ' + esc(campDateTxt(campDayDate(cp, d.n))) + ' · ٦:٠٠ ص' : 'خطوات اليوم ' + ar(d.n - 1) + ': ' + ar(campStepsCount(d.n - 1, cp, prevD)) + ' من ' + ar(campStepsNeed(d.n - 1, cp, prevD) || 0)) + '</span>' +
          '<a class="btn" href="#/camps/' + esc(cp.id) + (campPrevDone(cp, d.n) ? '' : '/d/' + (d.n - 1)) + '">' + (campPrevDone(cp, d.n) ? 'ارجع للمعسكر' : 'روح لليوم اللي قبله') + '</a>' +
        '</div></div>';
      window.scrollTo(0, 0);
      return;
    }
    var blocks = campDayBlocks(cp, d);
    var multi = blocks.length > 1;
    var chn = blocks[0].ch ? campChap(cp, blocks[0].ch) : null;
    var parts = (chn && blocks[0].parts) ? blocks[0].parts.map(function (pn) { return chn.parts[pn - 1]; }).filter(Boolean) : [];
    var fl = blocks[0].films || {};
    var chNames = blocks.map(function (b) { return b.ch ? (campChap(cp, b.ch, b.subj) || {}).name : null; }).filter(Boolean);
    var ex = ((campEx(cp, d) || {}).exam) || null;
    var qn = ((ex || {}).questions || []).length;
    /* يوم لسه محتواه ما اتنزلش: بدل صفحة فاضية، بنعرض كارت «قريب» بهوية المنصة */
    var hasParts = parts.length > 0;
    var hasFilms = blocks.some(function (b) { var f = b.films || {}; return !!(f.explain || (f.explainParts && f.explainParts.length) || f.solve); });
    if (!hasParts && !hasFilms && !qn && !d.booklet) {
      app.innerHTML = '<div class="app">' +
        '<header class="appbar">' +
          '<a class="ic" href="#/camps/' + esc(cp.id) + '" aria-label="رجوع">' + PI.back + '</a>' +
          '<span class="appbar-title">المعسكر ' + ar(d.n) + ' من ' + ar((cp.days || []).length) + '</span>' +
          '<a class="mk mkp" href="#/home" aria-label="ذاكرلي"></a>' +
        '</header>' +
        '<div class="lhead"><div class="lhi">' +
          '<span class="kicker lime-k">' + esc(campDateTxt(campDayDate(cp, d.n))) + '</span>' +
          '<b>' + esc(campDayTitle(cp, d)) + '</b>' +
          '<span>محتوى اليوم ده بيتجهّز</span>' +
        '</div></div>' +
        '<div class="soon"><span>قريب</span></div>' +
        '<div class="nextbar"><a class="btn" href="#/camps/' + esc(cp.id) + '">ارجع للمعسكر</a></div>' +
      '</div>';
      window.scrollTo(0, 0);
      return;
    }
    var st = campP(d.n, cp).exam;
    var taken = !!(st && st.best != null);
    var done = taken, finished = campDayComplete(d.n, cp, d);
    var mins = campDayMins(blocks).all;
    if (!mins) mins = parts.reduce(function (m, p) { return m + durMin(p.dur); }, 0);
    var h = '<div class="app">' +
      '<header class="appbar">' +
        '<a class="ic" href="#/camps/' + esc(cp.id) + '" aria-label="رجوع">' + PI.back + '</a>' +
        '<span class="appbar-title">المعسكر ' + ar(d.n) + ' من ' + ar((cp.days || []).length) + '</span>' +
        '<a class="mk mkp" href="#/home" aria-label="ذاكرلي"></a>' +
      '</header>' +
      '<div class="lhead"><div class="lhi">' +
        '<span class="kicker lime-k">' + esc(campDateTxt(campDayDate(cp, d.n))) + '</span>' +
        '<b>' + esc(campDayTitle(cp, d)) + '</b>' +
        '<span>' + (chNames.length ? esc(chNames.join(' + ')) + ' · ' : '') + (mins ? ar(mins) + ' دقيقة فيديو' : '') + (qn ? (mins ? ' · ' : '') + 'امتحان ' + ar(qn) + ' سؤال' : '') + '</span>' +
      '</div>' + (finished ? '<span class="badge-hero">خلصت</span>' : '') + '</div>' +
      campStepsHtml(cp, d);

    if (blocks.some(function (b) { var f = b.films || {}; return !!(f.explain || (f.explainParts && f.explainParts.length) || f.solve); })) {
      /* فيديو الشرح بيتعرض من أجزاء الباب، فمش بنكرره هنا لو اليوم عنده فيديو حل بس.
         لو اليوم فيه أكتر من باب (d.more) بنعرض فيديو كل باب باسمه. */
      var anyEx = blocks.some(function (b) { var f = b.films || {}; return !!(f.explain || (f.explainParts && f.explainParts.length)); });
      var anySo = blocks.some(function (b) { var f = b.films || {}; return !!f.solve; });
      h += '<h2 class="sec-t">' + (multi ? 'فيديو الأبواب' : ((anyEx && anySo) ? 'فيديو المعسكر' : 'فيديو الحل والمسائل')) + '</h2>';
      blocks.forEach(function (b) {
        var f = b.films || {};
        var bch = b.ch ? campChap(cp, b.ch, b.subj) : null;
        var tag = (multi && bch) ? (' — ' + esc(bch.name)) : '';
        if (f.explainParts && f.explainParts.length) {
          f.explainParts.forEach(function (pt, i) {
            h += '<div class="filmrow" data-step="ex" data-film="' + esc(pt.u) + '" data-title="فيديو الشرح — الجزء ' + ar(i + 1) + ' — ' + esc(campDayTitle(cp, d)) + '">' +
              '<span class="fr-ic">' + PI.play + '</span><span class="fr-tx"><b>فيديو الشرح' + tag + ' — الجزء ' + ar(i + 1) + ' من ' + ar(f.explainParts.length) + '</b><small>' + ar(pt.min || 0) + ' دقيقة · ' + esc(pt.label || '') + '</small></span><span class="fr-go">شاهد</span></div>';
          });
        } else if (f.explain) {
          h += '<div class="filmrow" data-step="ex" data-film="' + esc(f.explain) + '" data-title="فيديو الشرح — ' + esc(campDayTitle(cp, d)) + '">' +
            '<span class="fr-ic">' + PI.play + '</span><span class="fr-tx"><b>فيديو الشرح' + tag + (multi ? '' : ' — الباب كامل') + '</b><small>' + ar(f.explainMin || 0) + ' دقيقة · كل أجزاء الباب في فيديو واحد</small></span><span class="fr-go">شاهد</span></div>';
          if (f.alt && f.alt.length) {
            f.alt.forEach(function (q) {
              h += '<div class="filmrow" data-step="ex" data-film="' + esc(q.u) + '" data-title="فيديو الشرح — ' + esc(campDayTitle(cp, d)) + '">' +
                '<span class="fr-ic">' + PI.play + '</span><span class="fr-tx"><b>فيديو الشرح' + tag + ' — ' + esc(q.label || 'نسخة أعلى جودة') + '</b><small>' + ar(q.min || 0) + ' دقيقة · نفس الفيديو بجودة أعلى، للنت السريع</small></span><span class="fr-go">شاهد</span></div>';
            });
          }
        }
        if (f.solve) {
          h += '<div class="filmrow" data-step="so" data-film="' + esc(f.solve) + '" data-title="فيديو الحل — ' + esc(campDayTitle(cp, d)) + '">' +
            '<span class="fr-ic">' + PI.play + '</span><span class="fr-tx"><b>فيديو الحل والمسائل' + tag + '</b><small>' + ar(f.solveMin || 0) + ' دقيقة · حل أسئلة الباب سؤال بسؤال</small></span><span class="fr-go">شاهد</span></div>';
        }
      });
      h += '<div class="vwrap" id="campfilm"></div>';
    }
    /* مسائل محلولة للباب: بس اللي اليوم بيحددها في d.probs — مش دروس المادة */
    if (d.probs && d.probs.length && chn && (chn.probs || []).length) {
      var _pr = d.probs.map(function (pn) { return chn.probs[pn - 1]; }).filter(function (p) { return p && (p.file || p.vid || (p.files && p.files.length)); });
      if (_pr.length) {
        h += '<h2 class="sec-t">مسائل محلولة</h2><div class="camprev">' + _pr.map(function (p, i) {
          return '<div class="filmrow" data-step="so" data-film="' + esc(plist(p)[0]) + '" data-title="' + esc(p.t || ('مسألة محلولة ' + ar(i + 1))) + '">' +
            '<span class="fr-ic">' + PI.play + '</span><span class="fr-tx"><b>' + esc(p.t || ('مسألة محلولة ' + ar(i + 1))) + '</b><small>' + esc(p.dur || '') + '</small></span><span class="fr-go">شاهد</span></div>';
        }).join('') + '</div><div class="vwrap"></div>';
      }
    }
    if (d.booklet) {
      h += '<h2 class="sec-t" id="bkh">ملزمة المعسكر</h2>' +
        '<a class="campdl" id="bklnk" href="#/camps/' + esc(cp.id) + '/d/' + d.n + '/booklet">' +
        '<span class="dl-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v10.5"/><path d="M7.6 10.4 12 14.8l4.4-4.4"/><path d="M4.5 18.5V19a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-.5"/></svg></span>' +
        '<span class="dl-tx"><b>ملزمة المعسكر ' + ar(d.n) + ' — PDF</b><small>شرح كامل + رسومات + أسئلة وإجابات</small></span>' +
        '<span class="dl-go">تحميل</span></a>';
    }
    var _hasFilm = !!(fl && (fl.explain || (fl.explainParts && fl.explainParts.length) || fl.solve));
    /* ممنوع نعرض دروس مادة الطالب جوه يوم المعسكر — يوم المعسكر مكوّناته بس */
    if (false && parts.length && !_hasFilm) {
      h += '<h2 class="sec-t">محتوى المعسكر</h2><div class="camprev">' + parts.map(function (p) {
        return '<div class="camprev-row"><span class="cr-t">' + esc(p.t) + '</span><span class="cr-d">' + esc(p.dur || '') + '</span></div>';
      }).join('') + '</div>' +
      '<h2 class="sec-t">فيديو الشرح</h2>' + vlistHTML(parts, cp.subject) + '<div class="vwrap"></div>';
      if (chn && (chn.probs || []).length) {
        var probs = chn.probs.filter(function (p) { return p.file || p.vid || (p.files && p.files.length); });
        if (probs.length) {
          h += '<h2 class="sec-t">مسائل محلولة</h2>' + vlistHTML(probs, cp.subject) + '<div class="vwrap"></div>';
        }
      }
    } else if (d.kind === 'review') {
      h += '<h2 class="sec-t">النهاردة مراجعة</h2><div class="srcnote">راجع ملازم الأبواب الأربعة بسرعة، وبعدين اقفل اليوم بامتحان المراجعة.</div>' +
        '<div class="camprev">' + (d.chs || []).map(function (cn) {
          var c = chap((d.subj || cp.subject), cn);
          if (!c) return '';
          return '<a class="camprev-row link" href="#/s/' + esc(d.subj || cp.subject) + '/c/' + c.n + '"><span class="cr-t">' + esc(c.name) + '</span><span class="cr-d">الباب ' + ar(c.n) + '</span></a>';
        }).join('') + '</div>';
    } else {
      if (qn) h += '<h2 class="sec-t">النهاردة امتحان اليوم</h2><div class="srcnote">امتحان على محتوى اليوم: ' + esc(campDayTitle(cp, d)) + ' — ' + ar(qn) + ' سؤال.</div>';
    }

    if (chn && chn.pdf) {
      h += '<a class="pdfrow" href="' + esc(chn.pdf.url) + '" target="_blank" rel="noopener">' +
        '<span class="pi">PDF</span><span class="pn">' + esc(chn.pdf.t) + '</span><span class="pa">تحميل</span></a>';
    }

    if (qn) h += '<h2 class="sec-t">امتحان المعسكر</h2>' +
      '<div class="task"><span class="ti">' + IC.exam + '</span>' +
        '<span class="tname">' + (d.kind === 'final' ? 'الامتحان الشامل' : 'امتحان المعسكر ' + ar(d.n)) + ' — ' + ar(qn) + ' سؤال<small>' +
          (done ? 'أحسن نتيجة ' + ar(st.best) + '/' + ar(st.total) : 'جاهز · ' + ar((ex || {}).minutes || 12) + ' دقيقة') + '</small></span>' +
        (finished ? '<span class="chip done">خلصت</span>' : (taken ? '<span class="chip ready">محتاج ٥٠٪</span>' : '<span class="chip ready">جاهز</span>')) +
        '<a class="btn-blue" href="#/camps/' + esc(cp.id) + '/d/' + d.n + '/exam">' + (done ? 'تاني' : 'ابدأ') + '</a></div>';

    if (chn && chn.exam != null) {
      h += '<a class="campmore" href="#/s/' + esc(cp.subject) + '/p/' + chn.exam + '/exam">مراجعة أعمق: امتحان ' + esc(chn.name) + ' ←</a>';
    }

    var prev = cp.days.filter(function (x) { return x.n === d.n - 1; })[0];
    var nextd = cp.days.filter(function (x) { return x.n === d.n + 1; })[0];
    h += '<div class="campnav">' +
      (prev ? '<a class="btn" href="#/camps/' + esc(cp.id) + '/d/' + prev.n + '">← اليوم ' + ar(prev.n) + '</a>' : '<span></span>') +
      (nextd ? '<a class="btn" href="#/camps/' + esc(cp.id) + '/d/' + nextd.n + '">اليوم ' + ar(nextd.n) + ' →</a>' : '<span></span>') +
      '</div>';
    app.innerHTML = h + '</div>';
    wirePlayers();
    /* ملزمة اليوم بقت في الباكت الخاص: مفيش فحص على لينك الريبو (بقى ٤٠٤ للكل)،
       وراوت الملزمة نفسها بتخفي الصفحة لو الملف مش موجود بدل ما تعرض خطأ */
    Array.prototype.forEach.call(document.querySelectorAll('.ds-btn[data-step]'), function (b) {
      b.addEventListener('click', function () { campMarkStep(d.n, b.getAttribute('data-step'), cp.id); });
    });
    Array.prototype.forEach.call(document.querySelectorAll('.filmrow'), function (row) {
      row.addEventListener('click', function () {
        var box = document.getElementById('campfilm');
        if (!box) return;
        var step = row.getAttribute('data-step');
        if (step) setTimeout(function () { campMarkStep(d.n, step, cp.id); }, 800);
        var src = row.getAttribute('data-film') || '';
        box.innerHTML = '<div class="player"><video controls playsinline preload="metadata" autoplay src="' + esc(src) + '"></video></div>';
        try { box.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {}
      });
    });
    window.scrollTo(0, 0);
  }

  /* ---------- ملازم المعسكرات: كل تحميل بيعدي على التحقق ---------- */
  /* الملف نفسه مايتعرضش في الصفحة غير بعد ما السيرفر يأكد الاشتراك.
     ملزمة أول معسكر مفتوحة للكل زي الأول (نفس قاعدة العرض القديمة). */
  function campBookletFree(d) {
    var c = CCFG();
    if (!c.enabled) return true;
    if (c.firstFree) return true;
    /* قرار علوه ٣١ ديسمبر: ملزمة اليوم الأول كمان ورا الاشتراك — كل الـ٦١ ملف مقفولين */
    return false;
  }

  /* ملفات ملازم المعسكرات ٢–٧ بقت في باكت خاص على السيرفر (مش في الريبو) */
  function campStorageKey(f) {
    /* كل ملازم المعسكرات في الباكت الخاص. أسماء الملفات اتغيّرت من -booklet لـ -full،
       فبنجرّب اسم الباكت القديم (-booklet.pdf) الأول، وبعده اسم الملف نفسه. */
    var s = String(f || '');
    var m = /(?:^|\/)([^\/]+?)(?:-full(?:-v\d+)?|-booklet)?\.pdf$/i.exec(s);
    return m ? (m[1] + '-booklet.pdf') : '';
  }
  function campFileKey(f) {
    var m = /(?:^|\/)([^\/]+\.pdf)$/i.exec(String(f || ''));
    return m ? m[1] : '';
  }
  function renderCampBooklet(id, n) {
    var cp = campById(id); if (!cp) return renderCamps();
    var d = n ? (cp.days || []).filter(function (x) { return x.n === n; })[0] : null;
    if (n && !d) return renderCamp(cp.id);
    /* اليوم مايفتحش قبل ميعاده: صفحة الملزمة زي صفحة اليوم بالظبط */
    if (d && !campDayOpen(cp, d.n)) return renderCampDay(cp.id, d.n);
    var file = d ? d.booklet : cp.booklet;
    if (!file) return renderCamp(cp.id);
    setTheme('theme-light');
    var title = d ? ('ملزمة المعسكر ' + ar(d.n)) : ('ملزمة ' + cp.name);
    var sub = d ? esc(campDayTitle(cp, d)) : esc(cp.sub || '');
    var back = '#/camps/' + esc(cp.id) + (d ? '/d/' + d.n : '');
    function page(body) {
      return '<div class="app">' +
        '<header class="appbar">' +
          '<a class="ic" href="' + back + '" aria-label="رجوع">' + PI.back + '</a>' +
          '<span class="appbar-title">' + title + '</span>' +
          '<a class="mk mkp" href="#/home" aria-label="ذاكرلي"></a>' +
        '</header>' + body + '</div>';
    }
    function paidCache() {
      try {
        var uu = (window.Store && Store.currentUser && Store.currentUser()) || null;
        return !!(uu && uu.id && localStorage.getItem('alowa-campok-' + uu.id) === '1');
      } catch (e) { return false; }
    }
    /* الأحدث الأول: اسم الملف الحالي في الباكِت، وبعده اسم -booklet القديم كاحتياطي */
    var key = campFileKey(file) || campStorageKey(file);
    var keyOld = campStorageKey(file);
    function openBooklet(url, signed) {
      app.innerHTML = page(
        '<div class="lhead"><div class="lhi"><span class="kicker lime-k">ملزمة PDF</span><b>' + title + ' — ' + sub + '</b>' +
        '<span>شرح كامل + رسومات + أسئلة وإجابات</span></div></div>' +
        '<div class="campbk"><iframe src="' + esc(url) + '#view=FitH" title="' + title + '" loading="lazy"></iframe></div>' +
        (signed
          ? '<button class="btn btn-cobalt btn-block" id="bkdl" type="button">حمّل الملزمة PDF</button>'
          : '<a class="btn btn-cobalt btn-block" href="' + esc(url) + '" target="_blank" rel="noopener" download>حمّل الملزمة PDF</a>') +
        '<div class="subnote">لو الملزمة مش ظاهرة فوق، اضغط «حمّل الملزمة».</div>');
      window.scrollTo(0, 0);
      var dl = document.getElementById('bkdl');
      if (dl) dl.addEventListener('click', function () {
        /* اللينك المؤقت بيخلص — بنجيب واحد جديد وقت التحميل */
        dl.disabled = true;
        Store.signedUrl('camps', key, 900, key).then(function (u) {
          dl.disabled = false;
          window.open(u, '_blank', 'noopener');
        }, function () {
          dl.disabled = false;
          dl.textContent = 'مش قادر أجهز التحميل دلوقتي — جرّب تاني';
        });
      });
    }
    function refuse(msg) {
      app.innerHTML = page(
        '<div class="lhead"><div class="lhi"><span class="kicker">ملزمة معسكر</span>' +
        '<b>' + title + ' — ' + sub + '</b><span>مقفولة · بتتفتح مع اشتراك المعسكرات</span></div></div>' +
        (msg
          ? '<div class="paywall errcard"><b>' + esc(msg) + '</b><p>جرّب تاني دلوقتي. لو المشكلة فضلت، ابعتلنا على واتساب الدعم.</p><button class="btn btn-block" id="bkretry" type="button">جرّب تاني</button></div>'
          : campPaywallHtml(cp)));
      window.scrollTo(0, 0);
      var b = document.getElementById('bkretry');
      if (b) b.addEventListener('click', function () { renderCampBooklet(id, n); });
    }
    /* ملف الملزمة مش موجود أو مش قابل للتحضير: مانعرضش خطأ للطالب — بنخفي الملزمة وخلاص */
    function hideBooklet() {
      app.innerHTML = page('');
      window.scrollTo(0, 0);
    }
    /* ملزمة أول معسكر مفتوحة للكل (زي ما هي) */
    if (campBookletFree(d)) return openBooklet(file, false);
    /* كل ملازم المعسكرات التانية: تحقق من الاشتراك على السيرفر الأول — القفل مايقلّش عن ٥٨٩ */
    app.innerHTML = page('<div class="srcnote">بنتأكد من اشتراكك على السيرفر…</div>');
    window.scrollTo(0, 0);
    if (!window.Store || !Store.rpc || !Store.currentUser()) return refuse('');
    Store.rpc('camp_has_access', { p_camp: 'all' }).then(function (v) {
      /* السيرفر قال «مش مشترك» → مفيش فتح، ومفيش لينك للملف خالص */
      if (!v) { campPaid = false; refuse(''); return; }
      campPaid = true;
      /* الملفات كلها في باكت خاص: لينك مؤقت بدل اللينك المباشر */
      if (!key) { hideBooklet(); return; }
      /* الملف في الباكت الخاص بس: مفيش رجوع لنسخة الريبو، عشان اللينك المباشر مايفضلش شغّال.
         لو الاسم الحالي فشل (لينك مؤقت وقع أو الملف اتغيّر اسمه) بنجرّب الأسماء البديلة في نفس الباكت. */
      function bookletKeys() {
        var list = [];
        function add(k) { if (k && list.indexOf(k) < 0) list.push(k); }
        add(key); add(keyOld);
        var m = /^(.+?)(-booklet|-full)?(-v\d+)?\.pdf$/i.exec(String(key || ''));
        if (m) {
          add(m[1] + '-booklet.pdf'); add(m[1] + '-full.pdf');
          add(m[1] + '-booklet-v2.pdf'); add(m[1] + '-full-v2.pdf');
        }
        return list;
      }
      if (!Store.signedUrl) { hideBooklet(); return; }
      var bkKeys = bookletKeys();
      function tryKey(i) {
        if (i >= bkKeys.length) { hideBooklet(); return; }
        Store.signedUrl('camps', bkKeys[i], 900).then(function (u) {
          return fetch(u, { method: 'HEAD' }).then(function (r) {
            if (r && r.ok) openBooklet(u, true); else tryKey(i + 1);
          }, function () { tryKey(i + 1); });
        }, function () { tryKey(i + 1); });
      }
      return tryKey(0);
    }, function () {
      /* السيرفر مش راد: المشترك اللي دفع قبل كده بيفتح الملازم اللي ملفاتها في الريبو زي ٥٨٩ */
      if (!key && paidCache()) { openBooklet(file, false); return; }
      refuse('مش قادر أتأكد من اشتراكك دلوقتي');
    });
  }

  function renderCampExam(id, n) {
    var cp = campById(id);
    if (!cp) return renderCamps();
    var d = cp.days.filter(function (x) { return x.n === n; })[0];
    if (!d) return renderCamp(cp.id);
    /* امتحان المعسكر مقفول برضه من غير اشتراك — حتى لو الطالب دخل على لينك الامتحان مباشرة */
    if (!campUnlocked(d)) { setTheme('theme-light'); app.innerHTML = campLockedPage(cp, d); window.scrollTo(0, 0); return; }
    if (campDayLocked(cp, d.n)) return renderCampDay(cp.id, d.n);
    var ex = ((campEx(cp, d) || {}).exam) || null;
    var qs = (ex || {}).questions || [];
    setTheme('theme-exam');
    var backH = '#/camps/' + cp.id + '/d/' + d.n;
    campScope = cp.id;
    var st = campP(d.n, cp).exam;
    var h = '<div class="app">' +
      '<header class="appbar">' +
        '<a class="ic" href="' + backH + '" aria-label="رجوع">' + PI.back + '</a>' +
        '<span class="appbar-title">امتحان المعسكر</span>' +
        '<a class="mk mkp" href="#/home" aria-label="ذاكرلي"></a>' +
      '</header>';
    if (!qs.length) {
      app.innerHTML = h + '<div class="soon"><span>قريب</span></div><div class="nextbar"><a class="btn" href="' + backH + '">ارجع لليوم</a></div></div>';
      window.scrollTo(0, 0);
      return;
    }
    h += '<div class="lhead"><div class="lhi"><span class="kicker verm">امتحان</span><b>' + esc(campDayTitle(cp, d)) + '</b>' +
      '<span>' + ar(qs.length) + ' سؤال · ' + ar((ex || {}).minutes || 12) + ' دقيقة · اليوم ' + ar(d.n) + '</span></div></div>' +
      '<div id="body"></div></div>';
    app.innerHTML = h;
    window.scrollTo(0, 0);
    var body = document.getElementById('body');
    body.innerHTML = '<div class="exintro"><div class="exam-intro">' +
        '<h2>جاهز تبدأ؟</h2>' +
        '<p>' + (st && st.best != null ? 'أحسن نتيجة ليك ' + ar(st.best) + ' من ' + ar(st.total) + '. تقدر تعيده في أي وقت.' : 'امتحان قصير على اللي راجعته النهاردة.') + '</p>' +
        '<div class="exstats">' +
          '<div><b>' + ar(qs.length) + '</b><span>سؤال</span></div>' +
          '<div><b>' + ar((ex || {}).minutes || 12) + '</b><span>دقيقة</span></div>' +
          '<div><b>' + ar(qs.length * 10) + '</b><span>نقطة</span></div>' +
        '</div>' +
      '</div></div><div class="nextbar"><button class="btn" id="start">ابدأ الامتحان</button></div>';
    document.getElementById('start').addEventListener('click', function () {
      runExam(body, 'camps', n, prepQuestions(qs, ex), ex);
    });
  }

  /* عداد الزوار: رقم عشوائي بيتحفظ على الجهاز، وبيتبعت للسيرفر مرة كل نص ساعة */
  function countVisit() {
    try {
      var id = localStorage.getItem('alowa-visitor');
      if (!id) {
        id = 'v' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
        localStorage.setItem('alowa-visitor', id);
      }
      var now = Date.now();
      var prev = parseInt(localStorage.getItem('alowa-visit-at') || '0', 10);
      if (now - prev < 30 * 60 * 1000) return;
      var u = window.SUPABASE_URL, k = window.SUPABASE_ANON_KEY;
      if (!u || !k || !window.fetch) return;
      localStorage.setItem('alowa-visit-at', String(now));
      fetch(u + '/rest/v1/rpc/visit', {
        method: 'POST',
        headers: { 'apikey': k, 'Authorization': 'Bearer ' + k, 'Content-Type': 'application/json' },
        body: JSON.stringify({ p_visitor: id }),
        keepalive: true
      }).catch(function () {});
    } catch (e) {}
  }
  countVisit();

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(function (reg) {
        reg.update().catch(function () {});
      }).catch(function () {});
      var reloaded = false;
      navigator.serviceWorker.addEventListener('controllerchange', function () {
        if (reloaded) return;
        reloaded = true;
        location.reload();
      });
    });
  }
  Store.ready().then(function () {
    DB = Store.getProgress() || {};
    campMigrateLegacy();
    route();
    arFix(app);
    askPhone();
  }, function () {
    DB = {};
    route();
    arFix(app);
  });

  /* لو الجهاز لسه شغال على نسخة قديمة محفوظة في الكاش: ننضّف ونحمّل النسخة الجديدة */
  (function versionGuard() {
    try {
      var src = (document.querySelector('script[src*="app.js?v="]') || {}).src || '';
      var cur = parseInt((src.match(/v=(\d+)/) || [])[1], 10);
      if (!cur) return;
      fetch('sw.js?x=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.text(); }).then(function (t) {
        var mm = t.match(/alowa-v(\d+)/);
        if (!mm) return;
        var srv = parseInt(mm[1], 10);
        if (!(srv > cur)) return;
        var key = 'alowa-fix-' + srv;
        if (sessionStorage.getItem(key)) return;
        sessionStorage.setItem(key, '1');
        var clean = Promise.resolve();
        if (navigator.serviceWorker) {
          clean = navigator.serviceWorker.getRegistrations().then(function (rs) {
            return Promise.all(rs.map(function (r) { return r.unregister(); }));
          }).catch(function () {});
        }
        clean.then(function () {
          return window.caches ? caches.keys().then(function (ks) {
            return Promise.all(ks.map(function (k) { return caches.delete(k); }));
          }) : null;
        }).catch(function () {}).then(function () { location.reload(); });
      }).catch(function () {});
    } catch (e) {}
  })();

  /* ==========================================================================
     الإضافات: لوحة الطلبة · النقاط والشارات · طريقة المذاكرة · سبرنت
     البيانات من window.Extras (بتتحول لـSupabase من غير ما الواجهة تتغير)
     ========================================================================== */
  function X() { return window.Extras; }
  function ar(v) { return String(v == null ? '' : v).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
  var BI = {
    like: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 20s-7-4.6-7-9.5A3.9 3.9 0 0 1 12 7a3.9 3.9 0 0 1 7 3.5C19 15.4 12 20 12 20z"/></svg>',
    save: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M7 4h10a1 1 0 0 1 1 1v15l-6-4-6 4V5a1 1 0 0 1 1-1z"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20 15a3 3 0 0 1-3 3H9l-5 3 1.4-4.2A3 3 0 0 1 4 15V7a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3z"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z"/><circle cx="12" cy="12" r="2.6"/></svg>'
  };
  function subjName(id) {
    var s = (window.SUBJECTS || []).filter(function (x) { return x.id === id; })[0];
    return s ? s.name : '';
  }
  function subjList() { return (window.SUBJECTS || []).filter(function (s) { return !s.hidden; }); }
  function initial(n) { return String(n || '؟').trim().charAt(0); }

  /* شيت من تحت */
  function sheet(title, bodyHTML, onMount) {
    var old = document.getElementById('xsheet'); if (old) old.remove();
    var d = document.createElement('div');
    d.id = 'xsheet'; d.className = 'xsheet';
    d.innerHTML = '<div class="xsheet-bd"></div><div class="xsheet-card"><div class="xsheet-head">' +
      '<b>' + title + '</b><button class="xclose" type="button" aria-label="إغلاق">✕</button></div>' +
      '<div class="xsheet-body">' + bodyHTML + '</div></div>';
    document.body.appendChild(d);
    document.body.style.overflow = 'hidden';
    function close() { d.remove(); document.body.style.overflow = ''; }
    d.querySelector('.xsheet-bd').addEventListener('click', close);
    d.querySelector('.xclose').addEventListener('click', close);
    if (onMount) onMount(d, close);
    return close;
  }

  /* ---------- لوحة الطلبة ---------- */
  var bf = { kind: 'all', subject: '', q: '' };

  function renderBoard() {
    setTheme('theme-light');
    var st = X().stats(), posts = X().list(bf);
    var h = '<div class="app">' +
      '<header class="appbar">' +
        '<a class="ic" href="#/home" aria-label="رجوع">' + PI.back + '</a>' +
        '<span class="appbar-title">لوحة الطلبة</span>' +
        '<a class="mk mkp" href="#/home" aria-label="ذاكرلي"></a>' +
      '</header>' +
      '<div class="page-head">' +
        '<span class="kicker">' + ar(st.students) + ' طالب · ' + ar(st.lessons + st.requests) + ' منشور</span>' +
        '<h1 class="display">لوحة الطلبة</h1>' +
        '<p>واحد يشرح، واحد يطلب، وكلهم بيتقدموا مع بعض. انشر شرح أو اطلب مساعدة في درس.</p>' +
      '</div>' +
      '<div class="bstats">' +
        '<div class="bstat"><b>' + ar(st.students) + '</b><span>طالب</span></div>' +
        '<div class="bstat"><b>' + ar(st.lessons) + '</b><span>شرح</span></div>' +
        '<div class="bstat"><b>' + ar(st.requests) + '</b><span>طلب مساعدة</span></div>' +
        '<div class="bstat lime"><b>' + ar(st.solved) + '</b><span>طلب اتحل</span></div>' +
        '<div class="bstat"><b>' + ar(st.replies) + '</b><span>رد</span></div>' +
        '<div class="bstat"><b>' + ar(st.interactions) + '</b><span>تفاعل</span></div>' +
      '</div>' +
      '<div class="bcta">' +
        '<button class="btn btn-cobalt" id="bnewlesson">انشر شرح</button>' +
        '<button class="btn" id="bnewreq">اطلب مساعدة</button>' +
      '</div>' +
      '<div class="bfilters">' +
        '<div class="bchips">' +
          '<button class="fchip' + (bf.kind === 'all' ? ' on' : '') + '" data-kind="all">الكل</button>' +
          '<button class="fchip' + (bf.kind === 'lesson' ? ' on' : '') + '" data-kind="lesson">شروحات</button>' +
          '<button class="fchip' + (bf.kind === 'request' ? ' on' : '') + '" data-kind="request">طلبات مساعدة</button>' +
        '</div>' +
        '<div class="bsearch"><input id="bq" class="codein txt" placeholder="ابحث في الشروحات والطلبات" value="' + esc(bf.q) + '"></div>' +
        '<select id="bsubj" class="codein txt"><option value="">كل المواد</option>' +
          subjList().map(function (s) { return '<option value="' + s.id + '"' + (bf.subject === s.id ? ' selected' : '') + '>' + esc(s.name) + '</option>'; }).join('') +
        '</select>' +
      '</div>' +
      '<div class="bfeed">' + (posts.length ? posts.map(postCard).join('') : emptyFeed()) + '</div>' +
      '<a class="btn btn-block honorlink" href="#/honor">شوف أوائل المنصة وشاراتك</a>' +
      '</div>';
    app.innerHTML = h;
    window.scrollTo(0, 0);
    document.getElementById('bnewlesson').onclick = function () { composer('lesson'); };
    document.getElementById('bnewreq').onclick = function () { composer('request'); };
    Array.prototype.forEach.call(document.querySelectorAll('.fchip'), function (b) {
      b.onclick = function () { bf.kind = b.getAttribute('data-kind'); renderBoard(); };
    });
    var qi = document.getElementById('bq');
    qi.oninput = function () {
      bf.q = qi.value;
      clearTimeout(qi._t);
      qi._t = setTimeout(function () { var v = qi.value; renderBoard(); var n = document.getElementById('bq'); if (n) { n.focus(); n.setSelectionRange(v.length, v.length); } }, 380);
    };
    document.getElementById('bsubj').onchange = function () { bf.subject = this.value; renderBoard(); };
    wireFeed();
  }

  function emptyFeed() {
    return '<div class="empty"><b>مفيش منشورات بالمواصفات دي</b><span>جرّب تغيّر الفلتر، أو كون إنت أول واحد ينشر في المادة دي.</span></div>';
  }

  function postCard(p) {
    return '<article class="bpost' + (p.solved ? ' solved' : '') + '">' +
      '<header class="bph">' +
        '<span class="bav ' + (p.kind === 'request' ? 'req' : '') + '">' + esc(initial(p.byName)) + '</span>' +
        '<div class="bwho"><b>' + esc(p.byName) + '</b><small>' + esc(p.ago) + (p.subject ? ' · ' + esc(subjName(p.subject)) : '') + '</small></div>' +
        '<span class="chip ' + (p.kind === 'request' ? 'ready' : 'done') + '">' + (p.kind === 'request' ? 'طلب مساعدة' : 'شرح') + '</span>' +
      '</header>' +
      '<a class="bptitle" href="#/board/p/' + p.id + '">' + esc(p.title) + '</a>' +
      '<p class="bpsub">' + esc(p.summary) + '</p>' +
      (p.points && p.points.length ? '<ul class="bpts">' + p.points.slice(0, 3).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') +
      (p.video ? '<a class="bvid" href="#/board/p/' + p.id + '"><span class="bplay">▶</span><span class="bvidt">فيديو الشرح</span></a>' : '') +
      (p.solved ? '<span class="bsolved">✓ اتحل</span>' : '') +
      '<footer class="bpf">' +
        '<button class="bact like' + (p.liked ? ' on' : '') + '" data-like="' + p.id + '">' + BI.like + '<b>' + ar(p.likes) + '</b></button>' +
        '<button class="bact save' + (p.saved ? ' on' : '') + '" data-save="' + p.id + '">' + BI.save + '<b>' + ar(p.saves) + '</b></button>' +
        '<a class="bact" href="#/board/p/' + p.id + '">' + BI.chat + '<b>' + ar(p.replies) + '</b></a>' +
        '<span class="bviews">' + BI.eye + ar(p.views) + '</span>' +
      '</footer>' +
      '</article>';
  }

  function wireFeed() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-like]'), function (b) {
      b.onclick = function () { X().toggle('like', b.getAttribute('data-like')); renderBoard(); };
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-save]'), function (b) {
      b.onclick = function () { X().toggle('save', b.getAttribute('data-save')); renderBoard(); };
    });
  }

  function composer(kind) {
    var isReq = kind === 'request';
    var subs = subjList();
    var body = '<div class="fld"><span>' + (isReq ? 'عايز مساعدة في إيه؟' : 'عنوان الشرح') + '</span>' +
        '<input id="c_t" class="codein txt" placeholder="' + (isReq ? 'مثال: مش فاهم الخلية الجلفانية' : 'مثال: النسيج الداعم في ٤ دقايق') + '"></div>' +
      '<div class="fld"><span>ملخص قصير</span><textarea id="c_s" class="codein txt" rows="3" placeholder="اكتب الفكرة في سطرين"></textarea></div>' +
      (isReq ? '' : '<div class="fld"><span>أهم النقاط (سطر لكل نقطة)</span><textarea id="c_p" class="codein txt" rows="3" placeholder="النقطة الأولى&#10;النقطة التانية"></textarea></div>' +
        '<div class="fld"><span>لينك فيديو يوتيوب (اختياري)</span><input id="c_v" class="codein txt" dir="ltr" placeholder="https://youtu.be/..."></div>') +
      '<div class="fld"><span>المادة</span><select id="c_su" class="codein txt">' +
        subs.map(function (s) { return '<option value="' + s.id + '">' + esc(s.name) + '</option>'; }).join('') + '</select></div>' +
      '<div class="fld"><span>الباب / الدرس</span><select id="c_ch" class="codein txt"></select></div>' +
      '<em class="fmsg" id="c_err"></em>' +
      '<button class="btn btn-cobalt btn-block" id="c_save" type="button">' + (isReq ? 'انشر الطلب' : 'انشر الشرح') + '</button>';
    sheet(isReq ? 'طلب مساعدة' : 'شرح جديد', body, function (d, close) {
      var su = d.querySelector('#c_su'), ch = d.querySelector('#c_ch');
      function fillCh() {
        var s = subs.filter(function (x) { return x.id === su.value; })[0];
        ch.innerHTML = ((s && s.chapters) || []).filter(function (c) { return c.n; })
          .map(function (c) { return '<option value="' + esc(c.name) + '">' + esc(c.name) + '</option>'; }).join('');
      }
      su.onchange = fillCh; fillCh();
      d.querySelector('#c_save').onclick = function () {
        var t = d.querySelector('#c_t').value.trim();
        if (t.length < 6) { d.querySelector('#c_err').textContent = 'اكتب عنوان واضح (٦ حروف على الأقل)'; return; }
        var pts = (d.querySelector('#c_p') ? d.querySelector('#c_p').value : '').split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
        var id = X().add({
          kind: kind, title: t, summary: d.querySelector('#c_s').value.trim(),
          points: pts, video: youtubeId(d.querySelector('#c_v') ? d.querySelector('#c_v').value : ''),
          subject: su.value, chapter: ch.value
        });
        close(); go('#/board/p/' + id);
      };
    });
  }
  function youtubeId(u) {
    var m = String(u || '').match(/(?:youtu\.be\/|v=|embed\/)([A-Za-z0-9_-]{6,})/);
    return m ? m[1] : (String(u || '').length === 11 ? String(u) : '');
  }

  function renderPost(id) {
    setTheme('theme-light');
    var p = X().get(id);
    if (!p) { go('#/board'); return; }
    X().view(id);
    var h = '<div class="app">' +
      '<header class="appbar">' +
        '<a class="ic" href="#/board" aria-label="رجوع">' + PI.back + '</a>' +
        '<span class="appbar-title">' + (p.kind === 'request' ? 'طلب مساعدة' : 'شرح') + '</span>' +
        '<a class="mk mkp" href="#/home" aria-label="ذاكرلي"></a>' +
      '</header>' +
      '<article class="bpost open' + (p.solved ? ' solved' : '') + '">' +
        '<header class="bph">' +
          '<span class="bav ' + (p.kind === 'request' ? 'req' : '') + '">' + esc(initial(p.byName)) + '</span>' +
          '<div class="bwho"><b>' + esc(p.byName) + '</b><small>' + esc(p.ago) + (p.subject ? ' · ' + esc(subjName(p.subject)) : '') + '</small></div>' +
          '<span class="chip ' + (p.kind === 'request' ? 'ready' : 'done') + '">' + (p.kind === 'request' ? 'طلب' : 'شرح') + '</span>' +
        '</header>' +
        '<h2 class="bptitle big">' + esc(p.title) + '</h2>' +
        (p.chapter ? '<div class="bsrc">' + esc(p.chapter) + '</div>' : '') +
        '<p class="bpsub">' + esc(p.summary) + '</p>' +
        (p.points && p.points.length ? '<ul class="bpts">' + p.points.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') +
        (p.video ? '<div class="bembed" id="bembed" data-yt="' + esc(p.video) + '"><button class="bfacade" type="button"><span class="bplay"></span><span class="bfac">شغّل فيديو الشرح</span></button></div>' : '') +
        '<footer class="bpf">' +
          '<button class="bact like' + (p.liked ? ' on' : '') + '" data-like="' + p.id + '">' + BI.like + '<b>' + ar(p.likes) + '</b></button>' +
          '<button class="bact save' + (p.saved ? ' on' : '') + '" data-save="' + p.id + '">' + BI.save + '<b>' + ar(p.saves) + '</b></button>' +
          '<span class="bviews">' + BI.eye + ar(p.views + 1) + '</span>' +
          (p.kind === 'request' && p.mine ? '<button class="bact solve' + (p.solved ? ' on' : '') + '" id="psolve">' + (p.solved ? '✓ اتحل' : 'علّمه اتحل') + '</button>' : '') +
        '</footer>' +
      '</article>' +
      '<h2 class="sec-t">الردود (' + ar(p.repliesList.length) + ')</h2>' +
      '<div class="breplies">' + (p.repliesList.length ? p.repliesList.map(replyCard).join('') : '<div class="empty small"><span>لسه مفيش ردود — كون أول واحد يساعد.</span></div>') + '</div>' +
      '<div class="rbox">' +
        '<textarea id="rbody" class="codein txt" rows="2" placeholder="اكتب ردك أو اشرح النقطة"></textarea>' +
        '<input id="rvideo" class="codein txt" dir="ltr" placeholder="لينك فيديو (اختياري)">' +
        '<button class="btn btn-cobalt btn-block" id="rsend" type="button">ابعت الرد</button>' +
      '</div>' +
      '</div>';
    app.innerHTML = h;
    window.scrollTo(0, 0);
    wireFeed();
    var be = document.getElementById('bembed');
    if (be) {
      var fac = be.querySelector('.bfacade');
      if (fac) fac.onclick = function () {
        be.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + be.getAttribute('data-yt') +
          '?autoplay=1" title="فيديو الشرح" allow="accelerometer;autoplay;clipboard-write;encrypted-media;gyroscope;picture-in-picture" allowfullscreen></iframe>';
      };
    }
    var sv = document.getElementById('psolve');
    if (sv) sv.onclick = function () { X().solve(id); renderPost(id); };
    Array.prototype.forEach.call(document.querySelectorAll('[data-helpful]'), function (b) {
      b.onclick = function () { X().helpful(b.getAttribute('data-helpful')); renderPost(id); };
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-replyto]'), function (b) {
      b.onclick = function () {
        var ta = document.getElementById('rbody');
        ta.value = 'ردًا على ' + b.getAttribute('data-name') + ': ';
        ta.focus();
      };
    });
    document.getElementById('rsend').onclick = function () {
      var body = document.getElementById('rbody').value;
      if (!body.trim()) { document.getElementById('rbody').focus(); return; }
      X().reply(id, body, youtubeId(document.getElementById('rvideo').value));
      renderPost(id);
    };
  }
  function replyCard(r) {
    return '<div class="breply' + (r.helpful ? ' helpful' : '') + '">' +
      '<header><span class="bav sm">' + esc(initial(r.byName)) + '</span><b>' + esc(r.byName) + '</b><small>' + esc(r.ago) + '</small></header>' +
      '<p>' + esc(r.body) + '</p>' +
      (r.video ? '<a class="bvid small" href="https://youtu.be/' + esc(r.video) + '" target="_blank" rel="noopener"><span class="bplay">▶</span><span class="bvidt">فيديو الرد</span></a>' : '') +
      '<footer>' +
        '<button class="bact hlp' + (r.helpful ? ' on' : '') + '" data-helpful="' + r.id + '">' + (r.helpful ? '✓ إجابة مفيدة' : 'حددها إجابة مفيدة') + '</button>' +
        '<button class="bact" data-replyto="' + r.id + '" data-name="' + esc(r.byName) + '">رد</button>' +
      '</footer>' +
      '</div>';
  }

  /* اسم الأسبوع الحالي من التاريخ نفسه — مش نص ثابت */
  function weekLabel() {
    var now = new Date();
    var d = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
    var back = (d.getUTCDay() + 1) % 7;             /* الأسبوع بيبدأ السبت */
    var sat = new Date(d.getTime() - back * 86400000);
    var end = new Date(sat.getTime() + 6 * 86400000);
    return 'أسبوع ' + CAMP_WD[sat.getUTCDay()] + ' ' + ar(sat.getUTCDate()) + ' ' + CAMP_MONTHS[sat.getUTCMonth()] +
           ' — ' + CAMP_WD[end.getUTCDay()] + ' ' + ar(end.getUTCDate()) + ' ' + CAMP_MONTHS[end.getUTCMonth()];
  }
  /* ---------- النقاط والشارات ولوحة الشرف ---------- */
  function renderHonor() {
    setTheme('theme-light');
    var P = X().points(), B = X().badges();
    var h = '<div class="app">' +
      '<header class="appbar">' +
        '<a class="ic" href="#/board" aria-label="رجوع">' + PI.back + '</a>' +
        '<span class="appbar-title">النقاط والشارات</span>' +
        '<a class="mk mkp" href="#/home" aria-label="ذاكرلي"></a>' +
      '</header>' +
      '<div class="page-head">' +
        '<span class="kicker">' + weekLabel() + '</span>' +
        '<h1 class="display">لوحة الشرف</h1>' +
        '<p>الترتيب بدرجة امتحان الشامل، من غير أي أسماء أو درجات تجريبية. والشهادة بتنزل من عند اسمك.</p>' +
      '</div>' +
      '<div class="ptcard">' +
        '<div class="ptbig"><b>' + ar(P.total) + '</b><span>نقطة</span></div>' +
        '<div class="ptbreak">' +
          ptLine('شروحات منشورة', P.lessons) + ptLine('طلبات', P.requests) + ptLine('ردود', P.replies) +
          ptLine('إجابات مفيدة', P.helpful) + ptLine('إعجابات', P.likes) + ptLine('محطات مذاكرة', P.stations) + ptLine('سبرنت', P.sprint) +
        '</div>' +
      '</div>' +
      '<div class="ptrules">شرح +٢٠ · رد +١٠ · إجابة مفيدة +١٥ · إعجاب +٢ · محطة مذاكرة +٥ · كل ١٠ نقط سبرنت +١</div>' +
      '<div id="honorlists"><div class="hempty">جاري تحميل الترتيب…</div></div>' +
      '<h2 class="sec-t">الشارات</h2>' +
      '<div class="badges">' + B.map(function (b) {
        return '<div class="badge' + (b.on ? ' on' : '') + '"><span class="bic">' + (IC[b.ic] || IC.medal) + '</span>' +
          '<b>' + esc(b.k) + '</b><small>' + esc(b.d) + '</small></div>';
      }).join('') + '</div>' +
      '<a class="btn btn-block honorlink" href="#/board">ارجع للوحة الطلبة</a>' +
      '</div>';
    app.innerHTML = h;
    window.scrollTo(0, 0);
    loadHonorLists();
  }

  /* ---------- أوائل الامتحانات + الشهادات ---------- */
  var HONOR = { camp: [] };
  function loadHonorLists() {
    var box = document.getElementById('honorlists');
    if (!box) return;
    var p;
    try { p = Store.rpc('honor_exams', { p_limit: 200, p_scope: 'camps' }); }
    catch (e) { p = Promise.reject(e); }
    p.catch(function () { return null; }).then(function (rows) {
      var b = document.getElementById('honorlists');
      if (!b) return;
      HONOR.camp = rows || [];
      b.innerHTML = honorSection('أوائل امتحان الشامل', 'camp', rows);
      Array.prototype.forEach.call(b.querySelectorAll('[data-cert]'), function (btn) {
        btn.onclick = function () { certSheet(btn.getAttribute('data-cert')); };
      });
    });
  }

  function honorSection(title, kind, rows) {
    var head = '<h2 class="sec-t">' + title + '</h2>';
    if (rows == null) return head + '<div class="hempty"><b>مش قادرين نجيب الترتيب دلوقتي</b><span>حدّث الصفحة وجرب تاني</span></div>';
    if (!rows.length) {
      return head + '<div class="hempty"><b>لسه محدش خلّص امتحان الشامل</b><span>الترتيب بيتحسب بدرجة الشامل بس — أول ما تخلصه اسمك ودرجتك يظهروا هنا على طول</span></div>';
    }
    var top = rows.slice(0, 10);
    var me = rows.filter(function (r) { return r.is_me; })[0];
    var html = head + '<div class="examlist">' + top.map(function (r) { return examRow(r, kind); }).join('') + '</div>';
    if (me && me.rnk > top.length) {
      html += '<div class="meline">ترتيبك: <b>' + ar(me.rnk) + '</b> من ' + ar(rows.length) + '</div>' + examRow(me, kind);
    }
    return html;
  }

  function examRow(r, kind) {
    var pts = r.exams > 1 ? (ar(r.exams) + ' امتحان') : 'امتحان واحد';
    return '<div class="examrow' + (r.is_me ? ' me' : '') + '">' +
      '<span class="trank">' + ar(r.rnk) + '</span>' +
      '<span class="bav sm">' + esc(initial(r.name)) + '</span>' +
      '<div class="exmain"><b>' + esc(r.name) + (r.is_me ? ' (إنت)' : '') + '</b>' +
        '<small>' + esc(examLabel(r.item_key)) + '</small></div>' +
      '<div class="exscore"><b>' + ar(Math.round(r.pct)) + '٪</b><small>' + pts + '</small></div>' +
      (r.is_me ? '<button class="certbtn" type="button" data-cert="camp">شهادتك</button>' : '') +
      '</div>';
  }

  /* اسم الامتحان من مفتاحه: مادة/pN أو camps/معسكر:يوم */
  function examLabel(key) {
    var p = String(key || '').split('/'), sid = p[0], k = p[1] || '';
    if (sid === 'camps') {
      var m = k.split(':'), cid = String(m[0] || '');
      var cl = window.CAMPS || [];
      var cp = cl.filter(function (c) { return c.id === cid; })[0] || cl.filter(function (c) { return c.id === cid.replace(/^p/, ''); })[0];
      return 'امتحان الشامل' + (cp ? ' — ' + cp.name : '') + (m[1] ? ' · يوم ' + ar(m[1]) : '');
    }
    var s = (window.SUBJECTS || []).filter(function (x) { return x.id === sid; })[0];
    var sname = s ? s.name : sid;
    if (k === 'practice' || k === 'ppractice') return sname + ' — تدريب';
    var n = parseInt(String(k).replace(/^p/, ''), 10), nm = '';
    if (isNaN(n)) return sname;
    ((s && s.chapters) || []).forEach(function (c) { if (c.exam === n) nm = c.name; });
    if (!nm) ((s && s.chapters) || []).forEach(function (c) {
      (c.parts || []).forEach(function (pt) { if (pt.exam === n && !nm) nm = pt.t; });
    });
    return sname + ' — ' + (nm || ('امتحان ' + ar(n)));
  }

  function certRecord(kind) {
    var rows = HONOR.camp;
    return rows.filter(function (r) { return r.is_me; })[0] || null;
  }
  function certPlace(r) { return r === 1 ? 'الأول' : r === 2 ? 'التاني' : r === 3 ? 'التالت' : ''; }
  function todayAr() {
    var d = new Date(), M = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
    return ar(d.getDate()) + ' ' + M[d.getMonth()] + ' ' + ar(d.getFullYear());
  }

  function certSheet(kind) {
    var rec = certRecord(kind);
    if (!rec) return;
    var fonts = [];
    try {
      fonts = [document.fonts.load('800 96px Rabie'), document.fonts.load('500 36px "thmanyah sans"'),
               document.fonts.load('700 34px "thmanyah sans"')];
    } catch (e) { fonts = []; }
    Promise.all(fonts).catch(function () {}).then(function () {
      var cv = certCanvas(rec, kind);
      var nm = 'شهادة-ذاكرلي-' + String(rec.name || '').replace(/\s+/g, '-') + '.png';
      var fire = function (url) {
        sheet('شهادتك', '<div class="certwrap"><img class="certimg" alt="شهادة" src="' + url + '"></div>' +
          '<a class="btn btn-cobalt btn-block" id="certdl" download="' + esc(nm) + '" href="' + url + '">نزّل الشهادة (صورة)</a>' +
          '<button class="btn btn-block certpdf" type="button" id="certpdf">نزّلها PDF</button>' +
          '<p class="certnote">الشهادة باسمك انت بس، وفيها كود تحقق تقدر تبعت أي حد يتأكد منه.</p>', function (d) {
            var pb = d.querySelector('#certpdf');
            if (pb) pb.onclick = function () { certPrint(cv); };
          });
      };
      if (cv.toBlob) {
        cv.toBlob(function (blob) { fire(blob ? URL.createObjectURL(blob) : cv.toDataURL('image/png')); }, 'image/png');
      } else {
        fire(cv.toDataURL('image/png'));
      }
    });
  }

  /* PDF: نفس الصورة على صفحة A4 وطبعها كـ PDF */
  function certPrint(cv) {
    try {
      var url = cv.toDataURL('image/png');
      var w = window.open('', '_blank');
      if (!w) return;
      w.document.write('<!doctype html><html dir="rtl"><head><meta charset="utf-8"><title>شهادة ذاكرلي</title>' +
        '<style>@page{size:A4 portrait;margin:0}html,body{margin:0;padding:0;background:#fff}' +
        'img{width:100%;display:block}</style></head><body><img src="' + url + '"' +
        ' onload="setTimeout(function(){try{window.print()}catch(e){}},300)"></body></html>');
      w.document.close();
    } catch (e) {}
  }

  function certCanvas(rec, kind) {
    var W = 1080, H = 1440;
    var cv = document.createElement('canvas');
    cv.width = W; cv.height = H;
    var g = cv.getContext('2d');
    var TEAL = '#0f766e', TEAL_D = '#0a5c56', INK = '#110e1f', INK2 = '#2a2540', MUT = '#5d5872',
        BG = '#fdfaf4', PAPER = '#ffffff', BORDER = '#ece5d6', TANG = '#ff9f1c', BUTTER = '#f2e9d8';
    function rr(x, y, w, h, r, fill, stroke, lw) {
      g.beginPath();
      if (g.roundRect) { g.roundRect(x, y, w, h, r); }
      else {
        g.moveTo(x + r, y);
        g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
        g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r);
        g.closePath();
      }
      if (fill) { g.fillStyle = fill; g.fill(); }
      if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw || 1; g.stroke(); }
    }
    function T(txt, x, y, size, color, fam, wt, align) {
      g.font = (wt || 700) + ' ' + size + 'px ' + (fam || 'Rabie');
      g.fillStyle = color;
      g.textAlign = align || 'center';
      g.fillText(txt, x, y);
      g.textAlign = 'center';
    }
    function tw(txt, size, fam, wt) {
      g.font = (wt || 700) + ' ' + size + 'px ' + (fam || 'Rabie');
      return g.measureText(txt).width;
    }
    g.direction = 'rtl'; g.textBaseline = 'alphabetic';
    /* خلفية + نقط خفيفة */
    g.fillStyle = BG; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(17,14,31,.035)';
    for (var yy = 14; yy < H; yy += 28) {
      for (var xx = 14; xx < W; xx += 28) { g.beginPath(); g.arc(xx, yy, 1, 0, 6.2832); g.fill(); }
    }
    /* الإطار */
    rr(38, 38, W - 76, H - 76, 12, null, TEAL, 3);
    rr(54, 54, W - 108, H - 108, 6, null, 'rgba(15,118,110,.35)', 1);
    /* الرأس */
    T('ذاكرلي', W / 2, 120, 38, TEAL, 'Rabie', 800);
    rr(W / 2 - 28, 138, 56, 3, 1.5, TANG);
    T('شهادة تفوق', W / 2, 252, 66, INK, 'Rabie', 800);
    T('تُمنح هذه الشهادة إلى', W / 2, 308, 24, MUT, 'thmanyah sans', 500);
    /* الاسم */
    T(rec.name, W / 2, 442, 108, INK, 'Rabie', 800);
    rr(W / 2 - 180, 472, 360, 1, 0.5, '#d9d2c2');
    /* جملة المركز */
    var place = certPlace(rec.rnk);
    var s1 = 'لحصوله على', s2 = 'المركز ' + (place || ar(rec.rnk)), s3 = kind === 'camp' ? 'في أوائل امتحان الشامل' : 'في أوائل امتحانات الأبواب';
    var w1 = tw(s1, 27, 'thmanyah sans', 500), w2 = tw(s2, 24, 'thmanyah sans', 800) + 44, w3 = tw(s3, 27, 'thmanyah sans', 500), gp = 12;
    var xr = W / 2 + (w1 + w2 + w3 + gp * 2) / 2;
    T(s1, xr, 540, 27, INK2, 'thmanyah sans', 500, 'right');
    xr -= w1 + gp;
    rr(xr - w2, 509, w2, 42, 21, TEAL);
    T(s2, xr - w2 / 2, 538, 24, '#ffffff', 'thmanyah sans', 800);
    xr -= w2 + gp;
    T(s3, xr, 540, 27, INK2, 'thmanyah sans', 500, 'right');
    T('بارك الله فيك، ونتمنى لك التوفيق في اللي جاي', W / 2, 594, 22, MUT, 'thmanyah sans', 500);
    /* كروت البيانات */
    var cx0 = 104, cx1 = W - 104, gc = 14, half = (cx1 - cx0 - gc) / 2;
    function card(x, y, w, h, label, value, rowMode) {
      rr(x, y, w, h, 16, PAPER, BORDER, 1);
      if (rowMode) {
        T(label, x + w - 24, y + h / 2 + 9, 19, MUT, 'thmanyah sans', 500, 'right');
        T(value, x + 24, y + h / 2 + 9, 25, INK, 'thmanyah sans', 800, 'left');
      } else {
        T(label, x + w - 24, y + 38, 19, MUT, 'thmanyah sans', 500, 'right');
        T(value, x + w - 24, y + 74, 25, INK, 'thmanyah sans', 800, 'right');
      }
    }
    card(cx0, 640, cx1 - cx0, 96, 'الامتحان', examLabel(rec.item_key), true);
    card(cx1 - half, 752, half, 108, 'الدرجة', ar(rec.score) + ' من ' + ar(rec.total), false);
    card(cx0, 752, half, 108, 'النسبة', ar(Math.round(rec.pct)) + '٪', false);
    card(cx1 - half, 874, half, 108, 'المركز', place || ar(rec.rnk), false);
    card(cx0, 874, half, 108, 'التاريخ', todayAr(), false);
    /* فاصل الفوتر */
    rr(104, 1042, W - 208, 1, 0.5, 'rgba(15,118,110,.18)');
    /* الختم */
    seal(g, 104 + 96, 1220, 92, TEAL);
    /* كود التحقق واللينك */
    var mx = W - 104;
    rr(mx - 238, 1160, 238, 46, 12, BUTTER);
    T('كود التحقق · ' + String(rec.code || ''), mx - 119, 1190, 21, TEAL_D, 'thmanyah sans', 700);
    g.direction = 'ltr';
    T('ali-ahmed-eg.github.io/study', mx, 1256, 21, TEAL, 'thmanyah sans', 700, 'right');
    g.direction = 'rtl';
    T('شهادة صادرة من منصة ذاكرلي — تالتة ثانوي ٢٠٢٧', mx, 1300, 18, MUT, 'thmanyah sans', 500, 'right');
    return cv;
  }

  /* ختم دائري: ذاكرلي · منصة تالتة ثانوي · ٢٠٢٦/٢٠٢٧ */
  function seal(g, cx, cy, r, col) {
    g.save();
    g.translate(cx, cy);
    g.rotate(-9 * Math.PI / 180);
    g.strokeStyle = col; g.fillStyle = col;
    g.lineWidth = r / 19; g.beginPath(); g.arc(0, 0, r, 0, 6.2832); g.stroke();
    g.lineWidth = r / 58; g.beginPath(); g.arc(0, 0, r * 0.9, 0, 6.2832); g.stroke();
    g.setLineDash([r / 30, r / 17]); g.lineWidth = r / 95;
    g.beginPath(); g.arc(0, 0, r * 0.84, 0, 6.2832); g.stroke();
    g.setLineDash([]);
    g.textAlign = 'center'; g.direction = 'rtl';
    g.font = '800 ' + Math.round(r * 0.35) + 'px Rabie';
    g.fillText('ذاكرلي', 0, -r * 0.36);
    g.font = '800 ' + Math.round(r * 0.78) + 'px Rabie';
    g.fillText('ذ', 0, r * 0.26);
    g.font = '700 ' + Math.round(r * 0.175) + 'px "thmanyah sans"';
    g.fillText('منصة تالتة ثانوي', 0, r * 0.55);
    g.fillText('٢٠٢٦ / ٢٠٢٧', 0, r * 0.74);
    g.restore();
    g.textAlign = 'center';
  }

  function ptLine(k, v) { return '<div class="ptrow"><span>' + k + '</span><b>' + ar(v || 0) + '<i>نقطة</i></b></div>'; }

  /* ---------- طريقة المذاكرة ---------- */
  var sf = { track: 'all', q: '' };
  function renderStudy() {
    setTheme('theme-light');
    var pl = X().plan(), all = X().paths();
    var shown = all.filter(function (p) {
      if (sf.track === 'math' && p.track !== 'math' && p.track !== 'both') return false;
      if (sf.track === 'science' && p.track !== 'science' && p.track !== 'both') return false;
      if (sf.q && (p.name + ' ' + p.chapter).indexOf(sf.q) < 0) return false;
      return true;
    });
    var doneAll = all.reduce(function (n, p) { return n + X().pathProgress(p).done; }, 0);
    var h = '<div class="app">' +
      '<header class="appbar">' +
        '<a class="ic" href="#/home" aria-label="رجوع">' + PI.back + '</a>' +
        '<span class="appbar-title">طريقة المذاكرة</span>' +
        '<a class="mk mkp" href="#/home" aria-label="ذاكرلي"></a>' +
      '</header>' +
      '<div class="page-head">' +
        '<span class="kicker">' + ar(all.length) + ' مسار · ' + ar(all.length * 4) + ' محطة · خلصت منها ' + ar(doneAll) + '</span>' +
        '<h1 class="display">طريقة المذاكرة</h1>' +
        '<p>كل مسار ٤ محطات: فهم، شرح، تطبيق، مراجعة — ٨٠ دقيقة. ابدأ بالخطة اليومية.</p>' +
      '</div>' +
      '<div class="plan">' +
        '<div class="plan-h"><b>خطة النهاردة</b><span>٢٥ دقيقة</span></div>' +
        pl.steps.map(function (s, i) {
          return '<div class="pstep' + (s.done ? ' done' : '') + '"><span class="pnum">' + (i + 1) + '</span>' +
            '<div><b>' + esc(s.n) + '</b><small>' + esc(s.d) + '</small></div></div>';
        }).join('') +
        (pl.next ? '<button class="btn btn-cobalt btn-block" id="startnext" type="button">ابدأ ' + esc(pl.next.station.n) + '</button>' : '') +
      '</div>' +
      '<div class="bfilters">' +
        '<div class="bchips">' +
          '<button class="fchip' + (sf.track === 'all' ? ' on' : '') + '" data-track="all">الكل</button>' +
          '<button class="fchip' + (sf.track === 'science' ? ' on' : '') + '" data-track="science">علمي علوم</button>' +
          '<button class="fchip' + (sf.track === 'math' ? ' on' : '') + '" data-track="math">علمي رياضة</button>' +
        '</div>' +
        '<div class="bsearch"><input id="sq" class="codein txt" placeholder="ابحث بمادة أو باب" value="' + esc(sf.q) + '"></div>' +
      '</div>' +
      '<div class="paths">' + (shown.length ? shown.map(pathCard).join('') : '<div class="empty"><b>مفيش مسار بالبحث ده</b></div>') + '</div>' +
      '</div>';
    app.innerHTML = h;
    window.scrollTo(0, 0);
    Array.prototype.forEach.call(document.querySelectorAll('[data-track]'), function (b) {
      b.onclick = function () { sf.track = b.getAttribute('data-track'); renderStudy(); };
    });
    var sq = document.getElementById('sq');
    sq.oninput = function () {
      sf.q = sq.value;
      clearTimeout(sq._t);
      sq._t = setTimeout(function () { var v = sq.value; renderStudy(); var n = document.getElementById('sq'); if (n) { n.focus(); n.setSelectionRange(v.length, v.length); } }, 380);
    };
    Array.prototype.forEach.call(document.querySelectorAll('[data-st]'), function (b) {
      b.onclick = function () { stationSheet(b.getAttribute('data-path'), b.getAttribute('data-st')); };
    });
    var sn = document.getElementById('startnext');
    if (sn) sn.onclick = function () { stationSheet(pl.next.path.key, pl.next.station.step); };
  }
  function pathCard(p) {
    var pr = X().pathProgress(p);
    return '<article class="pathcard">' +
      '<header><b>' + esc(p.name) + '</b><span class="chip">' + pr.done + '/' + pr.total + '</span></header>' +
      '<div class="pbar"><i style="width:' + pr.pct + '%"></i></div>' +
      '<div class="pstations">' + p.stations.map(function (s) {
        var done = X().stationDone(s.key);
        return '<button class="pstation' + (done ? ' done' : '') + '" data-st="' + s.step + '" data-path="' + p.key + '" type="button">' +
          '<span class="pdot">' + (done ? '✓' : '') + '</span><b>' + s.n + '</b><small>' + ar(s.m) + ' د</small></button>';
      }).join('') + '</div>' +
      '</article>';
  }
  function stationSheet(pathKey, step) {
    var p = X().paths().filter(function (x) { return x.key === pathKey; })[0];
    if (!p) return;
    var s = p.stations.filter(function (x) { return x.step === step; })[0];
    var done = X().stationDone(s.key);
    sheet(s.n + ' · ' + p.name, '<div class="stbody">' +
      '<p class="stdesc">' + esc(s.d) + '</p>' +
      '<div class="sttime"><b>' + ar(s.m) + '</b><span>دقيقة</span></div>' +
      '<button class="btn ' + (done ? '' : 'btn-cobalt') + ' btn-block" id="stdone" type="button">' + (done ? 'ارجعها مش مخلصة' : 'خلصت المحطة') + '</button>' +
      '</div>', function (d, close) {
      d.querySelector('#stdone').onclick = function () { X().setStation(s.key, !done); close(); renderStudy(); };
    });
  }


  /* ---------- لعبة سبرنت المذاكرة ---------- */
  var sprintStop = null;
  function rankOf(s) {
    if (s >= 700) return 'أسطورة مذاكرة';
    if (s >= 450) return 'محترف';
    if (s >= 250) return 'منظّم';
    if (s >= 100) return 'مذاكر';
    return 'مبتدئ';
  }
  function renderSprint() {
    setTheme('theme-light');
    var best = X().sprintBest();
    app.innerHTML = '<div class="app">' +
      '<header class="appbar">' +
        '<a class="ic" href="#/home" aria-label="رجوع">' + PI.back + '</a>' +
        '<span class="appbar-title">سبرنت المذاكرة</span>' +
        '<a class="mk mkp" href="#/home" aria-label="ذاكرلي"></a>' +
      '</header>' +
      '<div class="page-head">' +
        '<span class="kicker">لعبة أوفلاين · ٣٠ ثانية تركيز</span>' +
        '<h1 class="display">سبرنت المذاكرة</h1>' +
        '<p>اقفز فوق المشتتات ولمّ النجوم والكتب. لمسة = قفز، لمستين = قفز مزدوج.</p>' +
      '</div>' +
      '<div class="gstats">' +
        '<div class="gstat"><b id="gscore">—</b><span>النقاط</span></div>' +
        '<div class="gstat"><b id="gbest">' + (best > 0 ? ar(best) : '—') + '</b><span>أعلى رقم</span></div>' +
        '<div class="gstat lime"><b id="grank">' + (best > 0 ? rankOf(best) : 'لسه') + '</b><span>الرتبة</span></div>' +
      '</div>' +
      '<div class="gwrap" id="gwrap">' +
        '<canvas id="gc" width="700" height="560"></canvas>' +
        '<div class="gover" id="gover" hidden>' +
          '<b>خلص السبرنت</b>' +
          '<div class="gbig"><span id="gfinal">٠</span> نقطة</div>' +
          '<div class="grankline" id="grankline"></div>' +
          '<button class="btn btn-cobalt" id="gagain" type="button">العب تاني</button>' +
        '</div>' +
      '</div>' +
      '<div class="glegend">' +
        '<span><i class="lg star"></i> نجمة +١٥</span>' +
        '<span><i class="lg bookic"></i> كتاب +٣٥</span>' +
        '<span><i class="lg shield"></i> درع = حماية</span>' +
      '</div>' +
      '<button class="btn btn-block honorlink" id="gstart" type="button">ابدأ السبرنت</button>' +
      '</div>';
    window.scrollTo(0, 0);
    document.getElementById('gstart').onclick = function () { startSprint(); };
    document.getElementById('gagain').onclick = function () { startSprint(); };
    drawIdle();
  }

  /* شاشة الاستعداد جوه الكانفس — عشان مايبقاش مربع فاضي قبل ما اللعبة تبدأ */
  function drawIdle() {
    var cv = document.getElementById('gc');
    if (!cv) return;
    var W = 700, H = 560, dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = W * dpr; cv.height = H * dpr;
    cv.style.width = '100%'; cv.style.height = 'auto';
    var g = cv.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    var cs = getComputedStyle(document.body);
    function v(n, f) { return (cs.getPropertyValue(n) || '').trim() || f; }
    var cream = v('--cream', '#faf6ee'), paper = v('--paper', '#fff'), ink = v('--ink', '#110e1f'),
        cobalt = v('--cobalt', '#2447ff'), lime = v('--lime', '#c9ff3b'), tang = v('--tang', '#ff9f1c'),
        butter = v('--butter', '#f2e9d8');
    var groundY = H - 104;
    g.fillStyle = cream; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(17,14,31,.08)';
    for (var x = 0; x < W; x += 44) for (var y = 40; y < H; y += 44) { g.beginPath(); g.arc(x, y, 2, 0, 7); g.fill(); }
    g.fillStyle = butter; g.fillRect(0, groundY, W, H - groundY);
    g.strokeStyle = ink; g.lineWidth = 6; g.beginPath(); g.moveTo(0, groundY); g.lineTo(W, groundY); g.stroke();
    /* نجوم وكتب مستنية */
    function starAt(cx, cy, r, fill) {
      g.save(); g.translate(cx, cy); g.fillStyle = fill; g.strokeStyle = ink; g.lineWidth = 4;
      g.beginPath();
      for (var i = 0; i < 10; i++) {
        var rr2 = i % 2 ? r * .48 : r, a = -Math.PI / 2 + i * Math.PI / 5;
        i ? g.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2) : g.moveTo(Math.cos(a) * rr2, Math.sin(a) * rr2);
      }
      g.closePath(); g.fill(); g.stroke(); g.restore();
    }
    function bookAt(cx, cy, r) {
      g.save(); g.translate(cx, cy); g.fillStyle = cobalt; g.strokeStyle = ink; g.lineWidth = 4;
      g.beginPath(); g.rect(-r, -r * .8, r * 2, r * 1.6); g.fill(); g.stroke();
      g.fillStyle = paper; g.fillRect(-r + 6, -r * .8 + 6, r * 2 - 12, 5); g.restore();
    }
    starAt(590, 150, 26, lime); starAt(632, 300, 18, lime); bookAt(588, 400, 24);
    /* اللاعب */
    g.save(); g.translate(120, groundY);
    g.fillStyle = cobalt; g.strokeStyle = ink; g.lineWidth = 5;
    g.beginPath(); g.roundRect ? g.roundRect(-46, -100, 92, 100, 14) : g.rect(-46, -100, 92, 100);
    g.fill(); g.stroke();
    g.fillStyle = paper; g.fillRect(-34, -88, 68, 8);
    g.restore();
    /* النص */
    g.textAlign = 'center'; g.direction = 'rtl';
    g.fillStyle = ink; g.font = 'bold 44px Lalezar, Alexandria, sans-serif';
    g.fillText('سبرنت المذاكرة', 390, 108);
    g.fillStyle = tang;
    g.beginPath(); g.roundRect ? g.roundRect(300, 134, 180, 40, 20) : g.rect(300, 134, 180, 40);
    g.fill(); g.strokeStyle = ink; g.lineWidth = 4; g.stroke();
    g.fillStyle = '#fff'; g.font = 'bold 21px Alexandria, sans-serif';
    g.fillText('٣٠ ثانية تركيز', 390, 162);
    g.fillStyle = ink; g.font = 'bold 22px Alexandria, sans-serif';
    g.fillText('لمّ النجوم والكتب، واقفز فوق المشتتات', 390, 226);
    g.fillStyle = '#4b5f5a'; g.font = 'bold 19px Alexandria, sans-serif';
    g.fillText('اضغط «ابدأ السبرنت» تحت', 390, 262);
  }

  function startSprint() {
    var cv = document.getElementById('gc');
    if (!cv) return;
    var wrap = document.getElementById('gwrap');
    var over = document.getElementById('gover');
    var scoreEl = document.getElementById('gscore');
    var bestEl = document.getElementById('gbest');
    var rankEl = document.getElementById('grank');
    over.hidden = true;
    var cs = getComputedStyle(document.body);
    var C = {
      cream: cs.getPropertyValue('--cream').trim() || '#faf6ee',
      paper: cs.getPropertyValue('--paper').trim() || '#fff',
      ink: cs.getPropertyValue('--ink').trim() || '#110e1f',
      ink2: cs.getPropertyValue('--ink2').trim() || '#2a2540',
      cobalt: cs.getPropertyValue('--cobalt').trim() || '#2447ff',
      lime: cs.getPropertyValue('--lime').trim() || '#c9ff3b',
      verm: cs.getPropertyValue('--verm').trim() || '#ff4d2d',
      tang: cs.getPropertyValue('--tang').trim() || '#ff9f1c',
      butter: cs.getPropertyValue('--butter').trim() || '#f2e9d8'
    };
    var W = 700, H = 560;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = W * dpr; cv.height = H * dpr;
    cv.style.width = '100%'; cv.style.height = 'auto';
    var g = cv.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);

    var groundY = H - 104;
    var player = { x: 132, y: groundY, w: 96, h: 104, vy: 0, jumps: 0 };
    var GRAV = 2600, JUMP = -900, JUMP2 = -780;
    var obs = [], items = [], spawnT = 0.5, speed = 430, score = 0, running = true, t0 = performance.now(), last = t0, shield = 0, shake = 0, LIMIT = 30;
    var STARS = [];

    function spawn() {
      var r = Math.random();
      if (r < 0.62) {
        var kinds = ['phone', 'tv', 'sleep'];
        var k = kinds[Math.floor(Math.random() * kinds.length)];
        obs.push({ x: W + 60, y: groundY, w: k === 'tv' ? 84 : 62, h: k === 'tv' ? 70 : 78, kind: k, hit: false });
      } else if (r < 0.9) {
        var it = Math.random() < 0.72 ? 'star' : 'book';
        items.push({ x: W + 40, y: groundY - (140 + Math.random() * 150), r: 26, kind: it, got: false, ph: Math.random() * 6 });
      } else {
        items.push({ x: W + 40, y: groundY - 190, r: 26, kind: 'shield', got: false, ph: 0 });
      }
    }
    function jump() {
      if (!running) return;
      if (player.jumps < 2) {
        player.vy = player.jumps === 0 ? JUMP : JUMP2;
        player.jumps++;
      }
    }
    wrap.addEventListener('pointerdown', jump);
    window.addEventListener('keydown', onKey);
    function onKey(e) { if (e.code === 'Space' || e.code === 'ArrowUp') { e.preventDefault(); jump(); } }

    function loop(now) {
      if (!running) return;
      var dt = Math.min((now - last) / 1000, 0.05); last = now;
      var elapsed = (now - t0) / 1000;
      speed = 430 + Math.min(elapsed * 16, 380);
      score += dt * 22;

      player.vy += GRAV * dt;
      player.y += player.vy * dt;
      if (player.y >= groundY) { player.y = groundY; player.vy = 0; player.jumps = 0; }

      spawnT -= dt;
      if (spawnT <= 0) { spawn(); spawnT = Math.max(0.6, 1.15 - elapsed * 0.014); }

      obs.forEach(function (o) { o.x -= speed * dt; });
      items.forEach(function (i) { i.x -= speed * dt; i.ph += dt * 3; });
      if (elapsed >= LIMIT) { gameOver(now, 'خلص الوقت — سبرنت ٣٠ ثانية'); return; }
      obs = obs.filter(function (o) { return o.x > -140; });
      items = items.filter(function (i) { return i.x > -80 && !i.got; });

      /* تصادم */
      var pb = { x: player.x - player.w / 2 + 8, y: player.y - player.h, w: player.w - 16, h: player.h };
      obs.forEach(function (o) {
        if (o.hit) return;
        var ob = { x: o.x - o.w / 2 + 6, y: o.y - o.h, w: o.w - 12, h: o.h };
        if (pb.x < ob.x + ob.w && pb.x + pb.w > ob.x && pb.y < ob.y + ob.h && pb.y + pb.h > ob.y) {
          if (shield > 0) { o.hit = true; shield--; shake = 10; }
          else { gameOver(now); }
        }
      });
      items.forEach(function (i) {
        var dx = (player.x) - i.x, dy = (player.y - player.h / 2) - i.y;
        if (Math.sqrt(dx * dx + dy * dy) < i.r + 40) {
          i.got = true;
          if (i.kind === 'star') score += 15;
          if (i.kind === 'book') score += 35;
          if (i.kind === 'shield') { shield = 1; shieldT = now; }
          scoreEl.textContent = ar(Math.floor(score));
        }
      });

      draw(elapsed);
      scoreEl.textContent = ar(Math.floor(score));
      if (running) requestAnimationFrame(loop);
    }

    function draw(elapsed) {
      g.save();
      if (shake > 0) { g.translate((Math.random() - .5) * shake, (Math.random() - .5) * shake); shake *= .85; }
      g.clearRect(0, 0, W, H);
      /* خلفية */
      g.fillStyle = C.cream; g.fillRect(0, 0, W, H);
      g.fillStyle = 'rgba(17,14,31,.08)';
      for (var x = 0; x < W; x += 44) for (var y = 40; y < H; y += 44) { g.beginPath(); g.arc(x, y, 2, 0, 7); g.fill(); }
      /* خط الأرض */
      g.fillStyle = C.butter; g.fillRect(0, groundY, W, H - groundY);
      g.strokeStyle = C.ink; g.lineWidth = 6; g.beginPath(); g.moveTo(0, groundY); g.lineTo(W, groundY); g.stroke();
      /* المشتتات */
      obs.forEach(function (o) {
        g.save(); g.translate(o.x, o.y);
        g.fillStyle = C.ink; g.strokeStyle = C.ink; g.lineWidth = 5;
        rr(g, -o.w / 2, -o.h, o.w, o.h, 14); g.fill();
        g.fillStyle = C.paper;
        if (o.kind === 'phone') { rr(g, -o.w / 2 + 10, -o.h + 12, o.w - 20, o.h - 26, 6); g.fill(); }
        else if (o.kind === 'tv') { rr(g, -o.w / 2 + 8, -o.h + 10, o.w - 16, o.h - 34, 6); g.fill(); g.fillRect(-4, -24, 8, 14); }
        else { g.font = 'bold 44px Alexandria, sans-serif'; g.textAlign = 'center'; g.fillText('z', 6, -28); g.font = 'bold 30px Alexandria, sans-serif'; g.fillText('z', 26, -54); }
        g.restore();
      });
      /* المكافآت */
      items.forEach(function (i) {
        var bob = Math.sin(i.ph) * 6;
        g.save(); g.translate(i.x, i.y + bob);
        if (i.kind === 'star') {
          g.fillStyle = C.lime; g.strokeStyle = C.ink; g.lineWidth = 4;
          star(g, 0, 0, 5, i.r, i.r * .48); g.fill(); g.stroke();
        } else if (i.kind === 'book') {
          g.fillStyle = C.cobalt; g.strokeStyle = C.ink; g.lineWidth = 4;
          rr(g, -i.r, -i.r * .8, i.r * 2, i.r * 1.6, 6); g.fill(); g.stroke();
          g.fillStyle = C.paper; g.fillRect(-i.r + 6, -i.r * .8 + 6, i.r * 2 - 12, 5);
        } else {
          g.fillStyle = C.tang; g.strokeStyle = C.ink; g.lineWidth = 4;
          g.beginPath(); g.moveTo(0, -i.r); g.lineTo(i.r * .9, -i.r * .35); g.lineTo(i.r * .9, i.r * .35);
          g.lineTo(0, i.r); g.lineTo(-i.r * .9, i.r * .35); g.lineTo(-i.r * .9, -i.r * .35); g.closePath();
          g.fill(); g.stroke();
        }
        g.restore();
      });
      /* اللاعب */
      g.save(); g.translate(player.x, player.y);
      if (shield > 0) {
        g.strokeStyle = C.tang; g.lineWidth = 6; g.beginPath(); g.arc(0, -player.h / 2, player.w * .92, 0, 7); g.stroke();
      }
      g.fillStyle = C.cobalt; g.strokeStyle = C.ink; g.lineWidth = 5;
      rr(g, -player.w / 2, -player.h, player.w, player.h, 14); g.fill(); g.stroke();
      g.fillStyle = C.paper; rr(g, -player.w / 2 + 12, -player.h + 12, player.w - 24, 8, 4); g.fill();
      g.fillStyle = C.lime; rr(g, -player.w / 2 + 12, -player.h + 28, player.w - 24, 26, 8); g.fill();
      g.fillStyle = C.ink;
      g.beginPath(); g.arc(-13, -player.h + 42, 4.5, 0, 7); g.fill();
      g.beginPath(); g.arc(13, -player.h + 42, 4.5, 0, 7); g.fill();
      g.strokeStyle = C.ink; g.lineWidth = 3.5; g.beginPath(); g.arc(0, -player.h + 52, 11, .2, Math.PI - .2); g.stroke();
      g.restore();
      /* شريط التقدم الزمني */
      g.fillStyle = 'rgba(17,14,31,.10)'; rr(g, 20, 22, W - 40, 12, 6); g.fill();
      g.fillStyle = C.verm; rr(g, 20, 22, Math.max(6, (W - 40) * Math.min(1, elapsed / LIMIT)), 12, 6); g.fill();
      g.restore();
    }
    function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
    function star(g, cx, cy, spikes, outer, inner) {
      var rot = Math.PI / 2 * 3, step = Math.PI / spikes;
      g.beginPath(); g.moveTo(cx, cy - outer);
      for (var i = 0; i < spikes; i++) {
        g.lineTo(cx + Math.cos(rot) * outer, cy + Math.sin(rot) * outer); rot += step;
        g.lineTo(cx + Math.cos(rot) * inner, cy + Math.sin(rot) * inner); rot += step;
      }
      g.closePath();
    }

    function gameOver(now, why) {
      running = false;
      cancelAnimationFrame(raf);
      var final = Math.floor(score);
      X().setSprint(final);
      var best = X().sprintBest();
      document.getElementById('gfinal').textContent = ar(final);
      document.getElementById('gbest').textContent = ar(best);
      document.getElementById('grank').textContent = rankOf(best);
      document.querySelector('#gover>b').textContent = why || 'خلص السبرنت';
      document.getElementById('grankline').textContent = final >= best ? 'ده أعلى رقم ليك! ' + rankOf(final) : 'أعلى رقم ليك ' + ar(best) + ' — ' + rankOf(best);
      over.hidden = false;
      cleanup();
    }
    var raf = requestAnimationFrame(function t(now) { last = now; raf = requestAnimationFrame(loop); loop(now); });

    function cleanup() {
      running = false;
      cancelAnimationFrame(raf);
      wrap.removeEventListener('pointerdown', jump);
      window.removeEventListener('keydown', onKey);
    }
    sprintStop = function () { cleanup(); };
    window.__sprintStop = sprintStop;
  }

})();
