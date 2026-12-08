/* منصة على احمد صلاح — حساب الطالب وتقدمه على سيرفر Supabase.
   كل المنصة بتكلم الـ Store بس، والمخزن بقى السيرفر: الحساب يفتح من أى جهاز والتقدم معاه.

   الواجهة:
     Store.ready()                       -> Promise  (تحمّل الجلسة والتقدم قبل أول رسم)
     Store.createAccount({name, governorate, gender, birthdate, password})
                                         -> Promise<{id, name, code}>
     Store.signIn(code, password)        -> Promise<{id, name, code}>
     Store.signOut()                     -> Promise
     Store.currentUser()                 -> {id, name, code} أو null
     Store.getProgress()                 -> كائن التقدم (المنصة بتعدّل فيه وبعدين تنادي setProgress)
     Store.setProgress(db)               -> Promise

   الدخول بكود الطالب + كلمة السر، لأن الأسماء بتتكرر.
   السيرفر بيدخل بالإيميل، فالطالب مش بيدخل إيميل: الكود بيتحول لإيميل داخلي مش ظاهر لحد.
   كلمة السر بتتشفر عند السيرفر (Supabase Auth)، والصفوف محمية بقواعد إن كل طالب يشوف صفوفه بس.
*/
(function () {
  'use strict';

  var URL_ = window.SUPABASE_URL;
  var KEY  = window.SUPABASE_ANON_KEY;
  var DOMAIN = '@students.alowa.local';   /* إيميل داخلي مش حقيقي، بيتعمل من الكود */

  var client = null;
  var session = null;     /* {id, name, code} */
  var progress = null;    /* كائن التقدم للحساب اللي داخل */
  var feedback = {};      /* تقييمات الدروس: sid/key -> نجوم */
  var notes = {};         /* ملاحظات الطالب على الدروس: sid/key -> نص */
  var opened = {};        /* الدروس اللي فتحها الطالب: key -> {title,first,last} */

  function norm(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }
  function codeKey(s) { return norm(s).toUpperCase().replace(/\s+/g, ''); }
  function mail(code) { return codeKey(code).toLowerCase() + DOMAIN; }
  function fail(msg) { return Promise.reject(new Error(msg)); }
  function isAuthErr(m) { return /invalid login|invalid credentials|invalid email or password/i.test(String(m || '')); }

  function newCode() { return 'AH-' + String(Math.floor(Math.random() * 9000) + 1000); }

  function sb() {
    if (!client) {
      if (!window.supabase || !URL_ || !KEY) throw new Error('مش قادر أوصل للسيرفر، اتأكد من النت وجرب تاني');
      client = window.supabase.createClient(URL_, KEY, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false }
      });
    }
    return client;
  }

  function profile(uid, fallbackName) {
    return sb().from('students').select('display_name, student_code').eq('id', uid).maybeSingle().then(function (r) {
      if (r.error) throw new Error('مش قادر أقرا بيانات الحساب، جرب تاني');
      if (r.data) return { id: uid, name: norm(r.data.display_name), code: r.data.student_code || '' };
      return { id: uid, name: norm(fallbackName), code: '' };
    });
  }

  function loadProgress() {
    if (!session) { progress = null; return Promise.resolve({}); }
    return sb().from('progress')
      .select('kind,item_key,score,total,best_score,completed_at,updated_at')
      .eq('student_id', session.id)
      .then(function (r) {
        if (r.error) throw new Error('مش قادر أجيب تقدمك، جرب تاني');
        var db = {};
        feedback = {};
        notes = {};
        (r.data || []).forEach(function (row) {
          if (row.kind !== 'exam') return;
          var parts = String(row.item_key || '').split('/');
          var sid = parts.shift();
          var k = parts.join('/');
          if (!sid || !k) return;
          if (!db[sid]) db[sid] = {};
          var best = row.best_score != null ? row.best_score : row.score;
          db[sid][k] = { exam: { best: best, total: row.total, at: row.completed_at || row.updated_at } };
        });
        progress = db;
        return Promise.all([loadFeedback(), loadOpened()]).then(function () { return db; });
      });
  }

  /* تقييمات الدروس من جدول lesson_feedback: صف واحد لكل طالب لكل درس */
  function loadFeedback() {
    if (!session) return Promise.resolve({});
    return sb().from('lesson_feedback')
      .select('lesson_key,rating,note')
      .eq('student_id', session.id)
      .then(function (r) {
        if (r.error) return {};   /* التقييم مش بيوقف المنصة، بنحاول تاني بعدين */
        feedback = {};
        notes = {};
        (r.data || []).forEach(function (row) {
          feedback[row.lesson_key] = row.rating;
          notes[row.lesson_key] = row.note || '';
        });
        return feedback;
      }).catch(function () { return {}; });
  }

  function rowsFrom(db) {
    var rows = [];
    Object.keys(db || {}).forEach(function (sid) {
      var s = db[sid] || {};
      Object.keys(s).forEach(function (k) {
        var e = s[k] && s[k].exam;
        if (!e || e.best == null) return;
        rows.push({
          student_id: session.id,
          kind: 'exam',
          item_key: sid + '/' + k,
          score: e.best,
          total: e.total == null ? null : e.total,
          best_score: e.best,
          completed_at: e.at || new Date().toISOString()
        });
      });
    });
    return rows;
  }

  /* الدروس اللي اتفتحت من جدول lesson_views: صف واحد لكل طالب لكل درس */
  function loadOpened() {
    if (!session) return Promise.resolve({});
    return sb().from('lesson_views')
      .select('lesson_key,title,first_opened_at,last_opened_at')
      .eq('student_id', session.id)
      .then(function (r) {
        if (r.error) return {};
        opened = {};
        (r.data || []).forEach(function (row) {
          opened[row.lesson_key] = { title: row.title || '', first: row.first_opened_at, last: row.last_opened_at };
        });
        return opened;
      }).catch(function () { return {}; });
  }

  var Store = {
    ready: function () {
      var p;
      try { p = sb().auth.getSession(); } catch (e) { return Promise.resolve(null); }
      return p.then(function (r) {
        var s = r && r.data && r.data.session;
        if (!s) { session = null; progress = null; return null; }
        var meta = (s.user && s.user.user_metadata) || {};
        return profile(s.user.id, meta.name).then(function (pr) {
          session = pr;
          return loadProgress();
        }).then(function () { return session; });
      }).catch(function () { return null; });
    },

    createAccount: function (data) {
      data = data || {};
      var nm = norm(data.name), pw = String(data.password == null ? '' : data.password);
      if (!nm) return fail('اكتب اسمك');
      if (pw.length < 8) return fail('كلمة السر ٨ حروف على الأقل');
      var code = newCode();
      var c = sb();
      return c.auth.signUp({ email: mail(code), password: pw, options: { data: { name: nm } } }).then(function (r) {
        if (r.error) {
          if (isAuthErr(r.error.message)) return fail('الكود ده مستخدم، جرب تاني');
          return fail('مش قادر أعمل الحساب: ' + r.error.message);
        }
        if (!r.data || !r.data.session) return fail('الحساب اتعمل بس محتاج تأكيد من السيرفر، كلم الأستاذ');
        var u = r.data.user;
        var row = {
          id: u.id,
          display_name: nm,
          student_code: code,
          governorate: norm(data.governorate) || null,
          gender: norm(data.gender) || null,
          birthdate: data.birthdate ? String(data.birthdate) : null
        };
        return c.from('students').insert(row).then(function (ins) {
          if (ins.error) return fail('الحساب اتعمل بس بياناته ما اتحفظتش، جرب تدخل تاني');
          session = { id: u.id, name: nm, code: code };
          progress = {};
          return session;
        });
      });
    },

    signIn: function (code, password) {
      var c = sb();
      var ck = codeKey(code);
      if (!ck) return fail('اكتب كود الطالب');
      return c.auth.signInWithPassword({ email: mail(ck), password: String(password == null ? '' : password) }).then(function (r) {
        if (r.error) {
          if (isAuthErr(r.error.message)) return fail('الكود أو كلمة السر غلط');
          return fail('مش قادر تدخل دلوقتي، جرب تاني');
        }
        var meta = (r.data.user && r.data.user.user_metadata) || {};
        return profile(r.data.user.id, meta.name);
      }).then(function (pr) {
        session = pr;
        return loadProgress();
      }).then(function () { return session; });
    },

    fullProfile: function () {
      if (!session) return Promise.resolve(null);
      return sb().from('students')
        .select('display_name,student_code,governorate,gender,birthdate')
        .eq('id', session.id).maybeSingle()
        .then(function (r) {
          if (r.error) throw new Error('مش قادر أقرا بيانات حسابك، جرب تاني');
          var d = r.data || {};
          return {
            id: session.id,
            name: norm(d.display_name) || session.name,
            code: d.student_code || session.code,
            governorate: d.governorate || '',
            gender: d.gender || '',
            birthdate: d.birthdate || ''
          };
        });
    },

    changePassword: function (oldPw, newPw) {
      if (!session) return fail('ادخل الأول');
      var np = String(newPw == null ? '' : newPw);
      if (np.length < 8) return fail('كلمة السر الجديدة ٨ حروف على الأقل');
      var c = sb();
      return c.auth.signInWithPassword({ email: mail(session.code), password: String(oldPw == null ? '' : oldPw) }).then(function (r) {
        if (r.error) return fail('كلمة السر الحالية غلط');
        return c.auth.updateUser({ password: np }).then(function (u) {
          if (u.error) return fail('مش قادر أغيّر كلمة السر، جرب تاني');
          return true;
        });
      });
    },

    signOut: function () {
      session = null; progress = null;
      try { return sb().auth.signOut().catch(function () {}); } catch (e) { return Promise.resolve(); }
    },

    currentUser: function () {
      return session ? { id: session.id, name: session.name, code: session.code } : null;
    },

    getProgress: function () { return progress || {}; },

    getFeedback: function () { return feedback || {}; },

    getNote: function (sid, key) { return (notes || {})[sid + '/' + key] || ''; },

    getOpened: function () { return opened || {}; },

    /* بيتسجل لما الطالب يبدأ يشوف الفيلم، مش لما الصفحة تفتح */
    markOpened: function (key, title) {
      if (!session || !key) return Promise.resolve(false);
      var now = new Date().toISOString();
      var prev = opened[key];
      opened[key] = { title: title || (prev && prev.title) || '', first: (prev && prev.first) || now, last: now };
      return sb().from('lesson_views')
        .upsert([{ student_id: session.id, lesson_key: key, title: title || null, last_opened_at: now }], { onConflict: 'student_id,lesson_key' })
        .then(function (r) { if (r.error) throw r.error; return true; })
        .catch(function () { return false; });
    },

    saveFeedback: function (sid, key, stars, note) {
      if (!session) return fail('ادخل بحسابك الأول عشان تقييمك يتحفظ');
      var k = sid + '/' + key;
      var n = String(note == null ? '' : note).replace(/\s+/g, ' ').trim().slice(0, 800);
      return sb().from('lesson_feedback')
        .upsert([{ student_id: session.id, lesson_key: k, rating: stars, note: n || null }], { onConflict: 'student_id,lesson_key' })
        .then(function (r) {
          if (r.error) throw r.error;
          feedback[k] = stars;
          notes[k] = n;
          return true;
        })
        .catch(function () { throw new Error('مش قادر أحفظ تقييمك، جرب تاني'); });
    },

    setProgress: function (db) {
      if (!session) return Promise.resolve();
      progress = db || {};
      var rows = rowsFrom(progress);
      if (!rows.length) return Promise.resolve();
      return sb().from('progress')
        .upsert(rows, { onConflict: 'student_id,kind,item_key' })
        .then(function (r) { if (r.error) throw r.error; })
        .catch(function () { /* التقدم محفوظ في الذاكرة، ونحاول تاني مع الحفظ اللي بعده */ });
    }
  };

  window.Store = Store;
})();
