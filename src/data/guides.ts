import { getCollection } from 'astro:content';
import { collectionFor, otherLangs, slugs, type Lang, type OtherLang } from './i18n';

// Published guides of one translated language, keyed by English id.
export async function publishedIn(lang: OtherLang) {
  const items = await getCollection(collectionFor[lang], ({ data }) => !data.draft);
  return new Map(items.map((g) => [g.data.en, g]));
}

// URLs of one guide in every language where it is published (for hreflang and the switcher).
export async function alternatesFor(enId: string, enPublished = true): Promise<Partial<Record<Lang, string>>> {
  const out: Partial<Record<Lang, string>> = enPublished ? { en: `/${enId}/` } : {};
  for (const l of otherLangs) {
    if ((await publishedIn(l)).has(enId)) out[l] = `/${l}/${slugs[l][enId]}/`;
  }
  return out;
}

export const homeAlternates: Record<Lang, string> = { en: '/', es: '/es/', fr: '/fr/', pt: '/pt/' };
