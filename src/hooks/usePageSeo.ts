import { useEffect } from 'react';
import seoManifest from '../data/seoManifest.json';
import { ASSETS, SITE_NAME, SITE_URL } from '../data/siteConfig';

export interface SeoFaqItem {
  question: string;
  answer: string;
}

export interface SeoOverride {
  path: string;
  title?: string;
  description?: string;
  faqs?: SeoFaqItem[];
  extraSchema?: Record<string, unknown>[];
  noindex?: boolean;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector(selector) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) el.setAttribute('hreflang', hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function usePageSeo({ path, title, description, faqs, extraSchema, noindex }: SeoOverride) {
  useEffect(() => {
    const normalized = path === '/' ? '/' : path.replace(/\/+$/, '');
    const entry = seoManifest.find((r) => r.path === normalized);

    const finalTitle = title ?? entry?.title ?? `${SITE_NAME} – POP717`;
    const finalDescription =
      description ??
      entry?.description ??
      'POP717 app download, login, register, gift codes, wallet steps, live casino games, and agent rewards.';
    const canonical = `${SITE_URL}${normalized === '/' ? '/' : normalized}`;
    const ogType = entry?.ogType ?? 'website';
    const ogImage = `${SITE_URL}${(entry as { ogImage?: string } | undefined)?.ogImage ?? ASSETS.logo}`;
    const ogImageAlt = (entry as { ogImageAlt?: string } | undefined)?.ogImageAlt ?? `${finalTitle}`;
    const robotsValue = noindex
      ? 'noindex, follow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

    document.title = finalTitle;
    upsertMeta('name', 'description', finalDescription);
    upsertMeta('name', 'robots', robotsValue);
    upsertMeta('name', 'googlebot', robotsValue);

    upsertLink('canonical', canonical);
    upsertLink('alternate', canonical, 'en-IN');
    upsertLink('alternate', canonical, 'x-default');

    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:site_name', SITE_NAME);
    upsertMeta('property', 'og:title', finalTitle);
    upsertMeta('property', 'og:description', finalDescription);
    upsertMeta('property', 'og:url', canonical);
    upsertMeta('property', 'og:image', ogImage);
    upsertMeta('property', 'og:image:alt', ogImageAlt);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', finalTitle);
    upsertMeta('name', 'twitter:description', finalDescription);
    upsertMeta('name', 'twitter:image', ogImage);
    upsertMeta('name', 'twitter:image:alt', ogImageAlt);

    const existing = document.getElementById('dynamic-route-jsonld');
    if (existing) existing.remove();

    const graph: Record<string, unknown>[] = [];

    if (entry?.breadcrumbs && entry.breadcrumbs.length > 0) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: entry.breadcrumbs.map((b, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: b.name,
          item: `${SITE_URL}${b.path === '/' ? '/' : b.path}`,
        })),
      });
    }

    if (faqs && faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.answer,
          },
        })),
      });
    }

    if (extraSchema && extraSchema.length > 0) {
      graph.push(...extraSchema);
    }

    if (graph.length > 0) {
      const script = document.createElement('script');
      script.id = 'dynamic-route-jsonld';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': graph,
      });
      document.head.appendChild(script);
    }
  }, [path, title, description, faqs, extraSchema, noindex]);
}
