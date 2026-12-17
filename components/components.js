(function () {
  // Basis-Pfad der Website bestimmen:
  // - eigene Domain (kgv-am-bahnhof-holleben.de) und lokaler Server: "/"
  // - GitHub-Pages-Adresse (…github.io/kgv-am-bahnhof-holleben/): "/kgv-am-bahnhof-holleben/"
  var basePath = location.hostname.endsWith('github.io')
    ? '/kgv-am-bahnhof-holleben/'
    : '/';

  var base = document.createElement('base');
  base.href = basePath;
  document.head.insertBefore(base, document.head.firstChild);

  // Komponenten immer relativ zum Website-Stamm laden
  var root = basePath + 'components/';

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
    // Aktiven Menüpunkt markieren
    var path = location.pathname;
    if (path === basePath || path === basePath + 'index.html') path = basePath + 'aktuelles.html';
    var inParzellen = path.indexOf(basePath + 'parzellen/') === 0;
    document.querySelectorAll('.nav-links a').forEach(function (a) {
      var href = new URL(a.href).pathname;
      if (href === path || (inParzellen && href.indexOf(basePath + 'parzellen/') === 0)) {
        a.classList.add('active');
      }
    });
  });
})();
