import { LANGUAGES, Language, SITE_URL, languageOf, localePath, stripLanguage } from './routes';

// One description of a page's <head>, shared by the build-time prerender
// (scripts/prerender.mjs) and the client (usePageMeta) so both always agree.

export const BASE_TITLE = 'Nicolás Barceló | AI & Software Engineer';
export const BASE_DESCRIPTION =
  'AI & Software Engineer with 27+ years of experience. I build AI solutions that read documents, understand what they say and act on it.';

export const BASE_IMAGE = '/og-image-v4.png';

/** What a view declares about itself. */
export interface PageMeta {
  title?: string;
  description?: string;
  /** Picture for link previews, as a path in public/. */
  image?: string;
  /** ISO date; set by articles only. */
  published?: string;
  /** Keep the page out of search indexes (e.g. the 404 view). */
  noindex?: boolean;
}

export interface ResolvedMeta {
  language: Language;
  title: string;
  /** The page's own title, without the site's name. */
  headline: string;
  description: string;
  /** Absolute URL. */
  image: string;
  type: 'website' | 'article';
  published?: string;
  canonical: string;
  /** hreflang pairs; empty for pages kept out of the index. */
  alternates: { hreflang: string; href: string }[];
  noindex: boolean;
}

// Search results and link previews show about 160 characters. A longer text is cut
// after a whole sentence: the first one always goes, whatever its length.
function firstSentences(text: string, limit = 160): string {
  const [first, ...rest] = text.replace(/([.!?])\s+(?=\p{Lu})/gu, '$1\n').split('\n');
  let out = first;
  for (const sentence of rest) {
    if (out.length + 1 + sentence.length > limit) break;
    out += ` ${sentence}`;
  }
  return out;
}

export function resolveMeta(pathname: string, meta: PageMeta): ResolvedMeta {
  const language = languageOf(pathname);
  // Language-neutral path without a trailing slash ('/' stays '/').
  const neutral = stripLanguage(pathname).replace(/(.)\/+$/, '$1');
  const url = (lang: Language) => `${SITE_URL}${localePath(neutral, lang)}`;
  const noindex = meta.noindex ?? false;

  return {
    language,
    headline: meta.title ?? BASE_TITLE,
    title: meta.title ? `${meta.title} — Nicolás Barceló` : BASE_TITLE,
    description: firstSentences(meta.description ?? BASE_DESCRIPTION),
    image: `${SITE_URL}${meta.image ?? BASE_IMAGE}`,
    type: meta.published ? 'article' : 'website',
    published: meta.published,
    canonical: url(language),
    alternates: noindex
      ? []
      : [...LANGUAGES.map(lang => ({ hreflang: lang, href: url(lang) })), { hreflang: 'x-default', href: url('en') }],
    noindex,
  };
}
