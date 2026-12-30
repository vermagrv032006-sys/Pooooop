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

function removeMeta(attr: 'name' | 'property', key: string) {
  document.head.querySelector(`meta[${attr}="${key}"]`)?.remove();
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

const IMAGE_META: Record<string, { type: string; width: string; height: string }> = {
  '/assets/aistudio/20261228_122803_47bed763.jpg': { type: 'image/jpeg', width: '640', height: '640' },
  '/assets/aistudio/pop-home_9b35b437.webp': { type: 'image/webp', width: '501', height: '968' },
  '/assets/aistudio/pop-menu_b6a82e56.webp': { type: 'image/webp', width: '501', height: '968' },
  '/assets/aistudio/pop-vip_b6aac72b.webp': { type: 'image/webp', width: '501', height: '968' },
  '/assets/aistudio/pop-events_e8df49c4.webp': { type: 'image/webp', width: '501', height: '968' },
  '/assets/aistudio/pop-game-c-88-diamond_103ff584.webp': { type: 'image/webp', width: '450', height: '600' },
  '/assets/aistudio/pop-game-wild-koi_cc71bd42.webp': { type: 'image/webp', width: '450', height: '600' },
  '/assets/aistudio/pop-game-king-777_e5639655.webp': { type: 'image/webp', width: '450', height: '600' },
  '/assets/aistudio/pop-game-gold-panda_c4169c1b.webp': { type: 'image/webp', width: '450', height: '600' },
  '/assets/aistudio/20261228_115324_25c3b7aa.jpg': { type: 'image/jpeg', width: '960', height: '1280' },
  '/assets/aistudio/20261228_115336_2c2245d6.jpg': { type: 'image/jpeg', width: '921', height: '1280' },
  '/assets/aistudio/20261228_115337_acb44a71.jpg': { type: 'image/jpeg', width: '1280', height: '768' },
  '/assets/aistudio/20261228_115339_72871bf1.jpg': { type: 'image/jpeg', width: '953', height: '1280' },
  '/assets/aistudio/20261228_115341_c4034d31.jpg': { type: 'image/jpeg', width: '953', height: '1280' },
  '/assets/aistudio/20261228_115342_2d7f3843.jpg': { type: 'image/jpeg', width: '1105', height: '1280' },
};

export function usePageSeo({ path, title, description, faqs, extraSchema, noindex }: SeoOverride) {
  useEffect(() => {
    const normalized = path === '/' ? '/' : path.replace(/\/+$/, '');
    const entry = seoManifest.find((r) => r.path === normalized);

    const finalTitle = title ?? entry?.title ?? `${SITE_NAME} – POP717`;
    const finalDescription =
      description ??
      entry?.description ??
      'POP717 (Pop 717) app download, login, register, gift codes, colour trading, wallet steps, 2,785+ games, and agent rewards.';
    const canonical = `${SITE_URL}${normalized === '/' ? '/' : normalized}`;
    const ogType = entry?.ogType ?? 'website';
    const ogImagePath = (entry as { ogImage?: string } | undefined)?.ogImage ?? ASSETS.logo;
    const ogImage = `${SITE_URL}${ogImagePath}`;
    const ogImageAlt = (entry as { ogImageAlt?: string } | undefined)?.ogImageAlt ?? `${finalTitle}`;
    const imgMeta = IMAGE_META[ogImagePath];
    const robotsValue = noindex
      ? 'noindex, follow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

    document.title = finalTitle;
    upsertMeta('name', 'description', finalDescription);
    upsertMeta('name', 'robots', robotsValue);
    upsertMeta('name', 'googlebot', robotsValue);

    if (noindex) {
      document.head.querySelector('link[rel="canonical"]')?.remove();
      document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove());
      removeMeta('property', 'og:url');
    } else {
      upsertLink('canonical', canonical);
      upsertLink('alternate', canonical, 'en-IN');
      upsertLink('alternate', canonical, 'x-default');
      upsertMeta('property', 'og:url', canonical);
    }

    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:site_name', SITE_NAME);
    upsertMeta('property', 'og:title', finalTitle);
    upsertMeta('property', 'og:description', finalDescription);
    upsertMeta('property', 'og:image', ogImage);
    upsertMeta('property', 'og:image:alt', ogImageAlt);
    if (imgMeta) {
      upsertMeta('property', 'og:image:type', imgMeta.type);
      upsertMeta('property', 'og:image:width', imgMeta.width);
      upsertMeta('property', 'og:image:height', imgMeta.height);
    } else {
      removeMeta('property', 'og:image:type');
      removeMeta('property', 'og:image:width');
      removeMeta('property', 'og:image:height');
    }

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', finalTitle);
    upsertMeta('name', 'twitter:description', finalDescription);
    upsertMeta('name', 'twitter:image', ogImage);
    upsertMeta('name', 'twitter:image:alt', ogImageAlt);

    // Remove static prerendered route JSON-LD before replacing with the live route graph
    // so hydrated pages never carry duplicate BreadcrumbList / WebPage / SoftwareApplication nodes.
    document.getElementById('prerendered-route-jsonld')?.remove();
    document.getElementById('dynamic-route-jsonld')?.remove();

    if (noindex) return;

    const graph: Record<string, unknown>[] = [
      {
        '@type': 'WebPage',
        '@id': `${canonical}#webpage`,
        url: canonical,
        name: finalTitle,
        description: finalDescription,
        inLanguage: 'en-IN',
        datePublished: '2026-12-28',
        dateModified: '2026-12-28',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: ogImage,
        },
      },
    ];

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

    const script = document.createElement('script');
    script.id = 'dynamic-route-jsonld';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
    document.head.appendChild(script);
  }, [path, title, description, faqs, extraSchema, noindex]);
}
