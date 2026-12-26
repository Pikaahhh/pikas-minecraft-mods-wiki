// Keep the mouse on the COMING SOON card for 7 seconds and Ogerpon walks in to work on the sign. She does the whole job once:
// knocks it crooked and straight again, whacks back a letter that fell off, hammers the letters down from on top, then hits
// the end so hard that it spins round, and walks out the other side.
(function () {
  var WAIT = 7000, FPS = 25, COLS = 18, ROWS = 18, WIDE = 70, TALL = 68, FLOOR = 3, STRIDE = 32, WALK_RATE = 1.25, ROOM = 33;
  // Where each part starts in the picture sheet, and how many frames it has
  var CLIPS = { walk: [0, 25], stop: [25, 9], work: [34, 135], go: [169, 9], letter: [178, 75], tap: [253, 14], whirl: [267, 40] };
  // Where the hammer is when it hits, in model pixels from her feet
  var DOWN = { x: 17, y: 23.4 }, UP = { x: -1, y: 51 }, GOLF = 14, TAP = 18, HOP = 9, CROOKED = -7;

  var card = document.querySelector(".hw-soon"), sign = card && card.querySelector("h3");
  if (!sign || !matchMedia("(hover: hover)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var stage = document.createElement("div"), her = document.createElement("div"), sheet = new Image(), plain = sign.innerHTML;
  stage.className = "builder";
  stage.setAttribute("aria-hidden", "true");
  stage.append(her);
  var over = false, timer = 0, busy = false, last, size, spot, box, letters, loose, spin;
  var steps, now, time, done, tilt, tiltSpeed, rest, dip, dipSpeed, onTop;

  function ready() { return sheet.complete && sheet.naturalWidth; }
  function clamp(v) { return Math.max(0, Math.min(1, v)); }
  function between(t, a, b) { return clamp((t - a) / (b - a)); }
  function jump(t, a, b, high) { var u = between(t, a, b); return 4 * high * u * (1 - u); }

  function measure() {
    var edge = stage.getBoundingClientRect(), w = sign.offsetWidth, h = sign.offsetHeight;
    // The sign as it hangs when nobody's touching it
    box = { left: sign.offsetLeft, top: sign.offsetTop, w: w, h: h, floor: edge.height, wide: edge.width };
    var middle = box.floor - box.top - h / 2, reach = w - 24;
    // She hits near the start of the sign, but stands far enough in that the wall doesn't cut off her hammer
    for (var i = 0; i < 4; i++) {
      size = (middle - h * 0.4 - reach * Math.sin(-CROOKED * Math.PI / 180)) / (UP.y + HOP);
      reach = Math.min(w - 24, box.left + w - (ROOM + DOWN.x) * size);
    }
    var at = box.left + w - reach;
    spot = { near: at - DOWN.x * size, under: at - UP.x * size, top: middle + h * 0.42, leap: middle + h * 0.4 - DOWN.y * size };
    spot.end = Math.min(box.left + w - 14 + DOWN.x * size, box.wide - 26 * size);
    her.style.width = WIDE * size + "px";
    her.style.height = TALL * size + "px";
    her.style.backgroundSize = COLS * 100 + "% " + ROWS * 100 + "%";
    her.style.bottom = -FLOOR * size + "px";
  }

  function show(clip, t, x, up, flip) {
    var part = CLIPS[clip], frame = part[0] + Math.max(0, Math.min(part[1] - 1, Math.floor(t * FPS + 0.001)));
    her.style.backgroundPosition = frame % COLS / (COLS - 1) * 100 + "% " + Math.floor(frame / COLS) / (ROWS - 1) * 100 + "%";
    her.style.transform = "translate(" + (x - WIDE * size / 2) + "px," + -up + "px)" + (flip ? " scaleX(-1)" : "");
  }

  function bits(x, y) {
    for (var i = 0; i < 9; i++) {
      var bit = document.createElement("i"), away = (Math.random() - 0.5) * 70, big = 3 + Math.floor(Math.random() * 3);
      bit.style.cssText = "left:" + x + "px;top:" + y + "px;width:" + big + "px;height:" + big + "px;background:" + ["#ff5555", "#c43c3c", "#8a2626"][i % 3];
      stage.append(bit);
      bit.animate([{ transform: "none" }, { transform: "translate(" + away * 0.6 + "px," + (-14 - Math.random() * 22) + "px)", easing: "ease-in" }, { transform: "translate(" + away + "px,60px)", opacity: 0 }],
        { duration: 550 + Math.random() * 250, easing: "ease-out" }).onfinish = function () { this.effect.target.remove(); };
    }
  }

  // Each letter gets its own span, so they can move by themselves
  function split() {
    var text = sign.firstChild, all = document.createDocumentFragment();
    letters = [];
    text.textContent.split("").forEach(function (c) {
      var s = document.createElement("span");
      s.textContent = c;
      s.style.position = "relative";
      all.append(s);
      if (c.trim()) letters.push({ el: s, y: 0, v: 0 });
    });
    text.replaceWith(all);
    var edge = stage.getBoundingClientRect().left;
    letters.forEach(function (l) { var r = l.el.getBoundingClientRect(); l.x = r.left + r.width / 2 - edge; });
  }

  function nearest(x, like) { return letters.filter(function (l) { return !like || like.test(l.el.textContent); }).reduce(function (a, b) { return Math.abs(b.x - x) < Math.abs(a.x - x) ? b : a; }); }

  function dropLetter(l) {
    var look = getComputedStyle(sign), b = document.createElement("b"), landing = l.x;
    b.textContent = l.el.textContent;
    ["fontFamily", "fontSize", "fontWeight", "fontStyle", "lineHeight", "letterSpacing", "textTransform", "color", "textShadow"].forEach(function (k) { b.style[k] = look[k]; });
    stage.insertBefore(b, her);
    l.el.style.color = "transparent";
    l.el.style.textShadow = "none";
    loose = { letter: l, el: b, t: 0, fx: l.x, fy: box.top + box.h / 2, x: l.x, y: box.top + box.h / 2, to: landing, low: box.floor - box.h * 0.34, state: "fall", turn: 0 };
  }

  function moveLetter(dt) {
    if (!loose) return;
    var l = loose, drop = l.low - l.fy, fall = 0.42;
    l.t += dt;
    if (l.state === "fall") {
      var u = l.t / fall, b1 = (l.t - fall) / 0.3, b2 = (l.t - fall - 0.3) / 0.18;
      l.x = l.fx + (l.to - l.fx) * clamp(l.t / (fall + 0.48));
      l.y = u < 1 ? l.fy + drop * u * u : b1 < 1 ? l.low - drop * 0.6 * b1 * (1 - b1) : b2 < 1 ? l.low - drop * 0.2 * b2 * (1 - b2) : l.low;
      l.turn = 90 * clamp(l.t / (fall + 0.48));
    } else {
      var f = clamp(l.t / 0.42);
      l.x = l.to + (l.fx - l.to) * f;
      l.y = l.low + (l.fy - l.low) * (1 - (1 - f) * (1 - f)) - Math.sin(f * Math.PI) * 14;
      l.turn = 90 - 450 * f;
      if (f === 1) {
        l.letter.el.style.color = l.letter.el.style.textShadow = "";
        l.el.remove();
        loose = null;
        l.letter.v = -140;
        tiltSpeed += 60;
        bits(l.fx, l.fy);
        return;
      }
    }
    l.el.style.transform = "translate(" + l.x + "px," + l.y + "px) translate(-50%,-50%) rotate(" + l.turn + "deg)";
  }

  // The jobs, in order. Each is a part of the sheet from one time to another, with where she is and what happens to the sign
  function plan() {
    var pace = STRIDE * size * WALK_RATE, stride = STRIDE * size, short = pace * 0.18, half = WIDE * size / 2;
    // The letter that comes off, and where she has to stand for it to land right in front of her
    var falls = nearest(spot.under + GOLF * size, /\w/);
    var from = spot.near - short - Math.ceil((spot.near + half - short) / stride) * stride, on = falls.x - GOLF * size, start = box.left + 8, tapped = start, list = [];
    function ease(t) { var f = clamp(t / 0.36); return f * f * f - f * f * f * f / 2; }
    function add(clip, a, b, x, up, events, flip) { list.push({ clip: clip, a: a, b: b, x: x, up: up || function () { return 0; }, on: events || [], flip: flip }); }

    add("walk", 0, (spot.near - short - from) / pace, function (t) { return from + pace * t; });
    add("stop", 0, 0.36, function (t) { return spot.near - short + pace * (t - 0.36 * ease(t)); });

    // Down on the start of the sign, then up from underneath
    add("work", 0, 4.9, function (t) { return spot.near + (spot.under - spot.near) * between(t, 3.32, 3.56) + (on - spot.under) * between(t, 4.3, 4.62); }, function (t) {
      if (t < 1.46) return t < 1 ? 0 : spot.leap * 1.09 * (1 - Math.pow(1 - (t - 1) / 0.46, 2.2));
      if (t < 1.68) return spot.leap * (1.09 - 0.09 * between(t, 1.46, 1.6));
      if (t < 1.92) return spot.leap * (1 - Math.pow((t - 1.68) / 0.24, 2));
      if (t < 3.62) return t < 3.32 ? 0 : HOP * size * (1 - Math.pow(1 - between(t, 3.32, 3.56), 2));
      return HOP * size * (1 - Math.pow(between(t, 3.62, 3.82), 2)) + jump(t, 4.3, 4.62, 8 * size);
    }, [[1.6, function () { rest = CROOKED; tiltSpeed -= 190; bits(spot.near + DOWN.x * size, box.top); }],
      [3.56, function () { rest = 0; tiltSpeed += 210; bits(spot.under + UP.x * size, box.top + box.h); }],
      [4.66, function () { dropLetter(falls); }]]);

    // The letter that fell off
    add("letter", 0, 2.75, function () { return on; }, null, [[1.72, function () { loose.state = "back"; loose.t = 0; loose.to = loose.x; bits(loose.x, loose.y); }]]);

    // Up onto the sign
    add("work", 0.3, 2.1, function (t) { return on + (start - on) * between(t, 1, 1.75); }, function (t) {
      if (t < 1) return 0;
      var peak = spot.top + 9 * size;
      return t < 1.46 ? peak * (1 - Math.pow(1 - (t - 1) / 0.46, 2)) : t < 1.6 ? peak : spot.top + (peak - spot.top) * (1 - Math.pow(between(t, 1.6, 1.9), 2));
    }, [[1.9, function () { onTop = true; dipSpeed += 190; letters.forEach(function (l) { l.v += 60 + Math.random() * 60; }); }]]);
    for (var i = 0; i < 4; i++) (function (x) {
      add("tap", 0, 0.56, function (t) { return x + 7 * size * between(t, 0.02, 0.18); }, function (t) { return spot.top + jump(t, 0.02, 0.18, 2.5 * size); }, [[0.32, function () {
        var hit = nearest(x + (7 + TAP) * size);
        hit.v += 260;
        dipSpeed += 90;
        bits(hit.x, box.top);
      }]]);
      tapped = x + 7 * size;
    })(tapped);

    // Off the end, and turn round
    var off = tapped;
    add("work", 4.0, 4.86, function (t) { return off + (spot.end - off) * between(t, 4.3, 4.7); }, function (t) {
      var u = between(t, 4.3, 4.7);
      return u < 1 ? spot.top * (1 - u * u) + 4 * 7 * size * u * (1 - u) : 0;
    }, [[4.3, function () { onTop = false; dipSpeed -= 120; }]], function (t) { return t > 4.5; });
    // One more, right on the end
    add("work", 0.3, 2.3, function () { return spot.end; }, function (t) {
      return t < 1 ? 0 : t < 1.46 ? spot.leap * 1.09 * (1 - Math.pow(1 - (t - 1) / 0.46, 2.2)) : t < 1.68 ? spot.leap * (1.09 - 0.09 * between(t, 1.46, 1.6)) : spot.leap * (1 - Math.pow(between(t, 1.68, 1.92), 2));
    }, [[1.6, function () { spin = 0; bits(spot.end - DOWN.x * size, box.top); }]], true);
    add("whirl", 0, 1.6, function () { return spot.end; }, null, null, true);
    add("work", 2.4, 2.9, function () { return spot.end; }, null, null, true);
    // Nothing to see here
    add("work", 4.1, 4.95, function () { return spot.end; }, function (t) { return jump(t, 4.3, 4.62, 8 * size); }, null, function (t) { return t < 4.46; });
    add("go", 0, 0.36, function (t) { return spot.end + pace * 0.36 * ease(t); });
    add("walk", 0, (box.wide + half - spot.end) / pace, function (t) { return spot.end + short + pace * t; });
    return list;
  }

  function hang(dt) {
    var turn = 0;
    if (spin !== null) {
      // Round and round, slower and slower
      spin += dt;
      var u = clamp(spin / 2.3);
      turn = 720 * (1 - Math.pow(1 - u, 3));
      if (u === 1) spin = null;
    }
    tiltSpeed += ((rest - tilt) * 260 - tiltSpeed * 9) * dt;
    tilt += tiltSpeed * dt;
    dipSpeed += (((onTop ? 5 : 0) - dip) * 420 - dipSpeed * 14) * dt;
    dip += dipSpeed * dt;
    letters.forEach(function (l) {
      l.v += (-l.y * 700 - l.v * 13) * dt;
      l.y += l.v * dt;
      l.el.style.top = Math.abs(l.y) < 0.2 ? "" : l.y + "px";
    });
    sign.style.transformOrigin = spin !== null ? "50% 50%" : "";
    sign.style.transform = "translateY(" + dip + "px) rotate(" + (tilt + turn % 360) + "deg)";
  }

  function step(at) {
    var dt = Math.min(0.05, (at - last) / 1000), s = steps[now];
    last = at;
    time += dt;
    while (time >= s.b) {
      s.on.slice(done).forEach(function (e) { e[1](); });
      if (++now === steps.length) return finish();
      time -= s.b;
      s = steps[now];
      time += s.a;
      done = 0;
    }
    while (done < s.on.length && time >= s.on[done][0]) s.on[done++][1]();
    hang(dt);
    moveLetter(dt);
    show(s.clip, s.clip === "walk" ? time * WALK_RATE % 1 : time, s.x(time), s.up(time) - (onTop ? dip : 0), typeof s.flip === "function" ? s.flip(time) : s.flip);
    requestAnimationFrame(step);
  }

  function start() {
    if (!over || busy) return;
    if (!ready()) { timer = setTimeout(start, 200); return; }
    busy = true;
    her.style.backgroundImage = "url(\"" + sheet.src + "\")";
    card.append(stage);
    measure();
    split();
    steps = plan();
    now = time = done = tilt = tiltSpeed = rest = dip = dipSpeed = 0;
    onTop = false;
    spin = loose = null;
    last = performance.now();
    requestAnimationFrame(step);
  }

  function finish() {
    busy = false;
    sign.style.transform = sign.style.transformOrigin = "";
    sign.innerHTML = plain;
    if (loose) loose.el.remove();
    stage.remove();
    wait();
  }

  function wait() {
    clearTimeout(timer);
    if (over && !busy) timer = setTimeout(start, WAIT);
  }

  card.addEventListener("mouseenter", function () {
    over = true;
    if (!sheet.src) sheet.src = document.querySelector(".md-header .md-logo img").src.replace(/[^/]*$/, "ogerpon-builder.webp");
    wait();
  });
  card.addEventListener("mouseleave", function () { over = false; clearTimeout(timer); });
})();
