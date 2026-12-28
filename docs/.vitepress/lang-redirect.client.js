(function () {
  try {
    var KEY = 'prh-lang-choice';
    // BASE 由构建/启动时注入为实际 base（如 "/partner-resource-hub/"）
    var BASE = __PRH_BASE__;

    function norm(p) {
      p = String(p == null ? '' : p).replace(/index\.html$/, '');
      if (p.length > 1) p = p.replace(/\/+$/, '');
      return p || '/';
    }

    var baseStr = BASE.charAt(BASE.length - 1) === '/' ? BASE : BASE + '/';
    var rootN = norm(baseStr); // '/', '/partner-resource-hub'
    var enN = (rootN === '/' ? '' : rootN) + '/en'; // '/en', '/partner-resource-hub/en'

    function isEnPath(p) {
      p = norm(p);
      return p === enN || p.indexOf(enN + '/') === 0;
    }

    function readStored() {
      try {
        var v = localStorage.getItem(KEY);
        return v === 'zh' || v === 'en' ? v : null;
      } catch (e) {
        return null;
      }
    }

    function writeStored(v) {
      try {
        localStorage.setItem(KEY, v);
      } catch (e) {}
    }

    // 编译器优先取第一个受支持（zh/en）的浏览器语言；都不支持时默认英文
    function browserLang() {
      var list =
        navigator.languages && navigator.languages.length
          ? navigator.languages
          : [navigator.language || ''];
      for (var i = 0; i < list.length; i++) {
        var v = String(list[i] || '').toLowerCase();
        if (v.indexOf('zh') === 0) return 'zh';
        if (v.indexOf('en') === 0) return 'en';
      }
      return 'en';
    }

    // 1) 根首页：在首帧渲染前决定是否跳转到英文首页（避免中文闪现）
    if (norm(location.pathname) === rootN) {
      var wanted = readStored() || browserLang();
      if (wanted === 'en') {
        location.replace(enN + '/' + location.search + location.hash);
        return;
      }
    }

    // 2) 记住用户在“切换语言”菜单里的显式选择
    document.addEventListener(
      'click',
      function (e) {
        var el = e.target;
        if (!el || !el.closest) return;
        var a = el.closest('a[href]');
        if (!a) return;
        if (!a.closest('.VPNavBarTranslations, .VPNavScreenTranslations')) return;
        try {
          var u = new URL(a.href, location.origin);
          if (u.origin !== location.origin) return;
          writeStored(isEnPath(u.pathname) ? 'en' : 'zh');
        } catch (e) {}
      },
      true
    );
  } catch (e) {}
})();
