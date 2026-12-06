/* منصة علوه — واجهة بسيطة: مادة ← جزء ← خطوة */
(function () {
  'use strict';
  var KEY = 'alowa.study.v3';
  var DB = {};
  try { DB = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { DB = {}; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch (e) {} }
  function S(sid) { if (!DB[sid]) DB[sid] = {}; return DB[sid]; }
  function P(sid, n) { var s = S(sid); if (!s['p' + n]) s['p' + n] = {}; return s['p' + n]; }
  function subj(id) { return (window.SUBJECTS || []).filter(function (s) { return s.id === id; })[0]; }
  function content(sid, n) { return (window.CONTENT && window.CONTENT[sid] && window.CONTENT[sid][n]) || null; }
  function part(sid, n) { var s = subj(sid); if (!s) return null; return s.parts.filter(function (p) { return p.n === n; })[0]; }

  var STEPS = [
    { k: 'review', t: 'المراجعة' },
    { k: 'drills', t: 'التدريبات' },
    { k: 'exam', t: 'الامتحان' },
    { k: 'shamel', t: 'التسليم' }
  ];
  function st(sid, n) { var p = P(sid, n); return { review: !!p.review, drills: !!p.drills, exam: p.exam && p.exam.best != null ? p.exam : null, shamel: p.shamel || null }; }
  function partDone(sid, n) { var s = st(sid, n); return !!(s.review && s.drills && s.exam && s.shamel); }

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

  var app = document.getElementById('app');
  var examTimer = null;

  function go(h) { location.hash = h; }
  window.addEventListener('hashchange', route);

  function route() {
    if (examTimer) { clearInterval(examTimer); examTimer = null; }
    var seg = (location.hash || '#/').replace(/^#/, '').split('/').filter(Boolean);
    if (!seg.length) return renderHome();
    if (seg[0] === 's' && seg[1]) {
      if (seg[2] === 'p' && seg[3]) return renderPart(seg[1], parseInt(seg[3], 10), seg[4] || 'review');
      return renderSubject(seg[1]);
    }
    renderHome();
  }

  function head(title, sub, back) {
    return '<header class="hd">' +
      (back ? '<a class="back" href="' + back + '" aria-label="رجوع">‹</a>' : '') +
      '<div><h1>' + esc(title) + '</h1>' + (sub ? '<p>' + esc(sub) + '</p>' : '') + '</div>' +
      '</header>';
  }

  /* ---------- الرئيسية ---------- */
  function renderHome() {
    var h = '<div class="page">' +
      '<div class="home-hd"><h1>علوه</h1><p>تالتة ثانوي</p></div>' +
      '<nav class="list">';
    (window.SUBJECTS || []).forEach(function (s) {
      h += '<a class="row" href="#/s/' + s.id + '"><span class="main"><span class="t">' + esc(s.name) + '</span></span><span class="ar">›</span></a>';
    });
    h += '</nav></div>';
    app.innerHTML = h;
    window.scrollTo(0, 0);
  }

  /* ---------- مادة ---------- */
  function renderSubject(sid) {
    var s = subj(sid); if (!s) return renderHome();
    var h = '<div class="page">' + head(s.name, s.tag, '#/');
    h += '<div class="list">';
    s.parts.forEach(function (p) {
      var ready = p.ready !== false && !!content(sid, p.n);
      var done = partDone(sid, p.n);
      var rd = (window.PROGRAM && window.PROGRAM.rounds || []).filter(function (r) { return r.id === p.round; })[0];
      var sub = (rd ? rd.friday + ' · ' : '') + (p.covers || '');
      if (!ready) {
        h += '<div class="row off"><span class="main"><span class="t">' + esc(p.label) + '</span><span class="s">' + esc(sub) + '</span></span><span class="st">لسه</span></div>';
      } else {
        h += '<a class="row" href="#/s/' + sid + '/p/' + p.n + '/review"><span class="main"><span class="t">' + esc(p.label) + '</span><span class="s">' + esc(sub) + '</span></span><span class="st' + (done ? ' ok' : '') + '">' + (done ? 'خلصت' : 'ابدأ') + '</span></a>';
      }
    });
    h += '</div>';

    if (s.tracks && s.tracks.length) {
      h += '<button class="more" id="vbtn">فيديوهات الشرح<span class="n">' + s.tracks.reduce(function (a, t) { return a + t.videos.length; }, 0) + '</span></button><div id="vwrap" hidden>';
      s.tracks.forEach(function (t) {
        h += '<div class="track"><div class="th"><b>' + esc(t.teacher) + '</b><span>' + esc(t.channel) + '</span></div><div class="list tight">';
        t.videos.forEach(function (v) {
          h += '<button class="vrow" data-vid="' + esc(v.id) + '"><span class="vt"><b>' + esc(v.lesson) + '</b><small>' + esc(v.title) + (v.dur ? ' · ' + esc(v.dur) : '') + '</small></span><span class="play">▶</span></button>';
        });
        h += '</div></div>';
      });
      h += '<p class="foot-note">الفيديوهات بتفتح بس لما تدوس عليها — عشان الباقة.</p></div>';
    }
    h += '</div>';
    app.innerHTML = h;
    window.scrollTo(0, 0);

    var vb = document.getElementById('vbtn');
    if (vb) vb.addEventListener('click', function () { var w = document.getElementById('vwrap'); w.hidden = !w.hidden; vb.classList.toggle('open'); });
    Array.prototype.forEach.call(document.querySelectorAll('.vrow'), function (b) {
      b.addEventListener('click', function () {
        var wrapEl = document.createElement('div');
        wrapEl.className = 'embed';
        wrapEl.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(b.getAttribute('data-vid')) + '?rel=0&modestbranding=1" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>';
        b.replaceWith(wrapEl);
      });
    });
  }

  /* ---------- جزء ---------- */
  function renderPart(sid, n, step) {
    var s = subj(sid), p = part(sid, n), c = content(sid, n);
    if (!s || !p) return renderHome();
    var idx = STEPS.map(function (x) { return x.k; }).indexOf(step);
    if (idx < 0) idx = 0;
    var h = '<div class="page">' + head(p.label, s.name + ' · ' + STEPS[idx].t + ' ' + (idx + 1) + ' من 4', '#/s/' + sid);
    if (p.verified === false) h += '<p class="caveat">الجزء ده لسه محتاج تأكيد منك.</p>';
    h += '<div id="body"></div></div>';
    app.innerHTML = h;
    window.scrollTo(0, 0);
    var body = document.getElementById('body');
    if (!c) { body.innerHTML = '<p class="empty">المحتوى بيتكتب — الجزء ده هيتفتح قريب.</p>'; return; }
    if (step === 'review') return renderReview(body, sid, n, c, idx);
    if (step === 'drills') return renderDrills(body, sid, n, c, idx);
    if (step === 'exam') return renderExam(body, sid, n, c, idx);
    return renderShamel(body, sid, n, c, idx);
  }

  function nextBtn(label, fn) {
    var d = document.createElement('div');
    d.className = 'nextbar';
    d.innerHTML = '<button class="btn">' + label + '</button>';
    d.querySelector('button').addEventListener('click', fn);
    return d;
  }
  function mark(sid, n, k) { var p = P(sid, n); p[k] = true; save(); }

  /* ---------- مراجعة ---------- */
  function renderReview(body, sid, n, c, idx) {
    var r = c.review || {};
    var h = '';
    if (r.intro) h += '<p class="lead">' + r.intro + '</p>';
    (r.sections || []).forEach(function (sec) {
      h += '<section class="sec"><h2>' + sec.h + '</h2>' + (sec.body || '');
      if (sec.fig) h += '<figure class="fig">' + sec.fig + '</figure>';
      h += '</section>';
    });
    if (r.traps && r.traps.length) h += '<section class="sec"><h2>خد بالك</h2><ul>' + r.traps.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul></section>';
    body.innerHTML = h;
    body.appendChild(nextBtn('خلصت المراجعة · التدريبات ›', function () { mark(sid, n, 'review'); go('#/s/' + sid + '/p/' + n + '/drills'); }));
  }

  /* ---------- تدريبات ---------- */
  function renderDrills(body, sid, n, c, idx) {
    var d = c.drills || [];
    var h = '<p class="lead">حلّ بنفسك الأول، وبعدين دوس على السؤال تشوف الإجابة.</p>';
    h += d.map(function (q, i) {
      return '<div class="drill"><button class="q"><span>' + q.q + '</span></button><div class="a"><div><b>الإجابة:</b> ' + q.a + '</div>' + (q.why ? '<div class="why">' + q.why + '</div>' : '') + '</div></div>';
    }).join('');
    body.innerHTML = h;
    Array.prototype.forEach.call(body.querySelectorAll('.drill .q'), function (b) {
      b.addEventListener('click', function () { b.parentElement.classList.toggle('open'); });
    });
    body.appendChild(nextBtn('خلصت التدريبات · الامتحان ›', function () { mark(sid, n, 'drills'); go('#/s/' + sid + '/p/' + n + '/exam'); }));
  }

  /* ---------- امتحان ---------- */
  function renderExam(body, sid, n, c, idx) {
    var ex = c.exam || {}, qs = ex.questions || [], p = part(sid, n);
    var s = st(sid, n);
    if (!qs.length) { body.innerHTML = '<p class="empty">الامتحان بيتجهز.</p>'; return; }
    body.innerHTML = '<p class="lead">' + qs.length + ' سؤال · ' + (ex.minutes || 15) + ' دقيقة. الدرجة بتظهر على طول، وكل غلطة بتتشرح.</p>' +
      (s.exam ? '<p class="note">أحسن نتيجة: <b>' + s.exam.best + '/' + s.exam.total + '</b></p>' : '') +
      '<div class="nextbar"><button class="btn" id="start">ابدأ الامتحان</button></div>';
    document.getElementById('start').addEventListener('click', function () { runExam(body, sid, n, c, qs, ex); });
  }

  function runExam(body, sid, n, c, qs, ex) {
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
      document.getElementById('nx').textContent = i === total - 1 ? 'سلّم الامتحان' : 'التالي';
    }
    document.getElementById('nx').addEventListener('click', function () {
      if (i < total - 1) { i++; draw(); return; }
      var miss = ans.filter(function (a) { return a < 0; }).length;
      if (miss && !confirm('فاضل ' + miss + ' سؤال من غير إجابة. تسلّم؟')) return;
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
      var msg = pct >= 90 ? 'ماشاء الله' : pct >= 75 ? 'كويس، كمّل' : pct >= 50 ? 'راجع الغلطات' : 'راجع الجزء تاني';
      var h = '<div class="score"><b>' + score + '/' + total + '</b><span>' + pct + '% · ' + msg + '</span></div>';
      if (wrong.length) {
        h += '<h2 class="sh">الغلطات</h2>' + wrong.map(function (w, k) {
          return '<div class="rev"><p class="qq">' + (k + 1) + '. ' + w.q.q + '</p>' +
            '<p class="aa">الصح: <b>' + w.q.o[w.q.c] + '</b></p>' + (w.q.e ? '<p class="why">' + w.q.e + '</p>' : '') + '</div>';
        }).join('');
      }
      body.innerHTML = h;
      var bar = document.createElement('div');
      bar.className = 'nextbar';
      bar.innerHTML = '<button class="btn">يلا التسليم ›</button>';
      bar.querySelector('button').addEventListener('click', function () { go('#/s/' + sid + '/p/' + n + '/shamel'); });
      body.appendChild(bar);
      window.scrollTo(0, 0);
    }
  }

  /* ---------- تسليم ---------- */
  function renderShamel(body, sid, n, c, idx) {
    var s = subj(sid), sh = c.shamel || {}, cur = st(sid, n);
    var items = sh.items || ['راجعت الجزء كله', 'حليت الامتحان وقريت سبب كل غلطة', 'فهمت النقط الصعبة'];
    var h = '<p class="lead">' + (sh.intro || 'ده تسليم الجزء.') + '</p>';
    if (cur.exam) h += '<p class="note">درجتك: <b>' + cur.exam.best + '/' + cur.exam.total + '</b></p>';
    else h += '<p class="caveat">لسه معمولتش الامتحان — اعمله الأول وارجع.</p>';
    h += '<div class="checks">' + items.map(function (t, k) { return '<button class="check" data-k="' + k + '"><span class="bx"></span><span>' + t + '</span></button>'; }).join('') + '</div>';
    h += '<label class="lbl">' + esc(sh.prompt || 'اكتب في ٣ سطور اللي فهمته') + '</label><textarea id="note" placeholder="اكتب هنا…"></textarea>';
    body.innerHTML = h;
    var bar = document.createElement('div');
    bar.className = 'nextbar';
    bar.innerHTML = '<button class="btn" id="sub">اعمل كود التسليم</button>';
    body.appendChild(bar);
    var checks = {};
    Array.prototype.forEach.call(body.querySelectorAll('.check'), function (b) {
      b.addEventListener('click', function () { b.classList.toggle('on'); checks[b.getAttribute('data-k')] = b.classList.contains('on'); });
    });
    document.getElementById('sub').addEventListener('click', function () {
      if (!items.every(function (_, k) { return checks[k]; })) { toast('دوس على التلاتة الأول'); return; }
      var note = (document.getElementById('note').value || '').trim();
      if (note.length < 10) { toast('اكتب سطرين عن اللي فهمته'); return; }
      if (!cur.exam) { toast('اعمل الامتحان الأول'); return; }
      var code = makeCode(sid, n, cur.exam.best, cur.exam.total);
      var p = P(sid, n); p.shamel = { code: code, at: new Date().toISOString(), note: note.slice(0, 400) }; save();
      body.innerHTML = '<p class="lead">خلصت الجزء. ابعتلي الكود ده على الواتساب.</p><div class="codebox"><b>' + esc(code) + '</b></div>' +
        '<p class="note">' + esc(s.name) + ' · ' + esc(part(sid, n).label) + ' · ' + cur.exam.best + '/' + cur.exam.total + '</p>';
      var bar2 = document.createElement('div');
      bar2.className = 'nextbar';
      bar2.innerHTML = '<button class="btn" id="cp">انسخ الكود</button>';
      body.appendChild(bar2);
      document.getElementById('cp').addEventListener('click', function () {
        if (navigator.clipboard) navigator.clipboard.writeText(code).then(function () { toast('اتنسخ'); }, function () { toast(code); });
        else toast(code);
      });
      var back = document.createElement('a');
      back.className = 'plainlink'; back.href = '#/s/' + sid; back.textContent = 'رجوع للمادة';
      body.appendChild(back);
      window.scrollTo(0, 0);
    });
  }

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }
  route();
})();
