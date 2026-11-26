/*
 * Early theme bootstrap loaded synchronously in <head> before CSS paint
 * so returning visitors do not see a flash of the wrong theme.
 */
(function () {
  var STORAGE_KEY = 'rpo-theme';
  try {
    var saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') {
      document.documentElement.dataset.theme = saved;
    }
  } catch (_err) {
    // Ignore storage errors in restricted or private browsing contexts.
  }
})();
