// Inbound internal links (ET only) from existing pages to the data-driven landing pages in this folder.
// One short sentence per page, rendered with set:html by ServicePage, SubServicePage, SolutionPage and ProjectPage.
// Keys: service id, sub-service id, solution id, project id.
import { KIIRUSPARANDUS_HREF } from './kiirusparandus';
import { HALDUS_HREF } from './kodulehe-haldus';
import { SOTSIAAL_HREF } from './sotsiaalmeedia-reklaam';
import { LIIDESTAMINE_HREF } from './liidestamine';
import { WORDPRESS_HREF } from './wordpress';

const a = (href: string, t: string) => `<a href="${href}">${t}</a>`;

const LIIDESTUS_SUB = `Pole kindel, millist liidestust vajad? Vaata ülevaadet ${a(LIIDESTAMINE_HREF, 'süsteemide liidestamisest')}: e-pood, ERP, raamatupidamine, CRM, maksed ja tarne.`;
const SOTSIAAL_SUB = `Reklaam, kujundused, video ja mõõtmine koos: vaata, kuidas käib ${a(SOTSIAAL_HREF, 'sotsiaalmeedia reklaam ettevõttele')}.`;

/** service id → sentence on the service page */
export const SVC_LINKS: Record<string, string> = {
  veebilehed: `Pärast avamist: ${a(HALDUS_HREF, 'kodulehe haldus ja hooldus')}. Praegune leht on WordPressis? Vaata, ${a(WORDPRESS_HREF, 'mida WordPressi kodulehega teha')}.`,
  eritarkvara: `Süsteemide ühendamisest lähemalt: ${a(LIIDESTAMINE_HREF, 'süsteemide liidestamine ettevõttele')}.`,
  automatiseerimine: `Kui andmed peavad liikuma mitme süsteemi vahel, vaata ka ${a(LIIDESTAMINE_HREF, 'süsteemide liidestamist')}.`,
  meta: SOTSIAAL_SUB,
  reklaampildid: SOTSIAAL_SUB,
  video: SOTSIAAL_SUB,
};

/** sub-service id → sentence under the sub-service body */
export const SUB_LINKS: Record<string, string> = {
  'kodulehe-tegemine': `Mis saab pärast avamist? Vaata, kuidas käib ${a(HALDUS_HREF, 'kodulehe haldus ja hooldus')}: kes muudab sisu, kus on majutus ja domeen.`,
  'kodulehe-uuendamine': `Praegune leht on WordPressis? Vaata, ${a(WORDPRESS_HREF, 'mida WordPressi kodulehega teha')}: kiiremaks, uueks või kolida. Kui disain sobib ja leht on lihtsalt aeglane, piisab sageli ${a(KIIRUSPARANDUS_HREF, 'kiirusparandusest')}.`,
  liidestused: LIIDESTUS_SUB,
  'epood-erp': LIIDESTUS_SUB,
  'raamatupidamine-liides': LIIDESTUS_SUB,
  postitused: SOTSIAAL_SUB,
  facebook: SOTSIAAL_SUB,
  instagram: SOTSIAAL_SUB,
};

/** solution id → sentence under the solution intro */
export const SOL_LINKS: Record<string, string> = {
  'seo-kolimine': `Kolid WordPressist? Vaata, ${a(WORDPRESS_HREF, 'mida WordPressi kodulehega teha')} ja millal piisab ${a(KIIRUSPARANDUS_HREF, 'kiirusparandusest')}.`,
};
