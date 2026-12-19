// Courses: three ways to learn, one tab each. Package (the full programme), By course (one card per course)
// and Private (one-to-one). Everything comes from COURSES in config.js; the open tab follows the #hash.
import { COURSES } from "./config.js";
import { t, L, esc, n, ICON, waLink, reveals, reduced, isAr } from "./site.js";
import { src, srcSm } from "./cards.js";

const tabs = document.querySelector("[data-course-tabs]");
const pill = tabs.querySelector(".tabs-pill");
const wrap = document.querySelector("[data-course-panels]");
const { list, package: pkg, private: priv } = COURSES;

/* ---------- formatting ---------- */
// prices stay "$1,200" in both languages, as they are written in Lebanon; \u2066…\u2069 keeps them whole inside Arabic text
const money = (x) => "\u2066" + new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(x) + "\u2069";
const date = (iso) => (iso ? new Date(iso + "T12:00").toLocaleDateString(isAr ? "ar-LB-u-nu-arab" : "en-GB", { day: "numeric", month: "long", year: "numeric" }) : t("courses.ondemand"));
const weeks = (w) => (w === 1 ? t("courses.weeks1") : w === 2 ? t("courses.weeks2") : t(w <= 10 ? "courses.weeks" : "courses.weeksMany", { n: n(w) }));
const seats = (s) => t(s <= 10 ? "courses.seatsFew" : "courses.seatsN", { n: n(s) });
const photo = (p, sizes, alt = "") => `<img src="${esc(srcSm(p))}" srcset="${esc(srcSm(p))} 800w, ${esc(src(p))} 1600w" sizes="${sizes}" alt="${esc(alt)}" loading="lazy">`;
const checks = (items) => `<ul class="checks">${items.map((it) => `<li>${ICON.check}<span>${esc(it)}</span></li>`).join("")}</ul>`;
const waBtn = (cls, msg, label) => `<a class="btn ${cls}" href="${waLink(msg)}" target="_blank" rel="noopener">${ICON.wa}<span>${label}</span></a>`;

/* ---------- Package ---------- */
const separate = list.reduce((sum, c) => sum + (c.fee || 0), 0);
const totalWeeks = list.reduce((sum, c) => sum + (c.weeks || 0), 0);
const px = L(pkg);
const packageHTML = `
  <section class="course-panel section-dark grain" id="package" role="tabpanel" aria-labelledby="tab-package">
    <div class="container course-split">
      <div class="course-media"><div class="course-photo mask-img">${photo(pkg.photo, "(max-width: 900px) 100vw, 42vw")}</div></div>
      <div class="course-body">
        <p class="label reveal">${t("courses.tab.package")}</p>
        <h2 class="split">${esc(px.title)}</h2>
        <p class="lead reveal">${esc(px.text)}</p>
        <div class="course-price reveal">
          <b>${money(pkg.fee)}</b>
          ${separate > pkg.fee ? `<span>${t("courses.separately", { x: money(separate) })}</span><em class="course-save">${t("courses.save", { x: money(separate - pkg.fee) })}</em>` : ""}
        </div>
        <dl class="course-facts reveal">
          <div><dt>${t("courses.starts")}</dt><dd>${esc(date(pkg.start))}</dd></div>
          <div><dt>${t("courses.duration")}</dt><dd>${esc(weeks(totalWeeks))}</dd></div>
          <div><dt>${t("courses.seats")}</dt><dd>${esc(seats(pkg.seats))}</dd></div>
        </dl>
        <div class="course-cols reveal">
          <div><h3 class="mini">${t("courses.incl")}</h3>
            <ol class="course-steps">${list.map((c, i) => `<li><span class="ltr">${n(i + 1, 2)}</span><span>${esc(L(c).title)}</span><small>${esc(weeks(c.weeks))}</small></li>`).join("")}</ol></div>
          <div><h3 class="mini">${t("courses.plus")}</h3>${checks(px.extras)}</div>
        </div>
        <div class="btn-row reveal">
          ${waBtn("btn-solid", t("courses.msg") + px.title, t("courses.register"))}
          <a class="btn btn-quiet" href="contact.html#book">${t("cta.book")}</a>
        </div>
      </div>
    </div>
  </section>`;

/* ---------- By course ---------- */
const singleHTML = `
  <section class="course-panel section on-light" id="single" role="tabpanel" aria-labelledby="tab-single">
    <div class="container">
      <div class="course-grid">${list.map((c, i) => {
        const x = L(c);
        return `<article class="course-card reveal" style="--i:${i}">
          <div class="course-card-photo">${photo(c.photo, "(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw")}</div>
          <div class="course-card-body">
            <p class="course-card-meta"><span class="ltr">${n(i + 1, 2)}</span> · ${esc(weeks(c.weeks))}</p>
            <h3>${esc(x.title)}</h3>
            <p>${esc(x.text)}</p>
            <h4 class="mini">${t("courses.learn")}</h4>
            ${checks(x.topics)}
            <dl class="course-card-facts">
              <div><dt>${t("courses.starts")}</dt><dd>${esc(date(c.start))}</dd></div>
              <div><dt>${t("courses.seats")}</dt><dd>${esc(seats(c.seats))}</dd></div>
            </dl>
            <div class="course-card-foot">
              <b class="course-fee">${money(c.fee)}</b>
              ${waBtn("btn-solid", t("courses.msg") + x.title, t("courses.register"))}
            </div>
          </div>
        </article>`;
      }).join("")}</div>
    </div>
  </section>`;

/* ---------- Private ---------- */
const vx = L(priv);
const privateHTML = `
  <section class="course-panel section-dark grain" id="private" role="tabpanel" aria-labelledby="tab-private">
    <div class="container course-split course-split-flip">
      <div class="course-media"><div class="course-photo mask-img">${photo(priv.photo, "(max-width: 900px) 100vw, 42vw")}</div></div>
      <div class="course-body">
        <p class="label reveal">${t("courses.tab.private")}</p>
        <h2 class="split">${esc(vx.title)}</h2>
        <p class="lead reveal">${esc(vx.text)}</p>
        <div class="course-price reveal"><span>${t("courses.private.from")}</span><b>${money(priv.feeHour)}</b><span>${t("courses.private.hour")}</span></div>
        <div class="course-points reveal">${checks(vx.points)}</div>
        <div class="btn-row reveal">
          ${waBtn("btn-solid", t("courses.private.msg"), t("courses.private.request"))}
          <a class="btn btn-quiet" href="contact.html#book">${t("cta.book")}</a>
        </div>
      </div>
    </div>
  </section>`;

wrap.innerHTML = packageHTML + singleHTML + privateHTML;

/* ---------- tabs ---------- */
const buttons = [...tabs.querySelectorAll("[data-tab]")];
const panels = [...wrap.querySelectorAll(".course-panel")];
const ids = panels.map((p) => p.id);

function place() {
  const b = tabs.querySelector('[aria-selected="true"]'); if (!b) return;
  pill.style.width = b.offsetWidth + "px";
  pill.style.transform = `translateX(${b.offsetLeft}px)`;
}

function show(id, { focus = false, scroll = false } = {}) {
  if (!ids.includes(id)) id = ids[0];
  for (const b of buttons) {
    const on = b.dataset.tab === id;
    b.setAttribute("aria-selected", String(on));
    b.tabIndex = on ? 0 : -1;
    if (on && focus) b.focus();
  }
  for (const p of panels) {
    const on = p.id === id;
    p.hidden = !on;
    if (on && !reduced) p.animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], { duration: 520, easing: "cubic-bezier(.22,1,.36,1)" });
  }
  place();
  reveals(wrap);
  // after a switch further down the page, come back up to the start of the new panel
  if (scroll && scrollY > barTop()) scrollTo({ top: barTop(), behavior: reduced ? "auto" : "smooth" });
}
/** The scroll position where the tab bar meets the header. */
function barTop() {
  const bar = document.querySelector(".course-bar");
  return wrap.getBoundingClientRect().top + scrollY - bar.offsetHeight - (document.querySelector(".site-header")?.offsetHeight || 0);
}

tabs.addEventListener("click", (e) => {
  const b = e.target.closest("[data-tab]"); if (!b) return;
  history.replaceState(null, "", "#" + b.dataset.tab);
  show(b.dataset.tab, { scroll: true });
});
// arrow keys move between tabs, as screen readers expect
tabs.addEventListener("keydown", (e) => {
  const i = buttons.indexOf(document.activeElement); if (i < 0) return;
  const step = { ArrowRight: 1, ArrowLeft: -1, Home: -i, End: buttons.length - 1 - i }[e.key];
  if (step == null) return;
  e.preventDefault();
  const dir = document.documentElement.dir === "rtl" && (e.key === "ArrowRight" || e.key === "ArrowLeft") ? -step : step;
  const next = buttons[(i + dir + buttons.length) % buttons.length];
  history.replaceState(null, "", "#" + next.dataset.tab);
  show(next.dataset.tab, { focus: true });
});
addEventListener("hashchange", () => show(location.hash.slice(1)));
addEventListener("resize", place);
document.fonts?.ready.then(place);

show(location.hash.slice(1));
// arriving with #single or #private: open at that panel, just under the bar
if (ids.includes(location.hash.slice(1))) requestAnimationFrame(() => scrollTo(0, barTop()));
