import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { LAST_UPDATED } from '../data/siteConfig';
import { usePageSeo } from '../hooks/usePageSeo';
import {
  BottomCtaBanner,
  DataTable,
  ExploreGrid,
  FaqAccordion,
  FaqItem,
  HeroBanner,
  NumberedStepList,
  RevealSection,
  SectionHeading,
  TableOfContents,
} from '../components/UiBlocks';

const DOWNLOAD_TOC = [
  { id: 'overview', label: 'Vivi Win Overview at a Glance' },
  { id: 'android-install', label: 'Android APK Install Steps' },
  { id: 'iphone-install', label: 'iPhone Safari Setup' },
  { id: 'bonus-rules', label: 'Bonus & Play-Through Overview' },
  { id: 'compare-pop717', label: 'Vivi Win vs POP717' },
  { id: 'faq', label: 'Vivi Win Download FAQ' },
];

const DOWNLOAD_FAQS: FaqItem[] = [
  {
    question: 'Is Vivi Win on the Google Play Store?',
    plainAnswer: 'No. Like similar real-money gaming apps in India, Vivi Win is normally installed via its official web app install banner on Android or Safari Add to Home Screen on iPhone.',
    answer: 'No. Like similar real-money gaming apps in India, Vivi Win is normally installed via its official web app install banner on Android or Safari Add to Home Screen on iPhone.',
  },
  {
    question: 'How does Vivi Win differ from POP717?',
    plainAnswer: 'Vivi Win emphasizes WinGo, K3, and 5D colour prediction rounds with phone-number login. POP717 offers a broader 2,785+ multi-studio slots and live-casino catalog with username login.',
    answer: 'Vivi Win emphasizes WinGo, K3, and 5D colour prediction rounds with phone-number login. POP717 offers a broader 2,785+ multi-studio slots and live-casino catalog with username login.',
  },
  {
    question: 'Can I install a Vivi Win mod or predictor APK?',
    plainAnswer: 'No. Predictor and mod APKs cannot predict server-side results and commonly steal login credentials or UPI details.',
    answer: 'No. Predictor and mod APKs cannot predict server-side results and commonly steal login credentials or UPI details.',
  },
];

export function ViviWinDownloadPage() {
  const faqSchema = useMemo(() => DOWNLOAD_FAQS.map((f) => ({ question: f.question, answer: f.plainAnswer })), []);
  usePageSeo({ path: '/vivi-win-game-download', faqs: faqSchema });

  return (
    <div className="mx-auto max-w-[1000px] px-4 sm:px-6 pt-7 sm:pt-9 space-y-12">
      <HeroBanner
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'All Apps', to: '/all-apps' },
          { label: 'Vivi Win Game Download' },
        ]}
        title="Vivi Win Game Download: App, Login, Register & Bonus Guide"
        subtitle="How to install Vivi Win on Android and iPhone, check WinGo/K3/5D rooms, understand bonus play-through rules, and compare Vivi Win side by side with POP717."
        meta={`Updated ${LAST_UPDATED} · Adults 18+ only`}
      />

      <TableOfContents items={DOWNLOAD_TOC} defaultOpen />

      <RevealSection>
        <section aria-labelledby="overview">
          <SectionHeading number="01" id="overview" title="Vivi Win Overview at a Glance" />
          <DataTable
            caption="Vivi Win quick overview"
            headers={['Feature', 'Details']}
            rows={[
              ['Primary focus', 'WinGo, K3, 5D colour-prediction rounds, selected slots & sports'],
              ['Login style', 'Mobile phone number + password'],
              ['Currency & language', 'INR (₹) · English & Hindi'],
              ['Supported devices', 'Android APK, iPhone Safari Web App, mobile browser'],
              ['Account link', 'Separate platform—accounts do not carry over from POP717'],
            ]}
          />
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="android-install">
          <SectionHeading number="02" id="android-install" title="Android APK Install Steps" />
          <NumberedStepList
            steps={[
              { title: 'Open the official web lobby in Chrome', body: 'Avoid in-app browsers inside Telegram or WhatsApp; copy the link directly into Chrome.' },
              { title: 'Tap the Download App icon', body: 'Select the official download banner inside the lobby header instead of random APK mirror blogs.' },
              { title: 'Allow unknown installs for Chrome once', body: 'If Android prompts, enable Install unknown apps solely for Chrome and confirm installation.' },
              { title: 'Launch and switch off the permission', body: 'Open Vivi Win, sign in, and turn the Chrome unknown-app toggle back off afterward.' },
            ]}
          />
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="iphone-install">
          <SectionHeading number="03" id="iphone-install" title="iPhone Safari Setup" />
          <NumberedStepList
            steps={[
              { title: 'Launch Safari', body: 'Open Vivi Win in Apple Safari rather than Chrome or Instagram browser.' },
              { title: 'Tap Share → Add to Home Screen', body: 'Save the web app shortcut to your home screen for one-tap full-screen launching.' },
            ]}
          />
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="bonus-rules" className="space-y-4">
          <SectionHeading number="04" id="bonus-rules" title="Bonus & Play-Through Overview" />
          <p className="text-[15px] leading-relaxed text-slate-700 max-w-3xl">
            Most welcome bonuses, recharge rebates, and gift codes require completing a <strong className="text-slate-900">turnover (play-through)</strong> multiple before withdrawing. Always inspect the exact multiplier inside the promotion screen before depositing, and never pay third parties for guaranteed &ldquo;VIP codes.&rdquo;
          </p>
          <p className="text-sm text-slate-600">
            Already installed? Read{' '}
            <Link to="/vivi-win-login-register" className="text-[#0D6EBD] font-semibold hover:underline">
              Vivi Win Login &amp; Register: Sign In, Invite Code &amp; Fixes
            </Link>
            .
          </p>
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="compare-pop717">
          <SectionHeading number="05" id="compare-pop717" title="Vivi Win vs POP717" />
          <DataTable
            caption="Vivi Win compared with POP717"
            headers={['Feature', 'Vivi Win', 'POP717']}
            rows={[
              ['Core game style', 'WinGo, K3, 5D & mini games', '2,785+ slots, 138 live tables, crash & fishing'],
              ['Login method', 'Phone number + password', 'Username + password'],
              ['Game studios', 'Mixed lottery + selected slots', '24 studios (PP, PG Soft, JILI, AG, Hacksaw, etc.)'],
              ['Guide hub', 'Compare on All Apps', 'Full walkthrough on POP717 Home'],
            ]}
          />
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="faq">
          <SectionHeading number="06" id="faq" title="Vivi Win Download FAQ" />
          <FaqAccordion items={DOWNLOAD_FAQS} />
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-label="More guides">
          <SectionHeading title="Explore More on POP717" />
          <ExploreGrid />
        </section>
      </RevealSection>

      <BottomCtaBanner />
    </div>
  );
}

const LOGIN_TOC = [
  { id: 'register-steps', label: 'How to Register on Vivi Win' },
  { id: 'login-steps', label: 'How to Log In' },
  { id: 'invite-code', label: 'Where the Invite Code Goes' },
  { id: 'common-fixes', label: 'Common Login & OTP Fixes' },
  { id: 'faq', label: 'Vivi Win Login FAQ' },
];

const LOGIN_FAQS: FaqItem[] = [
  {
    question: 'Do I use my phone number or username on Vivi Win?',
    plainAnswer: 'Vivi Win uses your registered 10-digit mobile number and password (unlike POP717, which uses a permanent username and password).',
    answer: 'Vivi Win uses your registered 10-digit mobile number and password (unlike POP717, which uses a permanent username and password).',
  },
  {
    question: 'Can I add a Vivi Win invite code after registration?',
    plainAnswer: 'No. Invite codes must be entered during initial sign-up and normally cannot be linked afterward.',
    answer: 'No. Invite codes must be entered during initial sign-up and normally cannot be linked afterward.',
  },
  {
    question: 'What if I forgot my Vivi Win password?',
    plainAnswer: 'Use the Forgot Password option on the sign-in screen to reset using your linked mobile number or contact official in-app customer support.',
    answer: 'Use the Forgot Password option on the sign-in screen to reset using your linked mobile number or contact official in-app customer support.',
  },
];

export function ViviWinLoginPage() {
  const faqSchema = useMemo(() => LOGIN_FAQS.map((f) => ({ question: f.question, answer: f.plainAnswer })), []);
  usePageSeo({ path: '/vivi-win-login-register', faqs: faqSchema });

  return (
    <div className="mx-auto max-w-[1000px] px-4 sm:px-6 pt-7 sm:pt-9 space-y-12">
      <HeroBanner
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'All Apps', to: '/all-apps' },
          { label: 'Vivi Win Login & Register' },
        ]}
        title="Vivi Win Login & Register: Sign In, Invite Code & Fixes"
        subtitle="Step-by-step instructions to register a Vivi Win account, sign in with your mobile number, enter an invite code, and troubleshoot password or OTP errors."
        meta={`Updated ${LAST_UPDATED} · Never share passwords or OTPs`}
      />

      <TableOfContents items={LOGIN_TOC} defaultOpen />

      <RevealSection>
        <section aria-labelledby="register-steps">
          <SectionHeading number="01" id="register-steps" title="How to Register on Vivi Win" />
          <NumberedStepList
            steps={[
              { title: 'Open the official app or web link', body: 'Verify you are on the genuine lobby before entering any personal details.' },
              { title: 'Enter your active mobile number', body: 'Make sure the SIM is yours so you can recover your account later.' },
              { title: 'Set a strong unique password', body: 'Avoid reusing banking, UPI, or Gmail passwords.' },
              { title: 'Enter an invite code (optional)', body: 'Add a referral code now if you have one—it normally cannot be applied later.' },
              { title: 'Confirm registration and save details', body: 'Record your User ID inside the account menu for future support requests.' },
            ]}
          />
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="login-steps">
          <SectionHeading number="02" id="login-steps" title="How to Log In" />
          <NumberedStepList
            steps={[
              { title: 'Tap Log In on the header or Account tab', body: 'Open the standard sign-in tab.' },
              { title: 'Verify the country code (+91)', body: 'Type your registered 10-digit number without extra spaces.' },
              { title: 'Type your password carefully', body: 'Watch out for auto-capitalization on mobile keyboards.' },
            ]}
          />
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="invite-code" className="space-y-4">
          <SectionHeading number="03" id="invite-code" title="Where the Invite Code Goes" />
          <p className="text-[15px] leading-relaxed text-slate-700 max-w-3xl">
            During sign-up, the <strong className="text-slate-900">Invite Code</strong> box sits directly beneath the confirm-password field. If you arrived through a friend’s link, it auto-fills—double-check the code before tapping Register.
          </p>
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="common-fixes">
          <SectionHeading number="04" id="common-fixes" title="Common Login & OTP Fixes" />
          <DataTable
            caption="Troubleshooting Vivi Win sign-in errors"
            headers={['Issue', 'Common reason', 'Recommended fix']}
            rows={[
              ['Wrong phone or password', 'Missing +91 or keyboard caps lock', 'Check country code and retype password carefully'],
              ['OTP not received', 'Network lag or DND SMS filter', 'Wait 60 seconds, toggle airplane mode, then retry once'],
              ['Account temporarily frozen', 'Too many failed password attempts', 'Wait for the cooldown window before using Forgot Password'],
              ['Blank captcha or slow load', 'VPN or weak signal', 'Disable VPN and switch between Wi-Fi and 4G/5G'],
            ]}
          />
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="faq">
          <SectionHeading number="05" id="faq" title="Vivi Win Login FAQ" />
          <FaqAccordion items={LOGIN_FAQS} />
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-label="More guides">
          <SectionHeading title="Related Guides" />
          <div className="mb-4">
            <Link to="/vivi-win-game-download" className="text-sm font-semibold text-[#0D6EBD] hover:underline">
              ← Back to Vivi Win Game Download Guide
            </Link>
          </div>
          <ExploreGrid />
        </section>
      </RevealSection>

      <BottomCtaBanner />
    </div>
  );
}
