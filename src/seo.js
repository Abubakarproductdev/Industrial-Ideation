// ─────────────────────────────────────────────────────────────────────
// SEO for every page: title, description, share image, structured data
// (JSON-LD) and a plain-HTML summary for crawlers that don't run
// JavaScript. Used in two places:
//   • tools/prerender.mjs — writes one real HTML file per page at build
//   • src/main.jsx        — keeps <head> in sync while people browse
// Plain JS only (no DOM, no JSX), so Node can import it.
// ─────────────────────────────────────────────────────────────────────
import { categoryLabel, contact, faqs, getProject, productGroups, projects, services } from "./data.js";
import { caseStudies, getCaseStudy } from "./caseStudies.js";
import { getProcessStory, processStories } from "./processStories.js";

// The live site is served from www (dfabrio.com redirects there), so every
// canonical, sitemap and share URL must use www too.
export const SITE = "https://www.dfabrio.com";
export const BRAND = "Dfabrio Studio";
const DEFAULT_IMAGE = "/og.jpg";

const abs = (path) => SITE + encodeURI(path);
// Meta descriptions: Google shows ~155 characters
const clip = (text, max = 155) => {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  return t.slice(0, t.lastIndexOf(" ", max - 1)).replace(/[,;:—-]\s*$/, "") + "…";
};
const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

const ORG_ID = `${SITE}/#organization`;
// Search-friendly name for each portfolio category (used in page titles)
const KIND = {
  manufacturing: "Manufacturing Design",
  rendering: "3D Product Rendering",
  prototype: "Product Prototype",
};
const sameAs = [contact.instagram, contact.linkedin].filter(Boolean);

const organization = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: BRAND,
  alternateName: "Dfabrio",
  url: SITE,
  logo: `${SITE}/logo.png`,
  image: `${SITE}${DEFAULT_IMAGE}`,
  email: contact.email,
  description:
    "Industrial design and engineering studio for consumer products: product design, DFM, prototyping, injection moulding support and 3D rendering.",
  knowsAbout: [
    "Industrial design",
    "Consumer product design",
    "Design for manufacturing (DFM)",
    "Injection moulding",
    "3D printing and prototyping",
    "CAD",
    "Product rendering",
    "Packaging design",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Design and engineering services",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, description: s.text },
    })),
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: contact.email,
    availableLanguage: ["English"],
  },
  ...(sameAs.length ? { sameAs } : {}),
};

const website = {
  "@type": "WebSite",
  "@id": `${SITE}/#website`,
  url: SITE,
  name: BRAND,
  publisher: { "@id": ORG_ID },
};

const breadcrumbs = (trail) => ({
  "@type": "BreadcrumbList",
  itemListElement: trail.map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: SITE + path,
  })),
});

const graph = (...nodes) => ({ "@context": "https://schema.org", "@graph": nodes });

// Plain-HTML summary placed in each pre-rendered page. The app replaces
// it as soon as JavaScript runs; crawlers without JavaScript read it.
const list = (items) => `<ul>${items.join("")}</ul>`;
const link = (href, text) => `<li><a href="${esc(href)}">${esc(text)}</a></li>`;
const navHtml = `<nav>${list([
  link("/", "Home"),
  link("/portfolio", "Portfolio"),
  link("/case-studies", "Case Studies"),
  link("/approach", "Our Approach"),
  link("/contact", "Contact"),
])}</nav>`;

const STATIC = {
  "/": {
    title: `${BRAND} — Industrial Design & Product Engineering`,
    description:
      "Dfabrio Studio designs and engineers consumer products: sketch to production-ready CAD, 3D printed prototypes, injection moulding support and 3D renders.",
    h1: BRAND,
  },
  "/portfolio": {
    title: `Portfolio — Product Design & Engineering Projects | ${BRAND}`,
    description: `${projects.length} product design projects by Dfabrio Studio, by category — plus three products shown from first sketch to production.`,
    h1: "Portfolio",
  },
  "/case-studies": {
    title: `Case Studies — From Sketch to Production | ${BRAND}`,
    description:
      "Product design case studies told end to end — client brief, sketches, 3D printed prototypes, sourced components and parts designed for injection moulding.",
    h1: "Case Studies",
  },
  "/approach": {
    title: `Our Approach — Product Design Process | ${BRAND}`,
    description:
      "How Dfabrio Studio takes a product from research and sketching to DFM-ready CAD, tested prototypes and photoreal renders your manufacturer can build from.",
    h1: "Our Approach",
  },
  "/contact": {
    title: `Contact — Start a Product Design Project | ${BRAND}`,
    description: `Tell us about the product you want to make. Email ${contact.email} for next steps and an estimate — NDA available before you share details.`,
    h1: "Start a project",
  },
};

// Returns the SEO record for a path, or null when the page doesn't exist
export function getSeo(path) {
  const base = STATIC[path];
  if (base) {
    const nodes = [website, organization];
    let body = "";
    if (path === "/") {
      body =
        `<h2>What we do</h2>${list(services.map((s) => `<li><strong>${esc(s.title)}</strong> — ${esc(s.text)}</li>`))}` +
        productGroups.map((g) => `<h2>${esc(g.label)}</h2>${list(g.items.map((p) => link(`/portfolio/${p.slug}`, p.title)))}`).join("") +
        `<h2>From sketch to production</h2>${list(processStories.map((st) => link(`/portfolio/process/${st.slug}`, st.title)))}`;
    } else if (path === "/portfolio") {
      body =
        `<h2>From sketch to production</h2>${list(processStories.map((st) => link(`/portfolio/process/${st.slug}`, st.title)))}` +
        productGroups.map((g) => `<h2>${esc(g.label)}</h2>${list(g.items.map((p) => link(`/portfolio/${p.slug}`, p.title)))}`).join("");
      nodes.push({
        "@type": "CollectionPage",
        name: "Portfolio",
        url: SITE + path,
        mainEntity: {
          "@type": "ItemList",
          itemListElement: projects.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE}/portfolio/${p.slug}`,
            name: p.title,
          })),
        },
      });
      nodes.push(breadcrumbs([["Home", "/"], ["Portfolio", path]]));
    } else if (path === "/case-studies") {
      body = list(caseStudies.map((c) => `<li><a href="/case-studies/${c.slug}">${esc(c.title)}</a> — ${esc(c.summary)}</li>`));
      nodes.push(breadcrumbs([["Home", "/"], ["Case Studies", path]]));
    } else if (path === "/contact") {
      body =
        `<p><a href="mailto:${contact.email}">${contact.email}</a></p>` +
        faqs.map((f) => `<h2>${esc(f.q)}</h2><p>${esc(f.a)}</p>`).join("");
      nodes.push({
        "@type": "ContactPage",
        name: "Contact",
        url: SITE + path,
        about: { "@id": ORG_ID },
      });
      nodes.push({
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      });
      nodes.push(breadcrumbs([["Home", "/"], ["Contact", path]]));
    } else {
      nodes.push(breadcrumbs([["Home", "/"], [base.h1, path]]));
    }
    return {
      ...base,
      path,
      image: DEFAULT_IMAGE,
      type: "website",
      intro: base.description,
      body,
      jsonLd: graph(...nodes),
    };
  }

  const sm = path.match(/^\/portfolio\/process\/([^/]+)$/);
  const st = sm && getProcessStory(decodeURIComponent(sm[1]));
  if (st) {
    const images = st.stages.flatMap((x) => x.media.map((m) => m.src)).filter((m) => !/\.(mp4|webm|mov)$/i.test(m));
    return {
      path,
      title: [`${st.title} — Sketch to Production | ${BRAND}`, `${st.title} | ${BRAND}`].find((t) => t.length <= 65) ?? `${st.title} | ${BRAND}`,
      description: clip(st.summary),
      h1: st.title,
      intro: st.summary,
      image: st.cover,
      type: "article",
      body: st.stages
        .map((x, i) => `<h2>Stage ${i + 1}: ${esc(x.label)} — ${esc(x.title)}</h2>${x.body.map((t) => `<p>${esc(t)}</p>`).join("")}`)
        .join(""),
      jsonLd: graph(
        {
          "@type": "Article",
          headline: `${st.title} — from sketch to production`,
          description: st.summary,
          url: SITE + path,
          image: images.slice(0, 6).map(abs),
          author: { "@id": ORG_ID },
          publisher: { "@id": ORG_ID },
          mainEntityOfPage: SITE + path,
        },
        organization,
        breadcrumbs([["Home", "/"], ["Portfolio", "/portfolio"], [st.title, path]]),
      ),
    };
  }

  const pm = path.match(/^\/portfolio\/([^/]+)$/);
  const p = pm && getProject(decodeURIComponent(pm[1]));
  if (p) {
    const kind = KIND[p.category] ?? categoryLabel(p.category);
    const images = p.media.filter((m) => !/\.(mp4|webm|mov)$/i.test(m)).slice(0, 6);
    return {
      path,
      // Keep titles within what Google shows (~65 characters)
      title: [`${p.title} — ${kind} | ${BRAND}`, `${p.title} | ${BRAND}`].find((t) => t.length <= 65) ?? `${p.title} | ${BRAND}`,
      description: clip(p.description),
      h1: p.title,
      intro: p.description,
      image: p.cover,
      type: "article",
      body: (p.caseStudy ?? [])
        .map((s) => `<h2>${esc(s.title)}</h2>${s.content ? `<p>${esc(s.content)}</p>` : ""}${s.list ? list(s.list.map((x) => `<li>${esc(x)}</li>`)) : ""}`)
        .join(""),
      jsonLd: graph(
        {
          "@type": "CreativeWork",
          name: p.title,
          description: p.description,
          url: SITE + path,
          image: images.map(abs),
          genre: kind,
          creator: { "@id": ORG_ID },
        },
        organization,
        breadcrumbs([["Home", "/"], ["Portfolio", "/portfolio"], [p.title, path]]),
      ),
    };
  }

  const cm = path.match(/^\/case-studies\/([^/]+)$/);
  const c = cm && getCaseStudy(decodeURIComponent(cm[1]));
  if (c) {
    return {
      path,
      title: `${c.title} — Case Study | ${BRAND}`,
      description: clip(c.summary),
      h1: c.title,
      intro: c.summary,
      image: c.cover,
      type: "article",
      body: (c.chapters ?? [])
        .map(
          (ch) =>
            `<h2>${esc(ch.title ?? "")}</h2>${(ch.body ?? []).map((t) => `<p>${esc(t)}</p>`).join("")}` +
            (ch.list ? list(ch.list.map((x) => `<li>${esc(x)}</li>`)) : ""),
        )
        .join(""),
      jsonLd: graph(
        {
          "@type": "Article",
          headline: c.title,
          description: c.summary,
          url: SITE + path,
          image: [abs(c.cover)],
          author: { "@id": ORG_ID },
          publisher: { "@id": ORG_ID },
          mainEntityOfPage: SITE + path,
        },
        organization,
        breadcrumbs([["Home", "/"], ["Case Studies", "/case-studies"], [c.title, path]]),
      ),
    };
  }
  return null;
}

// Every indexable page — used for the sitemap and pre-rendering
export const allPaths = () => [
  ...Object.keys(STATIC),
  ...processStories.map((st) => `/portfolio/process/${st.slug}`),
  ...projects.map((p) => `/portfolio/${p.slug}`),
  ...caseStudies.map((c) => `/case-studies/${c.slug}`),
];

export const NOT_FOUND = {
  title: `Page not found | ${BRAND}`,
  description: "The page you're looking for has moved or doesn't exist.",
};

export { abs, esc, navHtml };
