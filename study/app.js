/* ذاكرلي — حساب ← ترحيب ← لوحة ← فصول ← باب ← امتحان */
(function () {
  'use strict';
  /* كل حساب وليه تقدمه، والمخزن كله في store.js */
  var DB = {};
  function save() { try { Store.setProgress(DB); } catch (e) {} }
  function authed() { return !!(window.Store && Store.currentUser()); }
  function S(sid) { if (!DB[sid]) DB[sid] = {}; return DB[sid]; }
  function P(sid, n) { var s = S(sid); if (!s['p' + n]) s['p' + n] = {}; return s['p' + n]; }
  function subjRaw(id) { return (window.SUBJECTS || []).filter(function (s) { return s.id === id; })[0]; }
  /* المسار: علوم أو رياضة — اللي مساره مش محدد بيشوف علوم */
  function myTrack() {
    var u = (window.Store && Store.currentUser && Store.currentUser()) || {};
    return u.track === 'math' ? 'math' : 'science';
  }
  function trackOk(s) {
    var t = (s && s.tracks) || null;
    return !t || !t.length || t.indexOf(myTrack()) >= 0;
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
  function subjShown(s) { return shownChapters(s).length > 0; }
  function shownSubjects() { return (window.SUBJECTS || []).filter(function (s) { return trackOk(s) && subjShown(s); }); }
  function points() {
    var n = 0;
    Object.keys(DB).forEach(function (sid) { Object.keys(DB[sid]).forEach(function (k) { var p = DB[sid][k]; if (p.exam && p.exam.best != null) n += p.exam.best * 10; }); });
    return n;
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  /* زرار المساعدة على واتساب — رقم مستر علي */
  var WA_NUM = '201226585929';
  function waLink(text) { return 'https://wa.me/' + WA_NUM + '?text=' + encodeURIComponent(text); }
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
    var body = 'AH-' + pre + 'P' + n + '-' + score + '/' + total + '-' + todayKey();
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
  function ring(pct, size, stroke, cls, track) {
    var r = (size - stroke) / 2, c = 2 * Math.PI * r, off = c * (1 - Math.max(0, Math.min(100, pct)) / 100), m = size / 2;
    return '<svg class="ring ' + (cls || '') + '" width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '" aria-hidden="true">' +
      '<circle cx="' + m + '" cy="' + m + '" r="' + r + '" fill="none" stroke="' + (track || 'rgba(255,255,255,.22)') + '" stroke-width="' + stroke + '"/>' +
      '<circle cx="' + m + '" cy="' + m + '" r="' + r + '" fill="none" stroke="currentColor" stroke-width="' + stroke + '" stroke-linecap="round" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '" transform="rotate(-90 ' + m + ' ' + m + ')"/>' +
      '<text class="ring-t" x="' + m + '" y="' + (m + 1) + '" text-anchor="middle" dominant-baseline="middle">' + pct + '%</text></svg>';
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
  function setTheme(c) { document.body.className = c; document.documentElement.setAttribute('data-theme', c); }
  window.addEventListener('hashchange', route);

  function route() {
    if (examTimer) { clearInterval(examTimer); examTimer = null; }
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
    if (!authed()) { go('#/'); return; }
    if (seg[0] === 'home') return renderDash();
    if (seg[0] === 'subjects') return renderSubjects();
    if (seg[0] === 'soon') return renderSoon(seg[1] || '');
    if (seg[0] === 'me') return renderMe();
    if (seg[0] === 'schedule') return renderSchedule();
    if (seg[0] === 'notifs') return renderNotifs();
    if (seg[0] === 'notes') return renderNotes();
    if (seg[0] === 'interactive') return renderInteractive(seg[1] || '', parseInt(seg[2] || '', 10));
    if (seg[0] === 'subs') return renderSubs();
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
    app.innerHTML =
      '<div class="land">' +
        '<div class="glow g1"></div><div class="glow g2"></div>' +
        '<a class="burger" href="#/login" aria-label="القائمة">☰</a>' +
        '<div class="brand"><span class="mark">ذ</span><span>ذاكرلي</span></div>' +
        '<div class="land-in">' +
          '<span class="kicker">تالتة ثانوي · ' + st.subjects + ' مواد · ' + st.total + ' باب</span>' +
          '<h1><em>ذاكرلي</em></h1>' +
          '<p class="land-sub">مرحباً بك. تالتة ثانوي: امتحان بعد كل باب، ودرجتك على طول.</p>' +
          '<div class="feat">' +
            '<div class="fc"><span class="fi">' + IC.book + '</span><span><b>المنهج كامل</b><span>' + st.total + ' باب بالترتيب</span></span></div>' +
            '<div class="fc"><span class="fi">' + IC.chart + '</span><span><b>متابعة مستمرة</b><span>امتحان بعد كل باب</span></span></div>' +
            '<div class="fc"><span class="fi">' + IC.medal + '</span><span><b>نتائج مميزة</b><span>درجة وكود تسليم</span></span></div>' +
          '</div>' +
          '<a class="btn-yellow" href="#/login">سجل دخولك</a>' +
          '<a class="btn-outline" href="#/login">ابدأ الآن</a>' +
          '<div class="who">' +
            '<h2>مين ورا ذاكرلي</h2>' +
            '<img class="who-photo" src="img/ali.jpg" alt="على احمد صلاح" width="630" height="786">' +
            '<p>أنا علي، طالب في تالتة ثانوي. عملت ذاكرلي عشان ألمّ المنهج في مكان واحد وأذاكر بترتيب.</p>' +
            '<p>مش مدرس ومش ببيع حاجة. دي حاجة عملتها لنفسي وحبيت أسيبها مفتوحة لأي حد محتاجها.</p>' +
          '</div>' +
        '</div>' +
        '<div class="landstats">' +
          '<div><b>' + st.total + '</b><span>باب</span></div>' +
          '<div><b>' + st.exams + '</b><span>امتحان</span></div>' +
          '<div><b>' + st.subjects + '</b><span>مواد</span></div>' +
        '</div>' +
      '</div>';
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
        '<div class="brand"><span class="mark">ذ</span><span>ذاكرلي</span></div>' +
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
      if (!v.track) e.trk = 'اختار مسارك: علوم ولا رياضة';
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
        '<div class="brand"><span class="mark">ذ</span><span>ذاكرلي</span></div>' +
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
        '<div class="brand"><span class="mark">ذ</span><span>ذاكرلي</span></div>' +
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
        '<a class="wa-btn" href="#/forgot">' +
          '<span class="wa-ic">✆</span> نسيت الباسورد؟ اعمل واحد جديد</a>' +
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
        '<div class="brand"><span class="mark">ذ</span><span>ذاكرلي</span></div>' +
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
        '<div style="font-size:13px;color:#7a5a00;line-height:1.8">الحساب ده ملوش سؤال أمان، فمحتاج كود استرجاع من الدعم.</div></div>' +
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
            '<div style="font-size:34px;line-height:1">✅</div>' +
            '<b style="display:block;margin-top:8px;font-size:19px;color:#0f5132">كلمة السر اتغيرت</b>' +
            '<span style="display:block;margin-top:4px;font-size:13.5px;color:#3d6b52">ادخل بكلمة السر الجديدة دلوقتي</span>' +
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
            '<div style="font-size:34px;line-height:1">✅</div>' +
            '<b style="display:block;margin-top:8px;font-size:19px;color:#0f5132">كلمة السر اتغيرت</b>' +
            '<span style="display:block;margin-top:4px;font-size:13.5px;color:#3d6b52">ادخل بكلمة السر الجديدة دلوقتي</span>' +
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
    return nm ? 'أهلاً بيك يا <span class="cy">' + esc(nm) + '</span>' : 'أهلاً بيك';
  }

  function renderDash() {
    setTheme('theme-dash');
    var st = allStats();
    app.innerHTML = '<div class="dash">' +
      '<div class="strip"><span class="strip-brand"><span class="mark">ذ</span>لوحة الطالب</span><span style="display:flex;gap:8px">' + bellHtml() + '<button class="ic" id="out" aria-label="خروج">⎋</button></span></div>' +
      '<h1 class="dash-h">' + hello() + '</h1>' +
      '<div class="dcode"><span>كودك في المنصة</span><b>' + esc(((window.Store && Store.currentUser()) || {}).code || '') + '</b></div>' +
      '<div class="achievements">' +
        '<div class="ach"><span class="spark">★</span><b>' + points() + '</b><span>نقاطك</span></div>' +
        '<div class="ach"><b>' + st.done + '/' + st.total + '</b><span>فصول خلصتها</span></div>' +
        '<div class="ach"><b>' + st.best + '%</b><span>أفضل نتيجة</span></div>' +
      '</div>' +
      '<a class="pill-grey" href="#/subjects">' + IC.book + ' الدخول للمحاضرات الآن</a>' +
      '<nav class="dmenu">' +
        '<a class="drow" href="#/subjects"><span class="di">' + IC.book + '</span>الدروس والمحاضرات<i class="chev">' + IC.next + '</i></a>' +
        '<a class="drow" href="#/interactive"><span class="di">' + IC.spark + '</span>المحتوى التفاعلي<i class="chev">' + IC.next + '</i></a>' +
        '<a class="drow" href="#/break"><span class="di">' + IC.spark + '</span>استراحة · لودو<i class="chev">' + IC.next + '</i></a>' +
        '<a class="drow" href="#/notes"><span class="di">' + IC.bell + '</span>خلي بالك<i class="chev">' + IC.next + '</i></a>' +
        '<a class="drow" href="#/schedule"><span class="di">' + IC.bell + '</span>جدول المحاضرات<i class="chev">' + IC.next + '</i></a>' +
        '<a class="drow" href="#/me"><span class="di">' + IC.user + '</span>خاص بي<i class="chev">' + IC.next + '</i></a>' +
        '<a class="drow" href="#/subs"><span class="di">' + IC.card + '</span>اشتراكاتي<i class="chev">' + IC.next + '</i></a>' +
      '</nav>' +
      '<button class="btn-red" id="out2">تسجيل خروج</button>' +
    '</div>';
    var out = function () { Store.signOut(); DB = {}; go('#/'); };
    document.getElementById('out').addEventListener('click', out);
    document.getElementById('out2').addEventListener('click', out);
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
        '<div class="ach"><b>' + st.done + '/' + st.total + '</b><span>فصول خلصتها</span></div>' +
        '<div class="ach"><b>' + st.best + '%</b><span>أفضل نتيجة</span></div>' +
      '</div>' +
      '<div id="medet" style="background:#fff;border-radius:18px;padding:14px 16px;margin:12px 0;box-shadow:0 6px 20px rgba(60,20,120,.08);color:#1a1030">' +
        '<div style="display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid #f1edf8"><span style="color:#6b6480">المحافظة</span><b id="megov" style="color:#1a1030">…</b></div>' +
        '<div style="display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid #f1edf8"><span style="color:#6b6480">النوع</span><b id="megnd" style="color:#1a1030">…</b></div>' +
        '<div style="display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid #f1edf8"><span style="color:#6b6480">تاريخ الميلاد</span><b id="mebd" style="color:#1a1030">…</b></div>' +
        '<div style="display:flex;justify-content:space-between;align-items:center;padding:9px 0 3px"><span style="color:#6b6480">مسارك</span>' +
          '<select id="metrk" class="codein txt" style="max-width:62%;border:1.5px solid #ddd6ee;background:#faf8ff;border-radius:10px;padding:6px 8px;font-size:13.5px">' +
            '<option value="science">علوم</option><option value="math">رياضة</option></select></div>' +
      '</div>' +
      '<h2 style="font-size:17px;margin:18px 4px 8px;color:#fff">امتحاناتك</h2>' +
      '<div id="meex" style="background:#fff;border-radius:18px;padding:6px 14px;box-shadow:0 6px 20px rgba(60,20,120,.08);color:#1a1030"></div>' +
      '<h2 style="font-size:17px;margin:20px 4px 8px;color:#fff">تغيير كلمة السر</h2>' +
      '<div style="background:#fff;border-radius:18px;padding:14px 16px 18px;box-shadow:0 6px 20px rgba(60,20,120,.08);color:#1a1030">' +
        '<div class="fld"><span style="color:#6b6480">كلمة السر الحالية</span><input id="opw" class="codein txt" style="border:1.5px solid #ddd6ee;background:#faf8ff" type="password" autocomplete="current-password"><em class="fmsg" id="e_opw"></em></div>' +
        '<div class="fld"><span style="color:#6b6480">كلمة السر الجديدة</span><input id="npw" class="codein txt" style="border:1.5px solid #ddd6ee;background:#faf8ff" type="password" autocomplete="new-password" placeholder="٨ حروف على الأقل"><em class="fmsg" id="e_npw"></em></div>' +
        '<div class="fld"><span style="color:#6b6480">الجديدة تاني</span><input id="npw2" class="codein txt" style="border:1.5px solid #ddd6ee;background:#faf8ff" type="password" autocomplete="new-password"><em class="fmsg" id="e_npw2"></em></div>' +
        '<button class="btn-yellow" id="pwgo" style="width:100%">احفظ كلمة السر</button>' +
      '</div>' +
      '<h2 style="font-size:17px;margin:20px 4px 8px;color:#fff">سؤال الأمان</h2>' +
      '<div style="background:#fff;border-radius:18px;padding:14px 16px 18px;box-shadow:0 6px 20px rgba(60,20,120,.08);color:#1a1030">' +
        '<p id="reqst" style="font-size:13.5px;color:#6b6480;line-height:1.8;margin:0 0 10px">…</p>' +
        '<div class="fld"><span style="color:#6b6480">اختار سؤال</span>' +
          '<select id="rq" class="codein txt" style="border:1.5px solid #ddd6ee;background:#faf8ff;border-radius:10px;padding:9px 8px;font-size:14px"></select></div>' +
        '<div class="fld"><span style="color:#6b6480">الإجابة</span>' +
          '<input id="ra" class="codein txt" style="border:1.5px solid #ddd6ee;background:#faf8ff" autocomplete="off" placeholder="اكتب إجابتك"><em class="fmsg" id="e_ra"></em></div>' +
        '<button class="btn-yellow" id="rgo" style="width:100%">احفظ سؤال الأمان</button>' +
      '</div>' +
      '<a class="wa-btn" id="wahelp" href="' + esc(waHelp()) + '" target="_blank" rel="noopener">' +
        '<span class="wa-ic">✆</span> مش لاقي حسابك؟ كلم مستر علي على واتساب</a>' +
    '</div>';
    app.innerHTML = h;
    window.scrollTo(0, 0);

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
      ex.innerHTML = '<div style="padding:16px 0;color:#6b6480;text-align:center">لسه ما عملتش أي امتحان. أول ما تخلّص امتحان، درجتك وتاريخها هيظهروا هنا.</div>';
    } else {
      ex.innerHTML = rows.map(function (r) {
        var pct = r.total ? Math.round(r.best / r.total * 100) : 0;
        return '<div style="display:flex;align-items:center;gap:10px;padding:11px 0;border-bottom:1px solid #f1edf8">' +
          '<span style="flex:1;min-width:0"><b style="display:block;font-size:14px">' + esc(r.name) + '</b>' +
          '<span style="font-size:12px;color:#6b6480">' + esc(r.subj) + ' · ' + esc(r.kind) + (r.at ? ' · ' + fmtDate(r.at) : '') + '</span></span>' +
          '<b style="font-size:15px;color:#5b21b6">' + r.best + '/' + (r.total == null ? '—' : r.total) + '</b>' +
          '<span style="font-size:12px;color:#6b6480;min-width:34px;text-align:left">' + pct + '%</span></div>';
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
          toast('مسارك بقى ' + (v === 'math' ? 'رياضة' : 'علوم'));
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
      '<p style="color:rgba(255,255,255,.78);margin:6px 4px 12px;font-size:13.5px;line-height:1.7">كل حاجة على المنصة مفتوحة ومجانية دلوقتي. مفيش اشتراك ولا فلوس ولا حاجة مقفولة.</p>' +
      '<div style="background:#fff;border-radius:18px;padding:6px 14px;box-shadow:0 6px 20px rgba(60,20,120,.08);color:#1a1030">';
    shownSubjects().forEach(function (s) {
      var st = subjStats(s), pct = st.total ? Math.round(st.done / st.total * 100) : 0;
      h += '<a href="#/s/' + s.id + '" style="display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid #f1edf8;text-decoration:none;color:inherit">' +
        '<span style="flex:1;min-width:0"><b style="display:block;font-size:14px">' + esc(s.name) + '</b>' +
        '<span style="font-size:12px;color:#6b6480">خلّصت ' + st.done + ' من ' + st.total + ' باب</span></span>' +
        '<span style="font-size:14px;font-weight:900;color:#5b21b6">' + pct + '%</span></a>';
    });
    h += '</div></div>';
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
        '<p style="color:rgba(255,255,255,.72);margin:6px 4px 12px;font-size:13.5px">اختار الباب اللي عايز تتدرب عليه.</p>' +
        '<div style="background:#fff;border-radius:18px;padding:6px 14px;box-shadow:0 6px 20px rgba(60,20,120,.08);color:#1a1030">';
      var any = false;
      shownChapters(s).forEach(function (c) {
        var q = poolFor(sid, c.n);
        if (!q.length) return;
        any = true;
        h += '<a href="#/interactive/' + sid + '/' + c.n + '" style="display:flex;align-items:center;gap:10px;padding:12px 0;border-bottom:1px solid #f1edf8;text-decoration:none;color:inherit">' +
          '<span style="flex:1;min-width:0"><b style="display:block;font-size:14px">' + esc(c.name) + '</b>' +
          '<span style="font-size:12px;color:#6b6480">' + (q.length >= 10 ? '١٠ أسئلة عشوائية' : q.length + ' سؤال') + '</span></span>' +
          '<i class="chev">' + IC.next + '</i></a>';
      });
      if (!any) h += '<div style="padding:16px 0;color:#6b6480;text-align:center">مفيش أسئلة في المادة دي لسه.</div>';
      h += '</div></div>';
      app.innerHTML = h; window.scrollTo(0, 0); return;
    }
    var h2 = '<div class="dash">' + head +
      '<p style="color:rgba(255,255,255,.72);margin:6px 4px 12px;font-size:13.5px">تدريب سريع: ١٠ أسئلة عشوائية من الباب، وكل سؤال بيقولك صح ولا غلط على طول.</p>' +
      '<div style="background:#fff;border-radius:18px;padding:6px 14px;box-shadow:0 6px 20px rgba(60,20,120,.08);color:#1a1030">';
    shownSubjects().forEach(function (s) {
      var q = 0;
      shownChapters(s).forEach(function (c) { q += poolFor(s.id, c.n).length; });
      if (!q) return;
      h2 += '<a href="#/interactive/' + s.id + '" style="display:flex;align-items:center;gap:10px;padding:12px 0;border-bottom:1px solid #f1edf8;text-decoration:none;color:inherit">' +
        '<span style="flex:1;min-width:0"><b style="display:block;font-size:14px">' + esc(s.name) + '</b>' +
        '<span style="font-size:12px;color:#6b6480">' + q + ' سؤال متاح</span></span><i class="chev">' + IC.next + '</i></a>';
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
      '<p style="color:rgba(255,255,255,.72);margin:6px 4px 10px;font-size:13px">' + esc(s.name) + ' · ' + esc(c.name) + '</p>' +
      (pool.length < 10 ? '<p style="color:#ffd23f;margin:0 4px 10px;font-size:13px">الباب ده فيه ' + pool.length + ' سؤال بس، فالتدريب هيكون ' + pool.length + ' أسئلة.</p>' : '') +
      '<div style="background:#fff;border-radius:18px;padding:16px 14px;box-shadow:0 6px 20px rgba(60,20,120,.08);color:#1a1030" id="pwrap"></div></div>';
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
        return '<button class="' + cls + '" data-k="' + k + '"><span class="kbd">' + letters[k] + '</span><span>' + o + '</span></button>';
      }).join('');
      wrap.innerHTML = '<div style="display:flex;justify-content:space-between;font-size:12.5px;color:#6b6480;margin-bottom:8px">' +
          '<span>سؤال ' + (i + 1) + ' من ' + total + '</span><span>صح: ' + score + '</span></div>' +
        '<p style="font-size:16px;font-weight:800;margin:6px 0 12px">' + q.q + '</p>' +
        '<div class="opts">' + opts + '</div>' +
        '<div id="fb" style="min-height:26px;font-size:13px;font-weight:800;margin:10px 2px"></div>' +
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
          '<b style="font-size:34px;color:#5b21b6">' + score + '/' + total + '</b>' +
          '<div style="color:#6b6480;font-size:13px;margin-top:4px">' + pct + '% صح</div></div>' +
        '<div style="margin-top:14px">' + qs.map(function (q, k) {
          var ok = ans[k] === q.c;
          return '<div style="padding:8px 0;border-bottom:1px solid #f1edf8;font-size:13px">' +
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
      '<p style="color:rgba(255,255,255,.72);margin:6px 4px 12px;font-size:13.5px;line-height:1.6">' +
        (total ? 'اللي لسه فاضل عليك، بالترتيب زي الكتاب. كل صف بيفتح امتحانه.' : 'مفيش حاجة فاضلة عليك دلوقتي.') +
      '</p>';
    groups.forEach(function (g) {
      h += '<h2 style="font-size:16px;margin:16px 4px 8px;color:#fff">' + esc(g.subj) + '</h2>' +
        '<div style="background:#fff;border-radius:18px;padding:6px 14px;box-shadow:0 6px 20px rgba(60,20,120,.08);color:#1a1030">';
      g.chapters.forEach(function (c) {
        h += '<div style="padding:10px 0 2px;border-bottom:1px solid #f1edf8">' +
          '<b style="display:block;font-size:13.5px;color:#5b21b6;margin-bottom:4px">' + esc(c.chapter) + '</b>';
        c.items.forEach(function (it) {
          h += '<a href="' + it.href + '" style="display:flex;align-items:center;gap:10px;padding:9px 0;text-decoration:none;color:inherit">' +
            '<span class="ti" style="flex:0 0 auto;opacity:.7">' + IC.exam + '</span>' +
            '<span style="flex:1;min-width:0"><b style="display:block;font-size:13.5px">' + esc(it.name) + '</b>' +
            '<span style="font-size:11.5px;color:#6b6480">' + esc(it.kind) + ' · ' + it.q + ' سؤال</span></span>' +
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
  /* كل فيلم ليه وقت نشر كامل في publish-dates (تاريخ + ساعة). الدروس اللي نزلت في نفس المادة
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
    if (/[?&]ntest=1/.test(location.search + location.hash)) {
      out.push({ sid: 'demo', subj: 'الإنجليزي', start: Date.now(), last: Date.now(), count: 3, key: 'demo-ntest',
        title: '٣ دروس جديدة في الإنجليزي', body: 'تجربة الإشعارات · التجربة دي بتظهرلك انت بس', href: '#/home' });
    }
    out.sort(function (a, b) { return b.last - a.last; });
    return out.slice(0, 30);
  }
  function unreadNotifs() {
    var rd = (window.Store && Store.getReads && Store.getReads()) || {};
    return notifList().filter(function (n) { return (rd[n.key] || 0) < n.count; });
  }
  function bellHtml() {
    var u = unreadNotifs().length;
    return '<a class="ic" id="bell" href="#/notifs" aria-label="الإشعارات" style="position:relative">' + IC.bell +
      (u ? '<b id="bellc" style="position:absolute;top:-5px;left:-5px;min-width:18px;height:18px;padding:0 4px;border-radius:9px;background:#ef4444;color:#fff;font-size:11px;line-height:18px;text-align:center">' + u + '</b>' : '') + '</a>';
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
    var box = 'background:#fff;border-radius:18px;padding:14px 16px;margin:0 0 14px;box-shadow:0 6px 20px rgba(60,20,120,.08);color:#1a1030';
    if (st === 'unsupported') return '';
    if (st === 'denied') return '<div style="' + box + '"><b>الإشعارات مقفولة على الجهاز ده</b><p style="margin:6px 0 0;font-size:13px;line-height:1.7;color:#6b6480">لو قفلتها بالغلط: على كروم اضغط علامة القفل اللي جنب اسم الموقع فوق، واختار «الإشعارات» ← «السماح»، وبعدين اعمل تحديث للصفحة. على الآيفون: الإعدادات ← الإشعارات ← ذاكرلي ← اسمح.</p></div>';
    if (st === 'ios-install') return '<div style="' + box + '"><b>إشعارات الدروس الجديدة</b><p style="margin:6px 0 0;font-size:13px;line-height:1.7;color:#6b6480">على الآيفون: افتح المنصة من Safari، اضغط زر المشاركة، واختار «إضافة إلى الشاشة الرئيسية»، وافتحها من هناك وفعّل الإشعارات.</p></div>';
    if (st === 'granted') return '<div style="' + box + '"><b>إشعارات الدروس الجديدة</b><p id="pushmsg" style="margin:6px 0 0;font-size:13px;color:#6b6480">مفعّلة على الجهاز ده.</p></div>';
    if (!usedEnough()) return '';
    return '<div style="' + box + '"><b>عايز تعرف أول ما ينزل درس جديد؟</b><p id="pushmsg" style="margin:6px 0 10px;font-size:13px;line-height:1.7;color:#6b6480">فعّل الإشعارات وهيجيلك تنبيه على الجهاز لما درس ينزل. وتقدر توقفها في أي وقت.<br>لو فاتح المنصة من جوه فيسبوك أو واتساب، افتحها الأول من كروم أو سفاري عشان الإشعارات تشتغل.</p><button class="btn-blue" id="pushon" type="button">فعّل الإشعارات</button></div>';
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
      h += '<div style="background:#fff;border-radius:18px;padding:18px;text-align:center;color:#6b6480">مفيش إشعارات لسه. أول ما ينزل درس جديد هتلاقيه هنا.</div>';
    } else {
      h += '<div style="background:#fff;border-radius:18px;padding:6px 14px;box-shadow:0 6px 20px rgba(60,20,120,.08);color:#1a1030">' + list.map(function (n) {
        var un = (rd[n.key] || 0) < n.count;
        return '<a class="notif" data-unread="' + (un ? '1' : '0') + '" href="' + n.href + '" style="display:flex;align-items:center;gap:10px;padding:12px 0;border-bottom:1px solid #f1edf8;text-decoration:none;color:inherit">' +
          '<span style="width:9px;height:9px;border-radius:50%;flex:0 0 9px;background:' + (un ? '#ef4444' : 'transparent') + '"></span>' +
          '<span style="flex:1;min-width:0"><b style="display:block;font-size:14px">' + esc(n.title) + '</b>' +
          '<span style="font-size:12.5px;color:#6b6480">' + esc(n.body) + '</span></span>' +
          '<span style="font-size:12px;color:#5b21b6;font-weight:800">' + ago(n.last) + '</span></a>';
      }).join('') + '</div>';
    }
    app.innerHTML = h + '</div>';
    window.scrollTo(0, 0);
    wirePush();
    var un = list.filter(function (n) { return (rd[n.key] || 0) < n.count; }).map(function (n) { return { key: n.key, count: n.count }; });
    if (un.length) Store.markNotifsRead(un);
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
      '<p style="color:rgba(255,255,255,.72);margin:6px 4px 12px;font-size:13.5px;line-height:1.6">المحاضرات اللي نزلت فعلًا على المنصة، الأحدث الأول.</p>' +
      '<div style="background:#fff;border-radius:18px;padding:6px 14px;box-shadow:0 6px 20px rgba(60,20,120,.08);color:#1a1030">';
    if (!rows.length) {
      h += '<div style="padding:16px 0;color:#6b6480;text-align:center">مفيش محاضرات منزّلة لحد دلوقتي.</div>';
    } else {
      h += rows.map(function (r) {
        return '<a href="#/s/' + r.sid + '/c/' + r.cn + '" style="display:flex;align-items:center;gap:10px;padding:11px 0;border-bottom:1px solid #f1edf8;text-decoration:none;color:inherit">' +
          '<span style="flex:1;min-width:0"><b style="display:block;font-size:14px">' + esc(r.lesson) + '</b>' +
          '<span style="font-size:12px;color:#6b6480">' + esc(r.subj) + ' · ' + esc(r.chapter) + '</span></span>' +
          (r.date ? '<span style="font-size:12.5px;color:#5b21b6;font-weight:800">' + fmtDate(r.date) + '</span>' : '') +
          '<i class="chev">' + IC.next + '</i></a>';
      }).join('');
    }
    h += '</div>';
    if (up.length) {
      h += '<h2 style="font-size:17px;margin:20px 4px 8px;color:#fff">الجاي</h2>' +
        '<div style="background:#fff;border-radius:18px;padding:6px 14px;box-shadow:0 6px 20px rgba(60,20,120,.08);color:#1a1030">' +
        up.map(function (u) {
          return '<div style="display:flex;align-items:center;gap:10px;padding:11px 0;border-bottom:1px solid #f1edf8">' +
            '<span style="flex:1;min-width:0"><b style="display:block;font-size:14px">' + esc(u.lesson || '') + '</b>' +
            '<span style="font-size:12px;color:#6b6480">' + esc(u.subj || '') + (u.chapter ? ' · ' + esc(u.chapter) : '') + '</span></span>' +
            '<span style="font-size:12.5px;color:#5b21b6;font-weight:800">' + fmtDate(u.date) + '</span></div>';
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

  function renderSubjects() {
    setTheme('theme-light');
    var h = '<div class="light">' + crumbs('') + '<div class="cards">';
    shownSubjects().forEach(function (s) {
      var st = subjStats(s), pct = st.total ? Math.round(st.done / st.total * 100) : 0;
      h += '<a class="subj" href="#/s/' + s.id + '"><span class="si">' + esc(s.name.slice(0, 2)) + '</span>' +
        '<span style="flex:1;min-width:0"><b>' + esc(s.name) + '</b><span>' + (s.teacher ? esc(s.teacher) + ' · ' : '') + st.total + ' باب · ' + st.exams + ' امتحان</span></span>' +
        '<span class="sprog">' + ring(pct, 42, 4, 'light-r', '#efeafb') + '</span><i class="chev">' + IC.next + '</i></a>';
    });
    h += '</div></div>';
    app.innerHTML = h;
    window.scrollTo(0, 0);
  }

  /* ---------- أدوات الفيديوهات ---------- */
  function plist(p) { return (p.files && p.files.length) ? p.files : (p.file ? [p.file] : []); }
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
            ? '<span class="vthumb"><img src="' + esc(p.poster) + '" alt="" loading="lazy" width="86" height="52"><span class="vp">' + IC.play + '</span></span>'
            : '<span class="vthumb vfile"><span class="vp">' + IC.play + '</span></span>')
        : '<span class="vthumb"><img src="https://i.ytimg.com/vi/' + esc(p.vid) + '/mqdefault.jpg" alt="" loading="lazy" width="86" height="52"><span class="vp">' + IC.play + '</span></span>';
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
          var vm = b.parentNode && b.parentNode.querySelector('.vmeta');
          if (vm && vm.textContent.indexOf('\u0634\u0648\u0641\u062a') < 0) {
            vm.textContent = '\u0634\u0648\u0641\u062a \u00b7 ' + vm.textContent;
          }
        }
        w.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });
  }

  /* ---------- ٤ قايمة الفصول ---------- */
  function renderChapters(sid) {
    var s = subj(sid); if (!s) { if (outOfTrack(sid)) return renderOutOfTrack(sid); return renderSubjects(); }
    setTheme('theme-light');
    var sst = subjStats(s), spct = sst.total ? Math.round(sst.done / sst.total * 100) : 0;
    var h = '<div class="light">' + crumbs(s.name) +
      '<div class="lhead"><div class="lhi"><b>' + esc(s.name) + '</b>' +
        '<span>' + (s.teacher ? esc(s.teacher) + ' · ' : '') + sst.total + ' باب · ' + sst.exams + ' امتحان</span></div>' +
        (spct > 0 ? ring(spct, 58, 5) : '<span class="badge-hero">' + sst.total + ' باب</span>') + '</div>' +
      '<div class="cards">';
    shownChapters(s).forEach(function (c) {
      var st = c.exam != null ? P(sid, c.exam).exam : null;
      var exm = c.exam != null ? (content(sid, c.exam) || {}).exam : null;
      var exq = exm ? ((exm.questions) || []).length : 0;
      var pct = examPct(sid, c);
      var first = (c.parts || []).filter(function (p) { return p.file || p.vid || plist(p).length; })[0];
      var th = first
        ? '<div class="lec-th' + (first.poster ? ' has-shot' : '') + '">' +
            '<span class="chnum">' + c.n + '</span>' +
            '<span class="chplay">' + IC.play + '</span>' +
            (first.poster ? '<img src="' + esc(first.poster) + '" alt="" loading="lazy" width="320" height="180">' : (first.file || plist(first).length) ? '' : '<img src="https://i.ytimg.com/vi/' + esc(first.vid) + '/mqdefault.jpg" alt="" loading="lazy" width="320" height="180">') +
            '<div class="chtitle">' + esc(c.name) + '</div>' +
          '</div>'
        : '<div class="lec-th noimg">' +
            '<span class="chnum">' + c.n + '</span>' +
            '<div class="chtitle">' + esc(c.name) + '</div>' +
          '</div>';
      h += '<a class="lec" href="#/s/' + sid + '/c/' + c.n + '">' + th +
        '<div class="lec-body"><div class="lec-meta">' +
          (first ? '<span class="badge">' + esc(c.vlabel || ((c.parts || []).filter(function (p) { return p.file || p.vid || plist(p).length; }).length + ' فيديو')) + '</span>' : '') +
          (exq ? '<span class="badge' + (first ? ' grey' : '') + '">امتحان · ' + exq + ' سؤال</span>' : '') +
          ((c.units && c.units.length) ? '<span class="badge' + (first ? ' grey' : '') + '">' + c.units.length + ' وحدة</span>' : '') +
          (st && st.best != null ? '<span class="clock ok">درجتك ' + st.best + '/' + st.total + '</span>' : '') +
          (c.teacher ? '<span class="clock">' + esc(c.teacher) + (c.year ? ' · ' + esc(c.year) : '') + '</span>' : '') +
        '</div>' +
        '<div class="lec-row"><span class="prog"><i style="width:' + pct + '%"></i></span>' +
          '<span class="clock">' + (pct > 0 ? pct + '%' : 'لسه') + '</span></div></div></a>';
    });
    h += '</div>';
    (s.extras || []).forEach(function (g) {
      if (!g.parts || !g.parts.length) return;
      h += '<h2 class="sec-t">' + esc(g.t) + '</h2>' +
        (g.src ? '<div class="srcnote">' + esc(g.src) + '</div>' : '') +
        vlistHTML(g.parts, sid) + '<div class="vwrap"></div>';
    });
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
      '<p style="font-size:13px;color:#5f5a73;margin:8px 0 12px;line-height:1.8">حسابك مسجل بكود من الأول. اكتب رقم الموبايل مرة واحدة عشان يبقى ظاهر في حسابك.</p>' +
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
    var chip = total ? '<span class="badge-hero">' + total + ' فيديو</span>' : (exMeta ? '<span class="badge-hero">' + exMeta + ' سؤال</span>' : '');
    var h = '<div class="light">' + crumbs(s.name) +
      '<div class="lhead"><div class="lhi"><b>' + esc(c.name) + '</b>' +
        ((c.teacher || s.teacher) ? '<span>' + esc(c.teacher || s.teacher) + (c.year ? ' · ' + esc(c.year) : '') + '</span>' : '') + '</div>' +
        (pct > 0 ? ring(pct, 60, 5) : chip) + '</div>';
    if (c.review) {
      var rvs = Array.isArray(c.review) ? c.review : [c.review];
      rvs.forEach(function (rv) {
        h += '<h2 class="sec-t">' + esc(rv.label || 'مراجعة الباب') + '</h2>' +
          (rv.label ? '' : '<div class="srcnote">المراجعة ' + plist(rv).length + ' أجزاء بتشتغل ورا بعض · ' + esc(rv.dur || '') + '</div>') +
          vlistHTML([rv], sid) + '<div class="vwrap"></div>';
        if (rv.pdf) {
          h += '<a class="pdfrow" href="' + esc(rv.pdf.url) + '" target="_blank" rel="noopener">' +
            '<span class="pi">PDF</span><span class="pn">' + esc(rv.pdf.t) + '</span><span class="pa">تحميل</span></a>';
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
          '<div class="srcnote">' + (partsAll.length ? 'حل أسئلة الباب خطوة بخطوة، جزء ورا جزء.' : 'فيلم الشرح لسه بينزل — اللي تحت ده حل الأسئلة على مستوى الامتحان.') + '</div>' +
          vlistHTML(probs, sid) + '<div class="vwrap"></div>';
      }
    }
    /* الفرع اللي لسه مفيهوش فيلم: بنعرض وحداته ودروسه بترتيب كتاب الوزارة، من غير أي درس فاضي */
    if (c.units && c.units.length && !partsAll.length) {
      h += '<h2 class="sec-t">وحدات الفرع (' + c.units.length + ')</h2>' +
        '<div class="srcnote">الوحدات والدروس بترتيب كتاب الوزارة. الدرس بيتفتح هنا أول ما فيلمه يخلص.</div>' +
        '<div style="background:#fff;border-radius:18px;padding:6px 16px;margin:10px 0;box-shadow:0 6px 20px rgba(60,20,120,.08)">' +
        c.units.map(function (u) {
          return '<div style="padding:12px 0 4px;border-bottom:1px solid #f1edf8">' +
            '<b style="display:block;font-size:14.5px;color:#1a1030;margin-bottom:6px">' + esc(u.name) + '</b>' +
            (u.lessons || []).map(function (l) {
              return '<div style="display:flex;gap:10px;padding:5px 0;font-size:13.5px;color:#4a4360">' +
                '<span dir="ltr" style="color:#8b84a0;min-width:30px">' + esc(l.code || '') + '</span>' +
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
              '<span class="tname">الامتحان · ' + exMeta + ' سؤال<small>' + (st && st.best != null ? 'أحسن نتيجة ' + st.best + '/' + st.total : 'جاهز للبدء') + '</small></span>' +
              (st && st.best != null ? '<span class="chip done">خلصت</span>' : '<span class="chip ready">جاهز</span>') +
              '<a class="btn-green" href="#/s/' + sid + '/p/' + c.exam + '/exam">' + (st && st.best != null ? 'تاني' : 'ابدأ') + '</a></div>'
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
    var ch = null; (s.chapters || []).forEach(function (x) { if (x.exam === n) ch = x; });
    var lesson = null;
    if (!ch) { (s.chapters || []).forEach(function (x) { (x.parts || []).forEach(function (pt) { if (pt.exam === n) lesson = { title: pt.t, chapter: x.name }; }); }); }
    var h = '<div class="light">' + crumbs(s.name) + '<div class="lhead"><div class="lhi"><b>' + esc(ex.label || (ch ? ch.name : (lesson ? lesson.title : 'امتحان'))) + '</b>' +
      '<span>' + qs.length + ' سؤال · ' + (ex.minutes || 15) + ' دقيقة</span></div>' +
      (examPct(sid, ch || { exam: n }) > 0 ? ring(examPct(sid, ch || { exam: n }), 60, 5) : '') + '</div>';
    if (!qs.length) { app.innerHTML = h + '<div class="soon"><span>قريب</span></div></div>'; return; }
    var st = P(sid, n).exam;
    h += (st && st.best != null ? '<div class="exbar"><span>أحسن نتيجة</span><b>' + st.best + '/' + st.total + '</b></div>' : '') + '<div id="body"></div></div>';
    app.innerHTML = h;
    window.scrollTo(0, 0);
    var body = document.getElementById('body');
    body.innerHTML = '<div class="exintro"><div class="excard"><div class="exstats">' +
        '<div><b>' + qs.length + '</b><span>سؤال</span></div>' +
        '<div><b>' + (ex.minutes || 15) + '</b><span>دقيقة</span></div>' +
        '<div><b>' + (qs.length * 10) + '</b><span>نقطة</span></div>' +
      '</div></div></div><div class="nextbar"><button class="btn" id="start">ابدأ</button></div>';
    document.getElementById('start').addEventListener('click', function () { runExam(body, sid, n, prepQuestions(qs, ex), ex); });
  }

  function shuffleArr(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  /* امتحان التسميع: ترتيب الأسئلة والاختيارات بيتلخبط كل محاولة */
  function prepQuestions(qs, ex) {
    var list = qs.map(function (q) { return { q: q.q, e: q.e, o: q.o.slice(), c: q.c }; });
    /* كل امتحان على المنصة بيترتب من جديد كل محاولة: الأسئلة والاختيارات */

    list = list.map(function (q) {
      var idx = q.o.map(function (_, k) { return k; });
      idx = shuffleArr(idx);
      return { q: q.q, e: q.e, o: idx.map(function (k) { return q.o[k]; }), c: idx.indexOf(q.c) };
    });
    return shuffleArr(list);
  }

  function runExam(body, sid, n, qs, ex) {
    var total = qs.length, mins = ex.minutes || 15, i = 0, ans = new Array(total).fill(-1), left = mins * 60;
    var letters = ['أ', 'ب', 'ج', 'د', 'هـ', 'و', 'ز', 'ح', 'ط', 'ي'];
    body.innerHTML = '<div class="exam-hd"><span class="timer" id="tmrw"><span class="dot"></span><span id="tmr">' + fmtTime(left) + '</span></span>' +
      '<span class="qcnt"><b id="cntn">1</b> من ' + total + '</span></div>' +
      '<div class="qprog"><i id="qp" style="width:' + (100 / total).toFixed(2) + '%"></i></div>' +
      '<p class="qtext" id="qt"></p><div class="opts" id="op"></div>' +
      '<div class="nextbar"><button class="btn" id="nx">التالي</button></div>';
    examTimer = setInterval(function () {
      left--; var t = document.getElementById('tmr'); if (t) t.textContent = fmtTime(left);
      var w = document.getElementById('tmrw');
      if (w && left <= 60) w.classList.add('warn');
      if (left <= 0) { clearInterval(examTimer); examTimer = null; finish(); }
    }, 1000);

    function draw() {
      document.getElementById('cntn').textContent = (i + 1);
      document.getElementById('qp').style.width = Math.round((i + 1) / total * 100) + '%';
      document.getElementById('qt').innerHTML = qs[i].q;
      document.getElementById('op').innerHTML = qs[i].o.map(function (o, k) {
        return '<button class="opt' + (ans[i] === k ? ' sel' : '') + '" data-k="' + k + '"><span class="kbd">' + letters[k] + '</span><span>' + o + '</span></button>';
      }).join('');
      Array.prototype.forEach.call(document.querySelectorAll('.opt'), function (b) {
        b.addEventListener('click', function () { ans[i] = parseInt(b.getAttribute('data-k'), 10); draw(); });
      });
      document.getElementById('nx').textContent = i === total - 1 ? 'سلّم' : 'التالي';
    }
    document.getElementById('nx').addEventListener('click', function () {
      if (i < total - 1) { i++; draw(); return; }
      var miss = ans.filter(function (a) { return a < 0; }).length;
      if (miss && !confirm('فاضل ' + miss + ' سؤال. تسلّم؟')) return;
      clearInterval(examTimer); examTimer = null; finish();
    });
    draw();

    function finish() {
      var score = 0, wrong = [];
      qs.forEach(function (q, k) { if (ans[k] === q.c) score++; else wrong.push({ q: q, a: ans[k] }); });
      var p = P(sid, n);
      if (!p.exam || score > p.exam.best) p.exam = { best: score, total: total, at: new Date().toISOString() };
      else p.exam.at = new Date().toISOString();
      save();
      var hd = document.querySelector('.lhead'); if (hd) hd.style.display = 'none';
      var pct = Math.round(score / total * 100);
      var r = 74, c2 = 2 * Math.PI * r, off = c2 * (1 - pct / 100);
      var h = '<div class="res">' +
        '<div class="resring"><svg width="172" height="172" viewBox="0 0 172 172" aria-hidden="true">' +
          '<circle cx="86" cy="86" r="' + r + '" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="12"/>' +
          '<circle cx="86" cy="86" r="' + r + '" fill="none" stroke="url(#g1)" stroke-width="12" stroke-linecap="round" stroke-dasharray="' + c2.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '"/>' +
          '<defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd23f"/><stop offset="1" stop-color="#4bf7a1"/></linearGradient></defs>' +
        '</svg><div class="rt"><b>' + score + '/' + total + '</b><span>' + pct + '%</span></div></div>' +
        '<div class="resline">' + (pct >= 80 ? 'ممتاز، كمّل كده' : pct >= 50 ? 'كويس، راجع اللي غلط' : 'راجع الباب تاني') + '</div>' +
        '<div class="pts">★ +' + (score * 10) + ' نقطة</div>' +
      '</div>';
      if (wrong.length) {
        h += '<div class="revhead">راجع اللي غلط (' + wrong.length + ')</div>' + wrong.map(function (w, k) {
          return '<div class="rev"><p class="qq">' + (k + 1) + '. ' + w.q.q + '</p>' +
            (w.a != null && w.a >= 0 ? '<p class="why">اخترت: ' + w.q.o[w.a] + '</p>' : '<p class="why">سيبتها فاضية</p>') +
            '<p class="aa">الصح: ' + w.q.o[w.q.c] + '</p>' + (w.q.e ? '<p class="why">' + w.q.e + '</p>' : '') + '</div>';
        }).join('');
      }
      body.innerHTML = h;
      var bar = document.createElement('div');
      bar.className = 'nextbar';
      bar.innerHTML = '<button class="btn" id="code">كود التسليم</button>';
      body.appendChild(bar);
      document.getElementById('code').addEventListener('click', function () {
        var code = makeCode(sid, n, score, total);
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
    route();
    askPhone();
  }, function () {
    DB = {};
    route();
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
})();
