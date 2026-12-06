/* منصة علوه — مادة ← محاضرة ← امتحان */
(function () {
  'use strict';
  var KEY = 'alowa.study.v4';
  var DB = {};
  try { DB = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { DB = {}; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch (e) {} }
  function S(sid) { if (!DB[sid]) DB[sid] = {}; return DB[sid]; }
  function P(sid, n) { var s = S(sid); if (!s['p' + n]) s['p' + n] = {}; return s['p' + n]; }
  function subj(id) { return (window.SUBJECTS || []).filter(function (s) { return s.id === id; })[0]; }
  function content(sid, n) { return (window.CONTENT && window.CONTENT[sid] && window.CONTENT[sid][n]) || null; }
  function part(sid, n) { var s = subj(sid); if (!s) return null; return (s.parts || []).filter(function (p) { return p.n === n; })[0]; }
  function track(s) { return (s.tracks || [])[0] || null; }
  function video(sid, vid) {
    var t = track(subj(sid) || {});
    if (!t) return null;
    return (t.videos || []).filter(function (v) { return v.id === vid; })[0] || null;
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

  var app = document.getElementById('app');
  var examTimer = null;

  function go(h) { location.hash = h; }
  window.addEventListener('hashchange', route);

  function route() {
    if (examTimer) { clearInterval(examTimer); examTimer = null; }
    var seg = (location.hash || '#/').replace(/^#/, '').split('/').filter(Boolean);
    if (!seg.length) return renderHome();
    if (seg[0] === 's' && seg[1]) {
      if (seg[2] === 'v' && seg[3]) return renderLecture(seg[1], seg[3]);
      if (seg[2] === 'p' && seg[3] && seg[4] === 'exam') return renderExam(seg[1], parseInt(seg[3], 10));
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

  /* ---------- مادة: قايمة المحاضرات ---------- */
  function renderSubject(sid) {
    var s = subj(sid); if (!s) return renderHome();
    var t = track(s);
    var h = '<div class="page">' + head(s.name, t ? t.teacher : '', '#/');
    h += '<div class="lec">';
    (t ? t.videos : []).forEach(function (v, i) {
      var ex = v.exam != null ? content(sid, v.exam) : null;
      var st = v.exam != null ? P(sid, v.exam).exam : null;
      h += '<a class="lr" href="#/s/' + sid + '/v/' + esc(v.id) + '">' +
        '<span class="th"><img src="https://i.ytimg.com/vi/' + esc(v.id) + '/mqdefault.jpg" alt="" loading="lazy" width="112" height="63"><span class="dur">' + esc(v.dur || '') + '</span></span>' +
        '<span class="lm"><span class="n">' + (i + 1) + '</span><span class="lt">' + esc(v.title || v.lesson) + '</span>' +
        '<span class="lc">' + esc(v.lesson || '') + '</span>' +
        (ex ? '<span class="lx' + (st && st.best != null ? ' ok' : '') + '">' + (st && st.best != null ? st.best + '/' + st.total : 'امتحان') + '</span>' : '') +
        '</span></a>';
    });
    h += '</div></div>';
    app.innerHTML = h;
    window.scrollTo(0, 0);
  }

  /* ---------- محاضرة ---------- */
  function renderLecture(sid, vid) {
    var s = subj(sid), v = video(sid, vid);
    if (!s || !v) return renderSubject(sid);
    var t = track(s);
    var h = '<div class="page">' + head(s.name, t ? t.teacher : '', '#/s/' + sid);
    h += '<div class="player"><iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(vid) +
      '?rel=0&modestbranding=1&playsinline=1" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>';
    h += '<p class="vtitle">' + esc(v.title || v.lesson) + '</p>';
    if (v.exam != null && content(sid, v.exam)) {
      var st = P(sid, v.exam).exam;
      h += '<a class="examrow" href="#/s/' + sid + '/p/' + v.exam + '/exam">' +
        '<span>الامتحان</span><span class="ex-meta">' + ((content(sid, v.exam).exam || {}).questions || []).length + ' سؤال' +
        (st && st.best != null ? ' · ' + st.best + '/' + st.total : '') + '</span></a>';
    } else {
      h += '<div class="examrow off"><span>الامتحان</span><span class="ex-meta">قريب</span></div>';
    }
    h += '</div>';
    app.innerHTML = h;
    window.scrollTo(0, 0);
  }

  /* ---------- امتحان ---------- */
  function renderExam(sid, n) {
    var s = subj(sid), c = content(sid, n), p = part(sid, n);
    if (!s || !c) return renderSubject(sid);
    var ex = c.exam || {}, qs = ex.questions || [];
    var back = '#/s/' + sid;
    var h = '<div class="page">' + head(p ? p.label : 'امتحان', s.name, back);
    if (!qs.length) { h += '<p class="empty">الامتحان بيتجهز.</p></div>'; app.innerHTML = h; return; }
    var st = P(sid, n).exam;
    h += '<div class="exbar"><span>' + qs.length + ' سؤال · ' + (ex.minutes || 15) + ' دقيقة</span>' +
      (st && st.best != null ? '<span>أحسن: ' + st.best + '/' + st.total + '</span>' : '') + '</div>' +
      '<div id="body"></div></div>';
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
