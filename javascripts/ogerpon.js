// Ogerpon in the header hops from foot to foot while the mouse is on her, then hops back into the logo pose.
// The first and last frames are the logo picture itself, and the hops in between repeat, so there is no jump anywhere.
(function () {
  var FRAMES = 59, FPS = 25, LOOP_FROM = 13, LOOP_TO = 37;
  var logo = document.querySelector(".md-header .md-logo");
  if (!logo || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var img = logo.querySelector("img"), sheet = new Image(), over = false, frame = 0, last = 0, running = false, moving = document.createElement("span");
  moving.className = "ogerpon";
  sheet.onload = function () {
    moving.style.backgroundImage = "url(\"" + sheet.src + "\")";
    moving.style.backgroundSize = FRAMES * 100 + "% 100%";
    logo.append(moving);
    logo.classList.add("is-alive");
    if (over) start();
  };
  function draw() { moving.style.backgroundPositionX = frame / (FRAMES - 1) * 100 + "%"; }
  function start() {
    if (running || !moving.parentNode) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(step);
  }
  function step(now) {
    var ahead = Math.floor((now - last) * FPS / 1000);
    if (ahead > 0) {
      last = ahead > 10 ? now : last + ahead * 1000 / FPS;
      while (ahead-- > 0 && frame < FRAMES - 1) {
        frame++;
        if (over && frame === LOOP_TO) frame = LOOP_FROM;
      }
      if (frame >= FRAMES - 1) frame = 0;
      draw();
      if (!frame && !over) { running = false; return; }
    }
    requestAnimationFrame(step);
  }
  logo.addEventListener("mouseenter", function () { over = true; start(); });
  logo.addEventListener("mouseleave", function () { over = false; });
  sheet.src = img.src.replace(/[^/]*$/, "ogerpon-hop.webp");
})();
