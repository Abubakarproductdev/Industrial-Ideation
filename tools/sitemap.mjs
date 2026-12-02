// Writes public/sitemap.xml from the site data. Runs before every build
// (npm "prebuild"), so new projects and case studies are always listed.
import { writeFileSync } from "node:fs";
import { projects } from "../src/data.js";
import { caseStudies } from "../src/caseStudies.js";

const SITE = "https://dfabrio.com";
const paths = [
  "/",
  "/portfolio",
  "/case-studies",
  "/approach",
  "/contact",
  ...projects.map((p) => `/portfolio/${p.slug}`),
  ...caseStudies.map((c) => `/case-studies/${c.slug}`),
];
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${SITE}${p}</loc></url>`).join("\n")}
</urlset>
`;
writeFileSync(new URL("../public/sitemap.xml", import.meta.url), xml);
console.log(`sitemap.xml: ${paths.length} URLs`);
