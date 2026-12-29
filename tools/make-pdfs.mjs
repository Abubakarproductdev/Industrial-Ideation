// Builds one presentation PDF per project: public/pdf/<slug>.pdf.
//
//   npm run pdfs            all projects
//   npm run pdfs -- <slug>  just one
//
// Each PDF is assembled from the same content as the website: the project
// page, its long case study (src/caseStudies.js) and its sketch-to-production
// story (src/processStories.js). Images are resized first (tools/pdf_images.py,
// needs Python + Pillow) and the pages are printed with headless Chrome.
// Run it locally after changing a project, then commit the PDFs.
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { fileURLToPath, pathToFileURL } from "node:url";
import { getGroup, isVideo, projects } from "../src/data.js";
import { caseStudies } from "../src/caseStudies.js";
import { getProcessStory } from "../src/processStories.js";

const root = fileURLToPath(new URL("../", import.meta.url));
const pub = (p) => root + "public" + p;
const cache = root + ".pdf-cache/";
const outDir = root + "public/pdf/";
mkdirSync(cache + "img", { recursive: true });
mkdirSync(outDir, { recursive: true });

const CHROME = [
  process.env.CHROME,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].find((p) => p && existsSync(p));
if (!CHROME) throw new Error("Chrome or Edge not found — set CHROME to its path");

const esc = (s) =>
  String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

// The cover frame is nearly square: a wide photo would lose both ends, so use
// the project's portrait card image instead when it has one.
const coverOf = (p) => p.pdfCover || (p.ar > 1.5 && p.card) || p.cover;

// ── Content for one project ───────────────────────────────────────────
function collect(p) {
  const cs = caseStudies.find((c) => c.project === p.slug);
  const story = p.story ? getProcessStory(p.story) : null;
  const images = new Set(); // every source image the PDF uses
  const add = (src) => src && !isVideo(src) && existsSync(pub(src)) && images.add(src);

  add(coverOf(p));
  add(p.cover);
  cs?.chapters.forEach((ch) => add(ch.image?.src));
  story?.stages.forEach((st) => st.media.forEach((m) => add(m.poster ?? m.src)));
  p.media.forEach(add);
  p.drawings?.forEach(add);
  return { p, cs, story, images: [...images] };
}

// ── Resize every image once (cached) ──────────────────────────────────
function prepareImages(list) {
  const pairs = list.map((src) => {
    const name = createHash("sha1").update(src).digest("hex").slice(0, 16) + ".jpg";
    return [pub(src), cache + "img/" + name];
  });
  const res = spawnSync("python", [root + "tools/pdf_images.py"], {
    input: JSON.stringify(pairs),
    encoding: "utf8",
    maxBuffer: 1 << 26,
  });
  if (res.status !== 0) throw new Error("Image resize failed:\n" + res.stderr);
  const sizes = JSON.parse(res.stdout);
  const map = new Map();
  for (const [src, dst] of pairs) {
    const [w, h] = sizes[dst];
    map.set(src.slice(pub("").length), { url: pathToFileURL(dst).href, ar: w / h });
  }
  return map;
}

// ── HTML ─────────────────────────────────────────────────────────────
function render({ p, cs, story, images }, img) {
  const used = new Set();
  const fig = (src, caption, opts = {}) => {
    const i = img.get(src);
    if (!i) return "";
    used.add(src);
    const wide = opts.wide ?? i.ar >= 1.15;
    return `<figure class="fig ${wide ? "fig--wide" : ""} ${i.ar < 0.8 ? "fig--tall" : ""} ${wide && i.ar >= 1.24 && i.ar < 1.3 ? "fig--half" : ""}">
      <div class="fig__img"><img src="${i.url}" alt=""></div>
      ${caption ? `<figcaption>${esc(caption)}</figcaption>` : ""}
    </figure>`;
  };
  const grid = (items) => `<div class="grid">${items.join("")}</div>`;
  const paras = (arr) => (arr ?? []).map((t) => `<p>${esc(t)}</p>`).join("");
  const list = (arr) => (arr?.length ? `<ul>${arr.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : "");

  const group = getGroup(p.group)?.label;
  const facts = cs
    ? cs.facts
    : [
        ["Category", group ?? "Product design"],
        ["Discipline", p.discipline],
        ...(story?.year ? [["Year", story.year]] : []),
      ];
  const lede = cs?.summary ?? p.description;
  let n = 0;
  const num = () => String(++n).padStart(2, "0");

  const sections = [];

  // Overview + key points from the project page
  sections.push(`<section class="section">
    <p class="eyebrow">${num()} — Overview</p>
    <h2 class="h2">${esc(p.title)}</h2>
    <p class="lede">${esc(lede)}</p>
    <dl class="facts">${facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
    <div class="points">
      ${p.caseStudy
        .map(
          (r) => `<div class="point"><h3>${esc(r.title)}</h3>${r.list ? list(r.list) : `<p>${esc(r.content)}</p>`}</div>`,
        )
        .join("")}
    </div>
  </section>`);

  // Long-form case study
  if (cs) {
    sections.push(`<section class="section">
      <p class="eyebrow">${num()} — Case study</p>
      <h2 class="h2">From brief to production</h2>
      ${cs.chapters
        .map(
          (ch, i) => `<article class="chapter${ch.table ? " chapter--keep" : ""}">
            <h3 class="h3"><span>${String(i + 1).padStart(2, "0")}</span>${esc(ch.title)}</h3>
            ${paras(ch.body)}${list(ch.list)}${paras(ch.after)}
            ${
              ch.table
                ? `<table><thead><tr>${ch.table.head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
                   <tbody>${ch.table.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`
                : ""
            }
            ${ch.image ? fig(ch.image.src, ch.image.caption, { wide: true }) : ""}
          </article>`,
        )
        .join("")}
    </section>`);
  }

  // Sketch-to-production stages
  if (story) {
    sections.push(`<section class="section">
      <p class="eyebrow">${num()} — Process</p>
      <h2 class="h2">From sketch to production</h2>
      <p class="lede">${esc(story.summary)}</p>
      ${story.stages
        .map(
          (st, i) => {
            const head = `<p class="stage__label">Stage ${String(i + 1).padStart(2, "0")} · ${esc(st.label)}</p>
              <h3 class="h3">${esc(st.title)}</h3>${paras(st.body)}`;
            const one = st.media.length === 1 ? st.media[0] : null;
            const tall = one && (img.get(one.poster ?? one.src)?.ar ?? 1) < 0.95;
            // A single upright photo sits beside its text instead of alone in a column
            return tall
              ? `<article class="stage stage--split"><div>${head}</div>${fig(one.poster ?? one.src, one.caption, { wide: false })}</article>`
              : `<article class="stage">${head}
                  ${grid(st.media.map((m) => fig(m.poster ?? m.src, m.caption, m.wide ? { wide: true } : {})))}</article>`;
          },
        )
        .join("")}
    </section>`);
  }

  // Remaining renders and photos
  const drawings = new Set((p.drawings ?? []).filter((s) => !used.has(s)));
  const rest = images.filter((s) => !used.has(s) && !drawings.has(s) && s !== coverOf(p));
  if (rest.length) {
    sections.push(`<section class="section">
      <p class="eyebrow">${num()} — Gallery</p>
      <h2 class="h2">Renders &amp; views</h2>
      ${grid(rest.map((s) => fig(s)))}
    </section>`);
  }

  // Technical drawings
  if (drawings.size) {
    sections.push(`<section class="section">
      <p class="eyebrow">${num()} — Drawings</p>
      <h2 class="h2">Technical drawings</h2>
      ${grid([...drawings].map((s) => fig(s, null, { wide: true })))}
    </section>`);
  }

  const cover = img.get(coverOf(p));
  // a wide product on an even backdrop is shown whole, never cut at the ends
  const whole = p.plate && cover?.ar > 1.5;
  const logo = pathToFileURL(pub("/logos/dfabrio-mark.png")).href;

  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<title>${esc(p.title)} — Dfabrio Studio</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap">
<style>
  @page {
    size: A4;
    margin: 18mm 18mm 20mm;
    @bottom-left { content: "Dfabrio Studio  ·  ${esc(p.title).replace(/"/g, "")}"; font: 500 7.5pt Poppins, sans-serif; color: #8a8a8a; }
    @bottom-right { content: counter(page); font: 600 7.5pt Poppins, sans-serif; color: #f06a30; }
  }
  @page full { margin: 0; @bottom-left { content: none; } @bottom-right { content: none; } }
  * { box-sizing: border-box; }
  html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  body { margin: 0; font: 400 10pt/1.6 Poppins, system-ui, sans-serif; color: #1a1a1a; }
  .accent { color: #f06a30; }

  /* Cover */
  .full { page: full; break-after: page; width: 210mm; height: 297mm; background: #fff; color: #000;
          display: flex; flex-direction: column; padding: 16mm 18mm; overflow: hidden; }
  .full + .section, .section + .section { break-before: page; }
  .brand { display: flex; align-items: center; gap: 3mm; font-weight: 600; font-size: 10pt; letter-spacing: .02em; }
  .brand img { height: 7mm; }
  .brand span:last-child { margin-left: auto; font-weight: 500; font-size: 8pt; color: #8a8a8a; letter-spacing: .14em; text-transform: uppercase; }
  .cover__kicker { margin: 16mm 0 0; font-size: 8.5pt; font-weight: 600; letter-spacing: .16em; text-transform: uppercase; color: #f06a30; }
  .cover__title { margin: 4mm 0 0; font-size: 38pt; line-height: 1.02; font-weight: 700; letter-spacing: -.03em; }
  .cover__lede { max-width: 140mm; margin: 6mm 0 0; font-size: 11pt; line-height: 1.55; color: #444; }
  .cover__img { flex: 1; min-height: 0; margin-top: 10mm; border-radius: 4mm; overflow: hidden; background: #f2f2f2; }
  .cover__img img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .cover__foot { display: flex; justify-content: space-between; margin-top: 7mm; padding-top: 4mm; border-top: .3mm solid #e5e5e5; font-size: 8pt; color: #8a8a8a; }

  /* Sections */
  .eyebrow { margin: 0; font-size: 8pt; font-weight: 600; letter-spacing: .16em; text-transform: uppercase; color: #f06a30; }
  .h2 { margin: 3mm 0 0; font-size: 24pt; line-height: 1.1; font-weight: 700; letter-spacing: -.025em; color: #000; break-after: avoid; }
  .h3 { margin: 0 0 3mm; font-size: 13pt; line-height: 1.25; font-weight: 650; letter-spacing: -.01em; color: #000; break-after: avoid; }
  .h3 span { color: #f06a30; margin-right: 3mm; font-variant-numeric: tabular-nums; }
  .lede { margin: 5mm 0 0; font-size: 12pt; line-height: 1.5; color: #222; max-width: 150mm; }
  .body, p { margin: 0 0 3mm; }
  .lede + .body { margin-top: 4mm; color: #444; }
  ul { margin: 0 0 3mm; padding-left: 4.5mm; }
  li { margin: 0 0 1.2mm; }
  li::marker { color: #f06a30; }

  .facts { display: grid; grid-template-columns: 1fr 1fr; gap: 4mm 8mm; margin: 7mm 0 0; padding: 6mm 0; border-top: .3mm solid #000; border-bottom: .3mm solid #ddd; break-inside: avoid; }
  .facts dt { font-size: 7.5pt; font-weight: 600; letter-spacing: .14em; text-transform: uppercase; color: #8a8a8a; }
  .facts dd { margin: 1mm 0 0; font-weight: 500; }
  .points { margin-top: 8mm; columns: 2; column-gap: 9mm; }
  .point { break-inside: avoid; margin-bottom: 6mm; }
  .point h3 { margin: 0 0 1.5mm; font-size: 9.5pt; font-weight: 650; color: #000; }
  .point p, .point li { color: #333; font-size: 9pt; }

  .chapter, .stage { margin-top: 9mm; }
  .chapter--keep { break-inside: avoid; }
  .chapter p, .stage p { max-width: 160mm; color: #333; }
  .stage__label { margin: 0 0 1.5mm !important; font-size: 7.5pt; font-weight: 600; letter-spacing: .14em; text-transform: uppercase; color: #f06a30 !important; }
  .stage { padding-top: 7mm; border-top: .3mm solid #e5e5e5; }
  .stage--split { display: grid; grid-template-columns: 1fr 1fr; gap: 8mm; align-items: start; break-inside: avoid; }
  .stage--split .fig { margin: 0; }
  .stage--split .fig__img img { height: auto; max-height: 120mm; }

  table { width: 100%; margin: 4mm 0; border-collapse: collapse; font-size: 9pt; break-inside: avoid; }
  th { text-align: left; font-size: 7.5pt; letter-spacing: .12em; text-transform: uppercase; color: #000; background: #f2f2f2; padding: 2.5mm 3mm; }
  th:last-child { color: #fff; }
  th:last-child { background: #f06a30; }
  td { padding: 2.5mm 3mm; border-bottom: .3mm solid #e5e5e5; vertical-align: top; }

  /* Figures */
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 5mm; margin-top: 5mm; }
  .fig { margin: 5mm 0 0; break-inside: avoid; }
  .grid .fig { margin: 0; }
  .fig--wide { grid-column: 1 / -1; }
  .fig__img { border-radius: 2.5mm; overflow: hidden; background: #f2f2f2; }
  .fig__img img { display: block; width: 100%; height: auto; max-height: 150mm; object-fit: contain; margin: 0 auto; }
  .grid .fig:not(.fig--wide) .fig__img img { max-height: 105mm; }
  .fig--tall .fig__img img { height: 105mm; }
  /* 5:4 photos: trimmed a little so that two fit on a page */
  .grid .fig--half .fig__img img { height: 126mm; object-fit: cover; }
  figcaption { margin-top: 2mm; font-size: 8pt; color: #777; }
</style></head>
<body>
  <section class="full">
    <div class="brand"><img src="${logo}" alt=""><span>Dfabrio Studio</span><span>Project portfolio</span></div>
    <p class="cover__kicker">${esc(p.discipline)}</p>
    <h1 class="cover__title">${esc(p.title)}</h1>
    <p class="cover__lede">${esc(p.description)}</p>
    <div class="cover__img"${whole ? ` style="background:${p.plate}"` : ""}>${cover ? `<img src="${cover.url}" alt=""${whole ? ' style="object-fit:contain"' : ""}>` : ""}</div>
    <div class="cover__foot"><span>Industrial design &amp; product engineering</span><span>Dfabrio Studio</span></div>
  </section>
  ${sections.join("\n")}
</body></html>`;
}

// ── Print ────────────────────────────────────────────────────────────
const only = process.argv[2];
const list = projects.filter((p) => !only || p.slug === only).map(collect);
if (!list.length) throw new Error(`No project "${only}"`);
const img = prepareImages([...new Set(list.flatMap((x) => x.images))]);

for (const item of list) {
  const html = cache + item.p.slug + ".html";
  const pdf = outDir + item.p.slug + ".pdf";
  writeFileSync(html, render(item, img));
  const started = Date.now();
  const res = spawnSync(
    CHROME,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-first-run",
      `--user-data-dir=${cache}chrome-profile`,
      "--no-pdf-header-footer",
      "--virtual-time-budget=15000",
      `--print-to-pdf=${pdf}`,
      pathToFileURL(html).href,
    ],
    { encoding: "utf8", timeout: 120000 },
  );
  // An old PDF may already be there, so check that this run really wrote it.
  // (Two runs at once share one Chrome profile and fail like this.)
  if (!existsSync(pdf) || statSync(pdf).mtimeMs < started - 2000)
    throw new Error(`Chrome did not write ${item.p.slug}.pdf:\n${res.stderr}`);
  console.log(`${item.p.slug}.pdf  ${(statSync(pdf).size / 1e6).toFixed(1)} MB`);
}
