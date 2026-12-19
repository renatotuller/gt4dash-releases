(function () {
  var root = document.querySelector("[data-gallery]");
  if (!root) return;

  var track = root.querySelector("[data-gallery-track]");
  var dotsWrap = root.querySelector("[data-gallery-dots]");
  var caption = root.querySelector("[data-gallery-caption]");
  var prevBtn = root.querySelector("[data-gallery-prev]");
  var nextBtn = root.querySelector("[data-gallery-next]");
  var slides = Array.prototype.slice.call(track.querySelectorAll(".gallery-slide"));
  if (!slides.length) return;

  var index = 0;
  var timer = null;
  var INTERVAL = 3800;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  slides.forEach(function (_, i) {
    var dot = document.createElement("button");
    dot.type = "button";
    dot.className = "gallery-dot";
    dot.setAttribute("aria-label", "Tela " + (i + 1));
    dot.addEventListener("click", function () {
      go(i);
      restart();
    });
    dotsWrap.appendChild(dot);
  });

  var dots = Array.prototype.slice.call(dotsWrap.querySelectorAll(".gallery-dot"));

  function go(n) {
    index = (n + slides.length) % slides.length;
    slides.forEach(function (slide, i) {
      slide.classList.remove("is-active", "is-prev", "is-next");
      var dist = (i - index + slides.length) % slides.length;
      if (i === index) slide.classList.add("is-active");
      else if (dist === slides.length - 1) slide.classList.add("is-prev");
      else if (dist === 1) slide.classList.add("is-next");
    });
    dots.forEach(function (dot, i) {
      dot.classList.toggle("is-active", i === index);
      dot.setAttribute("aria-current", i === index ? "true" : "false");
    });
    var label = slides[index].getAttribute("data-caption") || "";
    if (caption) caption.textContent = label;
  }

  function next() { go(index + 1); }
  function prev() { go(index - 1); }

  function stop() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function start() {
    if (reduceMotion) return;
    stop();
    timer = setInterval(next, INTERVAL);
  }

  function restart() {
    stop();
    start();
  }

  if (prevBtn) prevBtn.addEventListener("click", function () { prev(); restart(); });
  if (nextBtn) nextBtn.addEventListener("click", function () { next(); restart(); });

  root.addEventListener("mouseenter", stop);
  root.addEventListener("mouseleave", start);
  root.addEventListener("focusin", stop);
  root.addEventListener("focusout", function (e) {
    if (!root.contains(e.relatedTarget)) start();
  });

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop();
    else start();
  });

  go(0);
  start();
})();

(function () {
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.querySelectorAll("video[autoplay]").forEach(function (video) {
    video.removeAttribute("autoplay");
    video.pause();
  });
})();
