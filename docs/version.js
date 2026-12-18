(function () {
  var btn = document.querySelector("[data-apk-cta]");
  if (!btn) return;

  var lang = (document.documentElement.lang || "en").toLowerCase();
  var isPt = lang.indexOf("pt") === 0;

  function label(version, build) {
    var v = String(version || "").replace(/^v/i, "");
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
    if (build) btn.setAttribute("data-build", String(build));
    return true;
  }

  function fromLocalJson() {
    return fetch("latest.json?ts=" + Date.now(), { cache: "no-store" })
      .then(function (res) {
        if (!res.ok) throw new Error("local " + res.status);
        return res.json();
      })
      .then(function (data) {
        if (!apply(data.version, data.code, data.apk)) {
          throw new Error("local incomplete");
        }
      });
  }

  function fromGithubApi() {
    return fetch(
      "https://api.github.com/repos/renatotuller/gt4dash-releases/releases/latest",
      { headers: { Accept: "application/vnd.github+json" } }
    )
      .then(function (res) {
        if (!res.ok) throw new Error("api " + res.status);
        return res.json();
      })
      .then(function (data) {
        var tag = (data.tag_name || "").replace(/^v/i, "").trim();
        var assets = data.assets || [];
        var apk = null;
        var build = null;
        for (var i = 0; i < assets.length; i++) {
          var name = assets[i].name || "";
          if (!/\.apk$/i.test(name)) continue;
          apk = assets[i];
          var m = name.match(/GT4Dash_([\d.]+)_b(\d+)\.apk/i);
          if (m) {
            if (!tag) tag = m[1];
            build = m[2];
          }
          break;
        }
        if (!apply(tag, build, apk && apk.browser_download_url)) {
          throw new Error("api incomplete");
        }
      });
  }

  fromLocalJson().catch(function () {
    return fromGithubApi();
  }).catch(function () {
    /* mantém texto padrão do HTML */
  });
})();
