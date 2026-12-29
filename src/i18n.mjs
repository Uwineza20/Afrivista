// ---------------------------------------------------------------------------
// Languages. English is the source text; French lives in src/fr.mjs, keyed by
// the English sentence. build.mjs renders every page once per language:
// English at /, French at /fr/.
//
// Pages import their content from here (not data.mjs) so it arrives translated.
// If you change an English sentence, update its key in src/fr.mjs too. Until you
// do, the French page shows the English text and the build prints a warning.
// ---------------------------------------------------------------------------
import * as data from './data.mjs';
import { fr, frIn } from './fr.mjs';

export { img, srcset } from './data.mjs';

export const langs = [
  { code: 'en', label: 'EN', name: 'English', locale: 'en_US' },
  { code: 'fr', label: 'FR', name: 'Français', locale: 'fr_FR' },
];

export let lang = 'en';
export const missing = new Set();

/** Translate a sentence; {placeholders} are filled from `vars`. */
export function tr(text, vars = {}) {
  let out = text;
  if (lang === 'fr') {
    if (Object.hasOwn(fr, text)) out = fr[text];
    else missing.add(text);
  }
  return out.replace(/\{(\w+)\}/g, (m, k) => vars[k] ?? m);
}

/** Internal link in a given language (default: the one being rendered). */
export const link = (path, code = lang) => (code === 'en' ? path : `/${code}${path}`);

/** "in/to <country>": French needs its own preposition (au Rwanda, en Ouganda). */
export const countryVars = (c) => ({ country: c.name, loc: lang === 'fr' ? frIn[c.slug] ?? c.name : c.name });

// Fields shown to visitors. Everything else (slugs, photo ids…) is left alone.
const TEXT = new Set(['name', 'tagline', 'intro', 'airport', 'bestTime', 'currency', 'known', 'blurb', 'summary', 'description', 'note', 'caption', 'where', 'q', 'a']);
const localise = (list) =>
  list.map((item) => Object.fromEntries(Object.entries(item).map(([k, v]) => [k, TEXT.has(k) && v ? tr(v) : v])));

export let site, countries, destinations, styles, tours, gallery, seasons, heroSlides, faqs;

export function setLang(code) {
  lang = code;
  site = { ...data.site, hours: tr(data.site.hours) };
  countries = localise(data.countries);
  destinations = localise(data.destinations);
  styles = localise(data.styles);
  tours = localise(data.tours);
  gallery = localise(data.gallery);
  seasons = localise(data.seasons);
  heroSlides = localise(data.heroSlides);
  faqs = localise(data.faqs);
}
setLang('en');
