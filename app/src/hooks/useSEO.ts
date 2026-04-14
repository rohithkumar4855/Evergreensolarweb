import { useEffect } from 'react';
import { DEFAULT_SEO_KEYWORDS } from '../lib/seo';

const SITE_URL = 'https://evergreensolarsystems.com';
const DEFAULT_IMAGE = `${SITE_URL}/solar_logo.png`;

type SEOOptions = {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
  keywords?: string[];
};

function upsertMeta(selector: string, attrs: Record<string, string>) {
  let element = document.head.querySelector(selector) as HTMLMetaElement | null;

  if (!element) {
    element = document.createElement('meta');
    Object.entries(attrs).forEach(([key, value]) => {
      element?.setAttribute(key, value);
    });
    document.head.appendChild(element);
    return;
  }

  Object.entries(attrs).forEach(([key, value]) => {
    element?.setAttribute(key, value);
  });
}

function upsertCanonical(href: string) {
  let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;

  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }

  canonical.setAttribute('href', href);
}

export function useSEO({ title, description, path, image, noIndex = false, keywords }: SEOOptions) {
  useEffect(() => {
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    const canonicalUrl = `${SITE_URL}${normalizedPath === '/' ? '' : normalizedPath}`;
    const ogImage = image || DEFAULT_IMAGE;
    const mergedKeywords = Array.from(new Set([...(keywords || []), ...DEFAULT_SEO_KEYWORDS]));

    document.title = title;

    upsertMeta('meta[name="description"]', {
      name: 'description',
      content: description,
    });

    upsertMeta('meta[name="robots"]', {
      name: 'robots',
      content: noIndex ? 'noindex, nofollow' : 'index, follow',
    });

    upsertMeta('meta[name="keywords"]', {
      name: 'keywords',
      content: mergedKeywords.join(', '),
    });

    upsertMeta('meta[property="og:title"]', {
      property: 'og:title',
      content: title,
    });

    upsertMeta('meta[property="og:description"]', {
      property: 'og:description',
      content: description,
    });

    upsertMeta('meta[property="og:url"]', {
      property: 'og:url',
      content: canonicalUrl,
    });

    upsertMeta('meta[property="og:image"]', {
      property: 'og:image',
      content: ogImage,
    });

    upsertMeta('meta[name="twitter:title"]', {
      name: 'twitter:title',
      content: title,
    });

    upsertMeta('meta[name="twitter:description"]', {
      name: 'twitter:description',
      content: description,
    });

    upsertMeta('meta[name="twitter:image"]', {
      name: 'twitter:image',
      content: ogImage,
    });

    upsertCanonical(canonicalUrl);
  }, [title, description, path, image, noIndex, keywords]);
}
