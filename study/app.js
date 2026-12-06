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
  var WA = 'https://wa.me/201226585929';

  document.documentElement.setAttribute('data-build','v12');
  var app = document.getElementById('app');
  var examTimer = null;
  function go(h) { location.hash = h; }
  window.addEventListener('hashchange', route);

  function route() {
    if (examTimer) { clearInterval(examTimer); examTimer = null; }
    if (/[?&]k=2027/.test(location.search)) setAuth(true);
    document.body.className = '';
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
    document.body.className = 'theme-landing';
    app.innerHTML =
      '<div class="land">' +
        '<a class="burger" href="#/login" aria-label="القائمة">☰</a>' +
        '<div class="land-in">' +
          '<h1>مرحباً بك في منصة <span>علوه</span></h1>' +
          '<p class="land-sub">منصة تالتة ثانوي: شرح كل فصل، امتحان بعد كل فصل، ودرجتك على طول.</p>' +
          '<div class="feat">' +
            '<div class="fc"><b>شرح مبسط</b><span>فصل واحد فيديو</span></div>' +
            '<div class="fc"><b>متابعة مستمرة</b><span>امتحان بعد كل فصل</span></div>' +
            '<div class="fc"><b>نتائج مميزة</b><span>درجة وكود تسليم</span></div>' +
          '</div>' +
          '<a class="btn-yellow" href="#/login">سجل دخولك</a>' +
          '<a class="btn-outline" href="#/login">ابدأ الآن</a>' +
        '</div>' +
        '<a class="wa" href="' + WA + '" aria-label="واتساب">✆</a>' +
      '</div>';
    window.scrollTo(0, 0);
  }

  function renderLogin() {
    document.body.className = 'theme-landing';
    app.innerHTML =
      '<div class="land"><div class="land-in login">' +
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
    document.body.className = 'theme-dash';
    app.innerHTML = '<div class="dash">' +
      '<div class="strip"><span class="strip-brand">علوه</span><button class="ic" id="out" aria-label="خروج">⎋</button></div>' +
      '<h1 class="dash-h">مرحباً بك من جديد<br><span class="cy">علوه</span></h1>' +
      '<a class="pill-grey" href="#/subjects">الدخول للمحاضرات الآن</a>' +
      '<div class="dcode"><span>كود الطالب داخل المنصة</span><b>' + STUDENT + '</b></div>' +
      '<div class="dcode"><span>نقاطك</span><b>' + points() + '</b></div>' +
      '<nav class="dmenu">' +
        '<a class="drow" href="#/subjects">الدروس والمحاضرات</a>' +
        '<a class="drow" href="#/soon/interactive">المحتوى التفاعلي</a>' +
        '<a class="drow" href="#/soon/notes">خلي بالك</a>' +
        '<a class="drow" href="#/soon/me">خاص بي</a>' +
        '<a class="drow" href="#/soon/subs">اشتراكاتي</a>' +
      '</nav>' +
      '<button class="btn-red" id="out2">تسجيل خروج</button>' +
    '</div>';
    var out = function () { setAuth(false); go('#/'); };
    document.getElementById('out').addEventListener('click', out);
    document.getElementById('out2').addEventListener('click', out);
    window.scrollTo(0, 0);
  }

  function renderSoon(what) {
    document.body.className = 'theme-dash';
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
    document.body.className = 'theme-light';
    var h = '<div class="light">' + crumbs('') + '<div class="cards">';
    (window.SUBJECTS || []).forEach(function (s) {
      var vids = 0; (s.chapters || []).forEach(function (c) { vids += (c.parts || []).length; });
      h += '<a class="subj" href="#/s/' + s.id + '"><b>' + esc(s.name) + '</b><span>' + esc(s.teacher) + ' · ' + vids + ' فيديو</span><i>‹</i></a>';
    });
    h += '</div></div>';
    app.innerHTML = h;
    window.scrollTo(0, 0);
  }

  /* ---------- ٤ قايمة الفصول ---------- */
  function renderChapters(sid) {
    var s = subj(sid); if (!s) return renderSubjects();
    document.body.className = 'theme-light';
    var h = '<div class="light">' + crumbs(s.name) + '<div class="cards">';
    (s.chapters || []).forEach(function (c) {
      var first = (c.parts || [])[0];
      var st = c.exam != null ? P(sid, c.exam).exam : null;
      if (!first) {
        h += '<div class="lec empty-ch"><div class="lec-hd"><span class="lec-n">' + c.n + '</span><span class="lec-t">' + esc(c.name) + '</span></div>' +
          '<div class="lec-meta"><span class="badge grey">لا يوجد فيديو بعد</span>' + (c.unsure ? '<span class="clock">اسم الفصل محتاج تأكيد</span>' : '') + '</div></div>';
        return;
      }
      h += '<a class="lec" href="#/s/' + sid + '/c/' + c.n + '">' +
        '<div class="lec-hd"><span class="lec-n">' + c.n + '</span><span class="lec-t">' + esc(c.name) + '</span></div>' +
        '<div class="lec-meta"><span class="badge">' + (c.parts.length > 1 ? c.parts.length + ' مقاطع' : 'فيديو واحد') + '</span>' +
          (st && st.best != null ? '<span class="clock ok">درجتك ' + st.best + '/' + st.total + '</span>' : '') +
          (c.unsure ? '<span class="clock">اسم الفصل محتاج تأكيد</span>' : '') +
          (c.teacher ? '<span class="clock">' + esc(c.teacher) + (c.year ? ' · ' + esc(c.year) : '') + '</span>' : '') +
        '</div>' +
        '<div class="lec-th"><img src="https://i.ytimg.com/vi/' + esc(first.vid) + '/mqdefault.jpg" alt="" loading="lazy" width="320" height="180">' +
          '<div class="lec-ov"><b>محتوى الفصل</b><ul>' + c.parts.slice(0, 3).map(function (p) { return '<li>' + esc(p.t) + '</li>'; }).join('') +
          (c.parts.length > 3 ? '<li>و' + (c.parts.length - 3) + ' كمان</li>' : '') + '</ul></div>' +
        '</div></a>';
    });
    h += '</div></div>';
    app.innerHTML = h;
    window.scrollTo(0, 0);
  }

  /* ---------- ٥ الفصل ---------- */
  function renderChapter(sid, n) {
    var s = subj(sid), c = chap(sid, n);
    if (!s || !c) return renderChapters(sid);
    document.body.className = 'theme-light';
    var ex = c.exam != null ? content(sid, c.exam) : null;
    var exMeta = ex ? ((ex.exam || {}).questions || []).length : 0;
    var st = c.exam != null ? P(sid, c.exam).exam : null;
    var total = c.parts.length;
    var h = '<div class="light">' + crumbs(s.name) +
      '<div class="lhead"><b>' + esc(c.name) + '</b><span>' + esc(c.teacher || s.teacher) + (c.year ? ' · ' + esc(c.year) : '') + ' · ' + total + ' فيديو</span></div>' +
      '<h2 class="sec-t">الفيديوهات (' + total + ')</h2>';
    if (!total) {
      h += '<div class="vpart"><span class="vmeta">لا يوجد فيديو لهذا الفصل بعد</span><span class="chip grey">مقفل</span></div>';
    } else {
      c.parts.forEach(function (p, i) {
        h += '<div class="vpart"><span class="play">▶</span><span class="vname">' + esc(p.t) + '</span>' +
          (p.dur ? '<span class="vmeta">⏱ ' + esc(p.dur) + '</span>' : '') +
          '<span class="open">مفتوح</span>' +
          '<button class="btn-blue" data-vid="' + esc(p.vid) + '">مشاهدة</button></div>';
      });
      h += '<div id="vwrap"></div>';
    }
    h += '<h2 class="sec-t">المهام المطلوبة</h2>' +
      (ex ? '<div class="task"><span class="tname">الامتحان · ' + exMeta + ' سؤال</span>' +
              (st && st.best != null ? '<span class="chip done">خلصت ' + st.best + '/' + st.total + '</span>' : '<span class="chip ready">جاهز للبدء</span>') +
              '<a class="btn-green" href="#/s/' + sid + '/p/' + c.exam + '/exam">' + (st && st.best != null ? 'تاني' : 'ابدأ') + '</a></div>'
           : '<div class="task"><span class="tname">لا يوجد الآن</span><span class="chip grey">مقفل</span></div>') +
      '<a class="feedback" href="#/soon/feedback">شاركنا رأيك في هذا الدرس</a>' +
      '</div>';
    app.innerHTML = h;
    Array.prototype.forEach.call(document.querySelectorAll('.btn-blue'), function (b) {
      b.addEventListener('click', function () {
        var vid = b.getAttribute('data-vid'), w = document.getElementById('vwrap');
        w.innerHTML = '<div class="player"><iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(vid) + '?rel=0&modestbranding=1&playsinline=1&autoplay=1" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>';
        w.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });
    window.scrollTo(0, 0);
  }

  /* ---------- امتحان ---------- */
  function renderExam(sid, n) {
    var s = subj(sid), c = content(sid, n), p = part(sid, n);
    if (!s || !c) return renderChapters(sid);
    document.body.className = 'theme-light';
    var ex = c.exam || {}, qs = ex.questions || [];
    var ch = null; (s.chapters || []).forEach(function (x) { if (x.exam === n) ch = x; });
    var h = '<div class="light">' + crumbs(s.name) + '<div class="lhead"><b>' + esc(ch ? ch.name : 'امتحان') + '</b><span>' + qs.length + ' سؤال · ' + (ex.minutes || 15) + ' دقيقة</span></div>';
    if (!qs.length) { app.innerHTML = h + '<div class="soon"><span>قريب</span></div></div>'; return; }
    var st = P(sid, n).exam;
    h += (st && st.best != null ? '<div class="exbar"><span>أحسن نتيجة</span><b>' + st.best + '/' + st.total + '</b></div>' : '') + '<div id="body"></div></div>';
    app.innerHTML = h;
    window.scrollTo(0, 0);
    var body = document.getElementById('body');
    body.innerHTML = '<div class="nextbar"><button class="btn" id="start">ابدأ</button></div>';
    document.getElementById('start').addEventListener('click', function () { runExam(body, sid, n, qs, ex); });
  }

  function runExam(body, sid, n, qs, ex) {
    var total = qs.length, mins = ex.minutes || 15, i = 0, ans = new Array(total).fill(-1), left = mins * 60;
    body.innerHTML = '<div class="exam-hd"><span id="tmr">' + fmtTime(left) + '</span><span id="cnt">1 من ' + total + '</span></div>' +
      '<p class="qtext" id="qt"></p><div class="opts" id="op"></div>' +
      '<div class="nextbar"><button class="btn" id="nx">التالي</button></div>';
    examTimer = setInterval(function () {
      left--; var t = document.getElementById('tmr'); if (t) t.textContent = fmtTime(left);
      if (left <= 0) { clearInterval(examTimer); examTimer = null; finish(); }
    }, 1000);

    function draw() {
      document.getElementById('cnt').textContent = (i + 1) + ' من ' + total;
      document.getElementById('qt').innerHTML = qs[i].q;
      document.getElementById('op').innerHTML = qs[i].o.map(function (o, k) {
        return '<button class="opt' + (ans[i] === k ? ' sel' : '') + '" data-k="' + k + '">' + o + '</button>';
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
      var pct = Math.round(score / total * 100);
      var h = '<div class="score"><b>' + score + '/' + total + '</b><span>' + pct + '%</span></div>';
      if (wrong.length) {
        h += wrong.map(function (w, k) {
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
