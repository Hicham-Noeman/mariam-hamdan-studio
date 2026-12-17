// Contact: one booking card. Visitors see Mariam's free times in the booking calendar (SITE.calendarUrl:
// Cal.com, Google appointment schedule or Calendly) and book a meeting or a call there. Until a calendar
// is connected, the card shows a short request form instead, sent as a WhatsApp message.
// contact.html#book (and the older #request) glide the visitor to the card with a soft glow.
import { SITE } from "./config.js";
import { t, L, n, waLink, ICON, toast, reveals, isAr, smoothTo, onOpen } from "./site.js";

/* ---------- booking calendar, or the stand-in form ---------- */
const cal = document.querySelector("[data-calendar]");
if (SITE.calendarUrl) {
  // Cal.com, Calendly and Google's "website embed" link are shown right here; Google's short share link
  // (calendar.app.google) refuses that, so it opens in a new tab.
  const inline = !/calendar\.app\.google/.test(SITE.calendarUrl);
  cal.innerHTML = (inline ? `<iframe class="calendar-frame" src="${SITE.calendarUrl}" title="${t("contact.cal.title")}" loading="lazy"></iframe>` : "") +
    `<div class="btn-row on-light" style="margin-top:1rem"><a class="btn ${inline ? "btn-quiet btn-sm" : "btn-solid"}" href="${SITE.calendarUrl}" target="_blank" rel="noopener">${ICON.cal}<span>${t("contact.cal.open")}</span></a></div>`;
} else {
  cal.remove();
  document.querySelector("[data-fallback]").hidden = false;
}

/* ---------- the studio, in one line ---------- */
document.querySelector("[data-studio-line]").innerHTML =
  `${ICON.pin}<span><a href="${SITE.mapUrl}" target="_blank" rel="noopener">${L(SITE.address)}</a><br><small>${t("contact.by.appt")}</small></span>`;

/* ---------- arriving with #book: glide to the card, a soft glow ---------- */
const card = document.querySelector("[data-contact-card]");
const wanted = () => ["book", "request", "booking"].includes(location.hash.slice(1));
function arrive(delay) {
  const glow = () => { card.classList.remove("arrive"); void card.offsetWidth; card.classList.add("arrive"); };
  onOpen(() => smoothTo(card, { offset: (document.querySelector(".site-header")?.offsetHeight || 0) + 24, done: glow }), delay);
}
if (wanted()) { scrollTo(0, 0); arrive(150); }
addEventListener("hashchange", () => { if (wanted()) arrive(0); });

/* ---------- request form: call or visit -> day -> that day's free times -> details -> WhatsApp ---------- */
const form = document.querySelector("[data-request]");
const loc = isAr ? "ar-LB" : "en-GB";
const daysBox = form.querySelector("[data-days]"), timesBox = form.querySelector("[data-times]");
const timeField = form.querySelector("[data-time-field]"), hint = form.querySelector("[data-time-hint]");
const iso = (x) => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
const mins = (hm) => { const [h, m] = hm.split(":").map(Number); return h * 60 + m; };
const clock = (m) => new Date(2000, 0, 1, Math.floor(m / 60), m % 60).toLocaleTimeString(isAr ? "ar-LB" : "en-US", { hour: "numeric", minute: "2-digit" });

// the next 12 days the studio is open (SITE.hours), from tomorrow
const openDays = [];
for (const d = new Date(); openDays.length < 12; ) { d.setDate(d.getDate() + 1); d.setHours(12, 0, 0, 0); if (SITE.hours?.[d.getDay()]) openDays.push(new Date(d)); }
daysBox.innerHTML = openDays.map((x) => `<label><input type="radio" name="date" value="${iso(x)}"><span><small>${x.toLocaleDateString(loc, { weekday: "short" })}</small><b>${n(x.getDate())}</b><small>${x.toLocaleDateString(loc, { month: "short" })}</small></span></label>`).join("");

// picking a day shows its times, then glides down to them
function showTimes(day) {
  const [from, to] = SITE.hours[day.getDay()], step = SITE.slotMinutes || 60, slots = [];
  for (let m = mins(from); m <= mins(to); m += step) slots.push(m);
  timesBox.innerHTML = slots.map((m) => `<label><input type="radio" name="time" value="${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}"><span>${clock(m)}</span></label>`).join("");
  hint.textContent = `${t("contact.f.times.for")} ${day.toLocaleDateString(loc, { weekday: "long", day: "numeric", month: "long" })}`;
  timeField.classList.remove("ready"); void timeField.offsetWidth; timeField.classList.add("ready");
  timesBox.removeAttribute("aria-invalid");
}
daysBox.addEventListener("change", (e) => {
  const day = new Date(e.target.value + "T12:00");
  daysBox.removeAttribute("aria-invalid");
  showTimes(day);
  const r = timeField.getBoundingClientRect();
  if (r.bottom > innerHeight - 40) smoothTo(timeField, { offset: (document.querySelector(".site-header")?.offsetHeight || 0) + 24 });
});
// after the time, on to the name
timesBox.addEventListener("change", () => {
  timesBox.removeAttribute("aria-invalid");
  const name = form.querySelector("#r-name");
  if (!name.value.trim() && name.getBoundingClientRect().bottom > innerHeight - 40) smoothTo(name.closest(".row") || name, { offset: (document.querySelector(".site-header")?.offsetHeight || 0) + 24 });
});

const label = (name, value) => {
  const sp = form.querySelector(`input[name="${name}"][value="${value}"] + span`);
  return (sp?.querySelector("b")?.textContent || sp?.textContent || value).trim();
};
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(form);
  const bad = [];
  const flag = (el, on) => { if (on) { el.setAttribute("aria-invalid", "true"); bad.push(el); } else el.removeAttribute("aria-invalid"); };
  flag(daysBox, !f.get("date"));
  flag(timesBox, !!f.get("date") && !f.get("time"));
  for (const el of form.querySelectorAll("[required]")) {
    const no = !el.value.trim();
    el.setAttribute("aria-invalid", String(no));
    if (no) bad.push(el);
  }
  if (bad.length) {
    const first = bad[0];
    smoothTo(first.closest(".field") || first, { offset: (document.querySelector(".site-header")?.offsetHeight || 0) + 24, done: () => first.focus?.({ preventScroll: true }) });
    return;
  }
  const day = new Date(f.get("date") + "T12:00").toLocaleDateString(loc, { weekday: "long", day: "numeric", month: "long" });
  const lines = [
    t("contact.msg.head"),
    "",
    `${t("contact.f.name")}: ${f.get("name").trim()}`,
    `${t("contact.f.phone")}: ${f.get("phone").trim()}`,
    `${t("contact.f.type")}: ${label("type", f.get("type"))}`,
    `${t("contact.f.date")}: ${day}`,
    `${t("contact.f.time")}: ${label("time", f.get("time"))}`,
    f.get("about").trim() ? `${t("contact.f.about")}: ${f.get("about").trim()}` : null,
  ].filter((l) => l !== null);
  const url = waLink("\n" + lines.join("\n"));
  // phones (and in-app browsers) often block new tabs: there, go straight to WhatsApp
  if (matchMedia("(pointer: coarse)").matches) { location.href = url; return; }
  window.open(url, "_blank", "noopener");
  toast(t("contact.f.sent"));
});
form.addEventListener("input", (e) => { if (e.target.hasAttribute("aria-invalid") && e.target.value.trim()) e.target.setAttribute("aria-invalid", "false"); });

reveals();
