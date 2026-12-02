// Türkçe / English seçimi: ?lang=en|tr, yoksa tarayıcı dili. Çerez ya da
// depolama kullanılmaz; seçim bağlantılara ?lang olarak taşınır.
(function () {
  var param = new URLSearchParams(location.search).get('lang');
  var lang = param === 'en' || param === 'tr' ? param
    : ((navigator.language || 'tr').toLowerCase().indexOf('tr') === 0 ? 'tr' : 'en');
  function apply(next) {
    lang = next;
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-lang]').forEach(function (el) {
      el.hidden = el.getAttribute('data-lang') !== lang;
    });
    document.querySelectorAll('.langs button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.value === lang));
    });
    document.querySelectorAll('a[data-keep-lang]').forEach(function (a) {
      var url = new URL(a.getAttribute('href'), location.href);
      url.searchParams.set('lang', lang);
      a.href = url.pathname.split('/').pop() + url.search;
    });
    var title = document.querySelector('[data-lang="' + lang + '"] h1');
    if (title) {
      var name = title.textContent;
      document.title = name.indexOf('HearMe') === -1 ? 'HearMe — ' + name : name;
    }
  }
  document.querySelectorAll('.langs button').forEach(function (b) {
    b.addEventListener('click', function () {
      apply(b.value);
      history.replaceState(null, '', '?lang=' + b.value);
    });
  });
  apply(lang);
  window.hearmeLang = function () { return lang; };
})();
