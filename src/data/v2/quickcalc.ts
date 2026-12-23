// Compact "30-second price and time estimate" (components/v2/QuickCalc.astro) for web/software service pages.
// No new prices: every figure comes from services.ts (priceFrom, timeline, priceNote) and the website rules
// come from the full calculator (calc-rules.ts pickPkg + calc-questions.ts labels).
//   website, base package          → "from <websites.priceFrom>"
//   website with extra work         → "<websites.priceFrom>–<platforms.priceFrom>": the full calculator's siteBig range;
//                                     its upper end is where a site becomes a platform (calc-rules PLATFORM_KEYS)
//   website with over 15 pages      → "from …" + scoping note (the calculator calls it the biggest price factor, no top end)
//   online store                    → on request (as in the calculator and websites.priceNote)
//   platform / custom / automation  → "from <priceFrom>"; no upper bound in the data, so "exact price after scoping"
// Time is only ever the service's own timeline. A rush deadline only adds "a faster deadline can be discussed".
import { byId, type Lang, type Service } from './services';
import { SUBSERVICES } from './subservices';
import { CALC_Q, optLabel } from './calc-questions';
import { r, UI } from './ui';

export type QcFamily = 'web' | 'plat' | 'custom' | 'auto' | 'webdev';

const FAMILY: Record<string, QcFamily> = { veebilehed: 'web', platvormid: 'plat', eritarkvara: 'custom', automatiseerimine: 'auto' };
/** service id → calculator family (undefined = no calculator on that page) */
export const qcFamily = (serviceId: string) => FAMILY[serviceId];

export interface QcOpt {
  /** "<question>:<value>" key; website keys are the full calculator's keys */
  v: string;
  label: string;
  /** text used in the summary sent to the contact form (defaults to label) */
  sum?: string;
  /** result group this option switches to: web (calculator rules) | platform | platformX | custom | auto */
  k?: string;
  /** sub-service ids whose page preselects this option */
  subs?: string[];
}
export interface QcStep {
  id: string;
  h: string;
  multi?: boolean;
  opts: QcOpt[];
}
export interface QcResult {
  price: string;
  time: string;
  note: string;
  /** /kontakt?t= topic */
  topic: string;
}

const svc = (id: string, lang: Lang) => byId(id, lang) as Service;
const subName = (id: string, lang: Lang) => SUBSERVICES.find((s) => s.id === id)![lang].name;

const T = {
  et: {
    h: '30-sekundiline hinna- ja ajahinnang',
    lead: 'Vali paar vastust. Hinnang tuleb meie avalikest alghindadest, täpse fikseeritud hinna saad ühe tööpäeva jooksul.',
    price: 'Hinnang',
    time: 'Ajakava',
    exact: 'Täpne hind pärast kaardistust.',
    rush: 'Kiirema tähtaja saame arutada.',
    cta: 'Küsi täpset hinda',
    audit: 'või tasuta 15-minutiline audit',
    proof: 'Meie enda leht drealm.ee: Lighthouse’i mobiilne kiirus 72 → 98 (3 mõõtmise mediaan, 23.12.2026).',
    sumPrefix: 'Hinnakalkulaatorist',
    when: { h: 'Millal peaks valmis olema?', opts: [['none', 'Pole kiiret'], ['1-2', '1–2 kuu jooksul'], ['asap', 'Võimalikult kiiresti']] },
    lang2: 'Teine keel',
    pagesSum: (l: string) => `${l} lehte`,
    other: 'Midagi muud',
    procH: 'Mida automatiseerida?',
    scopeAuto: { h: 'Mitu protsessi?', one: 'Üks protsess', many: 'Mitu protsessi' },
    platH: 'Mis platvormi vajad?',
    market: 'Rendi-, turu- või B2B platvorm',
    scopePlat: { h: 'Liidestused?', one: 'Pole vaja', many: 'CRM, maksed või raamatupidamine' },
    customH: 'Mida süsteem tegema peaks?',
    now: { h: 'Mis on praegu kasutusel?', opts: [['excel', 'Exceli tabelid ja e-kirjad'], ['old', 'Vana süsteem'], ['none', 'Veel ei midagi']] },
    siteBigNote: (a: string, b: string) => `Baashind ${a} katab kuni 6 lehte, sinu valikud lisavad tööd. Ülempiir on veebiplatvormi alghind ${b}.`,
    siteOpenNote: 'Üle 15 lehe on kõige suurem hinnategur.',
    platXNote: 'Kliendikonto, oma broneerimine või liidestused teevad sellest platvormi.',
    autoManyNote: (p: string) => `${p} on ühe protsessi audit ja lahendus.`,
    autoManyTime: (t: string) => `${t} protsessi kohta`,
    topics: { site: 'koduleht', shop: 'e-pood', plat: 'platvorm', custom: 'eritarkvara', auto: 'automatiseerimine' },
  },
  en: {
    h: '30-second price and time estimate',
    lead: 'Pick a few answers. The estimate uses our published starting prices; you get an exact fixed price within one working day.',
    price: 'Estimate',
    time: 'Timeline',
    exact: 'Exact price after scoping.',
    rush: 'A faster deadline can be discussed.',
    cta: 'Get an exact price',
    audit: 'or a free 15-minute audit',
    proof: 'Our own site drealm.ee: Lighthouse mobile performance 72 → 98 (median of 3 runs, 23.12.2026).',
    sumPrefix: 'From the price calculator',
    when: { h: 'When should it be ready?', opts: [['none', 'No rush'], ['1-2', 'Within 1–2 months'], ['asap', 'As soon as possible']] },
    lang2: 'Second language',
    pagesSum: (l: string) => `${l} pages`,
    other: 'Something else',
    procH: 'What should be automated?',
    scopeAuto: { h: 'How many processes?', one: 'One process', many: 'Several processes' },
    platH: 'What kind of platform?',
    market: 'Rental, marketplace or B2B platform',
    scopePlat: { h: 'Integrations?', one: 'Not needed', many: 'CRM, payments or accounting' },
    customH: 'What should the system do?',
    now: { h: 'What do you use now?', opts: [['excel', 'Spreadsheets and email'], ['old', 'An old system'], ['none', 'Nothing yet']] },
    siteBigNote: (a: string, b: string) => `The ${a} base covers up to 6 pages; your choices add work. The upper end is where web platforms start (${b}).`,
    siteOpenNote: 'Over 15 pages is the biggest price factor.',
    platXNote: 'Client accounts, your own booking or integrations make it a platform.',
    autoManyNote: (p: string) => `${p} covers the audit and solution for one process.`,
    autoManyTime: (t: string) => `${t} per process`,
    topics: { site: 'veebilehed', shop: 'veebilehed', plat: 'platvormid', custom: 'eritarkvara', auto: 'automatiseerimine' },
  },
};

/** "900 €" + "4 000 €" → "900–4 000 €";  "€900" + "€4,000" → "€900–4,000" */
const range = (a: string, b: string, lang: Lang) => (lang === 'et' ? `${a.replace(/\s*€$/, '')}–${b}` : `${a}–${b.replace(/^€/, '')}`);

function results(lang: Lang): Record<string, QcResult> {
  const L = T[lang];
  const u = UI[lang];
  const web = svc('veebilehed', lang);
  const plat = svc('platvormid', lang);
  const cs = svc('eritarkvara', lang);
  const ai = svc('automatiseerimine', lang);
  const from = (s: Service) => `${u.from} ${s.priceFrom}`;
  const platX = { price: from(plat), time: plat.timeline, note: `${L.platXNote} ${L.exact}`, topic: L.topics.plat };
  return {
    site: { price: from(web), time: web.timeline, note: web.priceNote.split('. ')[0] + '.', topic: L.topics.site },
    siteBig: { price: range(web.priceFrom!, plat.priceFrom!, lang), time: web.timeline, note: L.siteBigNote(web.priceFrom!, plat.priceFrom!), topic: L.topics.site },
    siteOpen: { price: from(web), time: web.timeline, note: `${L.siteOpenNote} ${L.exact}`, topic: L.topics.site },
    // no shop price or timeline in the data: "on request" and the "depends on scope" wording from services.ts
    shop: { price: u.onRequest, time: cs.timeline, note: web.priceNote.split('. ').slice(1).join('. '), topic: L.topics.shop },
    platform: { price: from(plat), time: plat.timeline, note: plat.priceNote.split('. ')[0] + '.', topic: L.topics.plat },
    platformX: platX,
    platformMany: platX,
    platformXMany: platX,
    custom: { price: from(cs), time: cs.timeline, note: L.exact, topic: L.topics.custom },
    auto: { price: from(ai), time: ai.timeline, note: ai.priceNote.split('. ')[0] + '.', topic: L.topics.auto },
    autoMany: { price: from(ai), time: L.autoManyTime(ai.timeline), note: `${L.autoManyNote(ai.priceFrom!)} ${L.exact}`, topic: L.topics.auto },
  };
}

function steps(family: QcFamily, lang: Lang): QcStep[] {
  const L = T[lang];
  const q = (id: string) => CALC_Q[lang].find((x) => x.id === id)!;
  const calcOpt = (qid: string, v: string, extra: Partial<QcOpt> = {}): QcOpt => ({ v: `${qid}:${v}`, label: optLabel(lang, qid, v), ...extra });
  const sub = (id: string, extra: Partial<QcOpt> = {}): QcOpt => ({ v: `kind:${id}`, label: subName(id, lang), subs: [id], ...extra });
  const pages: QcStep = { id: 'pages', h: q('pages').h, opts: q('pages').opts.map(([v, l]) => calcOpt('pages', v, { sum: L.pagesSum(l) })) };
  const when: QcStep = { id: 'when', h: L.when.h, opts: L.when.opts.map(([v, label]) => ({ v: `when:${v}`, label })) };
  const typeStep = (opts: QcOpt[]): QcStep => ({ id: 'type', h: q('type').h, opts });

  if (family === 'web')
    return [
      typeStep([
        calcOpt('type', 'site', { k: 'web', subs: ['kodulehe-tegemine', 'kodulehe-uuendamine'] }),
        calcOpt('type', 'landing', { k: 'web', subs: ['maandumisleht'] }),
        calcOpt('type', 'shop', { k: 'web', subs: ['e-pood'] }),
        calcOpt('type', 'platform', { k: 'web' }),
      ]),
      pages,
      { id: 'extras', h: q('extras').h, multi: true, opts: [
        calcOpt('content', 'text'),
        { v: 'langs:2', label: L.lang2 },
        calcOpt('extras', 'blog'),
        calcOpt('extras', 'integration'),
        calcOpt('extras', 'booking-own'),
        calcOpt('extras', 'accounts'),
      ] },
      when,
    ];
  if (family === 'webdev')
    return [
      typeStep([
        calcOpt('type', 'site', { k: 'web' }),
        calcOpt('type', 'shop', { k: 'web' }),
        calcOpt('type', 'platform', { k: 'web' }),
        { v: 'type:custom', label: svc('eritarkvara', lang).name, k: 'custom' },
        { v: 'type:auto', label: svc('automatiseerimine', lang).name, k: 'auto' },
      ]),
      pages,
      { id: 'extras', h: q('extras').h, multi: true, opts: [calcOpt('content', 'text'), calcOpt('extras', 'integration'), calcOpt('extras', 'accounts')] },
      when,
    ];
  if (family === 'auto')
    return [
      { id: 'kind', h: L.procH, opts: [sub('e-kirjad'), sub('pakkumised'), sub('arved'), { v: 'kind:other', label: L.other }] },
      { id: 'scope', h: L.scopeAuto.h, opts: [{ v: 'scope:one', label: L.scopeAuto.one }, { v: 'scope:many', label: L.scopeAuto.many }] },
      when,
    ];
  if (family === 'plat')
    return [
      { id: 'kind', h: L.platH, opts: [
        sub('arenduse-koduleht', { k: 'platform' }),
        sub('broneerimine', { k: 'platformX' }),
        sub('veebirakendus', { k: 'platformX' }),
        sub('maakleri-koduleht', { k: 'platformX' }),
        { v: 'kind:market', label: L.market, k: 'platformX' },
      ] },
      { id: 'scope', h: L.scopePlat.h, opts: [{ v: 'scope:one', label: L.scopePlat.one }, { v: 'scope:many', label: L.scopePlat.many }] },
      when,
    ];
  // custom software
  return [
    { id: 'kind', h: L.customH, opts: [
      sub('toosusteem', { subs: ['toosusteem', 'tarkvaraarendus'] }),
      sub('kliendiportaal'),
      sub('liidestused', { subs: ['liidestused', 'epood-erp', 'raamatupidamine-liides'] }),
      sub('mobiilirakendus'),
      sub('uuendamine'),
    ] },
    { id: 'now', h: L.now.h, opts: L.now.opts.map(([v, label]) => ({ v: `now:${v}`, label })) },
    when,
  ];
}

const BASE: Record<QcFamily, string> = { web: 'web', webdev: 'web', plat: 'platform', custom: 'custom', auto: 'auto' };

/** Everything QuickCalc needs for one page. `sub` = current sub-service id, used to preselect the matching option. */
export function quickCalc(family: QcFamily, lang: Lang, sub?: string) {
  const L = T[lang];
  const st = steps(family, lang).map((s) => {
    const pre = s.opts.findIndex((o) => sub && o.subs?.includes(sub));
    return { ...s, opts: s.opts.map((o, i) => ({ ...o, checked: !s.multi && i === Math.max(pre, 0) })) };
  });
  const R = results(lang);
  // Server-rendered (and no-JS) state = the default choices; for websites that is the base package.
  const base = BASE[family];
  const first = st[0].opts.find((o) => o.checked)!;
  const k0 = first.k && first.k !== 'web' ? first.k : base === 'web' ? (first.v === 'type:shop' ? 'shop' : first.v === 'type:platform' ? 'platformX' : 'site') : base;
  return {
    t: L,
    steps: st,
    results: R,
    base,
    initial: R[k0],
    contact: r('contact', lang),
    audit: `${r('contact', lang)}?t=audit`,
    proof: family === 'web' || family === 'plat',
  };
}
