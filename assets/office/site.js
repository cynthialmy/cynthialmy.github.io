"use strict";
const main = document.querySelector("main");
const key = document.body.dataset.route;

// Preserve bookmarks to sections of the original long pages.
function legacyAnchor() {
  let fragment = location.hash;
  if (key === "projects") {
    // The original Builds page numbered its two section headings.
    if (fragment === "#section-1") fragment = "#technical-projects";
    if (fragment === "#section-2") fragment = "#research-analysis";
    if (fragment !== location.hash) history.replaceState(history.state, "", fragment);
  }
  if (key === "home" && fragment === "#more") location.replace("/writing/#more");
  if (key === "about" && ["#contact", "#get-in-touch"].includes(fragment))
    location.replace("/contact/" + fragment);
  const target = document.getElementById(fragment.slice(1));
  if (target?.matches("details")) {
    target.open = true;
    target.scrollIntoView();
  }
}
legacyAnchor();
addEventListener("hashchange", legacyAnchor);

// A second visit to the same fragment does not fire hashchange.
document.querySelectorAll("#projects .jumps a").forEach((link) => {
  link.addEventListener("click", () => {
    document.getElementById(link.hash.slice(1)).open = true;
  });
});

const filters = document.querySelectorAll(".filters button");
filters.forEach((button) => {
  button.onclick = () => {
    filters.forEach((item) => item.setAttribute("aria-pressed", item === button));
    const category = button.textContent;
    document.querySelectorAll("[data-category]").forEach((row) => {
      row.hidden = category === "Featured" ? !row.hasAttribute("data-featured")
        : category !== "All" && !row.dataset.category.split(" ").includes(category);
    });
    document.querySelectorAll(".year").forEach((group) => {
      group.hidden = !group.querySelector(".row:not([hidden])");
    });
  };
});
function journey() {
  let trail = main.querySelector("#trail"),
    canvas = trail.querySelector("canvas"),
    art = main.querySelector(".load canvas"),
    reduce = matchMedia("(prefers-reduced-motion:reduce)"),
    seed;
  function rand() {
    return (seed = (seed * 16807) % 2147483647) / 2147483647;
  }
  function wax(g, d, color, w, fill) {
    let p = new Path2D(d);
    g.save();
    if (fill) {
      g.fillStyle = fill;
      g.fill(p);
    }
    g.strokeStyle = color;
    g.lineJoin = g.lineCap = "round";
    for (let i = 0; i < 12; i++) {
      g.save();
      g.translate((rand() - 0.5) * w, (rand() - 0.5) * w);
      g.globalAlpha *= 0.28;
      g.lineWidth = w * (0.22 + rand() * 0.64);
      g.setLineDash([1 + rand() * 5, rand() * 2]);
      g.stroke(p);
      g.restore();
    }
    g.restore();
  }
  function baggage(f) {
    let g = art.getContext("2d");
    g.setTransform(2, 0, 0, 2, 0, 0);
    g.clearRect(0, 0, 420, 340);
    g.save();
    g.translate(270, 219);
    g.rotate(-0.08);
    let t = f * f * (3 - 2 * f);
    g.scale(0.84 + 0.25 * t, 0.78 + 0.55 * t);
    wax(g, "M-16 -66 Q-21 -94 0 -94 Q19 -94 16 -66", "#774128", 6);
    let d =
      "M-54 -14 Q-60 -66 -36 -70 Q-2 -78 37 -70 Q55 -65 55 -23 Q57 -1 42 0 Q0 5 -43 0 Q-55 -2 -54 -14Z";
    wax(g, d, "#266261", 4, "#397e76");
    g.save();
    g.clip(new Path2D(d));
    for (let i = 0; i < 2500; i++) {
      g.fillStyle =
        rand() > 0.34 ? "rgba(255,245,199,.33)" : "rgba(7,49,64,.39)";
      g.fillRect(rand() * 120 - 60, -rand() * 80, rand() * 3, rand() * 1.8);
    }
    g.restore();
    wax(g, "M-32 -70 Q-37 -38 -32 1 M31 -71 Q37 -31 32 1", "#f8bc56", 6);
    wax(g, "M-53 -49 Q-1 -54 53 -49", "#214e4b", 3);
    g.translate(4, -40);
    g.rotate(0.18);
    wax(g, "M-13 -5L-5 -13H11L13 19L-12 20Z", "#ffe8b2", 2, "#fff1c9");
    wax(g, "M-8 8H8M-8 13H3", "#b85532", 2);
    g.restore();
  }
  function paint() {
    seed = 385;
    let max = trail.getBoundingClientRect().bottom + scrollY - innerHeight,
      f = reduce.matches || max < 12 ? 1 : Math.min(1, scrollY / max);
    baggage(
      reduce.matches
        ? 1
        : Math.min(
            1,
            0.13 +
              f *
                (innerWidth <= 720
                  ? Math.max(
                      1.5,
                      max /
                        Math.max(
                          100,
                          art.getBoundingClientRect().top + scrollY - 12,
                        ),
                    )
                  : 0.87),
          ),
    );
    seed = 782;
    let g = canvas.getContext("2d"),
      w = canvas.clientWidth,
      h = canvas.clientHeight;
    g.setTransform(2, 0, 0, 2, 0, 0);
    g.clearRect(0, 0, w, h);
    let ys = [...trail.querySelectorAll("h2")].map(
      (e) =>
        e.getBoundingClientRect().top -
        trail.getBoundingClientRect().top +
        e.offsetHeight / 2,
    );
    let x = w * 0.5,
      ink = "#334670",
      red = "#bc4727";
    function arc(a, b, dir, i) {
      let path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute(
        "d",
        `M${x} ${a} C${x + w * 0.46 * dir} ${a + (b - a) * 0.32} ${x + w * 0.42 * dir} ${b - (b - a) * 0.25} ${x} ${b}`,
      );
      let len = path.getTotalLength();
      for (let j = 0; j < len; j += 13) {
        let p = path.getPointAtLength(j),
          q = path.getPointAtLength(j + 7 + rand() * 2);
        g.globalAlpha =
          i + ((i === 1 ? 2 : 1) * j) / len <= 0.45 + 4.55 * f ? 1 : 0.23;
        wax(g, `M${p.x + rand()} ${p.y}L${q.x} ${q.y}`, red, 2.4);
      }
      g.globalAlpha = 1;
    }
    for (let i of [0, 3, 4]) arc(ys[i], ys[i + 1], i % 2 ? 1 : -1, i);
    arc(ys[1], ys[3], 1, 1);
    arc(ys[1], ys[3], -1, 1);
    icons.forEach((el, i) => {
      el.style.top = ys[i] + "px";
      g.clearRect(0, ys[i] - el.offsetHeight * 0.48, w, el.offsetHeight * 0.96);
    });
  }
  let icons = Array.from(trail.querySelectorAll("h2"), (heading, i) => {
    let el = document.createElement("canvas");
    el.width = 200;
    el.height = 160;
    el.className = "place";
    el.setAttribute("aria-hidden", "true");
    trail.append(el);
    return el;
  });
  function city(i, t) {
    let g = icons[i].getContext("2d", { willReadFrequently: true });
    g.globalAlpha = 1;
    g.setTransform(2, 0, 0, 2, 100, 80);
    g.clearRect(-50, -40, 100, 80);
    seed = 52 + i * 7;
    let ease = 1 - (1 - t) ** 3,
      wave = Math.sin(t * Math.PI),
      ink = "#36354b",
      cream = "#fff0c1",
      green = "#32866b",
      blue = "#3666a0",
      red = "#cf4933";
    function mark(d, c, w = 3, fill) {
      wax(g, d, c, w, fill);
      if (!fill) return;
      g.save();
      g.clip(new Path2D(d));
      for (let j = 0; j < 1700; j++) {
        g.fillStyle =
          rand() > 0.23 ? "rgba(255,238,212,.4)" : "rgba(45,21,11,.25)";
        g.fillRect(
          rand() * 100 - 50,
          rand() * 80 - 40,
          rand() * 2.6,
          rand() * 1.9,
        );
      }
      g.restore();
    }
    if (i === 0) {
      mark("M-43 22Q-14 -55 6 19Q24 -34 43 21Z", green, 3, "#5b9d74");
      mark("M-23 22Q-5 -14 19 22Z", "#39755b", 3, "#34795f");
      g.translate(32 * ease - 18, 0);
      mark(
        "M-19 -16Q-23 -25 -10 -25Q-4 -41 8 -28Q21 -29 19 -17Z",
        "#ffeed4",
        3,
        "#fff6dd",
      );
    } else if (i === 1 || i === 4) {
      let hk = i === 1,
        c = hk ? green : blue;
      if (hk) g.translate(-20 * (1 - ease), 0);
      else g.rotate(0.14 * wave * Math.sin(t * 3 * Math.PI));
      mark("M-32 26L34 25", ink, 2);
      mark("M-16 22H-11M11 22H16", ink, 6);
      mark("M-7 -21L4 -32L14 -31", ink, 2.5);
      if (hk) {
        mark("M-21 18L-20 -23L19 -22L21 18Z", c, 4, "#2c9472");
        mark("M-14 -13H13M-14 2H14", cream, 8);
        mark("M0 -17V7", c, 3);
        mark("M-15 13H-10M10 13H15", "#ffd369", 3);
      } else {
        mark("M-32 17L-31 -15Q-30 -23 -19 -21L28 -20L34 16Z", c, 4, "#447bbb");
        mark("M-27 -7L26 -8", cream, 12);
        mark("M-12 -16V3M3 -16V3M17 -16V3", c, 3);
        mark("M-31 8L32 7", "#ffe6a3", 4);
      }
    } else if (i === 2) {
      mark(
        "M-45 20Q-29 -4 -25 -31Q-23 0 -8 20M-36 -1H-15M-39 10H-12M-37 10L-21 -1M-30 -1L-15 10",
        red,
        3,
      );
      mark("M-28 -23L-23 -23", "#ffb51c", 3 + wave * 6);
      mark(
        "M-6 12Q-8 -4 -14 -7Q3 -8 13 13ZM10 13Q11 -5 2 -19Q26 -13 30 12ZM27 12Q27 -4 44 -5L39 13Z",
        blue,
        2.4,
        "#fff5d5",
      );
      g.translate(4 * Math.sin(t * 2 * Math.PI), 0);
      mark("M-8 20Q-1 14 7 20T23 20T39 20", "#277f98", 3);
    } else {
      seed = 97;
      g.translate(0, -13 * (1 - ease) + wave * Math.sin(3 * Math.PI * t) * 5);
      mark(
        "M0 -10Q-25 -26 -28 -4Q-30 17 0 29Q30 15 27 -6Q24 -24 0 -10Z",
        "#e66c39",
        3,
        "#ff9156",
      );
      mark("M0 -10Q11 3 3 14", "#d45133", 2.5);
      mark("M0 -11Q-3 -28 22 -24Q16 -12 0 -11Z", green, 3, green);
      if (i === 5) {
        let u = Math.min(1, Math.max(0, (t - 0.42) * 2));
        g.globalAlpha = u;
        g.translate(20 * (1 - u), -10 * (1 - u));
        mark("M8 -14Q36 -22 27 2", ink, 2);
        mark("M19 3L29 -3L40 6L32 25L13 17Z", "#975126", 2, cream);
        mark("M21 11L32 16", red, 2);
      }
    }
  }
  let tasks = new Map(),
    animation;
  function tick(now) {
    if (reduce.matches) {
      animation = 0;
      finishQuiet();
      return;
    }
    for (let [i, start] of tasks) {
      let t = reduce.matches
        ? 1
        : Math.max(0, Math.min(1, (now - start) / 1150));
      city(i, t);
      if (t === 1) tasks.delete(i);
    }
    animation = tasks.size ? requestAnimationFrame(tick) : 0;
  }
  let watcher = new IntersectionObserver(
    (entries) => {
      let delay = 0;
      for (let e of entries.sort(
        (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
      )) {
        if (!e.isIntersecting || e.intersectionRatio < 0.45) continue;
        let i = icons.indexOf(e.target);
        watcher.unobserve(e.target);
        tasks.set(i, performance.now() + delay);
        delay += 175;
      }
      if (!animation && tasks.size) animation = requestAnimationFrame(tick);
    },
    { threshold: [0, 0.45] },
  );
  icons.forEach((el, i) => {
    city(i, reduce.matches ? 1 : 0);
    watcher.observe(el);
  });
  function finishQuiet() {
    if (reduce.matches) {
      watcher.disconnect();
      tasks.clear();
      icons.forEach((_, i) => city(i, 1));
    }
    update();
  }
  function layout() {
    canvas.width = canvas.clientWidth * 2;
    canvas.height = canvas.clientHeight * 2;
    paint();
  }
  let frame;
  function update() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(paint);
  }
  addEventListener("resize", layout);
  addEventListener("scroll", update, { passive: true });
  reduce.addEventListener("change", finishQuiet);
  layout();
}
function frogBook(pet, motion) {
  let frog = pet.querySelector("img"),
    c = document.createElement("canvas"),
    g = c.getContext("2d");
  c.width = 520;
  c.height = 336;
  pet.append(c);
  let start = performance.now(),
    last = -100;
  function paint(now) {
    if (!pet.isConnected) return;
    requestAnimationFrame(paint);
    if (now - last < 42 || !frog.naturalWidth) return;
    last = now;
    let t = motion.matches ? 0 : ((now - start) % 9600) / 1000;
    let ease = (a, b) =>
      0.5 -
      0.5 * Math.cos(Math.PI * Math.min(1, Math.max(0, (t - a) / (b - a))));
    let glance =
      -9 * ease(0.4, 1) +
      16 * ease(1, 3) -
      13 * ease(3, 3.55) +
      14 * ease(3.6, 5.4) -
      8 * ease(6, 7);
    g.clearRect(0, 0, 520, 336);
    g.drawImage(frog, 0, 0);
    for (let [x, y] of [
      [207, 127],
      [310, 129],
    ]) {
      g.save();
      g.beginPath();
      g.arc(x, y, 15.5, 0, 7);
      g.clip();
      g.drawImage(frog, x - 16, y - 51, 32, 32, x - 16, y - 16, 32, 32);
      g.restore();
      g.save();
      g.translate(
        Math.round(glance),
        -Math.round(8 * ease(0.3, 1) - 8 * ease(4, 5)),
      );
      g.beginPath();
      g.arc(x, y, 14.7, 0, 7);
      g.clip();
      g.drawImage(frog, 0, 0);
      g.restore();
    }
    let curl = ease(5.1, 6.5) - ease(7.4, 8.9),
      lift = ease(5.85, 6.95) - ease(6.95, 8.25);
    let seed = 28,
      rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    let x = 260,
      y = 179;
    for (let i = 0; i < 155; i++) {
      let z = i / 155,
        a = 0.12 * Math.sin(z * 6) + curl * 6 * z * z;
      for (let j = -7; j <= 7; j++) {
        if (rand() < 0.08 || i > 147 + Math.abs(j)) continue;
        g.fillStyle = ["#ba3421", "#ed4a2b", "#d63921", "#eb5230"][
          Math.floor(rand() * 4)
        ];
        g.fillRect(
          x + j * Math.cos(a) + rand(),
          y - j * Math.sin(a) + rand(),
          1.65,
          1.65,
        );
      }
      x += Math.sin(a) * (1 - 0.83 * curl);
      y += Math.cos(a) * (1 - 0.83 * curl);
    }
    if (lift > 0.02) {
      let n = lift * 53;
      for (let i = 0; i < n; i++) {
        let w = Math.ceil((n - i) * (0.9 + 0.13 * Math.sin((i / n) * 3))),
          xx = 498 - i * 0.24 - w,
          yy = 304 - i;
        g.drawImage(frog, 354, 205 + i * 0.25, w, 1, xx, yy, w, 1);
        for (let j = 0; j < 5; j++) {
          g.fillStyle = "rgba(111,81,53,.28)";
          g.fillRect(xx + rand() * 4 - 2, yy + rand(), 1.5, 1.5);
        }
      }
    }
  }
  requestAnimationFrame(paint);
}

// Animate the pencil grip in the original 870 × 580 crayon drawing.
function pencilTaps(pet, motion) {
  const art = pet.querySelector(".office");
  const steam = pet.querySelector(".steam");
  const layer = document.createElement("canvas");
  const source = document.createElement("canvas");
  source.width = 870;
  source.height = 580;
  const output = layer.getContext("2d");
  layer.style.cssText = "position:absolute;inset:0;width:100%;pointer-events:none";
  const ctx = source.getContext("2d");
  if (!ctx || !output) return;
  layer.hidden = true;
  pet.insertBefore(layer, steam);

  // Use the resting illustration's mask in native image coordinates.
  // Only the inner arm reaches the pencil. The outer curl stays at the laptop.
  const silhouette = new Path2D(pet.querySelector("#single-grip path").getAttribute("d"));
  const grip = document.createElement("canvas");
  grip.width = source.width;
  grip.height = source.height;
  function prepare() {
    const g = grip.getContext("2d");
    g.clip(silhouette, "evenodd");
    g.drawImage(art, 0, 0);
  }
  if (art.naturalWidth) prepare();
  else art.addEventListener("load", prepare, { once: true });

  function lift(amount) {
    const dy = Math.round(29 * amount);
    ctx.clearRect(195, 48, 155, 161);
    ctx.clearRect(229, 209, 121, 49);
    ctx.drawImage(grip, 195, 48, 155, 148, 195, 48 - dy, 155, 148);
    ctx.drawImage(grip, 229, 196, 121, 62, 229, 196 - dy, 121, 62 + dy);
  }

  // Sample the orange skin and eyelids inside each lens, leaving the
  // round rims and the original half-lidded gaze untouched at rest.
  function blink(x, y, amount) {
    const drop = Math.round(10 * amount);
    ctx.drawImage(art, x, y - 10, 44, 10, x, y, 44, drop);
    ctx.drawImage(art, x, y, 44, 6, x, y + drop, 44, 6);
    const height = Math.round(14 * (1 - amount));
    if (height) ctx.drawImage(art, x + 10, y + 6, 24, 14, x + 10, y + drop + 6, 24, height);
    ctx.drawImage(art, x + 10, y - 6, 24, 6, x + 10, y + drop + 6 + height, 24, 14 - drop - height);
  }

  const ease = (t) => (1 - Math.cos(Math.PI * Math.min(1, Math.max(0, t)))) / 2;
  const tap = (t) => ease(t / 340) - ease((t - 395) / 190);
  let visible = false, frame, timer, start;
  function rest() {
    art.style.visibility = "";
    layer.hidden = true;
  }
  function draw(now) {
    const t = now - start;
    if (t >= 2000) {
      rest();
      timer = setTimeout(play, 5400);
      return;
    }
    ctx.clearRect(0, 0, source.width, source.height);
    ctx.drawImage(grip, 0, 0);
    const height = tap(t) + 0.76 * tap(t - 680);
    if (height > 0) lift(height);
    const closed = ease((t - 1280) / 220) - ease((t - 1610) / 350);
    if (closed > 0) {
      blink(379, 183, closed);
      blink(460, 185, closed);
    }
    // Match the half-resolution sampling of the resting WebP on small screens.
    const scale = pet.clientWidth * devicePixelRatio < 435 ? 0.5 : 1;
    if (layer.width !== source.width * scale) {
      layer.width = source.width * scale;
      layer.height = source.height * scale;
    }
    output.clearRect(0, 0, layer.width, layer.height);
    output.drawImage(source, 0, 0, layer.width, layer.height);
    layer.hidden = false;
    art.style.visibility = "hidden";
    frame = requestAnimationFrame(draw);
  }
  function play() {
    if (!visible || document.hidden || motion.matches || !art.naturalWidth) return;
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    start = performance.now();
    frame = requestAnimationFrame(draw);
  }
  function sync() {
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    rest();
    const active = visible && !motion.matches && !document.hidden;
    steam.style.animationPlayState = active ? "running" : "paused";
    if (active) timer = setTimeout(play, 420);
  }
  pet.onclick = play;
  art.addEventListener("load", sync);
  motion.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= 0.5;
    sync();
  }, {threshold: 0.5}).observe(pet);
}

function animate() {
  if (key === "archive") return;
  const pet = document.querySelector("#pet");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  if (key === "about") {
    journey();
    return;
  }
  if (key === "projects") return pencilTaps(pet, motion);
  if (key === "writing") frogBook(pet, motion);
  let seen = false,
    visible = false,
    started = 0,
    near = false,
    scrolled = false;
  function play(force = false) {
    if (motion.matches) {
      pet.classList.toggle("still");
      return;
    }
    if (!force && performance.now() - started < 5800 && seen) return;
    started = performance.now();
    seen = true;
    pet.classList.remove("story");
    void pet.offsetWidth;
    pet.classList.add("story");
  }
  const io = new IntersectionObserver(
    ([e]) => {
      visible = e.isIntersecting && e.intersectionRatio > 0.38;
      if (visible && !seen && !motion.matches) play();
    },
    { threshold: [0, 0.4, 0.9] },
  );
  io.observe(pet);
  pet.onclick = () => play(true);
  pet.onfocus = () => {
    if (pet.matches(":focus-visible")) play();
  };
  const approach = (e) => {
    if (!visible || motion.matches || e.pointerType === "touch") return;
    let r = pet.getBoundingClientRect(),
      inside =
        Math.hypot(
          e.clientX - r.left - r.width / 2,
          e.clientY - r.top - r.height / 2,
        ) <
        r.width * 0.68;
    if (inside && !near) play();
    near = inside;
  };
  const scrollStory = () => {
    if (visible && !scrolled && scrollY > 25 && !motion.matches) {
      scrolled = true;
      play();
    }
  };
  addEventListener("pointermove", approach);
  addEventListener("scroll", scrollStory, { passive: true });
  if (key === "contact") {
    const button = document.querySelector("#copy");
    const email = main.querySelector(".email a");
    button.onclick = async () => {
      try {
        await navigator.clipboard.writeText(email.textContent);
        button.textContent = "Copied!";
        pet.click();
      } catch {
        const range = document.createRange();
        range.selectNodeContents(email);
        getSelection().removeAllRanges();
        getSelection().addRange(range);
        button.textContent = "Email selected · copy manually";
      }
    };
  }
}
animate();
