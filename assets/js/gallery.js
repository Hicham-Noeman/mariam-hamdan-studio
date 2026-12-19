// Projects page: projects from config.js as large chapters, filtered by place (All / Lebanon / UAE),
// each opening a full viewer with its photos. The address follows the filter (projects.html#lebanon, #uae)
// and can open a project directly (projects.html#achrafieh-apartment, linked from Home).
import { SITE, PROJECTS } from "./config.js";
import { t, L, esc, n, waLink, ICON, reveals, isAr, reduced } from "./site.js";
import { placeName, slugFor, src, srcSm } from "./cards.js";

const grid = document.querySelector("[data-projects]");
const tabs = document.querySelector("[data-tabs]");
const pill = tabs.querySelector(".tabs-pill");
const empty = document.querySelector("[data-empty]");
const countText = document.querySelector("[data-count-text]");

/** One project as a chapter: large photo, number, story, a strip of its photos. */
function chapter(p, i) {
  const x = L(p), photos = p.photos || [], cover = photos[0];
  return `<article class="g-item${i % 2 ? " g-flip" : ""}" data-project-item="${esc(p.id)}" data-loc="${esc(p.location)}">
    <button type="button" class="g-media" data-open="${esc(p.id)}" aria-label="${esc(t("gallery.view") + ": " + x.title)}">
      <span class="g-frame mask-img">${cover ? `<img data-parallax="0.06" src="${esc(srcSm(cover))}" srcset="${esc(srcSm(cover))} 800w, ${esc(src(cover))} 1600w" sizes="(max-width: 900px) 100vw, 58vw" alt="${esc(x.title)}" loading="lazy">` : ""}</span>
      <span class="g-cursor" aria-hidden="true">${t("gallery.view.short")}</span>
    </button>
    <div class="g-info">
      <span class="g-num ltr" aria-hidden="true">${n(i + 1, 2)}</span>
      <p class="label reveal">${esc(placeName(p.location))} · ${n(p.year)}</p>
      <h2 class="split">${esc(x.title)}</h2>
      <p class="g-meta reveal">${esc(x.place)} · ${esc(x.type)}</p>
      <p class="g-text reveal">${esc(x.text)}</p>
      <div class="g-thumbs stagger">${photos.map((ph, k) => `<button type="button" data-open="${esc(p.id)}" data-k="${k}" aria-label="${esc(x.title)}, ${t("gallery.photo")} ${n(k + 1)}"><img src="${esc(srcSm(ph))}" alt="" loading="lazy"></button>`).join("")}</div>
      <button type="button" class="link reveal" data-open="${esc(p.id)}"><span>${t("gallery.view")}</span> <span class="arrow">→</span></button>
    </div>
  </article>`;
}
grid.innerHTML = PROJECTS.map(chapter).join("");

// the "View" bubble follows the pointer over a photo (mouse only)
if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
  grid.addEventListener("pointermove", (e) => {
    const m = e.target.closest(".g-media"); if (!m) return;
    const r = m.getBoundingClientRect();
    m.style.setProperty("--cx", e.clientX - r.left + "px"); m.style.setProperty("--cy", e.clientY - r.top + "px");
  });
}

const filters = [["all", t("gallery.all"), PROJECTS.length], ...Object.keys(SITE.locations).map((k) => [slugFor(k), placeName(k, true), PROJECTS.filter((p) => p.location === k).length])];
tabs.insertAdjacentHTML("beforeend", filters.map(([key, label, count]) => `<button type="button" role="tab" data-filter="${key}">${esc(label)}<span class="count">${n(count)}</span></button>`).join(""));

function movePill() {
  const b = tabs.querySelector('[aria-selected="true"]'); if (!b) return;
  pill.style.width = b.offsetWidth + "px";
  pill.style.transform = `translateX(${b.offsetLeft}px)`;
}
let current = null;
function show(key, animate = true) {
  if (!filters.some(([k]) => k === key)) key = "all";
  if (key === current) return;
  current = key;
  for (const b of tabs.querySelectorAll("button")) b.setAttribute("aria-selected", String(b.dataset.filter === key));
  movePill();
  const items = [...grid.children];
  const apply = () => {
    let shown = 0;
    for (const item of items) {
      const on = key === "all" || slugFor(item.dataset.loc) === key;
      item.classList.toggle("hide", !on);
      if (!on) continue;
      item.classList.toggle("g-flip", shown % 2 === 1);
      item.querySelector(".g-num").textContent = n(++shown, 2);
    }
    empty.hidden = shown > 0;
    countText.textContent = t("gallery.count", { n: n(shown) });
    grid.classList.remove("fading");
    dispatchEvent(new Event("scroll"));
  };
  if (animate && !reduced) { grid.classList.add("fading"); setTimeout(apply, 380); } else apply();
}
tabs.addEventListener("click", (e) => {
  const b = e.target.closest("[data-filter]"); if (!b) return;
  history.replaceState(null, "", b.dataset.filter === "all" ? location.pathname + location.search : "#" + b.dataset.filter);
  show(b.dataset.filter);
});
addEventListener("resize", movePill);
document.fonts?.ready.then(movePill);

/* ---------- project viewer ---------- */
const dlg = document.querySelector("dialog.viewer");
const stage = dlg.querySelector("[data-slides]");
const thumbs = dlg.querySelector("[data-thumbs]");
let at = 0, count = 0, pi = 0;
function go(i, dir = 1) {
  const slides = stage.children;
  const next = (i + count) % count;
  if (slides[at] && next !== at) { slides[at].classList.remove("on"); slides[at].dataset.out = dir > 0 ? "next" : "prev"; }
  at = next;
  slides[at].removeAttribute("data-out"); slides[at].dataset.in = dir > 0 ? "next" : "prev";
  void slides[at].offsetWidth; slides[at].classList.add("on");
  thumbs.querySelectorAll("button").forEach((b, j) => b.setAttribute("aria-current", String(j === at)));
  dlg.querySelector("[data-count]").textContent = `${n(at + 1, 2)} / ${n(count, 2)}`;
}
function open(id, k = 0) {
  const i = PROJECTS.findIndex((p) => p.id === id); if (i < 0) return;
  pi = i;
  const p = PROJECTS[i], x = L(p), photos = p.photos || [];
  count = photos.length;
  stage.innerHTML = photos.map((ph, k) => `<div class="slide"><img src="${esc(src(ph))}" alt="${esc(x.title)}, ${t("gallery.photo")} ${n(k + 1)}"${k ? ' loading="lazy"' : ""}></div>`).join("");
  thumbs.innerHTML = photos.map((ph, k) => `<button type="button" data-k="${k}" aria-label="${t("gallery.photo")} ${n(k + 1)}"><img src="${esc(srcSm(ph))}" alt=""></button>`).join("");
  dlg.querySelector(".viewer-nav").hidden = count < 2;
  dlg.querySelector("[data-v-place]").textContent = `${placeName(p.location)} · ${n(p.year)}`;
  dlg.querySelector("[data-v-title]").textContent = x.title;
  dlg.querySelector("[data-v-meta]").textContent = `${x.place} · ${x.type}`;
  dlg.querySelector("[data-v-text]").textContent = x.text;
  const wa = dlg.querySelector("[data-v-wa]");
  wa.href = waLink(t("gallery.similar.msg", { p: x.title }));
  wa.innerHTML = `${ICON.wa}<span>${t("gallery.similar")}</span>`;
  const prevP = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length], nextP = PROJECTS[(i + 1) % PROJECTS.length];
  dlg.querySelector("[data-v-prevp]").innerHTML = `<span class="arrow back">←</span> ${esc(L(prevP).title)}`;
  dlg.querySelector("[data-v-nextp]").innerHTML = `${esc(L(nextP).title)} <span class="arrow">→</span>`;
  at = Math.min(k, count - 1); stage.children[at]?.classList.add("on");
  go(at);
  dlg.querySelector(".viewer-text").scrollTop = 0;
  if (!dlg.open) { dlg.showModal(); document.body.classList.add("menu-open"); }
  history.replaceState(null, "", "#" + p.id);
}
function close() {
  dlg.classList.add("closing");
  setTimeout(() => { dlg.close(); dlg.classList.remove("closing"); }, reduced ? 0 : 280);
}
dlg.addEventListener("close", () => {
  document.body.classList.remove("menu-open");
  history.replaceState(null, "", current && current !== "all" ? "#" + current : location.pathname + location.search);
  grid.querySelector(`[data-open="${PROJECTS[pi].id}"]`)?.focus({ preventScroll: true });
});
grid.addEventListener("click", (e) => { const b = e.target.closest("[data-open]"); if (b) open(b.dataset.open, Number(b.dataset.k) || 0); });
thumbs.addEventListener("click", (e) => { const b = e.target.closest("[data-k]"); if (b) go(Number(b.dataset.k), Number(b.dataset.k) > at ? 1 : -1); });
dlg.querySelector("[data-prev]").addEventListener("click", () => go(at - 1, -1));
dlg.querySelector("[data-next]").addEventListener("click", () => go(at + 1, 1));
dlg.querySelector("[data-v-prevp]").addEventListener("click", () => open(PROJECTS[(pi - 1 + PROJECTS.length) % PROJECTS.length].id));
dlg.querySelector("[data-v-nextp]").addEventListener("click", () => open(PROJECTS[(pi + 1) % PROJECTS.length].id));
dlg.querySelector("[data-close]").addEventListener("click", close);
dlg.addEventListener("cancel", (e) => { e.preventDefault(); close(); });
dlg.addEventListener("click", (e) => { if (e.target === dlg) close(); });
// arrow keys follow the screen: in Arabic the next photo is to the left
dlg.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") go(at + (isAr ? -1 : 1), isAr ? -1 : 1);
  if (e.key === "ArrowLeft") go(at - (isAr ? -1 : 1), isAr ? 1 : -1);
});
// swipe on touch screens
let sx = null;
stage.addEventListener("pointerdown", (e) => { sx = e.clientX; });
stage.addEventListener("pointerup", (e) => {
  if (sx == null) return; const dx = e.clientX - sx; sx = null;
  if (Math.abs(dx) < 40 || count < 2) return;
  const forward = (dx < 0) !== isAr; go(at + (forward ? 1 : -1), forward ? 1 : -1);
});
for (const [sel, key] of [["[data-prev]", "gallery.prev"], ["[data-next]", "gallery.next"], ["[data-close]", "gallery.close"]]) dlg.querySelector(sel).setAttribute("aria-label", t(key));
for (const el of dlg.querySelectorAll("[data-icon]")) el.innerHTML = ICON[el.dataset.icon] || "";

/* ---------- start from the address ---------- */
const hash = location.hash.slice(1);
const fromProject = PROJECTS.some((p) => p.id === hash);
show(fromProject ? "all" : hash, false);
reveals();
if (fromProject) setTimeout(() => open(hash), 600);
addEventListener("hashchange", () => { const h = location.hash.slice(1); if (PROJECTS.some((p) => p.id === h)) open(h); else show(h); });
