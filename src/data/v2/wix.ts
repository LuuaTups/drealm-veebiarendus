// /teenused/veebilehed/wix-alternatiiv: Estonian sales page for the "wix koduleht" search (no EN version).
// Lives under the Veebilehed service (breadcrumb Teenused / Veebilehed / ...), next to its sub-service pages.
// Drealm prices and timelines come from services.ts; Wix figures only from the blog post
// /blogi/wix-voi-tellitud-koduleht (its 3-year calculation), nothing beyond that.
import { byId, serviceHref, type Service } from './services';
import { SUBSERVICES, subHref } from './subservices';
import { UI } from './ui';

export const WIX_HREF = '/teenused/veebilehed/wix-alternatiiv';
export const WIX_BLOG_HREF = '/blogi/wix-voi-tellitud-koduleht';

const from = (s: Service) => `${UI.et.from} ${s.priceFrom}`;

export const wixServices = () => {
  const web = byId('veebilehed', 'et') as Service;
  const site = SUBSERVICES.find((x) => x.id === 'kodulehe-tegemine')!;
  return { web, webHref: serviceHref(web, 'et'), siteHref: subHref(site, 'et'), siteName: site.et.name };
};

export const wixMeta = () => {
  const { web } = wixServices();
  return {
    title: 'Wix koduleht või tellitud koduleht? Võrdlus | drealm',
    description: `Wix või tellitud koduleht? Aus võrdlus: omand, disain, kiirus, SEO ja abi. Tellitud koduleht ${from(web)}, valmis ${web.timeline.replace('nädalat', 'nädalaga')}.`,
    h1: 'Wix koduleht või tellitud koduleht?',
  };
};

/** Rows of the comparison table. Only general statements that hold for page builders and are in the blog post. */
export const wixTable = () => {
  const { web } = wixServices();
  return [
    { k: 'Kes teeb', wix: 'Sina ise, malli põhjal', own: 'Arendaja, sisu saad pärast ise muuta' },
    { k: 'Kulu', wix: 'Väike alguskulu, paketi kuutasu kogu lehe eluea jooksul', own: `Suurem kulu alguses (Drealmis ${from(web)}), hiljem majutus ja domeen` },
    { k: 'Omand', wix: 'Domeeni saad kaasa võtta, lehte ja kujundust mitte', own: 'Kood, sisu ja domeen kuuluvad sulle' },
    { k: 'Disain', wix: 'Mall, mida kasutavad ka teised', own: 'Tehtud sinu ettevõtte ja brändi järgi' },
    { k: 'Kiirus telefonis', wix: 'Sõltub mallist ja lisatud rakendustest', own: 'Kiirus on töö osa algusest peale' },
    { k: 'SEO', wix: 'Põhiseaded olemas, koodi ja struktuuri saad muuta piiratult', own: 'Tehniline SEO on sees, struktuur ja kood on täielikult muudetavad' },
    { k: 'Erilahendused', wix: 'Rakenduste poest, piiratud', own: 'Kalkulaator, broneerimine, liidestused' },
    { k: 'Abi', wix: 'Wix hoolitseb tehnika eest, sisu teed ja uuendad ise', own: 'Disain, tekstide abi, ehitus ja halduse õpetus' },
  ];
};

export const wixFaq = () => {
  const { web } = wixServices();
  return [
    {
      q: 'Kas Wix on halb valik?',
      a: 'Ei ole. Wix ja teised lehetegijad on head tööriistad, kui leht on visiitkaart, eelarve on väike, kliendid tulevad soovitustest või sotsiaalmeediast ja sul on aega lehte ise teha ja uuendada.',
    },
    {
      q: 'Millal tasub koduleht tellida?',
      a: 'Kui uued kliendid otsivad sind Google’ist, leht peab päringuid tooma, vajad kalkulaatorit, broneerimist või liidestust või tahad, et disain eristaks sind konkurentidest.',
    },
    {
      q: 'Mis maksab tellitud koduleht ja kui kaua see võtab?',
      a: `Drealmis maksab ettevõtte koduleht kuni 6 lehega ${from(web)} ja valmib tavaliselt ${web.timeline.replace('nädalat', 'nädalaga')}. Fikseeritud hinna saad kirjalikult enne töö algust.`,
    },
    {
      q: 'Kas Wixi lehe saab tellitud lehele üle viia?',
      a: 'Lehte ennast mitte, aga domeeni saad kaasa võtta. Kujundus ja lehed tehakse uues kohas uuesti ning vanad aadressid suuname uutele, et Google’i positsioonid ja olemasolevad lingid ei kaoks.',
    },
    {
      q: 'Kas saan tellitud lehe sisu ise muuta?',
      a: 'Jah. Seadistame lehe nii, et tekste, pilte ja pakkumisi saab muuta ilma programmeerimiseta, ja näitame ette, kuidas see käib.',
    },
  ];
};
