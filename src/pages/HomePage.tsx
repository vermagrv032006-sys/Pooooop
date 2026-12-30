import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ZoomIn } from 'lucide-react';
import {
  AGENT_POSTERS,
  FEATURED_GAMES,
  GLOSSARY_ITEMS,
  SITE_DOMAIN,
  SITE_URL,
  STUDIO_BREAKDOWN,
} from '../data/siteConfig';
import { usePageSeo } from '../hooks/usePageSeo';
import { HighlightsTicker, RegisterBonusShowcase } from '../components/ActionShowcaseCard';
import { InteractivePhoneShowcase, POP717_SCREENS, RealPhoneFrame } from '../components/PhoneMockups';
import {
  AnimatedStat,
  BottomCtaBanner,
  DataTable,
  ExploreGrid,
  FaqAccordion,
  FaqItem,
  HeroBanner,
  ImageLightbox,
  LightboxImage,
  NumberedStepList,
  RevealSection,
  SafeImage,
  SectionHeading,
  TableOfContents,
} from '../components/UiBlocks';

const HOME_TOC = [
  { id: 'in-60-seconds', label: 'POP717 in 60 Seconds' },
  { id: 'starting-point', label: 'Choose Your Starting Point' },
  { id: 'screen-tour', label: 'A Quick Tour of the POP717 Screens' },
  { id: 'glossary', label: 'POP717 Words You Will See' },
  { id: 'by-the-numbers', label: 'POP717 by the Numbers' },
  { id: 'agent-rewards', label: 'POP717 Agent Rewards Posters' },
  { id: 'smart-habits', label: 'Five Habits of Smart POP717 Players' },
  { id: 'faq', label: 'Frequently Asked Questions' },
  { id: 'explore-more', label: 'Explore More of POP717' },
];

const STARTING_POINTS = [
  {
    title: 'I want colour & instant games',
    description: 'Explore POP717 colour trading style rounds, PG, JILI, and crash games at low stakes.',
    cta: 'Browse All Games',
    to: '/live-casino',
  },
  {
    title: 'I want live tables',
    description: '138 real-dealer tables: start with baccarat or dragon tiger.',
    cta: 'Games & Tables Guide',
    to: '/live-casino#live-tables',
  },
  {
    title: 'I want the bonus',
    description: 'Register, then check Events for the signup bonus of up to ₹999.',
    cta: 'Gift Code & Bonus',
    to: '/gift-code',
  },
  {
    title: 'I want to invite friends',
    description: 'Open the treasure-chest Invite button for your link, daily salary, and commission.',
    cta: 'Agent Guide',
    to: '/agent',
  },
];

const HOME_FAQS: FaqItem[] = [
  {
    question: 'What is POP717?',
    plainAnswer:
      'POP717 (often typed Pop 717) is an Indian colour trading and online gaming app with about 2,785 games from 24 studios, crash games such as Aviator, Teen Patti, fishing, slots, and 138 live tables. It runs in English and Hindi.',
    answer:
      'POP717 (often typed Pop 717) is an Indian colour trading and online gaming app with about 2,785 games from 24 studios, crash games such as Aviator, Teen Patti, fishing, slots, and 138 live tables. It runs in English and Hindi.',
  },
  {
    question: 'Is POP717 free to join?',
    plainAnswer:
      'Yes. Registration is free. You only need a username and a password, and you must be 18 or older.',
    answer:
      'Yes. Registration is free. You only need a username and a password, and you must be 18 or older.',
  },
  {
    question: 'What do I need for the POP717 login?',
    plainAnswer:
      'Your username and password. The username is the name you picked at registration, and it cannot be changed later.',
    answer:
      'Your username and password. The username is the name you picked at registration, and it cannot be changed later.',
  },
  {
    question: 'How do I get the POP717 app?',
    plainAnswer:
      'Open POP717 and tap Install on the Download our APP bar at the top of the home screen. On iPhone use Safari → Share → Add to Home Screen.',
    answer: (
      <>
        Open POP717 and tap <strong>Install</strong> on the <strong>Download our APP</strong> bar at the top of the home
        screen. On iPhone use Safari → Share → Add to Home Screen. Full steps:{' '}
        <Link to="/app-download" className="text-[#0D6EBD] font-semibold hover:underline">
          POP717 App Download
        </Link>
        .
      </>
    ),
  },
  {
    question: 'Where do I enter a POP717 gift code?',
    plainAnswer:
      'In the side menu under Gift Code, or in Mine → Redeem Code. Both lead to the same box.',
    answer: (
      <>
        In the side menu under <strong>Gift Code</strong>, or in <strong>Mine → Redeem Code</strong>. Both lead to the
        same box. Read the{' '}
        <Link to="/gift-code" className="text-[#0D6EBD] font-semibold hover:underline">
          Gift Code Guide
        </Link>
        .
      </>
    ),
  },
  {
    question: 'Can I use POP717 in Hindi?',
    plainAnswer:
      'Yes. Mine → Language switches the whole app between English and Hindi.',
    answer: (
      <>
        Yes. <strong>Mine → Language</strong> switches the whole app between English and Hindi. See our{' '}
        <Link to="/blog/pop717-hindi-english-interface-tour" className="text-[#0D6EBD] font-semibold hover:underline">
          Hindi &amp; English interface tour
        </Link>
        .
      </>
    ),
  },
  {
    question: 'How do I contact POP717 support?',
    plainAnswer:
      'Open Mine → Support while logged in. For a locked account, use Forgot password? on the login screen first.',
    answer: (
      <>
        Open <strong>Mine → Support</strong> while logged in. For a locked account, use Forgot password? on the login
        screen first. See{' '}
        <Link to="/customer-care" className="text-[#0D6EBD] font-semibold hover:underline">
          POP717 Customer Care
        </Link>
        .
      </>
    ),
  },
];

export function HomePage() {
  const [lightbox, setLightbox] = useState<LightboxImage | null>(null);

  const faqSchema = useMemo(
    () => HOME_FAQS.map((f) => ({ question: f.question, answer: f.plainAnswer })),
    []
  );

  const softwareSchema = useMemo(
    () => [
      {
        '@type': 'SoftwareApplication',
        name: 'POP717',
        applicationCategory: 'GameApplication',
        operatingSystem: 'Android, iOS (Web App), Web',
        inLanguage: ['en-IN', 'hi-IN'],
        url: `${SITE_URL}/app-download`,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'INR',
        },
        description:
          'POP717 (Pop 717) colour trading and online gaming app with 2,785+ games across 24 studios, crash games, slots, 138 live tables, and INR wallet support.',
      },
    ],
    []
  );

  usePageSeo({
    path: '/',
    faqs: faqSchema,
    extraSchema: softwareSchema,
  });

  const topStudios = STUDIO_BREAKDOWN.filter((s) => s.featured);
  const otherStudioCount = STUDIO_BREAKDOWN.length - topStudios.length;
  const otherGamesSum = STUDIO_BREAKDOWN.filter((s) => !s.featured).reduce((acc, s) => acc + s.count, 0);
  const masterPoster = AGENT_POSTERS[0];

  return (
    <div className="mx-auto max-w-[1000px] px-4 sm:px-6 pt-7 sm:pt-9 space-y-11">
      {/* Crisp royal blue Hero Banner matching pop717.net.in + official POP717 emblem + glowing CTAs */}
      <HeroBanner
        showLogo
        title="POP717 – Pop 717 App Download, Login, Gift Code & Games"
        subtitle="Your complete POP717 (Pop 717) guide for colour trading & 2,785+ games across 24 studios, ₹999 signup bonus, gift codes, and daily agent rewards in English & Hindi."
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/register"
            className="glow-register-btn inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FBBF24] via-[#F59E0B] to-[#F97316] px-6 py-2.5 text-sm font-extrabold text-slate-950 whitespace-nowrap"
          >
            <span>Register Now — ₹999 Bonus</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to="/app-download"
            className="glow-apk-btn inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/15 backdrop-blur-sm px-6 py-2.5 text-sm font-bold text-white whitespace-nowrap"
          >
            <span>Download APK Guide</span>
          </Link>
        </div>
      </HeroBanner>

      {/* Animated Highlights Marquee Ticker */}
      <HighlightsTicker />

      {/* Intro copy with bold blue inline links matching competitor video */}
      <RevealSection immediate>
        <section className="space-y-4 text-[15.5px] sm:text-[16.5px] leading-[1.7] text-slate-700">
          <p>
            <strong className="text-slate-900">POP717</strong> (also searched as{' '}
            <strong className="text-slate-900">Pop 717</strong>) is an Indian colour trading and online gaming app with
            about 2,785 games from 24 studios,{' '}
            <Link to="/live-casino" className="text-[#0D6EBD] font-semibold hover:underline underline-offset-2">
              138 live dealer
            </Link>{' '}
            tables, Aviator-style crash games, Teen Patti and fishing, all in one rupee balance and in English or Hindi.
            This hub answers what new and returning POP717 players actually need: how to get the app, how the username
            login works, where the gift code goes, how money moves in and out, and who to contact when something breaks.
          </p>
          <p>
            Jump straight to the{' '}
            <Link to="/app-download" className="text-[#0D6EBD] font-semibold hover:underline underline-offset-2">
              POP717 app download
            </Link>
            , the{' '}
            <Link to="/login" className="text-[#0D6EBD] font-semibold hover:underline underline-offset-2">
              POP717 login
            </Link>
            , the{' '}
            <Link to="/register" className="text-[#0D6EBD] font-semibold hover:underline underline-offset-2">
              POP717 register
            </Link>{' '}
            walkthrough, the{' '}
            <Link to="/gift-code" className="text-[#0D6EBD] font-semibold hover:underline underline-offset-2">
              POP717 gift code page
            </Link>
            ,{' '}
            <Link to="/deposit-withdrawal" className="text-[#0D6EBD] font-semibold hover:underline underline-offset-2">
              POP717 deposit and withdrawal
            </Link>
            , the{' '}
            <Link to="/live-casino" className="text-[#0D6EBD] font-semibold hover:underline underline-offset-2">
              POP717 games directory
            </Link>
            ,{' '}
            <Link to="/customer-care" className="text-[#0D6EBD] font-semibold hover:underline underline-offset-2">
              POP717 customer care
            </Link>{' '}
            and the{' '}
            <Link to="/agent" className="text-[#0D6EBD] font-semibold hover:underline underline-offset-2">
              POP717 agent program
            </Link>
            .
          </p>
        </section>
      </RevealSection>

      {/* 4 Animated Key Stats */}
      <RevealSection immediate>
        <section aria-label="POP717 key numbers">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-4">
            <AnimatedStat target={2785} label="Games" />
            <AnimatedStat target={24} label="Studios" />
            <AnimatedStat target={138} label="Live tables" />
            <AnimatedStat target={999} prefix="₹" label="Signup bonus up to" />
          </div>
        </section>
      </RevealSection>

      {/* Glowing Register Now & Download APK Bonus Showcase (preview buttons — nothing opens externally) */}
      <RevealSection immediate>
        <RegisterBonusShowcase />
      </RevealSection>

      {/* Centered Real POP717 Phone Frame Showcase matching video */}
      <RevealSection>
        <section
          aria-label="Live POP717 app screen preview"
          className="rounded-2xl border border-slate-200 bg-white px-5 py-9 sm:px-8 sm:py-11 shadow-sm"
        >
          <InteractivePhoneShowcase initialScreen="home" showLiveBadge />
        </section>
      </RevealSection>

      {/* Collapsible On This Page */}
      <TableOfContents items={HOME_TOC} />

      {/* 01: POP717 in 60 Seconds */}
      <RevealSection>
        <section aria-labelledby="in-60-seconds">
          <SectionHeading number="01" id="in-60-seconds" title="POP717 in 60 Seconds" />
          <DataTable
            caption="POP717 quick summary table"
            headers={['Question', 'Short answer']}
            rows={[
              ['What is it?', 'An online colour trading & gaming app: crash, cards, slots, fishing & live tables'],
              ['Where?', `${SITE_DOMAIN}, or the installed Android / iPhone app`],
              ['How do I sign in?', 'Username + password'],
              ['Welcome reward?', 'Signup bonus up to ₹999, shown in Events'],
              ['Languages?', 'English and Hindi'],
              ['Who can play?', 'Adults 18+ only'],
            ]}
          />
        </section>
      </RevealSection>

      {/* 02: Choose Your Starting Point */}
      <RevealSection>
        <section aria-labelledby="starting-point">
          <SectionHeading number="02" id="starting-point" title="Choose Your Starting Point" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {STARTING_POINTS.map((item) => (
              <div
                key={item.title}
                className="card-lift flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
              >
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-slate-600">{item.description}</p>
                </div>
                <div className="mt-5">
                  <Link
                    to={item.to}
                    className="cta-sheen inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#0D6EBD] px-4 py-2 text-sm font-bold text-white hover:bg-[#095594] transition-colors whitespace-nowrap"
                  >
                    <span>{item.cta}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </RevealSection>

      {/* 03: Quick Tour of the REAL POP717 Screens */}
      <RevealSection>
        <section aria-labelledby="screen-tour" className="space-y-12">
          <SectionHeading
            number="03"
            id="screen-tour"
            title="A Quick Tour of the POP717 Screens"
            subtitle="Real POP717 app screenshots — tap any phone to zoom in full screen."
          />

          {/* Home */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7 space-y-3">
              <h3 className="text-lg font-extrabold text-[#0D6EBD]">✦ Home</h3>
              <p className="text-[15.5px] leading-relaxed text-slate-700">
                The home screen opens with the <strong className="text-slate-900">Download our APP</strong> bar and
                Install button, the Welcome bar with Login, a search box, the provider tabs with game counts, and the
                Popular shelf: Fortune Tiger, Fortune Rabbit, Lucky Cat, Gates of Olympus, Big Bass Splash, Le Bunny and
                more.
              </p>
              <Link to="/app-download" className="inline-flex items-center gap-1 text-sm font-bold text-[#0D6EBD] hover:underline">
                POP717 App Download Guide <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
            <div className="md:col-span-5 flex flex-col items-center">
              <RealPhoneFrame screenKey="home" size="sm" onZoom={setLightbox} />
              <p className="mt-3 text-xs font-medium text-slate-500">{POP717_SCREENS.home.caption}</p>
            </div>
          </div>

          {/* Side Menu */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center border-t border-slate-200/80 pt-10">
            <div className="md:col-span-5 order-2 md:order-1 flex flex-col items-center">
              <RealPhoneFrame screenKey="menu" size="sm" onZoom={setLightbox} />
              <p className="mt-3 text-xs font-medium text-slate-500">{POP717_SCREENS.menu.caption}</p>
            </div>
            <div className="md:col-span-7 order-1 md:order-2 space-y-3">
              <h3 className="text-lg font-extrabold text-[#0D6EBD]">✦ Side Menu</h3>
              <p className="text-[15.5px] leading-relaxed text-slate-700">
                The menu icon (top right) opens two cards, <strong className="text-slate-900">Gift Code</strong> and{' '}
                <strong className="text-slate-900">VIP</strong>, and the full Game Provider list from Popular and TADA
                down to JDB and Hacksaw.
              </p>
              <Link to="/live-casino" className="inline-flex items-center gap-1 text-sm font-bold text-[#0D6EBD] hover:underline">
                Browse All 24 Studios <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Mine */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center border-t border-slate-200/80 pt-10">
            <div className="md:col-span-7 space-y-3">
              <h3 className="text-lg font-extrabold text-[#0D6EBD]">✦ Mine</h3>
              <p className="text-[15.5px] leading-relaxed text-slate-700">
                Mine shows your avatar, VIP badge, ID, rupee balance (with a refresh icon) and Bonus received today,
                then <strong className="text-slate-900">Deposit</strong> and{' '}
                <strong className="text-slate-900">Withdraw</strong>, the VIP card, and the menu: Support, Reports,
                Invite, Redeem Code,{' '}
                <Link to="/customer-care" className="text-[#0D6EBD] font-semibold hover:underline">
                  Security Center
                </Link>
                , My Orders, Language and Log out.
              </p>
            </div>
            <div className="md:col-span-5 flex flex-col items-center">
              <RealPhoneFrame screenKey="mine" size="sm" onZoom={setLightbox} />
              <p className="mt-3 text-xs font-medium text-slate-500">{POP717_SCREENS.mine.caption}</p>
            </div>
          </div>

          {/* Events */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center border-t border-slate-200/80 pt-10">
            <div className="md:col-span-5 order-2 md:order-1 flex flex-col items-center">
              <RealPhoneFrame screenKey="events" size="sm" onZoom={setLightbox} />
              <p className="mt-3 text-xs font-medium text-slate-500">{POP717_SCREENS.events.caption}</p>
            </div>
            <div className="md:col-span-7 order-1 md:order-2 space-y-3">
              <h3 className="text-lg font-extrabold text-[#0D6EBD]">✦ Events</h3>
              <p className="text-[15.5px] leading-relaxed text-slate-700">
                Events is the record of everything you have been given: <strong className="text-slate-900">VIP</strong>,{' '}
                <strong className="text-slate-900">History</strong> and{' '}
                <strong className="text-slate-900">Pending</strong> tabs, a date filter and a bonus total. When a reward
                seems missing, Pending is the first place to look.
              </p>
              <Link to="/gift-code" className="inline-flex items-center gap-1 text-sm font-bold text-[#0D6EBD] hover:underline">
                Gift Code &amp; Bonus Guide <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </RevealSection>

      {/* 04: Glossary */}
      <RevealSection>
        <section aria-labelledby="glossary">
          <SectionHeading number="04" id="glossary" title="POP717 Words You'll See" />
          <DataTable
            caption="Glossary of POP717 app terms"
            headers={['Term', 'Meaning']}
            rows={GLOSSARY_ITEMS.map((item) => [item.term, item.meaning])}
          />
        </section>
      </RevealSection>

      {/* 05: By the Numbers + REAL 4 Game Artwork Cards */}
      <RevealSection>
        <section aria-labelledby="by-the-numbers" className="space-y-6">
          <SectionHeading number="05" id="by-the-numbers" title="POP717 by the Numbers" />
          <DataTable
            caption="POP717 game count by studio"
            headers={['Studio', 'Games on POP717']}
            numericCols={[1]}
            rows={[
              ...topStudios.map((s) => [s.studio, s.count.toLocaleString('en-IN')]),
              [`Others (${otherStudioCount} studios)`, `~${otherGamesSum.toLocaleString('en-IN')}`],
            ]}
          />
          <p className="text-[15px] text-slate-700 leading-relaxed">
            Together that is about <strong className="text-slate-900">2,785 games</strong>. The{' '}
            <Link to="/live-casino" className="text-[#0D6EBD] font-semibold hover:underline">
              POP717 games directory
            </Link>{' '}
            covers colour trading style rounds, crash games, fishing, and all 138 live tables in detail.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {FEATURED_GAMES.map((game) => (
              <figure
                key={game.name}
                className="poster-frame group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
              >
                <button
                  type="button"
                  onClick={() =>
                    setLightbox({
                      src: game.image,
                      alt: game.alt,
                      caption: `${game.name} — ${game.category} on POP717`,
                    })
                  }
                  className="block w-full aspect-[3/4] overflow-hidden bg-slate-900 cursor-zoom-in"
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
                <figcaption className="px-3 py-2.5 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-extrabold text-slate-900 truncate">{game.name}</p>
                    <p className="text-xs text-slate-500">{game.category}</p>
                  </div>
                  <ZoomIn className="h-3.5 w-3.5 text-slate-400 shrink-0 group-hover:text-[#0D6EBD]" aria-hidden="true" />
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </RevealSection>

      {/* 06: Official POP717 Agent Rewards Program Showcase (real purple & gold posters) */}
      <RevealSection>
        <section aria-labelledby="agent-rewards" className="space-y-6">
          <SectionHeading
            number="06"
            id="agent-rewards"
            title="POP717 Agent Rewards Program"
            subtitle="Daily Salary up to ₹60,000, Weekly & Monthly 3-Deposit up to ₹10 Lakh, Agent VIP up to ₹15 Lakh, Extra 10% Bonus & POP Lucky Lottery ₹250,000 jackpot."
          />

          <div className="overflow-hidden rounded-2xl border-2 border-purple-200/80 bg-gradient-to-br from-[#2E1065] via-[#4C1D95] to-[#1E1B4B] p-4 sm:p-6 shadow-[0_20px_50px_-20px_rgba(76,29,149,0.5)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7">
                <button
                  type="button"
                  onClick={() =>
                    setLightbox({
                      src: masterPoster.src,
                      alt: masterPoster.alt,
                      caption: masterPoster.caption,
                    })
                  }
                  className="poster-frame group relative block w-full overflow-hidden rounded-xl border border-amber-300/60 cursor-zoom-in"
                  aria-label="Zoom POP717 Agent Rewards Program master poster"
                >
                  <SafeImage
                    src={masterPoster.src}
                    alt={masterPoster.alt}
                    width={960}
                    height={1280}
                    className="w-full h-auto block object-cover"
                  />
                </button>
              </div>
              <div className="lg:col-span-5 text-white space-y-4">
                <p className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                  POP717 Partner &amp; Agent Charts
                </p>
                <h3 className="text-2xl font-extrabold leading-tight">
                  View All 6 Reward Charts &amp; Daily Salary Calculator
                </h3>
                <p className="text-sm leading-relaxed text-purple-100/90">
                  Tap the master poster to zoom in full screen, or open the Agent page to explore all 6 POP717 reward
                  charts (Daily Salary, Extra 10% Bonus, Weekly, Monthly, VIP 1–11, and Invitation Rewards).
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {AGENT_POSTERS.slice(1, 4).map((p) => {
                    const dims =
                      p.id === 'daily-salary'
                        ? { width: 921, height: 1280 }
                        : p.id === 'extra-bonus'
                        ? { width: 1280, height: 768 }
                        : { width: 953, height: 1280 };
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setLightbox({ src: p.src, alt: p.alt, caption: p.caption })}
                        className="overflow-hidden rounded-lg border border-amber-300/40 hover:border-amber-300 transition-transform hover:scale-105 cursor-zoom-in"
                        aria-label={`Zoom ${p.title}`}
                      >
                        <SafeImage
                          src={p.src}
                          alt={p.alt}
                          width={dims.width}
                          height={dims.height}
                          className="w-full h-16 object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
                <Link
                  to="/agent"
                  className="cta-sheen inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#F59E0B] px-5 py-2.5 text-sm font-extrabold text-slate-950 hover:bg-[#D97706] transition-colors"
                >
                  <span>Open Full Agent Rewards</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </RevealSection>

      {/* 07: Five Habits */}
      <RevealSection>
        <section aria-labelledby="smart-habits">
          <SectionHeading number="07" id="smart-habits" title="Five Habits of Smart POP717 Players" />
          <NumberedStepList
            steps={[
              {
                title: 'Write your username down',
                body: 'Save it the day you register. It cannot be changed.',
              },
              {
                title: 'Install only from the official bar',
                body: 'Skip random third-party APK blogs and always use the Install banner inside the official app.',
              },
              {
                title: 'Read the play-through on every reward',
                body: 'Check turnover requirements in Events before planning a withdrawal.',
              },
              {
                title: 'Check Reports weekly',
                body: 'See what you have really spent across deposits, bets, and withdrawals.',
              },
              {
                title: 'Set a budget and a time limit',
                body: 'Decide both before you open the lobby.',
              },
            ]}
          />
        </section>
      </RevealSection>

      {/* 08: FAQ */}
      <RevealSection>
        <section aria-labelledby="faq">
          <SectionHeading number="08" id="faq" title="Frequently Asked Questions" />
          <FaqAccordion items={HOME_FAQS} />
        </section>
      </RevealSection>

      {/* 09: Explore More */}
      <RevealSection>
        <section aria-labelledby="explore-more">
          <SectionHeading number="09" id="explore-more" title="Explore More of POP717" />
          <ExploreGrid />
        </section>
      </RevealSection>

      <RevealSection>
        <BottomCtaBanner />
      </RevealSection>

      <ImageLightbox image={lightbox} onClose={() => setLightbox(null)} />
    </div>
  );
}
