(function () {
  var root = document.querySelector("[data-apk-cta]");
  if (!root) return;

  var link = root.querySelector("[data-apk-link]") || root;
  var verEl = root.querySelector("[data-apk-version]");
  var lang = (document.documentElement.lang || "en").toLowerCase();

  function versionPrefix() {
    if (lang.indexOf("pt") === 0) return "Versão: ";
    if (lang.indexOf("es") === 0) return "Versión: ";
    if (lang.indexOf("fr") === 0) return "Version : ";
    if (lang.indexOf("zh") === 0) return "版本：";
    return "Version: ";
  }

  function versionText(version, build) {
    var v = String(version || "").replace(/^v/i, "").trim();
    if (!v) return null;
    var label = versionPrefix();
    if (build) return label + v + " (b" + build + ")";
    return label + v;
  }

  function apply(version, build, apkUrl) {
    var text = versionText(version, build);
    if (!text) return false;
    if (verEl) verEl.textContent = text;
    if (apkUrl && link && link.setAttribute) {
      link.setAttribute("href", apkUrl);
    }
    return true;
  }

  apply(
    link.getAttribute("data-fallback-version"),
    link.getAttribute("data-fallback-build"),
    link.getAttribute("data-fallback-apk")
  );

  fetch("latest.json?ts=" + Date.now(), { cache: "no-store" })
    .then(function (res) {
      if (!res.ok) throw new Error("local " + res.status);
      return res.json();
    })
    .then(function (data) {
      apply(data.version, data.code, data.apk);
    })
    .catch(function () {
      return fetch(
        "https://api.github.com/repos/renatotuller/gt4dash-releases/releases/latest"
      )
        .then(function (res) {
          if (!res.ok) throw new Error("api " + res.status);
          return res.json();
        })
        .then(function (data) {
          var tag = (data.tag_name || "").replace(/^v/i, "").trim();
          var assets = data.assets || [];
          var apkUrl = null;
          var build = null;
          for (var i = 0; i < assets.length; i++) {
            var name = assets[i].name || "";
            if (!/\.apk$/i.test(name)) continue;
            apkUrl = assets[i].browser_download_url || null;
            var m = name.match(/GT4Dash_([\d.]+)_b(\d+)\.apk/i);
            if (m) {
              if (!tag) tag = m[1];
              build = m[2];
            }
            break;
          }
          apply(tag, build, apkUrl);
        });
    })
    .catch(function () {
      /* mantém fallback do HTML */
    });
})();
