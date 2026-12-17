(function () {
  var siteRoot = new URL('../', document.currentScript.src);

  var base = document.createElement('base');
  base.href = siteRoot.href;
  document.head.insertBefore(base, document.head.firstChild);

  var root = siteRoot.href + 'components/';

  function loadComponent(id, url) {
    return fetch(url)
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status + ' loading ' + url);
        return res.text();
      })
      .then(function (html) {
        var el = document.getElementById(id);
        if (el) {
          var tmp = document.createElement('div');
          tmp.innerHTML = html;
          el.replaceWith(tmp.firstElementChild);
        }
      })
      .catch(function (e) {
        console.error('[components.js]', e.message);
      });
  }

  Promise.all([
    loadComponent('nav-placeholder',    root + 'nav.html'),
    loadComponent('footer-placeholder', root + 'footer.html'),
  ]).then(function () {
    var path = location.pathname.replace(/\/$/, '') || siteRoot.pathname + 'aktuelles.html';
    document.querySelectorAll('.nav-links a').forEach(function (a) {
      var href = new URL(a.href).pathname;
      if (href === path || (path.startsWith(siteRoot.pathname + 'parzellen') && href.includes('/parzellen'))) {
        a.classList.add('active');
      }
    });
  });
})();
