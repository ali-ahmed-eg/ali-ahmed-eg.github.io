/* منصة على احمد صلاح — حساب الطالب وتقدمه في واجهة واحدة.
   كل المنصة بتكلم الـ Store بس، فلو غيرنا المخزن لسيرفر (Supabase) بيتغير الملف ده لوحده.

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
   المخزن الحالي: الجهاز نفسه (localStorage). كلمات السر PBKDF2 مش نص صريح.
*/
(function () {
  'use strict';

  var ACCOUNTS = 'alowa.accounts.v2';   /* الحسابات على الجهاز، مفهرسة بكود الطالب */
  var SESSION  = 'alowa.session.v2';    /* مين داخل دلوقتي */
  var PROG     = 'alowa.progress.v1.';  /* تقدم كل حساب لوحده، بمفتاح رقم الحساب */
  var LEGACY   = 'alowa.study.v6';      /* تقدم النسخة القديمة (من غير حساب) */
  var MIGRATED = 'alowa.migrated.v1';   /* اتنقل مرة واحدة بس لأول حساب على الجهاز */
  var ITER = 120000;

  var session = null;    /* {id, name, code} */
  var progress = null;   /* كائن التقدم للحساب اللي داخل */

  function ls(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function del(k) { try { localStorage.removeItem(k); } catch (e) {} }
  function jget(k, d) { try { return JSON.parse(ls(k) || 'null') || d; } catch (e) { return d; } }

  function norm(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }
  function codeKey(s) { return norm(s).toUpperCase().replace(/\s+/g, ''); }
  function uid() { return 'a' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
  function fail(msg) { return Promise.reject(new Error(msg)); }

  function b64(buf) {
    var b = new Uint8Array(buf), s = '';
    for (var i = 0; i < b.length; i++) s += String.fromCharCode(b[i]);
    return btoa(s);
  }
  function unb64(s) {
    var raw = atob(s), b = new Uint8Array(raw.length);
    for (var i = 0; i < raw.length; i++) b[i] = raw.charCodeAt(i);
    return b;
  }
  function salt() {
    var b = new Uint8Array(16);
    (window.crypto || {}).getRandomValues(b);
    return b64(b);
  }
  function hash(pw, s) {
    if (!(window.crypto && window.crypto.subtle)) return fail('المتصفح ده مش بيدعم تشفير كلمة السر');
    var enc = new TextEncoder();
    return window.crypto.subtle.importKey('raw', enc.encode(pw), { name: 'PBKDF2' }, false, ['deriveBits'])
      .then(function (k) {
        return window.crypto.subtle.deriveBits({ name: 'PBKDF2', salt: unb64(s), iterations: ITER, hash: 'SHA-256' }, k, 256);
      })
      .then(b64);
  }

  function accounts() { return jget(ACCOUNTS, {}); }
  function saveAccounts(a) { set(ACCOUNTS, JSON.stringify(a)); }

  function newCode(a) {
    for (var i = 0; i < 40; i++) {
      var c = 'AH-' + String(Math.floor(Math.random() * 9000) + 1000);
      if (!a[c]) return c;
    }
    return 'AH-' + Date.now().toString(36).toUpperCase();
  }

  function loadProgress() {
    if (!session) { progress = null; return; }
    progress = jget(PROG + session.id, {});
  }

  function setSession(acc) {
    session = { id: acc.id, name: norm(acc.name), code: acc.code };
    set(SESSION, JSON.stringify(session));
    loadProgress();
    return session;
  }

  var Store = {
    ready: function () {
      var s = jget(SESSION, null);
      if (s && s.id) { session = { id: s.id, name: norm(s.name), code: s.code }; loadProgress(); }
      return Promise.resolve(Store.currentUser());
    },

    createAccount: function (data) {
      data = data || {};
      var nm = norm(data.name), pw = String(data.password == null ? '' : data.password);
      if (!nm) return fail('اكتب اسمك');
      if (pw.length < 8) return fail('كلمة السر ٨ حروف على الأقل');
      var a = accounts(), c = newCode(a), s = salt();
      return hash(pw, s).then(function (h) {
        var acc = {
          id: uid(),
          name: nm,
          governorate: norm(data.governorate),
          gender: norm(data.gender),
          birthdate: norm(data.birthdate),
          code: c,
          salt: s,
          hash: h,
          at: new Date().toISOString()
        };
        a[c] = acc; saveAccounts(a);
        setSession(acc);
        /* أول حساب على الجهاز بياخد تقدم النسخة القديمة مرة واحدة */
        if (!ls(MIGRATED)) {
          var old = jget(LEGACY, null);
          if (old && typeof old === 'object' && Object.keys(old).length) {
            progress = old;
            set(PROG + acc.id, JSON.stringify(old));
          }
          set(MIGRATED, '1');
        }
        return Store.currentUser();
      });
    },

    signIn: function (code, password) {
      var pw = String(password == null ? '' : password);
      var acc = accounts()[codeKey(code)];
      if (!acc) return fail('الكود أو كلمة السر غلط');
      return hash(pw, acc.salt).then(function (h) {
        if (h !== acc.hash) return fail('الكود أو كلمة السر غلط');
        return setSession(acc);
      });
    },

    signOut: function () {
      session = null; progress = null;
      del(SESSION);
      return Promise.resolve();
    },

    currentUser: function () {
      return session ? { id: session.id, name: session.name, code: session.code } : null;
    },

    getProgress: function () { return progress || {}; },

    setProgress: function (db) {
      if (!session) return Promise.resolve();
      progress = db || {};
      set(PROG + session.id, JSON.stringify(progress));
      return Promise.resolve();
    }
  };

  window.Store = Store;
})();
