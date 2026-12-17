// Home: hero slideshow, marquee, selected work and the services list with hover previews.
import { SERVICES, PROJECTS } from "./config.js";
import { t, L, esc, n, reveals, reduced } from "./site.js";
import { projectCard, src, srcSm } from "./cards.js";

/* ---------- hero slideshow: slow crossfade with a gentle zoom ---------- */
const show = document.querySelector("[data-slideshow]");
if (show) {
  const imgs = [...show.querySelectorAll("img")], num = document.querySelector("[data-slide-num]");
  const bar = document.querySelector(".hero-bar i");
  let at = 0;
  const go = (i) => {
    imgs[at].classList.remove("on"); at = (i + imgs.length) % imgs.length; imgs[at].classList.add("on");
    if (num) num.textContent = `${n(at + 1, 2)} / ${n(imgs.length, 2)}`;
    if (bar) { bar.style.animation = "none"; void bar.offsetWidth; bar.style.animation = ""; }
  };
  if (num) num.textContent = `${n(1, 2)} / ${n(imgs.length, 2)}`;
  if (!reduced) setInterval(() => { if (!document.hidden) go(at + 1); }, 6000);
}

/* ---------- marquee of what we design ---------- */
const mq = document.querySelector("[data-marquee]");
if (mq) {
  const words = t("home.marquee").split("|");
  const row = words.map((w) => `<span>${esc(w)}</span><i aria-hidden="true"></i>`).join("");
  mq.innerHTML = `<div>${row}</div><div>${row}</div>`;
}

/* ---------- selected work: featured projects first ---------- */
const work = document.querySelector("[data-work]");
if (work) {
  const list = [...PROJECTS.filter((p) => p.featured), ...PROJECTS.filter((p) => !p.featured)].slice(0, 4);
  work.innerHTML = list.map((p, i) => projectCard(p, i, { link: true })).join("");
  for (const c of work.children) c.classList.add("reveal");
}

/* ---------- services list; on a mouse, a photo follows the pointer ---------- */
const listEl = document.querySelector("[data-svc-list]");
const preview = document.querySelector("[data-svc-preview]");
if (listEl) {
  listEl.innerHTML = SERVICES.map((s, i) => {
    const x = L(s);
    return `<li class="reveal" style="--d:${(i * 0.06).toFixed(2)}s"><a href="services.html#${esc(s.id)}" data-photo="${esc(s.photo)}">
      <span class="svc-num ltr">${n(i + 1, 2)}</span>
      <span class="svc-thumb"><img src="${esc(srcSm(s.photo))}" alt="" loading="lazy"></span>
      <span class="svc-title">${esc(x.title)}</span>
      <span class="svc-short">${esc(x.short)}</span>
      <span class="svc-go" aria-hidden="true">→</span>
    </a></li>`;
  }).join("");
  if (preview && matchMedia("(hover: hover) and (pointer: fine)").matches && !reduced) {
    preview.innerHTML = SERVICES.map((s) => `<img src="${esc(src(s.photo))}" data-for="${esc(s.photo)}" alt="" loading="lazy">`).join("");
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0;
    const loop = () => { cx += (x - cx) * 0.14; cy += (y - cy) * 0.14; preview.style.transform = `translate(${cx}px, ${cy}px)`; raf = requestAnimationFrame(loop); };
    listEl.addEventListener("pointermove", (e) => { x = e.clientX; y = e.clientY; });
    listEl.addEventListener("pointerover", (e) => {
      const a = e.target.closest("a[data-photo]"); if (!a) return;
      for (const img of preview.children) img.classList.toggle("on", img.dataset.for === a.dataset.photo);
    });
    listEl.addEventListener("pointerenter", (e) => { x = cx = e.clientX; y = cy = e.clientY; preview.classList.add("show"); if (!raf) raf = requestAnimationFrame(loop); });
    listEl.addEventListener("pointerleave", () => { preview.classList.remove("show"); cancelAnimationFrame(raf); raf = 0; });
  }
}

reveals();
