// Language on the sub pages (privacy, terms, imprint, support, Android pages, 404). German is binding, English the
// translation; both are in the HTML. The line in <head> has already picked the language before paint:
// ?lang=de|en, then the last choice (localStorage "lang", shared with the landing page), then the browser.
// This file swaps the labels marked data-en, marks the current language and saves a new choice.
(function () {
  var d = document.documentElement;
  function set(l) {
    d.lang = l;
    d.dataset.lang = l;
    document.querySelectorAll('[data-en]').forEach(function (el) {
      if (el.dataset.de === undefined) el.dataset.de = el.innerHTML;
      el.innerHTML = l === 'en' ? el.dataset.en : el.dataset.de;
    });
    var t = document.querySelector('title');
    if (t && t.dataset.en) {
      if (t.dataset.de === undefined) t.dataset.de = t.textContent;
      document.title = l === 'en' ? t.dataset.en : t.dataset.de;
    }
    document.querySelectorAll('[data-sprache-aktuell]').forEach(function (el) { el.textContent = l.toUpperCase(); });
    document.querySelectorAll('.sprache summary').forEach(function (s) {
      s.setAttribute('aria-label', l === 'en' ? 'Language: English' : 'Sprache: Deutsch');
    });
    document.querySelectorAll('[data-sprache]').forEach(function (b) {
      b.setAttribute('aria-current', b.dataset.sprache === l ? 'true' : 'false');
    });
  }
  set(d.dataset.lang === 'en' ? 'en' : 'de');
  document.querySelectorAll('[data-sprache]').forEach(function (b) {
    b.addEventListener('click', function () {
      try { localStorage.setItem('lang', b.dataset.sprache); } catch (e) {}
      set(b.dataset.sprache);
      document.querySelectorAll('details.sprache[open]').forEach(function (x) { x.open = false; });
    });
  });
  document.addEventListener('click', function (e) {
    document.querySelectorAll('details.sprache[open]').forEach(function (x) { if (!x.contains(e.target)) x.open = false; });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') document.querySelectorAll('details.sprache[open]').forEach(function (x) { x.open = false; });
  });
})();
