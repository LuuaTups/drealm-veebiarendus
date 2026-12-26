// /teenused/eritarkvara/susteemide-liidestamine: GSC queries "liidestamine" (32 impressions, pos ~72) and
// "api liidestamine" (10). A B2B overview page: what system integration means and which kind you need
// (ERP + store, accounting, CRM, payments and delivery), sending people on to the three existing sub-pages.
// Not competing with /teenused/eritarkvara/api-liidestused ("API liidestused"): that page stays the technical service
// page and is linked first; this page answers the broader "liidestamine" question and routes to the right sub-page.
// Facts only from subservices.ts (liidestused, epood-erp, raamatupidamine-liides, arved), services.ts (eritarkvara
// 6 000 €, automatiseerimine 800 € / 2–4 weeks) and projects.ts (Diivaniparadiis NOOM, n8n, Rebelle Montonio).
// Results: Diivaniparadiis + n8n case figures via results.ts ('liidestamine').
import type { Landing } from '../landing';

export const LIIDESTAMINE_HREF = '/teenused/eritarkvara/susteemide-liidestamine';

const API = '/teenused/eritarkvara/api-liidestused';
const ERP = '/teenused/eritarkvara/e-poe-ja-erp-liidestus';
const RP = '/teenused/eritarkvara/raamatupidamisprogrammi-liidestus';
const DIIVAN = '/tood/diivaniparadiis-e-pood-noom';
const N8N = '/tood/n8n-automatiseerimised';

export const LIIDESTAMINE: Landing = {
  id: 'liidestamine',
  href: LIIDESTAMINE_HREF,
  parent: 'eritarkvara',
  crumb: 'Süsteemide liidestamine',
  title: 'Süsteemide liidestamine ettevõttele: ERP, e-pood | drealm',
  description: 'Süsteemide liidestamine: e-pood, ERP, raamatupidamine, CRM, maksed ja tarne vahetavad andmeid ise. Vaata, millist liidestust vajad ja mis see maksab.',
  h1: 'Süsteemide liidestamine ettevõttele',
  chip: 'Eritarkvara · liidestused',
  lead: 'Liidestamine tähendab, et sinu programmid vahetavad andmeid ise: tellimus liigub e-poest lattu ja raamatupidamisse, kliendid jõuavad CRM-i ja keegi ei trüki sama infot kaks korda. Siin on ülevaade, millist liidestust millal vaja on.',
  ctas: [
    { href: '/kontakt?t=eritarkvara', t: 'Kirjelda oma süsteeme' },
    { href: API, t: 'API liidestused' },
  ],
  tags: [
    { href: '#mis', t: 'Mis on liidestamine' },
    { href: '#liigid', t: 'Millist liidestust vajad' },
    { href: '#kuidas', t: 'Kuidas töö käib' },
    { href: '#kkk', t: 'KKK' },
  ],
  serviceType: 'Süsteemide liidestamine',
  blocks: [
    {
      kind: 'prose',
      id: 'mis',
      chip: 'Lühidalt',
      h: 'Mis on liidestamine ja millal see end ära tasub',
      body: [
        'Kui töötaja tõstab tellimusi e-poest raamatupidamisse või kliente ühest süsteemist teise, maksad iga päev töö eest, mille arvuti teeb kiiremini ja vigadeta. Liidestus teeb selle ühenduse püsivaks: andmed liiguvad ise, õigel kujul ja õigel ajal.',
        'Tavaliselt käib ühendus API kaudu, mille enamik tänapäevaseid süsteeme pakub. Kui API-t ei ole, vaatame muid võimalusi, näiteks failivahetust või otse andmebaasi, ja ütleme enne pakkumist, mis on võimalik. Tehnilisema poole leiad lehelt <a href="' + API + '">API liidestused</a>.',
        'Hea liidestus ei ole ainult ühendus. Sinna kuuluvad ka veateavitused ja logid, et katkenud ühendus ei jääks märkamata, ning võimalus pooleli jäänud andmed uuesti saata, et midagi kaduma ei läheks.',
      ],
    },
    {
      kind: 'cards',
      id: 'liigid',
      chip: 'Millist liidestust vajad',
      h: 'Neli levinumat liidestust ettevõttes.',
      p: 'Enamik projekte algab ühest valusast kohast. Vali see, mis sinul kõige rohkem käsitööd tekitab.',
      items: [
        { icon: 'stack', t: 'E-pood ja ERP või ladu', d: 'Tooted, hinnad ja laoseis tulevad ise ERP-st või tarnija süsteemist, tellimused lähevad tagasi. Vaata <a href="' + ERP + '">e-poe ja ERP liidestust</a>.' },
        { icon: 'doc', t: 'Raamatupidamine', d: 'Müügiarved, kliendid ja laekumised liiguvad raamatupidamisprogrammi ise. Merit Aktival, Directol ja Standard Booksil on selleks API. Vaata <a href="' + RP + '">raamatupidamisprogrammi liidestust</a>.' },
        { icon: 'chat', t: 'CRM ja müük', d: 'Päringud, kliendid ja vastused jõuavad CRM-i ilma käsitsi sisestamiseta. Nii töötab näiteks <a href="' + N8N + '">meie n8n müügikirjade töövoog</a>.' },
        { icon: 'check', t: 'Maksed ja tarne', d: 'Montonio maksed ja pakiautomaadid, Stripe, järelmaks. Saatesildid tekivad otse halduses ja tellimuse seis on ühes kohas.' },
      ],
    },
    {
      kind: 'table',
      id: 'naited',
      chip: 'Päris näited',
      h: 'Mida oleme liidestanud',
      p: 'Ainult tehtud tööd, mis on meie tööde lehel kirjas.',
      head: ['Projekt', 'Mis on omavahel ühendatud'],
      rows: [
        { k: 'Diivaniparadiis', n: 'e-pood ja NOOM', d: 'Tooted, hinnad, laoseis ja tarneajad tulevad NOOM-i ärisüsteemist ning tellimused lähevad tagasi NOOM-i, nii et töötajad jätkavad oma tavapärases süsteemis. Lisaks Montonio, Inbank ja ESTO maksed.' },
        { k: 'n8n töövood', n: 'B2B müük ja CRM', d: 'Süsteem leiab sobivad ettevõtted, AI uurib tausta, kirjad saadetakse ajastatult ning vastused tuvastatakse ja kantakse CRM-i. Lisaks andmete sünkroniseerimine süsteemide vahel, aruanded ja teavitused.' },
        { k: 'Rebelle', n: 'rendiplatvorm', d: 'Montonio maksed ja pakiautomaadid ühes süsteemis saadavusmootori ja haldusega. Vana poe tooted imporditi automaatselt.' },
      ],
    },
    {
      kind: 'cols',
      id: 'valik',
      chip: 'Aus vastus',
      h: 'Automatiseerimine või eritarkvara?',
      p: 'Kõik liidestused ei vaja suurt arendusprojekti. Hind ja aeg sõltuvad sellest, kui palju süsteeme ja andmeid liigub.',
      cols: [
        {
          h: 'Üks protsess, valmis süsteemid',
          items: ['Kaks süsteemi, millel on korralik API', 'Andmed liiguvad ühes suunas või kindla sündmuse peale', 'Näiteks arve või päring jõuab ise õigesse kohta'],
          note: 'See on tavaliselt <a href="/teenused/ai-automatiseerimine">automatiseerimine</a>: alates 800 €, 2–4 nädalat. Ostuarvete jaoks vaata <a href="/teenused/ai-automatiseerimine/arvete-tootlus">arvete töötlust</a>.',
        },
        {
          h: 'Mitu süsteemi ja oma loogika',
          items: ['E-pood, ladu ja raamatupidamine peavad olema kogu aeg samas seisus', 'Andmed liiguvad mõlemas suunas', 'Vaja on oma haldust, reegleid või kliendivaadet'],
          note: 'See on <a href="/teenused/eritarkvara">eritarkvara</a>: alates 6 000 €. Hinna paneme kirja enne arenduse algust.',
        },
      ],
    },
    {
      kind: 'steps',
      id: 'kuidas',
      chip: 'Kuidas töö käib',
      time: 'Hind kirjalikult enne arenduse algust',
      steps: [
        { t: 'Kaardistus', d: 'Vaatame üle olemasolevad süsteemid, nende API-d ja selle, mis andmed peavad liikuma.' },
        { t: 'Pakkumine', d: 'Ütleme, mis on võimalik, ja paneme hinna ning ajakava kirja.' },
        { t: 'Liides', d: 'Ehitame ühenduse või sünkroonimise ja viime andmed vastavusse.' },
        { t: 'Testimine', d: 'Testime päris andmetega, lisame veateavitused ja logid.' },
        { t: 'Hooldus', d: 'Jälgime ühendust ka pärast avamist, et katkestus ei jääks märkamata.' },
      ],
    },
  ],
  resultsCta: { href: '/kontakt?t=eritarkvara', t: 'Kirjelda oma süsteeme' },
  qc: { family: 'custom', sub: 'liidestused' },
  faq: [
    { q: 'Mis on süsteemide liidestamine?', a: 'Liidestamine tähendab, et kaks või enam programmi vahetavad andmeid ise, näiteks e-pood ja ERP, e-pood ja raamatupidamine või veebivorm ja CRM. Nii ei pea keegi sama infot käsitsi kaks korda sisestama.' },
    { q: 'Mis on API liidestus?', a: 'API on süsteemi ametlik uks, mille kaudu teine programm saab andmeid lugeda ja saata. API liidestus kasutab seda ust. Kui süsteemil API-t pole, vaatame muid võimalusi, näiteks failivahetust või otse andmebaasi.' },
    { q: 'Mis maksab liidestamine?', a: 'Ühe protsessi automatiseerimine valmis süsteemide vahel algab 800 eurost. Suuremad liidestused, kus ühendatakse mitu süsteemi ja andmed liiguvad mõlemas suunas, on eritarkvara projektid alates 6 000 eurost. Täpse hinna paneme kirja enne arenduse algust.' },
    { q: 'Kas saame alles jätta oma praeguse ERP või raamatupidamisprogrammi?', a: 'Jah. Liidestame olemasolevate süsteemidega ja töötajad jätkavad oma tavapärases programmis. Diivaniparadiisis töötavad töötajad edasi NOOM-is, e-pood lihtsalt räägib sellega.' },
    { q: 'Mis juhtub, kui liidestus katkeb?', a: 'Süsteem saadab veateate ja pooleli jäänud andmed saab uuesti saata, nii et need kaduma ei lähe. Seetõttu kuuluvad igasse liidestusse veateavitused ja logid.' },
  ],
  audit: {
    h: 'Tasuta audit sinu e-poele või kodulehele',
    p: 'Liidestus algab sageli e-poest. Saada aadress ja e-post: vaatame üle, kui kiiresti leht telefonis laeb ja kuidas see Google’is leitav on, ning saadame 5-minutilise video sellest, mida parandada esimesena.',
  },
  reading: {
    h: 'Liidestused ja tehtud tööd.',
    more: { href: '/teenused/eritarkvara', t: 'Eritarkvara' },
    items: [
      { href: API, t: 'API liidestused' },
      { href: ERP, t: 'E-poe ja ERP liidestus' },
      { href: RP, t: 'Raamatupidamisprogrammi liidestus' },
      { href: DIIVAN, t: 'Diivaniparadiis: e-pood NOOM-iga' },
      { href: '/blogi/eritarkvara-hind', t: 'Mis maksab eritarkvara?' },
    ],
  },
};
