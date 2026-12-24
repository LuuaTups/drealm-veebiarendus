// /teenused/sotsiaalmeedia-reklaam: GSC query "sotsiaalmeedia reklaam" (until now ranking on the design sub-page
// /teenused/reklaampildid/sotsiaalmeedia-postitused). A hub that explains the parts and sends people on:
// the ad service itself stays /teenused/meta-reklaamid (not competing for "meta / facebooki / instagrami reklaamid").
// Facts only from services.ts (meta, reklaampildid, video: deliverables, priceNote, timeline, faqs). No prices exist
// for these services, so none are shown. No TikTok ads: the data only says videos come in TikTok format.
// Results: method variant (no published client figures for ads).
import type { Landing } from '../landing';

export const SOTSIAAL_HREF = '/teenused/sotsiaalmeedia-reklaam';

export const SOTSIAALMEEDIA_REKLAAM: Landing = {
  id: 'sotsiaal',
  href: SOTSIAAL_HREF,
  crumb: 'Sotsiaalmeedia reklaam',
  title: 'Sotsiaalmeedia reklaam ettevõttele | drealm',
  description: 'Sotsiaalmeedia reklaam ettevõttele ühest kohast: Facebooki ja Instagrami reklaamid, kujundused kõigis formaatides, AI videod ja mõõtmine. Töötame kuupõhiselt.',
  h1: 'Sotsiaalmeedia reklaam ettevõttele',
  chip: 'Turundus · Facebook ja Instagram',
  lead: 'Hea sotsiaalmeedia reklaam koosneb neljast osast: õige sihtimine, kujundus, mis peatab kerimise, video ja mõõtmine, mis näitab, mis tõi päringuid. Teeme need kõik ühes kohas ning esimesed reklaamid on üleval 1–2 nädalaga.',
  ctas: [
    { href: '/kontakt?t=meta', t: 'Küsi pakkumist' },
    { href: '/teenused/meta-reklaamid', t: 'Meta reklaamide teenus' },
  ],
  tags: [
    { href: '#osad', t: 'Millest reklaam koosneb' },
    { href: '#kanal', t: 'Millal sobib' },
    { href: '#kuidas', t: 'Kuidas töö käib' },
    { href: '#kkk', t: 'KKK' },
  ],
  serviceType: 'Sotsiaalmeedia reklaam',
  blocks: [
    {
      kind: 'cards',
      id: 'osad',
      chip: 'Millest reklaam koosneb',
      h: 'Neli osa, mis koos toovad päringuid.',
      p: 'Igal osal on meil oma teenus. Võid tellida kõik koos või ainult selle, mis sul puudu on.',
      items: [
        { icon: 'target', t: 'Meta reklaamid', d: 'Facebooki ja Instagrami reklaamid algusest lõpuni: strateegia, sihtimine, seadistus, testimine ja kuu kokkuvõte. Vaata <a href="/teenused/meta-reklaamid">Meta reklaamide teenust</a>.' },
        { icon: 'frame', t: 'Reklaampildid', d: 'Kujundused 1:1, 4:5 ja 9:16 formaadis ühe kujunduse põhjal, sinu värvide ja kirjatüüpidega. Vaata <a href="/teenused/reklaampildid">reklaampilte ja postitusi</a>.' },
        { icon: 'play', t: 'Videoreklaam', d: '15–30 sekundit Reelsi, Storiesi ja TikToki formaadis, AI abil ilma võttepäevata, valmis 3–7 tööpäevaga. Vaata <a href="/teenused/ai-videoreklaamid">AI videoreklaame</a>.' },
        { icon: 'search', t: 'Mõõtmine', d: 'Pixel ja konversioonid korda, et oleks näha päris tulemus: mitu päringut või ostu reklaam tõi ja mis üks päring maksis.' },
      ],
    },
    {
      kind: 'cols',
      id: 'kanal',
      chip: 'Aus vastus',
      h: 'Millal sotsiaalmeedia reklaam sobib.',
      cols: [
        {
          h: 'Sobib, kui',
          items: ['Toode või teenus on visuaalne ja seda saab pildil või videos näidata.', 'Tahad jõuda inimesteni, kes sind veel ei otsi.', 'Vajad uusi kliente kindlast piirkonnast või sihtrühmast.', 'Oled reklaami „boostinud“, aga ei tea, mis see tõi.'],
        },
        {
          h: 'Kaalu Google’it, kui',
          items: ['Inimesed otsivad su teenust aktiivselt, näiteks „torumees Tartu“.', 'Teenus ei ole visuaalne ja ostja tuleb otsingust.'],
          note: 'Soovitame alustada väikese eelarvega ja mõõta, mis päringuid toob. Kui kliendid otsivad Google’ist, vaata ka <a href="/teenused/seo">SEO teenust</a>.',
        },
      ],
    },
    {
      kind: 'steps',
      id: 'kuidas',
      chip: 'Kuidas töö käib',
      time: 'Esimesed reklaamid üleval 1–2 nädalaga',
      steps: [
        { t: 'Eesmärk', d: 'Mis on üks päring või ost sulle väärt ja kellele reklaam on mõeldud.' },
        { t: 'Reklaamid', d: 'Teeme esimesed variandid valmis: pildid, tekstid ja vajadusel video. Midagi ei lähe välja ilma sinu kinnituseta.' },
        { t: 'Käivitus', d: 'Seadistus, mõõtmine ja eelarve. Reklaamieelarve maksad otse Metale.' },
        { t: 'Optimeerimine', d: 'Mitu varianti korraga, raha liigub parimale. Iga kuu lihtne raport: mis tõi päringuid ja mis peatati.' },
      ],
    },
  ],
  price: {
    chip: 'Hind',
    big: 'Kuupõhine',
    time: 'esimesed reklaamid 1–2 nädalaga',
    note: 'Haldustasu sõltub eelarvest ja reklaamide mahust, reklaamieelarve maksad otse Metale. Kohalikul ettevõttel saab alustada mõnesaja euroga kuus. Pikka lepingut pole vaja.',
    cta: { href: '/kontakt?t=meta', t: 'Küsi pakkumist' },
  },
  faq: [
    { q: 'Mis maksab sotsiaalmeedia reklaam?', a: 'Kaks osa: reklaamieelarve, mille maksad otse Metale, ja haldustasu, mis sõltub eelarvest ja reklaamide mahust. Kohalikul ettevõttel saab alustada mõnesaja euroga kuus.' },
    { q: 'Kui kiiresti reklaamid üles saavad?', a: 'Esimesed reklaamid on üleval 1–2 nädalaga. Videoreklaam valmib 3–7 tööpäevaga ja esimene kujunduste pakett 1–2 nädalaga.' },
    { q: 'Kes teeb reklaamipildid ja videod?', a: 'Meie. Kujundame pildid sinu brändi järgi kõigis formaatides ja vajadusel teeme ka AI-videoreklaami. Sinu päris tootepildid on parim lähtepunkt.' },
    { q: 'Kas pean pika lepingu sõlmima?', a: 'Ei. Töötame kuupõhiselt.' },
    { q: 'Kuidas ma tean, mis reklaam tõi?', a: 'Seadistame pixeli ja konversioonid ning lepime enne algust kokku 2–3 mõõdikut, näiteks päringu hinna ja päringute arvu. Iga kuu saad raporti, kus on kirjas, mis töötas ja mis peatati.' },
  ],
  audit: {
    h: 'Tasuta audit maandumislehele',
    p: 'Reklaam toob inimese lehele, aga päring tuleb lehelt. Saada lehe aadress ja e-post: vaatame üle, kui kiiresti see telefonis laeb ja kuidas see Google’is leitav on, ning saadame 5-minutilise video sellest, mida parandada esimesena.',
  },
  reading: {
    h: 'Reklaam, kujundus ja video.',
    more: { href: '/teenused', t: 'Kõik teenused' },
    items: [
      { href: '/teenused/meta-reklaamid', t: 'Meta reklaamid: Facebook ja Instagram' },
      { href: '/teenused/reklaampildid/sotsiaalmeedia-postitused', t: 'Sotsiaalmeedia postitused' },
      { href: '/teenused/ai-videoreklaamid', t: 'AI videoreklaamid' },
      { href: '/blogi/meta-reklaamid-vaikeettevottele', t: 'Meta reklaamid väikeettevõttele' },
      { href: '/teenused/veebilehed/maandumisleht', t: 'Maandumisleht reklaamile' },
    ],
  },
};
