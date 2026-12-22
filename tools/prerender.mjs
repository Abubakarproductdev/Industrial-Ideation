// Runs after `vite build`. For every page of the site it writes a real
// HTML file (dist/portfolio.html, dist/portfolio/boat-design.html, …)
// with that page's own <title>, description, canonical URL, share tags,
// structured data and a plain-HTML summary. Vercel serves these files
// directly (cleanUrls), so search engines and link previews see the right
// content without running JavaScript. Also writes 404.html and sitemap.xml.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { BRAND, NOT_FOUND, SITE, abs, allPaths, esc, getSeo, navHtml } from "../src/seo.js";

const dist = new URL("../dist/", import.meta.url);
const template = readFileSync(new URL("index.html", dist), "utf8");
const SEO_BLOCK = /<!-- seo:[\s\S]*?<!-- \/seo -->/;
if (!SEO_BLOCK.test(template)) throw new Error("index.html is missing the <!-- seo --> block");

function head(seo) {
  const url = SITE + (seo.path === "/" ? "/" : seo.path);
  const image = abs(seo.image);
  return [
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    `<meta property="og:type" content="${seo.type}" />`,
    `<meta property="og:site_name" content="${BRAND}" />`,
    `<meta property="og:locale" content="en_GB" />`,
    `<meta property="og:title" content="${esc(seo.title)}" />`,
    `<meta property="og:description" content="${esc(seo.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:alt" content="${esc(seo.h1)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(seo.title)}" />`,
    `<meta name="twitter:description" content="${esc(seo.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<script type="application/ld+json">${JSON.stringify(seo.jsonLd).replace(/</g, "\\u003c")}</script>`,
  ].join("\n    ");
}

function page(seo) {
  const fallback =
    `<div class="seo-fallback"><header><a href="/">${BRAND}</a>${navHtml}</header>` +
    `<main><h1>${esc(seo.h1)}</h1><p>${esc(seo.intro)}</p>${seo.body}</main></div>`;
  return template
    .replace(SEO_BLOCK, head(seo))
    .replace('<div id="root"></div>', `<div id="root">${fallback}</div>`);
}

const write = (file, html) => {
  const out = fileURLToPath(new URL(file, dist));
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
};

const paths = allPaths();
const seen = new Map();
for (const path of paths) {
  const seo = getSeo(path);
  if (!seo) throw new Error(`No SEO record for ${path}`);
  if (seo.title.length > 62) console.warn(`SEO: title is ${seo.title.length} characters, Google may cut it: ${path}`);
  if (seo.description.length > 160) console.warn(`SEO: description is ${seo.description.length} characters: ${path}`);
  for (const text of [seo.title, seo.description]) {
    if (seen.has(text)) throw new Error(`SEO: ${path} and ${seen.get(text)} share the same title or description`);
    seen.set(text, path);
  }
  write(path === "/" ? "index.html" : `${path.slice(1)}.html`, page(seo));
}

// Vercel serves 404.html (with a 404 status) for any unknown URL; the app
// still boots there and shows its own "Page not found" screen.
write(
  "404.html",
  template.replace(
    SEO_BLOCK,
    `<title>${esc(NOT_FOUND.title)}</title>\n    <meta name="description" content="${esc(NOT_FOUND.description)}" />\n    <meta name="robots" content="noindex" />`,
  ),
);

const lastmod = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${paths
  .map((p) => {
    const images = (getSeo(p).images ?? []).map((m) => `<image:image><image:loc>${esc(abs(m.src))}</image:loc></image:image>`);
    return `  <url><loc>${SITE}${p === "/" ? "/" : p}</loc><lastmod>${lastmod}</lastmod>${images.join("")}</url>`;
  })
  .join("\n")}
</urlset>
`;
write("sitemap.xml", sitemap);
console.log(`prerendered ${paths.length} pages + 404.html, sitemap.xml`);
