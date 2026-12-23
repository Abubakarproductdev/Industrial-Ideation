import { Portal, render } from "solid-js/web";
import {
  For,
  Match,
  Show,
  Switch,
  createEffect,
  createMemo,
  createSignal,
  on,
  onCleanup,
  onMount,
  splitProps,
} from "solid-js";
import Lenis from "@studio-freight/lenis";
import {
  altFor,
  approachSteps,
  categories,
  categoryLabel,
  categoryShort,
  contact,
  contextImages,
  faqs,
  homeRows,
  getGroup,
  getProject,
  isVideo,
  legacyRedirect,
  productGroups,
  projects,
  reviews,
} from "./data.js";
import { getService, services, servicesFor } from "./services.js";
import { caseStudies, getCaseStudy } from "./caseStudies.js";
import { getProcessStory, processStories } from "./processStories.js";
import { BRAND, NOT_FOUND, SITE, abs, getSeo } from "./seo.js";
import "./styles.css";

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

const asset = (path) => encodeURI(path);

// Studio images ship with a 1200px copy for grids; "-tall" ones are 1800px
// wide, the rest 2400px
const isTall = (path) => /-tall\.jpg$/.test(path);
const srcSet = (path) =>
  path.startsWith("/studio/")
    ? `${path.replace(/\.jpg$/, "-1200.jpg")} 1200w, ${path} ${isTall(path) ? 1800 : 2400}w`
    : undefined;

// ── Smooth scroll ─────────────────────────────────────────────────────
if ("scrollRestoration" in history) history.scrollRestoration = "manual";

const lenis = reducedMotion
  ? null
  : new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      // Measure the scroll limit live: pages render after Lenis starts and
      // change height on every route, so cached dimensions would go stale.
      __experimental__naiveDimensions: true,
    });

let lenisFrame;
const lenisTick = (time) => {
  lenis.raf(time);
  lenisFrame = requestAnimationFrame(lenisTick);
};
if (lenis) lenisFrame = requestAnimationFrame(lenisTick);

function scrollToY(y, smooth = false) {
  if (lenis) lenis.scrollTo(y, { immediate: !smooth, force: true });
  else window.scrollTo({ top: y, behavior: smooth ? "smooth" : "auto" });
}

function scrollToHash(hash) {
  const el = document.querySelector(hash);
  if (!el) return;
  // stop below the fixed header (or wherever the element's CSS asks)
  const offset = -(parseFloat(getComputedStyle(el).scrollMarginTop) || 88);
  if (lenis) lenis.scrollTo(el, { offset });
  else el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
}

function lockScroll(locked) {
  document.documentElement.classList.toggle("is-locked", locked);
  if (lenis) (locked ? lenis.stop() : lenis.start());
}

// ── Router ────────────────────────────────────────────────────────────
const normalizePath = (p) => (p.length > 1 ? p.replace(/\/+$/, "") : p);
const readLocation = () => ({
  path: normalizePath(window.location.pathname),
  search: window.location.search,
  hash: window.location.hash,
});

const [route, setRoute] = createSignal(readLocation());

function navigate(to, { replace = false } = {}) {
  const prev = route();
  history[replace ? "replaceState" : "pushState"](null, "", to);
  const next = readLocation();
  setRoute(next);
  if (next.path === prev.path && next.search === prev.search) {
    if (next.hash) scrollToHash(next.hash);
    else if (!replace) scrollToY(0, true);
  }
}

window.addEventListener("popstate", () => setRoute(readLocation()));

// Client-side navigation for a plain <a>. Use this directly when the anchor
// needs a directive (use:reveal), since directives don't work on components.
function onLinkClick(e) {
  if (
    e.defaultPrevented ||
    e.button !== 0 ||
    e.metaKey ||
    e.ctrlKey ||
    e.shiftKey ||
    e.altKey
  )
    return;
  const url = new URL(e.currentTarget.href, window.location.origin);
  if (url.origin !== window.location.origin) return;
  e.preventDefault();
  navigate(`${url.pathname}${url.search}${url.hash}`);
}

function Link(props) {
  const [local, rest] = splitProps(props, ["onClick", "children"]);
  const handle = (e) => {
    local.onClick?.(e);
    onLinkClick(e);
  };
  return (
    <a {...rest} onClick={handle}>
      {local.children}
    </a>
  );
}

// ── Scroll reveal (directive: use:reveal={delayMs}) ──────────────────
const revealObserver =
  "IntersectionObserver" in window
    ? new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-in");
              revealObserver.unobserve(entry.target);
            }
          }
        },
        { rootMargin: "0px 0px -6% 0px", threshold: 0.06 },
      )
    : null;

function reveal(el, value) {
  const delay = typeof value === "function" ? value() : 0;
  el.classList.add("reveal");
  if (typeof delay === "number") el.style.setProperty("--d", `${delay}ms`);
  if (!revealObserver || reducedMotion) {
    el.classList.add("is-in");
    return;
  }
  revealObserver.observe(el);
  onCleanup(() => revealObserver.unobserve(el));
}

// ── Icons ─────────────────────────────────────────────────────────────
function Icon(props) {
  const paths = {
    menu: (
      <>
        <path d="M3 7h18" />
        <path d="M3 12h18" />
        <path d="M3 17h18" />
      </>
    ),
    close: (
      <>
        <path d="M6 6l12 12" />
        <path d="M18 6 6 18" />
      </>
    ),
    sun: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </>
    ),
    moon: <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" />,
    download: (
      <>
        <path d="M12 4v11" />
        <path d="m7 10 5 5 5-5" />
        <path d="M5 20h14" />
      </>
    ),
    "arrow-right": (
      <>
        <path d="M4 12h16" />
        <path d="m14 6 6 6-6 6" />
      </>
    ),
    "arrow-left": (
      <>
        <path d="M20 12H4" />
        <path d="m10 6-6 6 6 6" />
      </>
    ),
    "arrow-up": (
      <>
        <path d="M12 20V4" />
        <path d="m6 10 6-6 6 6" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="1.5" />
        <path d="m3.5 6 8.5 7 8.5-7" />
      </>
    ),
    instagram: (
      <>
        <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
      </>
    ),
    linkedin: (
      <>
        <rect x="3.5" y="3.5" width="17" height="17" rx="2" />
        <path d="M8 10.5v6" />
        <path d="M8 7.6v.01" />
        <path d="M12 16.5v-3.6a2.4 2.4 0 0 1 4.8 0v3.6" />
        <path d="M12 10.5v6" />
      </>
    ),
  };
  return (
    <svg
      class={props.class}
      width={props.size ?? 20}
      height={props.size ?? 20}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      {paths[props.name]}
    </svg>
  );
}

// Dfabrio mark, built from /public/logos/png-logo.png by tools/make_logos.py:
// black bar + orange D, or a white bar on dark backgrounds (light).
function LogoMark(props) {
  return (
    <img
      class="logo-mark"
      src={props.light ? "/logos/dfabrio-mark-light.png" : "/logos/dfabrio-mark.png"}
      alt=""
      width="215"
      height="240"
    />
  );
}

const mailto = (subject = "Project enquiry") =>
  `mailto:${contact.email}?subject=${encodeURIComponent(subject)}`;

const socialLinks = () =>
  [
    contact.email && { name: "mail", label: "Email", href: `mailto:${contact.email}` },
    contact.instagram && { name: "instagram", label: "Instagram", href: contact.instagram },
    contact.linkedin && { name: "linkedin", label: "LinkedIn", href: contact.linkedin },
  ].filter(Boolean);

// ── <head> per page ───────────────────────────────────────────────────
// The built site already ships one HTML file per page with these tags
// (tools/prerender.mjs); this keeps them right while people navigate.
function setHead(selector, make, attr, value) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = make();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}
const metaTag = (key, name) => () => {
  const m = document.createElement("meta");
  m.setAttribute(key, name);
  return m;
};
function applySeo(path) {
  const seo = getSeo(path);
  const title = seo?.title ?? NOT_FOUND.title;
  const description = seo?.description ?? NOT_FOUND.description;
  const url = SITE + path;
  document.title = title;
  setHead('meta[name="description"]', metaTag("name", "description"), "content", description);
  setHead('meta[name="robots"]', metaTag("name", "robots"), "content", seo ? "index, follow, max-image-preview:large" : "noindex");
  setHead('link[rel="canonical"]', () => Object.assign(document.createElement("link"), { rel: "canonical" }), "href", url);
  for (const [k, v] of [
    ["og:title", title],
    ["og:description", description],
    ["og:url", url],
    ["og:image", abs(seo?.image ?? "/og.jpg")],
    ["og:site_name", BRAND],
  ])
    setHead(`meta[property="${k}"]`, metaTag("property", k), "content", v);
  let ld = document.head.querySelector('script[type="application/ld+json"]');
  if (seo) {
    if (!ld) {
      ld = Object.assign(document.createElement("script"), { type: "application/ld+json" });
      document.head.appendChild(ld);
    }
    ld.textContent = JSON.stringify(seo.jsonLd);
  } else ld?.remove();
}

// ── App shell ─────────────────────────────────────────────────────────
function App() {
  const [menuOpen, setMenuOpen] = createSignal(false);

  const caseSlug = createMemo(() => {
    const m = route().path.match(/^\/case-studies\/([^/]+)$/);
    return m ? decodeURIComponent(m[1]) : null;
  });
  const storySlug = createMemo(() => {
    const m = route().path.match(/^\/portfolio\/process\/([^/]+)$/);
    return m ? decodeURIComponent(m[1]) : null;
  });
  const serviceSlug = createMemo(() => {
    const m = route().path.match(/^\/services\/([^/]+)$/);
    return m ? decodeURIComponent(m[1]) : null;
  });
  const projectSlug = createMemo(() => {
    const m = route().path.match(/^\/portfolio\/([^/]+)$/);
    return m ? decodeURIComponent(m[1]) : null;
  });

  // Redirect URLs from the previous version of the site
  createEffect(() => {
    const { path, search } = route();
    const target = legacyRedirect(path, search);
    if (target) navigate(target, { replace: true });
  });

  // New page → top of page (or #hash)
  createEffect(
    on(
      () => route().path,
      () => {
        setMenuOpen(false);
        requestAnimationFrame(() => {
          const hash = route().hash;
          if (hash) scrollToHash(hash);
          else scrollToY(0);
        });
      },
      { defer: true },
    ),
  );

  createEffect(() => applySeo(route().path));

  return (
    <>
      <Header onMenu={() => setMenuOpen(true)} menuOpen={menuOpen()} />
      <Menu open={menuOpen()} onClose={() => setMenuOpen(false)} />
      <Switch fallback={<NotFound />}>
        <Match when={route().path === "/"}>
          <Home />
        </Match>
        <Match when={route().path === "/portfolio"}>
          <PortfolioPage />
        </Match>
        <Match when={storySlug()} keyed>
          {(slug) => <StoryPage slug={slug} />}
        </Match>
        <Match when={projectSlug()} keyed>
          {(slug) => <ProjectPage slug={slug} />}
        </Match>
        <Match when={route().path === "/services"}>
          <ServicesPage />
        </Match>
        {/* old project URLs under /services/ redirect; the rest are real pages */}
        <Match when={!legacyRedirect(route().path, route().search) && serviceSlug()} keyed>
          {(slug) => <ServicePage slug={slug} />}
        </Match>
        <Match when={route().path === "/case-studies"}>
          <CaseStudiesPage />
        </Match>
        <Match when={caseSlug()} keyed>
          {(slug) => <CaseStudyPage slug={slug} />}
        </Match>
        <Match when={route().path === "/approach"}>
          <ApproachPage />
        </Match>
        <Match when={route().path === "/contact"}>
          <ContactPage />
        </Match>
        <Match when={legacyRedirect(route().path, route().search)}>
          <main class="page" />
        </Match>
      </Switch>
      <Footer />
    </>
  );
}


// ── Colour theme (light / dark) ───────────────────────────────────────
// index.html sets data-theme on <html> before paint; this keeps it in sync.
const [theme, setTheme] = createSignal(
  typeof document !== "undefined" && document.documentElement.dataset.theme === "dark" ? "dark" : "light",
);
function toggleTheme() {
  const next = theme() === "dark" ? "light" : "dark";
  setTheme(next);
  document.documentElement.dataset.theme = next;
  // browser bar on phones
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "dark" ? "#000000" : "#ffffff");
  try {
    localStorage.setItem("theme", next);
  } catch {}
}

// ── Header + menu ─────────────────────────────────────────────────────
const menuItems = [
  { href: "/", label: "Home" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/services", label: "Services" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/approach", label: "Process" },
  { href: "/contact", label: "Contact" },
];
// The current page, or any page below it (/services/prototyping → Services)
const isCurrent = (href) =>
  href === "/" ? route().path === "/" : route().path === href || route().path.startsWith(`${href}/`);

// Only Chromium can bend what is behind an element; other browsers get the
// same clear tint without the bending.
const canBend =
  typeof navigator !== "undefined" && !!navigator.userAgentData?.brands?.some((b) => b.brand === "Chromium");
if (canBend) document.documentElement.classList.add("can-bend");

const BEND = 64; // strongest shift is half of this, in px

// Draws the lens for a pill of water: strong bending at the rim, a faint swell
// in the middle. Red moves the picture sideways, green moves it up and down.
function waterLens(w, h) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  const img = ctx.createImageData(w, h);
  const r = h / 2;
  const rim = r * 0.72;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const px = x + 0.5;
      const dx = px - Math.min(Math.max(px, r), w - r);
      const dy = y + 0.5 - r;
      const dist = Math.hypot(dx, dy) || 1;
      const edge = Math.max(0, 1 - Math.max(0, r - dist) / rim);
      const pull = edge * edge;
      const sx = -(dx / dist) * pull + 0.07 * Math.sin(px / 41 + dy / 13);
      const sy = -(dy / dist) * pull + 0.05 * Math.sin(px / 29);
      const i = (y * w + x) * 4;
      img.data[i] = 127.5 + 127.5 * Math.max(-1, Math.min(1, sx));
      img.data[i + 1] = 127.5 + 127.5 * Math.max(-1, Math.min(1, sy));
      img.data[i + 2] = 128;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL();
}

function Header(props) {
  let bar;
  const [lens, setLens] = createSignal(null);
  onMount(() => {
    if (!canBend) return;
    const fit = () => {
      const w = Math.round(bar.offsetWidth);
      const h = Math.round(bar.offsetHeight);
      if (w && h && (lens()?.w !== w || lens()?.h !== h)) setLens({ w, h, map: waterLens(w, h) });
    };
    const watch = new ResizeObserver(fit);
    watch.observe(bar);
    onCleanup(() => watch.disconnect());
  });

  return (
    <header class="site-header" ref={bar}>
      <Show when={lens()}>
        <svg class="site-header__lens" width="0" height="0" aria-hidden="true">
          <filter
            id="water"
            filterUnits="userSpaceOnUse"
            x="0"
            y="0"
            width={lens().w}
            height={lens().h}
            color-interpolation-filters="sRGB"
          >
            <feImage href={lens().map} x="0" y="0" width={lens().w} height={lens().h} result="lens" />
            <feDisplacementMap in="SourceGraphic" in2="lens" scale={BEND} xChannelSelector="R" yChannelSelector="G" />
            {/* half a pixel, only to smooth the jagged steps the bending leaves */}
            <feGaussianBlur stdDeviation="0.5" />
          </filter>
        </svg>
      </Show>
      <Link href="/" class="wordmark" aria-label="Dfabrio home">
        <LogoMark light={theme() === "dark"} />
        Dfabrio
      </Link>
      <nav class="site-nav" aria-label="Primary">
        <For each={menuItems.slice(1, -1)}>
          {(item) => (
            <Link
              href={item.href}
              class="site-nav__link"
              classList={{ "is-current": isCurrent(item.href) }}
              aria-current={isCurrent(item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          )}
        </For>
      </nav>
      <div class="site-header__actions">
        <button
          type="button"
          class="icon-btn icon-btn--theme"
          aria-label={theme() === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          title={theme() === "dark" ? "Light mode" : "Dark mode"}
          onClick={toggleTheme}
        >
          <Icon name={theme() === "dark" ? "sun" : "moon"} size={20} />
        </button>
        <Link href="/contact" class="btn btn--small site-header__cta">
          Start a project
        </Link>
        <button
          type="button"
          class="icon-btn icon-btn--menu"
          aria-label="Open menu"
          aria-expanded={props.menuOpen}
          aria-controls="site-menu"
          onClick={props.onMenu}
        >
          <Icon name="menu" size={22} />
        </button>
      </div>
    </header>
  );
}

function Menu(props) {
  let panel;
  let closeBtn;
  let lastFocus;

  createEffect(
    on(
      () => props.open,
      (open) => {
        lockScroll(open);
        if (open) {
          lastFocus = document.activeElement;
          requestAnimationFrame(() => closeBtn?.focus());
        } else if (lastFocus) {
          lastFocus.focus?.();
          lastFocus = null;
        }
      },
      { defer: true },
    ),
  );

  const onKey = (e) => {
    if (!props.open) return;
    if (e.key === "Escape") props.onClose();
    if (e.key === "Tab") {
      const focusables = panel.querySelectorAll("a, button");
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };
  onMount(() => window.addEventListener("keydown", onKey));
  onCleanup(() => window.removeEventListener("keydown", onKey));

  return (
    <div
      id="site-menu"
      ref={panel}
      class="menu"
      classList={{ "is-open": props.open }}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      aria-hidden={!props.open}
      inert={!props.open ? true : undefined}
    >
      <div class="menu__bar">
        <Link href="/" class="wordmark wordmark--light" onClick={props.onClose}>
          <LogoMark light />
          Dfabrio
        </Link>
        <button
          ref={closeBtn}
          type="button"
          class="icon-btn icon-btn--light"
          aria-label="Close menu"
          onClick={props.onClose}
        >
          <Icon name="close" size={22} />
        </button>
      </div>
      <nav class="menu__nav" aria-label="Menu">
        <For each={menuItems}>
          {(item, i) => (
            <Link
              href={item.href}
              class="menu__link"
              classList={{ "is-current": isCurrent(item.href) }}
              style={{ "--i": i() }}
              onClick={props.onClose}
            >
              <span class="menu__num">0{i() + 1}</span>
              {item.label}
            </Link>
          )}
        </For>
      </nav>
      <div class="menu__foot">
        <span>Industrial design &amp; engineering studio</span>
        <Show when={socialLinks().length}>
          <div class="social">
            <For each={socialLinks()}>
              {(s) => (
                <a href={s.href} aria-label={s.label} target={s.name === "mail" ? undefined : "_blank"} rel="noreferrer">
                  <Icon name={s.name} size={18} />
                </a>
              )}
            </For>
          </div>
        </Show>
      </div>
    </div>
  );
}

// ── Home ──────────────────────────────────────────────────────────────
// Every product, grouped by category, in the original tile grid; then the
// sketch-to-production stories.
function Home() {
  return (
    <main class="route">
      <div class="sheet">
        <TitleSection />
        <section class="work work--home" id="work">
          <div class="work__bleed">
            <div class="work__bar">
              <h2 class="h2">Selected work</h2>
              <Link href="/portfolio" class="work__all">
                All projects <span class="work__count">{projects.length}</span>
                <Icon name="arrow-right" size={14} />
              </Link>
            </div>
            <HomeRows />
          </div>
        </section>
        <Services />
        <ProcessBand />
        <About />
        <Reviews />
        <ContactCta />
      </div>
    </main>
  );
}

function TitleSection() {
  return (
    <section class="hero">
      <h1 class="hero__title">
        <span class="hero__name">
          D<span class="hero__mark">fab</span>rio
        </span>{" "}
        <span class="hero__tag">Consumer product design &amp; engineering</span>
      </h1>
      <p class="hero__lede">
        Dfabrio is a product design and engineering studio for startups and consumer brands. We take products from{" "}
        <strong>first sketch</strong> to <strong>working prototype</strong> and{" "}
        <strong>production-ready files</strong>.
      </p>
      <div class="btn-row hero__actions">
        <Link href="/contact" class="btn">
          Start a project
        </Link>
        <Link href="/portfolio" class="btn btn--line">
          See our work
        </Link>
      </div>
    </section>
  );
}

function About() {
  return (
    <section class="section about" id="about">
      <div class="about__body">
        <h2 class="h2" use:reveal>
          About Dfabrio Studio
        </h2>
        <p use:reveal={60}>
          Dfabrio Studio is an industrial design and engineering studio
          specialising in innovative, functional product design. With a portfolio
          that runs from moulded consumer goods to luxury boats, we combine
          creativity with technical expertise to deliver products that can
          actually be made.
        </p>
        <p use:reveal={120}>
          Our team is passionate about solving complex problems through
          thoughtful design. We work closely with our clients — from first sketch
          to production-ready CAD, prototypes and photoreal renders — to
          understand their needs and bring their vision to life.
        </p>
        <div use:reveal={180}>
          <Link href="/approach" class="link-under">
            Learn about our approach <Icon name="arrow-right" size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function ServiceCards(props) {
  return (
    <ol class="services__grid">
      <For each={props.items ?? services}>
        {(s, i) => (
          <li use:reveal={(i() % 3) * 80}>
            <a href={`/services/${s.slug}`} class="service" onClick={onLinkClick}>
              <span class="service__n">{pad2(services.indexOf(s) + 1)}</span>
              <h3 class="service__title">{s.title}</h3>
              <p>{s.text}</p>
              <Icon name="arrow-right" size={18} class="service__arrow" />
            </a>
          </li>
        )}
      </For>
    </ol>
  );
}

function Services() {
  return (
    <section class="band services" id="services">
      <div class="section__head">
        <h2 class="h2" use:reveal>
          Product design and engineering services
        </h2>
        <p class="muted" use:reveal={80}>
          One studio from first sketch to factory floor.
        </p>
      </div>
      <ServiceCards />
    </section>
  );
}

// ── Services: overview and one page per service ───────────────────────
function ServicesPage() {
  return (
    <main class="page route">
      <section class="page-head">
        <h1 class="h1" use:reveal>
          Product design and engineering services
        </h1>
        <p class="lede" use:reveal={80}>
          Use us for the whole journey or for the one stage you need help with. Every service is planned around the
          same goal: a product that can be manufactured.
        </p>
      </section>
      <section class="section section--tight">
        <ServiceCards />
      </section>
      <ContactCta />
    </main>
  );
}

function ServicePage(props) {
  const s = getService(props.slug);
  if (!s) return <NotFound />;
  const work = s.projects.map(getProject).filter(Boolean);
  const study = s.caseStudy && getCaseStudy(s.caseStudy);
  return (
    <main class="page route service-page">
      <section class="page-head">
        <a href="/services" class="back" onClick={onLinkClick} use:reveal>
          <Icon name="arrow-left" size={16} /> Services
        </a>
        <h1 class="h1" use:reveal={40}>
          {s.h1}
        </h1>
        <p class="lede" use:reveal={80}>
          {s.intro}
        </p>
        <div class="btn-row" use:reveal={120}>
          <Link href="/contact" class="btn">
            Start a project
          </Link>
          <Link href="/portfolio" class="btn btn--line">
            See our work
          </Link>
        </div>
      </section>

      <section class="section section--tight service-page__work" aria-label="Related work">
        <div class="cards">
          <For each={work}>{(p, i) => <Card project={p} eager delay={i() * 60} />}</For>
        </div>
      </section>

      <section class="band">
        <div class="section__head">
          <h2 class="h2" use:reveal>
            What is included
          </h2>
        </div>
        <ul class="includes">
          <For each={s.includes}>
            {([title, text], i) => (
              <li class="includes__item" use:reveal={(i() % 2) * 80}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            )}
          </For>
        </ul>
      </section>

      <section class="section contact__grid">
        <div use:reveal>
          <h2 class="h2">What you receive</h2>
          <ul class="ticks">
            <For each={s.deliverables}>{(d) => <li>{d}</li>}</For>
          </ul>
          <Show when={study}>
            <Link href={`/case-studies/${study.slug}`} class="link-under">
              Read the {study.title} case study <Icon name="arrow-right" size={16} />
            </Link>
          </Show>
        </div>
        <div use:reveal={100}>
          <h2 class="h2">Questions</h2>
          <div class="faq">
            <For each={s.faqs}>
              {([q, a]) => (
                <details class="faq__item">
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              )}
            </For>
          </div>
        </div>
      </section>

      <section class="section section--flush">
        <div class="section__head">
          <h2 class="h2" use:reveal>
            Other services
          </h2>
        </div>
        <ServiceCards items={services.filter((x) => x !== s)} />
      </section>
      <ContactCta />
    </main>
  );
}

// Renders only when real reviews have been added in data.js
function Reviews() {
  return (
    <Show when={reviews.length}>
      <section class="section reviews" id="reviews">
        <div class="section__head">
          <h2 class="h2" use:reveal>
            What clients say
          </h2>
        </div>
        <div class="reviews__grid">
          <For each={reviews}>
            {(r, i) => (
              <figure class="review" use:reveal={(i() % 3) * 80}>
                <blockquote>
                  <p>“{r.quote}”</p>
                </blockquote>
                <figcaption>
                  <strong>{r.name}</strong>
                  <Show when={r.role || r.source}>
                    <span>{[r.role, r.source].filter(Boolean).join(" · ")}</span>
                  </Show>
                </figcaption>
              </figure>
            )}
          </For>
        </div>
      </section>
    </Show>
  );
}

function ContactCta() {
  return (
    <section class="cta-panel" id="contact">
      <h2 class="cta-panel__title" use:reveal>
        Have a product in mind? Let's make it.
      </h2>
      <p use:reveal={60}>
        Tell us where you are now, even if it is only a sketch. We reply with next steps and an estimate.
      </p>
      <div class="btn-row" use:reveal={120}>
        <a href={mailto()} class="btn btn--ink">
          {contact.email}
        </a>
        <Link href="/contact" class="btn btn--line-ink">
          How we start a project
        </Link>
      </div>
    </section>
  );
}

function ContactPage() {
  return (
    <main class="page route contact">
      <section class="page-head">
        <h1 class="h1" use:reveal>
          Start a product design project
        </h1>
        <p class="lede" use:reveal={80}>
          Tell us about the product you want to make. Whether it's a sketch on a
          napkin or a prototype that needs to be ready for production, we'll
          reply with next steps and an estimate.
        </p>
        <a href={mailto()} class="cta__link cta__link--email contact__email" use:reveal={140}>
          {contact.email} <Icon name="arrow-right" size={40} />
        </a>
      </section>

      <section class="section contact__grid">
        <div use:reveal>
          <h2 class="h2">How it works</h2>
          <ol class="contact__steps">
            <li>
              <strong>Send a brief</strong>
              <span>Email us what the product is, who it's for and where you are now.</span>
            </li>
            <li>
              <strong>Intro call</strong>
              <span>We talk through goals, budget, timeline and how it will be manufactured.</span>
            </li>
            <li>
              <strong>Proposal</strong>
              <span>You receive a clear scope, deliverables and a fixed quote before any work starts.</span>
            </li>
            <li>
              <strong>Design & deliver</strong>
              <span>Regular design reviews until you have production-ready files in hand.</span>
            </li>
          </ol>
        </div>
        <div use:reveal={100}>
          <h2 class="h2">Questions</h2>
          <div class="faq">
            <For each={faqs}>
              {(f) => (
                <details class="faq__item">
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              )}
            </For>
          </div>
        </div>
      </section>
    </main>
  );
}

// ── Small helpers ─────────────────────────────────────────────────────
// Plays a muted looping video only while it is on screen (use:playInView)
function playInView(el) {
  if (!("IntersectionObserver" in window) || reducedMotion) return;
  const io = new IntersectionObserver(
    ([e]) => (e.isIntersecting ? el.play().catch(() => {}) : el.pause()),
    { threshold: 0.25 },
  );
  io.observe(el);
  onCleanup(() => io.disconnect());
}

// ── Masonry (gap-free columns) ────────────────────────────────────────
function useMedia(query) {
  const mq = window.matchMedia(query);
  const [matches, setMatches] = createSignal(mq.matches);
  const onChange = (e) => setMatches(e.matches);
  mq.addEventListener("change", onChange);
  onCleanup(() => mq.removeEventListener("change", onChange));
  return matches;
}

// Tile proportions follow each image's real shape (clamped a little so very
// wide or tall images still sit well in a column).
const tileAR = (p) => Math.min(2, Math.max(0.66, p.ar ?? 1));

// Items go into the currently shortest column, so columns stay balanced.
// Columns stretch to equal height in CSS; to close the leftover space, tiles
// with an even studio backdrop ("plate") grow — adding backdrop around the
// product, never zooming in. A column with none of those lets its last tile
// grow instead (a small crop) so there are still no white gaps.
function Masonry(props) {
  const columns = createMemo(() => {
    const cols = Array.from({ length: props.cols }, () => ({ h: 0, items: [] }));
    const place = (item) => {
      const target = cols.reduce((a, b) => (b.h < a.h - 1e-6 ? b : a));
      target.items.push(item);
      target.h += 1 / tileAR(item.project);
    };
    const all = props.items.map((project, i) => ({ project, i, stretch: !!project.plate }));
    // photo tiles first, then the stretchable ones top up the shortest
    // columns — so (almost) every column has one to absorb the slack
    all.filter((it) => !it.stretch).forEach(place);
    all.filter((it) => it.stretch).forEach(place);
    for (const col of cols) {
      col.items.sort((a, b) => a.i - b.i); // keep reading order within a column
      // a "fixed" tile is never cropped; its column just ends with a gap
      const last = col.items.at(-1);
      if (last && !col.items.some((it) => it.stretch) && !props.fixed?.has(last.project.slug))
        last.cropGrow = true;
    }
    return cols;
  });
  return (
    <div class="masonry" style={{ "--cols": props.cols }}>
      <For each={columns()}>
        {(col, c) => (
          <div class="masonry__col">
            <For each={col.items}>
              {(item, r) => (
                <Tile
                  project={item.project}
                  class={item.stretch ? "is-stretch" : item.cropGrow ? "is-crop-grow" : ""}
                  eager={item.i < (props.eagerCount ?? 0)}
                  delay={c() * 70 + r() * 20}
                  sizes={props.sizes}
                />
              )}
            </For>
          </div>
        )}
      </For>
    </div>
  );
}

// ── Work tile (shared by Featured Work and Portfolio) ────────────────
function Tile(props) {
  const p = props.project;
  let text;
  // Long tags scroll sideways on hover instead of being cut off
  const measure = () => {
    const over = text.scrollWidth - text.clientWidth;
    text.classList.toggle("is-overflow", over > 0);
    text.style.setProperty("--shift", `${-(over + 6)}px`);
  };
  return (
    <a
      href={`/portfolio/${p.slug}`}
      class="tile"
      aria-label={`${p.title} — ${p.discipline}`}
      // classList (not class) so the reveal directive's classes survive
      classList={{ [props.class ?? ""]: !!props.class, "tile--dark": p.tone === "dark" }}
      style={{ "--ar": props.ar ?? tileAR(p) }}
      onClick={onLinkClick}
      onMouseEnter={measure}
      use:reveal={props.delay ?? 0}
    >
      <div class="tile__media" style={p.plate ? { "background-color": p.plate } : undefined}>
        <img
          classList={{ "is-contain": p.fit === "contain" }}
          srcset={srcSet(p.cover)}
          sizes={props.sizes ?? "(max-width: 799px) 100vw, 50vw"}
          src={asset(p.cover)}
          alt={altFor(p.cover, p)}
          loading={props.eager ? "eager" : "lazy"}
          decoding="async"
          style={p.focus ? { "object-position": p.focus } : undefined}
        />
      </div>
      <div class="tile__ui">
        <span class="chip">
          <span class="chip__text" ref={text}>
            <span class="chip__track">
              <span>{categoryShort(p.category)}</span>
              <span class="chip__dot" aria-hidden="true">
                ·
              </span>
              <span>{p.title}</span>
            </span>
          </span>
          <Icon name="arrow-right" size={12} class="chip__arrow" />
        </span>
        <span class="tile__meta">{p.discipline}</span>
      </div>
    </a>
  );
}

// ── Product cards (home + portfolio) ──────────────────────────────────
// Every card is the same tall 3:4 frame with no text around it; the name
// shows on hover. Products on an even studio backdrop are shown whole on
// that colour; wide photos are shown whole over a soft blurred copy; the
// rest fill the frame.
const cardFit = (p) => (p.card ? "cover" : p.plate ? "plate" : p.ar > 1.35 ? "blur" : "cover");
const smallSrc = (path) => (path.startsWith("/studio/") ? path.replace(/\.jpg$/, "-1200.jpg") : path);

function Card(props) {
  const p = props.project;
  const fit = cardFit(p);
  const image = p.card ?? p.cover;
  return (
    <a
      href={`/portfolio/${p.slug}`}
      class="card"
      classList={{ [`card--${fit}`]: true }}
      aria-label={p.title}
      onClick={onLinkClick}
      use:reveal={props.delay ?? 0}
    >
      <div class="card__media" style={fit === "plate" ? { "background-color": p.plate } : undefined}>
        <Show when={fit === "blur"}>
          <img class="card__backdrop" src={asset(smallSrc(p.cover))} alt="" aria-hidden="true" loading="lazy" decoding="async" />
        </Show>
        <img
          class="card__img"
          srcset={srcSet(image)}
          sizes="(max-width: 720px) 50vw, (max-width: 1400px) 33vw, 460px"
          src={asset(image)}
          alt={altFor(image, p)}
          loading={props.eager ? "eager" : "lazy"}
          decoding="async"
          style={p.focus ? { "object-position": p.focus } : undefined}
        />
        <span class="card__name">{p.title}</span>
      </div>
    </a>
  );
}

// Home: hand-picked rows across the full page width. In a row every tile
// has the same height and a width that follows its proportion.
function HomeRows() {
  const pick = (it) => {
    const p = projects.find((x) => x.slug === it.slug);
    return p && { p, ar: it.ar ?? tileAR(p) };
  };
  // { stack: [...] } = tiles one above the other at a shared width. Its
  // overall proportion is 1 / (sum of 1/ar) so it lines up with the row.
  const rows = homeRows.map((row) =>
    row
      .map((it) => {
        if (!it.stack) return pick(it);
        const items = it.stack.map(pick).filter(Boolean);
        return { items, ar: 1 / items.reduce((n, x) => n + 1 / x.ar, 0) };
      })
      .filter(Boolean),
  );
  const tile = (it, r, i, sizes) => (
    <Tile project={it.p} ar={it.ar} class="home-row__tile" eager={r === 0} delay={i * 80} sizes={sizes} />
  );
  return (
    <div class="home-rows">
      <For each={rows}>
        {(row, r) => {
          const sizes =
            row.length === 1 ? "100vw" : row.length === 2 ? "(max-width: 799px) 100vw, 70vw" : "(max-width: 799px) 100vw, 40vw";
          const stacked = row.some((it) => it.items);
          return (
            <div class="home-row" classList={{ "home-row--stacked": stacked }}>
              <For each={row}>
                {(it, i) =>
                  it.items ? (
                    <div class="home-row__stack" style={{ "--ar": it.ar }}>
                      <For each={it.items}>{(s, j) => tile(s, r(), i() + j(), sizes)}</For>
                    </div>
                  ) : (
                    tile(it, r(), i(), sizes)
                  )
                }
              </For>
            </div>
          );
        }}
      </For>
    </div>
  );
}

// Portfolio: one category as uniform cards; `filter` = search/filters
function CategorySection(props) {
  const g = props.group;
  const items = createMemo(() => (props.filter ? g.items.filter(props.filter) : g.items));
  return (
    <section class="group" id={props.anchor ? g.id : undefined} aria-labelledby={`g-${g.id}`}>
      <h3 class="group__label" id={`g-${g.id}`} use:reveal>
        {g.label}
      </h3>
      <div class="cards">
        <For each={items()}>
          {(p, i) => <Card project={p} eager={props.eager && i() < 3} delay={(i() % 4) * 60} />}
        </For>
      </div>
    </section>
  );
}

// ── Sketch to production: overview band (home + portfolio) ───────────
// One row per product: a film strip of its stages, first file → last.
function ProcessBand() {
  return (
    <section class="process-band" id="process" aria-labelledby="process-title">
      <div class="wrap">
        <div class="process-band__head" use:reveal>
          <p class="process-band__kicker">From sketch to production</p>
          <h2 class="process-band__title" id="process-title">
            Every stage, start to finish.
          </h2>
          <p class="process-band__lede">
            Three products shown with the real working files — CAD sketches and drawings, prototype footage
            and the finished units.
          </p>
        </div>
        <ol class="process-band__list">
          <For each={processStories}>
            {(s, i) => (
              <li use:reveal={i() * 90}>
                <a href={`/portfolio/process/${s.slug}`} class="story-card" onClick={onLinkClick}>
                  <div class="story-card__body">
                    <span class="story-card__num">{pad2(i() + 1)}</span>
                    <div>
                      <h3 class="story-card__title">{s.title}</h3>
                      <p class="story-card__meta">
                        {s.kicker} · {s.year} · {s.stages.length} stages
                      </p>
                    </div>
                    <span class="story-card__cta">
                      View the process <Icon name="arrow-right" size={16} />
                    </span>
                  </div>
                  <div class="story-card__strip">
                    <For each={s.strip}>
                      {(f, j) => (
                        <figure class="story-card__frame">
                          <img src={asset(f.src)} alt="" loading="lazy" decoding="async" />
                          <figcaption>
                            <span>{pad2(j() + 1)}</span> {f.label}
                          </figcaption>
                        </figure>
                      )}
                    </For>
                  </div>
                </a>
              </li>
            )}
          </For>
        </ol>
      </div>
    </section>
  );
}

// ── Portfolio ─────────────────────────────────────────────────────────
function PortfolioPage() {
  const [query, setQuery] = createSignal("");
  const params = createMemo(() => new URLSearchParams(route().search));
  const active = createMemo(() => (getGroup(params().get("group")) ? params().get("group") : "all"));
  // Older links filter by discipline (?category=manufacturing); still honoured
  const discipline = createMemo(() => {
    const c = params().get("category");
    return categories.some((x) => x.id === c) ? c : null;
  });

  const matches = (p) => {
    const q = query().trim().toLowerCase();
    return (
      (!discipline() || p.category === discipline()) &&
      (!q ||
        [p.title, p.discipline, p.tag, categoryLabel(p.category), getGroup(p.group)?.label, p.description]
          .join(" ")
          .toLowerCase()
          .includes(q))
    );
  };
  const visible = createMemo(() =>
    productGroups.filter((g) => (active() === "all" || g.id === active()) && g.items.some(matches)),
  );

  const tabs = [
    { id: "all", label: "All", count: projects.length },
    ...productGroups.map((g) => ({ id: g.id, label: g.short, count: g.items.length })),
  ];
  const select = (id) => navigate(id === "all" ? "/portfolio" : `/portfolio?group=${id}`, { replace: true });
  const clearDiscipline = () => select(active());

  const placeholder = () => (active() === "all" ? "Search projects" : `Search ${getGroup(active()).short}`);

  return (
    <main class="page route portfolio">
      <header class="portfolio__head wrap">
        <h1 class="portfolio__title" use:reveal>
          Product design portfolio
        </h1>
        <p class="portfolio__lede" use:reveal={60}>
          {projects.length} consumer products, from grooming tools and car accessories to packaging, with three shown
          from first sketch to finished product.
        </p>
      </header>

      <div class="wrap" id="work">
        <div class="controls">
          <div class="seg" role="tablist" aria-label="Filter by category">
            <For each={tabs}>
              {(t) => (
                <button
                  type="button"
                  role="tab"
                  aria-selected={active() === t.id}
                  class="seg__btn"
                  classList={{ "is-active": active() === t.id }}
                  onClick={() => select(t.id)}
                >
                  <span>{t.label}</span>
                  <span class="seg__count">{t.count}</span>
                </button>
              )}
            </For>
          </div>
          <label class="search">
            <span class="sr-only">Search projects</span>
            <input
              type="search"
              placeholder={placeholder()}
              value={query()}
              onInput={(e) => setQuery(e.currentTarget.value)}
            />
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m20 20-4.8-4.8" />
            </svg>
          </label>
        </div>

        <Show when={discipline()}>
          <p class="filter-note">
            Showing {categoryLabel(discipline())} work only.{" "}
            <button type="button" class="link-under" onClick={clearDiscipline}>
              Show everything
            </button>
          </p>
        </Show>

        <Show
          when={visible().length}
          fallback={
            <div class="empty">
              <p>No projects match “{query()}”.</p>
              <button type="button" class="link-under" onClick={() => setQuery("")}>
                Clear search
              </button>
            </div>
          }
        >
          <For each={visible()}>
            {(g) => (
              <CategorySection
                group={g}
                index={productGroups.indexOf(g)}
                filter={matches}
                anchor
                eager={g === visible()[0]}
              />
            )}
          </For>
        </Show>
      </div>

      <ProcessBand />
    </main>
  );
}

// ── Project detail ────────────────────────────────────────────────────
// Portfolio PDF for one project (made by tools/make-pdfs.mjs → public/pdf)
function PdfButton(props) {
  const p = getProject(props.slug);
  return (
    <Show when={p}>
      <a
        href={`/pdf/${p.slug}.pdf`}
        download={`Dfabrio Studio - ${p.title}.pdf`}
        class="pdf-btn"
        title={`Download the ${p.title} portfolio as a PDF`}
      >
        <Icon name="download" size={16} /> Download PDF
      </a>
    </Show>
  );
}

function ProjectPage(props) {
  const project = getProject(props.slug);
  if (!project) return <NotFound />;

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  const gallery = project.media.filter((m) => m !== project.cover);
  const viewable = [project.cover, ...gallery, ...(project.drawings ?? [])].filter(
    (m) => !isVideo(m),
  );
  const [lightbox, setLightbox] = createSignal(-1);
  const open = (src) => setLightbox(viewable.indexOf(src));
  const story = project.story ? getProcessStory(project.story) : null;
  // Landscape images span the page; portraits sit two or three to a row.
  // Older galleries (no "-tall" files) keep their one wide, two small rhythm.
  const talls = gallery.filter(isTall).length;
  const galleryClass = (src, i) => ({
    "is-wide": talls ? !isTall(src) : i % 3 === 0,
    "is-third": isTall(src) && talls === 3,
  });

  return (
    <main class="page route project">
      <header class="project__head">
        <div class="page-bar" use:reveal>
          <a href={`/portfolio?group=${project.group}`} class="back" onClick={onLinkClick}>
            <Icon name="arrow-left" size={16} /> {getGroup(project.group)?.label ?? "Portfolio"}
          </a>
          <PdfButton slug={project.slug} />
        </div>
        <h1 class="project__title" use:reveal={60}>
          {project.title}
        </h1>
        <p class="project__lede" use:reveal={120}>
          {project.description}
        </p>
      </header>

      <figure class="project__cover" use:reveal>
        <button type="button" class="zoom" onClick={() => open(project.cover)} aria-label="View image full screen">
          <img
            srcset={srcSet(project.cover)}
            sizes="(max-width: 1440px) 100vw, 1440px"
            src={asset(project.cover)}
            alt={altFor(project.cover, project)}
            fetchpriority="high"
            decoding="async"
          />
        </button>
      </figure>

      <section class="case">
        <h2 class="case__label" use:reveal>
          Case study
        </h2>
        <dl class="case__list">
          <For each={project.caseStudy}>
            {(row) => (
              <div class="case__row" use:reveal>
                <dt>{row.title}</dt>
                <dd>
                  <Show when={row.list} fallback={<p>{row.content}</p>}>
                    <ul>
                      <For each={row.list}>{(li) => <li>{li}</li>}</For>
                    </ul>
                  </Show>
                </dd>
              </div>
            )}
          </For>
        </dl>
      </section>

      <Show when={story}>
        <Link href={`/portfolio/process/${story.slug}`} class="story-link wrap">
          <span class="story-link__strip" aria-hidden="true">
            <For each={story.strip}>{(f) => <img src={asset(f.src)} alt="" loading="lazy" decoding="async" />}</For>
          </span>
          <span class="story-link__text">
            <span class="story-link__kicker">From sketch to production</span>
            <span class="story-link__title">
              See all {story.stages.length} stages <Icon name="arrow-right" size={18} />
            </span>
          </span>
        </Link>
      </Show>

      <Show when={gallery.length}>
        <section class="gallery">
          <For each={gallery}>
            {(src, i) => (
              <figure class="gallery__item" classList={galleryClass(src, i())} use:reveal={(i() % 2) * 80}>
                <Show
                  when={isVideo(src)}
                  fallback={
                    <button type="button" class="zoom" onClick={() => open(src)} aria-label="View image full screen">
                      <img
                        srcset={srcSet(src)}
                        sizes={isTall(src) ? "(max-width: 720px) 100vw, 50vw" : "(max-width: 1440px) 100vw, 1440px"}
                        src={asset(src)}
                        alt={altFor(src, project, i() + 2)}
                        loading="lazy"
                        decoding="async"
                      />
                    </button>
                  }
                >
                  <video src={asset(src)} autoplay muted loop playsinline preload="metadata" use:playInView />
                </Show>
              </figure>
            )}
          </For>
        </section>
      </Show>

      <Show when={project.drawings?.length}>
        <section class="drawings">
          <h2 class="case__label" use:reveal>
            Drawings
          </h2>
          <For each={project.drawings}>
            {(src) => (
              <figure class="drawings__item" use:reveal>
                <button type="button" class="zoom" onClick={() => open(src)} aria-label="View drawing full screen">
                  <img src={asset(src)} alt={`${project.title} — technical drawing`} loading="lazy" decoding="async" />
                </button>
              </figure>
            )}
          </For>
        </section>
      </Show>

      <section class="section project__services">
        <h2 class="case__label" use:reveal>
          Services on this project
        </h2>
        <div class="pills" use:reveal={60}>
          <For each={servicesFor(project)}>
            {(s) => (
              <Link href={`/services/${s.slug}`} class="btn btn--line">
                {s.title}
              </Link>
            )}
          </For>
        </div>
      </section>

      <Link href={`/portfolio/${next.slug}`} class="next">
        <span class="next__label">Next project</span>
        <span class="next__title">
          {next.title} <Icon name="arrow-right" size={28} />
        </span>
      </Link>

      <Lightbox images={viewable} index={lightbox()} setIndex={setLightbox} title={project.title} />
    </main>
  );
}

// ── Sketch to production: one product, stage by stage ────────────────
function StoryPage(props) {
  const story = getProcessStory(props.slug);
  if (!story) return <NotFound />;

  const index = processStories.indexOf(story);
  const next = processStories[(index + 1) % processStories.length];
  const project = getProject(story.project);
  const total = story.stages.length;

  const images = story.stages.flatMap((st) => st.media.filter((m) => !isVideo(m.src)).map((m) => m.src));
  const [lightbox, setLightbox] = createSignal(-1);
  const open = (src) => setLightbox(images.indexOf(src));

  // Stage currently in the middle of the screen drives the progress path
  const [active, setActive] = createSignal(0);
  const stageEls = [];
  onMount(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number(e.target.dataset.i));
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    stageEls.forEach((el) => el && io.observe(el));
    onCleanup(() => io.disconnect());
  });
  const go = (id) => (e) => {
    e.preventDefault();
    scrollToHash(`#${id}`);
  };

  // Media layout: portraits sit side by side, a lone landscape spans the
  // column, and with an odd number of landscapes the first one spans.
  const span = (st, m, j) => {
    if (m.wide) return true;
    if (m.portrait) return false;
    const land = st.media.filter((x) => !x.portrait);
    return land.length === 1 ? st.media.length === 1 : land.length % 2 === 1 && land[0] === m && j === 0;
  };

  return (
    <main class="page route story">
      <header class="story__head wrap">
        <div class="page-bar" use:reveal>
          <a href="/portfolio#process" class="back" onClick={onLinkClick}>
            <Icon name="arrow-left" size={16} /> Sketch to production
          </a>
          <PdfButton slug={story.project} />
        </div>
        <p class="story__kicker" use:reveal={40}>
          {pad2(index + 1)} / {pad2(processStories.length)} · {story.kicker} · {story.year}
        </p>
        <h1 class="story__title" use:reveal={80}>
          {story.title}
        </h1>
        <p class="story__lede" use:reveal={120}>
          {story.summary}
        </p>
      </header>

      <Show when={story.compare}>
        <section class="compare wrap" aria-label="Where it started and where it ended">
          <figure class="compare__side" use:reveal>
            <img src={asset(story.compare.before.src)} alt={`${story.title} — ${story.compare.before.label}`} decoding="async" />
            <figcaption>
              <span>Start</span> {story.compare.before.label}
            </figcaption>
          </figure>
          <span class="compare__arrow" aria-hidden="true">
            <span class="compare__steps">{total} stages</span>
            <Icon name="arrow-right" size={28} />
          </span>
          <figure class="compare__side" use:reveal={100}>
            <img src={asset(story.compare.after.src)} alt={`${story.title} — ${story.compare.after.label}`} decoding="async" />
            <figcaption>
              <span>Finish</span> {story.compare.after.label}
            </figcaption>
          </figure>
        </section>
      </Show>

      <nav class="story__path" aria-label="Stages" style={{ "--progress": (active() + 1) / total }}>
        <ol class="wrap">
          <For each={story.stages}>
            {(st, i) => (
              <li classList={{ "is-done": i() < active(), "is-active": i() === active() }}>
                <a href={`#${st.id}`} onClick={go(st.id)} aria-current={i() === active() ? "step" : undefined}>
                  <span class="story__path-num">{pad2(i() + 1)}</span>
                  <span class="story__path-label">{st.label}</span>
                </a>
              </li>
            )}
          </For>
        </ol>
      </nav>

      <div class="story__stages wrap">
        <For each={story.stages}>
          {(st, i) => (
            <section class="stage" id={st.id} data-i={i()} ref={(el) => (stageEls[i()] = el)}>
              <div class="stage__text" use:reveal>
                <span class="stage__num">
                  Stage {pad2(i() + 1)} <span aria-hidden="true">—</span> {st.label}
                </span>
                <h2 class="stage__title">{st.title}</h2>
                <For each={st.body}>{(t) => <p>{t}</p>}</For>
              </div>
              <div
                class="stage__media"
                classList={{ "stage__media--three": st.media.length === 3 && st.media.every((m) => m.portrait) }}
              >
                <For each={st.media}>
                  {(m, j) => (
                    <figure
                      class="stage__fig"
                      classList={{ "is-wide": span(st, m, j()), "is-portrait": !!m.portrait }}
                      use:reveal={(j() % 3) * 70}
                    >
                      <Show
                        when={isVideo(m.src)}
                        fallback={
                          <button type="button" class="zoom" onClick={() => open(m.src)} aria-label={`View full screen: ${m.caption}`}>
                            <img src={asset(m.src)} alt={`${story.title} — ${m.caption}`} loading="lazy" decoding="async" />
                          </button>
                        }
                      >
                        <video
                          src={asset(m.src)}
                          poster={m.poster ? asset(m.poster) : undefined}
                          muted
                          loop
                          playsinline
                          preload="none"
                          controls={reducedMotion}
                          aria-label={`${story.title} — ${m.caption}`}
                          use:playInView
                        />
                      </Show>
                      <figcaption>{m.caption}</figcaption>
                    </figure>
                  )}
                </For>
              </div>
            </section>
          )}
        </For>
      </div>

      <Show when={project}>
        <div class="story__project wrap">
          <Link href={`/portfolio/${project.slug}`} class="link-under">
            Project summary and full gallery
          </Link>
        </div>
      </Show>

      <Link href={`/portfolio/process/${next.slug}`} class="next">
        <span class="next__label">Next process</span>
        <span class="next__title">
          {next.title} <Icon name="arrow-right" size={28} />
        </span>
      </Link>

      <Lightbox images={images} index={lightbox()} setIndex={setLightbox} title={story.title} />
    </main>
  );
}

function Lightbox(props) {
  let closeBtn;
  const isOpen = () => props.index >= 0;
  const step = (d) =>
    props.setIndex((props.index + d + props.images.length) % props.images.length);

  createEffect(
    on(isOpen, (open) => {
      lockScroll(open);
      if (open) requestAnimationFrame(() => closeBtn?.focus());
    }, { defer: true }),
  );
  onCleanup(() => lockScroll(false));

  const onKey = (e) => {
    if (!isOpen()) return;
    if (e.key === "Escape") props.setIndex(-1);
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  };
  onMount(() => window.addEventListener("keydown", onKey));
  onCleanup(() => window.removeEventListener("keydown", onKey));

  return (
    <Show when={isOpen()}>
      <Portal>
      <div class="lightbox" role="dialog" aria-modal="true" aria-label={`${props.title} gallery`}>
        <img src={asset(props.images[props.index])} alt={`${props.title} — image ${props.index + 1}`} />
        <div class="lightbox__bar">
          <span>
            {props.index + 1} / {props.images.length}
          </span>
          <div class="lightbox__ctrls">
            <Show when={props.images.length > 1}>
              <button type="button" class="icon-btn icon-btn--light" aria-label="Previous image" onClick={() => step(-1)}>
                <Icon name="arrow-left" />
              </button>
              <button type="button" class="icon-btn icon-btn--light" aria-label="Next image" onClick={() => step(1)}>
                <Icon name="arrow-right" />
              </button>
            </Show>
            <button ref={closeBtn} type="button" class="icon-btn icon-btn--light" aria-label="Close gallery" onClick={() => props.setIndex(-1)}>
              <Icon name="close" />
            </button>
          </div>
        </div>
      </div>
      </Portal>
    </Show>
  );
}

// ── Case studies ──────────────────────────────────────────────────────
const pad2 = (n) => String(n).padStart(2, "0");

function CaseCard(props) {
  const c = props.study;
  return (
    <a
      href={`/case-studies/${c.slug}`}
      class="case-card"
      onClick={onLinkClick}
      use:reveal={props.delay ?? 0}
    >
      <div class="case-card__media">
        <img
          srcset={srcSet(c.cover)}
          sizes="(max-width: 999px) 100vw, 33vw"
          src={asset(c.cover)}
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>
      <div class="case-card__body">
        <span class="case-card__num">Case study {c.number}</span>
        <h3 class="case-card__title">{c.title}</h3>
        <p class="case-card__sum">{c.summary}</p>
        <span class="case-card__cta">
          Read the case study <Icon name="arrow-right" size={14} />
        </span>
      </div>
    </a>
  );
}

function CaseStudyList() {
  return (
    <div class="case-list">
      <For each={caseStudies}>{(c, i) => <CaseCard study={c} delay={i() * 90} />}</For>
    </div>
  );
}

function CaseStudiesPage() {
  return (
    <main class="page route">
      <section class="page-head">
        <h1 class="h1" use:reveal>
          Product design case studies
        </h1>
        <p class="lede" use:reveal={80}>
          Three projects told end to end — from the first client meeting and
          sketches, through 3D-printed prototypes and sourced components, to
          parts designed for injection moulding.
        </p>
      </section>
      <section class="cs-index">
        <CaseStudyList />
      </section>
    </main>
  );
}

function CaseStudyPage(props) {
  const c = getCaseStudy(props.slug);
  if (!c) return <NotFound />;

  const next = caseStudies[(caseStudies.indexOf(c) + 1) % caseStudies.length];
  const [active, setActive] = createSignal(c.chapters[0].id);
  let body;

  // highlight the chapter currently being read
  onMount(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.dataset.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    body.querySelectorAll(".chapter").forEach((el) => io.observe(el));
    onCleanup(() => io.disconnect());
  });

  const jump = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(`ch-${id}`);
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -96 });
    else el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  };

  return (
    <main class="page route cs">
      <header class="cs-hero">
        <div class="page-bar" use:reveal>
          <a href="/case-studies" class="back" onClick={onLinkClick}>
            <Icon name="arrow-left" size={16} /> Case studies
          </a>
          <PdfButton slug={c.project} />
        </div>
        <p class="cs-hero__num" use:reveal={40}>
          Case study {c.number}
        </p>
        <h1 class="cs-hero__title" use:reveal={80}>
          {c.title}
        </h1>
        <p class="cs-hero__sum" use:reveal={120}>
          {c.summary}
        </p>
      </header>

      <figure class="cs-cover" use:reveal>
        <img srcset={srcSet(c.cover)} sizes="100vw" src={asset(c.cover)} alt={c.title} decoding="async" />
      </figure>

      <dl class="cs-facts">
        <For each={c.facts}>
          {([k, v], i) => (
            <div class="cs-facts__item" use:reveal={i() * 60}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          )}
        </For>
      </dl>

      <div class="cs-body" ref={body}>
        <nav class="cs-toc" aria-label="Case study chapters">
          <ol>
            <For each={c.chapters}>
              {(ch, i) => (
                <li>
                  <a
                    href={`#ch-${ch.id}`}
                    classList={{ "is-active": active() === ch.id }}
                    onClick={(e) => jump(e, ch.id)}
                  >
                    <span>{pad2(i() + 1)}</span>
                    {ch.title}
                  </a>
                </li>
              )}
            </For>
          </ol>
        </nav>

        <div class="cs-chapters">
          <For each={c.chapters}>
            {(ch, i) => (
              <section class="chapter" id={`ch-${ch.id}`} data-id={ch.id}>
                <span class="chapter__num" use:reveal>
                  {pad2(i() + 1)}
                </span>
                <h2 class="chapter__title" use:reveal={40}>
                  {ch.title}
                </h2>
                <For each={ch.body}>{(t) => <p use:reveal>{t}</p>}</For>
                <Show when={ch.list}>
                  <ul class="chapter__list" use:reveal>
                    <For each={ch.list}>{(li) => <li>{li}</li>}</For>
                  </ul>
                </Show>
                <Show when={ch.after}>
                  <For each={ch.after}>{(t) => <p use:reveal>{t}</p>}</For>
                </Show>
                <Show when={ch.table}>
                  <div class="chapter__table" use:reveal>
                    <table>
                      <thead>
                        <tr>
                          <For each={ch.table.head}>{(h) => <th scope="col">{h}</th>}</For>
                        </tr>
                      </thead>
                      <tbody>
                        <For each={ch.table.rows}>
                          {(row) => (
                            <tr>
                              <For each={row}>
                                {(cell, i) => <td data-label={ch.table.head[i()]}>{cell}</td>}
                              </For>
                            </tr>
                          )}
                        </For>
                      </tbody>
                    </table>
                  </div>
                </Show>
                <Show when={ch.image}>
                  <figure class="chapter__fig" use:reveal>
                    <img
                      style={{ "aspect-ratio": ch.image.ar }}
                      srcset={srcSet(ch.image.src)}
                      sizes="(max-width: 999px) 100vw, 60vw"
                      src={asset(ch.image.src)}
                      alt={ch.image.caption}
                      loading="lazy"
                      decoding="async"
                    />
                    <figcaption>{ch.image.caption}</figcaption>
                  </figure>
                </Show>
              </section>
            )}
          </For>
          <a href={`/portfolio/${c.project}`} class="link-under cs-gallery" onClick={onLinkClick}>
            View the project gallery <Icon name="arrow-right" size={16} />
          </a>
        </div>
      </div>

      <a href={`/case-studies/${next.slug}`} class="next" onClick={onLinkClick}>
        <span class="next__label">Next case study</span>
        <span class="next__title">
          {next.title} <Icon name="arrow-right" size={28} />
        </span>
      </a>
    </main>
  );
}

// ── Approach ──────────────────────────────────────────────────────────
function ApproachPage() {
  return (
    <main class="page route approach">
      <section class="page-head">
        <h1 class="h1" use:reveal>
          Our product development process
        </h1>
        <p class="lede" use:reveal={80}>
          From the first sketch to the production line. Every product we design
          is engineered to be made — beautiful on screen, and practical on the
          factory floor.
        </p>
      </section>

      <ol class="steps">
        <For each={approachSteps}>
          {(s, i) => (
            <li class="step" classList={{ "is-flip": i() % 2 === 1 }}>
              <div class="step__text" use:reveal>
                <span class="step__n">{s.n}</span>
                <h2 class="h2">{s.title}</h2>
                <p>{s.text}</p>
              </div>
              <figure class="step__media" use:reveal={100}>
                <img src={asset(s.image)} alt={s.title} loading="lazy" decoding="async" />
              </figure>
            </li>
          )}
        </For>
      </ol>

      <section class="section contexts">
        <div class="section__head">
          <h2 class="h2" use:reveal>
            Designed for real spaces
          </h2>
          <p class="muted" use:reveal={80}>
            Products earn their place in homes, cars and workshops.
          </p>
        </div>
        <div class="contexts__grid">
          <For each={contextImages}>
            {(src, i) => (
              <figure class="contexts__item" use:reveal={(i() % 3) * 80}>
                <img src={asset(src)} alt="" loading="lazy" decoding="async" />
              </figure>
            )}
          </For>
        </div>
      </section>

      <ContactCta />
    </main>
  );
}

function NotFound() {
  return (
    <main class="page route notfound">
      <h1 class="h1">Page not found</h1>
      <p class="muted">The page you're looking for has moved or doesn't exist.</p>
      <Link href="/" class="link-under">
        Back to home <Icon name="arrow-right" size={16} />
      </Link>
    </main>
  );
}

// ── Footer ────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer class="footer">
      <div class="footer__top">
        <div class="footer__brand">
          <Link href="/" class="footer__logo" aria-label="Dfabrio home">
            <LogoMark light />
            <span>Dfabrio</span>
          </Link>
          <p>
            Dfabrio Studio is an industrial design and engineering studio taking
            consumer products from first sketch to production.
          </p>
          <a href={mailto()} class="footer__email">
            {contact.email}
          </a>
        </div>
        <nav class="footer__nav" aria-label="Footer">
          <For each={menuItems}>
            {(item) => (
              <Link href={item.href} class="footer__link">
                {item.label}
              </Link>
            )}
          </For>
        </nav>
        <nav class="footer__nav" aria-label="Services">
          <For each={services}>
            {(s) => (
              <Link href={`/services/${s.slug}`} class="footer__link">
                {s.title}
              </Link>
            )}
          </For>
        </nav>
        <Show when={socialLinks().length}>
          <div class="social">
            <For each={socialLinks()}>
              {(s) => (
                <a href={s.href} aria-label={s.label} target={s.name === "mail" ? undefined : "_blank"} rel="noreferrer">
                  <Icon name={s.name} size={18} />
                </a>
              )}
            </For>
          </div>
        </Show>
      </div>
      <p class="footer__sign" aria-hidden="true">
        D<span>fab</span>rio
      </p>
      <div class="footer__bottom">
        <p>© {new Date().getFullYear()} Dfabrio Studio. All rights reserved.</p>
        <button type="button" class="footer__top-btn" onClick={() => scrollToY(0, true)}>
          Back to top <Icon name="arrow-up" size={14} />
        </button>
      </div>
    </footer>
  );
}

const root = document.getElementById("root");
root.textContent = ""; // never stack a second copy of the site
const dispose = render(() => <App />, root);

// Dev only: when this file hot-reloads, tear the old app down first —
// otherwise a second full site (video hero included) appears after the footer.
if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    dispose();
    if (lenis) {
      cancelAnimationFrame(lenisFrame);
      lenis.destroy();
    }
  });
}
