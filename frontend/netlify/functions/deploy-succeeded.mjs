/*
 * IndexNow: after every successful production deploy, tell Bing, Yandex, Seznam and others
 * which addresses exist, so they recrawl them within hours instead of weeks.
 * Netlify runs a function named "deploy-succeeded" by itself after each deploy.
 * Google does not use IndexNow; for Google the sitemap is submitted in Search Console.
 * The key is public by design: it is also served at https://visilogo.com/f00c7b7001b9fc025c56d93f30d5a94c.txt.
 */
const SITE = 'https://visilogo.com';
const KEY = 'f00c7b7001b9fc025c56d93f30d5a94c';

export default async (req) => {
  let deploy = {};
  try {
    deploy = (await req.json()).payload || {};
  } catch {
    // no body: treat as a manual call
  }
  if (deploy.context && deploy.context !== 'production') return new Response('skipped: not production');

  const xml = await (await fetch(`${SITE}/sitemap.xml`, { headers: { 'cache-control': 'no-cache' } })).text();
  const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (!urlList.length) return new Response('no urls in sitemap', { status: 500 });

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'content-type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: 'visilogo.com', key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
  });
  console.log(`IndexNow: ${urlList.length} urls, status ${res.status}`);
  return new Response(`IndexNow ${res.status}`);
};
