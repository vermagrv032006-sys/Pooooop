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

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      // Pre-renders one static HTML entry per SEO route with tailored title,
      // meta description, canonical, OpenGraph, Twitter, BreadcrumbList JSON-LD,
      // and <noscript> summary so every route returns HTTP 200 with crawlable SEO.
      {
        name: 'prerender-seo-routes',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const siteUrl = 'https://pop717game.cv';
          const distDir = path.resolve(__dirname, 'dist');
          const baseHtmlPath = path.join(distDir, 'index.html');
          const manifestPath = path.resolve(__dirname, 'src/data/seoManifest.json');

          if (!fs.existsSync(baseHtmlPath) || !fs.existsSync(manifestPath)) {
            return;
          }

          const template = fs.readFileSync(baseHtmlPath, 'utf-8');
          const routes = JSON.parse(fs.readFileSync(manifestPath, 'utf-8')) as SeoManifestEntry[];

          for (const route of routes) {
            const canonical = `${siteUrl}${route.path === '/' ? '/' : route.path}`;
            const safeTitle = escapeHtml(route.title);
            const safeDesc = escapeHtml(route.description);
            const safeHeading = escapeHtml(route.heading);
            const safeSummary = escapeHtml(route.summary);

            const breadcrumbSchema = {
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              itemListElement: route.breadcrumbs.map((b, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                name: b.name,
                item: `${siteUrl}${b.path === '/' ? '/' : b.path}`,
              })),
            };

            const headInjection = `<script id="prerendered-breadcrumb-jsonld" type="application/ld+json">${JSON.stringify(
              breadcrumbSchema
            )}</script>`;

            const noscriptHtml = `<noscript><main style="max-width:760px;margin:40px auto;padding:0 20px;font-family:sans-serif;line-height:1.6"><h1>${safeHeading}</h1><p>${safeSummary}</p><p><a href="/">POP717 Home</a> | <a href="/app-download">App Download</a> | <a href="/login">Login</a> | <a href="/register">Register</a> | <a href="/gift-code">Gift Code</a> | <a href="/deposit-withdrawal">Deposit &amp; Withdrawal</a> | <a href="/live-casino">Live Casino</a> | <a href="/agent">Agent Program</a> | <a href="/customer-care">Customer Care</a> | <a href="/all-apps">All Apps</a> | <a href="/vivi-win-game-download">Vivi Win Download</a> | <a href="/vivi-win-login-register">Vivi Win Login</a> | <a href="/blog">Blog</a></p></main></noscript>`;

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
                /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/>/,
                `<meta name="twitter:title" content="${safeTitle}" />`
              )
              .replace(
                /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
                `<meta name="twitter:description" content="${safeDesc}" />`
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

          // Write clean 404.html fallback for unknown routes on static hosts
          const notFoundHtml = template
            .replace(/<title>[\s\S]*?<\/title>/, '<title>Page Not Found – POP717 Hub</title>')
            .replace(
              /<meta\s+name="robots"\s+content="[\s\S]*?"\s*\/>/,
              '<meta name="robots" content="noindex, follow" />'
            )
            .replace('<!--ROUTE_SEO_HEAD-->', '')
            .replace('<!--ROUTE_NOSCRIPT-->', '');
          fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');

          // Regenerate dist/sitemap.xml straight from seoManifest.json so it never drifts
          const today = '2026-12-28';
          const sitemapXml = [
            '<?xml version="1.0" encoding="UTF-8"?>',
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
            ...routes.map(
              (r) =>
                `  <url>\n    <loc>${siteUrl}${r.path === '/' ? '/' : r.path}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>`
            ),
            '</urlset>',
            '',
          ].join('\n');
          fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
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
