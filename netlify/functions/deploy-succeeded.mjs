// Runs by itself after each successful Netlify deploy (the file name is the
// trigger). Tells IndexNow (Bing and others) which pages changed recently.
// The key is public by design: IndexNow checks it against /<key>.txt.
const HOST = 'fieldvisiongroup.com';
const KEY = '419eced1facc895ea5eb7805a8adb333';
const WINDOW_MS = 3 * 24 * 60 * 60 * 1000;

export const handler = async (event) => {
  const { payload } = JSON.parse(event.body || '{}');
  if (payload?.context !== 'production') return { statusCode: 200, body: 'Not production, skipped' };

  const res = await fetch(`https://${HOST}/sitemap-0.xml`);
  if (!res.ok) throw new Error(`Sitemap returned ${res.status}`);
  const xml = await res.text();

  const since = Date.now() - WINDOW_MS;
  const urlList = [...xml.matchAll(/<url>(.*?)<\/url>/gs)]
    .map(([, url]) => ({ loc: url.match(/<loc>(.*?)<\/loc>/)?.[1], lastmod: url.match(/<lastmod>(.*?)<\/lastmod>/)?.[1] }))
    .filter(({ loc, lastmod }) => loc && lastmod && Date.parse(lastmod) >= since)
    .map(({ loc }) => loc);
  if (!urlList.length) return { statusCode: 200, body: 'No changed pages' };

  const ping = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
  });
  console.log(`IndexNow: ${ping.status} for ${urlList.length} pages`);
  return { statusCode: 200, body: `IndexNow ${ping.status}` };
};
