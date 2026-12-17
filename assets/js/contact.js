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

/* ---------- request form -> WhatsApp ---------- */
const form = document.querySelector("[data-request]");
const label = (name, value) => {
  const sp = form.querySelector(`input[name="${name}"][value="${value}"] + span`);
  return (sp?.querySelector("b")?.textContent || sp?.textContent || value).trim();
};
form.addEventListener("submit", (e) => {
  e.preventDefault();
  let firstBad = null;
  for (const el of form.querySelectorAll("[required]")) {
    const bad = !el.value.trim();
    el.setAttribute("aria-invalid", String(bad));
    if (bad && !firstBad) firstBad = el;
  }
  if (firstBad) return firstBad.focus();
  const f = new FormData(form);
  const time = label("time", f.get("time"));
  const date = f.get("date") && f.get("date") !== "any" ? new Date(f.get("date") + "T12:00").toLocaleDateString(isAr ? "ar-LB" : "en-GB", { weekday: "long", day: "numeric", month: "long" }) : t("contact.f.anyday");
  const lines = [
    t("contact.msg.head"),
    "",
    `${t("contact.f.name")}: ${f.get("name").trim()}`,
    `${t("contact.f.phone")}: ${f.get("phone").trim()}`,
    `${t("contact.f.type")}: ${label("type", f.get("type"))}`,
    `${t("contact.f.date")}: ${date}`,
    `${t("contact.f.time")}: ${time}`,
    f.get("about").trim() ? `${t("contact.f.about")}: ${f.get("about").trim()}` : null,
  ].filter((l) => l !== null);
  window.open(waLink("\n" + lines.join("\n")), "_blank", "noopener");
  toast(t("contact.f.sent"));
});
form.addEventListener("input", (e) => { if (e.target.hasAttribute("aria-invalid") && e.target.value.trim()) e.target.setAttribute("aria-invalid", "false"); });

/* ---------- preferred day: the next 11 working days as buttons, plus "Any day" (Sundays left out) ---------- */
{
  const days = [], d = new Date(); d.setHours(12, 0, 0, 0);
  while (days.length < 11) { d.setDate(d.getDate() + 1); if (d.getDay() !== 0) days.push(new Date(d)); }
  const loc = isAr ? "ar-LB" : "en-GB";
  const iso = (x) => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
  document.querySelector("[data-days]").innerHTML =
    `<label class="any"><input type="radio" name="date" value="any" checked><span><b>${t("contact.f.anyday")}</b></span></label>` +
    days.map((x) => `<label><input type="radio" name="date" value="${iso(x)}"><span><small>${x.toLocaleDateString(loc, { weekday: "short" })}</small><b>${n(x.getDate())}</b><small>${x.toLocaleDateString(loc, { month: "short" })}</small></span></label>`).join("");
}
reveals();
