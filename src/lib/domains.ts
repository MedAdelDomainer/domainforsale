import domainsRaw from '../data/domains.json';
import collectionsRaw from '../data/collections.json';
import bundlesRaw from '../data/bundles.json';
import site from '../data/site.json';

export type Links = Partial<Record<'afternic' | 'sedo' | 'atom' | 'dynadot' | 'godaddy', boolean | string>>;

export interface Domain {
  name: string;
  status: 'available' | 'sold' | 'hidden';
  featured?: boolean;
  priceMode: 'bin' | 'offer';
  price: number | null;
  minOffer?: number | null;
  tags: string[];
  tagline: string;
  meaning?: string;
  description: string[];
  useCases?: string[];
  links?: Links;
  lang?: string;
  added: string;
}

export interface Collection { slug: string; title: string; h1: string; intro: string; description: string; }
export interface Bundle { name: string; slug: string; domains: string[]; priceMode: 'bin' | 'offer'; price: number | null; tagline: string; description: string[]; added: string; }

export const slugify = (name: string) => name.toLowerCase().replace(/\./g, '-').replace(/[^a-z0-9-]/g, '');
export const tld = (name: string) => name.slice(name.indexOf('.'));
export const sld = (name: string) => name.slice(0, name.indexOf('.'));
export const letters = (name: string) => sld(name).replace(/-/g, '').length;
export const domainUrl = (d: Domain) => `/domains/${slugify(d.name)}/`;

const all = domainsRaw as Domain[];
export const allDomains = all.filter((d) => d.status !== 'hidden');
export const availableDomains = all.filter((d) => d.status === 'available');
export const soldDomains = all.filter((d) => d.status === 'sold');
export const findDomain = (name: string) => all.find((d) => d.name.toLowerCase() === name.toLowerCase());

export const collections = collectionsRaw as Collection[];
export const bundles = (bundlesRaw as Bundle[]);

export function collectionMeta(slug: string): Collection {
  const c = collections.find((x) => x.slug === slug);
  if (c) return c;
  const title = slug.replace(/-/g, ' ').replace(/\b\w/g, (m) => m.toUpperCase());
  return { slug, title: `${title} domains`, h1: `${title} domain names for sale`, intro: '', description: `${title} domain names for sale at ${site.name}.` };
}

/** Every tag used by at least one visible domain, ordered as in collections.json */
export function usedCollections(): Collection[] {
  const used = new Set(availableDomains.flatMap((d) => d.tags));
  const ordered = collections.filter((c) => used.has(c.slug));
  const extra = [...used].filter((t) => !collections.some((c) => c.slug === t)).map(collectionMeta);
  return [...ordered, ...extra];
}

export const fmtPrice = (n: number) => `$${n.toLocaleString('en-US')}`;

export function priceLabel(d: { priceMode: string; price: number | null; minOffer?: number | null }) {
  if (d.priceMode === 'bin' && d.price) return fmtPrice(d.price);
  if (d.minOffer) return `Offers from ${fmtPrice(d.minOffer)}`;
  return 'Make an offer';
}

const MARKET_NAMES: Record<string, string> = { afternic: 'Afternic', sedo: 'Sedo', atom: 'Atom', dynadot: 'Dynadot', godaddy: 'GoDaddy' };

/** Marketplace links. Afternic is on by default; `true` builds the standard URL, a string is used as-is, `false` disables. */
export function marketLinks(d: Domain): { key: string; label: string; url: string }[] {
  const n = d.name.toLowerCase();
  const links: Links = { afternic: true, ...(d.links || {}) };
  const build: Record<string, string> = {
    afternic: `https://www.afternic.com/domain/${n}`,
    sedo: `https://sedo.com/search/details/?domain=${n}`,
    godaddy: `https://www.godaddy.com/domainsearch/find?domainToCheck=${n}`,
    ...(tld(d.name).toLowerCase() === '.com' ? { atom: `https://www.atom.com/name/${sld(d.name)}` } : {}),
  };
  const out: { key: string; label: string; url: string }[] = [];
  for (const [key, val] of Object.entries(links)) {
    if (!val) continue;
    const url = typeof val === 'string' ? val : build[key];
    if (url) out.push({ key, label: MARKET_NAMES[key] || key, url });
  }
  return out;
}

export function relatedDomains(d: Domain, max = 4): Domain[] {
  return availableDomains
    .filter((x) => x.name !== d.name)
    .map((x) => ({ x, score: x.tags.filter((t) => d.tags.includes(t)).length }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score || a.x.name.localeCompare(b.x.name))
    .slice(0, max)
    .map((r) => r.x);
}
