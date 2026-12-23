// Service packages block (homepage). Prices, timelines and "includes" come straight from services data,
// so they stay in sync with the service pages. Only labels and FAQ wording live here.
import { byId, serviceHref, type Lang, type Service } from './services';
import { r, UI } from './ui';

/** service id + which deliverables (by index, same order in ET and EN) to list on the card */
const PICK = [
  { id: 'veebilehed', items: [0, 1, 3, 4] },
  { id: 'automatiseerimine', items: [0, 1, 2, 3] },
  { id: 'platvormid', items: [0, 1, 2, 4] },
] as const;

const NAMES: Record<Lang, Record<string, string>> = {
  et: { veebilehed: 'Koduleht', automatiseerimine: 'AI automatiseerimine', platvormid: 'Veebiplatvorm' },
  en: { veebilehed: 'Website', automatiseerimine: 'AI automation', platvormid: 'Web platform' },
};

const svc = (id: string, lang: Lang) => byId(id, lang) as Service;

export const packagesFor = (lang: Lang) =>
  PICK.map(({ id, items }) => {
    const s = svc(id, lang);
    return {
      id,
      name: NAMES[lang][id],
      price: `${UI[lang].from} ${s.priceFrom}`,
      note: s.priceNote,
      timeline: s.timeline,
      includes: items.map((i) => s.deliverables[i]),
      href: serviceHref(s, lang),
    };
  });

export const customSoftware = (lang: Lang) => {
  const s = svc('eritarkvara', lang);
  return { name: s.name, price: `${UI[lang].from} ${s.priceFrom}`, href: serviceHref(s, lang) };
};

export const auditHref = (lang: Lang) => `${r('contact', lang)}?t=audit`;

export const packageFaq = (lang: Lang) => {
  const [web, ai, plat] = PICK.map((p) => svc(p.id, lang));
  const cs = svc('eritarkvara', lang);
  if (lang === 'en') {
    return [
      { q: 'How much do the packages cost?', a: `A website starts from ${web.priceFrom} (up to 6 pages), AI automation from ${ai.priceFrom} (audit and solution for one process) and a web platform from ${plat.priceFrom}. Custom software starts from ${cs.priceFrom}. Online stores and larger systems are priced on request.` },
      { q: 'What is included?', a: 'Each card lists the main points, and the service page has the full list. The exact scope and price are in a written quote before work starts. Technical SEO is part of every website.' },
      { q: 'How long does it take?', a: `A website usually takes ${web.timeline}, AI automation ${ai.timeline} and a web platform ${plat.timeline}. What affects timing most is how quickly content and feedback move.` },
      { q: 'Is the price fixed?', a: 'Yes. You get a fixed price in writing before work starts, and the price for the agreed scope doesn’t change. If you want to add something along the way, we tell you the cost first and only do it if you agree.' },
      { q: 'What happens after launch?', a: 'A website goes live and we show you how to manage it. For platforms and automation we train your team and keep the system running. The code, data and access stay yours, and you can continue with us or not.' },
    ];
  }
  return [
    { q: 'Mis paketid maksavad?', a: `Koduleht maksab alates ${web.priceFrom} (kuni 6 lehte), AI automatiseerimine alates ${ai.priceFrom} (ühe protsessi audit ja lahendus) ja veebiplatvorm alates ${plat.priceFrom}. Eritarkvara alates ${cs.priceFrom}. E-pood ja suuremad süsteemid pakkumise järgi.` },
    { q: 'Mis hinna sees on?', a: 'Kaardil on peamine, mis paketi juurde kuulub, ja teenuse lehel on täielik loetelu. Täpne ulatus ja hind on kirjas pakkumises enne töö algust. Tehniline SEO on iga kodulehe sees.' },
    { q: 'Kui kaua töö võtab?', a: `Tavaline ajaraam: koduleht ${web.timeline}, AI automatiseerimine ${ai.timeline} ja veebiplatvorm ${plat.timeline}. Aega mõjutab kõige rohkem see, kui kiiresti sisu ja tagasiside liiguvad.` },
    { q: 'Kas hind on fikseeritud?', a: 'Jah. Saad fikseeritud hinna kirjalikult enne töö algust ja kokkulepitud ulatuse hind ei muutu. Kui soovid töö käigus midagi juurde, ütleme enne, mis see maksab, ja teeme ainult siis, kui oled nõus.' },
    { q: 'Mis juhtub pärast valmimist?', a: 'Koduleht läheb üles ja näitame, kuidas seda ise hallata. Platvormi ja automatiseerimise puhul koolitame tiimi ja hoiame süsteemi töös. Kood, andmed ja ligipääsud jäävad sinu omaks ja võid meiega jätkata või mitte.' },
  ];
};
