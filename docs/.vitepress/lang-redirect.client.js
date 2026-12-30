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

    function readStored() {
      try {
        var v = localStorage.getItem(KEY);
        return v === 'zh' || v === 'en' ? v : null;
      } catch (e) {
        return null;
      }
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

    // 根首页在首帧渲染前决定是否跳转，手动切换语言由主题处理。
    if (norm(location.pathname) === rootN) {
      var wanted = readStored() || browserLang();
      if (wanted === 'en') {
        location.replace(enN + '/' + location.search + location.hash);
        return;
      }
    }
  } catch (e) {}
})();
