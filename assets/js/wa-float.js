// Floating WhatsApp button. Tap it to open a WhatsApp chat; drag it to any corner of the screen
// (bottom right, bottom left, top right, top left), where it snaps and stays on later visits.
// Keyboard: focus it and press the arrow keys to send it to another corner.
// It moves out of the way of fixed bars (a sticky header at the top, a basket bar at the bottom):
// pass their selectors as `avoid`. Self-contained (its own styles), so other sites can use the file too.
//
//   import { waFloat } from "./wa-float.js";
//   waFloat({ href: "https://wa.me/96170000000", label: "Message us on WhatsApp", avoid: [".site-header", ".order-bar"] });

const CORNERS = ["br", "bl", "tr", "tl"];
const GAP = 20;          // distance from the screen edges
const CLEAR = 12;        // space kept above / below a bar it avoids
const DRAG_START = 6;    // px the pointer moves before a press becomes a drag

const CSS = `
.wa-float{position:fixed;z-index:var(--wa-z,54);width:var(--wa-size,58px);height:var(--wa-size,58px);border-radius:50%;
  display:grid;place-items:center;background:var(--wa-bg,#25D366);color:var(--wa-fg,#fff);
  box-shadow:0 10px 28px rgba(0,0,0,.18),0 2px 6px rgba(0,0,0,.12);touch-action:none;user-select:none;-webkit-user-select:none;
  -webkit-tap-highlight-color:transparent;cursor:grab;text-decoration:none;
  transition:box-shadow .2s ease,scale .25s cubic-bezier(.22,1,.36,1),opacity .3s ease;opacity:0}
.wa-float.wa-ready{opacity:1}
.wa-float svg{width:52%;height:52%;pointer-events:none}
.wa-float:hover{box-shadow:0 14px 34px rgba(0,0,0,.24),0 2px 6px rgba(0,0,0,.14)}
.wa-float:focus-visible{outline:3px solid var(--wa-ring,#128C7E);outline-offset:3px}
.wa-float.wa-dragging{cursor:grabbing;scale:1.08;transition:box-shadow .2s ease,scale .2s ease;box-shadow:0 20px 44px rgba(0,0,0,.28)}
.wa-float.wa-snap{transition:transform .42s cubic-bezier(.22,1,.36,1),box-shadow .2s ease,scale .25s ease}
.wa-float[data-corner="br"]{right:var(--wa-x);bottom:var(--wa-y)}
.wa-float[data-corner="bl"]{left:var(--wa-x);bottom:var(--wa-y)}
.wa-float[data-corner="tr"]{right:var(--wa-x);top:var(--wa-y)}
.wa-float[data-corner="tl"]{left:var(--wa-x);top:var(--wa-y)}
.wa-float::after{content:attr(data-tip);position:absolute;white-space:nowrap;font:500 13px/1 system-ui,sans-serif;
  background:#1f2a24;color:#fff;padding:8px 11px;border-radius:8px;opacity:0;pointer-events:none;transition:opacity .2s ease}
.wa-float[data-corner$="r"]::after{right:calc(100% + 10px)}
.wa-float[data-corner$="l"]::after{left:calc(100% + 10px)}
@media (hover:hover){.wa-float:hover:not(.wa-dragging)::after{opacity:1;transition-delay:.5s}}
.wa-float.wa-hidden{opacity:0;pointer-events:none}
@media (prefers-reduced-motion:reduce){.wa-float,.wa-float.wa-snap{transition:opacity .2s ease}}
@media print{.wa-float{display:none}}`;

const GLYPH = `<svg viewBox="0 0 32 32" aria-hidden="true" fill="currentColor"><path d="M16.04 3C8.86 3 3.02 8.83 3.02 16c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.75A13 13 0 0 0 16.04 29C23.2 29 29.04 23.17 29.04 16S23.2 3 16.04 3Zm0 23.8c-2.04 0-4.04-.55-5.78-1.59l-.41-.25-3.97 1.04 1.06-3.86-.27-.4A10.78 10.78 0 0 1 5.23 16c0-5.96 4.85-10.8 10.81-10.8S26.84 10.04 26.84 16 22 26.8 16.04 26.8Zm5.93-8.09c-.33-.16-1.93-.95-2.23-1.06-.3-.11-.52-.16-.73.16-.22.33-.84 1.06-1.03 1.28-.19.22-.38.24-.7.08-.33-.16-1.38-.51-2.62-1.62-.97-.86-1.62-1.93-1.81-2.25-.19-.33-.02-.5.14-.66.15-.15.33-.38.49-.57.16-.19.22-.33.33-.54.11-.22.05-.41-.03-.57-.08-.16-.73-1.76-1-2.41-.26-.63-.53-.55-.73-.56h-.62c-.22 0-.57.08-.87.41-.3.33-1.14 1.11-1.14 2.71s1.17 3.15 1.33 3.36c.16.22 2.3 3.5 5.56 4.91.78.34 1.39.54 1.86.69.78.25 1.49.21 2.05.13.63-.09 1.93-.79 2.2-1.55.27-.76.27-1.41.19-1.55-.08-.14-.3-.22-.62-.38Z"/></svg>`;

/**
 * @param {object} o
 * @param {string} o.href        the wa.me link
 * @param {string} [o.label]     accessible name and hover tip
 * @param {string} [o.corner]    starting corner the first time: "br" (default), "bl", "tr" or "tl"
 * @param {string[]} [o.avoid]   selectors of fixed bars to keep clear of
 * @param {string} [o.storageKey] where the chosen corner is remembered
 * @returns {{el: HTMLAnchorElement, setHref(h:string):void, setCorner(c:string):void, remove():void}}
 */
export function waFloat({ href, label = "WhatsApp", corner = "br", avoid = [], storageKey = "wa-float-corner" } = {}) {
  if (!href) return null;
  if (!document.getElementById("wa-float-css")) {
    const s = document.createElement("style"); s.id = "wa-float-css"; s.textContent = CSS; document.head.append(s);
  }
  const el = document.createElement("a");
  el.className = "wa-float";
  el.href = href; el.target = "_blank"; el.rel = "noopener";
  el.setAttribute("aria-label", label);
  el.dataset.tip = label;
  el.innerHTML = GLYPH;
  let saved = null;
  try { saved = localStorage.getItem(storageKey); } catch { /* private mode */ }
  el.dataset.corner = CORNERS.includes(saved) ? saved : CORNERS.includes(corner) ? corner : "br";
  document.body.append(el);

  /* ----- keep clear of fixed bars ----- */
  const visible = (n) => { const r = n.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(n).visibility !== "hidden" ? r : null; };
  function place() {
    const c = el.dataset.corner, top = c[0] === "t", left = c[1] === "l";
    const W = innerWidth, H = innerHeight, size = el.offsetWidth;
    const x0 = left ? GAP : W - GAP - size, x1 = x0 + size;
    // bars in the button's column, in its half of the screen, measured from its edge (top or bottom)
    const bars = [];
    for (const sel of avoid) for (const n of document.querySelectorAll(sel)) {
      if (n === el) continue;
      const r = visible(n); if (!r) continue;
      const pos = getComputedStyle(n).position;
      if (pos !== "fixed" && pos !== "sticky") continue;
      if (r.right < x0 || r.left > x1) continue;
      if (top && r.bottom < H / 2) bars.push([r.top, r.bottom]);
      if (!top && r.top > H / 2) bars.push([H - r.bottom, H - r.top]);
    }
    // push the button past each bar it would touch (stacked bars push it further)
    let y = GAP;
    for (const [near, far] of bars.sort((a, b) => a[0] - b[0])) if (near <= y + size && far > y - CLEAR) y = far + CLEAR;
    el.style.setProperty("--wa-x", `max(${GAP}px, env(safe-area-inset-${left ? "left" : "right"}))`);
    el.style.setProperty("--wa-y", `max(${y}px, env(safe-area-inset-${top ? "top" : "bottom"}))`);
  }
  let queued = false;
  const schedule = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; place(); }); } };
  place();
  requestAnimationFrame(() => el.classList.add("wa-ready"));
  addEventListener("resize", schedule);
  addEventListener("scroll", schedule, { passive: true });
  // the page changed (a bar opened or closed); its own style changes don't count
  const mo = new MutationObserver((list) => { if (list.some((m) => m.target !== el && !el.contains(m.target))) schedule(); });
  mo.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["class", "hidden", "style", "open"] });

  /* ----- move to a corner, animated from where it is now ----- */
  function setCorner(c, from) {
    if (!CORNERS.includes(c)) return;
    const before = from || el.getBoundingClientRect();
    el.classList.remove("wa-snap");
    el.style.transform = "";
    el.dataset.corner = c;
    place();
    const after = el.getBoundingClientRect();
    el.style.transform = `translate(${before.left - after.left}px, ${before.top - after.top}px)`;
    void el.offsetWidth;
    el.classList.add("wa-snap");
    el.style.transform = "";
    try { localStorage.setItem(storageKey, c); } catch { /* private mode */ }
  }

  /* ----- drag ----- */
  // move and release are followed on the whole window: a quick flick leaves the button at once
  let start = null, dragged = false;
  el.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    start = { x: e.clientX, y: e.clientY, id: e.pointerId };
    dragged = false;
    addEventListener("pointermove", move);
    addEventListener("pointerup", end);
    addEventListener("pointercancel", end);
  });
  function move(e) {
    if (!start || e.pointerId !== start.id) return;
    const dx = e.clientX - start.x, dy = e.clientY - start.y;
    if (!dragged && Math.hypot(dx, dy) < DRAG_START) return;
    if (!dragged) { dragged = true; el.classList.remove("wa-snap"); el.classList.add("wa-dragging"); }
    e.preventDefault();
    el.style.transform = `translate(${dx}px, ${dy}px)`;
  }
  function end(e) {
    if (!start || e.pointerId !== start.id) return;
    start = null;
    removeEventListener("pointermove", move);
    removeEventListener("pointerup", end);
    removeEventListener("pointercancel", end);
    if (!dragged) return;
    // the click that may follow a drag is swallowed below; clear the flag if none comes
    setTimeout(() => { dragged = false; }, 0);
    el.classList.remove("wa-dragging");
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    setCorner((cy < innerHeight / 2 ? "t" : "b") + (cx < innerWidth / 2 ? "l" : "r"), r);
  }
  // a drag is not a tap: don't open WhatsApp after one
  el.addEventListener("click", (e) => { if (dragged) { e.preventDefault(); dragged = false; } });
  el.addEventListener("dragstart", (e) => e.preventDefault());

  /* ----- keyboard ----- */
  el.addEventListener("keydown", (e) => {
    const c = el.dataset.corner;
    const next = { ArrowUp: "t" + c[1], ArrowDown: "b" + c[1], ArrowLeft: c[0] + "l", ArrowRight: c[0] + "r" }[e.key];
    if (next) { e.preventDefault(); if (next !== c) setCorner(next); }
  });

  return {
    el,
    setHref(h) { el.href = h; },
    setCorner,
    remove() { mo.disconnect(); removeEventListener("resize", schedule); removeEventListener("scroll", schedule); el.remove(); },
  };
}
