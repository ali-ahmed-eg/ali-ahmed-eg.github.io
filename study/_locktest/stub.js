(function () {
  var P = new URLSearchParams(location.search);
  var S = P.get('s') || 'a';
  var NOW = { s1: '2027-01-20T12:00:00Z', s2: '2027-01-20T12:00:00Z', s3: '2027-01-20T12:00:00Z',
              s4: '2026-12-31T12:00:00Z', s5: '2027-01-20T12:00:00Z',
              s6: '2026-12-31T12:00:00Z' }[S] || '2027-01-20T12:00:00Z';
  var fake = Date.parse(NOW);
  var realNow = Date.now;
  Date.now = function () { return fake; };
  var user = { id: 'test-lock-01', name: 'طالب تجربة', code: 'TEST01' };
  var done = { steps: { ex: 1, so: 1 }, exam: { best: 9, total: 10 } };
  var progress = { camps: {} };
  if (S !== 's1') progress.camps['pmidyear-bio-geo:1'] = done;
  if (S === 's6') { progress.camps['pmidyear-bio-geo:2'] = done; progress.camps['pmidyear-bio-geo:3'] = done; }
  /* مش بنقفل الپېيوول: بنحط علم الدفع المخزّن بس، عشان campOwner يفضل false والقلب يشتغل */
  try { localStorage.setItem('alowa-campok-test-lock-01', '1'); } catch (e) {}
  window.Store = {
    ready: function () { return Promise.resolve(); },
    currentUser: function () { return user; },
    getProgress: function () { return progress; },
    setProgress: function (d) { progress = d; return Promise.resolve(); },
    rpc: function (name) {
      if (name === 'owner_visits') return Promise.reject(new Error('not owner'));
      if (name === 'camp_has_access') return Promise.resolve(true);
      return Promise.resolve(null);
    },
    getOpened: function () { return {}; }, getFeedback: function () { return {}; },
    getReads: function () { return {}; }, getNote: function () { return ''; },
    markOpened: function () {}, setTrack: function () {}, needsPhone: function () { return false; },
    fullProfile: function () { return user; }, campSince: function () { return ''; },
    signedUrl: function () { return ''; }, signOut: function () { return Promise.resolve(); },
    signIn: function () { return Promise.resolve(user); }, setRecovery: function () {},
    setPhone: function () {}, savePush: function () {}, saveFeedback: function () {}
  };
  window.__TEST = { state: S, now: NOW };
})();
