// /teenused/veebilehed/kodulehe-haldus: GSC query "kodulehe haldus" (until now ranking on /teenused/veebilehed/kodulehe-tegemine).
// Facts only from faq.ts ("Majutus, hooldus ja tehnika"), services.ts (veebilehed), webdev.ts and subservices.ts:
//   own admin or we make the changes · hosting (Zone suggested) and domain in the client's name · domain, SSL and
//   Google tools set up · technical SEO in every site, ongoing SEO separate · on platforms and custom software,
//   updates and backups are ours · old WordPress sites can be updated or migrated · our sites are static, no database
//   or plugins to patch (blog/kodulehe-hind.md).
// THERE IS NO MAINTENANCE PACKAGE OR PRICE IN THE DATA: none is shown or implied. Website price 900 € from services.ts.
import type { Landing } from '../landing';
import { KIIRUSPARANDUS_HREF } from './kiirusparandus';

export const HALDUS_HREF = '/teenused/veebilehed/kodulehe-haldus';

export const KODULEHE_HALDUS: Landing = {
  id: 'haldus',
  href: HALDUS_HREF,
  parent: 'veebilehed',
  crumb: 'Kodulehe haldus',
  title: 'Kodulehe haldus ja hooldus: kes mida teeb | drealm',
  description: 'Kodulehe haldus ja hooldus selgelt: sisu muudad ise või teeme meie, majutus ja domeen on sinu nimel, tehniline SEO on sees. Vaata, mis kuulub kellele.',
  h1: 'Kodulehe haldus ja hooldus',
  chip: 'Veebilehed · pärast avamist',
  lead: 'Kodulehe haldus tähendab kahte asja: kes muudab sisu ja kes hoolitseb tehnika eest. Meie lehtedel saad sisu ise muuta või jätta muudatused meile, majutus ja domeen on sinu nimel ning tehniline SEO on lehe sees algusest peale.',
  ctas: [
    { href: '/kontakt?t=koduleht', t: 'Küsi kodulehe hinda' },
    { href: '/kontakt?t=audit', t: 'Tasuta 15-minutiline audit' },
  ],
  tags: [
    { href: '#kes', t: 'Kes mida teeb' },
    { href: '#tehnika', t: 'Majutus ja domeen' },
    { href: '#olemasolev', t: 'Olemasolev leht' },
    { href: '#kkk', t: 'KKK' },
  ],
  serviceType: 'Kodulehe haldus ja hooldus',
  blocks: [
    {
      kind: 'cols',
      id: 'kes',
      chip: 'Kaks võimalust',
      h: 'Sisu haldad ise või teeme muudatused meie.',
      p: 'Valid ise. Paljud alustavad sellest, et muudavad tekste ja pilte ise, ja suuremad muudatused jätavad meile.',
      cols: [
        {
          h: 'Haldad ise',
          items: ['Lehele tuleb haldus, kus muudad tekste, pilte, pakkumisi, tooteid või blogipostitusi.', 'Programmeerimist ei ole vaja.', 'Avamisel näitame ette, kuidas haldus käib.'],
        },
        {
          h: 'Teeme meie',
          items: ['Kui sa ei soovi sisu ise hallata, teeme muudatused meie.', 'Kirjutad, mida muuta, ja muudatus tehakse lehel ära.'],
        },
      ],
    },
    {
      kind: 'table',
      id: 'tehnika',
      chip: 'Tehnika',
      h: 'Majutus, domeen, uuendused ja SEO',
      p: 'Kõik, mis lehe taga töötab, on kirjas ja sinu nimel. Kui kunagi tahad teise arendaja juurde minna, saad kõik kaasa võtta.',
      head: ['Mis', 'Kuidas see käib'],
      rows: [
        { k: 'Majutus', d: 'Soovitame Eesti majutust, näiteks Zone. Kui sul on juba majutus olemas, saame kasutada seda. Majutus on sinu nimel.' },
        { k: 'Domeen ja turvasertifikaat', d: 'Seadistame domeeni, turvasertifikaadi ja Google’i tööriistad. Domeen on sinu nimel.' },
        { k: 'Uuendused ja varukoopiad', d: 'Meie kodulehed on staatilised: pole andmebaasi ega pistikprogramme, mida pidevalt paigata, seega on hooldustööd vähe. Veebiplatvormide ja eritarkvara puhul jäävad uuendused ja varukoopiad meie hooleks.' },
        { k: 'Tehniline SEO', d: 'Kiirus, struktuur, pealkirjad, struktureeritud andmed ja sitemap on iga lehe sees. Pidev SEO töö, näiteks sisu ja kohalik nähtavus, on eraldi teenus.' },
        { k: 'Telefon', d: 'Kõik lehed tehakse esmalt telefoni jaoks, sest suurem osa külastajaid tuleb mobiilist.' },
      ],
    },
    {
      kind: 'cards',
      id: 'olemasolev',
      chip: 'Leht on juba olemas',
      h: 'Kui praegune leht vajab hoolt.',
      p: 'Sageli küsitakse haldust siis, kui olemasolev leht on aeglane, vana või keegi ei tea enam, kuidas seda muuta. Siis on kolm teed.',
      items: [
        { icon: 'rank', t: 'Leht on aeglane', d: 'Kujundus sobib, aga leht laeb telefonis kaua. <a href="' + KIIRUSPARANDUS_HREF + '">Kiirusparandus</a> korrastab pildid, skriptid, vahemälu ja fondid ilma lehte ümber tegemata.' },
        { icon: 'flow', t: 'Leht on vana', d: 'Kui disain, struktuur ja tehnika on aegunud, on mõistlikum <a href="/teenused/veebilehed/kodulehe-uuendamine">kodulehe uuendamine</a>. Vanad aadressid suuname uutele, et Google’i positsioonid alles jääksid.' },
        { icon: 'stack', t: 'Leht on WordPressis', d: 'Uusi lehti me WordPressiga ei tee, aga olemasolevat WordPressi lehte saame uuendada või üle kolida. Vaata, <a href="/teenused/veebilehed/wordpressi-koduleht">mida WordPressi lehega teha</a>.' },
      ],
    },
  ],
  resultsCta: { href: '#kiirusaudit', t: 'Telli tasuta audit' },
  price: {
    chip: 'Hind',
    big: 'alates 900 €',
    time: '2–4 nädalat',
    note: 'Uus ettevõtte koduleht kuni 6 lehega, haldus ja tehniline SEO on sees. Hoolduse jaoks meil avalikku paketihinda ei ole, selle kohta küsi pakkumist.',
    cta: { href: '/kontakt?t=koduleht', t: 'Küsi kodulehe hinda' },
  },
  faq: [
    { q: 'Kas saan kodulehte ise hallata?', a: 'Jah. Kui soovid sisu ise hallata, teeme lehele halduse, kus saad muuta tekste, pilte, tooteid või blogipostitusi ilma programmeerimiseta. Kui ei soovi, teeme muudatused meie.' },
    { q: 'Kus koduleht majutatakse?', a: 'Soovitame Eesti majutust, näiteks Zone. Kui sul on juba majutus olemas, saame kasutada seda. Majutus ja domeen on sinu nimel.' },
    { q: 'Kes teeb uuendused ja varukoopiad?', a: 'Veebiplatvormide ja eritarkvara puhul jäävad uuendused ja varukoopiad meie hooleks. Kodulehe hoolduse kohta küsi pakkumist: avalikku paketihinda meil selle jaoks ei ole.' },
    { q: 'Kas SEO kuulub halduse alla?', a: 'Tehniline SEO (kiirus, struktuur, pealkirjad, struktureeritud andmed ja sitemap) on iga lehe sees. Pidev SEO töö, näiteks sisu ja kohalik nähtavus, on eraldi teenus.' },
    { q: 'Kellele kuulub leht, kui tahan arendajat vahetada?', a: 'Sulle. Domeen, sisu, kujundus ja ligipääsud on sinu nimel. Kui kunagi tahad teise arendaja juurde minna, saad kõik kaasa võtta.' },
  ],
  audit: {
    h: 'Tasuta audit praegusele lehele',
    p: 'Saada kodulehe aadress ja e-post. Vaatame üle, kui kiiresti leht telefonis laeb ja kuidas see Google’is leitav on, ning saadame 5-minutilise video sellest, mida parandada esimesena. Tasuta ja ilma kohustuseta.',
  },
  reading: {
    h: 'Koduleht, kiirus ja SEO.',
    more: { href: '/teenused/veebilehed', t: 'Veebilehed ja e-poed' },
    items: [
      { href: '/teenused/veebilehed/kodulehe-tegemine', t: 'Kodulehe tegemine' },
      { href: KIIRUSPARANDUS_HREF, t: 'Kodulehe kiiruse parandus' },
      { href: '/teenused/seo', t: 'SEO teenus' },
      { href: '/blogi/kodulehe-hind', t: 'Kui palju maksab koduleht?' },
      { href: '/teenused/veebilehed/wordpressi-koduleht', t: 'WordPressi koduleht: kiiremaks, uueks või kolida' },
    ],
  },
};
