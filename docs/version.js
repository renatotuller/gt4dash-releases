(function () {
  var btn = document.querySelector("[data-apk-cta]");
  if (!btn) return;

  var lang = (document.documentElement.lang || "en").toLowerCase();
  var isPt = lang.indexOf("pt") === 0;

  function label(version, build) {
    var v = String(version || "").replace(/^v/i, "").trim();
    if (!v) return null;
    if (build) {
      return isPt
        ? "Baixar APK " + v + " · b" + build
        : "Download APK " + v + " · b" + build;
    }
    return isPt ? "Baixar APK " + v : "Download APK " + v;
  }

  function apply(version, build, apkUrl) {
    var text = label(version, build);
    if (!text) return false;
    btn.textContent = text;
    if (apkUrl) btn.setAttribute("href", apkUrl);
    btn.setAttribute("data-version", String(version).replace(/^v/i, ""));
    if (build != null && build !== "") {
      btn.setAttribute("data-build", String(build));
    }
    return true;
  }

  // 1) Mostra na hora o que veio no HTML (não depende de rede)
  apply(
    btn.getAttribute("data-fallback-version"),
    btn.getAttribute("data-fallback-build"),
    btn.getAttribute("data-fallback-apk")
  );

  // 2) Atualiza com latest.json do próprio site
  fetch("latest.json?ts=" + Date.now(), { cache: "no-store" })
    .then(function (res) {
      if (!res.ok) throw new Error("local " + res.status);
      return res.json();
    })
    .then(function (data) {
      apply(data.version, data.code, data.apk);
    })
    .catch(function () {
      // 3) Fallback GitHub API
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
