// /teenused/veebilehed/kiirusparandus: fixed-price speed fix for an existing website (WordPress, Shopify, Wix …),
// without rebuilding it. Also the target page for the GSC query "kodulehe kiirus" (so no separate speed page competes).
// PRICE: Robin decided (24.12.2026) the price is given after the free audit; 1 week is only a typical timeline.
// No other prices here except the existing ones from services.ts (website from 900 €) when a rebuild is the answer.
// Proof: only the own-site Lighthouse figure via results.ts ('kiirusparandus'); no result is promised to a client.
import type { Landing } from '../landing';
import { EPOE_SPEED_HREF } from '../epoe-kiirus';
import { WIX_HREF } from '../wix';

export const KIIRUSPARANDUS_HREF = '/teenused/veebilehed/kiirusparandus';
export const KP_PRICE = 'Hind pärast tasuta auditit';
export const KP_TIME = '1 nädalaga';

const quote = '/kontakt?t=kiirusparandus';

export const KIIRUSPARANDUS: Landing = {
  id: 'kiirusparandus',
  href: KIIRUSPARANDUS_HREF,
  parent: 'veebilehed',
  crumb: 'Kiirusparandus',
  title: 'Kodulehe kiiruse parandus nädalaga | drealm',
  description: 'Kiirusparandus olemasolevale kodulehele: pildid, skriptid, vahemälu ja fondid korda, raport enne ja pärast. Hind pärast tasuta auditit.',
  h1: 'Kodulehe kiiruse parandus ilma ümberehituseta',
  chip: 'Kiirusparandus · WordPress, Shopify, Wix ja teised',
  lead: 'Su koduleht jääb samaks, see lihtsalt laeb kiiremini. Korrastame pildid, skriptid, vahemälu ja fondid ning mõõdame lehe enne ja pärast. Hind pärast tasuta auditit, tavaliselt valmis 1 nädalaga.',
  ctas: [
    { href: '#kiirusaudit', t: 'Tasuta kiiruse audit' },
    { href: quote, t: 'Küsi kiirusparanduse hinda' },
  ],
  tags: [
    { href: '#mida', t: 'Mis sisaldub' },
    { href: '#platvormid', t: 'Platvormid' },
    { href: '#kuidas', t: 'Kuidas töö käib' },
    { href: '#piirid', t: 'Mida pakett ei tee' },
    { href: '#kkk', t: 'KKK' },
  ],
  serviceType: 'Kodulehe kiiruse optimeerimine',
  blocks: [
    {
      kind: 'cards',
      id: 'mida',
      chip: 'Mis sisaldub',
      h: 'Viis asja, mis teevad enamiku lehti aeglaseks.',
      p: 'Me ei ehita lehte ümber ega muuda kujundust. Teeme korda selle, mis laadimist aeglustab, ja paneme tulemuse kirja.',
      items: [
        { icon: 'web', t: 'Pildid', d: 'Õige suurus igale ekraanile, kaasaegsed formaadid (WebP, AVIF), laisk laadimine allpool olevatele piltidele ja mõõdud paika, et sisu laadimisel ei hüppaks.' },
        { icon: 'stack', t: 'Skriptid', d: 'Vaatame üle jälgimiskoodid, vestlusaknad, pikslid ja muud kolmanda osapoole skriptid. Mittevajalikud eemaldame, ülejäänud laeme hiljem või nii, et need lehte kinni ei hoia.' },
        { icon: 'bell', t: 'Vahemälu', d: 'Brauseri ja serveri vahemälu ning võimalusel CDN, et korduv külastaja ja järgmine leht ei laadiks kõike uuesti. Kus vahemälu on platvormi käes, kontrollime, et lehe enda seaded seda ei sega.' },
        { icon: 'doc', t: 'Fondid', d: 'Ainult need kirjatüübid ja paksused, mida päriselt kasutatakse, laetud nii, et tekst on kohe loetav ega vahetu hiljem hüppega.' },
        { icon: 'rank', t: 'Core Web Vitalsi raport', d: 'Mõõdame samad lehed telefonis enne ja pärast tööd samade tingimustega: LCP, CLS, INP ja Lighthouse’i kiirus. Saad raporti, kus numbrid on kõrvuti.' },
      ],
    },
    {
      kind: 'table',
      id: 'cwv',
      chip: 'Lühidalt',
      h: 'Mida raportis mõõdame',
      p: 'Core Web Vitals on Google’i mõõdikud, mis näitavad, kuidas leht päriselt kasutajale tundub. Kiirus üksi ei too otsingus esikohta, aga aeglane leht jääb sama hea sisuga konkurendi kõrval kehvemasse seisu.',
      head: ['Mõõdik', 'Mida see näitab'],
      rows: [
        { k: 'LCP', n: 'Largest Contentful Paint', d: 'Kui kiiresti ilmub lehe suurim nähtav osa, tavaliselt avapilt või pealkiri. Google’i soovitus on kuni 2,5 sekundit.' },
        { k: 'CLS', n: 'Cumulative Layout Shift', d: 'Kui palju sisu laadimise ajal paigast nihkub. Soovitus on alla 0,1.' },
        { k: 'INP', n: 'Interaction to Next Paint', d: 'Kui kiiresti leht reageerib klõpsule või puudutusele. Soovitus on kuni 200 millisekundit.' },
        { k: 'Lighthouse', n: 'kiirus 0–100', d: 'Laborimõõtmine telefoni seadetega. Hea võrdlemiseks enne ja pärast, sest tingimused on samad.' },
      ],
    },
    {
      kind: 'cols',
      id: 'platvormid',
      chip: 'Platvorm',
      h: 'WordPress, Shopify, Wix või midagi muud.',
      p: 'Põhimõtted on samad, aga see, mida saab muuta, sõltub platvormist. Auditis ütleme ette, kui palju sinu platvormil võimalik on.',
      cols: [
        { h: 'WordPress', p: 'Kiirus sõltub teemast, pluginatest, majutusest ja vahemälust. Siin on muuta kõige rohkem: pluginad, mis laevad oma koodi igale lehele, vahemälu seaded, pildid ja fondid. Vaata ka, <a href="/teenused/veebilehed/wordpressi-koduleht">mida WordPressi kodulehega teha</a>.' },
        { h: 'Shopify', p: 'Server ja vahemälu on Shopify hallata, seega keskendume teemale, rakendustele, piltidele ja skriptidele. E-poe puhul vaata ka <a href="' + EPOE_SPEED_HREF + '">e-poe kiiruse optimeerimist</a>.' },
        { h: 'Wix, Squarespace ja teised', p: 'Serverit ja koodi saab muuta vähe. Korrastame pildid, fondid, lisarakendused ja kolmanda osapoole koodid. Kui platvorm ise jääb piiriks, ütleme seda ausalt (vaata ka <a href="' + WIX_HREF + '">Wixi ja tellitud kodulehe võrdlust</a>).' },
      ],
    },
    {
      kind: 'steps',
      id: 'kuidas',
      chip: 'Kuidas töö käib',
      time: `${KP_PRICE} · tavaliselt valmis ${KP_TIME}`,
      steps: [
        { t: 'Tasuta audit', d: 'Saadad lehe aadressi. Mõõdame lehe telefonis ja saadame 5-minutilise video sellest, mis aeglustab.' },
        { t: 'Hind kirjalikult', d: 'Pärast tasuta auditit ütleme kirjalikult, mida parandame ja mis see maksab. Kui kiirusparandusest ei piisa, ütleme seda kohe.' },
        { t: 'Parandused', d: 'Teeme muudatused nädala jooksul, võimalusel koopias või vaiksel ajal, et leht töötaks edasi. Vormid ja jälgimise kontrollime üle.' },
        { t: 'Raport', d: 'Mõõdame samad lehed samamoodi uuesti ja saad Core Web Vitalsi raporti enne ja pärast.' },
      ],
    },
    {
      kind: 'cols',
      id: 'piirid',
      chip: 'Aus vastus',
      h: 'Mida kiirusparandus ei tee.',
      cols: [
        {
          h: 'Paketti ei kuulu',
          items: ['Lehe ümberehitamine või uus kujundus', 'Teema või platvormi vahetus', 'Uued lehed, tekstid või funktsioonid', 'Majutuse kolimine (soovitame, kui see on põhjus)'],
          note: 'Konkreetset numbrit me ette ei luba: tulemus sõltub sellest, mis lehte aeglustab ja mida platvorm lubab muuta.',
        },
        {
          h: 'Millal tasub leht hoopis uuendada',
          items: ['Teema või raamistik on vana ja iga parandus nõuab ümbernurga lahendusi.', 'Leht on aeglane ka pärast piltide ja skriptide korrastamist.', 'Lehte on vaja ka uut disaini, struktuuri või sisu.'],
          note: 'Siis vaata <a href="/teenused/veebilehed/kodulehe-uuendamine">kodulehe uuendamist</a>. Uus ettevõtte koduleht maksab Drealmis alates 900 €.',
        },
      ],
    },
  ],
  resultsCta: { href: '#kiirusaudit', t: 'Telli tasuta kiiruse audit' },
  price: {
    chip: 'Kiirusparandus',
    big: KP_PRICE,
    time: `valmis ${KP_TIME}`,
    note: 'Hind sõltub mahust: lehtede arvust, skriptide ja pluginate hulgast ning platvormist. Hinna saad pärast tasuta auditit, kirjalikult enne töö algust.',
    cta: { href: quote, t: 'Küsi kiirusparanduse hinda' },
  },
  faq: [
    { q: 'Mis maksab kodulehe kiiruse parandus?', a: 'Hinna ütleme pärast tasuta auditit. See sõltub mahust: lehtede arvust, skriptide ja pluginate hulgast ning platvormist. Saad selle kirjalikult enne töö algust.' },
    { q: 'Kui kaua kiirusparandus võtab?', a: 'Parandused ja raport on tavaliselt valmis 1 nädalaga alates sellest, kui oleme hinnas kokku leppinud ja ligipääsud kätte saanud.' },
    { q: 'Kas leht tuleb selleks ümber teha?', a: 'Ei. Kiirusparandus ei muuda kujundust ega sisu. Korrastame pildid, skriptid, vahemälu ja fondid olemasoleval lehel.' },
    { q: 'Kas teete seda WordPressi, Shopify ja Wixi lehtedele?', a: 'Jah. WordPressis saab muuta kõige rohkem, Shopifys ja Wixis on server ja vahemälu platvormi käes, nii et keskendume teemale, rakendustele, piltidele ja skriptidele. Auditis ütleme ette, mis sinu platvormil võimalik on.' },
    { q: 'Kas garanteerite kindla Lighthouse’i tulemuse?', a: 'Ei. Tulemus sõltub sellest, mis lehte aeglustab ja mida platvorm lubab muuta. Garanteerime, et mõõdame samad lehed enne ja pärast samade tingimustega ja näitame tulemust ausalt.' },
  ],
  audit: {
    h: 'Tasuta kiiruse audit enne kiirusparandust',
    p: 'Saada kodulehe aadress ja e-post. Mõõdame lehe kiiruse telefonis, vaatame üle leitavuse Google’is ja saadame 5-minutilise video sellest, mida parandada esimesena. Siis tead, kas kiirusparandus aitab. Tasuta ja ilma kohustuseta.',
  },
  reading: {
    h: 'Kiirus, uuendamine ja SEO.',
    more: { href: '/teenused/veebilehed', t: 'Veebilehed ja e-poed' },
    items: [
      { href: EPOE_SPEED_HREF, t: 'E-poe kiiruse optimeerimine' },
      { href: '/teenused/veebilehed/kodulehe-uuendamine', t: 'Kodulehe uuendamine' },
      { href: '/teenused/seo', t: 'SEO teenus' },
      { href: '/blogi/uus-koduleht-ilma-seo-kaotuseta', t: 'Uus koduleht ilma SEO kaotuseta' },
      { href: '/tasuta-kodulehe-audit', t: 'Tasuta kodulehe audit' },
    ],
  },
};
