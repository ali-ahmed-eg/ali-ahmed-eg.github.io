/* منصة على احمد صلاح — حساب الطالب وتقدمه في واجهة واحدة.
   كل المنصة بتكلم الـ Store بس، فلو غيرنا المخزن لسيرفر (Supabase) بيتغير الملف ده لوحده.

   الواجهة:
     Store.ready()                     -> Promise  (بتحمّل الجلسة والتقدم قبل أول رسم)
     Store.createAccount(name, pass)   -> Promise<{id, name}>
     Store.signIn(name, pass)          -> Promise<{id, name}>
     Store.signOut()                   -> Promise
     Store.currentUser()               -> {id, name} أو null
     Store.getProgress()               -> كائن التقدم (المنصة بتعدّل فيه وبعدين تنادي setProgress)
     Store.setProgress(db)             -> Promise

   المخزن الحالي: الجهاز نفسه (localStorage). كلمات السر بتتخزن مشفرة بـ PBKDF2، مش نص صريح.
*/
(function () {
  'use strict';

  var ACCOUNTS = 'alowa.accounts.v1';   /* فهرس الحسابات على الجهاز */
  var SESSION  = 'alowa.session.v1';    /* مين داخل دلوقتي */
  var PROG     = 'alowa.progress.v1.';  /* تقدم كل حساب لوحده */
  var LEGACY   = 'alowa.study.v6';      /* تقدم النسخة القديمة (من غير حساب) */
  var MIGRATED = 'alowa.migrated.v1';   /* اتنقل مرة واحدة بس لأول حساب على الجهاز */
  var ITER = 120000;

  var session = null;    /* {id, name} */
  var progress = null;   /* كائن التقدم للحساب اللي داخل */

  function ls(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function del(k) { try { localStorage.removeItem(k); } catch (e) {} }
  function jget(k, d) { try { return JSON.parse(ls(k) || 'null') || d; } catch (e) { return d; } }

  function norm(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }
  function keyOf(name) { return norm(name).toLowerCase(); }
  function uid() { return 'a' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
  function fail(msg) { var e = new Error(msg); return Promise.reject(e); }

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

  function loadProgress() {
    if (!session) { progress = null; return; }
    progress = jget(PROG + session.id, {});
  }

  function setSession(acc) {
    session = { id: acc.id, name: acc.name };
    set(SESSION, JSON.stringify(session));
    loadProgress();
    return session;
  }

  var Store = {
    ready: function () {
      var s = jget(SESSION, null);
      if (s && s.id) { session = { id: s.id, name: norm(s.name) }; loadProgress(); }
      return Promise.resolve(Store.currentUser());
    },

    createAccount: function (name, password) {
      var nm = norm(name), pw = String(password == null ? '' : password);
      if (pw.length < 4) return fail('كلمة السر ٤ حروف على الأقل');
      var a = accounts(), key = keyOf(nm);
      if (a[key]) return fail('الاسم ده مستخدم قبل كده');
      var s = salt();
      return hash(pw, s).then(function (h) {
        var acc = { id: uid(), name: nm, salt: s, hash: h, at: new Date().toISOString() };
        a[key] = acc; saveAccounts(a);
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

    signIn: function (name, password) {
      var pw = String(password == null ? '' : password);
      var acc = accounts()[keyOf(name)];
      if (!acc) return fail('الاسم أو كلمة السر غلط');
      return hash(pw, acc.salt).then(function (h) {
        if (h !== acc.hash) return fail('الاسم أو كلمة السر غلط');
        return setSession(acc);
      });
    },

    signOut: function () {
      session = null; progress = null;
      del(SESSION);
      return Promise.resolve();
    },

    currentUser: function () { return session ? { id: session.id, name: session.name } : null; },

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
