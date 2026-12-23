// Price rules of the full calculator, shared by PriceCalculator.astro and QuickCalc.astro (both client scripts).
// Import-free on purpose: it is bundled into the browser. Keys are "<question id>:<option value>" from calc-questions.ts.

/** Choices that turn a website into a web platform (priced from the platform base). */
export const PLATFORM_KEYS = ['type:platform', 'extras:booking-own', 'extras:accounts'];

/** Choices that add work on top of the website base package (each has a "what affects the price" text). */
export const FACTOR_KEYS = [
  'pages:m', 'pages:l', 'langs:2', 'langs:3', 'content:text', 'content:all',
  'extras:booking-embed', 'extras:calc', 'extras:integration', 'extras:blog',
];

export type Pkg = 'site' | 'siteBig' | 'shop' | 'platform';

/** platform > shop > website with extra work (siteBig) > website base package (site) */
export const pickPkg = (keys: string[]): Pkg =>
  keys.some((k) => PLATFORM_KEYS.includes(k)) ? 'platform'
  : keys.includes('type:shop') ? 'shop'
  : keys.some((k) => FACTOR_KEYS.includes(k)) ? 'siteBig'
  : 'site';
