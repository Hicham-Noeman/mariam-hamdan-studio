// Shared by every page: language (English / Arabic), loader and page transitions, header, footer,
// preview ribbon, scroll motion (reveals, parallax, split headlines, counters), contact links
// and the floating WhatsApp button.
import { SITE, PROJECTS, SERVICES, photo, photoSm } from "./config.js";
import { AR, EN } from "./i18n.js";
import { waFloat } from "./wa-float.js";

export const lang = document.documentElement.lang === "ar" ? "ar" : "en";
export const isAr = lang === "ar";
const ICON_BASE = new URL("../", import.meta.url).href; // the assets folder, from any page
const SITE_ROOT = new URL("../../", import.meta.url).href;
export const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
/** Text for a key in the current language (EN holds the English of texts built in JS). */
export const t = (key, vars = {}) => String((isAr ? AR[key] : EN[key]) ?? EN[key] ?? key).replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");
/** Picks the current language from an { en, ar } object. */
export const L = (o) => (o && (o[lang] ?? o.en)) || "";
export const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
/** Number in the current language's digits. */
export const n = (x, pad = 0) => (isAr ? Number(x).toLocaleString("ar-EG", { useGrouping: false }) : String(x)).padStart(pad, isAr ? "٠" : "0");
const digits = (s) => String(s || "").replace(/\D/g, "");
/** wa.me link with a message that starts "Hello Mariam, ". */
export const waLink = (msg = "") => `https://wa.me/${digits(SITE.whatsapp || SITE.phone)}${msg ? "?text=" + encodeURIComponent(t("wa.hello") + msg) : ""}`;

export const ICON = {
  wa: `<svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M16.04 3C8.86 3 3.02 8.830 3.02 16c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.75A13 13 0 0 0 16.04 29C23.2 29 29.04 23.17 29.04 16S23.2 3 16.04 3Zm0 23.8c-2.04 0-4.04-.55-5.78-1.59l-.41-.25-3.970 1.04 1.06-3.86-.27-.4A10.78 10.78 0 0 1 5.23 16c0-5.96 4.85-10.8 10.81-10.8S26.84 10.04 26.84 16 22 26.8 16.04 26.8Zm5.93-8.09c-.33-.16-1.93-.95-2.23-1.06-.3-.11-.52-.16-.73.16-.22.33-.84 1.06-1.03 1.28-.19.22-.38.24-.7.08-.33-.16-1.38-.51-2.62-1.62-.97-.86-1.62-1.93-1.81-2.25-.19-.33-.02-.5.14-.66.15-.15.33-.38.49-.57.16-.19.22-.33.33-.54.11-.22.05-.41-.03-.57-.08-.16-.73-1.76-1-2.41-.26-.63-.53-.55-.73-.56h-.62c-.22 0-.57.08-.87.41-.3.33-1.14 1.11-1.14 2.71s1.17 3.15 1.33 3.36c.16.22 2.3 3.5 5.56 4.910.78.34 1.39.54 1.86.69.78.25 1.49.21 2.05.13.63-.09 1.93-.79 2.2-1.55.27-.76.27-1.41.19-1.55-.08-.14-.3-.22-.62-.38Z"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M5 4h3.5l1.7 4.3-2.2 1.4a11 11 0 0 0 6.3 6.3l1.4-2.2L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4Z"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="m3.5 6 8.5 7 8.5-7"/></svg>`,
  insta: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".8" fill="currentColor"/></svg>`,
  cal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="1"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/><path d="M8 13.5h2M14 13.5h2M8 17h2"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="m5 12.5 4.2 4.2L19 7"/></svg>`,
  arrow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>`,
  close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>`,
  globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.6 2.6 14.4 0 17M12 3.5c-2.6 2.6-2.6 14.4 0 17"/></svg>`,
};

let toastTimer;
export function toast(msg) {
  let el = document.querySelector(".toast");
  if (!el) { el = document.createElement("div"); el.className = "toast"; el.setAttribute("role", "status"); document.body.append(el); }
  el.textContent = msg; el.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("show"), 4200);
}

/* ---------- translate the page's static texts ---------- */
function translate() {
  if (!isAr) return;
  for (const el of document.querySelectorAll("[data-t]")) { const v = AR[el.dataset.t]; if (v != null) el.innerHTML = v; }
  for (const el of document.querySelectorAll("[data-t-attr]")) {
    for (const pair of el.dataset.tAttr.split(",")) { const [attr, key] = pair.split(":").map((s) => s.trim()); if (AR[key] != null) el.setAttribute(attr, AR[key]); }
  }
  const tt = document.querySelector("meta[name='title-ar']"); if (tt) document.title = tt.content;
  const dd = document.querySelector("meta[name='description-ar']"); if (dd) document.querySelector("meta[name='description']")?.setAttribute("content", dd.content);
}

/* ---------- header ---------- */
const page = document.body.dataset.page;
const NAV = [["index.html", "home"], ["about.html", "about"], ["services.html", "services"], ["courses.html", "courses"], ["projects.html", "projects"], ["contact.html", "contact"]];
function header() {
  const el = document.querySelector("[data-header]");
  if (!el) return;
  el.className = "site-header";
  el.innerHTML = `
    <div class="container">
      <a class="brand" href="index.html" aria-label="Mariam Hamdan Design Studio, ${t("nav.home")}"><img src="assets/img/MH-logo-horizontal-ivory.svg" alt="Mariam Hamdan Design Studio" width="148" height="46"></a>
      <nav class="nav" id="nav" aria-label="Main">
        ${NAV.map(([href, key], i) => `<a href="${href}" style="--i:${i}"${page === key ? ' aria-current="page"' : ""}><span class="nav-num">${n(i + 1, 2)}</span>${t("nav." + key)}</a>`).join("")}
      </nav>
      <div class="header-actions">
        <div class="lang-toggle" role="group" aria-label="${t("lang.label")}">
          <button type="button" lang="en" data-lang="en" aria-pressed="${!isAr}">EN</button>
          <button type="button" lang="ar" data-lang="ar" aria-pressed="${isAr}">ع</button>
          <span class="lang-thumb" aria-hidden="true"></span>
        </div>
        <a class="btn btn-solid btn-sm" href="contact.html#book">${t("cta.book")}</a>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="nav" aria-label="${t("menu")}"><span></span><span></span></button>
      </div>
    </div>`;
  const toggle = el.querySelector(".menu-toggle"), nav = el.querySelector(".nav");
  const setMenu = (open) => { toggle.setAttribute("aria-expanded", open); nav.classList.toggle("open", open); document.body.classList.toggle("menu-open", open); };
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
  el.querySelector(".lang-toggle").addEventListener("click", (e) => {
    const b = e.target.closest("[data-lang]");
    if (b && b.dataset.lang !== lang) switchLang(b.dataset.lang);
  });

  // always visible; it turns translucent once the page scrolls
  let ticking = false;
  const onScroll = () => { el.classList.toggle("scrolled", scrollY > 40); ticking = false; };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();
}

/* ---------- footer ---------- */
function footer() {
  const el = document.querySelector("[data-footer]");
  if (!el) return;
  el.className = "site-footer";
  // brand icons: Font Awesome Free (CC BY 4.0), files in assets/icons/social, coloured by CSS
  const social = [
    ["WhatsApp", "whatsapp", waLink()],
    ["Instagram", "instagram", SITE.instagram && `https://instagram.com/${SITE.instagram}`],
    ["Facebook", "facebook-f", SITE.facebook],
    ["LinkedIn", "linkedin-in", SITE.linkedin],
    [t("footer.map"), "location-dot", SITE.mapUrl],
  ].filter(([, , href]) => href).map(([name, icon, href]) =>
    `<li><a href="${href}" target="_blank" rel="noopener" aria-label="${name}" title="${name}"><span class="social-icon" style="--icon:url('${ICON_BASE}icons/social/${icon}.svg')" aria-hidden="true"></span></a></li>`).join("");
  el.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand"><img src="assets/img/MH-logo-horizontal-ivory.svg" alt="Mariam Hamdan Design Studio" width="180" height="56" loading="lazy"><p>${t("footer.line")}</p></div>
        <div class="footer-contact"><h4>${t("footer.contact")}</h4><ul>
          <li><a href="tel:${SITE.phone.replace(/\s/g, "")}"><span class="ltr">${SITE.phone}</span></a></li>
          <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
          ${SITE.address ? `<li><a href="${SITE.mapUrl}" target="_blank" rel="noopener">${L(SITE.address)}</a></li>` : ""}
        </ul></div>
        <div class="footer-follow"><h4>${t("footer.follow")}</h4><ul class="social">${social}</ul></div>
      </div>
      <div class="footer-bottom"><span>© ${n(new Date().getFullYear())} Mariam Hamdan Design Studio <span class="dot">·</span> ${L(SITE.base.city)}${isAr ? "، " : ", "}${L(SITE.base)}. ${t("footer.rights")}</span><a href="#main" class="to-top" data-top>${t("footer.top")} <span aria-hidden="true">↑</span></a></div>
    </div>`;
  el.querySelector("[data-top]").addEventListener("click", (e) => { e.preventDefault(); scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }); });
}

/* ---------- contact details anywhere on a page ---------- */
export function fillContacts(scope = document) {
  for (const a of scope.querySelectorAll("[data-wa]")) { a.href = waLink(a.dataset.wa ? t(a.dataset.wa) : ""); a.target = "_blank"; a.rel = "noopener"; }
  for (const a of scope.querySelectorAll("[data-phone-link]")) a.href = `tel:${SITE.phone.replace(/\s/g, "")}`;
  for (const a of scope.querySelectorAll("[data-phone-text]")) a.textContent = SITE.phone;
  for (const a of scope.querySelectorAll("[data-email-link]")) a.href = `mailto:${SITE.email}`;
  for (const a of scope.querySelectorAll("[data-email-text]")) a.textContent = SITE.email;
  for (const a of scope.querySelectorAll("[data-insta]")) { if (!SITE.instagram) { a.closest("li")?.remove(); continue; } a.href = `https://instagram.com/${SITE.instagram}`; a.querySelector("[data-insta-text]").textContent = "@" + SITE.instagram; }
  for (const el of scope.querySelectorAll("[data-icon]")) el.innerHTML = ICON[el.dataset.icon] || "";
}

/* ---------- split headlines into words that rise in ---------- */
export function splitWords(el) {
  if (el.dataset.split) return;
  el.dataset.split = "1";
  const color = getComputedStyle(el).color;
  let i = 0, last = null; // last: the word just before, if no space came after it
  const walk = (node) => {
    for (const child of [...node.childNodes]) {
      if (child.nodeType === 1) { walk(child); continue; }
      if (child.nodeType !== 3) continue;
      const frag = document.createDocumentFragment();
      for (const part of child.textContent.split(/(\s+)/)) {
        if (!part) continue;
        if (/^\s+$/.test(part)) { frag.append(" "); last = null; continue; }
        // a full stop or comma right after an italic word stays on its line, in the plain colour
        if (last && /^[.,!?؟،:;]+$/.test(part)) {
          const p = document.createElement("span"); p.textContent = part; p.style.cssText = `font-style:normal;color:${color}`;
          last.append(p); continue;
        }
        const w = document.createElement("span"); w.className = "w";
        const inner = document.createElement("span"); inner.textContent = part; inner.style.setProperty("--d", (i++ * 0.06).toFixed(2) + "s");
        w.append(inner); frag.append(w); last = inner;
      }
      child.replaceWith(frag);
    }
  };
  walk(el);
}

/* ---------- reveal on scroll (plays again each time it comes back into view) ---------- */
// A clipped element (.mask-img) is invisible to the observer, so its container is watched for it.
const watched = new Map(); // observed element -> elements it reveals
const targets = (host) => watched.get(host) || [host];
const hasIO = "IntersectionObserver" in window;
// in: once it is a little inside the screen
const ioIn = hasIO ? new IntersectionObserver((list) => list.forEach((en) => {
  if (en.isIntersecting) for (const el of targets(en.target)) el.classList.add("in");
}), { rootMargin: "0px 0px -10% 0px", threshold: 0.08 }) : null;
// out: only once it has fully left the screen, so it never vanishes while seen
const ioOut = hasIO ? new IntersectionObserver((list) => list.forEach((en) => {
  if (!en.isIntersecting) for (const el of targets(en.target)) el.classList.remove("in");
}), { threshold: 0 }) : null;
function watch(e) {
  if (!hasIO || reduced) { e.classList.add("in"); return; }
  const host = e.classList.contains("mask-img") ? e.parentElement : e;
  if (!watched.has(host)) watched.set(host, []);
  if (!watched.get(host).includes(e)) watched.get(host).push(e);
  ioIn.observe(host); ioOut.observe(host);
}
/** Animates .reveal, .split, .mask-img and .stagger elements inside scope as they come into view (call again after adding some). */
export function reveals(scope = document) {
  for (const h of scope.querySelectorAll(".split")) splitWords(h);
  for (const e of scope.querySelectorAll(".reveal, .split, .mask-img, .stagger")) {
    if (!pageReady) { pending.push(e); continue; }
    watch(e);
  }
}
let pageReady = false; const pending = [];

/* ---------- numbers count up each time they come into view ---------- */
const countObs = hasIO ? new IntersectionObserver((list) => list.forEach((en) => {
  const el = en.target, to = Number(el.dataset.count), suffix = el.dataset.suffix || "";
  if (!en.isIntersecting) { if (en.intersectionRatio === 0) { cancelAnimationFrame(el._raf); el.textContent = n(0) + suffix; el._done = false; } return; }
  if (el._done) return;
  el._done = true;
  const t0 = performance.now(), dur = 1600;
  const step = (now) => { const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 4); el.textContent = n(Math.round(to * e)) + suffix; if (p < 1) el._raf = requestAnimationFrame(step); };
  el._raf = requestAnimationFrame(step);
}), { threshold: [0, 0.6] }) : null;
function counters() {
  for (const el of document.querySelectorAll("[data-count]")) {
    if (reduced || !countObs) { el.textContent = n(el.dataset.count) + (el.dataset.suffix || ""); continue; }
    el.textContent = n(0) + (el.dataset.suffix || "");
  }
}
function startCounters() { if (countObs && !reduced) for (const el of document.querySelectorAll("[data-count]")) countObs.observe(el); }

/* ---------- parallax: [data-parallax="0.15"] moves at that fraction of the scroll ---------- */
function parallax() {
  if (reduced || matchMedia("(hover: none)").matches) return;
  let ticking = false;
  const update = () => {
    const vh = innerHeight;
    // looked up each time, so photos a page adds later move too
    for (const el of document.querySelectorAll("[data-parallax]")) {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) continue;
      const speed = Number(el.dataset.parallax) || 0.12;
      // never move further than the zoom leaves room for, so no edge shows
      const room = Math.max(0, (el.getBoundingClientRect().height - el.offsetHeight) / 2 - 2);
      const off = Math.max(-room, Math.min(room, (r.top + r.height / 2 - vh / 2) * -speed));
      el.style.setProperty("--py", off.toFixed(1) + "px");
    }
    ticking = false;
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener("resize", update);
  update(); setTimeout(update, 50);
}

/* ---------- loader (first visit), doors (between pages), sweep (language) ---------- */
const root = document.documentElement;
const loader = document.querySelector(".loader");
function hideLoader() {
  if (pageReady) return;
  pageReady = true;
  root.classList.add("loaded");
  try { sessionStorage.setItem("mh-visited", "1"); } catch { /* private mode */ }
  for (const e of pending.splice(0)) watch(e);
  startCounters();
  setTimeout(() => { if (!root.classList.contains("leaving")) loader?.setAttribute("hidden", ""); }, 1600);
}
function runLoader() {
  const first = !root.classList.contains("returning") && !root.classList.contains("sweep-in");
  // the first visit waits for the page to load (at least 2.3s); later pages play a shorter opening
  const start = performance.now();
  if (!first) {
    // later pages don't wait for every photo and font. Between pages the logo rises and the amber line
    // runs, as on the first visit but quicker; a language change has no logo (the sweep panel covers it).
    const hold = reduced ? 0 : root.classList.contains("sweep-in") ? 180 : 1600;
    setTimeout(hideLoader, hold);
    return;
  }
  const finish = () => setTimeout(hideLoader, Math.max(0, (reduced ? 0 : 2300) - (performance.now() - start)));
  if (document.readyState === "complete") finish(); else addEventListener("load", finish, { once: true });
  setTimeout(hideLoader, 3200); // never stay on the loader
}

/** Runs cb once the doors have opened (straight away if they already have). */
export function onOpen(cb, extra = 0) {
  const run = () => setTimeout(cb, reduced ? 0 : 650 + extra);
  if (pageReady) return setTimeout(cb, extra);
  const mo = new MutationObserver(() => { if (root.classList.contains("loaded")) { mo.disconnect(); run(); } });
  mo.observe(root, { attributes: true, attributeFilter: ["class"] });
}

/** Space taken at the top by the header and any sticky bar under it. */
const topOffset = () => {
  let h = document.querySelector(".site-header")?.offsetHeight || 0;
  const bar = document.querySelector(".svc-nav");
  if (bar) h += bar.offsetHeight;
  return h + 16;
};
/** Where an anchor should land: a service section skips most of its top padding so its title sits just under the bar. */
export const anchorOffset = (el) => {
  if (!el?.matches?.(".svc")) return topOffset();
  const pad = parseFloat(getComputedStyle(el).paddingTop) || 0;
  return topOffset() - Math.max(0, pad - 40);
};
let scrollRun = 0;
/** Glides the page to an element with an eased curve; a wheel or touch stops it. */
export function smoothTo(el, { offset = topOffset(), done } = {}) {
  if (!el) return;
  const from = scrollY;
  const to = Math.max(0, Math.min(el.getBoundingClientRect().top + scrollY - offset, document.documentElement.scrollHeight - innerHeight));
  const dist = to - from;
  if (reduced || Math.abs(dist) < 4) { scrollTo(0, to); done?.(); return; }
  const dur = Math.min(1300, 550 + Math.abs(dist) * 0.22);
  const ease = (x) => (x < .5 ? 16 * x ** 5 : 1 - (-2 * x + 2) ** 5 / 2); // ease in-out quint
  const id = ++scrollRun;
  const stop = () => { scrollRun++; };
  addEventListener("wheel", stop, { once: true, passive: true });
  addEventListener("touchstart", stop, { once: true, passive: true });
  const t0 = performance.now();
  const step = (now) => {
    if (id !== scrollRun) return;
    const p = Math.min(1, (now - t0) / dur);
    scrollTo(0, from + dist * ease(p));
    if (p < 1) requestAnimationFrame(step);
    else { removeEventListener("wheel", stop); removeEventListener("touchstart", stop); done?.(); }
  };
  requestAnimationFrame(step);
}

const go = (href, replace) => (replace ? location.replace(href) : (location.href = href));
/** Closes the doors, then goes to href. */
export function leave(href, replace = false) {
  if (reduced) return go(href, replace);
  loader?.removeAttribute("hidden");
  root.classList.add("leaving");
  setTimeout(() => go(href, replace), 750);
}
/** Changes the language: a panel sweeps across in the new language's reading direction. */
function switchLang(to) {
  try { localStorage.setItem("mh-lang", to); sessionStorage.setItem("mh-sweep", to); } catch { /* private mode */ }
  const u = new URL(location.href); u.searchParams.delete("lang");
  // reload in place: going to the same address with a #hash (contact.html#book) would only jump,
  // not load the page in the other language
  const reload = () => { history.replaceState(history.state, "", u.href); location.reload(); };
  if (reduced) return reload();
  root.dataset.sweep = to;
  root.classList.add("sweep-out");
  setTimeout(reload, 520);
}
function transitions() {
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target && a.target !== "_self") return;
    if (a.hasAttribute("download")) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || !/\.html$|\/$/.test(url.pathname)) return;
    if (url.pathname === location.pathname && url.search === location.search) {
      // same page: glide to the anchor (pages that use the hash for something else opt out)
      const id = decodeURIComponent(url.hash.slice(1));
      const target = id && document.getElementById(id);
      if (!target || a.hasAttribute("data-no-glide") || document.body.hasAttribute("data-no-glide")) return;
      e.preventDefault();
      document.body.classList.remove("menu-open");
      history.replaceState(null, "", url.hash);
      smoothTo(target, { offset: anchorOffset(target), done: () => { if (target === document.getElementById("main")) target.focus?.({ preventScroll: true }); } });
      return;
    }
    e.preventDefault();
    document.body.classList.remove("menu-open");
    leave(url.href);
  });
  // back/forward from the cache: open the doors again
  addEventListener("pageshow", (e) => { if (e.persisted) { root.classList.remove("leaving", "sweep-out"); root.classList.add("loaded"); loader?.setAttribute("hidden", ""); } });
}

/* ---------- preview ribbon ---------- */
function ribbon() {
  if (!SITE.preview) return;
  const r = document.createElement("div");
  r.className = "preview-ribbon"; r.textContent = t("preview");
  document.querySelector("[data-header]")?.before(r);
}

/* ---------- cursor: three material samples (amber, linen, walnut) for a mouse or trackpad ----------
   They trail the pointer like a deck of samples, fan out over links and buttons, and become tall sample
   cards with a "View" tag over photos you can open. Form fields keep the normal text cursor. */
function swatchCursor() {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const el = document.createElement("div");
  el.className = "swatch-cursor"; el.setAttribute("aria-hidden", "true");
  el.innerHTML = `<span class="sw sw3"></span><span class="sw sw2"></span><span class="sw sw1"></span><span class="sw-tag">${t("cursor.view")}</span>`;
  document.body.append(el);
  root.classList.add("has-swatch");
  const tiles = [...el.querySelectorAll(".sw")].reverse(), tag = el.querySelector(".sw-tag");
  const pos = tiles.map(() => [-100, -100]);
  let mx = -100, my = -100, state = "", shown = false, running = false;
  const LINK = "a, button, summary, label, select, [role='button'], [role='tab'], .rail";
  const PHOTO = ".project, .g-media, .g-thumbs button, .viewer-thumbs button";
  const TEXT = "input:not([type='radio']):not([type='checkbox']), textarea, [contenteditable], iframe";
  const show = (on) => { if (on !== shown) { shown = on; el.classList.toggle("on", on); } };
  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    mx = e.clientX; my = e.clientY;
    if (!shown && !running) pos.forEach((p) => { p[0] = mx; p[1] = my; });
    const tg = e.target instanceof Element ? e.target : null;
    if (tg?.closest(TEXT)) { show(false); return; }
    show(true);
    const s = tg?.closest(PHOTO) ? "photo" : tg?.closest(LINK) ? "link" : "";
    if (s !== state) { state = s; el.classList.toggle("is-link", s === "link"); el.classList.toggle("is-photo", s === "photo"); }
    if (!running) { running = true; requestAnimationFrame(frame); }
  }, { passive: true });
  document.addEventListener("mouseleave", () => show(false));
  addEventListener("blur", () => show(false));
  // remember where the pointer was, so the next page shows the swatches in the same spot at once
  const save = () => { if (shown) try { sessionStorage.setItem("mh-cur", `${Math.round(mx)},${Math.round(my)}`); } catch {} };
  addEventListener("pagehide", save);
  addEventListener("pointerdown", save, { passive: true });
  try {
    const [x, y] = (sessionStorage.getItem("mh-cur") || "").split(",").map(Number);
    sessionStorage.removeItem("mh-cur");
    if (Number.isFinite(x) && Number.isFinite(y) && x >= 0 && y >= 0 && x <= innerWidth && y <= innerHeight) {
      mx = x; my = y; pos.forEach((p) => { p[0] = x; p[1] = y; });
      const tg = document.elementFromPoint(x, y);
      if (!tg?.closest(TEXT)) {
        state = tg?.closest(PHOTO) ? "photo" : tg?.closest(LINK) ? "link" : "";
        el.classList.toggle("is-link", state === "link"); el.classList.toggle("is-photo", state === "photo");
        el.style.transition = "none"; show(true); el.offsetWidth; el.style.transition = "";
        running = true; requestAnimationFrame(frame);
      }
    }
  } catch {}
  // the project viewer sits above the page: the cursor moves into it while it is open
  for (const d of document.querySelectorAll("dialog")) {
    new MutationObserver(() => (d.open ? d : document.body).append(el)).observe(d, { attributes: true, attributeFilter: ["open"] });
  }
  const FAN = { link: [[18, 14, 0], [40, 14, 0], [62, 14, 0]], photo: [[-46, 0, -8], [0, 0, 0], [46, 0, 8]] };
  const K = [.34, .2, .12];
  function frame() {
    const fan = FAN[state];
    let moving = false;
    tiles.forEach((tile, i) => {
      const gx = fan ? mx + fan[i][0] : mx + i * 3, gy = fan ? my + fan[i][1] : my + i * 3;
      const k = reduced ? 1 : K[i];
      pos[i][0] += (gx - pos[i][0]) * k; pos[i][1] += (gy - pos[i][1]) * k;
      if (Math.abs(gx - pos[i][0]) + Math.abs(gy - pos[i][1]) > .3) moving = true;
      const rot = fan ? fan[i][2] : Math.max(-25, Math.min(25, (pos[i][0] - mx) * .35));
      tile.style.transform = `translate3d(${pos[i][0]}px, ${pos[i][1]}px, 0) rotate(${rot}deg)`;
    });
    tag.style.transform = `translate3d(${pos[1][0]}px, ${pos[1][1] + 40}px, 0)`;
    if (moving) requestAnimationFrame(frame); else running = false;
  }
}

/* ---------- process steps: the one crossing the middle of the screen lights up ---------- */
function steps() {
  const items = document.querySelectorAll(".steps li");
  if (!items.length || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((list) => { for (const e of list) e.target.classList.toggle("lit", e.isIntersecting); },
    { rootMargin: "-42% 0px -42% 0px" });
  items.forEach((li) => io.observe(li));
}

/* ---------- scrollbar rail for laptops and PCs (the browser's own is hidden in site.css) ---------- */
function rail() {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const el = document.createElement("div");
  el.className = "rail"; el.setAttribute("aria-hidden", "true");
  el.innerHTML = '<span class="rail-thumb"></span>';
  document.body.append(el);
  const thumb = el.firstChild;
  let th = 0, room = 0, max = 0, idle;
  const update = () => {
    const doc = document.documentElement;
    max = doc.scrollHeight - innerHeight;
    el.classList.toggle("none", max <= 2);
    const h = el.clientHeight;
    th = Math.max(40, Math.round(h * innerHeight / doc.scrollHeight));
    room = h - th;
    thumb.style.height = th + "px";
    thumb.style.transform = `translateY(${max > 0 ? Math.round(room * scrollY / max) : 0}px)`;
  };
  addEventListener("scroll", () => {
    requestAnimationFrame(update);
    el.classList.add("active"); clearTimeout(idle);
    idle = setTimeout(() => el.classList.remove("active"), 900);
  }, { passive: true });
  addEventListener("resize", update);
  new ResizeObserver(update).observe(document.body);
  // drag the thumb
  thumb.addEventListener("pointerdown", (e) => {
    e.preventDefault(); e.stopPropagation();
    thumb.setPointerCapture(e.pointerId);
    const y0 = e.clientY, s0 = scrollY;
    el.classList.add("drag"); document.documentElement.classList.add("rail-drag");
    const move = (ev) => scrollTo(0, s0 + (ev.clientY - y0) * (room > 0 ? max / room : 0));
    const up = () => { el.classList.remove("drag"); document.documentElement.classList.remove("rail-drag"); thumb.removeEventListener("pointermove", move); };
    thumb.addEventListener("pointermove", move);
    thumb.addEventListener("pointerup", up, { once: true });
    thumb.addEventListener("pointercancel", up, { once: true });
  });
  // click the track: glide there
  el.addEventListener("pointerdown", (e) => {
    if (e.target === thumb) return;
    const r = el.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (e.clientY - r.top - th / 2) / (room || 1)));
    scrollTo({ top: p * max, behavior: reduced ? "auto" : "smooth" });
  });
  update();
}

/* ---------- keep the site on the device (sw.js) and download the rest in the background ---------- */
const PAGES = ["index.html", "about.html", "services.html", "courses.html", "projects.html", "contact.html"];
function offline() {
  if (!("serviceWorker" in navigator) || !/^https?:$/.test(location.protocol)) return;
  navigator.serviceWorker.register(new URL("sw.js", SITE_ROOT), { scope: new URL(SITE_ROOT).pathname }).catch(() => {});
  const c = navigator.connection;
  if (c?.saveData || /(^|-)2g$/.test(c?.effectiveType || "")) return; // the visitor asked to save data
  // once this page is open and quiet: every photo in the projects and services, and every image on the other pages
  onOpen(() => (window.requestIdleCallback || setTimeout)(async () => {
    const urls = new Set();
    const add = (p) => urls.add(new URL(p, SITE_ROOT).href);
    const both = (ph) => { if (ph.includes("/")) add(ph); else { add(photo(ph)); add(photoSm(ph)); } };
    for (const p of PROJECTS) (p.photos || []).forEach(both);
    for (const s of SERVICES) if (s.photo) both(s.photo);
    for (const pg of PAGES) {
      add(pg);
      try {
        const html = await (await fetch(new URL(pg, SITE_ROOT))).text();
        for (const m of html.matchAll(/assets\/img\/[^"'\s),]+/g)) add(m[0]);
      } catch { /* offline */ }
    }
    const reg = await navigator.serviceWorker.ready;
    reg.active?.postMessage({ type: "warm", urls: [...urls] });
  }, { timeout: 3000 }), 1200);
}

translate();
ribbon();
header();
footer();
fillContacts();
counters();
reveals();
parallax();
transitions();
runLoader();
offline();
rail();
steps();
swatchCursor();
root.classList.add("i18n-ready");

// Floating WhatsApp button: bottom right; drag it to any corner (remembered on this device).
waFloat({ href: waLink(), label: t("wa.label"), avoid: [".site-header"], storageKey: "mh-wa-corner" });
