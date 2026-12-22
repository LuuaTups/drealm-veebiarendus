// Robin Rattasep: profile facts and timeline. Only facts that are also on the project pages, no invented numbers.
import type { Lang } from './services';

export interface Milestone {
  year: string;
  /** project id in projects.ts, if the step has its own case study */
  project?: string;
  et: { t: string; d: string };
  en: { t: string; d: string };
}

export const ROBIN_TIMELINE: Milestone[] = [
  {
    year: '2017–2019',
    project: 'fivem',
    et: { t: 'Programmeerimine selgeks mänguserveri peal', d: 'Ehitas nullist GTA V rollimänguserveri Savage RP: Lua, andmebaasid, Linuxi serverid ja 3D-mudelid. Ühel nädalal oli see Eesti enim mängitud FiveM server. Pärast pooleteist aastat müüs ta selle Soome programmeerijale.' },
    en: { t: 'Learning to code by building a game server', d: 'Built the GTA V roleplay server Savage RP from scratch: Lua, databases, Linux servers and 3D models. For one week it was the most played FiveM server in Estonia. After a year and a half he sold it to a Finnish programmer.' },
  },
  {
    year: '2018–2024',
    project: 'woo',
    et: { t: 'Kümned e-poed ja kodulehed', d: 'WordPressi ja WooCommerce’i poed koos Montonio maksete ja pakiautomaatidega. Sealt tuli ka arusaam, miks tõsisemad projektid vajavad oma koodi.' },
    en: { t: 'Dozens of online stores and websites', d: 'WordPress and WooCommerce stores with Montonio payments and parcel lockers. That is also where he learned why serious projects need their own code.' },
  },
  {
    year: '2023–2025',
    project: 'faceai',
    et: { t: 'AI tooted, mille eest inimesed maksavad', d: 'FaceAI näoanalüüsi platvorm teenis tasulise teenusena üle 10 000 € ja jõudis hiljem mobiiliäppi. Samal ajal valmisid esimesed n8n automatiseerimised ja AI leadide generaator.' },
    en: { t: 'AI products people pay for', d: 'The FaceAI face analysis platform earned over €10,000 as a paid service and later became a mobile app. In the same period came the first n8n automations and an AI lead generator.' },
  },
  {
    year: '2025',
    project: 'linux',
    et: { t: 'Õpetaja kutsehariduskeskuses', d: 'Koostas nullist Linuxi ja IT kursuste õppekava ja andis tunde: Linuxi haldus, võrgud, Git, küberturvalisus, veebiarendus ja AI tööriistad.' },
    en: { t: 'Teaching at a vocational school', d: 'Wrote a Linux and IT curriculum from scratch and taught it: Linux administration, networking, Git, cybersecurity, web development and AI tools.' },
  },
  {
    year: '2026',
    project: 'nutricoach',
    et: { t: 'Platvormid, mida ettevõtted iga päev kasutavad', d: 'Rendiplatvormid oma saadavusmootoriga ja ärisüsteemidega ühendatud e-poed, mis haldavad päris laoseisu, tellimusi ja makseid. Lisaks oma tooted: NutriCoach, The Questionnaire ja Freedive Bali juhend.' },
    en: { t: 'Platforms companies use every day', d: 'Rental platforms with their own availability engines and online stores connected to ERP systems, handling real stock, orders and payments. Plus his own products: NutriCoach, The Questionnaire and the Freedive Bali guide.' },
  },
  {
    year: '2026',
    project: 'teachai',
    et: { t: 'Eesti ja Austraalia vahel', d: 'Töötab Eesti ja Austraalia Perthi vahel. Austraalias tegutseb ta AI koolituste brändiga TeachAI ning veebi- ja tarkvarastuudioga WA Websites.' },
    en: { t: 'Between Estonia and Australia', d: 'Works between Estonia and Perth, Australia. In Australia he runs the AI training brand TeachAI and the web and software studio WA Websites.' },
  },
];

export const ROBIN_SKILLS: Record<Lang, string[]> = {
  et: ['AI-lahendused ja AI-assistendid', 'Eritarkvara ja veebiplatvormid', 'Ärisüsteemide ja ERP-de liidesed (raamatupidamine, maksed)', 'E-poed ja makselahendused', 'AI rakendused ja automatiseerimine (n8n)', 'Kasutajaliidese disain', 'Linuxi serverid ja majutus', 'SEO ja lehe kolimine', 'AI töötoad ja koolitused'],
  en: ['AI solutions and AI assistants', 'Custom software and web platforms', 'ERP and business system integrations', 'Online stores and payments', 'AI apps and automation (n8n)', 'Interface design', 'Linux servers and hosting', 'SEO and site migrations', 'AI workshops and training'],
};

export const ROBIN_SAME_AS = ['https://www.wawebsites.com.au/about'];
