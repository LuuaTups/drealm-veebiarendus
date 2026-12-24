// Data-driven Estonian SEO landing pages (views/v2/LandingPage.astro), same building blocks as WixPage / EpoeSpeedPage.
// One object per page in data/v2/landings/*.ts; the route file only passes that object to the view.
// Sourcing rules: prices and timelines only from services.ts / subservices.ts (or ones the owner has given for a
// specific package, noted in that page's file), figures only via results.ts. Strings marked "html" may contain
// <a href> links to our own pages and are rendered with set:html; everything else is plain text.
import type { QcFamily } from './quickcalc';

export interface LLink {
  href: string;
  t: string;
}

interface LBase {
  /** section anchor */
  id: string;
  chip: string;
  h: string;
  /** html */
  p?: string;
}
export type LBlock =
  | (LBase & { kind: 'cards'; items: { icon?: string; t: string; /** html */ d: string }[] })
  | (LBase & { kind: 'cols'; cols: { h: string; items?: string[]; /** html */ p?: string; /** html */ note?: string }[] })
  | (LBase & { kind: 'table'; head: [string, string]; rows: { k: string; n?: string; d: string }[] })
  | (LBase & { kind: 'prose'; /** html paragraphs */ body: string[] })
  | { kind: 'steps'; id: string; chip: string; time: string; steps: { t: string; d: string }[] };

export interface Landing {
  /** results.ts key */
  id: string;
  href: string;
  /** parent service id for the breadcrumb (undefined → Teenused / page) */
  parent?: string;
  crumb: string;
  title: string;
  description: string;
  h1: string;
  chip: string;
  /** html */
  lead: string;
  ctas: [LLink, LLink];
  tags: LLink[];
  serviceType: string;
  /** Service JSON-LD offer (only when the price is real) */
  offer?: { min: number; max?: number };
  blocks: LBlock[];
  resultsCta?: LLink;
  /** QuickCalc on the left of the FAQ … */
  qc?: { family: QcFamily; sub?: string };
  /** … or a plain price card (when the calculator doesn't fit the topic) */
  price?: { chip: string; big: string; time: string; /** html */ note: string; cta: LLink };
  faq: { q: string; a: string }[];
  audit: { h?: string; p?: string };
  reading: { h: string; items: LLink[]; more: LLink };
}
