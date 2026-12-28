import { tours, countries, styles, img, tr } from '../i18n.mjs';
import { page, pageHero, tourCard, icons, countryName, styleName } from '../layout.mjs';

export default function toursPage() {
  const chip = (group, value, label, checked = false) =>
    `<label class="chip"><input type="radio" name="${group}" value="${value}"${checked ? ' checked' : ''}><span>${label}</span></label>`;

  // Every country is offered; ones without listings show a "plan a trip" fallback.
  const tourCountries = countries;

  const filters = `
<form class="filters wrap" data-filters aria-label="${tr('Filter tours and experiences')}">
  <fieldset class="filters__group">
    <legend>${tr('Country')}</legend>
    <div class="chips">
      ${chip('country', '', tr('All'), true)}
      ${tourCountries.map((c) => chip('country', c.slug, c.name)).join('')}
    </div>
  </fieldset>
  <fieldset class="filters__group">
    <legend>${tr('Type')}</legend>
    <div class="chips">
      ${chip('style', '', tr('All'), true)}
      ${styles.map((s) => chip('style', s.slug, s.name)).join('')}
    </div>
  </fieldset>
  <div class="filters__row">
    <p class="filters__count" data-count aria-live="polite">${tr('{n} experiences', { n: tours.length })}</p>
  </div>
</form>`;

  const grid = `
<section class="section section--tight">
  <div class="wrap">
    <div class="tour-grid" data-tour-grid>
      ${tours.map((t) => tourCard(t)).join('')}
    </div>
    <div class="empty" data-empty hidden>
      <h2 class="h3" data-empty-title>${tr('No experiences match those filters')}</h2>
      <p data-empty-text>${tr('Try another country or type — or ask us to plan something around your dates.')}</p>
      <div class="empty__actions">
        <button class="btn btn--ghost" type="button" data-reset-filters>${tr('Clear filters')}</button>
        <button class="btn btn--sun" type="button" data-book data-empty-book>${tr('Plan a custom trip')}</button>
      </div>
    </div>
  </div>
</section>`;

  const custom = `
<section class="section section--mist">
  <div class="wrap split">
    <div>
      <h2 class="h2">${tr('Make it one trip')}</h2>
      <p class="section__lead">${tr('Most travellers combine several experiences — a gorilla trek, a day on Lake Tanganyika, a night in Kigali. Tell us what you’d like to see and a planner sends back a route with transport and stays.')}</p>
      <button class="btn btn--sun" type="button" data-book>${tr('Plan a custom trip')}</button>
    </div>
    <ul class="ticks">
      <li>${icons.check} ${tr('Gorillas in Rwanda, then the Rusizi Delta in Burundi')}</li>
      <li>${icons.check} ${tr('Golden monkeys and gorillas on back-to-back days')}</li>
      <li>${icons.check} ${tr('Bujumbura, Gishora drummers and Gitega in one loop')}</li>
      <li>${icons.check} ${tr('Add Tanzania’s Serengeti or Zanzibar to finish')}</li>
    </ul>
  </div>
</section>`;

  const data = tours.map((t) => ({
    slug: t.slug,
    name: t.name,
    where: `${countryName(t.country)} · ${styleName(t.style)}`,
    photo: img(t.photo, 1000, 520),
    description: t.description || t.summary,
    note: t.note || '',
  }));

  const detailDialog = `
<dialog class="itin-dialog" data-itin-dialog aria-labelledby="itin-title">
  <div class="itin-dialog__media"><img alt="" data-itin-photo><button class="icon-btn book-dialog__close" type="button" data-itin-close aria-label="${tr('Close')}">${icons.close}</button></div>
  <div class="itin-dialog__body">
    <p class="itin-dialog__where" data-itin-where></p>
    <h2 class="h3" id="itin-title" data-itin-title></h2>
    <p data-itin-desc></p>
    <p class="itin-dialog__note" data-itin-note hidden></p>
    <div class="itin-dialog__foot">
      <p>${tr('Guided by a local expert')}</p>
      <button class="btn btn--sun" type="button" data-itin-book>${tr('Book this experience')}</button>
    </div>
  </div>
</dialog>
<script type="application/json" id="tour-data">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

  return page({
    key: 'tours',
    path: '/tours/',
    title: tr('Tours & Experiences'),
    description: tr('Gorilla trekking, wildlife safaris, lake and forest tours and cultural experiences in Rwanda, Burundi, Uganda, Tanzania and Kenya, led by local guides.'),
    image: '1664793484534-497c51a08efb',
    overHero: true,
    body:
      pageHero({
        photo: '1664793484534-497c51a08efb',
        title: tr('Tours & Experiences'),
        lead: tr('Gorilla treks, safaris, lakes, forests and royal heritage — each led by a local guide.'),
        caption: tr('Zebras on the savanna'),
      }) +
      filters +
      grid +
      custom +
      detailDialog,
  });
}
