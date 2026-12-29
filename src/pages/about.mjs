import { faqs, tr } from '../i18n.mjs';
import { page, pageHero, picture, esc } from '../layout.mjs';

export default function aboutPage() {
  const story = `
<section class="section">
  <div class="wrap story">
    <div class="story__text">
      <h2 class="h2">${tr('Planned Here, Not from Overseas')}</h2>
      <p class="lede">${tr('Afrivista Safaris is an East African travel company built around local knowledge and trusted partnerships. Our team works closely with destination-based partners who help arrange permits, transport, guides and other services on the ground.')}</p>
      <p>${tr('That keeps your plans realistic and well-informed. From gorilla trekking in Rwanda and Uganda to wildlife safaris in Kenya and Tanzania, from the cultural traditions of Burundi to the beautiful shores of Lake Tanganyika and Zanzibar, we work with local people who understand each destination. When conditions change, our partners help us adapt your plans.')}</p>
      <p>${tr('We believe in meaningful travel, small-group experiences and local expertise. You set the pace — whether exploring the savannahs of the Serengeti, discovering the landscapes of Murchison Falls, experiencing the traditions of Gishora, or enjoying a relaxing afternoon by Lake Tanganyika.')}</p>
    </div>
    <figure class="story__figure">
      ${picture('1653645800783-dceecedc2c59', tr('Wooden boat on a quiet lake'), { sizes: '(min-width: 900px) 45vw, 100vw', w: 1000 })}
    </figure>
  </div>
</section>`;

  const values = `
<section class="section section--ink">
  <div class="wrap">
    <h2 class="h2">${tr('What We Stand For')}</h2>
    <div class="values">
      <div><h3>${tr('Fair Partnerships')}</h3><p>${tr('We work with local guides and service providers, promoting fair compensation, respect and transparent partnerships.')}</p></div>
      <div><h3>${tr('Responsible Tourism')}</h3><p>${tr('We support responsible travel practices that respect wildlife, protect natural environments and benefit local communities.')}</p></div>
      <div><h3>${tr('Local Knowledge')}</h3><p>${tr('We work with destination-based partners who understand their regions and help us create authentic, well-organized travel experiences.')}</p></div>
    </div>
  </div>
</section>`;

  const strip = [
    ['1620896712848-d05411ec91ec', tr('Dhow on the Zanzibar shore')],
    ['1537706388178-55c10865b82e', tr('Traditional dance')],
    ['1713639160585-fa2ea361e01e', tr('Flamingos on the lake')],
    ['1575992042651-e35f5a391252', tr('Sailboat at sunset')],
    ['1772125802519-78b0a542acaa', tr('Lioness resting in a tree')],
    ['1653645800971-b46f2322da3c', tr('Walkers on a forest trail')],
  ];
  const onTheRoad = `
<section class="section section--mist section--flush">
  <div class="wrap section__head">
    <h2 class="h2">${tr('On the road')}</h2>
  </div>
  <div class="swiper strip" data-strip>
    <div class="swiper-wrapper">
      ${strip.map(([id, alt]) => `<div class="swiper-slide">${picture(id, alt, { sizes: '(min-width: 900px) 30vw, 75vw', w: 800 })}</div>`).join('')}
    </div>
  </div>
</section>`;

  const faq = `
<section class="section">
  <div class="wrap faq">
    <h2 class="h2">${tr('Questions we get often')}</h2>
    <div class="faq__list">
      ${faqs.map((f) => `<details class="faq__item"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}
    </div>
  </div>
</section>`;

  return page({
    key: 'about',
    path: '/about/',
    title: tr('About Afrivista Safaris'),
    description: tr('An East African tour company: local guides, fair partnerships and experiences across Rwanda, Burundi, Uganda, Tanzania and Kenya.'),
    image: '1651860282296-47055c68580e',
    overHero: true,
    body:
      pageHero({
        photo: '1651860282296-47055c68580e',
        title: tr('About Afrivista Safaris'),
        lead: tr('A small team of planners and guides from Rwanda, Burundi, Uganda and Tanzania.'),
        caption: tr('Lakes and green hills'),
      }) +
      story +
      values +
      onTheRoad +
      faq,
  });
}
