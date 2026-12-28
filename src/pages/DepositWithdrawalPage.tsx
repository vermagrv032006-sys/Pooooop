import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { LAST_UPDATED } from '../data/siteConfig';
import { usePageSeo } from '../hooks/usePageSeo';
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
  { id: 'wallet-buttons', label: 'Where the POP717 Wallet Lives' },
  { id: 'deposit-steps', label: 'How Deposits Work' },
  { id: 'pre-withdrawal', label: 'Pre-Withdrawal Checklist' },
  { id: 'play-through', label: 'Play-Through (Turnover) Examples' },
  { id: 'tracking', label: 'Tracking My Orders & Reports' },
  { id: 'delays', label: 'Common Delay Causes & Fixes' },
  { id: 'faq', label: 'Deposit & Withdrawal FAQ' },
];

const FAQS: FaqItem[] = [
  {
    question: 'What currency does the POP717 wallet use?',
    plainAnswer: 'POP717 uses a single Indian Rupee (INR ₹) wallet shared across all slots, live tables, crash games, cards, and fishing studios.',
    answer: 'POP717 uses a single Indian Rupee (INR ₹) wallet shared across all slots, live tables, crash games, cards, and fishing studios.',
  },
  {
    question: 'Why is my withdrawal request blocked even though I have balance?',
    plainAnswer: 'The most common reason is unfinished play-through (turnover) on a recent deposit or active bonus. Check Events and Reports before retrying.',
    answer: 'The most common reason is unfinished play-through (turnover) on a recent deposit or active bonus. Check Events and Reports before retrying.',
  },
  {
    question: 'Where do I check if a deposit or withdrawal is still pending?',
    plainAnswer: 'Open Mine → My Orders to view the current status and reference ID of every deposit and withdrawal.',
    answer: 'Open Mine → My Orders to view the current status and reference ID of every deposit and withdrawal.',
  },
  {
    question: 'What should I keep ready if a deposit takes too long?',
    plainAnswer: 'Save the UTR/reference number, exact rupee amount, date/time, and payment receipt screenshot, then submit them only via Mine → Support.',
    answer: (
      <>
        Save the UTR/reference number, exact rupee amount, date/time, and payment receipt screenshot, then submit them
        only via <strong>Mine → Support</strong>. See our{' '}
        <Link to="/customer-care" className="text-[#0D6EBD] font-semibold hover:underline">
          Customer Care Guide
        </Link>
        .
      </>
    ),
  },
];

export function DepositWithdrawalPage() {
  const [lightbox, setLightbox] = useState<LightboxImage | null>(null);
  const faqSchema = useMemo(() => FAQS.map((f) => ({ question: f.question, answer: f.plainAnswer })), []);
  usePageSeo({ path: '/deposit-withdrawal', faqs: faqSchema });

  return (
    <div className="mx-auto max-w-[1000px] px-4 sm:px-6 pt-7 sm:pt-9 space-y-12">
      <HeroBanner
        showLogo
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Deposit & Withdrawal' }]}
        title="POP717 Deposit & Withdrawal: Wallet Guide"
        subtitle="Where the Deposit and Withdraw buttons live inside Mine, what to verify before requesting a payout, how play-through math works, and how to read My Orders."
        meta={`Updated ${LAST_UPDATED} · INR (₹) wallet · 18+ only`}
      />

      <TableOfContents items={TOC} defaultOpen />

      <RevealSection>
        <section aria-labelledby="wallet-buttons" className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 space-y-4">
            <SectionHeading number="01" id="wallet-buttons" title="Where the POP717 Wallet Lives" />
            <p className="text-[15px] leading-relaxed text-slate-700">
              Open <strong className="text-slate-900">Mine</strong> from the bottom-right corner. Your current rupee
              balance sits at the top left (with a circular refresh icon beside it) and directly below sit the two main
              wallet buttons: <strong className="text-slate-900">Deposit</strong> and{' '}
              <strong className="text-slate-900">Withdraw</strong>. You can also tap Deposit in the bottom bar from any
              screen.
            </p>
            <p className="text-sm text-slate-600">
              Always verify your active payment channels inside the official POP717 app before transferring. Never send
              money to personal UPI IDs shared over social media.
            </p>
          </div>
          <div className="md:col-span-5 flex flex-col items-center">
            <RealPhoneFrame screenKey="mine" size="sm" onZoom={setLightbox} />
            <p className="mt-2.5 text-xs text-slate-500">POP717 Deposit &amp; Withdraw wallet inside Mine (tap to zoom)</p>
          </div>
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="deposit-steps">
          <SectionHeading number="02" id="deposit-steps" title="How Deposits Work" />
          <NumberedStepList
            steps={[
              { title: 'Open Deposit inside Mine', body: 'Confirm your logged-in User ID matches your account before choosing a payment channel.' },
              { title: 'Select an available channel and exact amount', body: 'Pick one of the active INR methods shown in-app and stick to your preset budget.' },
              { title: 'Save the confirmation receipt', body: 'Keep the UTR/reference ID and timestamp until the balance updates.' },
              { title: 'Refresh balance and verify', body: 'Tap the circular refresh icon next to Balance in Mine, or check Mine → My Orders.' },
            ]}
          />
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="pre-withdrawal">
          <SectionHeading number="03" id="pre-withdrawal" title="Pre-Withdrawal Checklist" />
          <NumberedStepList
            steps={[
              { title: 'Confirm play-through is complete', body: 'Unfinished turnover on a deposit or bonus is the #1 reason payouts are declined or delayed.' },
              { title: 'Check account holder name match', body: 'Ensure your linked bank/UPI details belong to you with zero typos in account number or IFSC.' },
              { title: 'Exit active games first', body: 'Close any open live table or crash round so unsettled bets return cleanly to your main rupee wallet.' },
              { title: 'Submit one clean request', body: 'Avoid submitting repeated duplicate requests while an earlier order is still marked pending.' },
            ]}
          />
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="play-through">
          <SectionHeading number="04" id="play-through" title="Play-Through (Turnover) Examples" />
          <DataTable
            caption="Sample POP717 turnover calculations"
            headers={['Amount', 'Rule', 'Required valid bets', 'Notes']}
            numericCols={[0, 2]}
            rows={[
              ['₹100 bonus', '1x turnover', '₹100', 'Total settled wagers (wins + losses both count)'],
              ['₹500 deposit', '1x turnover', '₹500', 'Standard deposit play-through before payout'],
              ['₹500 deposit', '3x turnover', '₹1,500', 'Applies when a 3x promo/agent rule is active'],
              ['₹1,000 bonus', '1x turnover', '₹1,000', 'Always check exact rule shown in Events'],
            ]}
          />
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="tracking">
          <SectionHeading number="05" id="tracking" title="Tracking My Orders & Reports" />
          <DataTable
            caption="Difference between My Orders and Reports"
            headers={['Menu', 'Location', 'Best used for']}
            rows={[
              ['My Orders', 'Mine → My Orders', 'Checking whether each deposit or withdrawal is pending, completed, or failed.'],
              ['Reports', 'Mine → Reports', 'Reviewing your combined history of deposits, bets, wins, and withdrawals.'],
              ['Events', 'Bottom bar → Events', 'Confirming bonus credits, VIP perks, and any Pending rewards.'],
            ]}
          />
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="delays">
          <SectionHeading number="06" id="delays" title="Common Delay Causes & Fixes" />
          <DataTable
            caption="POP717 wallet troubleshooting"
            headers={['Situation', 'Typical cause', 'What to do']}
            rows={[
              ['Deposit succeeded but balance is ₹0', 'Bank settlement lag or unrefreshed view', 'Tap refresh, wait 5–10 minutes, check My Orders, then send UTR to Mine → Support'],
              ['Withdrawal pending', 'Bank processing queue or routine review', 'Wait within the stated window; avoid submitting extra requests'],
              ['Withdrawal rejected', 'Incomplete turnover or typo in bank/IFSC', 'Verify play-through and payout details before trying again'],
            ]}
          />
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="faq">
          <SectionHeading number="07" id="faq" title="Deposit & Withdrawal FAQ" />
          <FaqAccordion items={FAQS} />
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-label="More guides">
          <SectionHeading title="Related POP717 Guides" />
          <ExploreGrid excludePath="/deposit-withdrawal" />
        </section>
      </RevealSection>

      <BottomCtaBanner />
      <ImageLightbox image={lightbox} onClose={() => setLightbox(null)} />
    </div>
  );
}
