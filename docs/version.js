(function () {
  var btn = document.querySelector("[data-apk-cta]");
  if (!btn) return;

  var lang = (document.documentElement.lang || "en").toLowerCase();
  var isPt = lang.indexOf("pt") === 0;
  var api =
    "https://api.github.com/repos/renatotuller/gt4dash-releases/releases/latest";

  function label(version, build) {
    var v = version || "";
    if (build) {
      return isPt
        ? "Baixar APK " + v + " · b" + build
        : "Download APK " + v + " · b" + build;
    }
    return isPt ? "Baixar APK " + v : "Download APK " + v;
  }

  function apply(version, build, apkUrl) {
    if (!version) return;
    btn.textContent = label(version, build);
    if (apkUrl) btn.setAttribute("href", apkUrl);
    btn.setAttribute("data-version", version);
    if (build) btn.setAttribute("data-build", String(build));
  }

  fetch(api, {
    headers: { Accept: "application/vnd.github+json" }
  })
    .then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status);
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
      var apkUrl = apk && apk.browser_download_url
        ? apk.browser_download_url
        : null;
      apply(tag, build, apkUrl);
    })
    .catch(function () {
      /* mantém o texto padrão do HTML */
    });
})();
