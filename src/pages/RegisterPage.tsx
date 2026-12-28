import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Gift, Sparkles, Trophy, Zap } from 'lucide-react';
import { LAST_UPDATED } from '../data/siteConfig';
import { usePageSeo } from '../hooks/usePageSeo';
import { HighlightsTicker, RegisterBonusShowcase } from '../components/ActionShowcaseCard';
import { RealPhoneFrame } from '../components/PhoneMockups';
import {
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
  SectionHeading,
  TableOfContents,
} from '../components/UiBlocks';

const TOC = [
  { id: 'bonus-overview', label: 'POP717 Bonus Highlights' },
  { id: 'before-you-start', label: 'What You Need Before Registering' },
  { id: 'register-steps', label: 'Step-by-Step Registration' },
  { id: 'app-screens', label: 'Where Register & Events Appear' },
  { id: 'first-10-minutes', label: 'Your First 10 Minutes Checklist' },
  { id: 'mistakes', label: 'Common Registration Mistakes to Avoid' },
  { id: 'faq', label: 'Registration FAQ' },
];

const BONUS_HIGHLIGHTS = [
  {
    icon: Gift,
    title: 'Signup Bonus',
    amount: 'Up to ₹999',
    detail: 'Eligible new accounts can check the Events tab (VIP, History, Pending) after signing up.',
    tone: 'border-amber-300 bg-amber-50/70 text-amber-900',
    iconTone: 'bg-amber-400 text-slate-950',
  },
  {
    icon: Zap,
    title: 'Extra Agent Bonus',
    amount: '10% Extra',
    detail: 'Calculated daily on total 3x direct-downline recharges (1st + 2nd + 3rd) with 1x turnover.',
    tone: 'border-sky-300 bg-sky-50/70 text-sky-950',
    iconTone: 'bg-[#0D6EBD] text-white',
  },
  {
    icon: Sparkles,
    title: 'Daily Agent Salary',
    amount: 'Up to ₹60,000',
    detail: 'From 5 team members / ₹2,000 deposit (₹350/day) up to 500 members / ₹5,00,000 (₹60,000/day).',
    tone: 'border-purple-300 bg-purple-50/70 text-purple-950',
    iconTone: 'bg-purple-600 text-white',
  },
  {
    icon: Trophy,
    title: 'POP Lucky Lottery',
    amount: '₹2,50,000 Jackpot',
    detail: '1 valid referral earns 2 free lottery tickets on the published POP717 Agent Rewards chart.',
    tone: 'border-emerald-300 bg-emerald-50/70 text-emerald-950',
    iconTone: 'bg-emerald-600 text-white',
  },
];

const FAQS: FaqItem[] = [
  {
    question: 'Is an invite code mandatory to register on POP717?',
    plainAnswer:
      'An invite code is usually optional. If a friend or agent gave you a referral link or code, enter it during sign-up—it normally cannot be added afterward.',
    answer:
      'An invite code is usually optional. If a friend or agent gave you a referral link or code, enter it during sign-up—it normally cannot be added afterward.',
  },
  {
    question: 'How much signup bonus can new POP717 players get?',
    plainAnswer:
      'Published POP717 details list a signup bonus of up to ₹999, tracked inside the Events tab (VIP, History, and Pending). Check the exact turnover rule before withdrawing.',
    answer:
      'Published POP717 details list a signup bonus of up to ₹999, tracked inside the Events tab (VIP, History, and Pending). Check the exact turnover rule before withdrawing.',
  },
  {
    question: 'Can I register two POP717 accounts on the same phone?',
    plainAnswer:
      'No. Creating multiple accounts from the same phone, IP address, or payout details violates anti-fraud rules and can cause bonuses or withdrawals to be suspended.',
    answer:
      'No. Creating multiple accounts from the same phone, IP address, or payout details violates anti-fraud rules and can cause bonuses or withdrawals to be suspended.',
  },
  {
    question: 'What is the minimum age to join POP717?',
    plainAnswer: 'You must be at least 18 years old to register or use POP717.',
    answer: 'You must be at least 18 years old to register or use POP717.',
  },
  {
    question: 'Where do I claim the signup bonus after registering?',
    plainAnswer:
      'Open the Events tab from the bottom navigation bar and check the VIP, History, and Pending tabs for any eligible welcome bonus up to ₹999.',
    answer: (
      <>
        Open the <strong>Events</strong> tab from the bottom navigation bar and check the VIP, History, and Pending tabs
        for any eligible welcome bonus up to ₹999. See our{' '}
        <Link to="/gift-code" className="text-[#0D6EBD] font-semibold hover:underline">
          Gift Code &amp; Bonus Guide
        </Link>
        .
      </>
    ),
  },
];

export function RegisterPage() {
  const [lightbox, setLightbox] = useState<LightboxImage | null>(null);
  const faqSchema = useMemo(() => FAQS.map((f) => ({ question: f.question, answer: f.plainAnswer })), []);
  usePageSeo({ path: '/register', faqs: faqSchema });

  return (
    <div className="mx-auto max-w-[1000px] px-4 sm:px-6 pt-7 sm:pt-9 space-y-12">
      <HeroBanner
        showLogo
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Register' }]}
        title="POP717 Register Now: Bonus Guide & Account Setup"
        subtitle="See the complete POP717 bonus lineup—up to ₹999 signup bonus, 10% extra agent bonus, ₹60,000 daily salary, and ₹2,50,000 Lucky Lottery jackpot—plus clean step-by-step setup."
        meta={`Updated ${LAST_UPDATED} · Adults 18+ only`}
      />

      <HighlightsTicker />

      {/* Main Glowing Register Now & Download APK Bonus Panel (preview mode — nothing opens externally) */}
      <RevealSection immediate>
        <RegisterBonusShowcase
          heading="POP717 Register Now — Up to ₹999 Welcome Bonus"
          subheading="All key POP717 rewards highlighted below. Clicking Register Now or Download APK stays safely in preview mode on this page without opening any external link or form."
        />
      </RevealSection>

      <TableOfContents items={TOC} defaultOpen />

      {/* Detailed Bonus Cards */}
      <RevealSection>
        <section aria-labelledby="bonus-overview" className="space-y-5">
          <SectionHeading
            number="01"
            id="bonus-overview"
            title="POP717 Bonus Breakdown"
            subtitle="Summary of the published welcome, invitation, and agent bonus tiers. Always check live terms and play-through inside Events."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {BONUS_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`card-lift rounded-2xl border p-5 flex items-start gap-4 ${item.tone}`}
                >
                  <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl shadow-sm ${item.iconTone}`}>
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-extrabold uppercase tracking-wider opacity-80">{item.title}</p>
                    <p className="font-display text-2xl font-extrabold tabular-nums">{item.amount}</p>
                    <p className="text-sm leading-relaxed opacity-90">{item.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="text-sm text-slate-600">
            Want all 6 purple-and-gold reward charts and the Daily Salary calculator? Visit the{' '}
            <Link to="/agent" className="text-[#0D6EBD] font-semibold hover:underline">
              POP717 Agent Rewards Program page
            </Link>
            .
          </p>
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="before-you-start">
          <SectionHeading number="02" id="before-you-start" title="What You Need Before Registering" />
          <DataTable
            caption="POP717 registration requirements"
            headers={['Field', 'Required?', 'What to keep in mind']}
            rows={[
              ['Username', 'Yes', 'Permanent—cannot be edited after sign-up. Keep it simple and write it down.'],
              ['Password', 'Yes', 'Use a unique mix of letters and numbers not used on email or banking apps.'],
              ['Invite Code', 'Optional', 'If referred by a friend, enter their code now; it cannot usually be added later.'],
              ['Age confirmation', 'Yes', 'Must be 18+ and allowed to play under your local state rules.'],
            ]}
          />
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="register-steps">
          <SectionHeading number="03" id="register-steps" title="Step-by-Step Registration" />
          <NumberedStepList
            steps={[
              {
                title: 'Open POP717 and tap Login / Register',
                body: (
                  <>
                    First check the{' '}
                    <Link to="/app-download" className="text-[#0D6EBD] font-semibold hover:underline">
                      POP717 App Download Guide
                    </Link>
                    , then tap the Welcome bar button and switch to the Register tab.
                  </>
                ),
              },
              { title: 'Pick your permanent username', body: 'Choose a clear username without spaces and save it securely before pressing submit.' },
              { title: 'Create a strong password', body: 'Enter your chosen password and confirm it accurately.' },
              { title: 'Add an invite code (optional)', body: 'Leave blank if you have none, or confirm the referral code if opening a friend’s link.' },
              { title: 'Submit and save your numeric ID', body: 'Once inside, open Mine to copy and store your numeric User ID for future support reference.' },
            ]}
          />
        </section>
      </RevealSection>

      {/* Real app screens */}
      <RevealSection>
        <section aria-labelledby="app-screens" className="space-y-6">
          <SectionHeading
            number="04"
            id="app-screens"
            title="Where Register & Events Bonus Appear"
            subtitle="Tap either phone to inspect the real POP717 screens in full screen."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col items-center gap-3">
              <RealPhoneFrame screenKey="home" size="sm" onZoom={setLightbox} />
              <p className="text-xs font-semibold text-slate-600 text-center">
                Welcome bar with Login / Register button on Home
              </p>
            </div>
            <div className="flex flex-col items-center gap-3">
              <RealPhoneFrame screenKey="events" size="sm" onZoom={setLightbox} />
              <p className="text-xs font-semibold text-slate-600 text-center">
                Events tab showing VIP, History &amp; Pending bonuses
              </p>
            </div>
          </div>
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="first-10-minutes">
          <SectionHeading number="05" id="first-10-minutes" title="Your First 10 Minutes Checklist" />
          <NumberedStepList
            steps={[
              { title: 'Copy your numeric ID', body: 'Open Mine in the bottom-right corner and tap the copy icon next to ID.' },
              {
                title: 'Pick your language',
                body: (
                  <>
                    Go to <strong>Mine → Language</strong> to choose English or Hindi. See the{' '}
                    <Link
                      to="/blog/pop717-hindi-english-interface-tour"
                      className="text-[#0D6EBD] font-semibold hover:underline"
                    >
                      Hindi &amp; English interface tour
                    </Link>
                    .
                  </>
                ),
              },
              { title: 'Check the Events tab', body: 'Inspect VIP, History, and Pending to see any welcome reward terms and play-through requirements.' },
              {
                title: 'Review wallet rules before depositing',
                body: (
                  <>
                    Read the{' '}
                    <Link to="/deposit-withdrawal" className="text-[#0D6EBD] font-semibold hover:underline">
                      Deposit &amp; Withdrawal Guide
                    </Link>{' '}
                    so you know how turnover, My Orders, and payout checks work.
                  </>
                ),
              },
              { title: 'Set a personal spending limit', body: 'Decide your monthly entertainment budget upfront and stick to it.' },
            ]}
          />
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="mistakes">
          <SectionHeading number="06" id="mistakes" title="Common Registration Mistakes to Avoid" />
          <DataTable
            caption="Common POP717 sign-up mistakes"
            headers={['Mistake', 'Why it causes trouble', 'Better approach']}
            rows={[
              ['Forgetting your username', 'Login requires username + password, not just phone', 'Save both username and numeric ID immediately'],
              ['Making a second account for bonuses', 'Triggers anti-fraud review across matching IP/device', 'Maintain strictly one personal account'],
              ['Using someone else’s bank/UPI', 'Name mismatch can delay or block withdrawals', 'Only use payment accounts in your own name'],
              ['Registering on a clone link', 'Risk of phishing or fake deposit prompts', 'Verify the official app bar before typing any details'],
            ]}
          />
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="faq">
          <SectionHeading number="07" id="faq" title="Registration FAQ" />
          <FaqAccordion items={FAQS} />
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-label="More guides">
          <SectionHeading title="Related POP717 Guides" />
          <ExploreGrid excludePath="/register" />
        </section>
      </RevealSection>

      <BottomCtaBanner />
      <ImageLightbox image={lightbox} onClose={() => setLightbox(null)} />
    </div>
  );
}
