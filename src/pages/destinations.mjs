import { countries, destinations, tours, tr, link, countryVars } from '../i18n.mjs';
import { page, pageHero, picture, esc, icons, styleName } from '../layout.mjs';

export default function destinationsPage() {
  const tabs = `
<nav class="country-tabs" aria-label="${tr('Countries')}" data-country-tabs>
  <ul class="wrap">
    ${countries.map((c) => `<li><a href="#${c.slug}">${c.name}</a></li>`).join('')}
  </ul>
</nav>`;

  const sections = countries
    .map((c, ci) => {
      const parks = destinations.filter((d) => d.country === c.slug);
      const trips = tours.filter((t) => t.country === c.slug);
      return `
<section class="section country${ci % 2 ? ' section--mist' : ''}" id="${c.slug}" aria-labelledby="${c.slug}-h">
  <div class="wrap">
    <div class="country__head">
      <div>
        <h2 class="display country__name" id="${c.slug}-h">${c.name}</h2>
        <p class="country__tagline">${c.tagline}</p>
        <p>${c.intro}</p>
      </div>
      <dl class="facts">
        <div><dt>${tr('Best time')}</dt><dd>${c.bestTime}</dd></div>
        <div><dt>${tr('Fly into')}</dt><dd>${c.airport}</dd></div>
        <div><dt>${tr('Money')}</dt><dd>${c.currency}</dd></div>
        <div><dt>${tr('Experiences')}</dt><dd>${trips.length ? `<a href="${link('/tours/')}?country=${c.slug}">${tr(trips.length === 1 ? '{n} experience' : '{n} tours & experiences', { n: trips.length })}</a>` : tr('Tailor-made trips on request')}</dd></div>
      </dl>
    </div>
    ${
      trips.length
        ? `<div class="country-exp">
      <div class="country-exp__head">
        <h3 class="h3">${tr('Experiences in {country}', countryVars(c))}</h3>
        <a class="link-strong" href="${link('/tours/')}?country=${c.slug}">${trips.length === 1 ? tr('See it on Tours & Experiences') : tr('See all {n} on Tours & Experiences', { n: trips.length })}</a>
      </div>
      <ul class="exp-list">
        ${trips
          .map(
            (t) => `<li class="exp-item">
          ${picture(t.photo, '', { sizes: '96px', w: 240 })}
          <div class="exp-item__text">
            <a class="exp-item__name" href="${link('/tours/')}?tour=${t.slug}">${esc(t.name)}</a>
            <span>${styleName(t.style)}</span>
          </div>
          <button class="btn btn--sun btn--sm" type="button" data-book="${t.slug}" aria-label="${esc(tr('Quick book: {name}', { name: t.name }))}">${tr('Book')}</button>
        </li>`,
          )
          .join('')}
      </ul>
    </div>`
        : `<div class="country-empty">
      <div>
        <h3 class="h3">${tr('No set tours listed in {country} yet', countryVars(c))}</h3>
        <p>${tr('We still arrange visits here. Tell us what you’d like to see — the parks below, a city break or a combination with another country — and a planner will put a trip together for your dates.')}</p>
      </div>
      <button class="btn btn--sun" type="button" data-book data-book-country="${c.slug}">${tr('Plan a trip to {country}', countryVars(c))}</button>
    </div>`
    }
    <div class="park-grid${parks.length === 2 ? ' park-grid--2' : parks.length % 3 === 0 ? ' park-grid--3' : ''}">
      ${parks
        .map((d) => {
          const t = d.tour && tours.find((x) => x.slug === d.tour);
          return `
      <article class="park-card">
        <div class="park-card__media">
          ${picture(d.photo, d.name, { sizes: '(min-width: 1100px) 25vw, (min-width: 700px) 50vw, 100vw', w: 800 })}
          <div class="park-card__overlay">
            ${
              t
                ? `<p>${esc(t.name)}</p><button class="btn btn--sun btn--sm" type="button" data-book="${t.slug}">${tr('Quick book')}</button>`
                : `<p>${tr('Tailor-made visits')}</p><button class="btn btn--sun btn--sm" type="button" data-book data-book-country="${c.slug}">${tr('Plan a trip here')}</button>`
            }
          </div>
        </div>
        <h3 class="park-card__name">${d.name}</h3>
        <p class="park-card__known">${icons.pin}${d.known}</p>
        <p class="park-card__blurb">${d.blurb}</p>
      </article>`;
        })
        .join('')}
    </div>
  </div>
</section>`;
    })
    .join('');

  const combo = `
<section class="section section--ink">
  <div class="wrap split">
    <div>
      <h2 class="h2">${tr('Combining countries')}</h2>
      <p class="section__lead">${tr('Kigali, Bujumbura, Entebbe and Kilimanjaro are one to two hours apart by air, and Kigali to Bujumbura is also a scenic drive. Popular combinations:')}</p>
    </div>
    <ul class="combos">
      <li><strong>${tr('Rwanda + Burundi')}</strong><span>${tr('Gorillas and golden monkeys, then hippos, drummers and Lake Tanganyika.')}</span></li>
      <li><strong>${tr('Rwanda + Uganda')}</strong><span>${tr('Gorilla treks in both Volcanoes and Bwindi.')}</span></li>
      <li><strong>${tr('Rwanda + Tanzania')}</strong><span>${tr('Gorillas, then the Serengeti or Zanzibar.')}</span></li>
    </ul>
  </div>
</section>`;

  return page({
    key: 'destinations',
    path: '/destinations/',
    title: tr('Destinations'),
    description: tr('Where we travel: Volcanoes, Nyungwe and Akagera in Rwanda; Rusizi, Kibira and Lake Tanganyika in Burundi; Bwindi and Murchison Falls in Uganda; the Serengeti and Zanzibar in Tanzania; and the Maasai Mara in Kenya.'),
    image: '1705066222740-c057da55ecbf',
    overHero: true,
    body:
      pageHero({
        photo: '1705066222740-c057da55ecbf',
        title: tr('Destinations'),
        lead: tr('Rwanda, Burundi, Uganda, Tanzania and Kenya — places we know well and visit every season.'),
        caption: tr('Forested hills of the Great Lakes region'),
      }) +
      tabs +
      sections +
      combo,
  });
}
