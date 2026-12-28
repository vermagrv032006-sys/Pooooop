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
  { id: 'where-to-redeem', label: 'Two Ways to Redeem a POP717 Gift Code' },
  { id: 'events-tabs', label: 'Understanding the Events Tabs' },
  { id: 'bonus-rules', label: 'Signup Bonus & Play-Through Rules' },
  { id: 'scam-alert', label: 'Spotting Fake VIP Gift Code Scams' },
  { id: 'faq', label: 'Gift Code FAQ' },
];

const FAQS: FaqItem[] = [
  {
    question: 'Is there any difference between Gift Code and Redeem Code?',
    plainAnswer: 'No. Gift Code in the side menu and Redeem Code inside Mine both open the exact same redemption field.',
    answer: 'No. Gift Code in the side menu and Redeem Code inside Mine both open the exact same redemption field.',
  },
  {
    question: 'Why did my POP717 gift code say expired or invalid?',
    plainAnswer: 'Promotional codes are usually time-limited, single-use per account, or capped at a fixed number of claims. Also check for accidental spaces when pasting.',
    answer: 'Promotional codes are usually time-limited, single-use per account, or capped at a fixed number of claims. Also check for accidental spaces when pasting.',
  },
  {
    question: 'Can I withdraw a gift code bonus right away?',
    plainAnswer: 'Usually no. Most promo rewards carry a play-through (turnover) requirement such as 1x before the amount becomes eligible for withdrawal. Always check the reward note in Events.',
    answer: 'Usually no. Most promo rewards carry a play-through (turnover) requirement such as 1x before the amount becomes eligible for withdrawal. Always check the reward note in Events.',
  },
  {
    question: 'Why does a site ask me to pay ₹99 for a ₹5,000 VIP gift code?',
    plainAnswer: 'That is a scam. Legitimate POP717 promotional codes are never sold by third-party websites or Telegram strangers for an upfront fee.',
    answer: 'That is a scam. Legitimate POP717 promotional codes are never sold by third-party websites or Telegram strangers for an upfront fee.',
  },
];

export function GiftCodePage() {
  const [lightbox, setLightbox] = useState<LightboxImage | null>(null);
  const faqSchema = useMemo(() => FAQS.map((f) => ({ question: f.question, answer: f.plainAnswer })), []);
  usePageSeo({ path: '/gift-code', faqs: faqSchema });

  return (
    <div className="mx-auto max-w-[1000px] px-4 sm:px-6 pt-7 sm:pt-9 space-y-12">
      <HeroBanner
        showLogo
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Gift Code' }]}
        title="POP717 Gift Code, Signup Bonus & Events Guide"
        subtitle="Exact paths to redeem a POP717 gift code, how the signup bonus up to ₹999 appears inside Events, play-through rules, and how to avoid fake code sellers."
        meta={`Updated ${LAST_UPDATED} · 18+ only`}
      />

      <TableOfContents items={TOC} defaultOpen />

      <RevealSection>
        <section aria-labelledby="where-to-redeem" className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-7 space-y-5">
            <SectionHeading number="01" id="where-to-redeem" title="Two Ways to Redeem a POP717 Gift Code" />
            <p className="text-[15px] leading-relaxed text-slate-700">
              Once signed in, POP717 gives you two identical shortcuts to the redemption box:
            </p>
            <NumberedStepList
              steps={[
                { title: 'From the Side Menu', body: 'Tap the menu icon in the top-right corner of the home screen, then tap Go ! on the Gift Code card.' },
                { title: 'From the Mine tab', body: 'Tap Mine in the bottom-right corner and select Redeem Code from the account menu.' },
                { title: 'Paste without spaces and confirm', body: 'Enter the exact code, double-check uppercase letters and digits, and submit. Valid rewards appear inside Events.' },
              ]}
            />
          </div>
          <div className="md:col-span-5 flex flex-col items-center md:pt-8">
            <RealPhoneFrame screenKey="menu" size="sm" onZoom={setLightbox} />
            <p className="mt-2.5 text-xs text-slate-500">Gift Code shortcut in the side menu (tap to zoom)</p>
          </div>
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="events-tabs" className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5 order-2 md:order-1 flex flex-col items-center">
            <RealPhoneFrame screenKey="events" size="sm" onZoom={setLightbox} />
            <p className="mt-2.5 text-xs text-slate-500">POP717 Events screen (tap to zoom)</p>
          </div>
          <div className="md:col-span-7 order-1 md:order-2 space-y-5">
            <SectionHeading number="02" id="events-tabs" title="Understanding the Events Tabs" />
            <DataTable
              caption="POP717 Events tabs explained"
              headers={['Tab', 'What it shows']}
              rows={[
                ['VIP', 'Level-based upgrade perks and VIP reward records tied to your current tier.'],
                ['History', 'Completed rewards already credited, filterable by date with Time, Event Name, Reward, and Source.'],
                ['Pending', 'Rewards waiting to be claimed or still being verified—always check here before messaging Support.'],
              ]}
            />
          </div>
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="bonus-rules" className="space-y-4">
          <SectionHeading number="03" id="bonus-rules" title="Signup Bonus & Play-Through Rules" />
          <p className="text-[15px] leading-relaxed text-slate-700 max-w-3xl">
            New eligible accounts can check Events for the <strong className="text-slate-900">signup bonus up to ₹999</strong>.
            Like almost all casino-style promotions, rewards come with a{' '}
            <strong className="text-slate-900">play-through (turnover)</strong> requirement—meaning you must place a
            certain multiple of valid settled bets before requesting a withdrawal.
          </p>
          <p className="text-[15px] leading-relaxed text-slate-700">
            For worked rupee examples, read{' '}
            <Link to="/blog/understanding-play-through-before-withdrawing" className="text-[#0D6EBD] font-semibold hover:underline">
              Understanding Play-Through Before Withdrawing
            </Link>
            .
          </p>
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="scam-alert">
          <SectionHeading number="04" id="scam-alert" title="Spotting Fake VIP Gift Code Scams" />
          <DataTable
            caption="Real vs fake gift code signals"
            headers={['Signal', 'Genuine code', 'Fake / scam claim']}
            rows={[
              ['Price', 'Always free to enter', 'Asks you to pay UPI to "unlock" a code'],
              ['Where you enter it', 'Inside the POP717 app only', 'External website asking for username + password'],
              ['Realistic amount', 'Matches active Events promo tiers', 'Promises "guaranteed ₹10,000 unlimited daily code"'],
              ['Data requested', 'Code string only', 'Asks for OTP, password, or screen-share'],
            ]}
          />
          <p className="mt-4 text-sm text-slate-600">
            Read the full safety checklist:{' '}
            <Link
              to="/blog/spot-fake-pop717-gift-code-and-apk-sites"
              className="text-[#0D6EBD] font-semibold hover:underline"
            >
              How to Spot Fake POP717 Gift Code &amp; APK Sites
            </Link>
            .
          </p>
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="faq">
          <SectionHeading number="05" id="faq" title="Gift Code FAQ" />
          <FaqAccordion items={FAQS} />
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-label="More guides">
          <SectionHeading title="Related POP717 Guides" />
          <ExploreGrid excludePath="/gift-code" />
        </section>
      </RevealSection>

      <BottomCtaBanner />
      <ImageLightbox image={lightbox} onClose={() => setLightbox(null)} />
    </div>
  );
}
