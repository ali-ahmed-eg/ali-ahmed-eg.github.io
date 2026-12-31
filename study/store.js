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
  var reads = {};         /* الإشعارات اللي الطالب قراها: key -> عدد الدروس وقت القراءة */
  var opened = {};        /* الدروس اللي فتحها الطالب: key -> {title,first,last} */

  function norm(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }
  function codeKey(s) { return norm(s).toUpperCase().replace(/\s+/g, ''); }
  function mail(code) { return codeKey(code).toLowerCase() + DOMAIN; }
  function digits(s) { return String(s == null ? '' : s).replace(/[^0-9]/g, ''); }
  /* رقم مصري: 01xxxxxxxxx / 1xxxxxxxxx / 201xxxxxxxxx كلهم بيبقوا نفس الرقم */
  function normPhone(s) {
    var d = digits(s);
    if (/^01[0125][0-9]{8}$/.test(d)) return '2' + d;
    if (/^1[0125][0-9]{8}$/.test(d)) return '20' + d;
    if (/^201[0125][0-9]{8}$/.test(d)) return d;
    return '';
  }
  function identMail(id) { var ph = normPhone(id); return ph ? ph + DOMAIN : mail(id); }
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

  function metaTrack() {
    /* المسار كله محفوظ في بيانات الحساب (metadata) — عمود الطلبة بيقبل علوم/رياضة بس */
    return sb().auth.getUser().then(function (r) {
      var m = (r && r.data && r.data.user && r.data.user.user_metadata) || {};
      var t = m.track;
      if (t === 'azhar-med' || t === 'azhar-eng') t = 'azhar-science';
      if (t === 'azhar-lit') t = 'azhar-literary';
      return (t === 'literary' || t === 'science' || t === 'math' || t === 'azhar' || t === 'azhar-science' || t === 'azhar-literary') ? t : '';
    }, function () { return ''; });
  }

  function profile(uid, fallbackName) {
    return sb().from('students').select('display_name, student_code, track, phone, gender').eq('id', uid).maybeSingle().then(function (r) {
      if (r.error) throw new Error('مش قادر أقرا بيانات الحساب، جرب تاني');
      var row = r.data || {};
      return metaTrack().then(function (mt) {
        var tk = mt || row.track || '';
        if (row.display_name || row.student_code) return { id: uid, name: norm(row.display_name), code: row.student_code || '', track: tk, phone: row.phone || '', gender: row.gender || '' };
        return { id: uid, name: norm(fallbackName), code: '', track: tk, phone: '', gender: row.gender || '' };
      });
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
        return Promise.all([loadFeedback(), loadOpened(), loadReads()]).then(function () { return db; });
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

  /* الإشعارات المقروءة من جدول notification_reads: صف لكل طالب لكل إشعار */
  function loadReads() {
    reads = {};
    if (!session) return Promise.resolve(reads);
    return sb().from('notification_reads').select('notif_key,seen_count').eq('student_id', session.id)
      .then(function (r) {
        if (r.error) return reads;
        (r.data || []).forEach(function (row) { reads[row.notif_key] = row.seen_count || 0; });
        return reads;
      }).catch(function () { return reads; });
  }

  var Store = {
    getReads: function () { return reads || {}; },

    markNotifsRead: function (items) {
      if (!session || !items || !items.length) return Promise.resolve(false);
      var now = new Date().toISOString();
      var rows = items.map(function (i) { reads[i.key] = i.count; return { student_id: session.id, notif_key: i.key, seen_count: i.count, read_at: now }; });
      return sb().from('notification_reads').upsert(rows, { onConflict: 'student_id,notif_key' })
        .then(function (r) { if (r.error) throw r.error; return true; })
        .catch(function () { return false; });
    },

    savePush: function (sub) {
      if (!session) return fail('ادخل بحسابك الأول');
      var j = sub && sub.toJSON ? sub.toJSON() : sub;
      if (!j || !j.endpoint || !j.keys) return fail('الاشتراك مش كامل');
      return sb().from('push_subscriptions')
        .upsert([{ student_id: session.id, endpoint: j.endpoint, p256dh: j.keys.p256dh, auth: j.keys.auth, user_agent: String(navigator.userAgent || '').slice(0, 200) }], { onConflict: 'endpoint' })
        .then(function (r) { if (r.error) throw r.error; return true; })
        .catch(function () { throw new Error('مش قادر أسجل الإشعارات، جرب تاني'); });
    },

    ready: function () {
      var p;
      try { p = sb().auth.getSession(); } catch (e) { return Promise.resolve(null); }
      return p.then(function (r) {
        var s = r && r.data && r.data.session;
        if (!s) { session = null; progress = null; return null; }
        var meta = (s.user && s.user.user_metadata) || {};
        return profile(s.user.id, meta.name).then(function (pr) {
          pr.email = (s.user && s.user.email) || '';
          if (!pr.phone) pr.phone = normPhone(String(pr.email).split('@')[0]);
          session = pr;
          return loadProgress();
        }).then(function () { return session; });
      }).catch(function () { return null; });
    },

    createAccount: function (data) {
      data = data || {};
      var nm = norm(data.name), pw = String(data.password == null ? '' : data.password);
      var ph = normPhone(data.phone);
      if (!nm) return fail('اكتب اسمك');
      if (!ph) return fail('اكتب رقم تليفون مصري صح');
      if (pw.length < 8) return fail('كلمة السر ٨ حروف على الأقل');
      var rawTk = String(data.track || '');
      if (rawTk === 'azhar-med' || rawTk === 'azhar-eng') rawTk = 'azhar-science';
      if (rawTk === 'azhar-lit') rawTk = 'azhar-literary';
      var tk = (rawTk === 'math' || rawTk === 'literary' || rawTk === 'azhar' || rawTk === 'azhar-science' || rawTk === 'azhar-literary') ? rawTk : 'science';
      var code = newCode();
      var c = sb();
      return c.auth.signUp({ email: ph + DOMAIN, password: pw, options: { data: { name: nm, track: tk } } }).then(function (r) {
        if (r.error) {
          if (/already registered|already exists|user already/i.test(String(r.error.message || ''))) return fail('الرقم ده متسجل قبل كده، ادخل بيه');
          if (isAuthErr(r.error.message)) return fail('الرقم ده مستخدم، جرب تاني');
          return fail('مش قادر أعمل الحساب: ' + r.error.message);
        }
        if (!r.data || !r.data.session) return fail('الحساب اتعمل بس محتاج تأكيد من السيرفر، كلم الأستاذ');
        var u = r.data.user;
        var row = {
          id: u.id,
          display_name: nm,
          student_code: code,
          phone: ph,
          governorate: norm(data.governorate) || null,
          gender: norm(data.gender) || null,
          birthdate: data.birthdate ? String(data.birthdate) : null
        };
        return c.from('students').insert(row).then(function (ins) {
          if (ins.error) return fail('الحساب اتعمل بس بياناته ما اتحفظتش، جرب تدخل تاني');
          session = { id: u.id, name: nm, code: code, email: ph + DOMAIN, phone: ph, track: tk, gender: norm(data.gender) || '' };
          progress = {};
          /* المسار بيتحفظ على السيرفر — لو فشل الحساب بيكمل بمسار علوم */
          if (tk === 'science' || tk === 'math') {
            try { c.rpc('set_my_track', { p_track: tk }).then(function () {}, function () {}); } catch (e) {}
          }
          return session;
        });
      });
    },

    signIn: function (ident, password) {
      var c = sb();
      var raw = norm(ident);
      if (!raw) return fail('اكتب رقم تليفونك');
      var pw = String(password == null ? '' : password);
      var email = identMail(raw);
      function tryLogin(mail) { return c.auth.signInWithPassword({ email: mail, password: pw }); }
      /* الحساب ممكن يكون متعمل بكود والإيميل بتاعه ah-xxxx والرقم متسجل في بياناته بس،
         فلو الدخول المباشر فشل بنسأل السيرفر عن الإيميل الحقيقي اللي ورا الرقم ده */
      return tryLogin(email).then(function (r) {
        if (!r.error || !isAuthErr(r.error.message)) return r;
        return c.rpc('login_email', { p_input: raw }).then(function (q) {
          var alt = (q && q.data) ? String(q.data) : '';
          if (!alt || alt.toLowerCase() === email.toLowerCase()) return r;
          return tryLogin(alt).then(function (r2) {
            if (!r2.error) email = alt;
            return r2;
          });
        }, function () { return r; });
      }).then(function (r) {
        if (r.error) {
          if (isAuthErr(r.error.message)) return fail('الرقم أو كلمة السر غلط');
          return fail('مش قادر تدخل دلوقتي، جرب تاني');
        }
        var meta = (r.data.user && r.data.user.user_metadata) || {};
        return profile(r.data.user.id, meta.name).then(function (pr) {
          pr.email = email;
          pr.phone = normPhone(email.split('@')[0]);
          return pr;
        });
      }).then(function (pr) {
        session = pr;
        return loadProgress();
      }).then(function () { return session; });
    },

    fullProfile: function () {
      if (!session) return Promise.resolve(null);
      return sb().from('students')
        .select('display_name,student_code,governorate,gender,birthdate,track')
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
            birthdate: d.birthdate || '',
            track: d.track || ''
          };
        });
    },

    changePassword: function (oldPw, newPw) {
      if (!session) return fail('ادخل الأول');
      var np = String(newPw == null ? '' : newPw);
      if (np.length < 8) return fail('كلمة السر الجديدة ٨ حروف على الأقل');
      var c = sb();
      var loginEmail = session.email || mail(session.code);
      return c.auth.signInWithPassword({ email: loginEmail, password: String(oldPw == null ? '' : oldPw) }).then(function (r) {
        if (r.error) return fail('كلمة السر الحالية غلط');
        return c.auth.updateUser({ password: np }).then(function (u) {
          if (u.error) return fail('مش قادر أغيّر كلمة السر، جرب تاني');
          return true;
        });
      });
    },

    /* استعادة الباسورد بسؤال الأمان: مفيش إيميل حقيقي ولا رسايل، فالطالب بيثبت نفسه بالإجابة */
    recoveryQuestion: function (ident) {
      var raw = norm(ident);
      if (!raw) return fail('اكتب رقم تليفونك');
      return sb().rpc('recovery_question', { p_ident: raw }).then(function (r) {
        if (r.error) throw new Error('مش قادر أجيب سؤال الأمان، جرب تاني');
        return String(r.data == null ? '' : r.data);
      });
    },

    resetPassword: function (ident, answer, newPw) {
      var raw = norm(ident), np = String(newPw == null ? '' : newPw);
      if (!raw) return fail('اكتب رقم تليفونك');
      if (!String(answer == null ? '' : answer).trim()) return fail('اكتب إجابة سؤال الأمان');
      if (np.length < 8) return fail('كلمة السر الجديدة ٨ حروف على الأقل');
      return sb().rpc('reset_with_answer', { p_ident: raw, p_answer: String(answer), p_new_password: np }).then(function (r) {
        if (r.error) throw new Error('مش قادر أغيّر كلمة السر، جرب تاني');
        var res = String(r.data == null ? '' : r.data);
        if (res === 'ok') return true;
        if (res === 'wrong') return fail('الإجابة غلط، جرب تاني');
        if (res === 'locked') return fail('جربت كتير غلط. استنى ربع ساعة وجرب تاني');
        if (res === 'noq') return fail('الحساب ده ملوش سؤال أمان، كلم مستر علي');
        if (res === 'nouser') return fail('مفيش حساب بالرقم أو الكود ده');
        if (res === 'weak') return fail('كلمة السر الجديدة ٨ حروف على الأقل');
        return fail('مش قادر أغيّر كلمة السر، جرب تاني');
      });
    },

    myRecovery: function () {
      if (!session) return Promise.resolve('');
      return sb().rpc('my_recovery', {}).then(function (r) {
        if (r.error) return '';
        return String(r.data == null ? '' : r.data);
      }).catch(function () { return ''; });
    },

    setRecovery: function (question, answer) {
      if (!session) return fail('ادخل الأول');
      var q = String(question == null ? '' : question).trim();
      var a = String(answer == null ? '' : answer);
      if (q.length < 3) return fail('اختار سؤال الأمان');
      if (a.trim().length < 3) return fail('اكتب إجابة سؤال الأمان');
      return sb().rpc('set_recovery', { p_question: q, p_answer: a }).then(function (r) {
        if (r.error) throw new Error('مش قادر أحفظ سؤال الأمان، جرب تاني');
        var res = String(r.data == null ? '' : r.data);
        if (res === 'ok') return true;
        if (res === 'bad_a') return fail('الإجابة قصيرة، اكتب كلمة أوضح');
        if (res === 'bad_q') return fail('اختار سؤال الأمان');
        return fail('مش قادر أحفظ سؤال الأمان، جرب تاني');
      });
    },

    /* كود استرجاع من الدعم: بيتحقق على السيرفر، لمرة واحدة، وبينتهي بعد نص ساعة */
    resetWithCode: function (ident, code, newPw) {
      var raw = norm(ident), np = String(newPw == null ? '' : newPw);
      var c = String(code == null ? '' : code).trim();
      if (!raw) return fail('اكتب رقم تليفونك');
      if (!c) return fail('اكتب كود الاسترجاع');
      if (np.length < 8) return fail('كلمة السر الجديدة ٨ حروف على الأقل');
      return sb().rpc('reset_with_code', { p_ident: raw, p_code: c, p_new_password: np }).then(function (r) {
        if (r.error) throw new Error('مش قادر أغيّر كلمة السر، جرب تاني');
        var res = String(r.data == null ? '' : r.data);
        if (res === 'ok') return true;
        if (res === 'wrong') return fail('الكود غلط، راجع الكود اللي وصلك');
        if (res === 'used') return fail('الكود ده استخدم قبل كده، اطلب كود جديد');
        if (res === 'expired') return fail('الكود خلصت مدته، اطلب كود جديد');
        if (res === 'locked') return fail('جربت كتير غلط على الكود ده، اطلب كود جديد');
        if (res === 'nocode') return fail('مفيش كود شغال للحساب ده، اطلب كود من الدعم');
        if (res === 'nouser') return fail('مفيش حساب بالرقم أو الكود ده');
        if (res === 'weak') return fail('كلمة السر الجديدة ٨ حروف على الأقل');
        return fail('مش قادر أغيّر كلمة السر، جرب تاني');
      });
    },

    signOut: function () {
      session = null; progress = null;
      try { return sb().auth.signOut().catch(function () {}); } catch (e) { return Promise.resolve(); }
    },

    needsPhone: function () { return !!(session && !session.phone); },

    /* الحسابات القديمة اللي دخلت بالكود: الرقم بيتحفظ في students.phone عن طريق دالة على السيرفر */
    setPhone: function (raw) {
      if (!session) return fail('ادخل الأول');
      var ph = normPhone(raw);
      if (!ph) return fail('اكتب رقم تليفون مصري صح');
      var local = ph.replace(/^20/, '0');
      return sb().rpc('set_my_phone', { p_phone: local }).then(function (r) {
        if (r.error) throw new Error('مش قادر أحفظ رقمك، جرب تاني');
        var res = String(r.data == null ? '' : r.data);
        if (res === 'ok') { session.phone = local; return local; }
        if (res === 'taken') return fail('الرقم ده متسجل على حساب تاني، كلم مستر علي على واتساب');
        if (res === 'bad') return fail('اكتب رقم تليفون مصري صح');
        if (res === 'no_auth') return fail('ادخل الأول');
        return fail('مش قادر أحفظ رقمك، جرب تاني');
      });
    },

    /* المسار: science أو math أو literary — بيتحفظ في metadata الحساب، والعمود القديم بيتحدّث لو ينفع */
    setTrack: function (raw) {
      if (!session) return fail('ادخل الأول');
      var tk = String(raw == null ? '' : raw);
      if (tk === 'azhar-med' || tk === 'azhar-eng') tk = 'azhar-science';
      if (tk === 'azhar-lit') tk = 'azhar-literary';
      if (tk !== 'science' && tk !== 'math' && tk !== 'literary' && tk !== 'azhar' && tk !== 'azhar-science' && tk !== 'azhar-literary') return fail('اختار مسارك: علوم ولا رياضة ولا أدبي ولا أزهر علمي ولا أزهر أدبي');
      return sb().auth.updateUser({ data: { track: tk } }).then(function (r) {
        if (r.error) return fail('مش قادر أغيّر المسار، جرب تاني');
        session.track = tk;
        /* العمود القديم في جدول الطلبة بيقبل علوم/رياضة بس — بنحدّثه من غير ما نعطّل التغيير */
        if (tk === 'science' || tk === 'math') {
          try { sb().rpc('set_my_track', { p_track: tk }).then(function () {}, function () {}); } catch (e) {}
        }
        return tk;
      });
    },

    currentUser: function () {
      return session ? { id: session.id, name: session.name, code: session.code, phone: session.phone || '', track: session.track || '', gender: session.gender || '' } : null;
    },

    /* تاريخ تفعيل اشتراك المعسكرات على الحساب ده (لو موجود) */
    campSince: function () {
      if (!sb) return Promise.reject(new Error('nosb'));
      return sb().from('camp_access').select('granted_at').eq('camp_id', 'all').limit(1).then(function (r) {
        if (r.error) throw r.error;
        return (r.data && r.data[0] && r.data[0].granted_at) || '';
      });
    },

    /* نداء دالة على السيرفر (زي التحقق من كود اشتراك) */
    rpc: function (fn, args) {
      if (!sb) return Promise.reject(new Error('nosb'));
      return sb().rpc(fn, args || {}).then(function (r) { if (r.error) throw r.error; return r.data; });
    },

    /* لينك مؤقت لملف في باكت خاص — السيرفر هو اللي بيولّده، ومابيديش لينك لحد مش مشترك */
    signedUrl: function (bucket, path, secs, download) {
      if (!session) return fail('ادخل بحسابك الأول');
      var opt = download ? { download: download } : undefined;
      return sb().storage.from(bucket).createSignedUrl(path, secs || 900, opt).then(function (r) {
        if (r.error) throw r.error;
        var u = (r.data && (r.data.signedUrl || r.data.signedURL)) || '';
        if (!u) throw new Error('مفيش لينك');
        if (u.charAt(0) === '/') u = URL_ + '/storage/v1' + u;
        return u;
      });
    },

    getProgress: function () { return progress || {}; },

    getFeedback: function () { return feedback || {}; },

    getNote: function (sid, key) { return (notes || {})[sid + '/' + key] || ''; },

    getOpened: function () { return opened || {}; },

    /* بيتسجل لما الطالب يبدأ يشوف الفيديو، مش لما الصفحة تفتح */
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

    /* ---------- استراحة · لودو: النتيجة بتتجمع على اليوم (جولات مكسوبة + نقط) ---------- */
    ludoDay: function () {
      var d = new Date();
      var m = d.getMonth() + 1, dd = d.getDate();
      return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (dd < 10 ? '0' : '') + dd;
    },

    ludoSubmit: function (points, won) {
      if (!session) return fail('ادخل بحسابك الأول عشان نتيجتك تتحفظ');
      var pts = Math.max(0, Math.round(Number(points) || 0));
      return sb().rpc('ludo_submit', { p_day: Store.ludoDay(), p_points: pts, p_won: !!won }).then(function (r) {
        if (r.error) throw new Error('مش قادر أحفظ النتيجة، جرب تاني');
        var res = r.data || {};
        if (!res.ok) {
          if (res.err === 'no_auth') throw new Error('ادخل بحسابك الأول');
          throw new Error('مش قادر أحفظ النتيجة');
        }
        return res.row || null;
      });
    },

    ludoTop: function () {
      if (!session) return Promise.resolve([]);
      return sb().rpc('ludo_top', { p_day: Store.ludoDay() }).then(function (r) {
        if (r.error) throw new Error('مش قادر أجيب اللوحة');
        return (r.data || []).map(function (x) {
          return { rank: x.rank, name: x.name, points: x.points, wins: x.wins, is_me: x.is_me };
        });
      });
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
