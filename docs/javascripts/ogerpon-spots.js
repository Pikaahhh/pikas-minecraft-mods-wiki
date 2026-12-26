// Ogerpon's other spots: lost on the 404 page, checking your search when it finds nothing, and sitting on the footer.
(function () {
  var FPS = 25, folder = document.currentScript.src.replace(/javascripts\/[^/]*$/, "assets/"), still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Each picture sheet: columns, rows, and where each clip starts with how many frames it has
  var LOST = { file: "ogerpon-lost.webp", cols: 19, rows: 17, clips: { idle: [0, 80], look: [80, 140], wave: [220, 92] } };
  var NOTHING = { file: "ogerpon-nothing.webp?3", cols: 15, rows: 22, clips: { walk: [0, 25], scene: [25, 168], trip: [193, 130] } };
  var FOOTER = { file: "ogerpon-footer.webp?2", cols: 16, rows: 18, clips: { sit: [0, 40], gaze: [40, 120], hello: [160, 120] } };

  function put(el, sheet, n) {
    el.style.backgroundPosition = n % sheet.cols / (sheet.cols - 1) * 100 + "% " + Math.floor(n / sheet.cols) / (sheet.rows - 1) * 100 + "%";
  }
  function load(el, sheet, done) {
    if (sheet.ready) { done(); return; }
    var image = new Image();
    image.onload = function () {
      el.style.backgroundImage = "url(\"" + image.src + "\")";
      el.style.backgroundSize = sheet.cols * 100 + "% " + sheet.rows * 100 + "%";
      sheet.ready = true;
      done();
    };
    image.src = folder + sheet.file;
  }

  // Plays one clip after another while she's on screen. next() picks the clip each time one ends
  function play(el, sheet, next) {
    var clip = null, frame = 0, last = 0, seen = false, running = false, ready = false, asked = false;
    function draw() { put(el, sheet, clip[0] + frame); }
    function step(now) {
      if (!seen) { running = false; return; }
      var ahead = Math.floor((now - last) * FPS / 1000);
      if (ahead > 0) {
        last = ahead > 10 ? now : last + ahead * 1000 / FPS;
        if (ahead > 10) ahead = 1;
        while (ahead-- > 0) if (++frame >= clip[1]) { clip = sheet.clips[next()]; frame = 0; }
        draw();
      }
      requestAnimationFrame(step);
    }
    function start() {
      if (!ready || !seen || running) return;
      if (!clip) { clip = sheet.clips[next()]; frame = 0; }
      draw();
      if (still) return;
      running = true;
      last = performance.now();
      requestAnimationFrame(step);
    }
    // The sheet only loads once she's about to be seen
    new IntersectionObserver(function (e) { if (e[e.length - 1].isIntersecting && !asked) { asked = true; load(el, sheet, function () { ready = true; start(); }); } }, { rootMargin: "600px" }).observe(el);
    new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; start(); }).observe(el);
  }

  // 404 page: looks around for the page, sees you and waves, then goes back to looking
  var lost = document.querySelector(".lost");
  if (lost) {
    var order = still ? ["idle"] : ["look", "wave", "idle", "idle", "idle"], at = 0;
    play(lost, LOST, function () { return order[at++ % order.length]; });
  }

  // Search: when nothing comes up she walks in, checks your search twice, shrugs, and trips on her way out
  var results = document.querySelector(".md-search-result"), box = document.querySelector(".md-search__input"), opened = document.getElementById("__search");
  if (results && box) {
    // Sizes are in model pixels: how big a frame is, where her feet are in it, how far she walks in a second and how much she needs to fall over
    var WIDE = 60.2, TALL = 43, FEET = 0.684, STRIDE = 32, RATE = 1.5, ROOM = 45, SHRUG = 5.4;
    var none = "No matching documents", stage = document.createElement("div"), her = document.createElement("div"), steps = [], at = 0, time = 0, last = 0, timer = 0, running = false, asked = "";
    try { none = JSON.parse(document.getElementById("__config").textContent).translations["search.result.none"] || none; } catch (e) { /* keep the English text */ }
    stage.className = "nothing-found";
    stage.setAttribute("aria-hidden", "true");
    stage.hidden = true;
    stage.append(her);
    results.append(stage);

    var show = function (clip, t, x) {
      var part = NOTHING.clips[clip];
      put(her, NOTHING, part[0] + Math.min(part[1] - 1, Math.floor(t * FPS + 0.001)));
      her.style.transform = "translate(" + (x - FEET * her.offsetWidth) + "px)";
    };
    // Each step is a clip, how long it lasts and where she is during it
    var plan = function () {
      var wide = stage.clientWidth, size = Math.min(her.offsetWidth, wide * 0.45) / WIDE, stride = STRIDE * size, pace = stride * RATE;
      her.style.width = WIDE * size + "px";
      stage.style.height = TALL * size + "px";
      // How far she gets while slowing down over s seconds
      var slow = function (t, s) { t = Math.min(t, s); return pace * (t - t * t / (2 * s)); };
      var stand = Math.max(wide * 0.62, Math.min(ROOM * size + stride + pace * 0.53, wide - 28 * size));
      var walk = function (from, strides) { steps.push({ clip: "walk", long: strides / RATE, x: function (t) { return from - pace * t; } }); return from - strides * stride; };
      var act = function (clip, from, stop, still) {
        var long = NOTHING.clips[clip][1] / FPS, x = function (t) { return from - pace * Math.min(t, stop) - (t > stop ? slow(t - stop, still) : 0) - (t > long - 0.36 ? pace * 0.18 - slow(long - t, 0.36) : 0); };
        steps.push({ clip: clip, long: long, x: x });
        return x(long);
      };
      steps = [];
      at = time = 0;
      if (still) { steps.push({ clip: "scene", long: Infinity, x: function () { return stand; } }); time = SHRUG; return; }
      // Whole strides, so her feet line up when she stops
      var strides = Math.ceil((wide + 20 * size - stand - pace * 0.18) / stride), x = walk(stand + pace * 0.18 + strides * stride, strides);
      x = act("scene", x, 0, 0.36);
      x = act("trip", walk(x, 1), 0.14, 0.41);
      walk(x, Math.ceil((x + 45 * size) / stride));
    };
    var step = function (now) {
      if (stage.hidden || opened && !opened.checked) { running = false; return; }
      time += Math.min(now - last, 100) / 1000;
      last = now;
      while (at < steps.length && time >= steps[at].long) time -= steps[at++].long;
      her.hidden = at >= steps.length;
      if (her.hidden) { running = false; return; }
      var s = steps[at];
      show(s.clip, s.clip === "walk" ? time * RATE % 1 : time, s.x(time));
      if (still) running = false;
      else requestAnimationFrame(step);
    };
    var go = function () {
      if (running || stage.hidden || !steps.length) return;
      running = true;
      last = performance.now();
      requestAnimationFrame(step);
    };
    var enter = function () {
      stage.hidden = her.hidden = false;
      asked = box.value;
      her.style.width = "";
      her.style.transform = "translate(-999px)";
      load(her, NOTHING, function () { plan(); go(); });
    };
    var check = function () {
      var empty = box.value.trim() && results.querySelector(".md-search-result__meta").textContent.trim() === none;
      clearTimeout(timer);
      if (!empty) { stage.hidden = true; return; }
      // Wait a moment, so she doesn't show up between two letters. Once she's left, a different search brings her back
      if (stage.hidden || her.hidden && box.value !== asked) timer = setTimeout(enter, 350);
    };
    new MutationObserver(check).observe(results.querySelector(".md-search-result__meta"), { childList: true, characterData: true, subtree: true });
    box.addEventListener("input", check);
    // Closing the search pauses her, and opening it again carries on, or starts over if she'd left
    if (opened) opened.addEventListener("change", function () { if (opened.checked && !stage.hidden) { if (her.hidden) enter(); else go(); } });
  }

  // Footer: sits on the edge, and waves once you've been at the bottom of the page for a while
  var footer = document.querySelector(".md-footer");
  if (footer && !lost && !document.querySelector(".hw-hero")) {
    var WAIT = 4000, sitter = document.createElement("div"), since = 0, waved = false, calm = 0;
    sitter.className = "sitter";
    sitter.setAttribute("aria-hidden", "true");
    footer.append(sitter);
    document.documentElement.classList.add("has-sitter");
    var scrolled = function () {
      var left = document.documentElement.scrollHeight - innerHeight - scrollY;
      if (left < 12) since = since || performance.now();
      else since = 0;
      if (left > 400) waved = false;
    };
    addEventListener("scroll", scrolled, { passive: true });
    // Halfway between the page and the edge of the screen. Phones have no space there, so she stays in the corner
    var place = function () {
      var page = document.querySelector(".md-content").getBoundingClientRect().right, wide = document.documentElement.clientWidth, w = sitter.offsetWidth;
      sitter.style.right = wide - page > w * 1.1 ? (wide - page - w) / 2 + "px" : "";
    };
    ["resize", "load"].forEach(function (e) { addEventListener(e, function () { place(); scrolled(); }); });
    place();
    scrolled();
    play(sitter, FOOTER, function () {
      if (since && !waved) {
        if (performance.now() - since < WAIT) return "sit";
        waved = true;
        calm = 0;
        return "hello";
      }
      return ++calm % 4 ? "sit" : "gaze";
    });
  }
})();
