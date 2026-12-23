// Questions of the full price calculator (/kodulehe-hinna-kalkulaator, /en/website-cost-calculator).
// Shared with the compact QuickCalc on service pages (quickcalc.ts), so labels and option values stay identical.
import type { Lang } from './services';

export interface CalcQuestion {
  id: string;
  h: string;
  multi: boolean;
  /** [value, label, hint] */
  opts: [string, string, string][];
}

export const CALC_Q: Record<Lang, CalcQuestion[]> = {
  et: [
    { id: 'type', h: 'Mida vajad?', multi: false, opts: [
      ['site', 'Ettevõtte koduleht', 'Teenused, tööd, kontakt'],
      ['landing', 'Maandumisleht', 'Üks leht ühe pakkumise jaoks'],
      ['shop', 'E-pood', 'Tooted, ostukorv, maksed'],
      ['platform', 'Veebiplatvorm', 'Portaal, rendi- või tellimiskeskkond'],
    ] },
    { id: 'pages', h: 'Mitu lehte?', multi: false, opts: [
      ['s', 'Kuni 6', 'Avaleht, teenused, meist, kontakt'],
      ['m', '7–15', 'Iga teenus eraldi lehel'],
      ['l', 'Üle 15', 'Palju teenuseid, piirkondi või projekte'],
    ] },
    { id: 'langs', h: 'Mitu keelt?', multi: false, opts: [
      ['1', 'Üks', 'Näiteks ainult eesti'],
      ['2', 'Kaks', 'Näiteks eesti ja inglise'],
      ['3', 'Kolm või rohkem', 'Lisaks vene, soome vms'],
    ] },
    { id: 'content', h: 'Kas tekstid ja pildid on olemas?', multi: false, opts: [
      ['ready', 'Jah, olemas', 'Anname valmis materjali'],
      ['text', 'Tekstidega on vaja abi', 'Pildid on, tekste pole'],
      ['all', 'Kõigega on vaja abi', 'Tekstid ja visuaalid'],
    ] },
    { id: 'extras', h: 'Mida veel vajad?', multi: true, opts: [
      ['booking-embed', 'Broneerimine olemasolevast süsteemist', 'Nt Fresha, Booksy, majutuse broneerimismootor'],
      ['booking-own', 'Oma broneerimine koos maksetega', 'Kalender, hinnad ja makse sinu lehel'],
      ['accounts', 'Kliendikonto või portaal', 'Sisselogimine, tellimused, dokumendid'],
      ['calc', 'Hinnakalkulaator või konfiguraator', 'Klient arvutab hinna ise'],
      ['integration', 'Liidestus CRM-i või raamatupidamisega', 'Andmed liiguvad ise'],
      ['automation', 'Päringute automatiseerimine', 'Päringud CRM-i, vastuste mustandid'],
      ['blog', 'Blogi või uudised', 'Sisu, mida lisad ise'],
    ] },
  ],
  en: [
    { id: 'type', h: 'What do you need?', multi: false, opts: [
      ['site', 'Business website', 'Services, work, contact'],
      ['landing', 'Landing page', 'One page for one offer'],
      ['shop', 'Online store', 'Products, cart, payments'],
      ['platform', 'Web platform', 'Portal, rental or ordering system'],
    ] },
    { id: 'pages', h: 'How many pages?', multi: false, opts: [
      ['s', 'Up to 6', 'Home, services, about, contact'],
      ['m', '7–15', 'Each service on its own page'],
      ['l', 'Over 15', 'Many services, areas or projects'],
    ] },
    { id: 'langs', h: 'How many languages?', multi: false, opts: [
      ['1', 'One', 'For example English only'],
      ['2', 'Two', 'For example English and Estonian'],
      ['3', 'Three or more', 'More languages on top'],
    ] },
    { id: 'content', h: 'Do you have texts and images?', multi: false, opts: [
      ['ready', 'Yes, ready', 'We provide the material'],
      ['text', 'Need help with texts', 'We have images, no texts'],
      ['all', 'Need help with everything', 'Texts and visuals'],
    ] },
    { id: 'extras', h: 'What else do you need?', multi: true, opts: [
      ['booking-embed', 'Booking from an existing system', 'E.g. Fresha, Booksy, a hotel booking engine'],
      ['booking-own', 'Own booking with payments', 'Calendar, rates and payment on your site'],
      ['accounts', 'Client accounts or a portal', 'Log-in, orders, documents'],
      ['calc', 'Price calculator or configurator', 'Clients work out the price themselves'],
      ['integration', 'Integration with CRM or accounting', 'Data moves by itself'],
      ['automation', 'Enquiry automation', 'Enquiries into the CRM, draft replies'],
      ['blog', 'Blog or news', 'Content you add yourself'],
    ] },
  ],
};

/** Label of one option, e.g. optLabel('et', 'extras', 'blog') → 'Blogi või uudised' */
export const optLabel = (lang: Lang, q: string, v: string) => CALC_Q[lang].find((x) => x.id === q)!.opts.find((o) => o[0] === v)![1];
