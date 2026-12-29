// ─────────────────────────────────────────────────────────────────────
// SEO for every page: title, description, share image, structured data
// (JSON-LD) and a plain-HTML summary for crawlers that don't run
// JavaScript. Used in two places:
//   • tools/prerender.mjs — writes one real HTML file per page at build
//   • src/main.jsx        — keeps <head> in sync while people browse
// Plain JS only (no DOM, no JSX), so Node can import it.
// ─────────────────────────────────────────────────────────────────────
import { altFor, categoryLabel, contact, faqs, getProject, productGroups, projects } from "./data.js";
import { getService, services, servicesFor } from "./services.js";
import { caseStudies, getCaseStudy } from "./caseStudies.js";
import { getProcessStory, processStories } from "./processStories.js";

// The live site is served from www (dfabrio.com redirects there), so every
// canonical, sitemap and share URL must use www too.
export const SITE = "https://www.dfabrio.com";
export const BRAND = "Dfabrio Studio";
// Short form for page titles, so the search phrase has room (~60 characters)
const T = "Dfabrio";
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
// Search-friendly name for each portfolio category (structured data)
const KIND = {
  manufacturing: "Design for manufacturing",
  rendering: "3D product rendering",
  prototype: "Product design and prototyping",
};
// Search title and description for each project. Titles lead with what
// people type into Google, not the project's nickname. Keep titles under
// ~60 characters including " | Dfabrio", descriptions under ~155.
const PROJECT_SEO = {
  "boat-design": ["Boat Design Rendering: Leisure Boat ZD 12.8", "Photorealistic 3D boat rendering of the ZD 12.8, a closed-deck leisure boat. Exterior views, materials and lighting prepared for presentation and marketing."],
  "spam-packaging": ["Food Packaging Design and 3D Rendering", "Food packaging design with bold graphics and a practical structure, planned for die-cutting and shown in photoreal renders and a product animation."],
  greenhouse: ["Greenhouse Design and 3D Rendering", "Greenhouse concept shown in realistic 3D renders that explain natural light, heat trapping and the greenhouse effect for education and presentations."],
  "biosensor-patch": ["Biosensor Patch Design and 3D Rendering", "Biosensor patch design with a soft textile top, an adhesive base and a single fine needle, shown in photoreal 3D renders up close and at real size on an arm."],
  "joystick-mouse": ["Computer Mouse Design with Thumb Joystick", "Computer mouse design with a thumb joystick, four top buttons and a ridged scroll wheel, shown in photoreal 3D renders with the inside and an exploded view."],
  "robotic-hand": ["Robotic Hand Design and 3D Rendering", "Robotic hand design with metal finger links, pinned joints and a matt black housing, shown in photoreal 3D renders in several poses on light and dark."],
  "bicycle-design": ["Bicycle Design: Headlight and Storage", "Bicycle design project with redesigned headlights and storage compartments, shown in photoreal 3D renders with full views and close-ups of the details."],
  "autofade-trimmer": ["Hair Trimmer Design: AutoFade Prototype", "Hair trimmer design with a sensor that sets the cutting length automatically. Dual-motor mechanism, prototype plan and a housing made for injection moulding."],
  "heated-hair-brush": ["Heated Hair Brush Product Design", "Product design of a heated round hair brush with boar bristles, a walnut handle and a ceramic barrel, with drawings and a manufacturable handle."],
  "waterproof-trash-can": ["Cup-Holder Car Trash Can Design", "Design of a compact waterproof car trash can that fits a cup holder, taken from concept render to in-car mock-ups and a tested physical prototype."],
  "seat-back-car-bin": ["Hanging Car Trash Bin Design", "Design of a hanging car trash bin with a rigid liner, fabric cover and adjustable strap, shown from concept render to the finished unit."],
  "oil-massager": ["Wall-Mounted Massage Oil Sprayer Design", "Product design of a wall-mounted massage oil sprayer with brass nozzles, a built-in roller and leak-proof sealing, ready for prototyping."],
  "smart-infant-chair": ["Smart Baby Chair Design and Prototype", "Smart infant chair concept with ergonomic support, integrated sensors and a stable base, presented through product renders and a mechanism video."],
  "golf-putting-tool": ["Golf Putting Aid Design and Prototype", "Design and prototype of a golf putting training aid that improves alignment and stroke control, with engineering drawings of the core mechanism."],
  "window-clamp-arcaswiss": ["3D Printed Window Clamp for Arca-Swiss", "A compact 3D printed window clamp that takes an Arca-Swiss plate, designed for strong grip and accurate alignment when mounting a camera on glass."],
  "miswak-holder": ["Miswak Holder and Travel Case Design", "Design of a slim, hygienic miswak holder for everyday carry, with a protective body, ventilation and a clean exterior made for a pocket or bag."],
  "water-bottle-sleeves": ["Silicone Water Bottle Sleeve Design", "Water bottle sleeve designed for production: grip fit, even walls and draft for moulding in silicone or rubber, delivered with CAD and drawings."],
  "retractable-marker": ["Retractable Marker Design for Moulding", "Marker with a spring-loaded tip that retracts under pressure and helps children write lightly. Snap-fit parts designed for injection moulding."],
  "water-flosser-mold": ["Water Flosser Injection Mould Design", "Injection mould design for a water flosser housing: parting strategy, consistent wall thickness and assembly logic prepared for a tooling review."],
  "injection-molding-paintbrush": ["Paintbrush Design for Injection Moulding", "Wand-style paintbrush designed for injection moulding, with an ergonomic grip, a simple body split and rounded surfaces that reduce stress."],
  "laser-cutting-sheet-metal": ["Sheet Metal Design for Laser Cutting", "Complex sheet metal parts prepared for precision laser cutting, with clean cut paths, planned bends and fabrication cost kept under control."],
  "wooden-powerbank": ["Wooden Power Bank Design and Enclosure", "Wooden power bank design with a compact shell around standard electronics, taken from CAD and drawings to a laser-cut, finger-jointed enclosure."],
  "perfume-bottle": ["Perfume Bottle Design and Rendering", "Minimal perfume bottle design in clear amber glass with restrained metal details, shown in photoreal renders focused on material and silhouette."],
};
const CASE_SEO = {
  "heated-boar-bristle-brush": "Heated Hair Brush Design Case Study",
  "autofade-trimmer": "Hair Trimmer Design Case Study",
  "capless-marker": "Capless Marker Design Case Study",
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
    "Industrial design and product development studio for startups and consumer brands: product design, DFM, prototyping, injection moulding support, 3D rendering and packaging.",
  areaServed: "Worldwide",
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
      itemOffered: { "@type": "Service", name: s.title, description: s.text, url: `${SITE}/services/${s.slug}` },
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

const faqPage = (items) => ({
  "@type": "FAQPage",
  mainEntity: items.map(([q, a]) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
});

const graph = (...nodes) => ({ "@context": "https://schema.org", "@graph": nodes });

// Plain-HTML summary placed in each pre-rendered page. The app replaces
// it as soon as JavaScript runs; crawlers without JavaScript read it.
const list = (items) => `<ul>${items.join("")}</ul>`;
const link = (href, text) => `<li><a href="${esc(href)}">${esc(text)}</a></li>`;
const serviceLinks = (items = services) => list(items.map((s) => link(`/services/${s.slug}`, s.title)));
const navHtml = `<nav>${list([
  link("/", "Home"),
  link("/portfolio", "Portfolio"),
  link("/services", "Services"),
  link("/case-studies", "Case Studies"),
  link("/approach", "Our Approach"),
  link("/contact", "Contact"),
])}</nav>`;

const STATIC = {
  "/": {
    title: `Industrial Design & Product Development Studio | ${T}`,
    description:
      "Industrial design studio for startups and consumer brands. Product design, CAD and DFM, 3D printed prototypes, injection moulding support and 3D rendering.",
    h1: "Dfabrio: consumer product design & engineering",
  },
  "/portfolio": {
    title: `Product Design Portfolio: ${projects.length} Projects | ${T}`,
    description: `${projects.length} consumer product design projects: grooming tools, car accessories, electronics, packaging and more, with three shown from first sketch to production.`,
    h1: "Product design portfolio",
  },
  "/services": {
    title: `Product Design & Engineering Services | ${T}`,
    description:
      "Product design, engineering and DFM, prototyping, injection moulding support, 3D product rendering and packaging design, from one industrial design studio.",
    h1: "Product design and engineering services",
  },
  "/case-studies": {
    title: `Product Design Case Studies: Sketch to Tooling | ${T}`,
    description:
      "Product design case studies told end to end: client brief, sketches, 3D printed prototypes, sourced components and parts designed for injection moulding.",
    h1: "Product design case studies",
  },
  "/approach": {
    title: `Our Product Development Process, Step by Step | ${T}`,
    description:
      "How we develop a product: research and brief, sketching, CAD and design for manufacturing, 3D printed prototypes and testing, then renders and production files.",
    h1: "Our product development process",
  },
  "/contact": {
    title: `Hire an Industrial Design Studio | ${T}`,
    description: "Tell us about the product you want to make and get next steps and an estimate. NDA available before you share details. We work with clients worldwide.",
    h1: "Start a product design project",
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
        `<h2>Services</h2>${list(services.map((s) => `<li><a href="/services/${s.slug}">${esc(s.title)}</a>: ${esc(s.text)}</li>`))}` +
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
    } else if (path === "/services") {
      body = services.map((s) => `<h2><a href="/services/${s.slug}">${esc(s.title)}</a></h2><p>${esc(s.text)}</p>`).join("");
      nodes.push({
        "@type": "ItemList",
        name: "Services",
        itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.title, url: `${SITE}/services/${s.slug}` })),
      });
      nodes.push(breadcrumbs([["Home", "/"], ["Services", path]]));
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
      nodes.push(faqPage(faqs.map((f) => [f.q, f.a])));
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

  const vm = path.match(/^\/services\/([^/]+)$/);
  const v = vm && getService(decodeURIComponent(vm[1]));
  if (v) {
    const work = v.projects.map(getProject).filter(Boolean);
    return {
      path,
      title: v.seoTitle,
      description: v.seoDescription,
      h1: v.h1,
      intro: v.intro,
      image: work[0]?.cover ?? DEFAULT_IMAGE,
      type: "website",
      body:
        `<h2>What is included</h2>${v.includes.map(([t, d]) => `<h3>${esc(t)}</h3><p>${esc(d)}</p>`).join("")}` +
        `<h2>What you receive</h2>${list(v.deliverables.map((d) => `<li>${esc(d)}</li>`))}` +
        `<h2>Related work</h2>${list(work.map((p) => link(`/portfolio/${p.slug}`, p.title)))}` +
        `<h2>Questions</h2>${v.faqs.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join("")}` +
        `<h2>Other services</h2>${serviceLinks(services.filter((x) => x !== v))}` +
        `<p><a href="/contact">Start a project</a></p>`,
      jsonLd: graph(
        {
          "@type": "Service",
          "@id": `${SITE}${path}#service`,
          name: v.h1,
          serviceType: v.title,
          description: v.seoDescription,
          url: SITE + path,
          areaServed: "Worldwide",
          provider: { "@id": ORG_ID },
        },
        organization,
        faqPage(v.faqs),
        breadcrumbs([["Home", "/"], ["Services", "/services"], [v.title, path]]),
      ),
    };
  }

  const sm = path.match(/^\/portfolio\/process\/([^/]+)$/);
  const st = sm && getProcessStory(decodeURIComponent(sm[1]));
  if (st) {
    const images = st.stages.flatMap((x) => x.media.map((m) => m.src)).filter((m) => !/\.(mp4|webm|mov)$/i.test(m));
    return {
      path,
      title: `${st.title}: Sketch to Production | ${T}`,
      description: clip(st.summary),
      h1: st.title,
      intro: st.summary,
      image: st.cover,
      images: images.map((src) => ({ src, alt: `${st.title}, development stage` })),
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
    const images = [...p.media, ...(p.drawings ?? [])]
      .filter((m) => !/\.(mp4|webm|mov)$/i.test(m))
      .map((src, i) => ({ src, alt: altFor(src, p, i + 1) }));
    const [seoTitle, seoDescription] = PROJECT_SEO[p.slug] ?? [p.title, clip(p.description)];
    return {
      path,
      title: `${seoTitle} | ${T}`,
      description: seoDescription,
      h1: p.title,
      intro: p.description,
      image: p.cover,
      images,
      type: "article",
      body: images
        .map((m) => `<img src="${esc(encodeURI(m.src))}" alt="${esc(m.alt)}" loading="lazy" />`)
        .join("") + (p.caseStudy ?? [])
        .map((s) => `<h2>${esc(s.title)}</h2>${s.content ? `<p>${esc(s.content)}</p>` : ""}${s.list ? list(s.list.map((x) => `<li>${esc(x)}</li>`)) : ""}`)
        .join("") + `<h2>Services on this project</h2>${serviceLinks(servicesFor(p))}`,
      jsonLd: graph(
        {
          "@type": "CreativeWork",
          name: p.title,
          description: seoDescription,
          url: SITE + path,
          image: images.slice(0, 6).map((m) => ({ "@type": "ImageObject", contentUrl: abs(m.src), caption: m.alt })),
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
      title: `${CASE_SEO[c.slug] ?? `${c.title} Case Study`} | ${T}`,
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
  ...services.map((s) => `/services/${s.slug}`),
  ...processStories.map((st) => `/portfolio/process/${st.slug}`),
  ...projects.map((p) => `/portfolio/${p.slug}`),
  ...caseStudies.map((c) => `/case-studies/${c.slug}`),
];

export const NOT_FOUND = {
  title: `Page not found | ${BRAND}`,
  description: "The page you're looking for has moved or doesn't exist.",
};

export { abs, esc, navHtml };
