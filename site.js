(function () {
  try {
    var ua = navigator.userAgent || '';
    var isBot = /bot|crawl|spider|slurp|lighthouse|headless|facebookexternalhit|whatsapp/i.test(ua) || navigator.webdriver;
    var pageLang = document.body.getAttribute('data-page-lang') || 'en';

    document.querySelectorAll('[data-lang-choice]').forEach(function (link) {
      link.addEventListener('click', function () {
        try { localStorage.setItem('velink_lang', link.getAttribute('data-lang-choice')); } catch (_) {}
      });
    });

    if (!isBot && pageLang === 'en') {
      var saved = null;
      try { saved = localStorage.getItem('velink_lang'); } catch (_) {}
      if (!saved) {
        var pref = (navigator.languages && navigator.languages[0]) || navigator.language || '';
        var code = pref.toLowerCase();
        var target = null;
        if (code.indexOf('es') === 0) target = 'es/';
        else if (code.indexOf('pt') === 0) target = 'pt/';
        else if (code.indexOf('ru') === 0) target = 'ru/';
        if (target && /^\/(velink-releases\/?)?(index\.html)?$/.test(location.pathname)) {
          location.replace(target);
          return;
        }
      }
    }

    var isAndroid = /Android/i.test(ua);
    var isWindows = /Windows/i.test(ua);
    var groups = document.querySelectorAll('[data-store-group]');
    groups.forEach(function (group) {
      var ms = group.querySelector('[data-os="windows"]');
      var gp = group.querySelector('[data-os="android"]');
      if (isAndroid && gp) {
        gp.classList.add('recommended');
        var tag = gp.querySelector('.rec-tag');
        if (tag) tag.hidden = false;
        group.insertBefore(gp, ms);
      } else if (isWindows && ms) {
        ms.classList.add('recommended');
        var tagW = ms.querySelector('.rec-tag');
        if (tagW) tagW.hidden = false;
      }
    });
  } catch (_) {}
})();
