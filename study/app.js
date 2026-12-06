/* منصة علوه — تالتة ثانوي 2027 */
(function () {
  'use strict';
  var KEY = 'alowa.study.v2';
  var DB = {};
  try { DB = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { DB = {}; }

  function save() { try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch (e) {} }
  function S(sid) { if (!DB[sid]) DB[sid] = {}; return DB[sid]; }
  function P(sid, n) { var s = S(sid); if (!s['p' + n]) s['p' + n] = {}; return s['p' + n]; }
  function subj(id) { return (window.SUBJECTS || []).filter(function (s) { return s.id === id; })[0]; }
  function content(sid, n) { return (window.CONTENT && window.CONTENT[sid] && window.CONTENT[sid][n]) || null; }

  var STEPS = [
    { k: 'review', t: 'مراجعة' },
    { k: 'drills', t: 'تدريبات' },
    { k: 'exam', t: 'امتحان' },
    { k: 'shamel', t: 'الشامل' }
  ];

  function partState(sid, n) {
    var p = P(sid, n);
    return {
      review: !!p.review, drills: !!p.drills,
      exam: p.exam && p.exam.best != null ? p.exam : null,
      shamel: p.shamel || null
    };
  }
  function partDone(sid, n) { var s = partState(sid, n); return !!(s.review && s.drills && s.exam && s.shamel); }
  function subjProgress(s) {
    var parts = s.parts.filter(function (p) { return p.ready !== false; });
    if (!parts.length) return { done: 0, total: 0, pct: 0 };
    var done = 0, total = 0;
    parts.forEach(function (p) {
      var st = partState(s.id, p.n);
      total += 4;
      done += (st.review ? 1 : 0) + (st.drills ? 1 : 0) + (st.exam ? 1 : 0) + (st.shamel ? 1 : 0);
    });
    return { done: done, total: total, pct: Math.round(done / total * 100) };
  }
  function globalProgress() {
    var d = 0, t = 0;
    (window.SUBJECTS || []).forEach(function (s) { var p = subjProgress(s); d += p.done; t += p.total; });
    return { done: d, total: t, pct: t ? Math.round(d / t * 100) : 0 };
  }

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function toast(msg) {
    var el = document.querySelector('.toast');
    if (!el) { el = document.createElement('div'); el.className = 'toast'; document.body.appendChild(el); }
    el.textContent = msg; el.classList.add('on');
    clearTimeout(el._t); el._t = setTimeout(function () { el.classList.remove('on'); }, 1900);
  }
  function ring(pct, color) {
    var r = 16, c = 2 * Math.PI * r, off = c - (pct / 100) * c;
    return '<svg class="ring" viewBox="0 0 40 40" aria-hidden="true">' +
      '<circle cx="20" cy="20" r="' + r + '" fill="none" stroke="#22344d" stroke-width="4"/>' +
      '<circle cx="20" cy="20" r="' + r + '" fill="none" stroke="' + color + '" stroke-width="4" stroke-linecap="round" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '" transform="rotate(-90 20 20)"/>' +
      '<text x="20" y="24" text-anchor="middle" font-size="10" fill="#9fb1c9" font-family="Cairo,sans-serif">' + pct + '</text></svg>';
  }
  function fmtDate(iso) { try { return new Date(iso).toLocaleDateString('ar-EG', { day: 'numeric', month: 'short' }); } catch (e) { return ''; } }
  function todayKey() { var d = new Date(); return ('0' + d.getDate()).slice(-2) + ('0' + (d.getMonth() + 1)).slice(-2); }

  /* ---------- code for submission ---------- */
  function makeCode(sid, n, score, total) {
    var s = subj(sid), pre = (s && s.code) || 'XX';
    var body = 'AH-' + pre + 'P' + n + '-' + score + '/' + total + '-' + todayKey();
    var sum = 0; for (var i = 0; i < body.length; i++) sum = (sum * 31 + body.charCodeAt(i)) % 1296;
    var chk = ('0' + sum.toString(36).toUpperCase()).slice(-2);
    return body + '-' + chk;
  }

  /* ---------- router ---------- */
  var app = document.getElementById('app');
  var curExam = null;

  function go(hash) { location.hash = hash; }
  window.addEventListener('hashchange', route);

  function route() {
    var h = (location.hash || '#/').replace(/^#/, '');
    var seg = h.split('/').filter(Boolean);
    if (curExam && curExam.timer) { clearInterval(curExam.timer); curExam = null; }
    if (!seg.length) return renderHome();
    if (seg[0] === 's' && seg[1]) {
      if (seg[2] === 'p' && seg[3]) return renderPart(seg[1], parseInt(seg[3], 10), seg[4] || 'review');
      return renderSubject(seg[1]);
    }
    renderHome();
  }

  function topbar(title, sub, back) {
    return '<div class="topbar"><div class="in">' +
      (back ? '<button class="back" onclick="location.hash=\'' + back + '\'" aria-label="رجوع">‹</button>' : '') +
      '<div class="brand"><b>' + esc(title) + '</b><span>' + esc(sub || '') + '</span></div>' +
      '<div class="sp"></div></div></div>';
  }

  /* ---------- home ---------- */
  function renderHome() {
    var g = globalProgress();
    var prog = window.PROGRAM || { rounds: [], weekly: [], rules: [] };
    var rounds = prog.rounds || [];
    var h = topbar('منصة علوه', 'تالتة ثانوي ٢٠٢٧');
    h += '<div class="wrap">';
    h += '<section class="hero"><span class="kicker">برنامج ٤-١ على كل المواد</span>' +
      '<h1>يا <em>علوه</em>، خلّي المراجعة تمشي بنظام</h1>' +
      '<p>كل مادة متقسّمة أجزاء بالترتيب. مراجعة، تدريبات، امتحان بوقت ودرجة، وشامل تسلّمه. مفيش جزء بيعدّي من غير امتحان.</p></section>';
    h += '<div class="stats">' +
      '<div class="stat"><b>' + g.pct + '%</b><span>خلّصت</span></div>' +
      '<div class="stat"><b>' + g.done + '/' + g.total + '</b><span>خطوات</span></div>' +
      '<div class="stat"><b>' + (window.SUBJECTS || []).length + '</b><span>مواد</span></div>' +
      '</div><div class="bar" style="margin-top:10px"><i style="width:' + g.pct + '%"></i></div>';

    h += '<div class="stitle"><h2>مواعيد البرنامج</h2><div class="line"></div><span class="tag">٣ جولات</span></div><div class="rounds">';
    rounds.forEach(function (r, i) {
      h += '<div class="round' + (i === 0 ? ' now' : '') + '"><div class="n">' + esc(r.short) + '</div><div class="t"><b>' + esc(r.friday) + '</b><span>' + esc(r.window) + '</span></div><span class="st">' + esc(r.state) + '</span></div>';
    });
    h += '</div>';
    h += '<div class="note" style="margin-top:10px">كل جولة: مراجعة مركزة + تدريبات محلولة + اختبار قصير بوقت. مفيش جزء بيعدّي من غير الاختبار، والتسليم قبل الخميس بالليل.</div>';

    h += '<div class="stitle"><h2>المواد</h2><div class="line"></div><span class="tag">اضغط على المادة</span></div><div class="grid two">';
    (window.SUBJECTS || []).forEach(function (s) {
      var pr = subjProgress(s);
      var partsReady = s.parts.filter(function (p) { return p.ready !== false; }).length;
      h += '<a class="scard" href="#/s/' + s.id + '" style="--c:' + s.color + '">' +
        '<div class="hd"><div class="ico">' + esc(s.icon) + '</div><div style="min-width:0"><b>' + esc(s.name) + '</b><span>' + esc(s.tag) + '</span></div></div>' +
        '<div class="meta"><div class="chips">' +
        s.parts.slice(0, 4).map(function (p) { return '<span class="chip' + (partDone(s.id, p.n) ? ' on' : ' part') + '">' + p.n + '</span>'; }).join('') +
        (partsReady ? '' : '<span class="chip">لسه</span>') +
        '</div>' + ring(pr.pct, s.color) + '</div></a>';
    });
    h += '</div>';

    if (prog.weekly && prog.weekly.length) {
      h += '<div class="stitle"><h2>جدول الأسبوع</h2><div class="line"></div><span class="tag">من البرنامج</span></div><div class="card"><table class="kv">';
      prog.weekly.forEach(function (d) {
        h += '<tr><th style="width:74px">' + esc(d.day) + '</th><td>' + d.blocks.map(function (b) { return esc(b); }).join(' · ') + (d.note ? '<div class="muted" style="margin-top:4px">' + esc(d.note) + '</div>' : '') + '</td></tr>';
      });
      h += '</table></div>';
    }
    if (prog.rules && prog.rules.length) {
      h += '<div class="card"><h3><span class="bd"></span>قواعد ثابتة</h3><ul>' + prog.rules.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul></div>';
    }
    h += '<div class="stitle"><h2>إزاي المنصة شغالة</h2><div class="line"></div></div>' +
      '<div class="card"><h3><span class="bd"></span>٤ خطوات لكل جزء</h3><ul>' +
      '<li><b>مراجعة:</b> ملخص مركز بالشرح والصور بالبلدي.</li>' +
      '<li><b>تدريبات:</b> أسئلة بحلها وسبب الإجابة.</li>' +
      '<li><b>امتحان:</b> بوقت، وبيتصحح لوحده، وبيشرح كل غلطة.</li>' +
      '<li><b>الشامل:</b> تسليم آخر — بتاخد كود تبعتهولي على الواتساب.</li></ul>' +
      '<div class="note">النتايج بتتحفظ على تليفونك. لو مسحت بيانات المتصفح بتضيع، فابعتلي كود الشامل أول ما تخلصه.</div></div>';
    h += '<div class="foot">منصة علوه · تالتة ثانوي ٢٠٢٧ · بتتحدث كل أسبوع</div></div>';
    app.innerHTML = h;
    window.scrollTo(0, 0);
  }

  /* ---------- subject ---------- */
  function renderSubject(sid) {
    var s = subj(sid); if (!s) return renderHome();
    var pr = subjProgress(s);
    var h = topbar(s.name, s.tag, '#/');
    h += '<div class="wrap" style="--c:' + s.color + '">';
    h += '<section class="shead"><div class="ico">' + esc(s.icon) + '</div><h1>' + esc(s.name) + '</h1><p>' + esc(s.intro || '') + '</p>' +
      (s.where ? '<p class="muted" style="margin-top:6px">' + esc(s.where) + '</p>' : '') +
      '<div class="bar" style="margin-top:14px"><i style="width:' + pr.pct + '%;background:' + s.color + '"></i></div>' +
      '<div class="muted" style="margin-top:6px">' + pr.done + ' من ' + pr.total + ' خطوات</div></section>';

    h += '<div class="stitle"><h2>أجزاء المنهج بالترتيب</h2><div class="line"></div><span class="tag">' + s.parts.length + ' أجزاء</span></div>';
    s.parts.forEach(function (p) {
      var st = partState(s.id, p.n);
      var ready = p.ready !== false && !!content(sid, p.n);
      var rd = (window.PROGRAM && window.PROGRAM.rounds || []).filter(function (r) { return r.id === p.round; })[0];
      h += '<div class="pcard"><div class="ph"><div class="n">' + p.n + '</div><div style="min-width:0">' +
        '<b>' + esc(p.label || ('الجزء ' + p.n)) + '</b>' +
        '<small>' + esc(p.covers || p.sub || '') + '</small>' +
        '<div class="chips" style="margin-top:6px">' +
          (rd ? '<span class="chip">' + esc(rd.friday) + '</span>' : '') +
          (p.exam ? '<span class="chip">' + p.exam.q + ' سؤال · ' + p.exam.min + ' دقيقة</span>' : '') +
          (p.verified === false ? '<span class="chip warnc">محتاج تأكيد</span>' : '<span class="chip okc">متفق عليه</span>') +
        '</div>' +
        '</div></div>' +
        (p.builtAs ? '<div class="note" style="margin-top:10px">' + esc(p.builtAs) + '</div>' : '') +
        (p.assumption ? '<div class="tip" style="margin-top:8px">' + esc(p.assumption) + '</div>' : '') +
        '<div class="steps">' +
        STEPS.map(function (x) {
          var done = !!st[x.k];
          var label = x.t + (x.k === 'exam' && st.exam ? ' ' + st.exam.best + '/' + st.exam.total : '');
          if (!ready) return '<div class="step lock"><span class="dot"></span>' + x.t + '</div>';
          return '<a class="step' + (done ? ' done' : '') + '" href="#/s/' + sid + '/p/' + p.n + '/' + x.k + '"><span class="dot">' + (done ? '✓' : '') + '</span>' + esc(label) + '</a>';
        }).join('') + '</div>' +
        (ready ? '' : '<div class="muted" style="margin-top:10px">الهيكل جاهز، والمحتوى بيتكتب — الجزء ده هيتفتح قريب.</div>') +
        '</div>';
    });

    if (s.later && s.later.length) {
      h += '<div class="stitle"><h2>بعد الجمعات التلاتة</h2><div class="line"></div></div><div class="card"><ul>' +
        s.later.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
        '<div class="note">زي برنامج أ. محمد صلاح: بعد الـ٣ أسابيع بيكمل باقي المنهج.</div></div>';
    }

    /* videos */
    h += '<div class="stitle"><h2>فيديوهات الشرح بالترتيب</h2><div class="line"></div><span class="tag">بتفتح لما تدوس</span></div>';
    if (s.tracks && s.tracks.length) {
      s.tracks.forEach(function (t) {
        h += '<div class="track"><div class="th"><b>' + esc(t.teacher) + '</b><span>' + esc(t.channel) + '</span></div>' +
          '<div class="muted">' + esc(t.note || '') + '</div>' +
          (t.url ? '<div class="muted" style="margin-top:2px"><a href="' + esc(t.url) + '" target="_blank" rel="noopener" style="color:var(--gold)">القناة على يوتيوب</a></div>' : '') +
          '<div class="vlist">';
        t.videos.forEach(function (v, i) {
          h += '<button class="vrow" data-vid="' + esc(v.id) + '" data-vt="' + esc(v.title) + '"><span class="pn">' + (i + 1) + '</span>' +
            '<span class="vt"><b>' + esc(v.lesson) + '</b><small>' + esc(v.title) + (v.dur ? ' · ' + esc(v.dur) : '') + '</small></span>' +
            '<span class="play">▶</span></button>';
        });
        h += '</div></div>';
      });
      h += '<div class="muted">الفيديوهات مش بتتحمّل لوحدها — بتفتح بس لما تدوس عليها، عشان توفّر الباقة.</div>';
    } else {
      h += '<div class="empty">قناة الشرح لسه بنتحقق منها. الهيكل جاهز وهتتضاف أول ما نتأكد إن كل درس على فيديو بتاعه.</div>';
    }
    h += '<div class="foot">' + esc(s.name) + ' · منصة علوه</div></div>';
    app.innerHTML = h;
    window.scrollTo(0, 0);

    Array.prototype.forEach.call(document.querySelectorAll('.vrow'), function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-vid');
        var wrapEl = document.createElement('div');
        wrapEl.className = 'embed';
        wrapEl.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?rel=0&modestbranding=1" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen loading="lazy" title="' + esc(b.getAttribute('data-vt')) + '"></iframe>';
        b.replaceWith(wrapEl);
      });
    });
  }

  /* ---------- part ---------- */
  function renderPart(sid, n, tab) {
    var s = subj(sid); if (!s) return renderHome();
    var p = s.parts.filter(function (x) { return x.n === n; })[0];
    var c = content(sid, n);
    var st = partState(sid, n);
    var h = topbar(s.name + ' · ' + (p ? (p.label || ('جزء ' + n)) : ('جزء ' + n)), p && p.covers ? p.covers : '', '#/s/' + sid);
    h += '<div class="wrap" style="--c:' + s.color + '">';
    h += '<div class="card" style="padding:12px 14px;margin-top:12px"><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">' +
      (p && p.exam ? '<span class="chip">' + p.exam.q + ' سؤال · ' + p.exam.min + ' دقيقة</span>' : '') +
      (p && p.verified === false ? '<span class="chip warnc">محتاج تأكيد</span>' : '<span class="chip okc">متفق عليه</span>') +
      (p && p.covers ? '<span class="muted" style="font-size:12px">' + esc(p.covers) + '</span>' : '') +
      '</div>' +
      (p && p.assumption ? '<div class="tip" style="margin:10px 0 0">' + esc(p.assumption) + '</div>' : '') +
      '</div>';
    h += '<div class="tabs">' + STEPS.map(function (x) {
      return '<button class="tab' + (x.k === tab ? ' on' : '') + '" data-tab="' + x.k + '">' + x.t + (x.k === 'exam' && st.exam ? ' · ' + st.exam.best + '/' + st.exam.total : '') + '</button>';
    }).join('') + '</div>';
    h += '<div id="tabbody"></div></div>';
    app.innerHTML = h;
    window.scrollTo(0, 0);
    Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (b) {
      b.addEventListener('click', function () { go('#/s/' + sid + '/p/' + n + '/' + b.getAttribute('data-tab')); });
    });
    var body = document.getElementById('tabbody');
    if (!c) {
      body.innerHTML = '<div class="card"><h3><span class="bd"></span>الجزء ده لسه</h3><p>الهيكل جاهز، والمحتوى بيتكتب دلوقتي. أول ما يخلص هتلاقيه هنا.</p></div>';
      return;
    }
    if (tab === 'review') return renderReview(body, sid, n, c);
    if (tab === 'drills') return renderDrills(body, sid, n, c);
    if (tab === 'exam') return renderExam(body, sid, n, c);
    return renderShamel(body, sid, n, c);
  }

  function markStep(sid, n, step, val) {
    var p = P(sid, n); p[step] = val; save();
  }

  /* ---------- review ---------- */
  function renderReview(body, sid, n, c) {
    var r = c.review || {};
    var h = '';
    if (r.intro) h += '<div class="card"><div class="pill">قبل ما تبدأ</div><p>' + r.intro + '</p></div>';
    (r.sections || []).forEach(function (sec) {
      h += '<div class="card"><h3><span class="bd"></span>' + sec.h + '</h3>' + (sec.body || '');
      if (sec.fig) h += '<figure class="fig">' + sec.fig + '</figure>';
      h += '</div>';
    });
    if (r.traps && r.traps.length) {
      h += '<div class="card"><h3><span class="bd"></span>أهم الأخطاء</h3><ul>' + r.traps.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul></div>';
    }
    h += '<div class="card"><h3><span class="bd"></span>خلصت المراجعة؟</h3><p class="muted">اضغط الزرار عشان أعرف إنك خلصت، وبعدها التدريبات.</p>' +
      '<button class="btn gold" id="doneReview">خلصت المراجعة ✓</button></div>';
    body.innerHTML = h;
    var btn = document.getElementById('doneReview');
    if (btn) btn.addEventListener('click', function () {
      markStep(sid, n, 'review', true);
      toast('اتسجل إنك خلصت المراجعة');
      go('#/s/' + sid + '/p/' + n + '/drills');
    });
  }

  /* ---------- drills ---------- */
  function renderDrills(body, sid, n, c) {
    var d = c.drills || [];
    var h = '<div class="card"><h3><span class="bd"></span>تدريبات محلولة</h3><p class="muted">حلّ بنفسك الأول، بعدين اضغط السؤال تشوف الإجابة والسبب.</p></div>';
    h += d.map(function (q, i) {
      return '<div class="drill"><button class="q"><span class="num">' + (i + 1) + '</span><span>' + q.q + '</span></button>' +
        '<div class="a"><div><span class="ok">الإجابة:</span> ' + q.a + '</div>' + (q.why ? '<div style="margin-top:6px">' + q.why + '</div>' : '') + '</div></div>';
    }).join('');
    h += '<div class="card"><button class="btn gold" id="doneDrills">خلصت التدريبات ✓</button></div>';
    body.innerHTML = h;
    Array.prototype.forEach.call(document.querySelectorAll('.drill .q'), function (b) {
      b.addEventListener('click', function () { b.parentElement.classList.toggle('open'); });
    });
    document.getElementById('doneDrills').addEventListener('click', function () {
      markStep(sid, n, 'drills', true); toast('تمام، يلا الامتحان'); go('#/s/' + sid + '/p/' + n + '/exam');
    });
  }

  /* ---------- exam ---------- */
  function renderExam(body, sid, n, c) {
    var ex = c.exam || {};
    var qs = ex.questions || [];
    if (!qs.length) { body.innerHTML = '<div class="empty">الامتحان بيتجهز.</div>'; return; }
    var st = partState(sid, n);
    var h = '<div class="card"><h3><span class="bd"></span>امتحان الجزء ' + n + '</h3>' +
      '<p>' + qs.length + ' سؤال · ' + (ex.minutes || 25) + ' دقيقة · اختيار من متعدد. الدرجة بتظهر فورًا وكل غلطة بتتشرح.</p>' +
      (st.exam ? '<div class="note">أحسن نتيجة ليك: <b>' + st.exam.best + '/' + st.exam.total + '</b> · ' + fmtDate(st.exam.at) + '</div>' : '') +
      '<button class="btn gold" id="startExam">ابدأ الامتحان</button></div>';
    body.innerHTML = h;
    document.getElementById('startExam').addEventListener('click', function () {
      startExam(body, sid, n, c, qs, ex);
    });
  }

  function startExam(body, sid, n, c, qs, ex) {
    var total = qs.length, mins = ex.minutes || 25;
    var idx = 0, ans = new Array(total).fill(-1), left = mins * 60;
    curExam = { timer: null };
    body.innerHTML = '<div class="card"><div class="qhead"><span class="timer" id="tmr">' + fmtTime(left) + '</span>' +
      '<span class="muted" id="qcount">سؤال 1 من ' + total + '</span></div>' +
      '<div class="qtext" id="qtext"></div><div class="opts" id="opts"></div>' +
      '<div class="qnav"><button class="btn" id="prev">السابق</button><button class="btn gold" id="next">التالي</button></div>' +
      '<div class="dots" id="dots"></div></div>';
    var tmr = document.getElementById('tmr');
    curExam.timer = setInterval(function () {
      left--; tmr.textContent = fmtTime(left);
      if (left <= 60) tmr.classList.add('low');
      if (left <= 0) { clearInterval(curExam.timer); finish(); }
    }, 1000);

    function draw() {
      var q = qs[idx];
      document.getElementById('qcount').textContent = 'سؤال ' + (idx + 1) + ' من ' + total;
      document.getElementById('qtext').innerHTML = q.q;
      document.getElementById('opts').innerHTML = q.o.map(function (o, i) {
        return '<button class="opt' + (ans[idx] === i ? ' sel' : '') + '" data-i="' + i + '"><span class="k">' + 'أبجد'[i] + '</span><span>' + o + '</span></button>';
      }).join('');
      Array.prototype.forEach.call(document.querySelectorAll('.opt'), function (b) {
        b.addEventListener('click', function () { ans[idx] = parseInt(b.getAttribute('data-i'), 10); draw(); });
      });
      document.getElementById('prev').disabled = idx === 0;
      var nx = document.getElementById('next');
      nx.textContent = idx === total - 1 ? 'تسليم الامتحان' : 'التالي';
      document.getElementById('dots').innerHTML = qs.map(function (_, i) {
        return '<i class="' + (i === idx ? 'cur' : (ans[i] >= 0 ? 'ok' : '')) + '"></i>';
      }).join('');
    }
    document.getElementById('prev').onclick = function () { if (idx > 0) { idx--; draw(); } };
    document.getElementById('next').onclick = function () {
      if (idx < total - 1) { idx++; draw(); return; }
      var miss = ans.filter(function (a) { return a < 0; }).length;
      if (miss > 0 && !confirm('فاضل ' + miss + ' سؤال من غير إجابة. تسلّم برضه؟')) return;
      clearInterval(curExam.timer); finish();
    };
    draw();

    function finish() {
      var score = 0, wrong = [];
      qs.forEach(function (q, i) { if (ans[i] === q.c) score++; else wrong.push({ q: q, a: ans[i] }); });
      var p = P(sid, n);
      if (!p.exam || score > p.exam.best) p.exam = { best: score, total: total, at: new Date().toISOString(), last: score };
      else { p.exam.last = score; p.exam.at = new Date().toISOString(); }
      save();
      var pct = Math.round(score / total * 100);
      var msg = pct >= 90 ? 'ماشاء الله! مستواك عالي' : pct >= 75 ? 'كويس جدًا، كمّل' : pct >= 50 ? 'محتاج تعيد المراجعة على الغلطات' : 'راجع الجزء تاني قبل ما تكمل';
      var h = '<div class="card"><div class="score"><div class="big">' + score + '/' + total + '</div><div class="lbl">' + pct + '% · ' + msg + '</div></div>' +
        '<div class="qnav"><button class="btn" id="again">أعد الامتحان</button><button class="btn gold" id="toShamel">يلا الشامل ›</button></div></div>';
      if (wrong.length) {
        h += '<div class="card"><h3><span class="bd"></span>الغلطات وسببها</h3>' + wrong.map(function (w, i) {
          var chosen = w.a >= 0 ? w.q.o[w.a] : 'مكتبتش إجابة';
          return '<div class="rev"><div class="qq">' + (i + 1) + '. ' + w.q.q + '</div><div class="aa">' +
            '<div>إجابتك: ' + esc(chosen) + '</div><div>الصح: <b>' + w.q.o[w.q.c] + '</b></div>' + (w.q.e ? '<div style="margin-top:5px">' + w.q.e + '</div>' : '') + '</div></div>';
        }).join('') + '</div>';
      }
      body.innerHTML = h;
      window.scrollTo(0, 0);
      document.getElementById('again').onclick = function () { renderExam(body, sid, n, c); };
      document.getElementById('toShamel').onclick = function () { go('#/s/' + sid + '/p/' + n + '/shamel'); };
    }
  }
  function fmtTime(s) { var m = Math.floor(s / 60), r = s % 60; return ('0' + m).slice(-2) + ':' + ('0' + r).slice(-2); }

  /* ---------- shamel ---------- */
  function renderShamel(body, sid, n, c) {
    var s = subj(sid), sh = c.shamel || {}, st = partState(sid, n);
    var items = sh.items || ['راجعت الجزء كله مرة أخيرة', 'حليت الامتحان وقريت سبب كل غلطة', 'فهمت النقط الصعبة اللي كانت بتوقفني'];
    var h = '<div class="card"><h3><span class="bd"></span>الشامل — تسليم الجزء ' + n + '</h3>' +
      '<p>' + (sh.intro || 'ده تسليم الجزء. مش بيتحسب إنك خلصت غير لما تبعتلي الكود.') + '</p>';
    if (st.exam) h += '<div class="note">نتيجة الامتحان: <b>' + st.exam.best + '/' + st.exam.total + '</b></div>';
    else h += '<div class="warn">لسه معمولتش الامتحان. اعمل الامتحان الأول، بعدها ارجع هنا.</div>';
    h += '</div><div class="card"><h3><span class="bd"></span>شيك على نفسك</h3>';
    h += items.map(function (t, i) { return '<button class="check" data-i="' + i + '"><span class="bx"></span><span>' + t + '</span></button>'; }).join('');
    h += '</div><div class="card"><h3><span class="bd"></span>اكتب باختصار</h3><p class="muted">' + esc(sh.prompt || 'اكتب في ٣ سطور: أهم حاجة فهمتها، وأصعب حاجة لسه محتاجة مراجعة.') + '</p>' +
      '<textarea id="note" placeholder="مثال: فهمت الفرق بين الكولنشيمي والإسكلرنشيمي. لسه محتاج أعيد على الحركة في النبات."></textarea>' +
      '<button class="btn gold" id="sub" style="margin-top:12px">اعمل كود التسليم</button></div><div id="codeBox"></div>';
    body.innerHTML = h;
    var checks = {};
    Array.prototype.forEach.call(document.querySelectorAll('.check'), function (b) {
      b.addEventListener('click', function () { b.classList.toggle('on'); checks[b.getAttribute('data-i')] = b.classList.contains('on'); });
    });
    document.getElementById('sub').addEventListener('click', function () {
      var allOk = items.every(function (_, i) { return checks[i]; });
      if (!allOk) { toast('شيك على النقط التلاتة الأول'); return; }
      var note = (document.getElementById('note').value || '').trim();
      if (note.length < 10) { toast('اكتب حاجة بسيطة عن اللي فهمته'); return; }
      if (!st.exam) { toast('اعمل الامتحان الأول'); return; }
      var code = makeCode(sid, n, st.exam.best, st.exam.total);
      var p = P(sid, n); p.shamel = { code: code, at: new Date().toISOString(), note: note.slice(0, 400) }; save();
      document.getElementById('codeBox').innerHTML = '<div class="card"><h3><span class="bd"></span>التسليم جاهز</h3>' +
        '<div class="code"><b>' + esc(code) + '</b></div>' +
        '<p class="muted">انسخ الكود وابعتهولي على الواتساب. الكود بيقول: ' + esc(s.name) + ' · جزء ' + n + ' · درجة ' + st.exam.best + '/' + st.exam.total + '.</p>' +
        '<button class="btn" id="copy">انسخ الكود</button></div>';
      document.getElementById('copy').addEventListener('click', function () {
        if (navigator.clipboard) navigator.clipboard.writeText(code).then(function () { toast('اتنسخ ✓'); }, function () { toast('انسخه بإيدك: ' + code); });
        else toast('الكود: ' + code);
      });
      toast('اتسجل التسليم ✓');
      window.scrollTo(0, document.body.scrollHeight);
    });
  }

  /* ---------- boot ---------- */
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }
  route();
})();
