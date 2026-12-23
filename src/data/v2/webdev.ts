// /teenused/veebiarendus: Estonian hub page for the "veebiarendus" search (no EN version).
// Prices, timelines and steps come from services.ts so they stay in sync with the service pages.
import { byId, serviceHref, type Service } from './services';
import { UI } from './ui';

export const WEBDEV_HREF = '/teenused/veebiarendus';

const svc = (id: string) => byId(id, 'et') as Service;
const from = (s: Service) => `${UI.et.from} ${s.priceFrom}`;

export const webdevServices = () => {
  const web = svc('veebilehed');
  const plat = svc('platvormid');
  const cs = svc('eritarkvara');
  const ai = svc('automatiseerimine');
  return { web, plat, cs, ai };
};

/** The four kinds of work that fall under "veebiarendus", in the order a visitor usually thinks of them. */
export const webdevCards = () => {
  const { web, plat, cs, ai } = webdevServices();
  return [
    { s: web, name: 'Koduleht ja e-pood', what: web.short, note: web.priceNote },
    { s: plat, name: 'Veebiplatvorm', what: plat.short, note: plat.priceNote },
    { s: cs, name: cs.name, what: cs.short, note: cs.priceNote },
    { s: ai, name: ai.name, what: ai.short, note: ai.priceNote },
  ].map((x) => ({ ...x, price: from(x.s), timeline: x.s.timeline, href: serviceHref(x.s, 'et') }));
};

export const webdevMeta = () => {
  const { web } = webdevServices();
  return {
    title: 'Veebiarendus ettevõttele: kodulehed ja tarkvara | drealm',
    description: `Veebiarendus ettevõttele: kodulehed ${from(web)}, veebiplatvormid, eritarkvara ja AI automatiseerimine. Fikseeritud hind kirjalikult, kood jääb sinu omaks.`,
    h1: 'Veebiarendus ettevõttele: kodulehed, platvormid ja tarkvara',
  };
};

export const webdevFaq = () => {
  const { web, plat, cs, ai } = webdevServices();
  return [
    {
      q: 'Mis on veebiarendus?',
      a: 'Veebiarendus on veebilehtede ja veebis töötava tarkvara kavandamine, disainimine ja ehitamine. Meie juures tähendab see nelja asja: kodulehed ja e-poed, veebiplatvormid (näiteks portaalid, broneerimis- ja rendiplatvormid), eritarkvara ning AI automatiseerimine.',
    },
    {
      q: 'Kui palju veebiarendus maksab?',
      a: `Koduleht maksab ${from(web)} (kuni 6 lehte), veebiplatvorm ${from(plat)}, eritarkvara ${from(cs)} ja AI automatiseerimine ${from(ai)} (ühe protsessi audit ja lahendus). E-pood ja suuremad süsteemid pakkumise järgi. Täpse hinna saad kirjalikult enne töö algust.`,
    },
    {
      q: 'Kui kaua veebiarendus võtab?',
      a: `Tavaline ajaraam: koduleht ${web.timeline}, veebiplatvorm ${plat.timeline} ja AI automatiseerimine ${ai.timeline}. Eritarkvara ajakava sõltub mahust. Aega mõjutab kõige rohkem see, kui kiiresti sisu ja tagasiside liiguvad.`,
    },
    {
      q: 'Kellele kuulub valmis kood?',
      a: 'Sulle. Kood, andmed, domeen ja ligipääsud jäävad sinu omaks. Kui kunagi tahad teise arendaja juurde minna, saad kõik kaasa võtta.',
    },
    {
      q: 'Kuidas valida veebiarendajat?',
      a: 'Võrdle pakkumisi sisu, mitte ainult hinna järgi. Küsi kirjalikult, kellele kuulub valmis leht, mis täpselt on hinna sees ja kas hind on fikseeritud, kes kirjutab tekstid, kuidas on lahendatud SEO ja mis juhtub pärast käivitamist.',
    },
    {
      q: 'Kas teete ka hooldust ja tehnilist SEO-d?',
      a: 'Jah. Tehniline SEO (kiirus, struktuur, pealkirjad, struktureeritud andmed ja sitemap) on iga lehe sees. Platvormide ja eritarkvara puhul jäävad uuendused ja varukoopiad meie hooleks. Pidev SEO töö, näiteks sisu ja kohalik nähtavus, on eraldi teenus.',
    },
  ];
};
