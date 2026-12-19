// Services: one section per service (from config.js) and a sticky index: pills on wide screens,
// a "current service / All 6" picker on phones and tablets. On phones the details fold behind a button.
import { SERVICES } from "./config.js";
import { t, L, esc, n, ICON, waLink, reveals, reduced, anchorOffset } from "./site.js";
import { src, srcSm } from "./cards.js";

const nav = document.querySelector("[data-svc-nav]");
const wrap = document.querySelector("[data-services]");

nav.innerHTML = SERVICES.map((s, i) => `<a href="#${esc(s.id)}" data-for="${esc(s.id)}"><span class="ltr">${n(i + 1, 2)}</span> ${esc(L(s).title)}</a>`).join("");

wrap.innerHTML = SERVICES.map((s, i) => {
  const x = L(s);
  return `<section class="svc ${i % 2 ? "svc-flip" : ""} ${i % 2 ? "section-dark" : "on-light"}" id="${esc(s.id)}">
    <div class="container svc-grid">
      <div class="svc-media">
        <div class="svc-arch mask-img"><img data-parallax="0.08" src="${esc(srcSm(s.photo))}" srcset="${esc(srcSm(s.photo))} 800w, ${esc(src(s.photo))} 1600w" sizes="(max-width: 900px) 100vw, 42vw" alt="" loading="lazy"></div>
        <span class="svc-bignum ltr" aria-hidden="true">${n(i + 1, 2)}</span>
      </div>
      <div class="svc-body">
        <p class="label reveal"><span class="ltr">${n(i + 1, 2)}</span> · ${t("services.label")}</p>
        <h2 class="split">${esc(x.title)}</h2>
        <p class="lead reveal svc-long">${esc(x.text)}</p>
        <p class="lead reveal svc-short-lead">${esc(x.short)}</p>
        <button class="svc-more" type="button" aria-expanded="false"><span>${t("services.details")}</span><i>${ICON.plus}</i></button>
        <div class="svc-cols">
          <p class="svc-cols-text">${esc(x.text)}</p>
          <div class="reveal"><h3 class="mini">${t("services.includes")}</h3>
            <ul class="checks">${x.includes.map((it) => `<li>${ICON.check}<span>${esc(it)}</span></li>`).join("")}</ul></div>
          <dl class="svc-facts reveal">
            <div><dt>${t("services.ideal")}</dt><dd>${esc(x.ideal)}</dd></div>
            <div><dt>${t("services.time")}</dt><dd>${esc(x.time)}</dd></div>
            <div><dt>${t("services.get")}</dt><dd>${esc(x.get)}</dd></div>
          </dl>
        </div>
        <div class="btn-row reveal">
          <a class="btn btn-solid" href="contact.html#book">${t("cta.book")}</a>
          <a class="btn btn-quiet" href="${waLink(t("services.msg") + x.title)}" target="_blank" rel="noopener">${ICON.wa}<span>${t("services.ask")}</span></a>
        </div>
      </div>
    </div>
  </section>`;
}).join("");

/* ---------- sticky index follows the section in view ---------- */
const links = [...nav.querySelectorAll("a")];
if ("IntersectionObserver" in window) {
  const obs = new IntersectionObserver((list) => {
    for (const en of list) if (en.isIntersecting) {
      for (const a of links) a.classList.toggle("on", a.dataset.for === en.target.id);
      setPick(en.target.id);
      nav.querySelector(".on")?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
    }
  }, { rootMargin: "-45% 0px -50% 0px" });
  for (const s of wrap.querySelectorAll(".svc")) obs.observe(s);
}

/* ---------- phones and tablets: the picker ---------- */
const pick = document.querySelector("[data-svc-pick]"), menu = document.querySelector("[data-svc-menu]");
menu.innerHTML = SERVICES.map((sv, i) => `<a href="#${esc(sv.id)}" data-for="${esc(sv.id)}"><span class="ltr">${n(i + 1, 2)}</span>${esc(L(sv).title)}</a>`).join("");
const setPick = (id) => {
  const i = Math.max(0, SERVICES.findIndex((sv) => sv.id === id));
  pick.querySelector("[data-pick-num]").textContent = n(i + 1, 2);
  pick.querySelector("[data-pick-name]").textContent = L(SERVICES[i]).title;
  for (const a of menu.querySelectorAll("a")) a.classList.toggle("on", a.dataset.for === SERVICES[i].id);
};
setPick(SERVICES[0].id);
const openMenu = (open) => {
  pick.setAttribute("aria-expanded", String(open));
  if (open) { menu.hidden = false; requestAnimationFrame(() => menu.classList.add("open")); }
  else { menu.classList.remove("open"); setTimeout(() => { if (pick.getAttribute("aria-expanded") === "false") menu.hidden = true; }, reduced ? 0 : 300); }
};
pick.addEventListener("click", () => openMenu(pick.getAttribute("aria-expanded") !== "true"));
menu.addEventListener("click", (e) => { if (e.target.closest("a")) openMenu(false); });
document.addEventListener("click", (e) => { if (!e.target.closest(".svc-nav")) openMenu(false); });
addEventListener("keydown", (e) => { if (e.key === "Escape") openMenu(false); });

/* ---------- phones: details fold behind a button ---------- */
for (const btn of wrap.querySelectorAll(".svc-more")) {
  const box = btn.nextElementSibling;
  btn.addEventListener("click", () => {
    const open = btn.getAttribute("aria-expanded") !== "true";
    btn.setAttribute("aria-expanded", String(open));
    if (open) {
      box.classList.add("open");
      if (!reduced) box.animate([{ height: "0px", opacity: 0 }, { height: box.scrollHeight + "px", opacity: 1 }], { duration: 480, easing: "cubic-bezier(.22,1,.36,1)" });
    } else if (reduced) box.classList.remove("open");
    else box.animate([{ height: box.scrollHeight + "px", opacity: 1 }, { height: "0px", opacity: 0 }], { duration: 320, easing: "cubic-bezier(.4,0,.2,1)" }).onfinish = () => box.classList.remove("open");
  });
}

reveals();
// arriving from Home with #service: jump to it once the sections exist
if (location.hash) {
  const el = document.getElementById(location.hash.slice(1));
  if (el) scrollTo(0, el.getBoundingClientRect().top + scrollY - anchorOffset(el));
}
