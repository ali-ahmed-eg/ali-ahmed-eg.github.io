/* منصة علوه — شاشات: ترحيب ← لوحة ← دروس ← محاضرة ← امتحان */
(function () {
  'use strict';
  var KEY = 'alowa.study.v5', AKEY = 'alowa.auth';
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
  function track(s) { return (s.tracks || [])[0] || null; }
  function video(sid, vid) { var t = track(subj(sid) || {}); if (!t) return null; return (t.videos || []).filter(function (v) { return v.id === vid; })[0] || null; }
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
    if (!authed() && seg[0] !== 's') { go('#/'); return; }
    if (seg[0] === 'home') return renderDash();
    if (seg[0] === 'subjects') return renderSubjects();
    if (seg[0] === 'soon') return renderSoon(seg[1] || '');
    if (seg[0] === 's' && seg[1]) {
      if (seg[2] === 'v' && seg[3]) return renderLecture(seg[1], seg[3]);
      if (seg[2] === 'p' && seg[3] && seg[4] === 'exam') return renderExam(seg[1], parseInt(seg[3], 10));
      return renderLectures(seg[1]);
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
          '<p class="land-sub">منصة تالتة ثانوي: شرح، امتحان بعد كل محاضرة، ودرجتك على طول.</p>' +
          '<div class="feat">' +
            '<div class="fc"><b>شرح مبسط</b><span>كل محاضرة فيديو</span></div>' +
            '<div class="fc"><b>متابعة مستمرة</b><span>امتحان بعد كل محاضرة</span></div>' +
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
    var h = '<div class="dash">' +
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
    app.innerHTML = h;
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
    var h = '<div class="light">' + crumbs('');
    h += '<div class="cards">';
    (window.SUBJECTS || []).forEach(function (s) {
      var t = track(s);
      h += '<a class="subj" href="#/s/' + s.id + '"><b>' + esc(s.name) + '</b><span>' + esc(t ? t.teacher : '') + '</span><i>‹</i></a>';
    });
    h += '</div></div>';
    app.innerHTML = h;
    window.scrollTo(0, 0);
  }

  /* ---------- ٤ قايمة المحاضرات ---------- */
  function renderLectures(sid) {
    var s = subj(sid); if (!s) return renderSubjects();
    document.body.className = 'theme-light';
    var t = track(s);
    var h = '<div class="light">' + crumbs(s.name) + '<div class="cards">';
    (t ? t.videos : []).forEach(function (v, i) {
      var st = v.exam != null ? P(sid, v.exam).exam : null;
      h += '<a class="lec" href="#/s/' + sid + '/v/' + esc(v.id) + '">' +
        '<div class="lec-hd"><span class="lec-n">' + (i + 1) + '</span><span class="lec-t">' + esc(v.title || v.lesson) + '</span></div>' +
        '<div class="lec-meta"><span class="badge">المحاضرة</span>' +
          (v.dur ? '<span class="clock">⏱ ' + esc(v.dur) + '</span>' : '') +
          (st && st.best != null ? '<span class="clock ok">درجتك ' + st.best + '/' + st.total + '</span>' : '') +
        '</div>' +
        '<div class="lec-th"><img src="https://i.ytimg.com/vi/' + esc(v.id) + '/mqdefault.jpg" alt="" loading="lazy" width="320" height="180">' +
          '<div class="lec-ov"><b>محتوى المحاضرة</b><ul><li>' + esc((v.lesson || '').split(':')[0]) + '</li></ul></div>' +
        '</div></a>';
    });
    h += '</div></div>';
    app.innerHTML = h;
    window.scrollTo(0, 0);
  }

  /* ---------- ٥ المحاضرة ---------- */
  function renderLecture(sid, vid) {
    var s = subj(sid), v = video(sid, vid);
    if (!s || !v) return renderLectures(sid);
    document.body.className = 'theme-light';
    var t = track(s);
    var ex = v.exam != null ? content(sid, v.exam) : null;
    var exMeta = ex ? ((ex.exam || {}).questions || []).length : 0;
    var st = v.exam != null ? P(sid, v.exam).exam : null;
    var h = '<div class="light">' + crumbs(s.name) +
      '<div class="lhead"><b>' + esc(v.title || v.lesson) + '</b><span>' + (v.dur ? '⏱ ' + esc(v.dur) : esc(t ? t.teacher : '')) + '</span></div>' +
      '<h2 class="sec-t">الفيديوهات' + (v.dur ? ' (' + esc(v.dur) + ')' : '') + '</h2>' +
      '<div class="vpart" id="vpart"><span class="play">▶</span><span class="vmeta">' + (v.dur ? '⏱ ' + esc(v.dur) : '') + '</span><span class="open">مفتوح</span>' +
      '<button class="btn-blue" id="watch">مشاهدة</button></div>' +
      '<div id="vwrap"></div>' +
      '<h2 class="sec-t">المهام المطلوبة</h2>' +
      (ex ? '<div class="task"><span class="tname">الامتحان · ' + exMeta + ' سؤال</span>' +
              (st && st.best != null ? '<span class="chip done">خلصت ' + st.best + '/' + st.total + '</span>' : '<span class="chip ready">جاهز للبدء</span>') +
              '<a class="btn-green" href="#/s/' + sid + '/p/' + v.exam + '/exam">' + (st && st.best != null ? 'تاني' : 'ابدأ') + '</a></div>'
           : '<div class="task"><span class="tname">لا يوجد الآن</span><span class="chip grey">مقفل</span></div>') +
      '<a class="feedback" href="#/soon/feedback">شاركنا رأيك في هذا الدرس</a>' +
      '</div>';
    app.innerHTML = h;
    document.getElementById('watch').addEventListener('click', function () {
      var w = document.getElementById('vwrap');
      w.innerHTML = '<div class="player"><iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(vid) + '?rel=0&modestbranding=1&playsinline=1&autoplay=1" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>';
      w.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    window.scrollTo(0, 0);
  }

  /* ---------- امتحان ---------- */
  function renderExam(sid, n) {
    var s = subj(sid), c = content(sid, n), p = part(sid, n);
    if (!s || !c) return renderLectures(sid);
    document.body.className = 'theme-light';
    var ex = c.exam || {}, qs = ex.questions || [];
    var h = '<div class="light">' + crumbs(s.name) + '<div class="lhead"><b>' + esc(p ? p.label : 'امتحان') + '</b><span>' + qs.length + ' سؤال · ' + (ex.minutes || 15) + ' دقيقة</span></div>';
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
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }
  route();
})();
