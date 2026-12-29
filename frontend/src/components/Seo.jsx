import React from 'react';
import { Helmet } from 'react-helmet-async';
import { OG_IMAGE, SITE_NAME, SITE_URL } from '../lib/site';

/*
 * Every head tag a page needs, in one place. index.html carries none of these,
 * so each prerendered page ends up with exactly one title, description and Open Graph set.
 * English pages live under /en and pass lang="en". When a page exists in both languages, both versions
 * pass the same `alternates`, e.g. [['pl', '/test-poczty'], ['en', '/en/email-spam-test']] (hreflang).
 */
const OG_LOCALES = { pl: 'pl_PL', en: 'en_GB' };

const Seo = ({ title, description, path = '/', type = 'website', noindex = false, jsonLd, lang = 'pl', alternates = [], image = OG_IMAGE }) => {
  const url = `${SITE_URL}${path === '/' ? '/' : path}`;
  const blocks = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  return (
    <Helmet>
      <html lang={lang} />
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {alternates.map(([code, to]) => (
        <link key={code} rel="alternate" hrefLang={code} href={`${SITE_URL}${to}`} />
      ))}
      {noindex && <meta name="robots" content="noindex, follow" />}
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content={OG_LOCALES[lang]} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      {blocks.map((block) => (
        <script key={block['@type'] + (block['@id'] || block.name || '')} type="application/ld+json">
          {JSON.stringify(block)}
        </script>
      ))}
    </Helmet>
  );
};

export default Seo;
