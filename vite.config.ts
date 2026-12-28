import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

interface SeoManifestEntry {
  path: string;
  title: string;
  description: string;
  priority: string;
  changefreq: string;
  ogType: string;
  ogImage?: string;
  ogImageAlt?: string;
  heading: string;
  summary: string;
  breadcrumbs: {name: string; path: string}[];
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const ROUTE_IMAGES: Record<string, {loc: string; title: string}[]> = {
  '/': [
    {loc: '/assets/aistudio/20261228_122803_47bed763.jpg', title: 'POP717 Official Logo'},
    {loc: '/assets/aistudio/pop-home_9b35b437.webp', title: 'POP717 Home Screen'},
    {loc: '/assets/aistudio/pop-game-c-88-diamond_103ff584.webp', title: 'C-88 Diamond Slot on POP717'},
    {loc: '/assets/aistudio/pop-game-wild-koi_cc71bd42.webp', title: 'Wild Koi Game on POP717'},
    {loc: '/assets/aistudio/pop-game-king-777_e5639655.webp', title: 'King-777 Slot on POP717'},
    {loc: '/assets/aistudio/pop-game-gold-panda_c4169c1b.webp', title: 'Gold Panda Slot on POP717'},
  ],
  '/app-download': [
    {loc: '/assets/aistudio/pop-home_9b35b437.webp', title: 'POP717 Official App Install Bar'},
  ],
  '/login': [
    {loc: '/assets/aistudio/pop-home_9b35b437.webp', title: 'POP717 Login Button on Welcome Bar'},
  ],
  '/gift-code': [
    {loc: '/assets/aistudio/pop-menu_b6a82e56.webp', title: 'POP717 Side Menu Gift Code'},
    {loc: '/assets/aistudio/pop-events_e8df49c4.webp', title: 'POP717 Events Bonus Tabs'},
  ],
  '/deposit-withdrawal': [
    {loc: '/assets/aistudio/pop-vip_b6aac72b.webp', title: 'POP717 Mine Deposit and Withdraw Wallet'},
  ],
  '/live-casino': [
    {loc: '/assets/aistudio/pop-game-c-88-diamond_103ff584.webp', title: 'C-88 Diamond Slot'},
    {loc: '/assets/aistudio/pop-game-wild-koi_cc71bd42.webp', title: 'Wild Koi Fishing Game'},
    {loc: '/assets/aistudio/pop-game-king-777_e5639655.webp', title: 'King-777 Royal Slot'},
    {loc: '/assets/aistudio/pop-game-gold-panda_c4169c1b.webp', title: 'Gold Panda Fortune Slot'},
  ],
  '/agent': [
    {loc: '/assets/aistudio/20261228_115324_25c3b7aa.jpg', title: 'POP717 Agent Rewards Program Master Chart'},
    {loc: '/assets/aistudio/20261228_115336_2c2245d6.jpg', title: 'POP717 Daily Salary System Chart'},
    {loc: '/assets/aistudio/20261228_115337_acb44a71.jpg', title: 'POP717 Extra Bonus 10% Agent Banner'},
    {loc: '/assets/aistudio/20261228_115339_72871bf1.jpg', title: 'POP717 Agent Weekly 3-Deposit Reward Chart'},
    {loc: '/assets/aistudio/20261228_115341_c4034d31.jpg', title: 'POP717 Agent Monthly 3-Deposit Reward Chart'},
    {loc: '/assets/aistudio/20261228_115342_2d7f3843.jpg', title: 'POP717 Agent VIP Rewards Chart'},
  ],
};

function buildSitemapXml(siteUrl: string, routes: SeoManifestEntry[], lastmod: string): string {
  const urlEntries = routes.map((r) => {
    const loc = `${siteUrl}${r.path === '/' ? '/' : r.path}`;
    const imgs = ROUTE_IMAGES[r.path] ?? [];
    const imgTags = imgs
      .map(
        (img) =>
          `\n    <image:image><image:loc>${siteUrl}${img.loc}</image:loc><image:title>${escapeHtml(
            img.title
          )}</image:title></image:image>`
      )
      .join('');
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority}</priority>${imgTags}\n  </url>`;
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...urlEntries,
    '</urlset>',
    '',
  ].join('\n');
}

const IMAGE_META: Record<string, {type: string; width: string; height: string}> = {
  '/assets/aistudio/20261228_122803_47bed763.jpg': {type: 'image/jpeg', width: '640', height: '640'},
  '/assets/aistudio/pop-home_9b35b437.webp': {type: 'image/webp', width: '501', height: '968'},
  '/assets/aistudio/pop-menu_b6a82e56.webp': {type: 'image/webp', width: '501', height: '968'},
  '/assets/aistudio/pop-vip_b6aac72b.webp': {type: 'image/webp', width: '501', height: '968'},
  '/assets/aistudio/pop-events_e8df49c4.webp': {type: 'image/webp', width: '501', height: '968'},
  '/assets/aistudio/pop-game-c-88-diamond_103ff584.webp': {type: 'image/webp', width: '450', height: '600'},
  '/assets/aistudio/pop-game-wild-koi_cc71bd42.webp': {type: 'image/webp', width: '450', height: '600'},
  '/assets/aistudio/pop-game-king-777_e5639655.webp': {type: 'image/webp', width: '450', height: '600'},
  '/assets/aistudio/pop-game-gold-panda_c4169c1b.webp': {type: 'image/webp', width: '450', height: '600'},
  '/assets/aistudio/20261228_115324_25c3b7aa.jpg': {type: 'image/jpeg', width: '960', height: '1280'},
  '/assets/aistudio/20261228_115336_2c2245d6.jpg': {type: 'image/jpeg', width: '921', height: '1280'},
  '/assets/aistudio/20261228_115337_acb44a71.jpg': {type: 'image/jpeg', width: '1280', height: '768'},
  '/assets/aistudio/20261228_115339_72871bf1.jpg': {type: 'image/jpeg', width: '953', height: '1280'},
  '/assets/aistudio/20261228_115341_c4034d31.jpg': {type: 'image/jpeg', width: '953', height: '1280'},
  '/assets/aistudio/20261228_115342_2d7f3843.jpg': {type: 'image/jpeg', width: '1105', height: '1280'},
};

const BLOG_PUBLISH_DATES: Record<string, string> = {
  '/blog/colour-trading-vs-casino-apps': '2026-12-20',
  '/blog/pop717-agent-daily-salary-explained': '2026-12-22',
  '/blog/spot-fake-pop717-gift-code-and-apk-sites': '2026-12-24',
  '/blog/understanding-play-through-before-withdrawing': '2026-12-26',
  '/blog/pop717-hindi-english-interface-tour': '2026-12-27',
};

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Pre-renders one static HTML entry per SEO route with tailored title,
      // meta description, canonical, hreflang, per-route OpenGraph/Twitter image,
      // WebPage + BreadcrumbList + Article/SoftwareApplication JSON-LD, and rich
      // crawlable <noscript> internal link graph across all 21 POP717 pages.
      {
        name: 'prerender-seo-routes',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const siteUrl = 'https://pop717game.cv';
          const today = '2026-12-28';
          const defaultImg = '/assets/aistudio/20261228_122803_47bed763.jpg';
          const distDir = path.resolve(__dirname, 'dist');
          const publicDir = path.resolve(__dirname, 'public');
          const baseHtmlPath = path.join(distDir, 'index.html');
          const manifestPath = path.resolve(__dirname, 'src/data/seoManifest.json');

          if (!fs.existsSync(baseHtmlPath) || !fs.existsSync(manifestPath)) {
            return;
          }

          const template = fs.readFileSync(baseHtmlPath, 'utf-8');
          const routes = JSON.parse(fs.readFileSync(manifestPath, 'utf-8')) as SeoManifestEntry[];

          // Full internal link nav rendered inside static <noscript> so crawlers discover every route on pass 1
          const allLinksHtml = routes
            .map(
              (r) =>
                `<a href="${r.path}" style="margin-right:12px;display:inline-block">${escapeHtml(
                  r.breadcrumbs[r.breadcrumbs.length - 1]?.name ?? r.heading
                )}</a>`
            )
            .join('');

          for (const route of routes) {
            const canonical = `${siteUrl}${route.path === '/' ? '/' : route.path}`;
            const safeTitle = escapeHtml(route.title);
            const safeDesc = escapeHtml(route.description);
            const safeHeading = escapeHtml(route.heading);
            const safeSummary = escapeHtml(route.summary);
            const ogImgPath = route.ogImage ?? defaultImg;
            const ogImgUrl = `${siteUrl}${ogImgPath}`;
            const ogImgAlt = escapeHtml(route.ogImageAlt ?? `${route.heading} – POP717`);
            const ogImgMeta = IMAGE_META[ogImgPath] ?? IMAGE_META[defaultImg];
            const datePublished = BLOG_PUBLISH_DATES[route.path] ?? today;

            const graph: Record<string, unknown>[] = [
              {
                '@type': 'WebPage',
                '@id': `${canonical}#webpage`,
                url: canonical,
                name: route.title,
                description: route.description,
                inLanguage: 'en-IN',
                datePublished,
                dateModified: today,
                isPartOf: {'@id': `${siteUrl}/#website`},
                primaryImageOfPage: {
                  '@type': 'ImageObject',
                  url: ogImgUrl,
                },
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: route.breadcrumbs.map((b, idx) => ({
                  '@type': 'ListItem',
                  position: idx + 1,
                  name: b.name,
                  item: `${siteUrl}${b.path === '/' ? '/' : b.path}`,
                })),
              },
            ];

            if (route.path === '/') {
              graph.push({
                '@type': 'SoftwareApplication',
                name: 'POP717',
                alternateName: 'Pop 717',
                applicationCategory: 'GameApplication',
                operatingSystem: 'Android, iOS (Web App), Web',
                inLanguage: ['en-IN', 'hi-IN'],
                url: `${siteUrl}/app-download`,
                image: ogImgUrl,
                offers: {
                  '@type': 'Offer',
                  price: '0',
                  priceCurrency: 'INR',
                },
                description: route.description,
              });
            } else if (route.ogType === 'article') {
              graph.push({
                '@type': 'Article',
                headline: route.heading,
                description: route.description,
                image: [ogImgUrl],
                datePublished,
                dateModified: today,
                inLanguage: 'en-IN',
                mainEntityOfPage: {'@id': `${canonical}#webpage`},
                author: {
                  '@type': 'Organization',
                  name: 'POP717 Hub',
                  url: `${siteUrl}/`,
                },
                publisher: {
                  '@id': `${siteUrl}/#organization`,
                },
              });
            }

            const headInjection = `<script id="prerendered-route-jsonld" type="application/ld+json">${JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': graph,
            })}</script>`;

            const crumbsHtml = route.breadcrumbs
              .map((b, idx) =>
                idx === route.breadcrumbs.length - 1
                  ? `<span>${escapeHtml(b.name)}</span>`
                  : `<a href="${b.path}">${escapeHtml(b.name)}</a> &rsaquo; `
              )
              .join('');

            const noscriptHtml = `<noscript><main style="max-width:860px;margin:40px auto;padding:0 20px;font-family:system-ui,sans-serif;line-height:1.65;color:#0f172a"><nav aria-label="Breadcrumb" style="font-size:13px;margin-bottom:16px">${crumbsHtml}</nav><h1>${safeHeading}</h1><p>${safeSummary}</p><hr style="margin:24px 0;border:none;border-top:1px solid #cbd5e1"/><nav aria-label="All POP717 pages" style="font-size:14px">${allLinksHtml}</nav></main></noscript>`;

            let html = template
              .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
              .replace(
                /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
                `<meta name="description" content="${safeDesc}" />`
              )
              .replace(
                /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/>/,
                `<link rel="canonical" href="${canonical}" />`
              )
              .replace(
                /<link\s+rel="alternate"\s+hreflang="en-IN"\s+href="[\s\S]*?"\s*\/>/,
                `<link rel="alternate" hreflang="en-IN" href="${canonical}" />`
              )
              .replace(
                /<link\s+rel="alternate"\s+hreflang="x-default"\s+href="[\s\S]*?"\s*\/>/,
                `<link rel="alternate" hreflang="x-default" href="${canonical}" />`
              )
              .replace(
                /<meta\s+property="og:type"\s+content="[\s\S]*?"\s*\/>/,
                `<meta property="og:type" content="${route.ogType}" />`
              )
              .replace(
                /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/,
                `<meta property="og:title" content="${safeTitle}" />`
              )
              .replace(
                /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
                `<meta property="og:description" content="${safeDesc}" />`
              )
              .replace(
                /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/>/,
                `<meta property="og:url" content="${canonical}" />`
              )
              .replace(
                /<meta\s+property="og:image"\s+content="[\s\S]*?"\s*\/>/,
                `<meta property="og:image" content="${ogImgUrl}" />`
              )
              .replace(
                /<meta\s+property="og:image:type"\s+content="[\s\S]*?"\s*\/>/,
                `<meta property="og:image:type" content="${ogImgMeta.type}" />`
              )
              .replace(
                /<meta\s+property="og:image:width"\s+content="[\s\S]*?"\s*\/>/,
                `<meta property="og:image:width" content="${ogImgMeta.width}" />`
              )
              .replace(
                /<meta\s+property="og:image:height"\s+content="[\s\S]*?"\s*\/>/,
                `<meta property="og:image:height" content="${ogImgMeta.height}" />`
              )
              .replace(
                /<meta\s+property="og:image:alt"\s+content="[\s\S]*?"\s*\/>/,
                `<meta property="og:image:alt" content="${ogImgAlt}" />`
              )
              .replace(
                /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/>/,
                `<meta name="twitter:title" content="${safeTitle}" />`
              )
              .replace(
                /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
                `<meta name="twitter:description" content="${safeDesc}" />`
              )
              .replace(
                /<meta\s+name="twitter:image"\s+content="[\s\S]*?"\s*\/>/,
                `<meta name="twitter:image" content="${ogImgUrl}" />`
              )
              .replace(
                /<meta\s+name="twitter:image:alt"\s+content="[\s\S]*?"\s*\/>/,
                `<meta name="twitter:image:alt" content="${ogImgAlt}" />`
              )
              .replace('<!--ROUTE_SEO_HEAD-->', headInjection)
              .replace('<!--ROUTE_NOSCRIPT-->', noscriptHtml);

            if (route.path === '/') {
              fs.writeFileSync(baseHtmlPath, html, 'utf-8');
            } else {
              const targetDir = path.join(distDir, route.path.replace(/^\/+/, ''));
              fs.mkdirSync(targetDir, {recursive: true});
              fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf-8');
            }
          }

          // Write clean 404.html fallback for unknown routes on Vercel / static hosts
          // (no canonical/hreflang/og:url pointing back to the homepage).
          const notFoundHtml = template
            .replace(/<title>[\s\S]*?<\/title>/, '<title>Page Not Found – POP717 Hub</title>')
            .replace(
              /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
              '<meta name="description" content="The requested page could not be found on pop717game.cv." />'
            )
            .replace(
              /<meta\s+name="robots"\s+content="[\s\S]*?"\s*\/>/,
              '<meta name="robots" content="noindex, follow" />'
            )
            .replace(
              /<meta\s+name="googlebot"\s+content="[\s\S]*?"\s*\/>/,
              '<meta name="googlebot" content="noindex, follow" />'
            )
            .replace(/\s*<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/>/, '')
            .replace(/\s*<link\s+rel="alternate"\s+hreflang="en-IN"\s+href="[\s\S]*?"\s*\/>/, '')
            .replace(/\s*<link\s+rel="alternate"\s+hreflang="x-default"\s+href="[\s\S]*?"\s*\/>/, '')
            .replace(/\s*<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/>/, '')
            .replace('<!--ROUTE_SEO_HEAD-->', '')
            .replace(
              '<!--ROUTE_NOSCRIPT-->',
              `<noscript><main style="max-width:720px;margin:48px auto;padding:0 20px;font-family:system-ui,sans-serif"><h1>Page not found</h1><p>Return to <a href="/">POP717 Home</a>.</p></main></noscript>`
            );
          fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');

          // Regenerate both dist/sitemap.xml and public/sitemap.xml with Google Image Sitemap tags
          const sitemapXml = buildSitemapXml(siteUrl, routes, today);
          fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
          if (fs.existsSync(publicDir)) {
            fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf-8');
          }
        },
      },
    ],
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react', 'react-router-dom'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
