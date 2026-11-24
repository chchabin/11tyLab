/*
 * Mise à jour automatique du site.
 * Chaque build génère un identifiant (site.version) écrit dans la balise
 * <meta name="site-version"> et dans version.json. Le navigateur compare
 * régulièrement les deux : s'ils diffèrent, une nouvelle version a été publiée
 * (GitHub Pages ou free.fr) et la page est rechargée sans passer par le cache.
 */
(function () {
    'use strict';

    var INTERVAL = 5 * 60 * 1000; // vérification toutes les 5 minutes
    var script = document.currentScript;
    var meta = document.querySelector('meta[name="site-version"]');
    if (!script || !meta) return;

    var current = meta.content;
    var versionUrl = script.dataset.versionUrl;

    // Inutile en développement : Eleventy recharge déjà la page.
    if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return;

    // Retire le paramètre ?_v= ajouté lors du rechargement forcé.
    var url = new URL(location.href);
    if (url.searchParams.has('_v')) {
        url.searchParams.delete('_v');
        history.replaceState(null, '', url.toString());
    }

    function checkVersion() {
        fetch(versionUrl + '?t=' + Date.now(), { cache: 'no-store' })
            .then(function (r) { return r.ok ? r.json() : null; })
            .then(function (data) {
                if (!data || !data.version || data.version === current) return;
                // Évite une boucle si le serveur sert encore l'ancienne page.
                if (sessionStorage.getItem('site-version-tried') === data.version) return;
                sessionStorage.setItem('site-version-tried', data.version);

                var target = new URL(location.href);
                target.searchParams.set('_v', data.version); // URL neuve = HTML non mis en cache
                location.replace(target.toString());
            })
            .catch(function () { /* hors ligne : on réessaiera plus tard */ });
    }

    checkVersion();
    setInterval(checkVersion, INTERVAL);
    document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === 'visible') checkVersion();
    });
})();
