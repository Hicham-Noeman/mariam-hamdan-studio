# Mariam Hamdan Design Studio: website

A static website in English and Arabic. It has no server or build step: upload this folder to any static host, such as Cloudflare Pages, Netlify or GitHub Pages.

## Pages
| Page | What's on it |
|---|---|
| `index.html` Home | Hero with a photo slideshow, a strip of what we design, About us, key numbers, selected work, the services list, the 5-step process and a contact call to action |
| `about.html` About | The story, numbers, a quote, the three values and the process |
| `services.html` Services | One section per service: description, what's included, who it suits, timeline and what you receive, with Book a meeting and WhatsApp. A sticky index: pills on wide screens, a "current service / All 6" picker on phones and tablets. On phones each service shows a short line, and the details open from a button |
| `courses.html` Courses | Three tabs: **Package** (the full programme at one price), **By course** (a card per course with dates, seats and fee) and **Private** (one-to-one lessons). Register buttons open WhatsApp with the course named. Content: `COURSES` in `config.js`. `courses.html#single` / `#private` open a tab directly |
| `projects.html` Projects | Each project as a large chapter (photo, number, story and a strip of its photos), alternating sides, with **All / Lebanon / UAE** filters (`projects.html#lebanon`, `#uae`). Clicking a photo opens a full-screen viewer with swipe, thumbnails and links to the previous and next project. `projects.html#<project-id>` opens a project directly. The old `/gallery` address redirects here (`_redirects`) |
| `contact.html` Contact | A short page: one card, **Book a meeting or a call**, where visitors see the free times in the booking calendar and book (see Booking calendar below). Until the calendar is connected, the card shows a short form sent as a WhatsApp message. Beside it, the direct contacts and the studio in Tripoli. `contact.html#book` glides to the card and gives it a soft glow The stand-in form asks for name, phone, call or visit, a preferred day (the next working days as buttons, or any day) and a time of day. On phones the direct contacts are left out, since the footer has them |

The studio is **in Tripoli, Lebanon** and **works only in Lebanon**. One past project was in the UAE: it appears on the Projects page and in the About texts as experience, but the footer and Contact page only name Lebanon.

Every page has:
- an **opening screen** on the first visit: an arch draws itself, the MH monogram rises inside it and the studio name appears, then the screen opens like **two doors**. The same doors close and open between pages;
- a header that **always stays at the top**;
- motion that follows the scroll and **plays again every time** a part comes back into view: headlines rise word by word, photos are uncovered, numbers count up, some photos move slightly (parallax). Visitors who turn motion off in their system settings get the page without these effects;
- a language switch (**EN | ع**). Changing language sweeps a panel across in the new language's reading direction (from the right for Arabic, from the left for English). The Arabic version runs right to left, and the choice is remembered. A link can force a language with `?lang=ar` or `?lang=en`;
- a floating WhatsApp button in the bottom-right corner. Visitors can drag it to any corner, and the corner is remembered on that device.

## Editing
**`assets/js/config.js` holds almost everything that changes:**
- `phone`, `whatsapp`, `email`, `instagram`, `linkedin`
- `calendarUrl`: Mariam's booking link (see below)
- `base`: where the studio is based (Tripoli, Lebanon); `locations`: the places of the projects (used by the Projects page filters)
- `SERVICES`: for each service, in English and Arabic: title, short line, description, what's included, ideal for, timeline, what you receive, and a photo
- `PROJECTS`: title, place, type, text (in English and Arabic), `location` (`"lb"` or `"ae"`), `year`, `size` (`"tall"` or `"wide"` changes the card's shape) and `photos`
- `preview: true` shows a "Preview: sample texts" ribbon at the top. It is off (`false`).

Page texts are written in the HTML (English). Their Arabic versions are in `assets/js/i18n.js`, under the key in each element's `data-t` attribute. The FAQ and other texts built by the scripts are in `i18n.js` in both languages.

The numbers (10+ years, 60+ projects, 2 countries) are in `index.html` and `about.html` (`data-count="10"`). Replace them with Mariam's.

**Photos:** the interior photos in `assets/img/photos/` are **stand-ins from Unsplash** (free Unsplash licence) until the studio's own photos are in. Each has a 1600 px version and an 800 px `-sm` version. To use real photos, add them the same way (JPG, about 1600 px on the long side and under 400 KB, plus an 800 px `-sm` copy) and list their names in the project's `photos`, e.g. `photos: ["achrafieh-1", "achrafieh-2"]`. The first photo is the cover. A full path such as `"assets/img/projects/x.jpg"` also works. The hero slideshow photos are listed in `index.html`.

## Booking calendar
Put the link in `calendarUrl`:
- **Cal.com** (recommended, free plan): visitors see the open times straight from Mariam's Google or Outlook calendar and book in the page. Paste the event link, e.g. `https://cal.com/mariam-hamdan/consultation`.
- **Google Calendar appointment schedule**: in Google Calendar, Create > Appointment schedule, then Share > Website embed > Inline booking page, and paste the link inside `src="…"` (`https://calendar.google.com/calendar/appointments/schedules/…?gv=true`). It is shown in the page. The short booking link (`https://calendar.app.google/…`) opens in a new tab instead.
- **Calendly**: the calendar is shown on the Contact page itself.

While `calendarUrl` is empty, the booking card shows a short request form (sent on WhatsApp) instead. Once a link is in, the form disappears and the calendar takes its place.

## Offline and speed (sw.js)
`sw.js` keeps the site on the visitor's device. On the first visit it stores the pages, styles, scripts and logos, then downloads every photo (projects, services and all pages, both sizes, about 7 MB) quietly in the background, three at a time. After that, pages and photos open from the device, even offline. Visitors who turned on "save data" skip the background download.
- Photos, icons and fonts are served from the device. **After replacing a photo under the same name, raise `VERSION` in `sw.js`** so visitors get the new one.
- Pages, styles and scripts: on the live site they open at once from the device and are refreshed in the background for the next visit. On `localhost` they always come fresh, so edits show straight away.
- It needs the site to be served over `https://` (or `localhost`); opened as a file it does nothing.

## Footer
Phone, email and the studio's address (with a map link), and round buttons for WhatsApp, Instagram, Facebook, LinkedIn and the map. On phones it shows only the buttons and those three lines. The address and map link are `address` and `mapUrl` in `config.js`. The icons are Font Awesome Free (CC BY 4.0) in `assets/icons/social/`.

## Cursor
On laptops and PCs the pointer is three small material samples in the studio colours (amber, linen, walnut) that trail it like a deck of samples (`swatchCursor()` in `site.js`). They fan out over links and buttons and become tall sample cards with a "View" tag over photos that open. Form fields keep the normal text cursor; phones and tablets keep normal touch.

## Scrollbar
The browser's scrollbar is hidden. On laptops and PCs (a mouse or trackpad, 1025 px and wider) a slim amber rail on the right shows the position: drag it, or click the track to glide there. Phones and tablets show no bar.

## Content still to come
The texts, projects, numbers, photos and the Instagram handle are samples, and the contact details are the placeholders used across the brand kit. Replace them with Mariam's answers from `../draft/15-Website-Questionnaire`.

## Files
- `assets/css/site.css`: all styles and motion (brand tokens from `../draft/13-Website-Kit`)
- `assets/js/site.js`: language and its sweep, opening screen and door transitions, header, footer, scroll motion, contact links and the WhatsApp button
- `assets/js/wa-float.js`: the floating WhatsApp button (the same file as on the Nafas website)
- `assets/js/cards.js`, `home.js`, `services.js`, `courses.js`, `gallery.js` (the Projects page), `contact.js`: one script per page
- Fonts load from Google Fonts: Cormorant Garamond, Jost, Amiri and Noto Kufi Arabic
