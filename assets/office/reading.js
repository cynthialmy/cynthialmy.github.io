"use strict";
function chapters(post) {
  const headings = [...post.querySelectorAll("h2[id]")];
  if (headings.length < 4 || post.textContent.trim().split(/\s+/).length < 1400)
    return;
  const rail = document.querySelector(".contents"),
    toggle = rail.querySelector("button"),
    list = document.getElementById("chapters");
  const compact = matchMedia("(max-width:950px)");
  const entries = headings.map((h) => {
    const link = document.createElement("a");
    link.textContent = h.textContent.trim();
    link.href = "#" + encodeURIComponent(h.id);
    link.onclick = () => {
      toggle.setAttribute("aria-expanded", "false");
      h.tabIndex = -1;
      h.focus({ preventScroll: true });
    };
    list.append(link);
    return link;
  });
  rail.hidden = false;
  rail.parentElement.classList.add("indexed");
  toggle.innerHTML = "<b>Contents</b><span></span>";
  let active = -1;
  function update() {
    const index = headings.reduce(
      (i, h, j) =>
        h.getBoundingClientRect().top <= (compact.matches ? 100 : 60) ? j : i,
      0,
    );
    if (index === active) return;
    active = index;
    entries.forEach((a, i) =>
      i === index
        ? a.setAttribute("aria-current", "location")
        : a.removeAttribute("aria-current"),
    );
    toggle.querySelector("span").textContent = entries[index].textContent;
    if (!compact.matches) {
      const a = entries[index].getBoundingClientRect(),
        b = list.getBoundingClientRect();
      if (a.top < b.top || a.bottom > b.bottom)
        list.scrollTop += a.top - b.top - 24;
    }
  }
  toggle.onclick = () => {
    let open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    if (open) list.scrollTop = entries[active].offsetTop - list.offsetTop - 20;
  };
  rail.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      toggle.setAttribute("aria-expanded", "false");
      toggle.focus();
    }
  });
  addEventListener("scroll", update, { passive: true });
  new ResizeObserver(update).observe(post);
  update();
}
function scrollHints() {
  for (const block of document.querySelectorAll("table,pre")) {
    const hint = document.createElement("div");
    hint.className = "scroll-note";
    hint.textContent = "Scroll sideways to see more →";
    block.after(hint);
    new ResizeObserver(() => {
      const overflow = block.scrollWidth > block.clientWidth + 2;
      hint.hidden = !overflow;
      if (overflow) block.tabIndex = 0;
      else block.removeAttribute("tabindex");
    }).observe(block);
  }
}
function viewer(post) {
  const dialog = document.getElementById("viewer"),
    pan = dialog.querySelector(".pan");
  const zoomIn = dialog.querySelector("#in"),
    zoomOut = dialog.querySelector("#out");
  let original, trigger, zoom, placeholder, style;
  function change(value) {
    const old = zoom || 1;
    zoom = Math.max(1, Math.min(8, value));
    const x = ((pan.scrollLeft + pan.clientWidth / 2) * zoom) / old;
    const y = ((pan.scrollTop + pan.clientHeight / 2) * zoom) / old;
    original.style.setProperty("width", zoom * 100 + "%", "important");
    dialog.querySelector("output").value = zoom * 100 + "%";
    zoomOut.disabled = zoom === 1;
    zoomIn.disabled = zoom === 8;
    pan.scrollTo(x - pan.clientWidth / 2, y - pan.clientHeight / 2);
  }
  zoomIn.onclick = () => change(zoom * 2);
  zoomOut.onclick = () => change(zoom / 2);
  dialog.querySelector("#close").onclick = () => dialog.close();
  dialog.addEventListener("keydown", (e) => {
    if (e.key === "+" || e.key === "=") change(zoom * 2);
    if (e.key === "-") change(zoom / 2);
    if (e.key.startsWith("Arrow")) {
      e.preventDefault();
      pan.scrollBy(
        { ArrowRight: 65, ArrowLeft: -65 }[e.key] || 0,
        { ArrowDown: 65, ArrowUp: -65 }[e.key] || 0,
      );
    }
  });
  dialog.onclose = () => {
    original.style.cssText = style;
    placeholder.replaceWith(original);
    trigger.focus({ preventScroll: true });
  };
  for (const media of post.querySelectorAll("img,svg")) {
    if (media.closest("svg svg") || media.closest("button")) continue;
    const button = document.createElement("button");
    button.className = "zoom-trigger";
    button.textContent = "Enlarge +";
    button.setAttribute(
      "aria-label",
      "Enlarge " + (media.alt || media.getAttribute("aria-label") || "diagram"),
    );
    button.setAttribute("aria-haspopup", "dialog");
    const wrap = media.closest("a,.mermaid") || media;
    wrap.after(button);
    if (!media.closest("a")) {
      media.classList.add("zoomable");
      media.onclick = () => {
        if (!dialog.open) button.click();
      };
    }
    button.onclick = () => {
      original = media;
      trigger = button;
      // Move the original so SVG markers and Mermaid styles keep their IDs.
      style = media.style.cssText;
      placeholder = document.createElement("span");
      placeholder.style.display = "block";
      placeholder.style.height = media.getBoundingClientRect().height + "px";
      media.replaceWith(placeholder);
      pan.classList.toggle("pm-fig", !!placeholder.closest(".pm-fig"));
      pan.replaceChildren(media);
      dialog.showModal();
      zoom = 1;
      change(2);
      pan.scrollTo((pan.scrollWidth - pan.clientWidth) / 2, 0);
      pan.focus();
    };
  }
}
async function renderCharts(post) {
  const blocks = [
    ...post.querySelectorAll("code.language-mermaid,code.mermaid"),
  ];
  if (!blocks.length) return;
  const script = document.createElement("script");
  script.src = "https://cdn.jsdelivr.net/npm/mermaid@10/dist/mermaid.min.js";
  await new Promise((resolve, reject) => {
    script.onload = resolve;
    script.onerror = reject;
    document.head.append(script);
  });
  mermaid.initialize({ startOnLoad: false });
  for (const [i, block] of blocks.entries()) {
    const { svg } = await mermaid.render("chart-" + i, block.textContent);
    const container = document.createElement("div");
    container.className = "mermaid";
    container.innerHTML = svg;
    block.closest("pre").replaceWith(container);
  }
}
const post = document.querySelector(".blog-post");
if (post) {
  chapters(post);
  renderCharts(post)
    .catch(() =>
      console.warn("Diagram source retained for unavailable charts."),
    )
    .finally(() => {
      viewer(post);
      scrollHints();
      const hash = location.hash.slice(1);
      if (
        hash &&
        !performance
          .getEntriesByType("navigation")[0]
          ?.type.includes("back_forward")
      ) {
        let target;
        try {
          target = decodeURIComponent(hash);
        } catch {
          return;
        }
        document.getElementById(target)?.scrollIntoView();
      }
    });
} else scrollHints();
