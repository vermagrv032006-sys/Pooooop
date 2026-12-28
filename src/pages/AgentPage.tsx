import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ZoomIn } from 'lucide-react';
import {
  AGENT_POSTERS,
  AGENT_VIP_TIERS,
  DAILY_SALARY_TIERS,
  INVITATION_REWARD_TIERS,
  LAST_UPDATED,
  MONTHLY_3DEPOSIT_TIERS,
  MONTHLY_PREMIUM_PRIZES,
  PARTNER_REWARD_TIERS,
  WEEKLY_3DEPOSIT_TIERS,
} from '../data/siteConfig';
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
  { id: 'overview', label: 'Master Rewards Poster & Highlights' },
  { id: 'calculator', label: 'Daily Salary Tier Estimator' },
  { id: 'daily-salary', label: 'Daily Salary System (Up to ₹60,000)' },
  { id: 'weekly-monthly', label: 'Weekly & Monthly 3-Deposit Posters' },
  { id: 'vip-rewards', label: 'Agent VIP Rewards (Level 1–11)' },
  { id: 'extra-partner', label: 'Extra 10% Bonus, Invitation & Partner Rewards' },
  { id: 'premium', label: 'POP Lucky Lottery & Monthly Premium Rewards' },
  { id: 'faq', label: 'POP717 Agent FAQ' },
];

const FAQS: FaqItem[] = [
  {
    question: 'Where do I find my POP717 referral link?',
    plainAnswer: 'Tap the center Invite button in the bottom navigation bar (or Mine → Invite) to open the Invite Center and copy your link.',
    answer: 'Tap the center Invite button in the bottom navigation bar (or Mine → Invite) to open the Invite Center and copy your link.',
  },
  {
    question: 'Is the POP717 Daily Salary withdrawable directly?',
    plainAnswer: 'Yes, according to the POP717 Daily Salary System poster rules, daily salary can be withdrawn directly.',
    answer: 'Yes, according to the POP717 Daily Salary System poster rules, daily salary can be withdrawn directly.',
  },
  {
    question: 'What is the turnover requirement on the Extra 10% Agent Bonus?',
    plainAnswer: 'The Extra 10% Agent Bonus is calculated per day on total 3x direct-downline recharges (1st + 2nd + 3rd) and carries a 1x turnover requirement.',
    answer: 'The Extra 10% Agent Bonus is calculated per day on total 3x direct-downline recharges (1st + 2nd + 3rd) and carries a 1x turnover requirement.',
  },
  {
    question: 'Can I create multiple accounts to hit agent targets?',
    plainAnswer: 'No. POP717 enforces strict anti-fraud checks across IP addresses, email, phone numbers, and devices. Cheating or abuse leads to suspension.',
    answer: 'No. POP717 enforces strict anti-fraud checks across IP addresses, email, phone numbers, and devices. Cheating or abuse leads to suspension.',
  },
];

const POSTER_DIMS: Record<string, { width: number; height: number }> = {
  '/assets/aistudio/20261228_115324_25c3b7aa.jpg': { width: 960, height: 1280 },
  '/assets/aistudio/20261228_115336_2c2245d6.jpg': { width: 921, height: 1280 },
  '/assets/aistudio/20261228_115337_acb44a71.jpg': { width: 1280, height: 768 },
  '/assets/aistudio/20261228_115339_72871bf1.jpg': { width: 953, height: 1280 },
  '/assets/aistudio/20261228_115341_c4034d31.jpg': { width: 953, height: 1280 },
  '/assets/aistudio/20261228_115342_2d7f3843.jpg': { width: 1105, height: 1280 },
};

function PosterCard({
  poster,
  onZoom,
}: {
  poster: (typeof AGENT_POSTERS)[number];
  onZoom: (image: LightboxImage) => void;
}) {
  const dims = POSTER_DIMS[poster.src];
  return (
    <figure className="poster-frame group overflow-hidden rounded-2xl border-2 border-purple-200/80 bg-white shadow-sm">
      <button
        type="button"
        onClick={() => onZoom({ src: poster.src, alt: poster.alt, caption: poster.caption })}
        className="relative block w-full overflow-hidden bg-[#2E1065] cursor-zoom-in"
        aria-label={`Zoom ${poster.title}`}
      >
        <SafeImage
          src={poster.src}
          alt={poster.alt}
          width={dims?.width}
          height={dims?.height}
          className="w-full h-auto block object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-lg bg-slate-950/75 px-2.5 py-1.5 text-xs font-bold text-white backdrop-blur-sm">
          <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
          Zoom
        </span>
      </button>
      <figcaption className="px-4 py-3 space-y-1">
        <p className="text-sm font-extrabold text-[#0B3A7A]">{poster.title}</p>
        <p className="text-xs text-slate-600 leading-relaxed">{poster.caption}</p>
      </figcaption>
    </figure>
  );
}

export function AgentPage() {
  const [members, setMembers] = useState(25);
  const [deposit, setDeposit] = useState(10000);
  const [lightbox, setLightbox] = useState<LightboxImage | null>(null);

  const faqSchema = useMemo(() => FAQS.map((f) => ({ question: f.question, answer: f.plainAnswer })), []);
  usePageSeo({ path: '/agent', faqs: faqSchema });

  const matchedTier = useMemo(() => {
    let best: (typeof DAILY_SALARY_TIERS)[number] | null = null;
    for (const tier of DAILY_SALARY_TIERS) {
      if (members >= tier.members && deposit >= tier.deposit) {
        best = tier;
      }
    }
    return best;
  }, [members, deposit]);

  const minFirstDepositors = Math.ceil(members * 0.1);
  const requiredTurnover = deposit * 3;

  const [overviewPoster, extraBonusPoster, dailyPoster, weeklyPoster, monthlyPoster, vipPoster] = AGENT_POSTERS;

  return (
    <div className="mx-auto max-w-[1000px] px-4 sm:px-6 pt-7 sm:pt-9 space-y-12">
      <HeroBanner
        showLogo
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Agent Program' }]}
        title="POP717 Agent Rewards Program"
        subtitle="All 6 official POP717 agent charts, Daily Salary up to ₹60,000, Weekly & Monthly 3-Deposit up to ₹10 Lakh, VIP Levels 1–11, Extra 10% Bonus, Invitation Rewards, and POP Lucky Lottery."
        meta={`Updated ${LAST_UPDATED} · Tap any poster to zoom full screen`}
      />

      <TableOfContents items={TOC} defaultOpen />

      {/* Master Poster & Highlights */}
      <RevealSection>
        <section aria-labelledby="overview" className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-4">
            {[
              { value: '₹60,000', label: 'Top Daily Salary' },
              { value: '₹10 Lakh', label: 'Weekly / Monthly Top' },
              { value: '10%', label: 'Extra Direct Bonus' },
              { value: '₹250,000', label: 'Lucky Lottery Jackpot' },
            ].map((stat) => (
              <div key={stat.label} className="card-lift rounded-xl border border-slate-200 bg-white px-4 py-5 text-center">
                <p className="font-display text-2xl font-extrabold text-[#0D6EBD] tabular-nums">{stat.value}</p>
                <p className="mt-1 text-xs font-medium text-slate-600">{stat.label}</p>
              </div>
            ))}
          </div>

          <PosterCard poster={overviewPoster} onZoom={setLightbox} />
        </section>
      </RevealSection>

      {/* Calculator */}
      <RevealSection>
        <section aria-labelledby="calculator" className="space-y-5">
          <SectionHeading
            number="01"
            id="calculator"
            title="Daily Salary Tier Estimator"
            subtitle="Enter expected daily recharging team members and combined deposit to calculate the matching tier."
          />
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-6 shadow-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="agent-members" className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Depositing team members (today)
                </label>
                <input
                  id="agent-members"
                  type="number"
                  min={0}
                  max={10000}
                  value={members}
                  onChange={(e) => setMembers(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3.5 text-base font-semibold text-slate-900 tabular-nums"
                />
              </div>
              <div>
                <label htmlFor="agent-deposit" className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Total team deposit amount (₹)
                </label>
                <input
                  id="agent-deposit"
                  type="number"
                  min={0}
                  step={500}
                  max={50000000}
                  value={deposit}
                  onChange={(e) => setDeposit(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3.5 text-base font-semibold text-slate-900 tabular-nums"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-slate-200 pt-5">
              <div>
                <p className="text-xs font-medium text-slate-500">Matching daily salary tier</p>
                <p className="mt-1 font-display text-2xl font-extrabold text-[#0D6EBD] tabular-nums">
                  {matchedTier ? `₹${matchedTier.salary.toLocaleString('en-IN')}` : 'Below entry tier'}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  {matchedTier
                    ? `Requires ${matchedTier.members}+ members & ₹${matchedTier.deposit.toLocaleString('en-IN')}+`
                    : 'Entry tier needs 5 members & ₹2,000'}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">Min. first-time depositors (10%)</p>
                <p className="mt-1 font-display text-2xl font-extrabold text-slate-900 tabular-nums">
                  {minFirstDepositors.toLocaleString('en-IN')}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">Out of {members.toLocaleString('en-IN')} depositing members</p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">Required team turnover (3x)</p>
                <p className="mt-1 font-display text-2xl font-extrabold text-slate-900 tabular-nums">
                  ₹{requiredTurnover.toLocaleString('en-IN')}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">Team betting turnover requirement</p>
              </div>
            </div>
          </div>
        </section>
      </RevealSection>

      {/* Daily Salary Poster + Table */}
      <RevealSection>
        <section aria-labelledby="daily-salary" className="space-y-6">
          <SectionHeading number="02" id="daily-salary" title="Daily Salary System (Up to ₹60,000)" />
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-6">
              <PosterCard poster={dailyPoster} onZoom={setLightbox} />
            </div>
            <div className="md:col-span-6 space-y-4">
              <DataTable
                caption="POP717 Daily Salary tiers"
                headers={['Team members', 'Total deposit (₹)', 'Daily salary (₹)']}
                numericCols={[0, 1, 2]}
                rows={DAILY_SALARY_TIERS.map((t) => [
                  t.members.toLocaleString('en-IN'),
                  `₹${t.deposit.toLocaleString('en-IN')}`,
                  `₹${t.salary.toLocaleString('en-IN')}`,
                ])}
              />
              <p className="text-xs text-slate-600 leading-relaxed">
                Meet both member &amp; deposit targets; at least 10% must be first-time depositors; team betting turnover
                must reach ≥3x total deposit; approved salary can be withdrawn directly. Read our detailed breakdown in{' '}
                <Link
                  to="/blog/pop717-agent-daily-salary-explained"
                  className="text-[#0D6EBD] font-semibold hover:underline"
                >
                  POP717 Agent Daily Salary Explained
                </Link>
                .
              </p>
            </div>
          </div>
        </section>
      </RevealSection>

      {/* Weekly & Monthly 3-Deposit Posters + Tables */}
      <RevealSection>
        <section aria-labelledby="weekly-monthly" className="space-y-8">
          <SectionHeading number="03" id="weekly-monthly" title="Weekly & Monthly 3-Deposit Rewards" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-[#0B3A7A]">Weekly 3-Deposit Reward (Mon–Sun)</h3>
              <PosterCard poster={weeklyPoster} onZoom={setLightbox} />
              <DataTable
                caption="Weekly 3-Deposit Reward tiers"
                headers={['Valid 3x members', 'Bonus reward']}
                numericCols={[0, 1]}
                rows={WEEKLY_3DEPOSIT_TIERS.map((t) => [t.count.toLocaleString('en-IN'), t.reward])}
              />
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-bold text-[#0B3A7A]">Monthly 3-Deposit Reward (1st–31st)</h3>
              <PosterCard poster={monthlyPoster} onZoom={setLightbox} />
              <DataTable
                caption="Monthly 3-Deposit Reward tiers"
                headers={['Valid 3x members', 'Bonus reward']}
                numericCols={[0, 1]}
                rows={MONTHLY_3DEPOSIT_TIERS.map((t) => [t.count.toLocaleString('en-IN'), t.reward])}
              />
            </div>
          </div>
        </section>
      </RevealSection>

      {/* Agent VIP Poster + Table */}
      <RevealSection>
        <section aria-labelledby="vip-rewards" className="space-y-6">
          <SectionHeading number="04" id="vip-rewards" title="Agent VIP Rewards (Level 1–11)" />
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-6">
              <PosterCard poster={vipPoster} onZoom={setLightbox} />
            </div>
            <div className="md:col-span-6 space-y-4">
              <DataTable
                caption="Agent VIP upgrade reward table"
                headers={['VIP level', 'Member experience', 'Agent reward']}
                numericCols={[0, 1, 2]}
                rows={AGENT_VIP_TIERS.map((t) => [`Level ${t.level}`, t.exp, t.reward])}
              />
              <p className="text-xs text-slate-600 leading-relaxed">
                Note: The table on the poster lists Level 11 as ₹1,500,000 while Activity Rule line 3 mentions ₹1,400,000
                — always confirm the live payout figure in-app. 1x turnover applies before withdrawal.
              </p>
            </div>
          </div>
        </section>
      </RevealSection>

      {/* Extra 10% Poster + Invitation + Partner Rewards */}
      <RevealSection>
        <section aria-labelledby="extra-partner" className="space-y-6">
          <SectionHeading number="05" id="extra-partner" title="Extra 10% Bonus, Invitation & Partner Rewards" />
          <PosterCard poster={extraBonusPoster} onZoom={setLightbox} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-[#0B3A7A]">Invitation Rewards</h3>
              <DataTable
                caption="POP717 invitation rewards table"
                headers={['Valid invitees', 'Min deposit', 'Reward']}
                numericCols={[1, 2]}
                rows={INVITATION_REWARD_TIERS.map((t) => [t.invitees, t.deposit, t.reward])}
              />
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-bold text-[#0B3A7A]">Partner Rewards (1st / 2nd / 3rd Deposit)</h3>
              <DataTable
                caption="Partner rewards for 1st, 2nd, and 3rd deposit"
                headers={['Stage', 'Deposit', 'Turnover', 'Bonus']}
                numericCols={[1, 2, 3]}
                rows={PARTNER_REWARD_TIERS.map((t) => [t.stage, t.deposit, t.turnover, t.bonus])}
              />
            </div>
          </div>
        </section>
      </RevealSection>

      {/* POP Lucky Lottery & Monthly Premium Rewards */}
      <RevealSection>
        <section aria-labelledby="premium" className="space-y-6">
          <SectionHeading number="06" id="premium" title="POP Lucky Lottery & Monthly Premium Rewards" />
          <div className="rounded-2xl bg-gradient-to-r from-[#4C1D95] via-[#6D28D9] to-[#0B3A7A] px-6 py-6 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-amber-300">POP Lucky Lottery</p>
              <h3 className="mt-1 text-xl sm:text-2xl font-extrabold">1 Valid Referral = 2 FREE Tickets</h3>
              <p className="mt-1 text-sm text-purple-100/90">Big Jackpot listed on the POP717 Agent Rewards chart.</p>
            </div>
            <div className="rounded-xl bg-amber-400 px-5 py-3 text-center text-slate-950 shrink-0">
              <p className="text-[11px] font-bold uppercase tracking-wide">Big Jackpot</p>
              <p className="font-display text-2xl font-extrabold tabular-nums">₹250,000</p>
            </div>
          </div>

          <DataTable
            caption="Monthly premium milestone prizes (December 2026)"
            headers={['Rank', 'Published target', 'Listed prize']}
            numericCols={[1]}
            rows={MONTHLY_PREMIUM_PRIZES.map((p) => [p.rank, p.target, p.prize])}
          />
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="faq">
          <SectionHeading number="07" id="faq" title="POP717 Agent FAQ" />
          <FaqAccordion items={FAQS} />
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-label="More guides">
          <SectionHeading title="Related POP717 Guides" />
          <ExploreGrid excludePath="/agent" />
        </section>
      </RevealSection>

      <BottomCtaBanner />
      <ImageLightbox image={lightbox} onClose={() => setLightbox(null)} />
    </div>
  );
}
