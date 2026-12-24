// Hand-written "Küsi hinda" topics (/kontakt?t=<topic>). Kept import-free so the form script can use TOPIC_SVC
// without pulling the services data into the browser bundle.
// Prices and timelines must match services.ts / subservices.ts — no claims that aren't on the site.

export interface QuoteTopic {
  /** service id to tick in the form */
  svc: string;
  h1: string;
  lead: string;
  facts: string[];
  /** label prepended to the form's service field, so the e-mail subject shows what kind of request it is */
  tag?: string;
}

export const TOPICS_ET: Record<string, QuoteTopic> = {
  audit: {
    svc: 'veebilehed',
    h1: 'Tasuta 15-minutiline audit.',
    lead: 'Lühike vestlus, kus vaatame üle sinu praeguse kodulehe või e-poe ja ütleme, mida tasuks parandada. Lisa vormi oma lehe aadress. Kohustusi pole.',
    facts: ['15 minutit', 'Tasuta', 'Ilma kohustuseta'],
    tag: 'Tasuta 15-min audit',
  },
  // /teenused/veebilehed/kiirusparandus: price after the free audit (see landings/kiirusparandus.ts)
  kiirusparandus: {
    svc: 'veebilehed',
    h1: 'Küsi kiirusparanduse hinda.',
    lead: 'Lisa vormi oma kodulehe aadress ja platvorm (WordPress, Shopify, Wix või muu). Pärast tasuta auditit vastame ühe tööpäeva jooksul kirjaliku hinnaga.',
    facts: ['Hind pärast tasuta auditit', 'Tavaliselt 1 nädalaga', 'Raport enne ja pärast'],
    tag: 'Kiirusparandus',
  },
  eritarkvara: {
    svc: 'eritarkvara',
    h1: 'Kirjelda oma projekti.',
    lead: 'Kirjuta paari lausega, mis praegu ei tööta ja mida süsteem peaks tegema. Vastame ühe tööpäeva jooksul.',
    facts: ['Alates 6 000 €', 'Fikseeritud hind kirjalikult', 'Kood jääb sinu omaks', 'Räägid otse arendajaga'],
  },
  koduleht: {
    svc: 'veebilehed',
    h1: 'Küsi kodulehe hinda.',
    lead: 'Kirjelda paari lausega oma ettevõtet ja seda, mida leht peaks tegema. Saad ühe tööpäeva jooksul fikseeritud hinnaga pakkumise.',
    facts: ['Alates 900 €', 'Valmis 2–4 nädalaga', 'SEO ja analüütika sees'],
  },
  'e-pood': {
    svc: 'veebilehed',
    h1: 'Küsi e-poe hinda.',
    lead: 'Kirjelda, mida müüd ja umbes mitu toodet on. Saad ühe tööpäeva jooksul pakkumise koos platvormi soovitusega.',
    facts: ['Pangalingid ja pakiautomaadid', 'Tooteid haldad ise', 'SEO ja analüütika sees'],
  },
  platvorm: {
    svc: 'platvormid',
    h1: 'Küsi veebiplatvormi hinda.',
    lead: 'Kirjelda, mida platvorm peaks tegema ja millega see peaks ühenduma. Saad ühe tööpäeva jooksul pakkumise või paar täpsustavat küsimust.',
    facts: ['Alates 4 000 €', 'Valmis 4–8 nädalaga', 'Liidesed CRM-i ja raamatupidamisega'],
  },
  broneerimine: {
    svc: 'platvormid',
    h1: 'Küsi broneerimissüsteemi hinda.',
    lead: 'Kirjelda, mida broneeritakse ja kuidas see praegu käib. Saad ühe tööpäeva jooksul pakkumise.',
    facts: ['Klient broneerib ise', 'Kinnitused ja meeldetuletused', 'SEO ja analüütika sees'],
  },
  kinnisvara: {
    svc: 'platvormid',
    h1: 'Küsi arenduse kodulehe hinda.',
    lead: 'Kirjelda projekti ja korterite arvu. Saad ühe tööpäeva jooksul pakkumise koos korterivaliku lahendusega.',
    facts: ['Interaktiivne korterivalik', 'Alates 4 000 €', 'Valmis 4–8 nädalaga'],
  },
  seo: {
    svc: 'seo',
    h1: 'Küsi SEO hinda.',
    lead: 'Saada oma lehe aadress ja paar märksõna, mille järgi tahad leitav olla. Pakkumise saad pärast tasuta auditit.',
    facts: ['Tasuta audit enne pakkumist', 'Esimesed tulemused 2–4 kuuga', 'Ilma pikaajalise lepinguta'],
  },
  ai: {
    svc: 'ettevotte-ai',
    h1: 'Küsi AI-lahenduse hinda.',
    lead: 'Kirjelda, millised küsimused või tööd korduvad. Saad ühe tööpäeva jooksul ettepaneku, kus AI aega säästaks.',
    facts: ['Vastab sinu info põhjal', 'Viitab allikatele', 'Valmis 3–6 nädalaga'],
  },
  automatiseerimine: {
    svc: 'automatiseerimine',
    h1: 'Küsi automatiseerimise hinda.',
    lead: 'Kirjelda üht protsessi, mis võtab praegu liiga palju käsitööd. Saad ühe tööpäeva jooksul pakkumise.',
    facts: ['Alates 800 €', 'Valmis 2–4 nädalaga', 'Ühendub sinu tööriistadega'],
  },
  koolitus: {
    svc: 'koolitused',
    h1: 'Küsi AI-koolituse hinda.',
    lead: 'Kirjelda, millega teie tiim iga päev tegeleb ja kui palju inimesi osaleks. Saad ühe tööpäeva jooksul töötoa kava ja hinna.',
    facts: ['Teie oma tööülesannetega', 'Pool päeva kuni kaks päeva', 'Kontoris või veebis'],
  },
};

// English hand-written topics (/en/contact?t=<topic>); other EN topics come from service ids.
export const TOPICS_EN: Record<string, QuoteTopic> = {
  audit: {
    svc: 'veebilehed',
    h1: 'Free 15-minute audit.',
    lead: 'A short call where we look at your current website or online store and tell you what is worth improving. Add your site address to the form. No obligation.',
    facts: ['15 minutes', 'Free', 'No obligation'],
    tag: 'Free 15-minute audit',
  },
};

/** topic → service id, for preselecting the form */
export const TOPIC_SVC: Record<string, string> = Object.fromEntries(
  [...Object.entries(TOPICS_ET), ...Object.entries(TOPICS_EN)].map(([k, v]) => [k, v.svc]),
);

/** topic → request label per language (only topics that have one) */
export const TOPIC_TAG: Record<'et' | 'en', Record<string, string>> = {
  et: Object.fromEntries(Object.entries(TOPICS_ET).flatMap(([k, v]) => (v.tag ? [[k, v.tag]] : []))),
  en: Object.fromEntries(Object.entries(TOPICS_EN).flatMap(([k, v]) => (v.tag ? [[k, v.tag]] : []))),
};
