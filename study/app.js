/* منصة علوه — ترحيب ← لوحة ← فصول ← فصل ← امتحان */
(function () {
  'use strict';
  var KEY = 'alowa.study.v6', AKEY = 'alowa.auth';
  var DB = {};
  try { DB = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { DB = {}; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch (e) {} }
  function authed() { try { return localStorage.getItem(AKEY) === '1'; } catch (e) { return false; } }
  function setAuth(v) { try { v ? localStorage.setItem(AKEY, '1') : localStorage.removeItem(AKEY); } catch (e) {} }
  var STUDENT = 'AH-2027';
  function S(sid) { if (!DB[sid]) DB[sid] = {}; return DB[sid]; }
  function P(sid, n) { var s = S(sid); if (!s['p' + n]) s['p' + n] = {}; return s['p' + n]; }
  function subj(id) { return (window.SUBJECTS || []).filter(function (s) { return s.id === id; })[0]; }
  function content(sid, n) { return (window.CONTENT && window.CONTENT[sid] && window.CONTENT[sid][n]) || null; }
  function part(sid, n) { var s = subj(sid); if (!s) return null; return (s.parts || []).filter(function (p) { return p.n === n; })[0]; }
  function chap(sid, n) { var s = subj(sid); if (!s) return null; return (s.chapters || []).filter(function (c) { return c.n === n; })[0]; }
  function points() {
    var n = 0;
    Object.keys(DB).forEach(function (sid) { Object.keys(DB[sid]).forEach(function (k) { var p = DB[sid][k]; if (p.exam && p.exam.best != null) n += p.exam.best * 10; }); });
    return n;
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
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
  /* ===== دعم المنصة: رقم واحد في مكان واحد، غيّره من هنا وبس ===== */
  var SUPPORT_NUMBER = '16507537943';
  var WA = 'https://wa.me/' + SUPPORT_NUMBER;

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
    chat: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.2 14.8l-.4-.2-2.6.7.7-2.5-.2-.4A8 8 0 0 1 12 4zm-3.3 4c-.2 0-.5.1-.7.3-.3.3-.9.9-.9 2s.8 2.2.9 2.4c.1.2 1.6 2.6 4 3.5 2 .8 2.4.7 2.8.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2 0-.1-.2-.2-.4-.3l-1.4-.7c-.2-.1-.4-.1-.5.1l-.6.8c-.1.2-.3.2-.5.1-.2-.1-.9-.3-1.7-1-.6-.6-1-1.2-1.1-1.4-.1-.2 0-.3.1-.4l.4-.5c.1-.2.1-.3 0-.5l-.6-1.5c-.2-.4-.3-.4-.5-.4z"/></svg>'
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
    var chs = s.chapters || [], done = 0, exams = 0;
    chs.forEach(function (c) { if (c.exam != null && content(s.id, c.exam)) exams++; if (examPct(s.id, c) > 0 || (c.exam != null && P(s.id, c.exam).exam && P(s.id, c.exam).exam.best != null)) done++; });
    return { total: chs.length, done: done, exams: exams };
  }
  function allStats() {
    var total = 0, done = 0, exams = 0, videos = 0, best = 0;
    (window.SUBJECTS || []).forEach(function (s) {
      var st = subjStats(s); total += st.total; done += st.done; exams += st.exams;
      (s.chapters || []).forEach(function (c) {
        videos += (c.parts || []).length;
        if (c.exam != null) { var e = P(s.id, c.exam).exam; if (e && e.best != null && e.total) best = Math.max(best, Math.round(e.best / e.total * 100)); }
      });
    });
    return { total: total, done: done, exams: exams, videos: videos, best: best, subjects: (window.SUBJECTS || []).length };
  }

  document.documentElement.setAttribute('data-build', 'v18');
  var app = document.getElementById('app');
  var examTimer = null;
  function go(h) { location.hash = h; }
  function setTheme(c) { document.body.className = c; document.documentElement.setAttribute('data-theme', c); }
  window.addEventListener('hashchange', route);

  function route() { routeInner(); mountSupport(); }

  /* ---------- زر الدعم الفني في آخر كل صفحة ---------- */
  function supportWhere() {
    var seg = (location.hash || '#/').replace(/^#/, '').split('/').filter(Boolean);
    var page = 'الصفحة الرئيسية', lesson = '—';
    if (seg[0] === 'login') page = 'تسجيل الدخول';
    else if (seg[0] === 'home') page = 'لوحتي';
    else if (seg[0] === 'subjects') page = 'المواد';
    else if (seg[0] === 'soon') page = 'صفحة قريبًا';
    else if (seg[0] === 's' && seg[1]) {
      var s = subj(seg[1]);
      if (s) {
        page = s.name;
        if (seg[2] === 'c' && seg[3]) {
          var c = chap(seg[1], parseInt(seg[3], 10));
          if (c) page = s.name + ' › ' + c.name;
        } else if (seg[2] === 'p' && seg[3]) {
          var k = parseInt(seg[3], 10), chn = null, lsn = null;
          (s.chapters || []).forEach(function (x) {
            if (x.exam === k) chn = x.name;
            (x.parts || []).forEach(function (pt) { if (pt.exam === k) lsn = pt.t; });
          });
          if (chn) lesson = 'امتحان ' + chn;
          else if (lsn) lesson = 'امتحان الدرس: ' + lsn;
          else lesson = 'امتحان';
        }
      }
    }
    return { page: page, lesson: lesson };
  }
  function supportHref() {
    var w = supportWhere();
    var msg = 'السلام عليكم، محتاج مساعدة في المنصة.\n'
      + 'الصفحة: ' + w.page + '\n'
      + 'الدرس: ' + w.lesson + '\n\n'
      + 'المشكلة: ';
    return WA + '?text=' + encodeURIComponent(msg);
  }
  function mountSupport() {
    var old = document.getElementById('sup');
    if (old) old.parentNode.removeChild(old);
    var a = document.createElement('a');
    a.id = 'sup';
    a.className = 'sup';
    a.href = supportHref();
    a.target = '_blank';
    a.rel = 'noopener';
    a.innerHTML = IC.chat + '<span>الدعم الفني</span>';
    document.body.appendChild(a);
  }

  function routeInner() {
    if (examTimer) { clearInterval(examTimer); examTimer = null; }
    if (/[?&]k=2027/.test(location.search)) setAuth(true);
    setTheme('');
    var seg = (location.hash || '#/').replace(/^#/, '').split('/').filter(Boolean);
    if (!seg.length) { if (authed()) { go('#/home'); return; } return renderLanding(); }
    if (seg[0] === 'login') return renderLogin();
    if (!authed()) { go('#/'); return; }
    if (seg[0] === 'home') return renderDash();
    if (seg[0] === 'subjects') return renderSubjects();
    if (seg[0] === 'soon') return renderSoon(seg[1] || '');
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
        '<div class="brand"><span class="mark">ع</span><span>منصة على احمد صلاح</span></div>' +
        '<div class="land-in">' +
          '<span class="kicker">تالتة ثانوي · ' + st.subjects + ' مواد · ' + st.total + ' فصل</span>' +
          '<img class="land-photo" src="img/ali.jpg" alt="على احمد صلاح" width="630" height="786">' +
          '<h1>منصة <em>على احمد صلاح</em></h1>' +
          '<p class="land-sub">مرحباً بك. تالتة ثانوي: امتحان بعد كل فصل، ودرجتك على طول.</p>' +
          '<div class="feat">' +
            '<div class="fc"><span class="fi">' + IC.book + '</span><span><b>المنهج كامل</b><span>' + st.total + ' فصل بالترتيب</span></span></div>' +
            '<div class="fc"><span class="fi">' + IC.chart + '</span><span><b>متابعة مستمرة</b><span>امتحان بعد كل فصل</span></span></div>' +
            '<div class="fc"><span class="fi">' + IC.medal + '</span><span><b>نتائج مميزة</b><span>درجة وكود تسليم</span></span></div>' +
          '</div>' +
          '<a class="btn-yellow" href="#/login">سجل دخولك</a>' +
          '<a class="btn-outline" href="#/login">ابدأ الآن</a>' +
        '</div>' +
        '<div class="landstats">' +
          '<div><b>' + st.total + '</b><span>فصل</span></div>' +
          '<div><b>' + st.exams + '</b><span>امتحان</span></div>' +
          '<div><b>' + st.subjects + '</b><span>مواد</span></div>' +
        '</div>' +
      '</div>';
    window.scrollTo(0, 0);
  }

  function renderLogin() {
    setTheme('theme-landing');
    app.innerHTML =
      '<div class="land"><div class="glow g1"></div><div class="glow g2"></div>' +
        '<div class="brand"><span class="mark">ع</span><span>منصة على احمد صلاح</span></div>' +
        '<div class="land-in login">' +
        '<h1>ادخل بالكود</h1>' +
        '<input id="code" class="codein" inputmode="text" autocomplete="off" placeholder="الكود">' +
        '<button class="btn-yellow" id="go">دخول</button>' +
        '<p class="hint">الكود بيوصلك من المستر.</p>' +
      '</div></div>';
    var f = function () {
      var v = (document.getElementById('code').value || '').trim().toUpperCase().replace(/\s+/g, '');
      if (v === '2027' || v === 'AH-2027' || v === 'AH2027') { setAuth(true); go('#/home'); }
      else toast('الكود غلط');
    };
    document.getElementById('go').addEventListener('click', f);
    document.getElementById('code').addEventListener('keydown', function (e) { if (e.key === 'Enter') f(); });
    window.scrollTo(0, 0);
  }

  /* ---------- ٢ لوحة الطالب ---------- */
  function renderDash() {
    setTheme('theme-dash');
    var st = allStats();
    app.innerHTML = '<div class="dash">' +
      '<div class="strip"><span class="strip-brand"><span class="mark">ع</span>علوه</span><button class="ic" id="out" aria-label="خروج">⎋</button></div>' +
      '<h1 class="dash-h">مرحباً بك من جديد<br><span class="cy">علوه</span></h1>' +
      '<div class="achievements">' +
        '<div class="ach"><span class="spark">★</span><b>' + points() + '</b><span>نقاطك</span></div>' +
        '<div class="ach"><b>' + st.done + '/' + st.total + '</b><span>فصول خلصتها</span></div>' +
        '<div class="ach"><b>' + st.best + '%</b><span>أفضل نتيجة</span></div>' +
      '</div>' +
      '<a class="pill-grey" href="#/subjects">' + IC.book + ' الدخول للمحاضرات الآن</a>' +
      '<div class="dcode"><span>كود الطالب داخل المنصة</span><b>' + STUDENT + '</b></div>' +
      '<nav class="dmenu">' +
        '<a class="drow" href="#/subjects"><span class="di">' + IC.book + '</span>الدروس والمحاضرات<i class="chev">‹</i></a>' +
        '<a class="drow" href="#/soon/interactive"><span class="di">' + IC.spark + '</span>المحتوى التفاعلي<i class="chev">‹</i></a>' +
        '<a class="drow" href="#/soon/notes"><span class="di">' + IC.bell + '</span>خلي بالك<i class="chev">‹</i></a>' +
        '<a class="drow" href="#/soon/me"><span class="di">' + IC.user + '</span>خاص بي<i class="chev">‹</i></a>' +
        '<a class="drow" href="#/soon/subs"><span class="di">' + IC.card + '</span>اشتراكاتي<i class="chev">‹</i></a>' +
      '</nav>' +
      '<button class="btn-red" id="out2">تسجيل خروج</button>' +
    '</div>';
    var out = function () { setAuth(false); go('#/'); };
    document.getElementById('out').addEventListener('click', out);
    document.getElementById('out2').addEventListener('click', out);
    window.scrollTo(0, 0);
  }

  function renderSoon(what) {
    setTheme('theme-dash');
    var names = { interactive: 'المحتوى التفاعلي', notes: 'خلي بالك', me: 'خاص بي', subs: 'اشتراكاتي', feedback: 'شاركنا رأيك' };
    app.innerHTML = '<div class="dash"><div class="strip"><a class="ic" href="#/home">‹</a><span class="strip-brand">' + esc(names[what] || '') + '</span></div>' +
      '<div class="soon"><span>قريب</span></div></div>';
    window.scrollTo(0, 0);
  }

  /* ---------- ٣ المواد ---------- */
  function crumbs(tail) {
    return '<div class="crumbs"><a href="#/home">الرئيسية</a><i>/</i><a href="#/subjects">دروس</a>' + (tail ? '<i>/</i><span>' + esc(tail) + '</span>' : '') + '</div>';
  }

  function renderSubjects() {
    setTheme('theme-light');
    var h = '<div class="light">' + crumbs('') + '<div class="cards">';
    (window.SUBJECTS || []).forEach(function (s) {
      var st = subjStats(s), pct = st.total ? Math.round(st.done / st.total * 100) : 0;
      h += '<a class="subj" href="#/s/' + s.id + '"><span class="si">' + esc(s.name.slice(0, 2)) + '</span>' +
        '<span style="flex:1;min-width:0"><b>' + esc(s.name) + '</b><span>' + (s.teacher ? esc(s.teacher) + ' · ' : '') + st.total + ' فصل · ' + st.exams + ' امتحان</span></span>' +
        '<span class="sprog">' + ring(pct, 42, 4, 'light-r', '#efeafb') + '</span><i>‹</i></a>';
    });
    h += '</div></div>';
    app.innerHTML = h;
    window.scrollTo(0, 0);
  }

  /* ---------- أدوات الفيديوهات ---------- */
  function plist(p) { return (p.files && p.files.length) ? p.files : (p.file ? [p.file] : []); }
  function vlistHTML(parts, sid) {
    var h = '<div class="vlist">';
    (parts || []).forEach(function (p) {
      if (!p.file && !p.vid && !plist(p).length) {
        h += '<div class="vpart vsoon"><span class="vthumb vfile"><span class="vp"></span></span>' +
          '<span class="vinfo"><span class="vname">' + esc(p.t) + '</span><span class="vmeta">' + (p.dur ? '\u23f1 ' + esc(p.dur) : '\u0628\u064a\u062a\u062c\u0647\u0632') + '</span></span>' +
          '<span class="chip">\u0642\u0631\u064a\u0628\u064b\u0627</span></div>';
        return;
      }
      var th = (p.file || plist(p).length)
        ? (p.poster
            ? '<span class="vthumb"><img src="' + esc(p.poster) + '" alt="" loading="lazy" width="86" height="52"><span class="vp">' + IC.play + '</span></span>'
            : '<span class="vthumb vfile"><span class="vp">' + IC.play + '</span></span>')
        : '<span class="vthumb"><img src="https://i.ytimg.com/vi/' + esc(p.vid) + '/mqdefault.jpg" alt="" loading="lazy" width="86" height="52"><span class="vp">' + IC.play + '</span></span>';
      var btn = (p.file || plist(p).length)
        ? '<button class="btn-blue" data-files="' + esc(plist(p).join('|')) + '" data-poster="' + esc(p.poster || '') + '" data-start="' + (p.start || 0) + '">\u0645\u0634\u0627\u0647\u062f\u0629</button>'
        : '<button class="btn-blue" data-vid="' + esc(p.vid) + '" data-start="' + (p.start || 0) + '">\u0645\u0634\u0627\u0647\u062f\u0629</button>';
      h += '<div class="vpart">' + th +
        '<span class="vinfo"><span class="vname">' + esc(p.t) + '</span><span class="vmeta">' + (p.dur ? '\u23f1 ' + esc(p.dur) : '') + '</span></span>' +
        btn + '</div>';
      if (p.exam != null && sid && content(sid, p.exam)) {
        var pc = content(sid, p.exam).exam || {}, pq = (pc.questions || []).length, pst = P(sid, p.exam).exam;
        if (pq) {
          h += '<a class="task" href="#/s/' + sid + '/p/' + p.exam + '/exam">' +
            '<span class="ti">' + IC.exam + '</span>' +
            '<span class="tname">\u0627\u0645\u062a\u062d\u0627\u0646 \u0627\u0644\u062f\u0631\u0633<small>' + pq + ' \u0633\u0624\u0627\u0644' + (pst && pst.best != null ? ' \u00b7 \u062f\u0631\u062c\u062a\u0643 ' + pst.best + '/' + pst.total : '') + '</small></span>' +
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
        w.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });
  }

  /* ---------- ٤ قايمة الفصول ---------- */
  function renderChapters(sid) {
    var s = subj(sid); if (!s) return renderSubjects();
    setTheme('theme-light');
    var sst = subjStats(s), spct = sst.total ? Math.round(sst.done / sst.total * 100) : 0;
    var h = '<div class="light">' + crumbs(s.name) +
      '<div class="lhead"><div class="lhi"><b>' + esc(s.name) + '</b>' +
        '<span>' + (s.teacher ? esc(s.teacher) + ' · ' : '') + sst.total + ' فصل · ' + sst.exams + ' امتحان</span></div>' +
        (spct > 0 ? ring(spct, 58, 5) : '<span class="badge-hero">' + sst.total + ' فصل</span>') + '</div>' +
      '<div class="cards">';
    (s.chapters || []).forEach(function (c) {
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
          (first ? '<span class="badge">' + esc(c.vlabel || ((c.parts || []).filter(function (p) { return p.file || p.vid || plist(p).length; }).length + ' فيديو')) + '</span>' : '<span class="badge grey">\u0627\u0644\u0641\u064a\u062f\u064a\u0648 \u0642\u0631\u064a\u0628\u064b\u0627</span>') +
          (exq ? '<span class="badge' + (first ? ' grey' : '') + '">امتحان · ' + exq + ' سؤال</span>' : '<span class="badge grey">امتحان قريبًا</span>') +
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
    window.scrollTo(0, 0);
  }

  /* ---------- ٥ الفصل ---------- */
  function renderChapter(sid, n) {
    var s = subj(sid), c = chap(sid, n);
    if (!s || !c) return renderChapters(sid);
    setTheme('theme-light');
    var ex = c.exam != null ? content(sid, c.exam) : null;
    var exMeta = ex ? ((ex.exam || {}).questions || []).length : 0;
    var st = c.exam != null ? P(sid, c.exam).exam : null;
    var pct = examPct(sid, c);
    var parts = c.parts || [], total = parts.length;
    var chip = total ? '<span class="badge-hero">' + total + ' فيديو</span>' : (exMeta ? '<span class="badge-hero">' + exMeta + ' سؤال</span>' : '');
    var h = '<div class="light">' + crumbs(s.name) +
      '<div class="lhead"><div class="lhi"><b>' + esc(c.name) + '</b>' +
        ((c.teacher || s.teacher) ? '<span>' + esc(c.teacher || s.teacher) + (c.year ? ' · ' + esc(c.year) : '') + '</span>' : '') + '</div>' +
        (pct > 0 ? ring(pct, 60, 5) : chip) + '</div>';
    if (total) {
      h += '<h2 class="sec-t">الفيديوهات (' + total + ')</h2>' +
        (c.vsrc ? '<div class="srcnote">' + esc(c.vsrc) + '</div>' : '') +
        vlistHTML(parts, sid) + '<div class="vwrap"></div>';
    }
    if (!total) {
      h += '<div class="task"><span class="ti">' + IC.video + '</span><span class="tname">\u0627\u0644\u0641\u064a\u062f\u064a\u0648 \u0644\u0633\u0647 \u0645\u0634 \u0645\u062a\u0627\u062d<small>\u0628\u064a\u062a\u062c\u0647\u0632 \u0648\u0647\u064a\u0646\u0632\u0644 \u0647\u0646\u0627 \u0623\u0648\u0644 \u0645\u0627 \u064a\u062e\u0644\u0635</small></span></div>';
    }
    if (c.pdf) {
      h += '<a class="pdfrow" href="' + esc(c.pdf.url) + '" target="_blank" rel="noopener">' +
        '<span class="pi">PDF</span><span class="pn">' + esc(c.pdf.t) + '</span><span class="pa">تحميل</span></a>';
    }
    h += '<h2 class="sec-t">المهام المطلوبة</h2>' +
      (ex ? '<div class="task"><span class="ti">' + IC.exam + '</span>' +
              '<span class="tname">الامتحان · ' + exMeta + ' سؤال<small>' + (st && st.best != null ? 'أحسن نتيجة ' + st.best + '/' + st.total : 'جاهز للبدء') + '</small></span>' +
              (st && st.best != null ? '<span class="chip done">خلصت</span>' : '<span class="chip ready">جاهز</span>') +
              '<a class="btn-green" href="#/s/' + sid + '/p/' + c.exam + '/exam">' + (st && st.best != null ? 'تاني' : 'ابدأ') + '</a></div>'
           : '<div class="task"><span class="ti">' + IC.exam + '</span><span class="tname">لا يوجد الآن<small>امتحان قريبًا</small></span></div>') +
      '<a class="feedback" href="#/soon/feedback">شاركنا رأيك في هذا الدرس</a>' +
      '</div>';
    app.innerHTML = h;
    wirePlayers();
    window.scrollTo(0, 0);
  }

  /* ---------- امتحان ---------- */
  function renderExam(sid, n) {
    var s = subj(sid), c = content(sid, n), p = part(sid, n);
    if (!s || !c) return renderChapters(sid);
    setTheme('theme-exam');
    var ex = c.exam || {}, qs = ex.questions || [];
    var ch = null; (s.chapters || []).forEach(function (x) { if (x.exam === n) ch = x; });
    var lesson = null;
    if (!ch) { (s.chapters || []).forEach(function (x) { (x.parts || []).forEach(function (pt) { if (pt.exam === n) lesson = { title: pt.t, chapter: x.name }; }); }); }
    var h = '<div class="light">' + crumbs(s.name) + '<div class="lhead"><div class="lhi"><b>' + esc(ch ? ch.name : (lesson ? lesson.title : 'امتحان')) + '</b>' +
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
    document.getElementById('start').addEventListener('click', function () { runExam(body, sid, n, qs, ex); });
  }

  function runExam(body, sid, n, qs, ex) {
    var total = qs.length, mins = ex.minutes || 15, i = 0, ans = new Array(total).fill(-1), left = mins * 60;
    var letters = ['أ', 'ب', 'ج', 'د', 'هـ'];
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
        '<div class="resline">' + (pct >= 80 ? 'ممتاز، كمّل كده' : pct >= 50 ? 'كويس، راجع اللي غلط' : 'راجع الفصل تاني') + '</div>' +
        '<div class="pts">★ +' + (score * 10) + ' نقطة</div>' +
      '</div>';
      if (wrong.length) {
        h += '<div class="revhead">راجع الإجابات (' + wrong.length + ')</div>' + wrong.map(function (w, k) {
          return '<div class="rev"><p class="qq">' + (k + 1) + '. ' + w.q.q + '</p>' +
            '<p class="aa">' + w.q.o[w.q.c] + '</p>' + (w.q.e ? '<p class="why">' + w.q.e + '</p>' : '') + '</div>';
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
  route();
})();
