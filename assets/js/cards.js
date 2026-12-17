// Building blocks drawn from config.js: project cards and photo helpers.
import { SITE, photo, photoSm } from "./config.js";
import { t, L, esc, n } from "./site.js";

/** A photo name from config (e.g. "rattan-living") or a full path. */
export const src = (p) => (p.includes("/") ? p : photo(p));
export const srcSm = (p) => (p.includes("/") ? p : photoSm(p));
export const placeName = (key, short = false) => { const l = SITE.locations[key]; return l ? L(short && l.short ? l.short : l) : ""; };
export const slugFor = (key) => (key === "lb" ? "lebanon" : key === "ae" ? "uae" : key);

/** A project card with its cover photo; opens the viewer in the Gallery or links to it elsewhere. */
export function projectCard(p, i, { link = false } = {}) {
  const x = L(p), cover = p.photos?.[0];
  const tag = link ? "a" : "button";
  const attrs = link ? `href="gallery.html#${esc(p.id)}"` : `type="button"`;
  return `<${tag} class="project ${p.size ? "is-" + p.size : ""}" ${attrs} data-project="${esc(p.id)}" data-loc="${esc(p.location)}" style="--i:${i}">
    <span class="frame">
      ${cover ? `<img src="${esc(srcSm(cover))}" srcset="${esc(srcSm(cover))} 800w, ${esc(src(cover))} 1600w" sizes="(max-width: 700px) 100vw, 40vw" alt="${esc(x.title)}" loading="lazy">` : ""}
      <span class="veil"><span class="veil-cta">${t("gallery.view")} <span class="arrow">→</span></span></span>
      <span class="tag">${esc(placeName(p.location, true))}</span>
    </span>
    <span class="project-text">
      <span class="project-num ltr">${n(i + 1, 2)}</span>
      <span><h3>${esc(x.title)}</h3><span class="meta">${esc(x.place)} · ${esc(x.type)}</span></span>
    </span>
  </${tag}>`;
}
