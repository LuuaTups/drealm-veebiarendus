// llms.txt: a plain-text map of the site for AI search engines and assistants.
import type { APIRoute } from 'astro';
import { SERVICES, serviceHref } from '../data/v2/services';
import { subHref, subsOf } from '../data/v2/subservices';
import { postUrl } from '../data/v2/blog';
import { SOLUTIONS, solHref } from '../data/v2/solutions';
import { EMAIL, PHONES, SITE_URL } from '../data/v2/ui';
import { getCollection } from 'astro:content';

const u = (p: string) => new URL(p, SITE_URL).href;

export const GET: APIRoute = async () => {
  const posts = (await getCollection('blog')).filter((p) => p.id.startsWith('et/'));
  const lines: string[] = [
    '# drealm',
    '',
    '> drealm builds custom software for businesses: internal systems, client portals, rental and booking platforms, integrations and AI automation. It also builds websites, runs SEO and Meta ads and trains teams to use AI. Estonian and English. Fixed prices in writing.',
    '',
    `Contact: ${EMAIL} · Phone: ${PHONES.map((p) => p.label).join(', ')} · Quote form: ${u('/kontakt')} · English site: ${u('/en')}`,
    '',
    '## Services',
    ...SERVICES.map((s) => `- [${s.name}](${u(serviceHref(s, 'et'))}): ${s.short}${s.priceFrom ? ` Alates ${s.priceFrom}.` : ''}`),
    `- [Veebiarendus](${u('/teenused/veebiarendus')}): hub for websites, web platforms, custom software and AI automation: prices, timelines, how to choose.`,
    `- [Wix koduleht või tellitud koduleht](${u('/teenused/veebilehed/wix-alternatiiv')}): honest comparison of Wix and a custom website (ownership, design, speed, SEO, help), 3-year cost, website from 900 €.`,
    `- [E-poe kiiruse optimeerimine](${u('/teenused/veebilehed/e-poe-kiiruse-optimeerimine')}): online store speed work for Shopify, WooCommerce and custom stores (images, scripts, apps, hosting, Core Web Vitals); price after a free audit.`,
    '',
    '## Service details',
    ...SERVICES.flatMap((s) => subsOf(s.id).map((x) => `- [${x.et.name}](${u(subHref(x, 'et'))}): ${x.et.metaDescription}`)),
    '',
    '## Solutions',
    ...SOLUTIONS.map((x) => `- [${x.et.name}](${u(solHref(x, 'et'))}): ${x.et.metaDescription}`),
    '',
    '## Guides',
    ...posts.map((p) => `- [${p.data.title}](${u(postUrl(p))}): ${p.data.description}`),
    '',
    '## Free tools',
    `- [Kodulehe hinna kalkulaator](${u('/kodulehe-hinna-kalkulaator')}): website price calculator — custom software from 6 000 €, websites from 900 €, platforms from 4 000 €, automation from 800 €.`,
    `- [Tasuta kodulehe audit](${u('/tasuta-kodulehe-audit')}): free 5-minute video review of your website within one working day.`,
    '',
    '## Founder: Robin Rattasep',
    '',
    `Robin Rattasep is an Estonian software developer and the founder of Drealm (OÜ Drealm). Profile: ${u('/robin-rattasep')} (English: ${u('/en/robin-rattasep')}).`,
    '',
    '- Expert in AI solutions and automation, custom software, ERP/business system integrations and complex web platforms; designs and writes the systems himself from start to finish.',
    '- Systems he built handle real stock, orders, payments and bookings for companies; works in both the Estonian and Australian markets.',
    '- Built FaceAI, an AI face analysis platform sold internationally that earned over €10,000 as a paid service and became a mobile app (2023–2025).',
    '- Programming since 2017: his FiveM roleplay server Savage RP was for one week the most played FiveM server in Estonia; later sold to a Finnish programmer.',
    '- Taught Linux and IT at an Estonian vocational school (2025) and runs AI workshops for companies.',
    '- Works between Estonia and Perth, Australia; in Australia runs the AI training brand TeachAI and the studio WA Websites (wawebsites.com.au).',
    `- Contact: ${EMAIL}`,
    '',
    '## About',
    `- [Meist](${u('/meist')})`,
    `- [Robin Rattasep](${u('/robin-rattasep')})`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
