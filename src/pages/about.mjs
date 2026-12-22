import { faqs } from '../data.mjs';
import { page, pageHero, picture, esc } from '../layout.mjs';

// Placeholder team — replace names, roles and photos with your own.
const team = [
  { name: 'Aline Mukamana', role: 'Founder & lead planner', base: 'Kigali' },
  { name: 'Joseph Okello', role: 'Senior guide, Uganda', base: 'Kampala' },
  { name: 'Eric Ndayishimiye', role: 'Senior guide, Burundi', base: 'Bujumbura' },
  { name: 'Neema Mushi', role: 'Operations, Tanzania', base: 'Arusha' },
];

export default function aboutPage() {
  const story = `
<section class="section">
  <div class="wrap story">
    <div class="story__text">
      <h2 class="h2">Planned here, not from overseas</h2>
      <p class="lede">Afrivista Safaris is an East African company. The people who answer your first message are the same people who arrange your permits, transport and guides on the ground.</p>
      <p>That keeps plans honest. We know which roads wash out in April, which mornings are best on the Rusizi Delta and when the drummers perform at Gishora. When something changes on the ground, we hear about it first and adjust your trip before it affects you.</p>
      <p>We keep groups small and guides local. You set the pace — a long hour with a gorilla family, or a slow afternoon by Lake Tanganyika.</p>
    </div>
    <figure class="story__figure">
      ${picture('1516426122078-c23e76319801', 'Safari vehicle at sunset', { sizes: '(min-width: 900px) 45vw, 100vw', w: 1000 })}
    </figure>
  </div>
</section>`;

  const values = `
<section class="section section--ink">
  <div class="wrap">
    <h2 class="h2">What we commit to</h2>
    <div class="values">
      <div><h3>Fair pay for local teams</h3><p>Guides, trackers and porters are paid above park minimums, and tips go to them in full.</p></div>
      <div><h3>Conservation in the price</h3><p>Permit fees fund park rangers and community projects. We add a contribution to a community fund near every park we visit.</p></div>
      <div><h3>Places we know first-hand</h3><p>Every tour runs on routes our team has guided themselves, and we recommend only stays we have visited.</p></div>
    </div>
  </div>
</section>`;

  const teamSection = `
<section class="section">
  <div class="wrap">
    <h2 class="h2">The team</h2>
    <p class="section__lead">Planners and guides across four countries, most with ten years or more in the field.</p>
    <ul class="team">
      ${team
        .map(
          (m) => `<li class="team__member">
        <span class="team__avatar" aria-hidden="true">${m.name
          .split(' ')
          .map((p) => p[0])
          .join('')}</span>
        <h3>${esc(m.name)}</h3>
        <p>${esc(m.role)}<br><span>${esc(m.base)}</span></p>
      </li>`,
        )
        .join('')}
    </ul>
  </div>
</section>`;

  const strip = ['1650668302197-7f556c34cb91', '1537706388178-55c10865b82e', '1535082623926-b39352a03fb7', '1621367296494-e64fd2a2d890', '1569691106162-cfdf73228d43', '1694771169926-abc9a56508c1'];
  const stripAlts = ['Camp on the Kilimanjaro trail', 'Traditional dance', 'Wildebeest on the plains', 'Boat at sunset on the lake', 'Leopard on a branch', 'Lodge pool at sunset'];
  const onTheRoad = `
<section class="section section--mist section--flush">
  <div class="wrap section__head">
    <h2 class="h2">On the road</h2>
  </div>
  <div class="swiper strip" data-strip>
    <div class="swiper-wrapper">
      ${strip.map((id, i) => `<div class="swiper-slide">${picture(id, stripAlts[i], { sizes: '(min-width: 900px) 30vw, 75vw', w: 800 })}</div>`).join('')}
    </div>
  </div>
</section>`;

  const faq = `
<section class="section">
  <div class="wrap faq">
    <h2 class="h2">Questions we get often</h2>
    <div class="faq__list">
      ${faqs.map((f) => `<details class="faq__item"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}
    </div>
  </div>
</section>`;

  return page({
    key: 'about',
    path: '/about/',
    title: 'About Afrivista Safaris',
    description: 'An East African tour company: local guides, fair pay and experiences across Rwanda, Burundi, Uganda and Tanzania.',
    image: '1519299390871-0028583860dd',
    overHero: true,
    body:
      pageHero({
        photo: '1519299390871-0028583860dd',
        title: 'About Afrivista Safaris',
        lead: 'A small team of planners and guides from Rwanda, Burundi, Uganda and Tanzania.',
        caption: 'Tented camp on a ridge',
      }) +
      story +
      values +
      teamSection +
      onTheRoad +
      faq,
  });
}
