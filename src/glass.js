// The header has no colour of its own, only blur. This keeps its text readable:
// each word turns black or white to suit what is behind it.

// ── What is behind the bar ─────────────────────────────────────────────
const THUMB = 48;
const thumbs = new Map(); // picture address → tiny copy, null while loading

// a film keeps changing, so its tiny copy is taken again a few times a second
const films = new WeakMap();
function frameOf(film) {
  if (film.readyState < 2 || getComputedStyle(film).opacity < 0.5) return null;
  let f = films.get(film);
  if (f && performance.now() - f.at < 250) return f;
  if (!f) {
    const canvas = document.createElement("canvas");
    canvas.width = THUMB;
    canvas.height = Math.max(1, Math.round((THUMB * film.videoHeight) / film.videoWidth));
    f = { w: canvas.width, h: canvas.height, ctx: canvas.getContext("2d", { willReadFrequently: true }) };
    films.set(film, f);
  }
  f.ctx.drawImage(film, 0, 0, f.w, f.h);
  f.data = f.ctx.getImageData(0, 0, f.w, f.h).data;
  f.at = performance.now();
  return f;
}

function thumbOf(img) {
  if (img.tagName === "VIDEO") return frameOf(img);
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
  const nw = img.naturalWidth || img.videoWidth;
  const nh = img.naturalHeight || img.videoHeight;
  const box = img.getBoundingClientRect();
  const css = getComputedStyle(img);
  let w = box.width;
  let h = box.height;
  if (css.objectFit === "cover" || css.objectFit === "contain") {
    const fit = css.objectFit === "cover" ? Math.max : Math.min;
    const scale = fit(box.width / nw, box.height / nh);
    w = nw * scale;
    h = nh * scale;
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

// How bright it is behind a point in a word. Pictures are read around
// it as well, because the blur mixes in what is nearby.
const AROUND = [[0, 0], [-14, 0], [14, 0], [0, -14], [0, 14]];
function behind(x, y) {
  for (const el of document.elementsFromPoint(x, y)) {
    if (el.closest(".site-header")) continue;
    // a photo that has not faded in yet is not behind anything
    const fading = el.closest(".reveal");
    if (fading && getComputedStyle(fading).opacity < 0.5) continue;
    if (el.tagName === "IMG" || el.tagName === "VIDEO") {
      const found = AROUND.map(([dx, dy]) => pictureColour(el, x + dx, y + dy)).filter(Boolean);
      if (found.length) return found.reduce((t, c) => t + light(c), 0) / found.length;
    } else {
      const colour = solidColour(getComputedStyle(el));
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

// Gives every word and icon in the bar black or white, whichever is clearer on
// what is behind it. The blur itself never changes.
export function matchBackground(bar) {
  const look = () => {
    const box = bar.getBoundingClientRect();
    if (!box.width || document.hidden) return;
    for (const el of bar.querySelectorAll("[data-adapts]")) {
      const r = el.getBoundingClientRect();
      if (!r.width) continue;
      // the average along the whole word, as the blur evens out small details
      const points = Math.max(1, Math.round(r.width / 12));
      const seen = [];
      for (let i = 0; i < points; i++) {
        const value = behind(r.left + (r.width * (i + 0.5)) / points, r.top + r.height / 2);
        if (value !== null) seen.push(value);
      }
      if (!seen.length) continue;
      const v = seen.reduce((t, n) => t + n, 0) / seen.length;
      // black and white are equally clear at 0.42; the gap stops flickering
      const on = v < (el.dataset.on === "dark" ? 0.45 : 0.39) ? "dark" : "light";
      if (el.dataset.on !== on) el.dataset.on = on;
    }
  };
  let waiting = 0;
  const soon = () => {
    waiting ||= setTimeout(() => {
      waiting = 0;
      look();
    }, 80);
  };
  look();
  addEventListener("scroll", soon, { passive: true });
  addEventListener("resize", soon);
  // a playing film reports a few times a second; keep up with its cuts
  document.addEventListener("timeupdate", soon, true);
  // catches page changes and photos that finish loading
  const timer = setInterval(look, 700);
  return () => {
    removeEventListener("scroll", soon);
    removeEventListener("resize", soon);
    document.removeEventListener("timeupdate", soon, true);
    clearInterval(timer);
    clearTimeout(waiting);
  };
}
