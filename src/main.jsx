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
  contact,
  faqs,
  featured,
  getGroup,
  getProject,
  homeFaqs,
  isVideo,
  legacyRedirect,
  productGroups,
  projects,
  reviews,
  spotlight,
} from "./data.js";
import { detailServices, getService, mainServices, services, servicesFor, workFor } from "./services.js";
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
      <WaterLayer />
    </>
  );
}


// ── Water-glass backdrop ──────────────────────────────────────────────
// Soft coloured light behind every page (so the glass has something to
// bend) and the ripple filter used by the glass in styles.css.
function WaterLayer() {
  return (
    <div class="water" aria-hidden="true">
      <i />
      <i />
      <i />
      <svg width="0" height="0">
        <filter id="ripple" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.009 0.014" numOctaves="1" seed="7" result="noise" />
          <feGaussianBlur in="noise" stdDeviation="2" result="soft" />
          <feDisplacementMap in="SourceGraphic" in2="soft" scale="46" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
    </div>
  );
}
// Only Chromium can bend what is behind an element; others get plain blur
if (navigator.userAgentData?.brands?.some((b) => b.brand === "Chromium")) {
  document.documentElement.classList.add("can-ripple");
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

function Header(props) {
  return (
    <header class="site-header">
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
function Home() {
  return (
    <main class="route">
      <TitleSection />
      <Shelf label="Selected products" class="shelf--work">
        <For each={featured}>{(p, i) => <ShelfProduct project={p} eager={i() < 3} />}</For>
      </Shelf>
      <Numbers />
      <About />
      <ServiceWords />
      <Program />
      <FundingPanel />
      <Showcase />
      <Reviews />
      <HomeQuestions />
      <ContactCta />
    </main>
  );
}

function TitleSection() {
  return (
    <section class="hero">
      <WaterDrops />
      <h1 class="hero__title">
        Industrial design for products that are <span class="accent">ready to be made</span>
      </h1>
      <p class="hero__lede">
        We help founders and consumer brands <strong>design, prototype and launch physical products</strong>. One studio
        takes you from <strong>first sketch</strong> to <strong>production-ready files</strong>, then helps you brand,
        market and sell what you made.
      </p>
      <div class="btn-row hero__actions">
        <Link href="/contact" class="btn">
          Start a project
        </Link>
        <Link href="/services" class="btn btn--line">
          See what we do
        </Link>
      </div>
    </section>
  );
}

// Decorative water drops behind a page's opening lines
function WaterDrops() {
  return (
    <div class="drops" aria-hidden="true">
      <For each={[1, 2, 3, 4, 5, 6]}>{(n) => <i class={`drop drop--${n}`} />}</For>
    </div>
  );
}

// A row that scrolls sideways, with previous / next buttons
function Shelf(props) {
  let track;
  const [edge, setEdge] = createSignal({ start: true, end: false });
  const update = () =>
    setEdge({
      start: track.scrollLeft < 8,
      end: track.scrollLeft + track.clientWidth > track.scrollWidth - 8,
    });
  const move = (dir) => {
    const step = track.firstElementChild?.getBoundingClientRect().width ?? 320;
    track.scrollBy({ left: dir * (step + 20), behavior: reducedMotion ? "auto" : "smooth" });
  };
  onMount(() => {
    const ro = new ResizeObserver(update);
    ro.observe(track);
    onCleanup(() => ro.disconnect());
  });
  return (
    <section class={`shelf ${props.class ?? ""}`} aria-label={props.label}>
      {props.head}
      <ul class="shelf__track" ref={track} onScroll={update} tabindex="0" aria-label={props.label}>
        {props.children}
      </ul>
      <div class="shelf__foot">
        <div class="shelf__action">{props.action}</div>
        <div class="shelf__arrows">
          <button type="button" class="round-btn" aria-label="Previous" disabled={edge().start} onClick={() => move(-1)}>
            <Icon name="arrow-left" size={18} />
          </button>
          <button type="button" class="round-btn" aria-label="Next" disabled={edge().end} onClick={() => move(1)}>
            <Icon name="arrow-right" size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}

function ShelfProduct(props) {
  const p = props.project;
  const image = p.card ?? p.cover;
  return (
    <li class="shelf__item">
      <a href={`/portfolio/${p.slug}`} class="product" onClick={onLinkClick}>
        <img
          srcset={srcSet(image)}
          sizes="(max-width: 720px) 78vw, 380px"
          src={asset(image)}
          alt={altFor(image, p)}
          loading={props.eager ? "eager" : "lazy"}
          decoding="async"
          style={p.focus ? { "object-position": p.focus } : undefined}
        />
        <span class="product__name">
          <strong>{p.title}</strong>
          <span>{p.discipline}</span>
        </span>
      </a>
    </li>
  );
}

// Counted from the site's own content, so the figures are always true
function Numbers() {
  const items = [
    [projects.length, "Products in our portfolio"],
    [productGroups.length, "Product categories"],
    [services.length, "Services under one roof"],
    [processStories.length + caseStudies.length, "Projects documented step by step"],
  ];
  return (
    <section class="section numbers" aria-labelledby="numbers-title">
      <h2 class="h2" id="numbers-title" use:reveal>
        The work, in numbers
      </h2>
      <dl class="numbers__grid">
        <For each={items}>
          {([n, label], i) => (
            <div use:reveal={i() * 70}>
              <dt>{label}</dt>
              <dd>{n}</dd>
            </div>
          )}
        </For>
      </dl>
    </section>
  );
}

function About() {
  return (
    <section class="section about" id="about">
      <h2 class="h2" use:reveal>
        A studio for physical products
      </h2>
      <figure class="about__media" use:reveal={60}>
        <img
          srcset={srcSet("/studio/autofade-hair-trimmer-hero.jpg")}
          sizes="(max-width: 1100px) 100vw, 1080px"
          src="/studio/autofade-hair-trimmer-hero.jpg"
          alt="AutoFade hair trimmer designed by Dfabrio Studio, studio photograph style render"
          loading="lazy"
          decoding="async"
        />
      </figure>
      <p use:reveal={60}>
        Dfabrio Studio designs and engineers consumer products, from moulded grooming tools and car accessories to
        packaging and luxury boats. We care about how a product looks, and just as much about whether a factory can make
        it at the right price.
      </p>
      <Link href="/approach" class="link-under">
        See how we work <Icon name="arrow-right" size={16} />
      </Link>
    </section>
  );
}

// ── Services as large words (home + /services) ────────────────────────
// Pointing at a word fades the others and shows its full name and a picture.
function ServiceWords(props) {
  const [active, setActive] = createSignal(null);
  const items = () => props.items ?? mainServices;
  return (
    <section class="words" aria-label="Services" onMouseLeave={() => setActive(null)}>
      <Show when={props.title}>
        <h2 class="h2 words__title">{props.title}</h2>
      </Show>
      <ul class="words__list" classList={{ "has-active": active() !== null }}>
        <For each={items()}>
          {(s) => (
            <li classList={{ "is-active": active() === s.slug }}>
              <a
                href={`/services/${s.slug}`}
                class="word"
                onClick={onLinkClick}
                onMouseEnter={() => setActive(s.slug)}
                onFocus={() => setActive(s.slug)}
                onBlur={() => setActive(null)}
              >
                <span class="word__label">{s.title}</span>
                <span class="word__big">{s.word}</span>
                <img class="word__pic" src={asset(smallSrc(s.includes[0][2]))} alt="" loading="lazy" decoding="async" />
              </a>
            </li>
          )}
        </For>
      </ul>
    </section>
  );
}

// ── The eight steps, as cards that scroll sideways ────────────────────
function Program() {
  return (
    <Shelf
      label="How a project runs, step by step"
      class="shelf--steps"
      head={
        <header class="shelf__head" use:reveal>
          <p class="muted">Idea to launch</p>
          <h2 class="h2">Eight steps from first idea to a product on sale</h2>
        </header>
      }
      action={
        <Link href="/contact" class="btn">
          Book a free intro call
        </Link>
      }
    >
      <For each={approachSteps}>
        {(s, i) => (
          <li class="shelf__item">
            <article class="step-card glass">
              <p class="step-card__name">
                <span>{pad2(i() + 1)}</span> {s.title}
              </p>
              <h3>{s.lead}</h3>
              <img src={asset(smallSrc(s.image))} alt={`${s.title}: example from our work`} loading="lazy" decoding="async" />
            </article>
          </li>
        )}
      </For>
    </Shelf>
  );
}

function FundingPanel() {
  return (
    <section class="section funding">
      <h2 class="h2" use:reveal>
        Good idea, no budget yet?
      </h2>
      <div class="cta-panel cta-panel--inset" use:reveal={60}>
        <h3 class="funding__title">Build the prototype and the pitch that help people say yes</h3>
        <p>
          We prepare what backers and investors ask to see: a working prototype, honest renders, real unit costs and a
          crowdfunding page that explains the product quickly.
        </p>
        <div class="btn-row">
          <Link href="/services/crowdfunding" class="btn btn--line-ink">
            How crowdfunding works
          </Link>
          <Link href="/contact" class="btn btn--ink">
            Talk about your idea
          </Link>
        </div>
      </div>
    </section>
  );
}

// Large picture that changes every few seconds
function Showcase() {
  const slides = spotlight;
  const [at, setAt] = createSignal(0);
  onMount(() => {
    if (reducedMotion) return;
    const timer = setInterval(() => {
      if (!document.hidden) setAt((n) => (n + 1) % slides.length);
    }, 4500);
    onCleanup(() => clearInterval(timer));
  });
  return (
    <section class="section showcase">
      <h2 class="h2" use:reveal>
        Every detail has a job to do
      </h2>
      <p class="lede" use:reveal={60}>
        A grip that fits the hand, a joint that needs no screws, a finish that hides wear. We design the small decisions
        that make a product feel worth its price.
      </p>
      <Link href="/portfolio" class="btn">
        See our work
      </Link>
      <Link href={`/portfolio/${slides[at()].slug}`} class="showcase__stage" aria-label={`View ${slides[at()].title}`}>
        <For each={slides}>
          {(p, i) => (
            <img
              classList={{ "is-on": at() === i() }}
              srcset={srcSet(p.cover)}
              sizes="(max-width: 1300px) 96vw, 1240px"
              src={asset(p.cover)}
              alt={altFor(p.cover, p)}
              aria-hidden={at() !== i()}
              loading="lazy"
              decoding="async"
            />
          )}
        </For>
        <span class="showcase__name glass">{slides[at()].title}</span>
      </Link>
    </section>
  );
}

function HomeQuestions() {
  return (
    <section class="section questions">
      <div class="questions__head" use:reveal>
        <h2 class="h2">Questions, answered</h2>
        <p class="muted">What people ask before a project starts. Something missing? Send us an email.</p>
      </div>
      <Faq items={homeFaqs.map((f) => [f.q, f.a])} />
    </section>
  );
}

function Faq(props) {
  return (
    <div class="faq glass">
      <For each={props.items}>
        {([q, a]) => (
          <details class="faq__item">
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        )}
      </For>
    </div>
  );
}

function ServiceCards(props) {
  return (
    <ul class="services__grid">
      <For each={props.items}>
        {(s, i) => (
          <li use:reveal={(i() % 3) * 80}>
            <a href={`/services/${s.slug}`} class="service glass" onClick={onLinkClick}>
              <h3 class="service__title">{s.title}</h3>
              <p>{s.text}</p>
              <Icon name="arrow-right" size={18} class="service__arrow" />
            </a>
          </li>
        )}
      </For>
    </ul>
  );
}

// Text on one side, a large picture on the other; sides alternate
function Rows(props) {
  return (
    <div class="rows">
      <For each={props.items}>
        {(r) => (
          <article class="row">
            <div class="row__text" use:reveal>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
              {r.action}
            </div>
            <figure class="row__media" use:reveal={80}>
              <img
                srcset={srcSet(r.image)}
                sizes="(max-width: 860px) 100vw, 56vw"
                src={asset(r.image)}
                alt={r.alt}
                loading="lazy"
                decoding="async"
              />
            </figure>
          </article>
        )}
      </For>
    </div>
  );
}

// ── Services: overview and one page per service ───────────────────────
function ServicesPage() {
  return (
    <main class="page route">
      <section class="display-head">
        <WaterDrops />
        <h1 class="display">
          Product development services, <span class="accent">idea to launch</span>
        </h1>
        <p class="hero__lede">
          Use us for the <strong>whole journey</strong> or for the <strong>one stage</strong> you need help with. Every
          service has the same goal: a product people can buy.
        </p>
      </section>
      <ServiceWords title="Services" />
      <section class="section">
        <div class="section__head">
          <h2 class="h2" use:reveal>
            Specialist services
          </h2>
          <p class="muted" use:reveal={80}>
            The detailed work behind the six, also available on its own.
          </p>
        </div>
        <ServiceCards items={detailServices} />
      </section>
      <ContactCta />
    </main>
  );
}

function ServicePage(props) {
  const s = getService(props.slug);
  if (!s) return <NotFound />;
  const work = workFor(s).map(getProject).filter(Boolean);
  const study = s.caseStudy && getCaseStudy(s.caseStudy);
  const related = (s.related ?? []).map(getService).filter(Boolean);
  return (
    <main class="page route service-page">
      <section class="display-head">
        <WaterDrops />
        <p class="display">
          {s.tagline[0]}
          <span class="accent">{s.tagline[1]}</span>.
        </p>
      </section>
      <section class="section section--tight service-page__intro">
        <h1 class="h2" use:reveal>
          {s.h1}
        </h1>
        <p use:reveal={60}>{s.intro}</p>
        <div class="btn-row" use:reveal={100}>
          <Link href="/contact" class="btn">
            Start a project
          </Link>
          <Link href="/portfolio" class="btn btn--line">
            See our work
          </Link>
        </div>
      </section>

      <section class="section" aria-labelledby="included">
        <h2 class="sr-only" id="included">
          What is included
        </h2>
        <Rows items={s.includes.map(([title, text, image]) => ({ title, text, image, alt: `${title}, example from our product design work` }))} />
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
          <Faq items={s.faqs} />
        </div>
      </section>

      <Show when={related.length}>
        <section class="section section--flush">
          <div class="section__head">
            <h2 class="h2" use:reveal>
              Go deeper
            </h2>
          </div>
          <ServiceCards items={related} />
        </section>
      </Show>

      <section class="section section--flush">
        <div class="section__head">
          <h2 class="h2" use:reveal>
            From our portfolio
          </h2>
        </div>
        <div class="cards">
          <For each={work}>{(p, i) => <Card project={p} delay={i() * 60} />}</For>
        </div>
      </section>

      <ContactCta />
      <ServiceWords title="Other services" items={mainServices.filter((x) => x !== s)} />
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
          <Faq items={faqs.map((f) => [f.q, f.a])} />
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
      <header class="display-head">
        <WaterDrops />
        <h1 class="display">
          Product design <span class="accent">portfolio</span>
        </h1>
        <p class="hero__lede">
          <strong>{projects.length} consumer products</strong>, from grooming tools and car accessories to packaging, with
          three shown from <strong>first sketch to finished product</strong>.
        </p>
      </header>

      {/* Filter links (?group=, ?category=) go straight to the results */}
      <Show when={active() === "all" && !discipline()}>
        <section class="section section--tight" aria-label="Highlighted projects">
          <Rows
            items={spotlight.map((p) => ({
              title: p.title,
              text: p.description,
              image: p.cover,
              alt: altFor(p.cover, p),
              action: (
                <div class="btn-row">
                  <Link href={`/portfolio/${p.slug}`} class="btn">
                    View project
                  </Link>
                  <Link href="/contact" class="btn btn--line">
                    Start one like it
                  </Link>
                </div>
              ),
            }))}
          />
        </section>
      </Show>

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
  let list;
  const [reached, setReached] = createSignal(reducedMotion ? approachSteps.length : 0);
  // The line fills as you scroll; each step lights up when the line gets to it
  onMount(() => {
    if (reducedMotion) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const box = list.getBoundingClientRect();
      const mark = window.innerHeight * 0.62;
      list.style.setProperty("--fill", String(Math.min(1, Math.max(0, (mark - box.top) / box.height))));
      setReached([...list.children].filter((el) => el.getBoundingClientRect().top + 60 < mark).length);
    };
    const queue = () => (frame ||= requestAnimationFrame(measure));
    measure();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    onCleanup(() => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    });
  });
  return (
    <main class="page route approach">
      <section class="display-head">
        <WaterDrops />
        <h1 class="display">
          Our product development <span class="accent">process</span>
        </h1>
        <p class="hero__lede">
          Eight steps that take a product from <strong>first idea</strong> to <strong>first customers</strong>. Start at
          the beginning, or join at the step you are on now.
        </p>
      </section>
      <ol class="timeline" ref={list}>
        <For each={approachSteps}>
          {(s, i) => (
            <li class="timeline__item" classList={{ "is-on": i() < reached() }}>
              <div class="timeline__card glass">
                <span class="timeline__n">{pad2(i() + 1)}</span>
                <h2>{s.title}</h2>
                <p class="timeline__lead">{s.lead}</p>
                <p class="timeline__text">{s.text}</p>
              </div>
            </li>
          )}
        </For>
      </ol>
      <ProcessBand />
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
          <For each={mainServices}>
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
