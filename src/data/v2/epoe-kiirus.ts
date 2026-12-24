// /teenused/veebilehed/e-poe-kiiruse-optimeerimine: Estonian sales page for "e-poe kiiruse optimeerimine" (no EN version).
// Lives under the Veebilehed service next to its sub-service pages, same pattern as wix.ts / WixPage.
// No speed-work price exists in the data, so none is shown: "price depends on scope, exact price after the audit".
// Only existing prices from services.ts (website from 900 €, platforms from 4 000 €, online store on request).
// Speed figures only from results.ts (drealm.ee's own site); Diivaniparadiis figures are project data, not speed.
import { byId, serviceHref, type Service } from './services';
import { SUBSERVICES, subHref } from './subservices';
import { PROJECTS, projHref } from './projects';
import { SOLUTIONS, solHref } from './solutions';

export const EPOE_SPEED_HREF = '/teenused/veebilehed/e-poe-kiiruse-optimeerimine';

export const epoeSpeedLinks = () => {
  const web = byId('veebilehed', 'et') as Service;
  const plat = byId('platvormid', 'et') as Service;
  const seo = byId('seo', 'et') as Service;
  const shop = SUBSERVICES.find((x) => x.id === 'e-pood')!;
  const diivan = PROJECTS.find((p) => p.id === 'diivaniparadiis')!;
  const seoShop = SOLUTIONS.find((s) => s.et.slug === 'seo-e-poele')!;
  return {
    web,
    plat,
    webHref: serviceHref(web, 'et'),
    seoHref: serviceHref(seo, 'et'),
    seoName: seo.name,
    shopHref: subHref(shop, 'et'),
    shopName: shop.et.name,
    diivanHref: projHref(diivan, 'et'),
    seoShopHref: solHref(seoShop, 'et'),
    seoShopName: seoShop.et.name,
  };
};

export const epoeSpeedMeta = () => ({
  title: 'E-poe kiiruse optimeerimine: Shopify, WooCommerce | drealm',
  description: 'E-poe kiiruse optimeerimine: pildid, skriptid, rakendused ja hosting korda ning Core Web Vitals (LCP, CLS, INP) paremaks. Alusta tasuta auditist.',
  h1: 'E-poe kiiruse optimeerimine',
});

/** Why speed matters: general, true statements only, no made-up percentages. */
export const whySpeed = [
  { t: 'Enamik ostjaid tuleb telefonist', d: 'Mobiilivõrgus ja odavamal telefonil on aeglane leht veel aeglasem. Kui toode ja hind ei ilmu kohe, läheb ostja tagasi otsingusse või konkurendi juurde.' },
  { t: 'Iga samm ostuni on üks laadimine', d: 'Kategooria, tooteleht, ostukorv, maksmine. Ostja ootab mitu korda järjest, nii et väike viivitus igal lehel liitub kokku.' },
  { t: 'Google mõõdab kasutajakogemust', d: 'Core Web Vitals on osa signaalidest, mida Google lehe kogemuse hindamisel arvestab. Kiirus üksi ei too esikohta, aga aeglane pood jääb sama hea sisuga konkurendi kõrval kehvemasse seisu.' },
  { t: 'Reklaamiraha läheb tühja', d: 'Kui maksad iga klõpsu eest ja maandumisleht laeb kaua, lahkub osa inimesi enne, kui nad toodet näevad. Klõpsu eest oled siiski maksnud.' },
];

/** What we check and fix. */
export const checks = [
  { icon: 'web', t: 'Pildid', d: 'Õige suurus igale ekraanile, kaasaegsed formaadid (WebP, AVIF), laisk laadimine allpool olevatele piltidele ja mõõdud paika, et sisu ei hüppaks.' },
  { icon: 'stack', t: 'Skriptid', d: 'Vaatame üle jälgimiskoodid, vestlusaknad, piksli ja muud kolmanda osapoole skriptid. Mittevajalikud eemaldame, ülejäänud laeme hiljem või ilma lehte blokeerimata.' },
  { icon: 'check', t: 'Rakendused ja pluginad', d: 'Shopify rakendused ja WooCommerce’i pluginad lisavad sageli koodi igale lehele. Leiame need, mis aeglustavad, ja pakume kergema asenduse või eemaldame.' },
  { icon: 'rank', t: 'Teema ja kood', d: 'Liigne CSS ja JavaScript, fondid, slaiderid ja animatsioonid. Teeme nii, et esimesena laeb see, mida ostja kohe näeb.' },
  { icon: 'bell', t: 'Hosting ja vahemälu', d: 'Serveri vastuse aeg, vahemälu ja CDN. WooCommerce’i ja eraldi lahenduse puhul mõjutab majutus kiirust otse, Shopify puhul hoolitseb serveri eest Shopify.' },
  { icon: 'doc', t: 'Mõõtmine enne ja pärast', d: 'Mõõdame samad lehed (avaleht, kategooria, tooteleht) enne ja pärast tööd samade tingimustega, et tulemust saaks võrrelda.' },
];

/** Core Web Vitals in plain language. */
export const vitals = [
  { k: 'LCP', n: 'Largest Contentful Paint', d: 'Kui kiiresti ilmub lehe suurim nähtav osa, e-poes tavaliselt tootepilt või bänner. Google’i soovitus on kuni 2,5 sekundit.' },
  { k: 'CLS', n: 'Cumulative Layout Shift', d: 'Kui palju sisu laadimise ajal paigast nihkub. Näiteks nupp hüppab alla just siis, kui ostja tahab sellele vajutada. Soovitus on alla 0,1.' },
  { k: 'INP', n: 'Interaction to Next Paint', d: 'Kui kiiresti leht reageerib klõpsule, näiteks suuruse valikule või ostukorvi nupule. Soovitus on kuni 200 millisekundit.' },
  { k: 'TBT', n: 'Total Blocking Time', d: 'Laborimõõdik Lighthouse’is: kui kaua skriptid lehe laadimisel brauserit kinni hoiavad. Kõrge TBT tähendab tavaliselt ka aeglast reageerimist ehk halba INP-d.' },
];

/** Per platform: general, true statements. */
export const platforms = [
  { t: 'Shopify', d: 'Server ja vahemälu on Shopify hallata, seega kiirus sõltub peamiselt teemast, rakendustest ja piltidest. Kõige sagedamini aeglustavad poodi rakendused, mis on paigaldatud ja unustatud, ning raske teema.' },
  { t: 'WooCommerce', d: 'Kiirus sõltub ka majutusest, PHP versioonist, andmebaasist ja vahemälust. Pluginaid on tihti palju ja osa neist laeb oma koodi igale lehele, ka sinna, kus seda vaja pole.' },
  { t: 'Eraldi lahendus', d: 'Kood on täielikult sinu käes, nii et kiirus on arenduse küsimus: mida server teeb, kuidas pildid ja tooteandmed liiguvad ja mida brauser peab laadima.' },
];

/** How the work goes. No timeline figure: none exists in the data for speed work. */
export const speedSteps = [
  { t: 'Tasuta audit', d: 'Saadad poe aadressi. Mõõdame avalehe, kategooria ja tootelehe telefonis ning saadame 5-minutilise video sellest, mis aeglustab.' },
  { t: 'Plaan ja hind', d: 'Paneme kirja, mida parandame ja mis järjekorras, koos fikseeritud hinnaga. Kui kiirem tee on uus pood, ütleme seda kohe.' },
  { t: 'Parandused', d: 'Teeme muudatused koopias või vaiksel ajal, et pood töötaks edasi. Ostukorvi, maksed ja jälgimise kontrollime pärast üle.' },
  { t: 'Mõõtmine pärast', d: 'Mõõdame samad lehed samamoodi uuesti ja saad tulemuse enne ja pärast kõrvuti.' },
];

/** When a rebuild makes more sense than optimising. */
export const rebuildWhen = [
  'Teema on vana ja iga parandus nõuab ümbernurga lahendusi.',
  'Poes on kümneid rakendusi või pluginaid, millest paljud teevad sama asja.',
  'Pood on aeglane ka pärast piltide ja skriptide korrastamist, sest probleem on platvormis või majutuses.',
  'Poodi on vaja ka uut disaini, ostuprotsessi või liidestust ärisüsteemiga.',
];

export const epoeSpeedFaq = () => {
  return [
    {
      q: 'Mis maksab e-poe kiiruse optimeerimine?',
      a: 'Hind sõltub mahust: platvormist, rakenduste ja skriptide hulgast ning sellest, kas piisab korrastamisest või tuleb teemat muuta. Täpse hinna ütleme pärast tasuta auditit ja saad selle kirjalikult enne töö algust.',
    },
    {
      q: 'Kas kiirust saab parandada ilma poodi ümber tegemata?',
      a: 'Sageli jah. Piltide korrastamine, mittevajalike rakenduste ja skriptide eemaldamine ning laadimise järjekorra muutmine annavad tihti suure osa tulemusest ilma uue poeta.',
    },
    {
      q: 'Kas teete seda Shopify ja WooCommerce’i poodidele?',
      a: 'Jah, nii Shopify, WooCommerce’i kui ka eraldi ehitatud poodidele. Shopify puhul keskendume teemale, rakendustele ja piltidele, WooCommerce’i puhul vaatame lisaks majutust ja pluginaid.',
    },
    {
      q: 'Mida tähendavad LCP, CLS ja INP?',
      a: 'Need on Google’i Core Web Vitals mõõdikud. LCP näitab, kui kiiresti ilmub suurim nähtav osa, CLS seda, kui palju sisu laadimisel nihkub, ja INP seda, kui kiiresti leht klõpsule reageerib.',
    },
    {
      q: 'Millal tasub pood hoopis ümber ehitada?',
      a: 'Kui teema on vana, rakendusi on väga palju või pood jääb aeglaseks ka pärast korrastamist. Uue e-poe hind on pakkumise järgi, sest see sõltub toodete arvust, maksete ja tarne seadistusest ning liidestustest.',
    },
  ];
};
