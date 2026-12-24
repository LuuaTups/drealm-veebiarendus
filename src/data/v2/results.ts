// "Results" block on service pages (components/v2/Results.astro). ONLY real, checkable figures:
//   own   → drealm.ee's own site, Lighthouse 13.9.1, mobile, median of 3 runs, 23.12.2026 (same data as the
//           audit example card in InquiryForm.astro). Always labelled "our own site, not a client case".
//   case  → figures already published in a case study in projects.ts; the card links to that case study.
//   method→ services with no published figures: no numbers, only how we agree on and report the result.
// Never add a number here that isn't already backed by one of those sources.
import { PROJECTS, pName, projHref } from './projects';
import type { Lang } from './services';

export interface ResRow {
  k: string;
  v: string;
  n?: string;
}
export interface ResCard {
  tag: string;
  h: string;
  sub: string;
  big?: { k: string; v: string };
  rows: ResRow[];
  note?: string;
  src?: { t: string; href: string };
}
export interface ResBlock {
  chip: string;
  h: string;
  p: string;
  cards: ResCard[];
  /** method variant: numbered steps instead of figures */
  steps?: { t: string; d: string }[];
  /** the block shows the own-site speed result (pages that show it should hide the one-line QuickCalc proof) */
  own?: boolean;
}

const OWN: Record<Lang, ResCard> = {
  et: {
    tag: 'drealm.ee enda leht, mitte kliendijuhtum',
    h: 'Meie enda lehe kiiruse parandus',
    sub: 'Lighthouse 13.9.1, mobiil, 3 mõõtmise mediaan, 23.12.2026',
    big: { k: 'Kiirus (jõudlus), enne → pärast', v: '72 → 98' },
    rows: [
      { k: 'Blokeeritud põhilõim (TBT)', v: '1\u00a0101 ms → 49 ms' },
      { k: 'Kiirusindeks (Speed Index)', v: '5,4 s → 4,0 s' },
      { k: 'Suurima sisu kuvamine (LCP)', v: '1,57 s → 1,52 s', n: 'praktiliselt sama' },
      { k: 'SEO / paigutuse nihe (CLS)', v: '100 / 0', n: 'mõlemal korral' },
    ],
    note: 'Mis muutus: avalehe 3D-animatsioon laeb nüüd alles pärast lehe avanemist, selle ajani on näha sama taust.',
  },
  en: {
    tag: 'drealm.ee, our own site, not a client case',
    h: 'Speed fix on our own site',
    sub: 'Lighthouse 13.9.1, mobile, median of 3 runs, 23.12.2026',
    big: { k: 'Performance, before → after', v: '72 → 98' },
    rows: [
      { k: 'Total Blocking Time (TBT)', v: '1,101 ms → 49 ms' },
      { k: 'Speed Index', v: '5.4 s → 4.0 s' },
      { k: 'Largest Contentful Paint (LCP)', v: '1.57 s → 1.52 s', n: 'practically unchanged' },
      { k: 'SEO / layout shift (CLS)', v: '100 / 0', n: 'both times' },
    ],
    note: 'What changed: the 3D animation on the home page now loads only after the page has opened; until then the same background is shown.',
  },
};

const proj = (id: string) => PROJECTS.find((p) => p.id === id)!;
const src = (id: string, lang: Lang) => ({ t: (lang === 'et' ? 'Allikas: tehtud töö ' : 'Source: case study ') + pName(proj(id), lang), href: projHref(proj(id), lang) });

// projects.ts outreach: "25–30 isiklikku müügikirja päevas, iga kiri 10–15 minutit" → "üle 300 isikliku kirja päevas ilma käsitsi sisestamiseta"
const N8N = (lang: Lang): ResCard =>
  lang === 'et'
    ? {
        tag: 'Kliendijuhtum, enne → pärast',
        h: 'Müügikirjad B2B kliendile',
        sub: 'n8n töövoog, mis leiab ettevõtted, uurib tausta ja saadab isikliku kirja',
        big: { k: 'Isiklikke müügikirju päevas', v: '25–30 → 300+' },
        rows: [
          { k: 'Enne', v: 'käsitsi', n: '10–15 min kirja kohta' },
          { k: 'Pärast', v: 'automaatselt', n: 'ilma käsitsi sisestamiseta' },
          { k: 'Vastused', v: 'CRM-i', n: 'positiivsed märgitakse kohe inimesele' },
        ],
        src: src('outreach', lang),
      }
    : {
        tag: 'Client case, before → after',
        h: 'Sales emails for a B2B client',
        sub: 'An n8n workflow that finds companies, researches them and sends a personal email',
        big: { k: 'Personal sales emails a day', v: '25–30 → 300+' },
        rows: [
          { k: 'Before', v: 'by hand', n: '10–15 min per email' },
          { k: 'After', v: 'automatic', n: 'no manual input' },
          { k: 'Replies', v: 'to the CRM', n: 'positive ones flagged for a person' },
        ],
        src: src('outreach', lang),
      };

// projects.ts faceai: "Teenus tõi tasulise tootena üle 10 000 € müüki", Stripe 4,99 € kasutaja kohta
const FACEAI = (lang: Lang): ResCard =>
  lang === 'et'
    ? {
        tag: 'Kliendijuhtum',
        h: 'FaceAI: AI analüüsi platvorm',
        sub: 'Veebiplatvorm Stripe’i maksetega, hiljem iOS ja Android äpp',
        big: { k: 'Müük tasulise tootena', v: 'üle 10\u00a0000 €' },
        rows: [{ k: 'Hind kasutajale', v: '4,99 €', n: 'Stripe’i makse' }],
        src: src('faceai', lang),
      }
    : {
        tag: 'Client case',
        h: 'FaceAI: AI analysis platform',
        sub: 'Web platform with Stripe payments, later an iOS and Android app',
        big: { k: 'Sales as a paid product', v: 'over €10,000' },
        rows: [{ k: 'Price per user', v: '€4.99', n: 'Stripe checkout' }],
        src: src('faceai', lang),
      };

// projects.ts diivaniparadiis: "Pood läks live’i umbes neli nädalat pärast töö algust", "Üle 900 toote koos piltidega tõime vanast poest üle"
const DIIVAN = (lang: Lang): ResCard =>
  lang === 'et'
    ? {
        tag: 'Kliendijuhtum',
        h: 'Diivaniparadiis: e-pood NOOM-iga',
        sub: 'Tooted, hinnad, laoseis ja tellimused liiguvad NOOM-i ärisüsteemiga',
        big: { k: 'Töö algusest live’ini', v: 'umbes 4 nädalat' },
        rows: [{ k: 'Vanast poest üle toodud', v: '900+ toodet', n: 'koos piltidega, vanad aadressid suunatud uutele' }],
        src: src('diivaniparadiis', lang),
      }
    : {
        tag: 'Client case',
        h: 'Diivaniparadiis: online store with NOOM',
        sub: 'Products, prices, stock and orders flow through the NOOM ERP',
        big: { k: 'From kickoff to live', v: 'about 4 weeks' },
        rows: [{ k: 'Migrated from the old store', v: '900+ products', n: 'with images, old URLs redirected' }],
        src: src('diivaniparadiis', lang),
      };

const HEAD: Record<Lang, { chip: string; own: [string, string]; cases: [string, string]; method: [string, string] }> = {
  et: {
    chip: 'Tulemused',
    own: ['Mõõdetud, mitte lubatud.', 'Näitame ainult numbreid, mida saab kontrollida. Siin on meie enda lehe mõõtmine enne ja pärast parandust.'],
    cases: ['Päris numbrid tehtud töödest.', 'Ainult numbrid, mis on kirjas tehtud tööde kirjeldustes. Iga kaardi all on link allikale.'],
    method: ['Kuidas me tulemust mõõdame.', 'Selle teenuse kohta pole meil veel avaldatud kliendinumbreid, seega me neid siin ka ei näita. Küll aga lepime iga töö alguses kokku, mida mõõdame.'],
  },
  en: {
    chip: 'Results',
    own: ['Measured, not promised.', 'We only show figures that can be checked. This is our own site, measured before and after a fix.'],
    cases: ['Real numbers from finished work.', 'Only figures that are stated in our case studies. Each card links to its source.'],
    method: ['How we measure the result.', 'We have no published client figures for this service yet, so we don’t show any here. Instead, we agree at the start of every job what we will measure.'],
  },
};

const METHOD: Record<string, Record<Lang, string>> = {
  meta: { et: 'päringu või ostu hind, päringute arv ja reklaamikulu tasuvus', en: 'cost per lead or purchase, number of leads and return on ad spend' },
  video: { et: 'vaatamised lõpuni, klikid ja päringud reklaamist', en: 'completed views, clicks and enquiries from the ad' },
};
const methodSteps = (id: string, lang: Lang) =>
  lang === 'et'
    ? [
        { t: 'Lepime mõõdikud kokku', d: `Enne töö algust valime 2–3 mõõdikut, nt ${METHOD[id].et}.` },
        { t: 'Paneme kirja lähtetaseme', d: 'Mõõdame, kus need numbrid praegu on, et oleks millega võrrelda.' },
        { t: 'Näitame tulemust', d: 'Pärast kampaaniat näed samu mõõdikuid uuesti, koos sellega, mis töötas ja mis mitte.' },
      ]
    : [
        { t: 'We agree on the metrics', d: `Before we start we pick 2–3 metrics, e.g. ${METHOD[id].en}.` },
        { t: 'We record the baseline', d: 'We measure where those numbers are today, so there is something to compare with.' },
        { t: 'We show the result', d: 'After the campaign you see the same metrics again, along with what worked and what didn’t.' },
      ];

/** service id → results block (undefined = no block on that page) */
export function resultsFor(id: string, lang: Lang): ResBlock | undefined {
  const H = HEAD[lang];
  const own = (): ResBlock => ({ chip: H.chip, h: H.own[0], p: H.own[1], cards: [OWN[lang]], own: true });
  const cases = (cards: ResCard[]): ResBlock => ({ chip: H.chip, h: H.cases[0], p: H.cases[1], cards });
  switch (id) {
    case 'veebilehed':
    case 'seo':
    case 'webdev':
      return own();
    case 'automatiseerimine':
      return cases([N8N(lang)]);
    // FaceAI is not among the first 4 project cards on the platforms page, so its figure isn't shown twice there
    case 'platvormid':
      return cases([FACEAI(lang), DIIVAN(lang)]);
    // FaceAI's €10,000 is already in its project card on this page, so not repeated here
    case 'eritarkvara':
      return cases([N8N(lang), DIIVAN(lang)]);
    // e-poe kiiruse leht: own-site speed (the only speed figures we have) + Diivaniparadiis project data (not speed)
    case 'epoe-kiirus':
      return lang === 'et'
        ? {
            chip: H.chip,
            h: H.own[0],
            p: 'Näitame ainult numbreid, mida saab kontrollida. Kliendipoodide kiirusnumbreid me veel avaldanud ei ole, seega on siin meie enda lehe mõõtmine enne ja pärast parandust ning e-poe projekti andmed (need ei ole kiiruse mõõtmine).',
            cards: [OWN[lang], DIIVAN(lang)],
            own: true,
          }
        : { ...own(), cards: [OWN[lang], DIIVAN(lang)] };
    // ET-only landing pages (data/v2/landings/*.ts): same figures as above, only the intro text differs
    case 'kiirusparandus':
      return {
        ...own(),
        p: 'Näitame ainult numbreid, mida saab kontrollida. Kliendilehtede kiirusnumbreid me veel avaldanud ei ole, seega on siin meie enda lehe mõõtmine enne ja pärast parandust. Sinu lehe tulemus sõltub platvormist ja sellest, mis seda aeglustab, ja selle näed oma raportist.',
      };
    case 'haldus':
      return {
        ...own(),
        p: 'Hoolduse kohta pole meil avaldatud kliendinumbreid, seega näitame oma lehe näidet: üks parandus olemasolevale lehele, mõõdetud enne ja pärast.',
      };
    case 'sotsiaal':
      return { chip: H.chip, h: H.method[0], p: H.method[1], cards: [], steps: methodSteps('meta', lang) };
    case 'liidestamine':
      return cases([DIIVAN(lang), N8N(lang)]);
    case 'wordpress':
      return {
        ...cases([DIIVAN(lang)]),
        p: 'Ainult numbrid, mis on kirjas tehtud tööde kirjeldustes. Diivaniparadiisi vana pood ei olnud WordPressis, aga kolimine käis samamoodi: tooted üle, vanad aadressid uutele.',
      };
    case 'meta':
    case 'video':
      return { chip: H.chip, h: H.method[0], p: H.method[1], cards: [], steps: methodSteps(id, lang) };
  }
  return undefined;
}
