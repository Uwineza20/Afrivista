// ---------------------------------------------------------------------------
// Afrivista Safaris — site content.
// Edit this file to change tours, destinations, photos and contact details,
// then run `node build.mjs` to regenerate /public.
// ---------------------------------------------------------------------------

export const site = {
  name: 'Afrivista Safaris',
  url: 'https://afrivistasafaris.com', // used for canonical links + sitemap
  email: 'booking@afrivistasafaris.com',
  phone: '+250 789 755 725',
  whatsapp: '250789755725', // main WhatsApp (digits only) — floating button + booking form fallback
  // All WhatsApp lines, shown on the Contact page and in the footer.
  whatsappLines: [
    { label: 'Rwanda', number: '+250 789 755 725', wa: '250789755725' },
    { label: 'Burundi', number: '+257 714 486 56', wa: '25771448656' },
  ],
  office: '4 Avenue du Lac, Bujumbura, Burundi',
  hours: 'Mon–Sat, 8:00–18:00 (Bujumbura time, UTC+2)',
  // Where booking requests are POSTed as JSON (Formspree, Web3Forms, Basin,
  // or your own endpoint). Leave empty to fall back to WhatsApp/email.
  formEndpoint: '',
  newsletterEndpoint: '',
  social: {
    instagram: 'https://instagram.com/',
    facebook: 'https://facebook.com/',
    youtube: 'https://youtube.com/',
  },
};

// Unsplash image helper. Every photo is referenced by its Unsplash photo id,
// so swapping a picture is a one-line change. To self-host instead, drop a
// file into static/assets/img/ and use img('local:/assets/img/name.jpg').
export function img(id, w = 1200, h) {
  if (id.startsWith('local:')) return id.slice(6);
  const crop = h ? `&h=${h}` : '';
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${crop}&q=72`;
}
export function srcset(id, widths = [480, 800, 1200, 1800]) {
  if (id.startsWith('local:')) return '';
  return widths.map((w) => `${img(id, w)} ${w}w`).join(', ');
}
export const countries = [
  {
    slug: 'rwanda',
    name: 'Rwanda',
    tagline: 'Mountain gorillas, golden monkeys, rainforest canopy and royal heritage.',
    intro:
      'Small, safe and easy to travel, Rwanda packs volcanoes, primate forests and a Big Five savanna into a country you can cross in a day. Most trips start in Kigali, two and a half hours from the gorillas.',
    airport: 'Kigali International (KGL)',
    bestTime: 'June–September, December–February',
    currency: 'Rwandan franc (RWF); USD widely accepted',
    photo: '1581252789066-5110779bda1b',
  },
  {
    slug: 'burundi',
    name: 'Burundi',
    tagline: 'Hippos in the Rusizi Delta, royal drummers and the shores of Lake Tanganyika.',
    intro:
      'Burundi is East Africa’s quiet surprise: green hills, tea estates, wetlands full of birds and the long beaches of Lake Tanganyika. It is also home to the royal drumming tradition listed by UNESCO, still performed at Gishora.',
    airport: 'Melchior Ndadaye International, Bujumbura (BJM)',
    bestTime: 'June–August, December–January',
    currency: 'Burundian franc (BIF); bring USD or EUR cash',
    photo: '1672787076496-ccb18a869605',
  },
  {
    slug: 'uganda',
    name: 'Uganda',
    tagline: 'Gorillas in Bwindi, tree-climbing lions and the source of the Nile.',
    intro:
      'Uganda is green and wild. Track mountain gorillas in Bwindi Impenetrable National Park, and cruise the Kazinga Channel past hippos and elephants in Queen Elizabeth National Park.',
    airport: 'Entebbe International (EBB)',
    bestTime: 'June–September, December–February',
    currency: 'Ugandan shilling (UGX); USD widely accepted',
    photo: '1557849582-5875ac6dee83',
  },
  {
    slug: 'tanzania',
    name: 'Tanzania',
    tagline: 'The Serengeti, the Ngorongoro Crater, Kilimanjaro and Zanzibar.',
    intro:
      'Tanzania holds some of the biggest names in Africa. Follow the migration across the Serengeti, drive down into the Ngorongoro Crater, climb Kilimanjaro, then finish on Zanzibar’s white beaches. We plan Tanzania trips to order.',
    airport: 'Kilimanjaro International (JRO) or Zanzibar (ZNZ)',
    bestTime: 'June–October, January–February',
    currency: 'Tanzanian shilling (TZS); USD widely accepted',
    photo: '1707410436230-d4b2fba910e7',
  },
];

// `tour` = which experience the destination's "Quick book" button opens.
// Leave it out to open the booking form as a tailor-made request.
export const destinations = [
  { slug: 'volcanoes', name: 'Volcanoes National Park', country: 'rwanda', photo: '1581252789066-5110779bda1b', tour: 'volcanoes-gorilla-trekking', known: 'Mountain gorillas, golden monkeys', blurb: 'Bamboo forest on the slopes of the Virunga volcanoes, home to habituated gorilla families.' },
  { slug: 'nyungwe', name: 'Nyungwe National Park', country: 'rwanda', photo: '1583140310426-9187b6489be3', tour: 'nyungwe-canopy-walkway', known: 'Canopy walkway, chimpanzees, rare birds', blurb: 'One of Africa’s oldest rainforests, with a suspension walkway high above the canopy.' },
  { slug: 'akagera', name: 'Akagera National Park', country: 'rwanda', photo: '1543107484-b13a21b26e8c', tour: 'akagera-4x4-safari', known: 'Big Five, lakes, savanna', blurb: 'Rwanda’s savanna park, with lions and rhinos reintroduced in recent years.' },
  { slug: 'kigali', name: 'Kigali', country: 'rwanda', photo: '1689013398932-b576a11e07a1', tour: 'kigali-city-coffee', known: 'City tours, specialty coffee', blurb: 'A clean, green capital spread over hills — the start of most Rwanda trips.' },
  { slug: 'rusizi', name: 'Rusizi National Park', country: 'burundi', photo: '1608573755719-bf29c3a964c9', tour: 'rusizi-boat-tour', known: 'Hippos, delta boat trips, birds', blurb: 'Wetlands where the Rusizi River meets Lake Tanganyika, minutes from Bujumbura.' },
  { slug: 'tanganyika', name: 'Lake Tanganyika & Bujumbura', country: 'burundi', photo: '1514547085879-968fe519da2c', tour: 'bujumbura-city-lake-tanganyika', known: 'Beaches, sunsets, city landmarks', blurb: 'The world’s longest freshwater lake, with Burundi’s largest city on its shore.' },
  { slug: 'kibira', name: 'Kibira National Park', country: 'burundi', photo: '1672576169134-e33cc26c169c', tour: 'kibira-teza-tea', known: 'Montane rainforest, tea estates', blurb: 'Mountain rainforest on the Congo–Nile ridge, bordered by the tea fields of Teza.' },
  { slug: 'kirundo', name: 'Kirundo Lakes', country: 'burundi', photo: '1770546597575-4fb65e13aec2', tour: 'kirundo-lakes-wetlands', known: 'Birdwatching, Lake Rwihinda boat rides', blurb: 'A cluster of calm northern lakes, known locally as the lakes of birds.' },
  { slug: 'bwindi', name: 'Bwindi Impenetrable National Park', country: 'uganda', photo: '1590692995294-564cea87a687', tour: 'uganda-gorilla-trekking', known: 'Nearly half the world’s mountain gorillas', blurb: 'Steep, tangled forest where trackers lead small groups to habituated gorilla families.' },
  { slug: 'queen-elizabeth', name: 'Queen Elizabeth National Park', country: 'uganda', photo: '1588384244626-484b69024d9a', known: 'Kazinga Channel, tree-climbing lions', blurb: 'Crater lakes, savanna and a channel crowded with hippos and buffalo.' },
  { slug: 'serengeti', name: 'Serengeti', country: 'tanzania', photo: '1564101160531-4838e8a5f4e7', known: 'The Great Migration, balloon safaris', blurb: 'Two million wildebeest and zebra moving in a year-long loop through endless plains.' },
  { slug: 'ngorongoro', name: 'Ngorongoro Crater', country: 'tanzania', photo: '1516497084411-042e90c17be1', known: 'Black rhino, wildlife in one caldera', blurb: 'A collapsed volcano 600 metres deep, holding around 25,000 large animals.' },
  { slug: 'kilimanjaro', name: 'Mount Kilimanjaro', country: 'tanzania', photo: '1611961547440-bde7c756990f', known: 'Summit treks, 5,895 m', blurb: 'Africa’s highest peak, climbable without technical gear over six to eight days.' },
  { slug: 'zanzibar', name: 'Zanzibar', country: 'tanzania', photo: '1621583628955-42fbc37bf424', known: 'Beaches, Stone Town, spice farms', blurb: 'Turquoise water, dhows at sunset and the old lanes of Stone Town.' },
];

export const styles = [
  { slug: 'primates', name: 'Gorillas & primates' },
  { slug: 'wildlife', name: 'Wildlife & safaris' },
  { slug: 'nature', name: 'Lakes, forests & waterfalls' },
  { slug: 'culture', name: 'Culture & heritage' },
];

// Tours & experiences. `summary` shows on cards; `description` in the detail view.
// `featured: true` puts it in the home page carousel.
export const tours = [
  // ---- Rwanda ----
  {
    slug: 'volcanoes-gorilla-trekking',
    name: 'Volcanoes National Park: Gorilla Trekking Tour',
    country: 'rwanda',
    style: 'primates',
    photo: '1509897739002-791fa79aac9b',
    summary: 'Trek through Rwanda’s Volcanoes National Park with an experienced ranger and guide to seek endangered mountain gorillas in their natural habitat.',
    featured: true,
  },
  {
    slug: 'akagera-4x4-safari',
    name: 'Akagera National Park: Guided 4x4 Safari',
    country: 'rwanda',
    style: 'wildlife',
    photo: '1665070385454-5e0c4421a38c',
    summary: 'Search for Rwanda’s iconic wildlife on a guided 4x4 safari through Akagera National Park’s savannahs, lakes, and diverse habitats.',
    featured: true,
  },
  {
    slug: 'nyungwe-canopy-walkway',
    name: 'Nyungwe National Park: Canopy Walkway Experience',
    country: 'rwanda',
    style: 'nature',
    photo: '1657463420259-1c92c609f89e',
    summary: 'Walk high above Nyungwe’s ancient rainforest, follow forest trails with a local guide, and look for primates, rare birds, and other wildlife.',
    featured: true,
  },
  {
    slug: 'bigogwe-culture-nature',
    name: 'Bigogwe: Culture and Nature Tour',
    country: 'rwanda',
    style: 'culture',
    photo: '1605087844580-802e15eb8a4d',
    summary: 'Discover Bigogwe’s rural traditions, cattle-farming heritage, and rolling green landscapes with insights from a local guide.',
  },
  {
    slug: 'nyanza-kings-palace',
    name: 'Nyanza: King’s Palace Museum Tour',
    country: 'rwanda',
    style: 'culture',
    photo: '1751895638568-32259b7d45fd',
    summary: 'Explore Rwanda’s royal heritage in Nyanza, from a traditional palace and beehive-shaped house to the celebrated long-horned Inyambo cattle.',
  },
  {
    slug: 'golden-monkey-trekking',
    name: 'Golden Monkey Trekking Tour',
    country: 'rwanda',
    style: 'primates',
    photo: '1558724483-0a9d17b1defc',
    summary: 'Discover Rwanda’s endangered golden monkeys on a guided trek through the bamboo forests of Volcanoes National Park.',
    description:
      'Discover Rwanda’s endangered golden monkeys on a guided trek through the beautiful bamboo forests of Volcanoes National Park. Observe these playful primates in their natural habitat while learning about their behavior, biodiversity, and conservation. Enjoy an unforgettable wildlife adventure surrounded by Rwanda’s stunning volcanic landscapes.',
    featured: true,
  },
  {
    slug: 'kigali-city-coffee',
    name: 'Kigali City Tour & Specialty Coffee Masterclass',
    country: 'rwanda',
    style: 'culture',
    photo: '1762277142767-6e614520de15',
    summary: 'Escape the busy city and enjoy a peaceful getaway at Lake Muhazi. Relax by the lakeshore, admire Rwanda’s beautiful landscapes, and enjoy the calm atmosphere of this scenic destination.',
    description:
      'Escape the busy city and enjoy a peaceful getaway at Lake Muhazi. Relax by the lakeshore, admire Rwanda’s beautiful landscapes, and enjoy the calm atmosphere of this scenic destination. Perfect for nature lovers, couples, and travelers seeking relaxation and fresh air.',
  },

  // ---- Burundi ----
  {
    slug: 'rusizi-boat-tour',
    name: 'Rusizi National Park: Guided Wildlife Boat Tour',
    country: 'burundi',
    style: 'wildlife',
    photo: '1527436553949-ea84cd6cf13c',
    summary: 'Explore Rusizi National Park with a local guide, cruise the Rusizi Delta, spot hippos and birds, and learn about Burundi’s wetlands.',
    featured: true,
  },
  {
    slug: 'mugere-livingstone-stanley',
    name: 'Mugere: Livingstone–Stanley Monument Guided Tour',
    country: 'burundi',
    style: 'culture',
    photo: '1589715718565-223fdf9b7cd4',
    summary: 'Travel from Bujumbura to Mugere with a local guide to explore the 1871 Livingstone–Stanley Monument and admire Lake Tanganyika views.',
  },
  {
    slug: 'ruvubu-wildlife',
    name: 'Ruvubu National Park: Guided Wildlife Experience',
    country: 'burundi',
    style: 'wildlife',
    photo: '1618149496704-db8b9c49ac62',
    summary: 'Explore northeastern Burundi’s largest protected ecosystem with a local guide and look for wildlife across Ruvubu’s savannah.',
  },
  {
    slug: 'bujumbura-city-lake-tanganyika',
    name: 'Bujumbura: City Tour and Lake Tanganyika Tour',
    country: 'burundi',
    style: 'culture',
    photo: '1680200023508-5289ae3de157',
    summary: 'Discover Bujumbura’s landmarks with a local guide, learn about Burundi’s culture, and unwind beside scenic Lake Tanganyika.',
  },
  {
    slug: 'kirundo-lakes-wetlands',
    name: 'Kirundo: Lakes and Wetlands Guided Tour',
    country: 'burundi',
    style: 'nature',
    photo: '1790947641088-6ccd020c29b2',
    summary: 'Explore northern Burundi’s lakes and wetlands with a local guide, including birdwatching at Lake Rwihinda and a boat ride on its calm waters.',
    featured: true,
  },
  {
    slug: 'kibira-teza-tea',
    name: 'Kibira National Park & Teza Tea Plantation Tour',
    country: 'burundi',
    style: 'nature',
    photo: '1672575659057-a2061f9a576b',
    summary: 'Explore Kibira National Park’s rainforest with a local guide, then discover tea cultivation and processing amid the green landscapes of Teza.',
  },
  {
    slug: 'karera-waterfalls-nile-source',
    name: 'Bujumbura: Karera Waterfalls & Nile Source Tour',
    country: 'burundi',
    style: 'nature',
    photo: '1675975680141-154c90876e8e',
    summary: 'Explore Karera Waterfalls viewpoints, the Source of the Nile monument, Burundi’s cultural heritage, and traditional drumming with a local guide.',
  },
  {
    slug: 'gishora-drumming-gitega-museum',
    name: 'Bujumbura: Gishora Drumming and Gitega Museum Tour',
    country: 'burundi',
    style: 'culture',
    photo: '1523689119443-df96632084a1',
    summary: 'Travel from Bujumbura with a local guide to see Burundi’s royal drumming traditions at Gishora and explore cultural collections at the National Museum of Gitega.',
    featured: true,
  },

  // ---- Uganda ----
  {
    slug: 'uganda-gorilla-trekking',
    name: 'Uganda Mountain Gorilla Trekking Trip',
    country: 'uganda',
    style: 'primates',
    photo: '1557446125-1407c9264ff0',
    summary: 'An unforgettable mountain gorilla trekking adventure in Uganda’s Bwindi Impenetrable National Park, hiking through lush rainforest with experienced guides.',
    description:
      'Experience an unforgettable mountain gorilla trekking adventure in Uganda’s Bwindi Impenetrable National Park. Hike through lush rainforest with experienced guides in search of endangered mountain gorillas in their natural habitat. Discover Uganda’s rich biodiversity, enjoy breathtaking forest scenery, and learn about gorilla conservation. A unique wildlife experience for nature lovers and adventure seekers.',
    note: 'A valid gorilla trekking permit is required, and sightings are not guaranteed.',
    featured: true,
  },
];

// Photo highlights gallery. `tour` links the "Book this" button to an experience.
export const gallery = [
  // Order + sizes tile a 4-column grid with no gaps: tall, wide, ·, ·, tall, ·, ·, ·, ·, wide, wide
  { id: '1463852247062-1bbca38f7805', caption: 'Mountain gorilla, Virunga massif', tour: 'volcanoes-gorilla-trekking', size: 'tall' },
  { id: '1608573755719-bf29c3a964c9', caption: 'Hippo in the Rusizi Delta', tour: 'rusizi-boat-tour', size: 'wide' },
  { id: '1790947641088-6ccd020c29b2', caption: 'Grey crowned crane in the wetlands', tour: 'kirundo-lakes-wetlands' },
  { id: '1537930385926-b88db6f104a1', caption: 'Traditional drumming', tour: 'gishora-drumming-gitega-museum' },
  { id: '1675975680141-154c90876e8e', caption: 'Waterfall in the Burundi highlands', tour: 'karera-waterfalls-nile-source', size: 'tall' },
  { id: '1558724483-0a9d17b1defc', caption: 'Monkey in the forest canopy', tour: 'golden-monkey-trekking' },
  { id: '1657463420259-1c92c609f89e', caption: 'Suspension bridge through the rainforest', tour: 'nyungwe-canopy-walkway' },
  { id: '1772228616071-aa344913b93e', caption: 'Freshly picked coffee cherries', tour: 'kigali-city-coffee' },
  { id: '1696963609168-5c3d93857ea4', caption: 'Tea on the green hills', tour: 'kibira-teza-tea' },
  { id: '1764875471800-eb6943ccf0ea', caption: 'Long-horned cattle', tour: 'nyanza-kings-palace', size: 'wide' },
  { id: '1532574754390-44dc5c6780bb', caption: 'Giraffe at golden hour', tour: 'akagera-4x4-safari', size: 'wide' },
];

// Best months per experience. 2 = best, 1 = good, 0 = rainy / limited.
export const seasons = [
  { name: 'Gorilla & golden monkey treks', where: 'Rwanda, Uganda', months: [2, 2, 1, 0, 0, 2, 2, 2, 2, 1, 0, 1] },
  { name: 'Savanna safaris', where: 'Akagera, Ruvubu', months: [2, 2, 1, 0, 0, 2, 2, 2, 2, 1, 1, 1] },
  { name: 'Birdwatching', where: 'Kirundo, Rusizi, Nyungwe', months: [2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 2, 2] },
  { name: 'Lake Tanganyika', where: 'Bujumbura, Mugere', months: [2, 1, 0, 0, 1, 2, 2, 2, 1, 1, 0, 2] },
  { name: 'Serengeti safaris', where: 'Tanzania', months: [2, 2, 2, 0, 0, 2, 2, 2, 2, 2, 1, 2] },
];

export const heroSlides = [
  { id: '1581281863883-2469417a1668', caption: 'Mountain gorilla, Volcanoes National Park' },
  { id: '1516426122078-c23e76319801', caption: 'Evening game drive' },
  { id: '1527436553949-ea84cd6cf13c', caption: 'Hippos in the shallows' },
];

export const faqs = [
  { q: 'How far ahead should I book a gorilla trek?', a: 'Permits are limited to eight people per gorilla family per day. For June–September, book four to six months ahead. We buy the permit as soon as your booking is confirmed. Sightings are very likely but never guaranteed.' },
  { q: 'Can I combine several experiences?', a: 'Yes — most travellers do. Pick the experiences you like, for example gorillas in Rwanda and the Rusizi boat tour in Burundi, and we plan the route, transport and stays between them.' },
  { q: 'What is included?', a: 'A local guide, transport from your hotel or a set meeting point, and entry fees for the parks and sites on the tour. Permits are included where the tour says so. Flights, visas, tips and drinks are not included.' },
  { q: 'How do payments work?', a: 'You get a full quote after we confirm availability. A 30% deposit confirms your booking and secures permits. The balance is due before you travel. We accept bank transfer and card.' },
  { q: 'Is it suitable for children?', a: 'Many experiences work well for families. Gorilla treks have a minimum age of 15, so we plan alternative activities for younger children on those days.' },
];
