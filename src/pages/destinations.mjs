import { countries, destinations, tours } from '../data.mjs';
import { page, pageHero, picture, esc, icons, styleName } from '../layout.mjs';

export default function destinationsPage() {
  const tabs = `
<nav class="country-tabs" aria-label="Countries" data-country-tabs>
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
        <div><dt>Best time</dt><dd>${c.bestTime}</dd></div>
        <div><dt>Fly into</dt><dd>${c.airport}</dd></div>
        <div><dt>Money</dt><dd>${c.currency}</dd></div>
        <div><dt>Experiences</dt><dd>${trips.length ? `<a href="/tours/?country=${c.slug}">${trips.length} ${trips.length === 1 ? 'experience' : 'tours & experiences'}</a>` : 'Tailor-made trips on request'}</dd></div>
      </dl>
    </div>
    ${
      trips.length
        ? `<div class="country-exp">
      <div class="country-exp__head">
        <h3 class="h3">Experiences in ${c.name}</h3>
        <a class="link-strong" href="/tours/?country=${c.slug}">See ${trips.length === 1 ? 'it' : `all ${trips.length}`} on Tours & Experiences</a>
      </div>
      <ul class="exp-list">
        ${trips
          .map(
            (t) => `<li class="exp-item">
          ${picture(t.photo, '', { sizes: '96px', w: 240 })}
          <div class="exp-item__text">
            <a class="exp-item__name" href="/tours/?tour=${t.slug}">${esc(t.name)}</a>
            <span>${styleName(t.style)}</span>
          </div>
          <button class="btn btn--sun btn--sm" type="button" data-book="${t.slug}" aria-label="Quick book: ${esc(t.name)}">Book</button>
        </li>`,
          )
          .join('')}
      </ul>
    </div>`
        : `<div class="country-empty">
      <div>
        <h3 class="h3">No set tours listed in ${c.name} yet</h3>
        <p>We still arrange visits here. Tell us what you’d like to see — the parks below, a city break or a combination with another country — and a planner will put a trip together for your dates.</p>
      </div>
      <button class="btn btn--sun" type="button" data-book data-book-country="${c.slug}">Plan a trip to ${c.name}</button>
    </div>`
    }
    <div class="park-grid${parks.length === 2 ? ' park-grid--2' : ''}">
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
                ? `<p>${esc(t.name)}</p><button class="btn btn--sun btn--sm" type="button" data-book="${t.slug}">Quick book</button>`
                : `<p>Tailor-made visits</p><button class="btn btn--sun btn--sm" type="button" data-book data-book-country="${c.slug}">Plan a trip here</button>`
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
      <h2 class="h2">Combining countries</h2>
      <p class="section__lead">Kigali, Bujumbura, Entebbe and Kilimanjaro are one to two hours apart by air, and Kigali to Bujumbura is also a scenic drive. Popular combinations:</p>
    </div>
    <ul class="combos">
      <li><strong>Rwanda + Burundi</strong><span>Gorillas and golden monkeys, then hippos, drummers and Lake Tanganyika.</span></li>
      <li><strong>Rwanda + Uganda</strong><span>Gorilla treks in both Volcanoes and Bwindi.</span></li>
      <li><strong>Rwanda + Tanzania</strong><span>Gorillas, then the Serengeti or Zanzibar.</span></li>
    </ul>
  </div>
</section>`;

  return page({
    key: 'destinations',
    path: '/destinations/',
    title: 'Destinations',
    description: 'Where we travel: Volcanoes, Nyungwe and Akagera in Rwanda; Rusizi, Kibira and Lake Tanganyika in Burundi; Bwindi in Uganda; and Tanzania.',
    image: '1551357141-f73a8402ceb3',
    overHero: true,
    body:
      pageHero({
        photo: '1551357141-f73a8402ceb3',
        title: 'Destinations',
        lead: 'Rwanda, Burundi, Uganda and Tanzania — places we know well and visit every season.',
        caption: 'Green hills of the Great Lakes region',
      }) +
      tabs +
      sections +
      combo,
  });
}
