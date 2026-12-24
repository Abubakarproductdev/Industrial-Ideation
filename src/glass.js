// The clear glass header: how it bends what is behind it, and how its text
// stays readable with no tint in the glass.

// Only Chromium can bend what is behind an element; other browsers get the
// same clear glass without the bending.
export const canBend =
  typeof navigator !== "undefined" && !!navigator.userAgentData?.brands?.some((b) => b.brand === "Chromium");

// Strongest shift is half of this, in px. Much more than this stretches
// or folds the picture at the rim, which looks fake.
export const BEND = 11;

// Draws the lens for a pill of water: flat and clear in the middle, bending at
// the rim. Red moves the picture sideways, green moves it up and down.
export function waterLens(w, h) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  const img = ctx.createImageData(w, h);
  const r = h / 2;
  const rim = r * 0.6;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dx = x + 0.5 - Math.min(Math.max(x + 0.5, r), w - r);
      const dy = y + 0.5 - r;
      const dist = Math.hypot(dx, dy) || 1;
      const edge = Math.max(0, 1 - Math.max(0, r - dist) / rim);
      const pull = edge * edge;
      const i = (y * w + x) * 4;
      img.data[i] = 127.5 - 127.5 * (dx / dist) * pull;
      img.data[i + 1] = 127.5 - 127.5 * (dy / dist) * pull;
      img.data[i + 2] = 128;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL();
}

// ── What is behind the bar ─────────────────────────────────────────────
const THUMB = 48;
const thumbs = new Map(); // picture address → tiny copy, null while loading

function thumbOf(img) {
  const key = img.currentSrc || img.src;
  if (thumbs.has(key)) return thumbs.get(key);
  if (!img.complete || !img.naturalWidth) return null;
  thumbs.set(key, null);
  const w = THUMB;
  const h = Math.max(1, Math.round((THUMB * img.naturalHeight) / img.naturalWidth));
  createImageBitmap(img, { resizeWidth: w, resizeHeight: h, resizeQuality: "medium" })
    .then((bitmap) => {
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      ctx.drawImage(bitmap, 0, 0);
      bitmap.close();
      thumbs.set(key, { w, h, data: ctx.getImageData(0, 0, w, h).data });
    })
    .catch(() => {});
  return null;
}

// the colour of a picture at a point on the screen, or null where it is see-through
function pictureColour(img, x, y) {
  const thumb = thumbOf(img);
  if (!thumb) return null;
  const box = img.getBoundingClientRect();
  const css = getComputedStyle(img);
  let w = box.width;
  let h = box.height;
  if (css.objectFit === "cover" || css.objectFit === "contain") {
    const fit = css.objectFit === "cover" ? Math.max : Math.min;
    const scale = fit(box.width / img.naturalWidth, box.height / img.naturalHeight);
    w = img.naturalWidth * scale;
    h = img.naturalHeight * scale;
  }
  const [ox, oy] = css.objectPosition.split(" ").map((v) => (v.endsWith("%") ? parseFloat(v) / 100 : 0.5));
  const u = (x - box.left - (box.width - w) * ox) / w;
  const v = (y - box.top - (box.height - h) * oy) / h;
  if (!(u >= 0 && u < 1 && v >= 0 && v < 1)) return null;
  const i = (Math.floor(v * thumb.h) * thumb.w + Math.floor(u * thumb.w)) * 4;
  return thumb.data[i + 3] > 127 ? [thumb.data[i], thumb.data[i + 1], thumb.data[i + 2]] : null;
}

function solidColour(css) {
  const n = css.backgroundColor.match(/^rgba?\(([^)]+)\)$/)?.[1].split(/[,\s/]+/).map(Number);
  return n && (n[3] ?? 1) > 0.5 ? n.slice(0, 3) : null;
}

// How bright it is behind a letter. y: the middle of the letter; pictures are
// read just above and just below it.
function behind(x, y) {
  for (const el of document.elementsFromPoint(x, y)) {
    if (el.closest(".site-header")) continue;
    if (el.tagName === "IMG") {
      const found = [pictureColour(el, x, y - 5), pictureColour(el, x, y + 4)].filter(Boolean);
      if (found.length) return found.reduce((t, c) => t + light(c), 0) / found.length;
    } else {
      // the labels on the product photos are painted on a layer of their own
      const colour = solidColour(getComputedStyle(el)) ?? (el.matches(".chip") && solidColour(getComputedStyle(el, "::before")));
      if (colour) return light(colour);
    }
  }
  return null;
}

// how bright a colour looks, 0 to 1
function light([r, g, b]) {
  const lin = (c) => (c / 255) ** 2.2;
  return Math.sqrt(0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b));
}

// ── Page text passing under the bar ────────────────────────────────────
// The glass is clear, so words behind it would run through the menu. They fade
// out while they are under the bar; photos and button shapes stay in view.
function pageText() {
  const found = new Set();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const el = walker.currentNode.parentElement;
    if (!walker.currentNode.data.trim() || el.closest("[role=dialog], .site-header, .tile, .chip, script, style, noscript, svg")) continue;
    // a paragraph fades as one, not each bold word in it by itself
    let top = el;
    for (let up = el.parentElement; up && up !== document.body; up = up.parentElement) {
      if ([...up.childNodes].some((n) => n.nodeType === 3 && n.data.trim())) top = up;
    }
    found.add(top);
  }
  return [...found];
}

function fadeUnder(bar, texts) {
  const b = bar.getBoundingClientRect();
  const boxes = texts.map((el) => el.getBoundingClientRect());
  texts.forEach((el, i) => {
    const t = boxes[i];
    const under = t.bottom > b.top && t.top < b.bottom && t.right > b.left && t.left < b.right;
    if (!under && !el.classList.contains("is-under-bar")) return;
    el.classList.toggle("is-under-bar", under);
    if (!under) return;
    el.style.setProperty("--bar-y", `${b.top - t.top}px`);
    el.style.setProperty("--bar-x", `${b.left - t.left}px`);
    el.style.setProperty("--bar-w", `${b.width}px`);
    el.style.setProperty("--bar-h", `${b.height}px`);
  });
}

// Gives every letter and icon in the bar black or white, whichever is clearer on
// what is behind it. The glass itself never changes.
export function matchBackground(bar) {
  const look = () => {
    const box = bar.getBoundingClientRect();
    if (!box.width || document.hidden) return;
    const seen = [];
    for (const el of bar.querySelectorAll("[data-adapts]")) {
      const r = el.getBoundingClientRect();
      if (!r.width) continue;
      const value = behind(r.left + r.width / 2, r.top + r.height / 2);
      if (value !== null) seen.push({ el, word: el.parentElement, value });
    }
    seen.forEach(({ el, word, value }, i) => {
      // lean on the letters either side, so a word does not turn speckled
      const near = [seen[i - 1], seen[i + 1]].filter((n) => n?.word === word);
      const v = near.reduce((t, n) => t + n.value / 2, value) / (1 + near.length / 2);
      // black and white are equally clear at 0.42; the gap stops flickering
      const on = v < (el.dataset.on === "dark" ? 0.45 : 0.39) ? "dark" : "light";
      if (el.dataset.on !== on) el.dataset.on = on;
    });
  };
  let texts = [];
  const refresh = () => {
    look();
    if (document.hidden) return;
    texts = pageText();
    fadeUnder(bar, texts);
  };
  let waiting = 0;
  const soon = () => {
    fadeUnder(bar, texts);
    waiting ||= setTimeout(() => {
      waiting = 0;
      look();
    }, 80);
  };
  refresh();
  addEventListener("scroll", soon, { passive: true });
  addEventListener("resize", soon);
  // catches page changes, the theme switch and photos that finish loading
  const timer = setInterval(refresh, 700);
  return () => {
    removeEventListener("scroll", soon);
    removeEventListener("resize", soon);
    clearInterval(timer);
    clearTimeout(waiting);
  };
}
