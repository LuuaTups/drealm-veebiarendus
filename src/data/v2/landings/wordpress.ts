// /teenused/veebilehed/wordpressi-koduleht: "wordpress koduleht" type queries, for owners of an existing WordPress site.
// Chosen instead of a "kodulehe kolimine ilma SEO kaotuseta" page, because that already exists and is indexable:
// /lahendused/kodulehe-kolimine-ilma-seo-kaotuseta (not in noindex.json) + blog /blogi/uus-koduleht-ilma-seo-kaotuseta.
// This page links to both instead of repeating them; its own angle is the decision: speed up, update or move off WP.
// Facts only from faq.ts ("Kas kasutate WordPressi?", moving without losing visibility), projects.ts (woo: dozens of
// WP/WooCommerce stores and why we stopped; rebelle: moved off WP, products imported, old URLs redirected),
// subservices.ts (kodulehe-uuendamine), services.ts (website from 900 €, platforms from 4 000 €).
// We do NOT build new WordPress sites; the page says so. Kiirusparandus has no price (price after the free audit).
import type { Landing } from '../landing';
import { KIIRUSPARANDUS_HREF } from './kiirusparandus';

export const WORDPRESS_HREF = '/teenused/veebilehed/wordpressi-koduleht';

const UUEND = '/teenused/veebilehed/kodulehe-uuendamine';
const KOLIMINE = '/lahendused/kodulehe-kolimine-ilma-seo-kaotuseta';
const REBELLE = '/tood/rebelle-kleitide-rendiplatvorm';
const WOO = '/tood/wordpressi-woocommerce-e-poed';

export const WORDPRESS: Landing = {
  id: 'wordpress',
  href: WORDPRESS_HREF,
  parent: 'veebilehed',
  crumb: 'WordPressi koduleht',
  title: 'WordPressi koduleht: kiiremaks, uueks või kolida | drealm',
  description: 'Sul on WordPressi koduleht, mis on aeglane või vana? Teeme selle kiiremaks, uuendame või kolime uuele lahendusele ilma Google’i positsioone kaotamata.',
  h1: 'WordPressi koduleht: mida olemasoleva lehega teha',
  chip: 'Veebilehed · WordPress',
  lead: 'Oleme teinud kümneid WordPressi ja WooCommerce’i lehti ning teame, kus need aeglaseks ja hapraks muutuvad. Uusi lehti me WordPressiga enam ei tee, aga olemasolevat WordPressi lehte saame kiiremaks teha, uuendada või üle kolida ilma Google’i nähtavust kaotamata.',
  ctas: [
    { href: '#kiirusaudit', t: 'Tasuta audit WordPressi lehele' },
    { href: '/kontakt?t=koduleht', t: 'Küsi hinda' },
  ],
  tags: [
    { href: '#miks', t: 'Miks WordPress aeglustub' },
    { href: '#valik', t: 'Kolm teed' },
    { href: '#kolimine', t: 'Kolimine ilma SEO kaotuseta' },
    { href: '#kkk', t: 'KKK' },
  ],
  serviceType: 'WordPressi kodulehe uuendamine ja kolimine',
  blocks: [
    {
      kind: 'prose',
      id: 'miks',
      chip: 'Kogemusest',
      h: 'Miks WordPressi leht aja jooksul aeglaseks ja hapraks muutub',
      body: [
        'WordPress ise ei ole halb. Probleem tekib aastatega: iga uus vajadus lahendatakse pistikprogrammiga, iga pistikprogramm laeb oma koodi ja mõnel juhul igale lehele. Pistikprogrammide kuhi teeb lehe aeglaseks, uuendused murravad asju ja turvaaugud on pidev mure.',
        'Me teame seda omast käest. Ehitasime poode ja lehti WordPressi ja WooCommerce’i peale, koos Montonio maksete, pakiautomaatide, majutuse, domeeni ja e-postiga. Sellest tuli ka otsus, miks me uusi lehti enam WordPressiga ei tee. Loe lähemalt <a href="' + WOO + '">meie WordPressi e-poodidest</a>.',
        'See ei tähenda, et iga WordPressi leht tuleb kohe ümber teha. Sageli piisab sellest, et pildid, pistikprogrammid, vahemälu ja fondid korda tehakse.',
      ],
    },
    {
      kind: 'cards',
      id: 'valik',
      chip: 'Kolm teed',
      h: 'Kiiremaks, uueks või kolida.',
      p: 'Ütleme pärast tasuta auditit ausalt, milline neist sinu lehele sobib.',
      items: [
        { icon: 'rank', t: 'Teeme kiiremaks', d: 'Kujundus ja sisu sobivad, aga leht laeb telefonis kaua. <a href="' + KIIRUSPARANDUS_HREF + '">Kiirusparandus</a> korrastab pildid, pistikprogrammid ja skriptid, vahemälu ja fondid, ilma lehte ümber tegemata. Hind pärast tasuta auditit.' },
        { icon: 'flow', t: 'Uuendame', d: 'Disain, struktuur või tehnika on aegunud. <a href="' + UUEND + '">Kodulehe uuendamine</a>: uus disain, kiirus ja struktuur, vana sisu üle ja vanad aadressid suunatud uutele. Ettevõtte koduleht alates 900 €.' },
        { icon: 'stack', t: 'Kolime uuele lahendusele', d: 'WordPress ei ole sinu vajaduste jaoks tehtud, näiteks rent, broneeringud või ERP ühendus. Siis ehitame eraldi platvormi, nagu tegime <a href="' + REBELLE + '">Rebellele</a>. Platvormid alates 4 000 €.' },
      ],
    },
    {
      kind: 'table',
      id: 'kumb',
      chip: 'Kuidas valida',
      h: 'Mis märgid viitavad millisele teele',
      head: ['Kui …', 'siis tavaliselt'],
      rows: [
        { k: 'Leht näeb hea välja, aga on telefonis aeglane', d: 'Kiirusparandus. Mõõdame enne ja pärast ning saad Core Web Vitalsi raporti.' },
        { k: 'Kujundus on vana, menüü segane, kontakt peidus', d: 'Kodulehe uuendamine. Hea sisu viime üle, nõrga kirjutame ümber.' },
        { k: 'Iga uuendus lõhub midagi ja keegi ei julge lehte puutuda', d: 'Uuendamine või kolimine. Kiirusparandus ei paranda haprat alust.' },
        { k: 'Äri vajab funktsiooni, milleks WordPress pole tehtud', d: 'Eraldi platvorm. Rebelle lehel ei olnud päris saadavusmootorit, sest WooCommerce on tehtud müügiks, mitte rendiks.' },
      ],
    },
    {
      kind: 'cols',
      id: 'kolimine',
      chip: 'Google’i positsioonid',
      h: 'Kolimine ilma SEO kaotuseta.',
      p: 'Kõige levinum viis Google’i nähtavust kaotada on uue lehe käivitamine ilma suunamisteta. Kui leht vahetub, teeme seda alati nii:',
      cols: [
        {
          h: 'Enne ja kolimise päeval',
          items: ['Kaardistame vanad aadressid, millel on liiklust või viiteid', 'Seome iga vana aadressi uuega 301-suunamisega', 'Viime üle väärtusliku sisu ja pealkirjad', 'Saadame Google’ile uue sitemapi'],
        },
        {
          h: 'Pärast kolimist',
          items: ['Kontrollime Search Console’is, et nähtavus ei kaoks', 'Leitud vead parandame kohe'],
          note: 'Täpsemalt: <a href="' + KOLIMINE + '">kodulehe kolimine ilma SEO kaotuseta</a> ja blogis <a href="/blogi/uus-koduleht-ilma-seo-kaotuseta">uus koduleht ilma SEO kaotuseta</a>.',
        },
      ],
    },
  ],
  resultsCta: { href: '#kiirusaudit', t: 'Telli tasuta audit' },
  qc: { family: 'web', sub: 'kodulehe-uuendamine' },
  faq: [
    { q: 'Kas teete uusi WordPressi lehti?', a: 'Ei. Uusi lehti me WordPressiga ei tee, sest pistikprogrammid teevad lehed aeglaseks ja vajavad pidevat uuendamist. Kasutame kiiremaid ja turvalisemaid lahendusi. Olemasolevat WordPressi lehte saame uuendada, kiiremaks teha või üle kolida.' },
    { q: 'Miks mu WordPressi leht on aeglane?', a: 'Kõige sagedamini pistikprogrammide, raskete piltide, kolmanda osapoole skriptide, vahemälu seadete või majutuse pärast. Tasuta auditis mõõdame lehe telefonis ja näitame 5-minutilises videos, mis seda aeglustab.' },
    { q: 'Kas WordPressist kolimisel kaovad Google’i positsioonid?', a: 'Ei, kui vanad aadressid on õigesti suunatud. Kaardistame vanad aadressid, suuname need uutele ja kontrollime pärast käivitamist Search Console’is, et nähtavus ei kaoks.' },
    { q: 'Mis maksab WordPressi lehe asendamine?', a: 'Uus ettevõtte koduleht kuni 6 lehega maksab alates 900 €, e-pood ja suuremad lehed pakkumise järgi. Eraldi platvorm, näiteks rendi- või broneerimissüsteem, algab 4 000 eurost. Kiirusparanduse hinna ütleme pärast tasuta auditit.' },
    { q: 'Kas vana sisu ja tooted saab üle tuua?', a: 'Jah. Viime üle selle, mis on hea, ja kirjutame ümber selle, mis ei ole. Rebelle puhul impordisime vana poe tooted automaatselt ja suunasime kõik vanad aadressid uutele.' },
  ],
  audit: {
    h: 'Tasuta audit WordPressi lehele',
    p: 'Saada lehe aadress ja e-post. Mõõdame kiiruse telefonis, vaatame üle leitavuse Google’is ja saadame 5-minutilise video sellest, mida parandada esimesena. Siis tead, kas piisab kiirusparandusest või tasub leht uuendada.',
  },
  reading: {
    h: 'WordPress, kiirus ja kolimine.',
    more: { href: '/teenused/veebilehed', t: 'Veebilehed ja e-poed' },
    items: [
      { href: KIIRUSPARANDUS_HREF, t: 'Kodulehe kiiruse parandus' },
      { href: UUEND, t: 'Kodulehe uuendamine' },
      { href: KOLIMINE, t: 'Kodulehe kolimine ilma SEO kaotuseta' },
      { href: REBELLE, t: 'Rebelle: WordPressist rendiplatvormile' },
      { href: '/teenused/veebilehed/kodulehe-haldus', t: 'Kodulehe haldus ja hooldus' },
    ],
  },
};
