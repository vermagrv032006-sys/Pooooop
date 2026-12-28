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
  { id: 'official-channel', label: 'How to Contact Official POP717 Support' },
  { id: 'prepare', label: 'What to Keep Ready for Faster Help' },
  { id: 'security-center', label: 'Using Security Center' },
  { id: 'scams', label: 'How to Spot Fake Support Scams' },
  { id: 'faq', label: 'Customer Care FAQ' },
];

const FAQS: FaqItem[] = [
  {
    question: 'Does POP717 have a public customer care phone number?',
    plainAnswer: 'No verified public toll-free number is published. Always contact POP717 from inside the app via Mine → Support—numbers posted on random comment sections are commonly scams.',
    answer: 'No verified public toll-free number is published. Always contact POP717 from inside the app via Mine → Support—numbers posted on random comment sections are commonly scams.',
  },
  {
    question: 'Can pop717game.cv fix my POP717 deposit or unlock my account?',
    plainAnswer: 'No. pop717game.cv is an independent informational guide with no access to POP717 accounts, balances, or orders. Use Mine → Support inside the app for account help.',
    answer: 'No. pop717game.cv is an independent informational guide with no access to POP717 accounts, balances, or orders. Use Mine → Support inside the app for account help.',
  },
  {
    question: 'Will support ever ask for my password or OTP?',
    plainAnswer: 'No. Never give your password, OTP, UPI PIN, or remote-access app code (like AnyDesk) to anyone claiming to represent POP717.',
    answer: 'No. Never give your password, OTP, UPI PIN, or remote-access app code (like AnyDesk) to anyone claiming to represent POP717.',
  },
];

export function CustomerCarePage() {
  const [lightbox, setLightbox] = useState<LightboxImage | null>(null);
  const faqSchema = useMemo(() => FAQS.map((f) => ({ question: f.question, answer: f.plainAnswer })), []);
  usePageSeo({ path: '/customer-care', faqs: faqSchema });

  return (
    <div className="mx-auto max-w-[1000px] px-4 sm:px-6 pt-7 sm:pt-9 space-y-12">
      <HeroBanner
        showLogo
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Customer Care' }]}
        title="POP717 Customer Care & Security Center"
        subtitle="Reach POP717 support safely inside the app, gather the exact details that speed up ticket replies, and avoid impersonator scams."
        meta={`Updated ${LAST_UPDATED} · Support & safety guide`}
      />

      <TableOfContents items={TOC} defaultOpen />

      <RevealSection>
        <section aria-labelledby="official-channel" className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 space-y-4">
            <SectionHeading number="01" id="official-channel" title="How to Contact Official POP717 Support" />
            <NumberedStepList
              steps={[
                { title: 'While logged in', body: 'Open Mine in the bottom-right corner and tap Support—it is the first menu item right below your wallet card.' },
                {
                  title: 'While locked out',
                  body: (
                    <>
                      Try Forgot password on the sign-in screen first. See our{' '}
                      <Link to="/login" className="text-[#0D6EBD] font-semibold hover:underline">
                        POP717 Login Guide
                      </Link>{' '}
                      for step-by-step recovery.
                    </>
                  ),
                },
                {
                  title: 'For editorial questions about this website',
                  body: (
                    <>
                      Use our{' '}
                      <Link to="/contact" className="text-[#0D6EBD] font-semibold hover:underline">
                        Contact page
                      </Link>{' '}
                      only to report outdated guide info—never send account credentials.
                    </>
                  ),
                },
              ]}
            />
          </div>
          <div className="md:col-span-5 flex flex-col items-center">
            <RealPhoneFrame screenKey="mine" size="sm" onZoom={setLightbox} />
            <p className="mt-2.5 text-xs text-slate-500">Support &amp; Security Center in Mine (tap to zoom)</p>
          </div>
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="prepare">
          <SectionHeading number="02" id="prepare" title="What to Keep Ready for Faster Help" />
          <DataTable
            caption="Details to include in a POP717 support ticket"
            headers={['Issue type', 'Safe details to share', 'Never share']}
            rows={[
              ['Deposit not credited', 'Numeric User ID, exact ₹ amount, date/time, UTR number, receipt screenshot', 'UPI PIN, ATM PIN, OTP'],
              ['Withdrawal delay', 'Numeric User ID, Order ID from My Orders, timestamp, bank name', 'Net-banking password'],
              ['Bonus missing', 'Numeric User ID, promo name, screenshot of Events → Pending/History', 'Login password'],
              ['Login/password issue', 'Username, numeric User ID, exact error message screenshot', 'AnyDesk/screen-share access'],
            ]}
          />
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="security-center" className="space-y-4">
          <SectionHeading number="03" id="security-center" title="Using Security Center" />
          <p className="text-[15px] leading-relaxed text-slate-700 max-w-3xl">
            Inside <strong className="text-slate-900">Mine → Security Center</strong>, you can change your login password
            and review bound account security options. Update your password right away if you ever signed in on a shared
            device or accidentally clicked an unverified link.
          </p>
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="scams">
          <SectionHeading number="04" id="scams" title="How to Spot Fake Support Scams" />
          <DataTable
            caption="Real support vs impersonator scams"
            headers={['Red flag', 'Why it is a scam']}
            rows={[
              ['Messages you first on Telegram/WhatsApp', 'Official support responds to tickets you open inside the app'],
              ['Asks for a "verification fee" or "tax deposit"', 'Real payouts are never unlocked by sending extra money to a personal UPI'],
              ['Requests your password or OTP', 'Only scammers need your credentials to drain an account'],
              ['Asks you to install AnyDesk or TeamViewer', 'Remote-control apps let scammers take over your banking and UPI apps'],
            ]}
          />
          <p className="mt-4 text-sm text-slate-600">
            See also:{' '}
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
          <SectionHeading number="05" id="faq" title="Customer Care FAQ" />
          <FaqAccordion items={FAQS} />
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-label="More guides">
          <SectionHeading title="Related POP717 Guides" />
          <ExploreGrid excludePath="/customer-care" />
        </section>
      </RevealSection>

      <BottomCtaBanner />
      <ImageLightbox image={lightbox} onClose={() => setLightbox(null)} />
    </div>
  );
}
