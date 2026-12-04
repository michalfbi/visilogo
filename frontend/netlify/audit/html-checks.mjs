import { parse } from 'node-html-parser';

/*
 * Facts read straight from the page's HTML. Only things we can point to:
 * every field here is either present or not, with the value we found.
 */
const PHONE_RE = /(?:\+?48[\s-]?)?(?:\d{3}[\s-]?\d{3}[\s-]?\d{3}|\(?\d{2}\)?[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2})/;
const CONTACT_WORDS = /kontakt|contact|napisz|zapytaj|wycen|umów|rezerw|zamów/i;

const text = (node) => (node ? node.text.replace(/\s+/g, ' ').trim() : '');

const jsonLdTypes = (root) => {
  const types = new Set();
  root.querySelectorAll('script[type="application/ld+json"]').forEach((script) => {
    try {
      const walk = (value) => {
        if (Array.isArray(value)) return value.forEach(walk);
        if (!value || typeof value !== 'object') return undefined;
        const type = value['@type'];
        (Array.isArray(type) ? type : [type]).filter(Boolean).forEach((t) => types.add(String(t)));
        if (value['@graph']) walk(value['@graph']);
        return undefined;
      };
      walk(JSON.parse(script.text));
    } catch (error) {
      // Broken JSON-LD counts as none.
    }
  });
  return [...types];
};

const LOCAL_TYPES = /LocalBusiness|Organization|Dentist|MedicalBusiness|AutoRepair|AutoDealer|Store|Restaurant|ProfessionalService|HomeAndConstructionBusiness|HealthAndBeautyBusiness/;

const TECH = [
  [/wp-content|wp-includes/i, 'WordPress'],
  [/static\.wixstatic\.com|static\.parastorage\.com|wix\.com/i, 'Wix'],
  [/squarespace/i, 'Squarespace'],
  [/cdn\.shopify\.com/i, 'Shopify'],
  [/webflow/i, 'Webflow'],
  [/\/media\/jui\/|joomla/i, 'Joomla'],
  [/prestashop/i, 'PrestaShop'],
  [/strikingly|sitebuilder|webwave/i, 'kreator stron'],
];

/* The site's engine, from the generator tag or the addresses of its files. Empty when unknown. */
export const detectTechnology = (html, generator) => {
  const fromGenerator = TECH.find(([re]) => re.test(generator || ''));
  if (fromGenerator) return fromGenerator[1];
  if (generator) return generator.split(/[\s;]/)[0];
  const found = TECH.find(([re]) => re.test(html || ''));
  return found ? found[1] : '';
};

export const checkHtml = (html, { now = new Date() } = {}) => {
  const root = parse(html || '', { comment: false, blockTextElements: { script: true, style: true, noscript: false } });
  const head = root.querySelector('head') || root;
  const title = text(head.querySelector('title'));
  const description = head.querySelector('meta[name="description"]')?.getAttribute('content')?.trim() || '';
  const viewport = head.querySelector('meta[name="viewport"]')?.getAttribute('content') || '';
  const generator = head.querySelector('meta[name="generator"]')?.getAttribute('content') || '';

  const links = root.querySelectorAll('a');
  const telLinks = links.filter((a) => /^tel:/i.test(a.getAttribute('href') || ''));
  const mailLinks = links.filter((a) => /^mailto:/i.test(a.getAttribute('href') || ''));
  const contactLinks = links.filter((a) => CONTACT_WORDS.test(`${a.text} ${a.getAttribute('href') || ''}`));

  root.querySelectorAll('script, style, noscript, template, svg').forEach((n) => n.remove());
  const body = root.querySelector('body') || root;
  const bodyText = text(body);

  const forms = root.querySelectorAll('form').filter((form) => form.querySelector('textarea, input[type="email"], input[type="tel"], input[name*="mail" i], input[name*="phone" i], input[name*="tel" i]'));
  const h1 = root.querySelectorAll('h1').map(text).filter(Boolean);
  const images = root.querySelectorAll('img');
  const imagesWithoutAlt = images.filter((img) => img.getAttribute('alt') === undefined).length;

  // The newest year written next to a copyright sign: an old one makes a site look abandoned.
  const copyrightYears = [...bodyText.matchAll(/(?:©|&copy;|copyright)\s*(?:\d{4}\s*[-–]\s*)?((?:19|20)\d{2})/gi)].map((m) => Number(m[1]));
  const copyrightYear = copyrightYears.length ? Math.max(...copyrightYears) : null;
  const phoneInText = (bodyText.match(PHONE_RE) || [null])[0];
  const types = jsonLdTypes(parse(html || ''));

  return {
    title,
    description,
    hasViewport: /width\s*=\s*device-width/i.test(viewport),
    generator,
    technology: detectTechnology(html, generator),
    h1,
    telLinks: telLinks.length,
    phoneInText,
    mailLinks: mailLinks.length,
    contactForms: forms.length,
    contactLinks: contactLinks.length,
    imagesTotal: images.length,
    imagesWithoutAlt,
    copyrightYear,
    copyrightOld: copyrightYear !== null && copyrightYear <= now.getFullYear() - 2,
    schemaTypes: types,
    hasLocalSchema: types.some((t) => LOCAL_TYPES.test(t)),
    // A short sample of the visible text for the AI reviewer: what a visitor reads first.
    textSample: bodyText.slice(0, 1500),
    wordCount: bodyText ? bodyText.split(' ').length : 0,
  };
};
