import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { FEATURED_GAMES, LAST_UPDATED, STUDIO_BREAKDOWN } from '../data/siteConfig';
import { usePageSeo } from '../hooks/usePageSeo';
import {
  BottomCtaBanner,
  DataTable,
  ExploreGrid,
  FaqAccordion,
  FaqItem,
  HeroBanner,
  ImageLightbox,
  LightboxImage,
  RevealSection,
  SafeImage,
  SectionHeading,
  TableOfContents,
} from '../components/UiBlocks';

const TOC = [
  { id: 'overview', label: 'Game Categories on POP717' },
  { id: 'live-tables', label: 'Live Dealer Tables, Crash & Cards' },
  { id: 'featured', label: 'Featured POP717 Game Artwork' },
  { id: 'studios', label: 'All 24 Game Studios (Searchable)' },
  { id: 'faq', label: 'POP717 Games FAQ' },
];

const CATEGORY_FILTERS = ['All', 'Slots', 'Live', 'Fishing', 'Crash', 'Cards'] as const;

const FAQS: FaqItem[] = [
  {
    question: 'How many total games are listed on POP717?',
    plainAnswer: 'POP717 lists roughly 2,785 games supplied by 24 external studios, including 138 live dealer tables, slots, crash games, Indian card games, and fishing titles.',
    answer: 'POP717 lists roughly 2,785 games supplied by 24 external studios, including 138 live dealer tables, slots, crash games, Indian card games, and fishing titles.',
  },
  {
    question: 'Which studio has the largest catalog on POP717?',
    plainAnswer: 'Pragmatic Play (PP) is the largest studio with 683 titles, followed closely by PG Soft (303) and JILI (302).',
    answer: 'Pragmatic Play (PP) is the largest studio with 683 titles, followed closely by PG Soft (303) and JILI (302).',
  },
  {
    question: 'Does POP717 have Aviator-style crash games?',
    plainAnswer: 'Yes. Both Spribe and InOut Games appear in the POP717 side menu, supplying Aviator-style crash and instant mini games.',
    answer: 'Yes. Both Spribe and InOut Games appear in the POP717 side menu, supplying Aviator-style crash and instant mini games.',
  },
  {
    question: 'Can I switch between studios without transferring my wallet?',
    plainAnswer: 'Yes. All 24 studios share your single INR rupee balance shown in Mine.',
    answer: 'Yes. All 24 studios share your single INR rupee balance shown in Mine.',
  },
];

export function LiveCasinoPage() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<(typeof CATEGORY_FILTERS)[number]>('All');
  const [lightbox, setLightbox] = useState<LightboxImage | null>(null);

  const faqSchema = useMemo(() => FAQS.map((f) => ({ question: f.question, answer: f.plainAnswer })), []);
  usePageSeo({ path: '/live-casino', faqs: faqSchema });

  const filteredStudios = useMemo(() => {
    const q = query.trim().toLowerCase();
    return STUDIO_BREAKDOWN.filter((s) => {
      const matchesFilter = filter === 'All' || s.category.toLowerCase().includes(filter.toLowerCase());
      const matchesQuery = !q || s.studio.toLowerCase().includes(q) || s.category.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [query, filter]);

  const totalShown = filteredStudios.reduce((acc, s) => acc + s.count, 0);

  return (
    <div className="mx-auto max-w-[1000px] px-4 sm:px-6 pt-7 sm:pt-9 space-y-12">
      <HeroBanner
        showLogo
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'All Games' }]}
        title="POP717 Games Directory: Colour Trading, Slots & Live Tables"
        subtitle="Explore all 2,785+ POP717 (Pop 717) games across 24 studios—including colour trading style rounds, Spribe & InOut crash games, Teen Patti, Andar Bahar, fishing titles, and 138 live tables."
        meta={`Updated ${LAST_UPDATED} · 24 studios · 2,785+ games · 138 live tables`}
      />

      <TableOfContents items={TOC} defaultOpen />

      <RevealSection>
        <section aria-labelledby="overview">
          <SectionHeading number="01" id="overview" title="Game Categories on POP717" />
          <DataTable
            caption="Main game categories inside POP717"
            headers={['Category', 'Key providers', 'Popular examples']}
            rows={[
              ['Mobile & Video Slots', 'Pragmatic Play, PG Soft, JILI, Red Tiger, Hacksaw, TADA', 'C-88 Diamond, King-777, Gold Panda, Fortune Tiger, Gates of Olympus'],
              ['Live Dealer Tables (138)', 'AG (Asia Gaming), Pragmatic Play Live', 'Baccarat, Dragon Tiger, Roulette, Blackjack, Andar Bahar'],
              ['Crash & Instant Games', 'Spribe, InOut Games, TADA', 'Aviator-style multiplier crash games, Plinko, Mines'],
              ['Indian Card Rooms', 'JILI, 759 Gaming, AskMeSlot', 'Teen Patti, Andar Bahar, Rummy'],
              ['Arcade & Fishing', 'JILI, JDB, CQ9, FC, RSG, YB', 'Wild Koi and multiplayer fishing shooters'],
            ]}
          />
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="live-tables" className="space-y-4">
          <SectionHeading number="02" id="live-tables" title="Live Dealer Tables, Crash & Cards" />
          <p className="text-[15px] leading-relaxed text-slate-700 max-w-3xl">
            Unlike single-game colour prediction apps, POP717 pulls live streams from external studio providers such as{' '}
            <strong className="text-slate-900">AG (Asia Gaming)</strong> and{' '}
            <strong className="text-slate-900">Pragmatic Play</strong>. Inside the 138 live dealer tables, you will find
            multiple table limits ranging from low-stake entry rooms to higher-limit Baccarat and Dragon Tiger lobbies.
          </p>
          <p className="text-[15px] leading-relaxed text-slate-700 max-w-3xl">
            Every live dealer stream and RNG slot runs on the game provider’s own server. Use a stable Wi-Fi or 4G/5G
            connection so video tables do not buffer mid-round, and remember that no external predictor tool can forecast
            outcomes.
          </p>
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="featured">
          <SectionHeading number="03" id="featured" title="Featured POP717 Game Artwork" />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {FEATURED_GAMES.map((game) => (
              <figure key={game.name} className="card-lift group overflow-hidden rounded-xl border border-slate-200 bg-white">
                <button
                  type="button"
                  onClick={() => setLightbox({ src: game.image, alt: game.alt, caption: `${game.name} — ${game.category}` })}
                  className="block w-full aspect-[3/4] overflow-hidden bg-slate-100"
                  aria-label={`Zoom ${game.name}`}
                >
                  <SafeImage
                    src={game.image}
                    alt={game.alt}
                    width={450}
                    height={600}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </button>
                <figcaption className="px-3 py-2.5">
                  <p className="text-sm font-bold text-slate-900">{game.name}</p>
                  <p className="text-xs text-slate-500">{game.category}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="studios" className="space-y-4">
          <SectionHeading
            number="04"
            id="studios"
            title="All 24 Game Studios (Searchable)"
            subtitle="Filter by game style or search a studio name."
          />

          <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-white p-1">
              {CATEGORY_FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`min-h-[36px] rounded-lg px-3 py-1 text-xs font-semibold whitespace-nowrap transition-colors ${
                    filter === cat
                      ? 'bg-[#0D6EBD] text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search studio..."
                aria-label="Search POP717 game studios"
                className="w-full min-h-[42px] rounded-xl border border-slate-200 bg-white pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400"
              />
            </div>
          </div>

          <p className="text-xs text-slate-500 tabular-nums">
            Showing {filteredStudios.length} of {STUDIO_BREAKDOWN.length} studios · ~{totalShown.toLocaleString('en-IN')}{' '}
            games
          </p>

          {filteredStudios.length > 0 ? (
            <DataTable
              caption="Full list of 24 POP717 game studios"
              headers={['Studio', 'Primary category', 'Games']}
              numericCols={[2]}
              rows={filteredStudios.map((s) => [s.studio, s.category, s.count.toLocaleString('en-IN')])}
            />
          ) : (
            <div className="rounded-xl border border-slate-200 bg-white px-6 py-10 text-center text-sm text-slate-600">
              No studio matched your filter. Try clearing the search box or switching back to All.
            </div>
          )}
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="faq">
          <SectionHeading number="05" id="faq" title="POP717 Games FAQ" />
          <FaqAccordion items={FAQS} />
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-label="More guides">
          <SectionHeading title="Related POP717 Guides" />
          <ExploreGrid excludePath="/live-casino" />
        </section>
      </RevealSection>

      <BottomCtaBanner />
      <ImageLightbox image={lightbox} onClose={() => setLightbox(null)} />
    </div>
  );
}
