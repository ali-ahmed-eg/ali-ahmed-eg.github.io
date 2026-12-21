/* ذاكرلي — الإضافات: لوحة الطلبة، النقاط والشارات، طريقة المذاكرة، سبرنت.
   كل حاجة بتتحفظ محليًا في المتصفح لحد ما الداتابيز تتوسّع (شوف supabase-extras.sql).
   الـAPI متعمول عشان يتبدّل بمكالمات Supabase من غير ما الواجهات تتغير. */
(function () {
  'use strict';
  var KEY = 'zk_extras_v1';
  var S = null;

  function now() { return Date.now(); }
  function uid(p) { return p + Math.random().toString(36).slice(2, 8); }
  function NAMES() { return { s1: 'محمود سيد', s2: 'نور الدين حسن', s3: 'ملك إبراهيم', s4: 'أحمد طارق', s5: 'سلمى عبد الله', s6: 'يوسف الشريف', s7: 'هبة مصطفى' }; }

  function seed() {
    var t = now(), H = 3600e3;
    var posts = [
      { id: 'p1', kind: 'lesson', by: 's2', subject: 'biology', chapter: 'الباب الأول: الدعامة والحركة',
        title: 'النسيج الداعم — الفرق بين الكولنشيمة والسكلرنشيمة في ٤ دقايق',
        summary: 'شرح مختصر يوضح ليه الكولنشيمة بتدعم النبات الحي وهو لسه بينمو، والسكلرنشيمة بتدعم الأجزاء اللي بطلت تنمو.',
        points: ['الكولنشيمة جدرها سليلوزية سميكة وغير منتظمة', 'السكلرنشيمة جدرها متخشبة وسميكة منتظمة', 'الخلايا السكلرنشيمية ميتة عند النضج'],
        video: 'dQw4w9WgXcQ', views: 214, likes: ['s1', 's3', 's5'], saves: ['s1'], solved: false, at: t - 3 * H },
      { id: 'p2', kind: 'request', by: 's3', subject: 'chemistry', chapter: 'الباب الثاني: الكيمياء الكهربية',
        title: 'مش فاهم إزاي الخلية الجلفانية بتشتغل — حد يشرحلي بمثال؟',
        summary: 'الخلية الجلفانية والخلايا الإلكتروليتية بيلخبطوا معايا، عايز مثال من الحياة وطريقة أفتكر بيهم اتجاه الإلكترونات.',
        points: [], video: '', views: 96, likes: ['s1', 's6'], saves: [], solved: false, at: t - 9 * H },
      { id: 'p3', kind: 'lesson', by: 's5', subject: 'arabic', chapter: 'النحو',
        title: 'كان وأخواتها في ٦ دقايق — كل الأفعال الناسخة',
        summary: 'جدول صغير بيجمع الأفعال الناسخة وإعراب الاسم والخبر، مع مثال على كل واحدة.',
        points: ['كان، أصبح، أضحى، أمسى، ظل، بات', 'الاسم مرفوع والخبر منصوب', 'فيها أفعال ناسخة ناقصة'],
        video: 'dQw4w9WgXcQ', views: 340, likes: ['s1', 's2', 's4', 's7'], saves: ['s1', 's2'], solved: false, at: t - 26 * H },
      { id: 'p4', kind: 'request', by: 's6', subject: 'physics', chapter: 'الباب الأول: الحركة الدورانية',
        title: 'مسألة على العزم — مش عارف أبدأ منين',
        summary: 'عندي مسألة فيها قرص بيدور وقوة مؤثرة على طرفه، مش عارف أحسب العزم ولا التسارع الزاوي الأول.',
        points: [], video: '', views: 61, likes: ['s5'], saves: [], solved: true, at: t - 40 * H },
      { id: 'p5', kind: 'lesson', by: 's4', subject: 'english', chapter: 'Unit 4: Marine life',
        title: 'Unit 4 vocabulary — أهم ٢٠ كلمة في الدرس',
        summary: 'الكلمات اللي بتتكرر في الامتحانات مع معناها وجملة لكل واحدة.',
        points: ['marine = بحري', 'species = أنواع', 'habitat = البيئة الطبيعية'],
        video: 'dQw4w9WgXcQ', views: 128, likes: ['s3', 's6'], saves: [], solved: false, at: t - 52 * H }
    ];
    var replies = [
      { id: 'r1', post: 'p2', by: 's2', body: 'الخلية الجلفانية بتحوّل طاقة كيميائية لكهربية: الأنود بيتأكسد (بيدي إلكترونات) والكاثود بيختزل. افتكرها «أنود = اللي بيتآكل».', video: '', helpful: true, at: t - 8 * H },
      { id: 'r2', post: 'p2', by: 's6', body: 'وفي خلية التحليل العكس: بندي كهرباء من برّه عشان نفصل المواد.', video: 'https://youtu.be/dQw4w9WgXcQ', helpful: false, at: t - 7 * H },
      { id: 'r3', post: 'p1', by: 's1', body: 'الله ينور — النقطة بتاعة «السكلرنشيمة ميتة» دي كانت في امتحان الباب.', video: '', helpful: true, at: t - 2 * H },
      { id: 'r4', post: 'p1', by: 's5', body: 'ينفع أعرف الفرق في الرسم؟ بحس إن الرسم بيوضحها أحسن.', video: '', helpful: false, at: t - 1 * H },
      { id: 'r5', post: 'p4', by: 's2', body: 'ابدأ بـ τ = r × F، وبعدين I من قانون القرص، وآخر خطوة α = τ / I.', video: '', helpful: true, at: t - 39 * H }
    ];
    return { v: 1, posts: posts, replies: replies, stations: {}, sprint: { best: 0, games: 0 } };
  }

  function load() {
    try { var j = JSON.parse(localStorage.getItem(KEY)); if (j && j.v === 1) return j; } catch (e) {}
    return seed();
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function db() { if (!S) S = load(); return S; }

  /* ---------- Supabase: البيانات الحقيقية ---------- */
  var SB = null, ONLINE = false, HYDRATED = false, NAME = {};
  function sb() {
    if (SB) return SB;
    if (!window.supabase || !window.SUPABASE_URL || !window.SUPABASE_ANON_KEY) return null;
    try {
      SB = window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false }
      });
    } catch (e) { SB = null; }
    return SB;
  }
  function newId() {
    try { if (window.crypto && crypto.randomUUID) return crypto.randomUUID(); } catch (e) {}
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      var r = Math.random() * 16 | 0, v = c === 'x' ? r : (r & 0x3 | 0x8); return v.toString(16);
    });
  }
  function hydrate() {
    var c = sb();
    if (!c || HYDRATED) return Promise.resolve(ONLINE);
    HYDRATED = true;
    var uid = me().id;
    if (!uid || uid === 'me') { HYDRATED = false; return Promise.resolve(false); }
    return c.auth.getSession().then(function (r) {
      var u = r && r.data && r.data.session && r.data.session.user;
      if (!u) { HYDRATED = false; return false; }
      return Promise.all([
        c.from('student_public').select('id, display_name').limit(500),
        c.from('board_posts').select('*').order('created_at', { ascending: false }).limit(200),
        c.from('board_replies').select('*').order('created_at', { ascending: true }).limit(500),
        c.from('board_reactions').select('*').limit(4000),
        c.from('game_scores').select('*').eq('student_id', uid),
        c.from('progress').select('item_key').eq('student_id', uid).eq('kind', 'study')
      ]).then(function (res) {
        if (res[1].error || res[2].error) return false;
        (res[0].data || []).forEach(function (x) { NAME[x.id] = x.display_name; });
        var rx = res[3].data || [];
        var likes = {}, saves = {};
        rx.forEach(function (x) {
          var m = x.kind === 'save' ? saves : likes;
          (m[x.post_id] = m[x.post_id] || []).push(x.student_id);
        });
        var posts = (res[1].data || []).map(function (x) {
          return {
            id: x.id, kind: x.kind, by: x.student_id, subject: x.subject || '', chapter: x.chapter || '',
            title: x.title, summary: x.summary || '', points: x.key_points || [], video: x.youtube_id || '',
            views: x.views || 0, likes: likes[x.id] || [], saves: saves[x.id] || [],
            solved: !!x.solved_at, at: new Date(x.created_at).getTime()
          };
        });
        var replies = (res[2].data || []).map(function (x) {
          return {
            id: x.id, post: x.post_id, by: x.student_id, body: x.body || '', video: x.video_url || '',
            parent: x.parent_id || null, helpful: !!x.helpful, at: new Date(x.created_at).getTime()
          };
        });
        var stations = {};
        (res[5].data || []).forEach(function (x) { stations[x.item_key] = 1; });
        var best = 0;
        (res[4].data || []).forEach(function (x) { if ((x.score || 0) > best) best = x.score; });
        S = { v: 1, posts: posts, replies: replies, stations: stations, sprint: { best: best, games: 0 }, me: me() };
        ONLINE = true;
        return true;
      });
    }).catch(function () { HYDRATED = false; ONLINE = false; return false; });
  }
  function push(q) { try { if (q && q.then) q.then(function (r) { if (r && r.error) { (window.__pushErr = window.__pushErr || []).push(String(r.error.code) + ':' + String(r.error.message) + ':' + String(r.error.details || '')); } }); if (q && q.catch) q.catch(function (e) { (window.__pushErr = window.__pushErr || []).push('throw:' + String(e && e.message)); }); } catch (e) {} }


  function me() {
    var u = (window.Store && window.Store.currentUser && window.Store.currentUser()) || null;
    return { id: (u && u.id) || 'me', name: (u && u.name) || 'علي أحمد' };
  }
  function disp(id) { return id === me().id ? me().name : (NAME[id] || NAMES()[id] || 'طالب من المنصة'); }

  function timeAgo(ts) {
    var m = Math.round((now() - ts) / 60000);
    if (m < 1) return 'دلوقتي';
    if (m < 60) return 'قبل ' + m + ' دقيقة';
    var h = Math.round(m / 60);
    if (h < 24) return 'قبل ' + h + ' ساعة';
    var d = Math.round(h / 24);
    return d === 1 ? 'امبارح' : 'قبل ' + d + ' أيام';
  }

  function repliesOf(id) { return db().replies.filter(function (r) { return r.post === id; }); }
  function list(o) {
    o = o || {};
    var arr = db().posts.slice();
    if (o.kind && o.kind !== 'all') arr = arr.filter(function (p) { return p.kind === o.kind; });
    if (o.subject) arr = arr.filter(function (p) { return p.subject === o.subject; });
    if (o.q) {
      var q = String(o.q).trim();
      arr = arr.filter(function (p) { return (p.title + ' ' + p.summary + ' ' + (p.points || []).join(' ')).indexOf(q) > -1; });
    }
    arr.sort(function (a, b) { return b.at - a.at; });
    return arr.map(function (p) {
      return {
        id: p.id, kind: p.kind, by: p.by, byName: disp(p.by), subject: p.subject, chapter: p.chapter,
        title: p.title, summary: p.summary, points: p.points || [], video: p.video || '',
        views: p.views || 0, likes: (p.likes || []).length, saves: (p.saves || []).length,
        liked: (p.likes || []).indexOf(me().id) > -1, saved: (p.saves || []).indexOf(me().id) > -1,
        replies: repliesOf(p.id).length, solved: !!p.solved, ago: timeAgo(p.at), mine: p.by === me().id
      };
    });
  }
  function get(id) {
    var l = list().filter(function (p) { return p.id === id; })[0] || null;
    if (l) l.repliesList = repliesOf(id).sort(function (a, b) { return a.at - b.at; }).map(function (r) {
      return { id: r.id, by: r.by, byName: disp(r.by), body: r.body, video: r.video || '', helpful: !!r.helpful, ago: timeAgo(r.at), mine: r.by === me().id };
    });
    return l;
  }
  function add(o) {
    var c = ONLINE ? sb() : null;
    var p = {
      id: c ? newId() : uid('p'), kind: o.kind === 'request' ? 'request' : 'lesson', by: me().id,
      subject: o.subject || '', chapter: o.chapter || '', title: o.title || '', summary: o.summary || '',
      points: (o.points || []).filter(Boolean), video: o.video || '', views: 0, likes: [], saves: [],
      solved: false, at: now()
    };
    db().posts.unshift(p); save();
    if (c) push(c.from('board_posts').insert({
      id: p.id, student_id: me().id, kind: p.kind, title: p.title, summary: p.summary,
      key_points: p.points || [], youtube_id: p.video || null, subject: p.subject || null, chapter: p.chapter || null
    }));
    return p.id;
  }
  function toggle(kind, id) {
    var p = db().posts.filter(function (x) { return x.id === id; })[0]; if (!p) return false;
    var arr = kind === 'save' ? (p.saves = p.saves || []) : (p.likes = p.likes || []);
    var i = arr.indexOf(me().id);
    if (i > -1) arr.splice(i, 1); else arr.push(me().id);
    save();
    if (ONLINE) {
      var t = kind === 'save' ? 'save' : 'like', c = sb();
      if (i === -1) push(c.from('board_reactions').insert({ post_id: id, student_id: me().id, kind: t }));
      else push(c.from('board_reactions').delete().match({ post_id: id, student_id: me().id, kind: t }));
    }
    return i === -1;
  }
  function reply(postId, body, video, parentId) {
    if (!String(body || '').trim() && !video) return null;
    var c = ONLINE ? sb() : null;
    var r = { id: c ? newId() : uid('r'), post: postId, by: me().id, body: String(body || '').trim(), video: video || '', parent: parentId || null, helpful: false, at: now() };
    db().replies.push(r); save();
    if (c) push(c.from('board_replies').insert({
      id: r.id, post_id: postId, student_id: me().id, body: r.body, video_url: r.video || null, parent_id: r.parent || null
    }));
    return r.id;
  }
  function helpful(replyId) {
    var on = false;
    db().replies.forEach(function (r) { if (r.id === replyId) { r.helpful = !r.helpful; on = r.helpful; } });
    save();
    if (ONLINE) push(sb().from('board_replies').update({ helpful: on }).eq('id', replyId));
  }
  function solve(id) {
    var on = false;
    db().posts.forEach(function (p) { if (p.id === id) { p.solved = !p.solved; on = p.solved; } });
    save();
    if (ONLINE) push(sb().from('board_posts').update({ solved_at: on ? new Date().toISOString() : null }).eq('id', id));
  }
  function view(id) {
    db().posts.forEach(function (p) { if (p.id === id) p.views = (p.views || 0) + 1; });
    save();
    if (ONLINE) push(sb().rpc('board_view', { p_post: id }));
  }
  function stats() {
    var p = db().posts, r = db().replies, st = {};
    p.forEach(function (x) { st[x.by] = 1; }); r.forEach(function (x) { st[x.by] = 1; });
    return {
      students: Object.keys(st).length,
      lessons: p.filter(function (x) { return x.kind === 'lesson'; }).length,
      requests: p.filter(function (x) { return x.kind === 'request'; }).length,
      solved: p.filter(function (x) { return x.solved; }).length,
      replies: r.length,
      interactions: p.reduce(function (n, x) { return n + (x.likes || []).length + (x.saves || []).length; }, 0) + r.filter(function (x) { return x.helpful; }).length
    };
  }

  function points() {
    var p = db().posts, r = db().replies, st = db().stations || {}, sp = db().sprint || { best: 0 };
    var mine = p.filter(function (x) { return x.by === me().id; });
    var myRep = r.filter(function (x) { return x.by === me().id; });
    var likesGot = mine.reduce(function (n, x) { return n + (x.likes || []).length; }, 0);
    var helpfulGot = myRep.filter(function (x) { return x.helpful; }).length;
    var stations = Object.keys(st).filter(function (k) { return st[k]; }).length;
    var parts = {
      lessons: mine.filter(function (x) { return x.kind === 'lesson'; }).length * 20,
      requests: mine.filter(function (x) { return x.kind === 'request'; }).length * 5,
      replies: myRep.length * 10,
      helpful: helpfulGot * 15,
      likes: likesGot * 2,
      stations: stations * 5,
      sprint: Math.round((sp.best || 0) / 10)
    };
    parts.total = parts.lessons + parts.requests + parts.replies + parts.helpful + parts.likes + parts.stations + parts.sprint;
    return parts;
  }
  function badges() {
    var P = points(), sp = db().sprint || { best: 0 };
    return [
      { k: 'شارح معتمد', d: 'نشرت شرح على لوحة الطلبة', on: P.lessons >= 20, ic: 'medal' },
      { k: 'منقذ الأسبوع', d: 'ردودك اتحددت «إجابة مفيدة»', on: P.helpful >= 15, ic: 'spark' },
      { k: 'أعلى مساهم', d: 'عدّيت ١٥٠ نقطة', on: P.total >= 150, ic: 'chart' },
      { k: 'بطل السبرنت', d: 'أعلى رقم ٢٠٠ في سبرنت المذاكرة', on: (sp.best || 0) >= 200, ic: 'video' },
      { k: 'مساعد جديد', d: 'أول رد ليك على طلب مساعدة', on: P.replies > 0, ic: 'user' },
      { k: 'مذاكر منتظم', d: 'خلّصت ٤ محطات من طريقة المذاكرة', on: P.stations >= 20, ic: 'book' }
    ];
  }
  function weekTop() {
    var base = { s1: 120, s2: 265, s3: 180, s4: 95, s5: 210, s6: 150, s7: 75 };
    var rows = Object.keys(base).map(function (k) { return { id: k, name: disp(k), pts: base[k] }; });
    rows.push({ id: me().id, name: me().name, pts: points().total, me: true });
    rows.sort(function (a, b) { return b.pts - a.pts; });
    return rows.map(function (r, i) { r.rank = i + 1; return r; });
  }

  var STEPS = [
    { k: 'fahm', n: 'فهم', d: 'اقرا الدرس مرة بتركيز وسجّل اللي وقفت عنده', m: 20 },
    { k: 'sharh', n: 'شرح', d: 'شوف فيديو الشرح واكتب الفكرة بكلامك', m: 20 },
    { k: 'tatbiq', n: 'تطبيق', d: 'حل مسألة أو سؤال من غير ما تبص للإجابة', m: 20 },
    { k: 'muraja', n: 'مراجعة', d: 'راجع أهم النقاط وامتحن نفسك في آخر الباب', m: 20 }
  ];
  function paths() {
    var subs = (window.SUBJECTS || []).filter(function (s) { return !s.hidden; });
    var out = [];
    function mk(s, suffix, ch, i) {
      return {
        key: s.id + (suffix || ''), name: s.name + (suffix ? ' · ' + (ch ? ch.name : '') : ''),
        chapter: ch ? ch.name : '', chapterN: ch ? ch.n : 1,
        track: (s.tracks && s.tracks.length === 1 && s.tracks[0] === 'math') ? 'math' : (s.tracks && s.tracks.indexOf('math') > -1 ? 'both' : 'science'),
        stations: STEPS.map(function (st) { return { key: s.id + (suffix || '') + ':' + st.k, n: st.n, d: st.d, m: st.m, step: st.k }; })
      };
    }
    subs.forEach(function (s, i) {
      var chs = (s.chapters || []).filter(function (c) { return c.n; });
      out.push(mk(s, '', chs[0], i));
    });
    var k = 0;
    while (out.length < 9 && subs.length) {
      var s = subs[k % subs.length], chs = (s.chapters || []).filter(function (c) { return c.n; });
      var ch = chs[(1 + k) % (chs.length || 1)];
      out.push(mk(s, '-' + (k + 1), ch, k)); k++;
      if (k > 30) break;
    }
    return out.slice(0, 9);
  }
  function stationDone(key) { return !!(db().stations || {})[key]; }
  function setStation(key, on) {
    db().stations = db().stations || {};
    if (on) db().stations[key] = 1; else delete db().stations[key];
    save();
    if (ONLINE) {
      var c = sb();
      if (on) push(c.from('progress').upsert({ student_id: me().id, kind: 'study', item_key: key, score: 1, total: 1, best_score: 1, completed_at: new Date().toISOString(), updated_at: new Date().toISOString() }, { onConflict: 'student_id,kind,item_key' }));
      else push(c.from('progress').delete().match({ student_id: me().id, kind: 'study', item_key: key }));
    }
  }
  function pathProgress(p) {
    var done = p.stations.filter(function (s) { return stationDone(s.key); }).length;
    return { done: done, total: p.stations.length, pct: Math.round(done / p.stations.length * 100) };
  }
  function plan() {
    var all = paths(), next = null;
    for (var i = 0; i < all.length && !next; i++) {
      for (var j = 0; j < all[i].stations.length; j++) {
        if (!stationDone(all[i].stations[j].key)) { next = { path: all[i], station: all[i].stations[j], idx: j }; break; }
      }
    }
    var started = Object.keys(db().stations || {}).length > 0;
    return {
      steps: [
        { n: 'سخّن خمس دقايق', d: 'افتكر آخر درس قريته', m: 5, done: started },
        { n: 'ذاكر ٢٥ دقيقة', d: next ? next.station.n + ' — ' + next.path.name : 'كل المسارات خلصت', m: 25, done: false },
        { n: 'راجع خمس دقايق', d: 'اكتب ٣ حاجات فهمتها النهاردة', m: 5, done: false }
      ],
      next: next
    };
  }
  function sprintBest() { return (db().sprint || {}).best || 0; }
  function wkKey() {
    var d = new Date(); var t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    var dn = (t.getUTCDay() + 6) % 7; t.setUTCDate(t.getUTCDate() - dn + 3);
    var f = new Date(Date.UTC(t.getUTCFullYear(), 0, 4));
    var fn = (f.getUTCDay() + 6) % 7; f.setUTCDate(f.getUTCDate() - fn + 3);
    var w = 1 + Math.round((t - f) / 604800000);
    return t.getUTCFullYear() + '-W' + (w < 10 ? '0' : '') + w;
  }

  function setSprint(score) {
    db().sprint = db().sprint || { best: 0, games: 0 };
    db().sprint.games = (db().sprint.games || 0) + 1;
    if (score > (db().sprint.best || 0)) db().sprint.best = score;
    save();
    if (ONLINE) push(sb().from('game_scores').upsert({
      student_id: me().id, game: 'sprint', week: wkKey(),
      score: db().sprint.best || 0, plays: db().sprint.games || 1, updated_at: new Date().toISOString()
    }, { onConflict: 'student_id,game,week' }));
  }

  window.Extras = {
    me: me, list: list, get: get, add: add, toggle: toggle, reply: reply, helpful: helpful, solve: solve, view: view,
    stats: stats, points: points, badges: badges, weekTop: weekTop, disp: disp, timeAgo: timeAgo,
    paths: paths, stationDone: stationDone, setStation: setStation, pathProgress: pathProgress, plan: plan,
    sprintBest: sprintBest, setSprint: setSprint, steps: STEPS, hydrate: hydrate, online: function () { return ONLINE; }
  };
})();
