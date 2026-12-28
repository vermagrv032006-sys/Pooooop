import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Search } from 'lucide-react';
import { BLOG_POSTS, getBlogPost } from '../data/blogPosts';
import seoManifest from '../data/seoManifest.json';
import { ASSETS, LAST_UPDATED, SITE_NAME, SITE_URL } from '../data/siteConfig';
import { usePageSeo } from '../hooks/usePageSeo';
import { BottomCtaBanner, HeroBanner, RevealSection, SectionHeading } from '../components/UiBlocks';
import { NotFoundPage } from './InfoPages';

const TOPICS = ['All', 'Comparison', 'Agent Guide', 'Safety', 'Wallet', 'App Tour'] as const;

export function BlogListPage() {
  const [topic, setTopic] = useState<(typeof TOPICS)[number]>('All');
  const [query, setQuery] = useState('');

  usePageSeo({ path: '/blog' });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_POSTS.filter((p) => {
      const okTopic = topic === 'All' || p.category === topic;
      const okQuery = !q || p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q);
      return okTopic && okQuery;
    });
  }, [topic, query]);

  return (
    <div className="mx-auto max-w-[1000px] px-4 sm:px-6 pt-7 sm:pt-9 space-y-10">
      <HeroBanner
        showLogo
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Blog' }]}
        title="POP717 Blog & Player Guides"
        subtitle="Independent explainers covering colour trading vs casino apps, agent salary rules, play-through math, Hindi interface tips, and APK safety."
        meta={`Updated ${LAST_UPDATED} · ${BLOG_POSTS.length} published guides`}
      />

      <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-white p-1">
          {TOPICS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTopic(t)}
              className={`min-h-[36px] rounded-lg px-3 py-1 text-xs font-semibold whitespace-nowrap transition-colors ${
                topic === t
                  ? 'bg-[#0D6EBD] text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guides..."
            aria-label="Search blog articles"
            className="w-full min-h-[42px] rounded-xl border border-slate-200 bg-white pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400"
          />
        </div>
      </div>

      {filtered.length > 0 ? (
        <RevealSection immediate>
          <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
            {filtered.map((post) => (
              <article key={post.slug} className="p-6 sm:p-7 hover:bg-[#F7FAFE] transition-colors">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-[#0D6EBD]">{post.category}</span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={post.isoDate}>{post.date}</time>
                  <span aria-hidden="true">·</span>
                  <span>{post.readTime}</span>
                </div>
                <h2 className="mt-2 text-lg sm:text-xl font-extrabold text-[#0B3A7A]">
                  <Link to={`/blog/${post.slug}`} className="hover:text-[#0D6EBD] transition-colors">
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-slate-600 max-w-3xl">
                  {post.excerpt}
                </p>
                <Link
                  to={`/blog/${post.slug}`}
                  className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#0D6EBD] hover:underline"
                >
                  <span>Read article</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </RevealSection>
      ) : (
        <div className="rounded-xl border border-slate-200 bg-white px-6 py-10 text-center text-sm text-slate-600">
          No articles matched your search. Clear your query or select All topics.
        </div>
      )}

      <BottomCtaBanner />
    </div>
  );
}

export function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = getBlogPost(slug);

  const articleSchema = useMemo(() => {
    if (!post) return undefined;
    const url = `${SITE_URL}/blog/${post.slug}`;
    const manifestEntry = seoManifest.find((r) => r.path === `/blog/${post.slug}`) as
      | { ogImage?: string }
      | undefined;
    const imageUrl = `${SITE_URL}${manifestEntry?.ogImage ?? ASSETS.logo}`;
    return [
      {
        '@type': 'Article',
        headline: post.title,
        description: post.excerpt,
        image: [imageUrl],
        datePublished: post.isoDate,
        dateModified: '2026-12-28',
        inLanguage: 'en-IN',
        mainEntityOfPage: { '@id': `${url}#webpage` },
        author: { '@type': 'Organization', name: SITE_NAME, url: `${SITE_URL}/` },
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
    ];
  }, [post]);

  usePageSeo({
    path: post ? `/blog/${post.slug}` : '/blog',
    noindex: !post,
    extraSchema: articleSchema,
  });

  if (!post) {
    return <NotFoundPage />;
  }

  return (
    <div className="mx-auto max-w-[900px] px-4 sm:px-6 pt-7 sm:pt-9 space-y-10">
      <HeroBanner
        showLogo
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Blog', to: '/blog' },
          { label: post.title },
        ]}
        title={post.title}
        subtitle={post.excerpt}
        meta={`${post.category} · ${post.date} · ${post.readTime}`}
      />

      <article className="rounded-2xl border border-slate-200 bg-white px-6 py-8 sm:px-10 sm:py-10 space-y-8">
        {post.sections.map((section) => (
          <section key={section.heading} className="space-y-3">
            <h2 className="text-xl font-extrabold text-[#0B3A7A]">{section.heading}</h2>
            {section.paragraphs.map((p, idx) => (
              <p key={idx} className="text-[15px] sm:text-base leading-[1.75] text-slate-700">
                {p}
              </p>
            ))}
            {section.bullets && (
              <ul className="list-disc pl-5 space-y-2 text-[15px] leading-relaxed text-slate-700">
                {section.bullets.map((b, idx) => (
                  <li key={idx}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <div className="border-t border-slate-200 pt-6">
          <SectionHeading title="Continue Reading" />
          <ul className="space-y-2">
            {post.relatedLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D6EBD] hover:underline"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </article>

      <div>
        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-[#0D6EBD]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to all blog guides</span>
        </Link>
      </div>

      <BottomCtaBanner />
    </div>
  );
}
