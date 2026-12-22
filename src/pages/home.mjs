import { tours, countries, destinations, gallery, seasons, heroSlides, img } from '../data.mjs';
import { page, picture, tourCard, icons, esc, tourOptions } from '../layout.mjs';

const months = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const seasonWord = ['Rainy / limited', 'Good', 'Best'];

export default function home() {
  const featured = tours.filter((t) => t.featured);

  const hero = `
<section class="hero" aria-label="Afrivista Safaris">
  <div class="swiper hero__slides" data-hero>
    <div class="swiper-wrapper">
      ${heroSlides
        .map(
          (s, i) => `<div class="swiper-slide" data-caption="${esc(s.caption)}">${picture(s.id, s.caption, { eager: i === 0, w: 1800 })}</div>`,
        )
        .join('')}
    </div>
  </div>
  <div class="hero__shade"></div>
  <div class="wrap hero__content">
    <h1 class="hero__title display">East Africa,<br>up close.</h1>
    <p class="hero__lead">Gorilla treks, wildlife safaris, royal drummers and Lake Tanganyika sunsets across Rwanda, Burundi, Uganda and Tanzania — guided by people who live here.</p>
  </div>

  <form class="quickbar wrap" data-quickbar aria-label="Quick booking">
    <div class="quickbar__field">
      <label for="qb-where">${icons.pin} Experience</label>
      <select id="qb-where" name="where">
        <option value="">Any experience</option>
        ${tourOptions()}
      </select>
    </div>
    <div class="quickbar__field">
      <label for="qb-dates">${icons.calendar} When</label>
      <input id="qb-dates" name="dates" type="text" placeholder="Add dates" data-datepicker autocomplete="off">
    </div>
    <div class="quickbar__field">
      <label for="qb-people">${icons.people} Travellers</label>
      <select id="qb-people" name="adults">
        ${[1, 2, 3, 4, 5, 6, 7, 8].map((n) => `<option value="${n}"${n === 2 ? ' selected' : ''}>${n} adult${n > 1 ? 's' : ''}</option>`).join('')}
      </select>
    </div>
    <button class="btn btn--sun quickbar__go" type="submit">Check availability</button>
  </form>

  <div class="hero__controls">
    <p class="photo-caption photo-caption--static" data-hero-caption aria-live="polite">${esc(heroSlides[0].caption)}</p>
    <button class="icon-btn icon-btn--glass" type="button" data-hero-toggle aria-label="Pause slideshow">${icons.pause}</button>
  </div>
</section>`;

  const promises = `
<section class="promises" aria-label="Why travel with us">
  <ul class="wrap promises__list">
    <li><strong>Local guides</strong><span>Every experience is led by a guide from the area.</span></li>
    <li><strong>Permits handled</strong><span>Gorilla and monkey trek permits arranged for you.</span></li>
    <li><strong>Combine experiences</strong><span>Join several tours into one trip across borders.</span></li>
    <li><strong>Reply in one working day</strong><span>From a planner based in East Africa.</span></li>
  </ul>
</section>`;

  const featuredTours = `
<section class="section">
  <div class="wrap section__head">
    <div>
      <h2 class="h2">Experiences people book most</h2>
      <p class="section__lead">Guided by locals in each country. Book one, or combine several and we’ll plan the route between them.</p>
    </div>
    <div class="carousel-nav">
      <button class="icon-btn" type="button" data-tours-prev aria-label="Previous experiences">${icons.arrowL}</button>
      <button class="icon-btn" type="button" data-tours-next aria-label="Next experiences">${icons.arrowR}</button>
    </div>
  </div>
  <div class="wrap">
    <div class="swiper tours-carousel" data-tours-carousel>
      <div class="swiper-wrapper">
        ${featured.map((t) => `<div class="swiper-slide">${tourCard(t, { sizes: '(min-width: 1100px) 30vw, (min-width: 700px) 45vw, 85vw' })}</div>`).join('')}
      </div>
    </div>
    <p class="section__more"><a class="link-strong" href="/tours/">See all ${tours.length} tours & experiences</a></p>
  </div>
</section>`;

  const destIndex = `
<section class="section section--ink dest-index" aria-labelledby="dest-index-h">
  <div class="wrap dest-index__grid">
    <div class="dest-index__list">
      <h2 class="h2" id="dest-index-h">Four countries, one trip</h2>
      <p class="section__lead">Kigali, Bujumbura and Entebbe are short hops apart. Gorillas in Rwanda with Burundi’s lakes and drummers is an easy pairing.</p>
      <ul>
        ${countries
          .map(
            (c, i) => `
        <li>
          <a href="/destinations/#${c.slug}" class="dest-index__item${i === 0 ? ' is-active' : ''}" data-dest-photo="${img(c.photo, 1200)}" data-dest-alt="${esc(c.name)}">
            <span class="dest-index__name">${c.name}</span>
            <span class="dest-index__tag">${c.tagline}</span>
          </a>
        </li>`,
          )
          .join('')}
      </ul>
    </div>
    <figure class="dest-index__figure">
      ${picture(countries[0].photo, countries[0].name, { sizes: '(min-width: 900px) 50vw, 100vw', w: 1200 })}
    </figure>
  </div>
</section>`;

  const highlights = `
<section class="section" aria-labelledby="hl-h">
  <div class="wrap section__head">
    <div>
      <h2 class="h2" id="hl-h">Photo highlights</h2>
      <p class="section__lead">Moments from the experiences we run. Open any photo to see it full size, or book the experience behind it.</p>
    </div>
  </div>
  <div class="wrap mosaic">
    ${gallery
      .map((g) => {
        const t = tours.find((x) => x.slug === g.tour);
        return `
    <figure class="mosaic__item${g.size ? ` mosaic__item--${g.size}` : ''}">
      ${picture(g.id, g.caption, { sizes: '(min-width: 900px) 33vw, 50vw', w: 900 })}
      <figcaption class="mosaic__overlay">
        <span class="mosaic__caption">${esc(g.caption)}</span>
        <span class="mosaic__actions">
          <a class="icon-btn icon-btn--glass glightbox" href="${img(g.id, 2000)}" data-gallery="highlights" data-title="${esc(g.caption)}" data-description="${t ? esc(t.name) : ''}" aria-label="View larger: ${esc(g.caption)}">${icons.expand}</a>
          ${t ? `<button class="btn btn--sun btn--sm" type="button" data-book="${t.slug}">Book this</button>` : ''}
        </span>
      </figcaption>
    </figure>`;
      })
      .join('')}
  </div>
</section>`;

  const now = new Date().getMonth();
  const whenToGo = `
<section class="section section--mist" aria-labelledby="when-h">
  <div class="wrap">
    <div class="section__head">
      <div>
        <h2 class="h2" id="when-h">When to go</h2>
        <p class="section__lead">The region has two rainy seasons. Here is the best timing for each kind of experience.</p>
      </div>
      <ul class="season-key" aria-label="Legend">
        <li><i class="s2"></i>Best</li><li><i class="s1"></i>Good</li><li><i class="s0"></i>Rainy / limited</li>
      </ul>
    </div>
    <div class="season-table-wrap">
      <table class="season-table">
        <caption class="sr-only">Best months for each experience</caption>
        <thead><tr><th scope="col">Experience</th>${months
          .map((m, i) => `<th scope="col"${i === now ? ' class="is-now"' : ''}><abbr title="${monthNames[i]}">${m}</abbr></th>`)
          .join('')}</tr></thead>
        <tbody>
          ${seasons
            .map(
              (s) => `<tr><th scope="row">${s.name}<span>${s.where}</span></th>${s.months
                .map((v, i) => `<td class="s${v}${i === now ? ' is-now' : ''}"><span class="sr-only">${monthNames[i]}: ${seasonWord[v]}</span></td>`)
                .join('')}</tr>`,
            )
            .join('')}
        </tbody>
      </table>
    </div>
  </div>
</section>`;

  const steps = `
<section class="section" aria-labelledby="how-h">
  <div class="wrap">
    <h2 class="h2" id="how-h">How booking works</h2>
    <ol class="steps">
      <li><h3>Send a request</h3><p>Pick an experience, or tell us your dates and who’s coming. It takes two minutes.</p></li>
      <li><h3>Get a plan and quote</h3><p>Within one working day we confirm availability and send a plan with a quote.</p></li>
      <li><h3>Confirm</h3><p>A deposit secures your guide, transport and any permits.</p></li>
      <li><h3>Travel</h3><p>Your guide meets you at your hotel or the meeting point on the day.</p></li>
    </ol>
  </div>
</section>`;

  const cta = `
<section class="cta-band">
  ${picture('1547471080-7cc2caa01a7e', 'Acacia tree at golden hour', { w: 1800 })}
  <div class="cta-band__shade"></div>
  <div class="wrap cta-band__inner">
    <h2 class="display cta-band__title">Tell us your dates. We’ll do the rest.</h2>
    <div class="cta-band__actions">
      <button class="btn btn--sun" type="button" data-book>Start planning</button>
      <a class="btn btn--glass" href="/contact/">Talk to a planner</a>
    </div>
  </div>
</section>`;

  return page({
    key: 'home',
    path: '/',
    description: 'Gorilla trekking, wildlife safaris and cultural tours in Rwanda, Burundi, Uganda and Tanzania, guided by an East African team.',
    overHero: true,
    body: hero + promises + featuredTours + destIndex + highlights + whenToGo + steps + cta,
  });
}
