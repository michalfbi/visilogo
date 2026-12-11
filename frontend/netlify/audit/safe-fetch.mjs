import { lookup } from 'node:dns/promises';
import net from 'node:net';

/*
 * The audit fetches addresses typed in by strangers, so every hop is checked:
 * only http/https on the standard ports, only public IP addresses, at most 5 redirects,
 * at most 2 MB of body, 10 seconds in total.
 */
const MAX_BYTES = 2 * 1024 * 1024;
const TIMEOUT_MS = 10000;
const MAX_REDIRECTS = 5;
export const USER_AGENT = 'Mozilla/5.0 (compatible; VisiLogoAudyt/1.0; +https://visilogo.com/audyt-strony)';

export class UnsafeUrlError extends Error {}

/* Turns what a visitor typed ("firma.pl", "www.firma.pl/", "https://firma.pl") into a URL, or throws. */
export const normalizeUrl = (raw) => {
  let value = String(raw || '').trim();
  if (!value || value.length > 300) throw new UnsafeUrlError('Wpisz adres strony.');
  if (!/^https?:\/\//i.test(value)) value = `https://${value}`;
  let url;
  try {
    url = new URL(value);
  } catch (error) {
    throw new UnsafeUrlError('To nie wygląda na adres strony.');
  }
  if (!['http:', 'https:'].includes(url.protocol)) throw new UnsafeUrlError('Obsługujemy tylko adresy http i https.');
  if (url.username || url.password) throw new UnsafeUrlError('Adres nie może zawierać loginu ani hasła.');
  if (url.port && !['80', '443'].includes(url.port)) throw new UnsafeUrlError('Obsługujemy tylko standardowe porty.');
  const host = url.hostname.toLowerCase();
  if (!host.includes('.') || host.endsWith('.local') || host.endsWith('.internal') || host === 'localhost') {
    throw new UnsafeUrlError('To nie wygląda na publiczny adres strony.');
  }
  if (net.isIP(host)) throw new UnsafeUrlError('Wpisz adres z nazwą domeny, nie numer IP.');
  url.hash = '';
  return url;
};

const PRIVATE_V4 = [
  ['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8], ['169.254.0.0', 16],
  ['172.16.0.0', 12], ['192.0.0.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15], ['224.0.0.0', 3],
];
const v4ToInt = (ip) => ip.split('.').reduce((acc, part) => (acc << 8) + Number(part), 0) >>> 0;

export const isPublicIp = (ip) => {
  if (net.isIPv4(ip)) {
    const value = v4ToInt(ip);
    return !PRIVATE_V4.some(([base, bits]) => {
      const mask = bits === 0 ? 0 : (~0 << (32 - bits)) >>> 0;
      return (value & mask) === (v4ToInt(base) & mask);
    });
  }
  if (net.isIPv6(ip)) {
    const lower = ip.toLowerCase();
    if (lower === '::' || lower === '::1') return false;
    if (lower.startsWith('::ffff:')) return isPublicIp(lower.slice(7));
    return !/^(fc|fd|fe8|fe9|fea|feb|ff)/.test(lower);
  }
  return false;
};

const assertPublicHost = async (hostname) => {
  let addresses;
  try {
    addresses = await lookup(hostname, { all: true });
  } catch (error) {
    throw new UnsafeUrlError('Nie znaleźliśmy takiej domeny. Sprawdź, czy adres jest poprawny.');
  }
  if (!addresses.length || !addresses.every((a) => isPublicIp(a.address))) {
    throw new UnsafeUrlError('Ten adres nie prowadzi do publicznej strony.');
  }
};

/*
 * Fetches a page's HTML. Resolves to { ok, status, finalUrl, html, redirectedToHttps, ms } and never throws
 * for network problems (those come back as ok: false with `error`), only for unsafe addresses.
 */
export const fetchPage = async (startUrl, { fetchImpl = fetch, resolveHost = assertPublicHost } = {}) => {
  const started = Date.now();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  let url = new URL(startUrl);
  try {
    for (let hop = 0; hop <= MAX_REDIRECTS; hop += 1) {
      normalizeUrl(url.href);
      await resolveHost(url.hostname);
      const response = await fetchImpl(url.href, {
        redirect: 'manual',
        signal: controller.signal,
        headers: { 'user-agent': USER_AGENT, accept: 'text/html,application/xhtml+xml', 'accept-language': 'pl,en;q=0.5' },
      });
      if (response.status >= 300 && response.status < 400 && response.headers.get('location')) {
        url = new URL(response.headers.get('location'), url);
        continue;
      }
      const html = await readLimited(response);
      return { ok: response.ok, status: response.status, finalUrl: url.href, html, ms: Date.now() - started };
    }
    return { ok: false, status: 0, finalUrl: url.href, html: '', error: 'too_many_redirects', ms: Date.now() - started };
  } catch (error) {
    if (error instanceof UnsafeUrlError) throw error;
    return { ok: false, status: 0, finalUrl: url.href, html: '', error: error.name === 'AbortError' ? 'timeout' : 'network', ms: Date.now() - started };
  } finally {
    clearTimeout(timer);
  }
};

const readLimited = async (response) => {
  if (!response.body) return '';
  const reader = response.body.getReader();
  const chunks = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    chunks.push(value);
    if (size >= MAX_BYTES) {
      await reader.cancel();
      break;
    }
  }
  return new TextDecoder('utf-8', { fatal: false }).decode(Buffer.concat(chunks.map((c) => Buffer.from(c))));
};
