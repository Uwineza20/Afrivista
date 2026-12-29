import { site, tours, countries, styles, img, srcset, langs, lang, tr, link, countryVars } from './i18n.mjs';

// Labels are translated where they are printed.
export const nav = [
  { href: '/', label: 'Home', key: 'home' },
  { href: '/tours/', label: 'Tours & Experiences', key: 'tours' },
  { href: '/destinations/', label: 'Destinations', key: 'destinations' },
  { href: '/about/', label: 'About Afrivista Safaris', short: 'About', key: 'about' },
  { href: '/contact/', label: 'Contact & Book', key: 'contact' },
];

export const esc = (s = '') =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const money = (n) => '$' + n.toLocaleString('en-US');
export const countryName = (slug) => countries.find((c) => c.slug === slug)?.name ?? slug;
export const styleName = (slug) => styles.find((x) => x.slug === slug)?.name ?? slug;

/** <option>s for the trip select, grouped by country. */
export function tourOptions(withData = false) {
  return countries
    .filter((c) => tours.some((t) => t.country === c.slug))
    .map(
      (c) =>
        `<optgroup label="${c.name}">${tours
          .filter((t) => t.country === c.slug)
          .map(
            (t) =>
              `<option value="${t.slug}" data-country="${c.slug}"${
                withData ? ` data-photo="${img(t.photo, 900, 420)}" data-where="${c.name} · ${styleName(t.style)}"` : ''
              }>${esc(t.name)}</option>`,
          )
          .join('')}</optgroup>`,
    )
    .join('');
}

/** Responsive <img>. */
export function picture(id, alt, { sizes = '100vw', eager = false, w = 1200, cls = '' } = {}) {
  const set = srcset(id);
  return `<img src="${img(id, w)}"${set ? ` srcset="${set}" sizes="${sizes}"` : ''} alt="${esc(alt)}"${
    eager ? ' fetchpriority="high"' : ' loading="lazy"'
  } decoding="async"${cls ? ` class="${cls}"` : ''}>`;
}

export const logo = `
<svg class="logo-mark" viewBox="0 0 40 40" aria-hidden="true">
  <circle cx="20" cy="22" r="11" fill="var(--sunbird)"/>
  <rect x="2" y="22" width="36" height="16" fill="currentColor"/>
  <path d="M27 22v-8M21 13.5c3-2.4 9-2.4 12 0M23 14c1.2-1.4 6.8-1.4 8 0" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/>
</svg>`;

export const icons = {
  calendar: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  people: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><path d="M16 4.7a3.5 3.5 0 0 1 0 6.6M18 14.8c1.8.7 3 2.4 3.5 5.2"/></svg>',
  clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  expand: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
  close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h18M3 12h18M3 17h18"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19.1z"/><path d="M9 8.5c0 3.6 2.9 6.5 6.5 6.5l1-1.6-2-1-1 .8a4.6 4.6 0 0 1-2.2-2.2l.8-1-1-2z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5l12 7-12 7z"/></svg>',
  arrowL: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
  arrowR: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
};

/** Tour card with the quick-book overlay on the photo. */
export function tourCard(t, { sizes = '(min-width: 1100px) 33vw, (min-width: 700px) 50vw, 100vw' } = {}) {
  return `
<article class="tour-card" data-country="${t.country}" data-style="${t.style}" id="${t.slug}">
  <div class="tour-card__media">
    ${picture(t.photo, t.name, { sizes, w: 900 })}
    <span class="tour-card__tag">${styleName(t.style)}</span>
    <div class="tour-card__overlay">
      <button class="btn btn--sun btn--sm" type="button" data-book="${t.slug}">${tr('Quick book')}</button>
    </div>
  </div>
  <div class="tour-card__body">
    <p class="tour-card__where">${countryName(t.country)}</p>
    <h3 class="tour-card__title"><a href="${link('/tours/')}?tour=${t.slug}" data-itinerary="${t.slug}">${esc(t.name)}</a></h3>
    <p class="tour-card__summary">${esc(t.summary)}</p>
  </div>
</article>`;
}

function head({ title, description, path, image }) {
  const fullTitle = title ? `${title} | ${site.name}` : tr('{name} — Tours in Rwanda, Burundi, Uganda, Tanzania & Kenya', { name: site.name });
  const ogImage = img(image || '1667504248323-9e1f83d9af92', 1200, 630);
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${site.url}${link(path)}">${
    path === '/404'
      ? ''
      : `\n${langs.map((l) => `<link rel="alternate" hreflang="${l.code}" href="${site.url}${link(path, l.code)}">`).join('\n')}\n<link rel="alternate" hreflang="x-default" href="${site.url}${path}">`
  }
<meta name="theme-color" content="#17221c">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${site.url}${link(path)}">
<meta property="og:locale" content="${langs.find((l) => l.code === lang).locale}">
<meta property="og:image" content="${ogImage}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="manifest" href="/site.webmanifest">
<link rel="preconnect" href="https://images.unsplash.com" crossorigin>
<link rel="preload" href="/assets/fonts/big-shoulders-display-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/hanken-grotesk-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/vendor/swiper-bundle.min.css">
<link rel="stylesheet" href="/assets/vendor/glightbox.min.css">
<link rel="stylesheet" href="/assets/vendor/flatpickr.min.css">
<link rel="stylesheet" href="/assets/css/styles.css">
<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    name: site.name,
    url: site.url,
    email: site.email,
    telephone: site.phone,
    address: site.office,
    areaServed: countries.map((c) => c.name),
  })}</script>
</head>`;
}

/** EN | FR switch: the same page in the other language. */
function langSwitch(path) {
  const target = path === '/404' ? '/' : path;
  return `<div class="lang-switch" role="group" aria-label="${tr('Language')}">${langs
    .map(
      (l) =>
        `<a href="${link(target, l.code)}" lang="${l.code}" hreflang="${l.code}" aria-label="${l.name}" data-lang-link${l.code === lang ? ' aria-current="true"' : ''}>${l.label}</a>`,
    )
    .join('')}</div>`;
}

function header(active, overHero, path) {
  return `
<a class="skip-link" href="#main">${tr('Skip to content')}</a>
<header class="site-header${overHero ? ' site-header--over' : ''}" data-header>
  <div class="site-header__inner wrap">
    <a class="brand" href="${link('/')}" aria-label="${tr('{name} home', { name: site.name })}">${logo}<span class="brand__name">Afrivista<span> Safaris</span></span></a>
    <nav class="main-nav" aria-label="${tr('Main')}">
      <ul>
        ${nav
          .map(
            (n) =>
              `<li><a href="${link(n.href)}"${n.key === active ? ' aria-current="page"' : ''}>${tr(n.short ?? n.label)}</a></li>`,
          )
          .join('')}
      </ul>
    </nav>
    ${langSwitch(path)}
    <button class="btn btn--sun btn--sm header-book" type="button" data-book>${tr('Book a trip')}</button>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-nav" data-menu-toggle>
      ${icons.menu}<span class="sr-only">${tr('Open menu')}</span>
    </button>
  </div>
</header>
<div class="mobile-nav" id="mobile-nav" hidden data-mobile-nav>
  <nav aria-label="${tr('Mobile')}">
    <ul>
      ${nav.map((n) => `<li><a href="${link(n.href)}"${n.key === active ? ' aria-current="page"' : ''}>${tr(n.label)}</a></li>`).join('')}
    </ul>
  </nav>
  <button class="btn btn--sun" type="button" data-book>${tr('Book a trip')}</button>
  <p class="mobile-nav__contact"><a href="https://wa.me/${site.whatsapp}" target="_blank" rel="noopener">${icons.whatsapp} WhatsApp ${site.phone}</a><a href="mailto:${site.email}">${icons.mail} ${site.email}</a></p>
</div>`;
}

function footer() {
  return `
<footer class="site-footer">
  <div class="wrap site-footer__grid">
    <div class="site-footer__brand">
      <a class="brand" href="${link('/')}">${logo}<span class="brand__name">Afrivista<span> Safaris</span></span></a>
      <p>${tr('Gorilla treks, wildlife safaris and cultural tours in Rwanda, Burundi, Uganda, Tanzania and Kenya, planned and guided by an East African team.')}</p>
      <form class="newsletter" data-newsletter>
        <label for="nl-email">${tr('Get our seasonal trip notes')}</label>
        <div class="newsletter__row">
          <input id="nl-email" type="email" name="email" placeholder="${tr('you@example.com')}" required autocomplete="email">
          <button class="btn btn--sun btn--sm" type="submit">${tr('Subscribe')}</button>
        </div>
        <p class="newsletter__msg" role="status" aria-live="polite"></p>
      </form>
    </div>
    <div>
      <h2 class="site-footer__h">${tr('Explore')}</h2>
      <ul>${nav.map((n) => `<li><a href="${link(n.href)}">${tr(n.label)}</a></li>`).join('')}</ul>
    </div>
    <div>
      <h2 class="site-footer__h">${tr('Countries')}</h2>
      <ul>${countries.map((c) => `<li><a href="${link('/destinations/')}#${c.slug}">${c.name}</a></li>`).join('')}</ul>
    </div>
    <div>
      <h2 class="site-footer__h">${tr('Talk to us')}</h2>
      <ul class="site-footer__contact">
        <li><a href="https://wa.me/${site.whatsapp}" target="_blank" rel="noopener">${icons.whatsapp} WhatsApp ${site.phone}</a></li>
        <li><a href="mailto:${site.email}">${icons.mail} ${site.email}</a></li>
        <li>${icons.pin} ${site.office}</li>
      </ul>
    </div>
  </div>
  <div class="wrap site-footer__base">
    <p>© <span data-year>${new Date().getFullYear()}</span> ${site.name}</p>
    <p class="site-footer__social"><a href="${site.social.instagram}">Instagram</a><a href="${site.social.facebook}">Facebook</a><a href="${site.social.youtube}">YouTube</a></p>
  </div>
</footer>
<a class="wa-float" href="https://wa.me/${site.whatsapp}" aria-label="${tr('Chat on WhatsApp')}">${icons.whatsapp}</a>`;
}

/** Booking dialog, shared by every quick-book button on the site. */
function bookingDialog() {
  const options = tourOptions(true);
  return `
<dialog class="book-dialog" id="book-dialog" aria-labelledby="book-title" data-book-dialog data-countries="${esc(
    JSON.stringify(Object.fromEntries(countries.map((c) => [c.slug, { ...countryVars(c), photo: img(c.photo, 900, 420) }]))),
  )}">
  <div class="book-dialog__media" data-book-media>
    <img src="${img('1667504248323-9e1f83d9af92', 900, 420)}" alt="" data-book-photo data-default-photo="${img('1667504248323-9e1f83d9af92', 900, 420)}">
    <div class="book-dialog__media-text">
      <h2 id="book-title" data-book-title>${tr('Plan your trip')}</h2>
      <p data-book-meta>${tr('Tell us when and who — we reply within one working day with availability and a quote.')}</p>
    </div>
    <button class="icon-btn book-dialog__close" type="button" data-book-close aria-label="${tr('Close')}">${icons.close}</button>
  </div>
  ${bookingForm('dlg', options)}
</dialog>`;
}

export function bookingForm(prefix, options = null, { full = false } = {}) {
  const opts = options ?? tourOptions();
  return `
<form class="book-form${full ? ' book-form--full' : ''}" data-booking-form novalidate>
  <div class="book-form__steps" data-form-body>
    <div class="field field--wide">
      <label for="${prefix}-country">${tr('Country')}</label>
      <select id="${prefix}-country" name="country" data-country-select>
        <option value="">${tr('Any country')}</option>
        ${countries.map((c) => `<option value="${c.slug}">${c.name}</option>`).join('')}
      </select>
    </div>
    <div class="field field--wide">
      <label for="${prefix}-tour">${tr('Experience')}</label>
      <select id="${prefix}-tour" name="tour" data-tour-select>
        <option value="">${tr('Not sure yet — help me plan')}</option>
        ${opts}
      </select>
    </div>
    <div class="field field--wide">
      <label for="${prefix}-dates">${tr('Travel dates')}</label>
      <input id="${prefix}-dates" name="dates" type="text" placeholder="${tr('Choose your dates')}" data-datepicker required autocomplete="off">
      <p class="field__err" data-err="dates">${tr('Choose when you’d like to travel.')}</p>
    </div>
    <div class="field field--stepper">
      <span class="label" id="${prefix}-adults-l">${tr('Adults')}</span>
      <div class="stepper" role="group" aria-labelledby="${prefix}-adults-l">
        <button type="button" data-step="-1" aria-label="${tr('Fewer adults')}">−</button>
        <input name="adults" type="number" min="1" max="20" value="2" inputmode="numeric" aria-labelledby="${prefix}-adults-l">
        <button type="button" data-step="1" aria-label="${tr('More adults')}">+</button>
      </div>
    </div>
    <div class="field field--stepper">
      <span class="label" id="${prefix}-kids-l">${tr('Children')}</span>
      <div class="stepper" role="group" aria-labelledby="${prefix}-kids-l">
        <button type="button" data-step="-1" aria-label="${tr('Fewer children')}">−</button>
        <input name="children" type="number" min="0" max="20" value="0" inputmode="numeric" aria-labelledby="${prefix}-kids-l">
        <button type="button" data-step="1" aria-label="${tr('More children')}">+</button>
      </div>
    </div>
    ${
      full
        ? `<div class="field field--wide">
      <label for="${prefix}-budget">${tr('Budget per person')}</label>
      <select id="${prefix}-budget" name="budget">
        <option value="">${tr('No fixed budget')}</option>
        <option>${tr('Under $2,000')}</option>
        <option>${tr('$2,000–$4,000')}</option>
        <option>${tr('$4,000–$7,000')}</option>
        <option>${tr('Over $7,000')}</option>
      </select>
    </div>`
        : ''
    }
    <div class="field">
      <label for="${prefix}-name">${tr('Full name')}</label>
      <input id="${prefix}-name" name="name" type="text" required autocomplete="name">
      <p class="field__err" data-err="name">${tr('Enter your name.')}</p>
    </div>
    <div class="field">
      <label for="${prefix}-email">${tr('Email')}</label>
      <input id="${prefix}-email" name="email" type="email" required autocomplete="email">
      <p class="field__err" data-err="email">${tr('Enter an email address like name@example.com.')}</p>
    </div>
    <div class="field field--wide">
      <label for="${prefix}-phone">${tr('Phone or WhatsApp')} <span class="opt">${tr('(optional)')}</span></label>
      <input id="${prefix}-phone" name="phone" type="tel" autocomplete="tel">
    </div>
    ${
      full
        ? `<div class="field field--wide">
      <label for="${prefix}-msg">${tr('Anything else we should know?')} <span class="opt">${tr('(optional)')}</span></label>
      <textarea id="${prefix}-msg" name="message" rows="4" placeholder="${tr('Celebrations, dietary needs, fitness for treks, places you’ve already been…')}"></textarea>
    </div>`
        : ''
    }
    <div class="book-form__foot field--wide">
      <p class="book-form__note">${tr('No payment now. We confirm availability first, then send a quote.')}</p>
      <button class="btn btn--sun" type="submit">${tr('Send booking request')}</button>
    </div>
  </div>
  <div class="book-form__done" data-form-done hidden tabindex="-1">
    <span class="book-form__tick">${icons.check}</span>
    <h3>${tr('Booking request sent')}</h3>
    <p data-done-text>${tr('We’ll reply within one working day with availability and a quote.')}</p>
    <p class="book-form__alt" data-done-alt hidden>${tr('To reach us faster, send the same details directly:')}
      <a class="btn btn--ghost btn--sm" data-done-wa href="#" target="_blank" rel="noopener">${icons.whatsapp} ${tr('Send on WhatsApp')}</a>
      <a class="btn btn--ghost btn--sm" data-done-mail href="#">${icons.mail} ${tr('Send by email')}</a>
    </p>
  </div>
</form>`;
}

export function page({ key, title, description, path, image, overHero = false, body }) {
  return `${head({ title, description, path, image })}
<body data-page="${key}">
${header(key, overHero, path)}
<main id="main">
${body}
</main>
${footer()}
${bookingDialog()}
<script src="/assets/vendor/swiper-bundle.min.js" defer></script>
<script src="/assets/vendor/glightbox.min.js" defer></script>
<script src="/assets/vendor/flatpickr.min.js" defer></script>
<script src="/assets/js/config.js" defer></script>
<script src="/assets/js/main.js" defer></script>
</body>
</html>`;
}

/** Shorter photo header for inner pages. */
export function pageHero({ photo, title, lead, caption }) {
  return `
<section class="page-hero">
  ${picture(photo, caption || '', { eager: true, w: 1800, cls: 'page-hero__img' })}
  <div class="page-hero__shade"></div>
  <div class="wrap page-hero__content">
    <h1 class="display">${title}</h1>
    ${lead ? `<p class="page-hero__lead">${lead}</p>` : ''}
  </div>
  ${caption ? `<p class="photo-caption">${esc(caption)}</p>` : ''}
</section>`;
}
