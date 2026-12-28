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
  { id: 'where-is-login', label: 'Where Is the POP717 Login Button?' },
  { id: 'login-steps', label: 'How to Sign In Step by Step' },
  { id: 'common-errors', label: 'Login Errors & Recovery Fixes' },
  { id: 'security', label: 'Account Security Best Practices' },
  { id: 'faq', label: 'POP717 Login FAQ' },
];

const FAQS: FaqItem[] = [
  {
    question: 'Do I log in to POP717 with my phone number or username?',
    plainAnswer:
      'POP717 uses a username and password rather than a phone number OTP for standard sign-in. Enter the exact username you chose during registration.',
    answer:
      'POP717 uses a username and password rather than a phone number OTP for standard sign-in. Enter the exact username you chose during registration.',
  },
  {
    question: 'Can I change my POP717 username later?',
    plainAnswer:
      'No. Your username is permanent once created. You can update your password inside Mine → Security Center, so keep your username recorded safely.',
    answer:
      'No. Your username is permanent once created. You can update your password inside Mine → Security Center, so keep your username recorded safely.',
  },
  {
    question: 'What if I forgot my POP717 password?',
    plainAnswer:
      'Tap Forgot password on the login screen and follow the on-screen recovery prompt. If your account stays locked, prepare your user ID and reach official Support.',
    answer:
      'Tap Forgot password on the login screen and follow the on-screen recovery prompt. If your account stays locked, prepare your user ID and reach official Support.',
  },
  {
    question: 'Why does the Login button disappear after I sign in?',
    plainAnswer:
      'Once authenticated, the Welcome bar switches from a guest Login button to your account summary. Open the Mine tab in the bottom-right corner to view your balance, ID, and Log out button.',
    answer:
      'Once authenticated, the Welcome bar switches from a guest Login button to your account summary. Open the Mine tab in the bottom-right corner to view your balance, ID, and Log out button.',
  },
];

export function LoginPage() {
  const [lightbox, setLightbox] = useState<LightboxImage | null>(null);
  const faqSchema = useMemo(() => FAQS.map((f) => ({ question: f.question, answer: f.plainAnswer })), []);
  usePageSeo({ path: '/login', faqs: faqSchema });

  return (
    <div className="mx-auto max-w-[1000px] px-4 sm:px-6 pt-7 sm:pt-9 space-y-12">
      <HeroBanner
        showLogo
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Login' }]}
        title="POP717 Login: Username Sign In & Recovery Guide"
        subtitle="Where to locate the POP717 login button, how username sign-in works, and what to do if you forget your password or see an error."
        meta={`Updated ${LAST_UPDATED} · Never enter your real password on third-party blogs`}
      />

      <TableOfContents items={TOC} defaultOpen />

      <RevealSection>
        <section aria-labelledby="where-is-login" className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 space-y-4">
            <SectionHeading number="01" id="where-is-login" title="Where Is the POP717 Login Button?" />
            <p className="text-[15px] leading-relaxed text-slate-700">
              On the POP717 home screen, the blue <strong className="text-slate-900">Login</strong> button sits inside the{' '}
              <strong className="text-slate-900">Welcome</strong> bar directly beneath the POP717 header and top install
              strip. You can also trigger the login prompt automatically by tapping{' '}
              <strong className="text-slate-900">Mine</strong> or <strong className="text-slate-900">Deposit</strong> in
              the bottom bar while signed out.
            </p>
            <p className="text-[15px] leading-relaxed text-slate-700">
              If you do not have an account yet, follow our{' '}
              <Link to="/register" className="text-[#0D6EBD] font-semibold hover:underline">
                POP717 Register Guide
              </Link>{' '}
              first—creating duplicate accounts from the same device or IP can trigger bonus-abuse locks.
            </p>
          </div>
          <div className="md:col-span-5 flex flex-col items-center">
            <RealPhoneFrame screenKey="home" size="sm" onZoom={setLightbox} />
            <p className="mt-2.5 text-xs text-slate-500">Welcome bar with Login button (tap to zoom)</p>
          </div>
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="login-steps">
          <SectionHeading number="02" id="login-steps" title="How to Sign In Step by Step" />
          <NumberedStepList
            steps={[
              { title: 'Open the official POP717 app', body: 'Check that you are launching the installed app from the official install bar or verified bookmark—never a link from an unknown DM.' },
              { title: 'Tap Login', body: 'Press Login on the right side of the Welcome strip.' },
              { title: 'Enter your exact username', body: 'Type the username without accidental leading or trailing spaces. Double-check letter casing.' },
              { title: 'Enter your password and confirm', body: 'Type your password, complete any verification prompt if shown, and confirm to return to the lobby.' },
              { title: 'Verify your ID in Mine', body: 'Open Mine and confirm your user ID and rupee balance match your account before tapping Deposit.' },
            ]}
          />
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="common-errors">
          <SectionHeading number="03" id="common-errors" title="Login Errors & Recovery Fixes" />
          <DataTable
            caption="POP717 login troubleshooting"
            headers={['Issue', 'Common reason', 'Recommended fix']}
            rows={[
              ['Invalid username or password', 'Extra space, auto-capitalization, or phone number typed instead of username', 'Retype carefully using your registered username; check keyboard caps'],
              ['Forgot password', 'Password saved on an older phone', 'Tap Forgot password on the sign-in screen to reset'],
              ['Account locked after retries', 'Multiple failed password attempts', 'Wait for the cooldown window, then reset password instead of guessing'],
              ['Verification captcha not loading', 'Slow mobile data or VPN interference', 'Switch between Wi-Fi and 4G/5G and temporarily turn off VPN'],
              ['Logged out repeatedly', 'Signed in on a second device or incognito window', 'Stay signed in on one primary device'],
            ]}
          />
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="security">
          <SectionHeading number="04" id="security" title="Account Security Best Practices" />
          <NumberedStepList
            steps={[
              { title: 'Use a unique password', body: 'Do not reuse your banking, Gmail, or UPI passwords on any gaming platform.' },
              {
                title: 'Update passwords inside Security Center',
                body: (
                  <>
                    Open <strong>Mine → Security Center</strong> whenever you suspect someone viewed your screen. See our{' '}
                    <Link to="/customer-care" className="text-[#0D6EBD] font-semibold hover:underline">
                      Customer Care &amp; Security Guide
                    </Link>
                    .
                  </>
                ),
              },
              { title: 'Never share login details with strangers', body: 'No legitimate agent, mentor, or support staff ever needs your password or OTP.' },
            ]}
          />
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="faq">
          <SectionHeading number="05" id="faq" title="POP717 Login FAQ" />
          <FaqAccordion items={FAQS} />
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-label="More guides">
          <SectionHeading title="Related POP717 Guides" />
          <ExploreGrid excludePath="/login" />
        </section>
      </RevealSection>

      <BottomCtaBanner />
      <ImageLightbox image={lightbox} onClose={() => setLightbox(null)} />
    </div>
  );
}
