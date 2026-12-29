// ---------------------------------------------------------------------------
// Afrivista Safaris — site content.
// Edit this file to change tours, destinations, photos and contact details,
// then run `node build.mjs` to regenerate /public.
// ---------------------------------------------------------------------------

export const site = {
  name: 'Afrivista Safaris',
  url: 'https://afrivistasafaris.com', // used for canonical links + sitemap
  email: 'booking@afrivistasafaris.com',
  phone: '+257 71 44 86 56', // the one contact number (WhatsApp), as shown on the site
  whatsapp: '25771448656', // same number, digits only — used in every WhatsApp link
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
    currency: 'USD',
    photo: '1722293128789-d0155fa8e9ad',
  },
  {
    slug: 'burundi',
    name: 'Burundi',
    tagline: 'Hippos in the Rusizi Delta, royal drummers and the shores of Lake Tanganyika.',
    intro:
      'Burundi is East Africa’s quiet surprise: green hills, tea estates, wetlands full of birds and the long beaches of Lake Tanganyika. It is also home to the royal drumming tradition listed by UNESCO, still performed at Gishora.',
    airport: 'Melchior Ndadaye International, Bujumbura (BJM)',
    bestTime: 'June–August, December–January',
    currency: 'USD',
    photo: '1672575659188-e7dd57652db3',
  },
  {
    slug: 'uganda',
    name: 'Uganda',
    tagline: 'Gorillas in Bwindi, tree-climbing lions and the source of the Nile.',
    intro:
      'Uganda is green and wild. Track mountain gorillas in Bwindi Impenetrable National Park, and cruise the Kazinga Channel past hippos and elephants in Queen Elizabeth National Park.',
    airport: 'Entebbe International (EBB)',
    bestTime: 'June–September, December–February',
    currency: 'USD',
    photo: '1653645190009-1e13eb0fdb7e',
  },
  {
    slug: 'tanzania',
    name: 'Tanzania',
    tagline: 'The Serengeti, the Ngorongoro Crater, Kilimanjaro and Zanzibar.',
    intro:
      'Tanzania holds some of the biggest names in Africa. Follow the migration across the Serengeti, drive down into the Ngorongoro Crater, climb Kilimanjaro, then finish on Zanzibar’s white beaches.',
    airport: 'Kilimanjaro International (JRO) or Zanzibar (ZNZ)',
    bestTime: 'June–October, January–February',
    currency: 'USD',
    photo: '1745885979468-44a855f8a5fa',
  },
  {
    slug: 'kenya',
    name: 'Kenya',
    tagline: 'Big cats in the Maasai Mara, elephants below Kilimanjaro and Indian Ocean beaches.',
    intro:
      'Kenya is classic safari country. Look for big cats in the Maasai Mara, watch elephants in Amboseli and Tsavo, stop at Lake Nakuru for rhinos, then rest on the white sand of Diani Beach.',
    airport: 'Jomo Kenyatta International, Nairobi (NBO)',
    bestTime: 'June–October, January–February',
    currency: 'USD',
    photo: '1791714776588-33ac6685de30',
  },
];

// `tour` = which experience the destination's "Quick book" button opens.
// Leave it out to open the booking form as a tailor-made request.
export const destinations = [
  { slug: 'volcanoes', name: 'Volcanoes National Park', country: 'rwanda', photo: '1773975006646-04184f1eb137', tour: 'volcanoes-gorilla-trekking', known: 'Mountain gorillas, golden monkeys', blurb: 'Bamboo forest on the slopes of the Virunga volcanoes, home to habituated gorilla families.' },
  { slug: 'nyungwe', name: 'Nyungwe National Park', country: 'rwanda', photo: '1489640818597-89b1edc97db5', tour: 'nyungwe-canopy-walkway', known: 'Canopy walkway, chimpanzees, rare birds', blurb: 'One of Africa’s oldest rainforests, with a suspension walkway high above the canopy.' },
  { slug: 'akagera', name: 'Akagera National Park', country: 'rwanda', photo: '1621267338079-6fb96bd73287', tour: 'akagera-4x4-safari', known: 'Big Five, lakes, savanna', blurb: 'Rwanda’s savanna park, with lions and rhinos reintroduced in recent years.' },
  { slug: 'kigali', name: 'Kigali', country: 'rwanda', photo: '1786795468102-84cd1ac41cd8', tour: 'kigali-city-coffee', known: 'City tours, specialty coffee', blurb: 'A clean, green capital spread over hills — the start of most Rwanda trips.' },
  { slug: 'rusizi', name: 'Rusizi National Park', country: 'burundi', photo: '1712642436580-c591b32a6353', tour: 'rusizi-boat-tour', known: 'Hippos, delta boat trips, birds', blurb: 'Wetlands where the Rusizi River meets Lake Tanganyika, minutes from Bujumbura.' },
  { slug: 'tanganyika', name: 'Lake Tanganyika & Bujumbura', country: 'burundi', photo: '1514547085879-968fe519da2c', tour: 'bujumbura-city-lake-tanganyika', known: 'Beaches, sunsets, city landmarks', blurb: 'The world’s longest freshwater lake, with Burundi’s largest city on its shore.' },
  { slug: 'kibira', name: 'Kibira National Park', country: 'burundi', photo: '1672575659699-33e02d8a51a5', tour: 'kibira-teza-tea', known: 'Montane rainforest, tea estates', blurb: 'Mountain rainforest on the Congo–Nile ridge, bordered by the tea fields of Teza.' },
  { slug: 'kirundo', name: 'Kirundo Lakes', country: 'burundi', photo: '1770546597575-4fb65e13aec2', tour: 'kirundo-lakes-wetlands', known: 'Birdwatching, Lake Rwihinda boat rides', blurb: 'A cluster of calm northern lakes, known locally as the lakes of birds.' },
  { slug: 'bwindi', name: 'Bwindi Impenetrable National Park', country: 'uganda', photo: '1669830512962-6624050ffd6a', tour: 'uganda-gorilla-trekking', known: 'Nearly half the world’s mountain gorillas', blurb: 'Steep, tangled forest where trackers lead small groups to habituated gorilla families.' },
  { slug: 'queen-elizabeth', name: 'Queen Elizabeth National Park', country: 'uganda', photo: '1731406975530-eea2b2046d6d', tour: 'queen-elizabeth-safari', known: 'Kazinga Channel, tree-climbing lions', blurb: 'Crater lakes, savanna and a channel crowded with hippos and buffalo.' },
  { slug: 'murchison-falls', name: 'Murchison Falls National Park', country: 'uganda', photo: '1663498798455-8ce6d44d4505', tour: 'murchison-falls-safari', known: 'Nile waterfall, giraffes, hippos', blurb: 'Uganda’s largest national park, where the Nile squeezes through a narrow gorge.' },
  { slug: 'kibale', name: 'Kibale National Park', country: 'uganda', photo: '1782664388248-779da82f420c', tour: 'kibale-chimpanzee-trekking', known: 'Chimpanzees, rainforest primates', blurb: 'Rainforest in western Uganda and one of the best places to see wild chimpanzees.' },
  { slug: 'kampala', name: 'Kampala', country: 'uganda', photo: '1777887544354-74a7248c8a74', tour: 'kampala-city-tour', known: 'Markets, landmarks, Buganda heritage', blurb: 'Uganda’s lively capital, spread over green hills near Lake Victoria.' },
  { slug: 'lake-mburo', name: 'Lake Mburo National Park', country: 'uganda', photo: '1782324416683-9b4872869dd1', tour: 'lake-mburo-tour', known: 'Zebras, elands, lakes', blurb: 'A small savanna park that breaks up the drive between Kampala and Bwindi.' },
  { slug: 'serengeti', name: 'Serengeti', country: 'tanzania', photo: '1580145575237-75fec2a0320b', tour: 'serengeti-safari', known: 'The Great Migration, balloon safaris', blurb: 'Two million wildebeest and zebra moving in a year-long loop through endless plains.' },
  { slug: 'ngorongoro', name: 'Ngorongoro Crater', country: 'tanzania', photo: '1612128686131-349959faf2d7', known: 'Black rhino, wildlife in one caldera', blurb: 'A collapsed volcano 600 metres deep, holding around 25,000 large animals.' },
  { slug: 'kilimanjaro', name: 'Mount Kilimanjaro', country: 'tanzania', photo: '1489392191049-fc10c97e64b6', tour: 'kilimanjaro-trekking', known: 'Summit treks, 5,895 m', blurb: 'Africa’s highest peak, climbable without technical gear over six to eight days.' },
  { slug: 'zanzibar', name: 'Zanzibar', country: 'tanzania', photo: '1575999502951-4ab25b5ca889', tour: 'zanzibar-holiday', known: 'Beaches, Stone Town, spice farms', blurb: 'Turquoise water, dhows at sunset and the old lanes of Stone Town.' },
  { slug: 'lake-manyara', name: 'Lake Manyara National Park', country: 'tanzania', photo: '1641133293407-9455bfb409aa', tour: 'lake-manyara-safari', known: 'Elephants, baboons, water birds', blurb: 'A narrow park of forest and lakeshore at the foot of the Rift Valley escarpment.' },
  { slug: 'tarangire', name: 'Tarangire National Park', country: 'tanzania', photo: '1528277342758-f1d7613953a2', tour: 'tarangire-safari', known: 'Elephant herds, baobab trees', blurb: 'Baobab country along a river that draws wildlife through the dry months.' },
  { slug: 'maasai-mara', name: 'Maasai Mara National Reserve', country: 'kenya', photo: '1517846875602-2371528547d4', tour: 'maasai-mara-safari', known: 'Big cats, migration, balloon flights', blurb: 'Rolling grassland that joins the Serengeti, with big cats all year round.' },
  { slug: 'amboseli', name: 'Amboseli National Park', country: 'kenya', photo: '1791714776588-33ac6685de30', tour: 'amboseli-safari', known: 'Elephants, Kilimanjaro views', blurb: 'Open plains and marshes on the Tanzanian border, facing Mount Kilimanjaro.' },
  { slug: 'tsavo', name: 'Tsavo East & West', country: 'kenya', photo: '1658926342182-512ff6dcc08e', tour: 'tsavo-east-west-safari', known: 'Red elephants, Mzima Springs', blurb: 'Two neighbouring parks that together form Kenya’s largest protected wild area.' },
  { slug: 'lake-nakuru', name: 'Lake Nakuru National Park', country: 'kenya', photo: '1706393930160-7461857864e2', tour: 'lake-nakuru-safari', known: 'Rhinos, flamingos, zebras', blurb: 'A fenced Rift Valley park around a soda lake, and a rhino sanctuary.' },
  { slug: 'nairobi', name: 'Nairobi National Park', country: 'kenya', photo: '1709136242318-937b7ae73073', tour: 'nairobi-national-park-safari', known: 'Wildlife with a city skyline', blurb: 'Savanna on the edge of the capital, easy to visit on a stopover.' },
  { slug: 'diani', name: 'Diani Beach', country: 'kenya', photo: '1691161510065-298039a5b51b', tour: 'diani-beach-holiday', known: 'White sand, Indian Ocean', blurb: 'A long palm-lined beach on the coast south of Mombasa.' },
];

export const styles = [
  { slug: 'primates', name: 'Gorillas & primates' },
  { slug: 'wildlife', name: 'Wildlife & safaris' },
  { slug: 'nature', name: 'Lakes, forests & waterfalls' },
  { slug: 'culture', name: 'Culture & heritage' },
  { slug: 'beach', name: 'Beach holidays' },
  { slug: 'trekking', name: 'Mountain trekking' },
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
    photo: '1605559911928-e03606ea0dc0',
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
    photo: '1692019007242-36158877ec96',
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
    photo: '1722293111697-33c566a58b2f',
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
    photo: '1543336306-16c01a1cbaaa',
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
    photo: '1672787076496-ccb18a869605',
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
    photo: '1537930385926-b88db6f104a1',
    summary: 'Travel from Bujumbura with a local guide to see Burundi’s royal drumming traditions at Gishora and explore cultural collections at the National Museum of Gitega.',
    featured: true,
  },

  // ---- Uganda ----
  {
    slug: 'uganda-gorilla-trekking',
    name: 'Uganda Mountain Gorilla Trekking Trip',
    country: 'uganda',
    style: 'primates',
    photo: '1711198573482-a20210dc59a5',
    summary: 'An unforgettable mountain gorilla trekking adventure in Uganda’s Bwindi Impenetrable National Park, hiking through lush rainforest with experienced guides.',
    description:
      'Experience an unforgettable mountain gorilla trekking adventure in Uganda’s Bwindi Impenetrable National Park. Hike through lush rainforest with experienced guides in search of endangered mountain gorillas in their natural habitat. Discover Uganda’s rich biodiversity, enjoy breathtaking forest scenery, and learn about gorilla conservation. A unique wildlife experience for nature lovers and adventure seekers.',
    note: 'A valid gorilla trekking permit is required, and sightings are not guaranteed.',
    featured: true,
  },
  {
    slug: 'murchison-falls-safari',
    name: 'Murchison Falls Safari',
    country: 'uganda',
    style: 'wildlife',
    photo: '1704183683740-1400a49816b7',
    summary: 'See the Nile force its way through a narrow gorge at Murchison Falls, then look for giraffes, elephants, lions, and hippos with a local guide.',
  },
  {
    slug: 'queen-elizabeth-safari',
    name: 'Queen Elizabeth National Park Safari',
    country: 'uganda',
    style: 'wildlife',
    photo: '1731406975530-eea2b2046d6d',
    summary: 'Explore crater lakes and savanna, look for the tree-climbing lions of Ishasha, and see hippos and buffalo along the Kazinga Channel.',
  },
  {
    slug: 'kibale-chimpanzee-trekking',
    name: 'Kibale Chimpanzee Trekking',
    country: 'uganda',
    style: 'primates',
    photo: '1782664485979-d1489233df93',
    summary: 'Follow experienced trackers through Kibale’s rainforest to look for wild chimpanzees and other primates in their natural habitat.',
    note: 'A valid chimpanzee trekking permit is required, and sightings are not guaranteed.',
  },
  {
    slug: 'kampala-city-tour',
    name: 'Kampala City Tour',
    country: 'uganda',
    style: 'culture',
    photo: '1763220207281-c4d0febb61a8',
    summary: 'Discover Uganda’s hilly capital with a local guide, from its busy markets and city landmarks to the heritage of the Buganda Kingdom.',
  },
  {
    slug: 'lake-mburo-tour',
    name: 'Lake Mburo National Park Tours',
    country: 'uganda',
    style: 'wildlife',
    photo: '1782324416683-9b4872869dd1',
    summary: 'Look for zebras, impalas, elands, and hippos in a compact savanna park of acacia woodland and lakes in western Uganda.',
  },

  // ---- Tanzania ----
  {
    slug: 'serengeti-safari',
    name: 'Serengeti National Park Safari',
    country: 'tanzania',
    style: 'wildlife',
    photo: '1580145575237-75fec2a0320b',
    summary: 'Cross the Serengeti’s open plains with a local guide, looking for lions, elephants, cheetahs, and the great herds of wildebeest and zebra.',
  },
  {
    slug: 'kilimanjaro-trekking',
    name: 'Mount Kilimanjaro Trekking',
    country: 'tanzania',
    style: 'trekking',
    photo: '1489392191049-fc10c97e64b6',
    summary: 'Climb Africa’s highest mountain with an experienced mountain guide, walking from rainforest through moorland and alpine desert towards the 5,895 m summit.',
    note: 'Reaching the summit depends on weather, fitness and acclimatisation, and is not guaranteed.',
  },
  {
    slug: 'zanzibar-holiday',
    name: 'Zanzibar Holiday',
    country: 'tanzania',
    style: 'beach',
    photo: '1575999502951-4ab25b5ca889',
    summary: 'Unwind on Zanzibar’s white-sand beaches, wander the old lanes of Stone Town, and discover the island’s spice farms.',
  },
  {
    slug: 'lake-manyara-safari',
    name: 'Lake Manyara Safari',
    country: 'tanzania',
    style: 'wildlife',
    photo: '1612374300229-5c15f80cbf57',
    summary: 'Drive beneath the Rift Valley escarpment through groundwater forest and lakeshore, looking for elephants, baboons, tree-climbing lions, and water birds.',
  },
  {
    slug: 'tarangire-safari',
    name: 'Tarangire Safari Tours',
    country: 'tanzania',
    style: 'wildlife',
    photo: '1564310090921-38972379169b',
    summary: 'Explore a landscape of giant baobabs along the Tarangire River, known for its large elephant herds in the dry season.',
  },

  // ---- Kenya ----
  {
    slug: 'maasai-mara-safari',
    name: 'Maasai Mara Safari',
    country: 'kenya',
    style: 'wildlife',
    photo: '1519659528534-7fd733a832a0',
    summary: 'Search the Mara’s golden grasslands for lions, elephants, and cheetahs, and for the wildebeest herds that usually arrive between July and October.',
  },
  {
    slug: 'amboseli-safari',
    name: 'Amboseli National Park Safari',
    country: 'kenya',
    style: 'wildlife',
    photo: '1738508045763-5551fde76162',
    summary: 'Watch elephant herds cross open plains and marshes, with views of Mount Kilimanjaro when the sky is clear.',
  },
  {
    slug: 'tsavo-east-west-safari',
    name: 'Tsavo East and West Safari',
    country: 'kenya',
    style: 'wildlife',
    photo: '1732548314474-2aff3b4e8e55',
    summary: 'Combine two vast parks: the red-dusted elephants and open plains of Tsavo East, and the volcanic hills and Mzima Springs of Tsavo West.',
  },
  {
    slug: 'lake-nakuru-safari',
    name: 'Lake Nakuru Safari',
    country: 'kenya',
    style: 'wildlife',
    photo: '1710136678658-a12caee832a7',
    summary: 'Explore a Rift Valley lake park known for its rhinos, giraffes, and birdlife, with flamingos when lake conditions suit them.',
  },
  {
    slug: 'nairobi-national-park-safari',
    name: 'Nairobi National Park Safari',
    country: 'kenya',
    style: 'wildlife',
    photo: '1709136242318-937b7ae73073',
    summary: 'See giraffes, zebras, rhinos, and lions on open grassland with the Nairobi skyline behind them, just outside the city centre.',
  },
  {
    slug: 'diani-beach-holiday',
    name: 'Diani Beach Holiday',
    country: 'kenya',
    style: 'beach',
    photo: '1602579350028-3b6e757e379c',
    summary: 'Relax on the white sand and warm Indian Ocean waters of Kenya’s south coast, on its own or after a safari.',
  },
];

// Photo highlights gallery. `tour` links the "Book this" button to an experience.
export const gallery = [
  // Order + sizes tile a 4-column grid with no gaps: tall, wide, ·, ·, tall, ·, ·, ·, ·, wide, wide
  { id: '1711198585500-dd1171e66e9f', caption: 'Mountain gorilla feeding', tour: 'volcanoes-gorilla-trekking', size: 'tall' },
  { id: '1712642436580-c591b32a6353', caption: 'Hippo at the surface', tour: 'rusizi-boat-tour', size: 'wide' },
  { id: '1790947641088-6ccd020c29b2', caption: 'Grey crowned crane in the wetlands', tour: 'kirundo-lakes-wetlands' },
  { id: '1537930385926-b88db6f104a1', caption: 'Traditional drumming', tour: 'gishora-drumming-gitega-museum' },
  { id: '1675975680141-154c90876e8e', caption: 'Waterfall in the Burundi highlands', tour: 'karera-waterfalls-nile-source', size: 'tall' },
  { id: '1722293128789-d0155fa8e9ad', caption: 'Golden monkey in the forest', tour: 'golden-monkey-trekking' },
  { id: '1657463420259-1c92c609f89e', caption: 'Suspension bridge through the rainforest', tour: 'nyungwe-canopy-walkway' },
  { id: '1772228616071-aa344913b93e', caption: 'Freshly picked coffee cherries', tour: 'kigali-city-coffee' },
  { id: '1756245994771-f06fcaee3a36', caption: 'Picking tea by hand', tour: 'kibira-teza-tea' },
  { id: '1764875471800-eb6943ccf0ea', caption: 'Long-horned cattle', tour: 'nyanza-kings-palace', size: 'wide' },
  { id: '1667504248323-9e1f83d9af92', caption: 'Elephants in the long grass', tour: 'akagera-4x4-safari', size: 'wide' },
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
  { id: '1742327520539-564816c2fe6f', caption: 'Mountain gorilla in the forest' },
  { id: '1707410436272-1bcc71ecafb3', caption: 'Balloons over the savanna' },
  { id: '1543336306-16c01a1cbaaa', caption: 'Boat beside a pod of hippos' },
];

export const faqs = [
  { q: 'How far ahead should I book a gorilla trek?', a: 'Permits are limited to eight people per gorilla family per day. For June–September, book four to six months ahead. We buy the permit as soon as your booking is confirmed. Sightings are very likely but never guaranteed.' },
  { q: 'Can I combine several experiences?', a: 'Yes — most travellers do. Pick the experiences you like, for example gorillas in Rwanda and the Rusizi boat tour in Burundi, and we plan the route, transport and stays between them.' },
  { q: 'What is included?', a: 'A local guide, transport from your hotel or a set meeting point, and entry fees for the parks and sites on the tour. Permits are included where the tour says so. Flights, visas, tips and drinks are not included.' },
  { q: 'How do payments work?', a: 'You get a full quote after we confirm availability. A 30% deposit confirms your booking and secures permits. The balance is due before you travel. We accept bank transfer and card.' },
  { q: 'Is it suitable for children?', a: 'Many experiences work well for families. Gorilla treks have a minimum age of 15, so we plan alternative activities for younger children on those days.' },
];
