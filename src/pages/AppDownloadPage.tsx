import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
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
  { id: 'quick-facts', label: 'Install Options at a Glance' },
  { id: 'android-steps', label: 'Android APK Install Steps' },
  { id: 'iphone-steps', label: 'iPhone & iPad Safari Setup' },
  { id: 'safety-checks', label: 'How to Verify a Safe POP717 APK' },
  { id: 'fixes', label: 'Common Install Fixes' },
  { id: 'faq', label: 'App Download FAQ' },
];

const FAQS: FaqItem[] = [
  {
    question: 'Is POP717 listed on the Google Play Store?',
    plainAnswer:
      'No. Like most real-money gaming apps in India, POP717 is distributed directly through the Download our APP install bar on the official web app rather than Google Play.',
    answer:
      'No. Like most real-money gaming apps in India, POP717 is distributed directly through the Download our APP install bar on the official web app rather than Google Play.',
  },
  {
    question: 'Can I download a POP717 APK on iPhone?',
    plainAnswer:
      'No. iPhones do not install Android APK files. Instead, open POP717 in Safari, tap the Share button, and select Add to Home Screen for a full-screen app shortcut.',
    answer:
      'No. iPhones do not install Android APK files. Instead, open POP717 in Safari, tap the Share button, and select Add to Home Screen for a full-screen app shortcut.',
  },
  {
    question: 'What should I do if Android shows "App not installed"?',
    plainAnswer:
      'Free up at least 250 MB of storage, uninstall any older broken POP717 APK first, and re-download a fresh copy from the official install bar on a stable connection.',
    answer:
      'Free up at least 250 MB of storage, uninstall any older broken POP717 APK first, and re-download a fresh copy from the official install bar on a stable connection.',
  },
  {
    question: 'Should I download a POP717 "mod" or "predictor" APK?',
    plainAnswer:
      'Never. Game results are calculated on studio servers, so predictor APKs cannot work. Modified files frequently steal login credentials or display intrusive adware.',
    answer:
      'Never. Game results are calculated on studio servers, so predictor APKs cannot work. Modified files frequently steal login credentials or display intrusive adware.',
  },
];

export function AppDownloadPage() {
  const [lightbox, setLightbox] = useState<LightboxImage | null>(null);
  const faqSchema = useMemo(() => FAQS.map((f) => ({ question: f.question, answer: f.plainAnswer })), []);
  const howToSchema = useMemo(
    () => [
      {
        '@type': 'HowTo',
        name: 'How to install POP717 on Android',
        step: [
          { '@type': 'HowToStep', name: 'Open the official POP717 web app', text: 'Visit POP717 in Chrome on your Android phone.' },
          { '@type': 'HowToStep', name: 'Tap Install on the top bar', text: 'Select the Install button inside the Download our APP banner.' },
          { '@type': 'HowToStep', name: 'Allow browser installs', text: 'If prompted, enable Install unknown apps only for Chrome, then confirm.' },
          { '@type': 'HowToStep', name: 'Launch and sign in', text: 'Open the installed POP717 icon and turn off unknown-app permission afterward.' },
        ],
      },
    ],
    []
  );

  usePageSeo({ path: '/app-download', faqs: faqSchema, extraSchema: howToSchema });

  return (
    <div className="mx-auto max-w-[1000px] px-4 sm:px-6 pt-7 sm:pt-9 space-y-12">
      <HeroBanner
        showLogo
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'App Download' }]}
        title="POP717 App Download: Android APK & iPhone Guide"
        subtitle="Install POP717 safely without relying on risky third-party file hosts. Follow the exact Android APK and iPhone Safari steps below."
        meta={`Updated ${LAST_UPDATED} · 18+ only · Android & iOS`}
      />

      <HighlightsTicker />

      <RevealSection immediate>
        <RegisterBonusShowcase
          compact
          heading="POP717 Download APK & Register Now"
          subheading="Official Android APK & iPhone Safari Web App guide for POP717. Buttons are currently in preview mode — follow the safe install checklist below."
        />
      </RevealSection>

      <TableOfContents items={TOC} defaultOpen />

      <RevealSection>
        <section aria-labelledby="quick-facts">
          <SectionHeading number="01" id="quick-facts" title="Install Options at a Glance" />
          <DataTable
            caption="POP717 installation comparison by device"
            headers={['Device', 'Method', 'Where to find it', 'Play Store / App Store']}
            rows={[
              ['Android phone', 'Official APK install', 'Top "Download our APP" bar', 'Not required'],
              ['iPhone / iPad', 'Safari Add to Home Screen', 'Safari Share menu', 'Not required'],
              ['Desktop / Laptop', 'Mobile or desktop browser', 'Run directly in Chrome/Safari', 'Not required'],
            ]}
          />
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="android-steps" className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-7 space-y-5">
            <SectionHeading number="02" id="android-steps" title="Android APK Install Steps" />
            <NumberedStepList
              steps={[
                {
                  title: 'Open POP717 in Chrome',
                  body: 'Load the official POP717 home screen in your Android browser (avoid in-app browsers inside Telegram or Instagram).',
                },
                {
                  title: 'Tap the Install button',
                  body: 'Look at the very top strip reading "Download our APP" and tap Install to start the download.',
                },
                {
                  title: 'Confirm browser permission',
                  body: 'When Android displays a security prompt, tap Settings and allow Chrome to install this package.',
                },
                {
                  title: 'Open and sign in',
                  body: (
                    <>
                      Once finished, launch POP717 from your home screen and continue with the{' '}
                      <Link to="/login" className="text-[#0D6EBD] font-semibold hover:underline">
                        POP717 login guide
                      </Link>{' '}
                      or create a new account.
                    </>
                  ),
                },
                {
                  title: 'Turn the permission back off',
                  body: 'For stronger everyday phone security, return to Chrome’s app info afterward and switch Install unknown apps off again.',
                },
              ]}
            />
          </div>
          <div className="md:col-span-5 flex flex-col items-center md:pt-12">
            <RealPhoneFrame screenKey="home" size="sm" floating onZoom={setLightbox} />
            <p className="mt-3 text-xs text-slate-500 text-center">
              Official Install button at the top of the home screen (tap to zoom)
            </p>
          </div>
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="iphone-steps">
          <SectionHeading number="03" id="iphone-steps" title="iPhone & iPad Safari Setup" />
          <NumberedStepList
            steps={[
              { title: 'Use Safari (not Chrome)', body: 'Apple only supports full-screen Add to Home Screen web apps cleanly from Safari.' },
              { title: 'Tap the Share icon', body: 'Press the square-with-arrow button in Safari’s bottom toolbar.' },
              { title: 'Choose Add to Home Screen', body: 'Scroll the action sheet, tap Add to Home Screen, verify the name reads POP717, and tap Add.' },
            ]}
          />
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="safety-checks">
          <SectionHeading number="04" id="safety-checks" title="How to Verify a Safe POP717 APK" />
          <DataTable
            caption="APK safety checklist"
            headers={['Check', 'Safe signal', 'Warning sign to avoid']}
            rows={[
              ['Source', 'Official top install bar inside POP717', 'Random file-host mirror or Telegram forward'],
              ['Filename & claims', 'Standard POP717 installer', 'Labeled "Mod", "Hack", or "Predictor"'],
              ['Permissions', 'Basic network and storage access', 'Requests SMS, Contacts, or Accessibility'],
              ['Google Play Protect', 'No malware warning during scan', 'Explicitly asks you to disable Play Protect permanently'],
            ]}
          />
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="fixes">
          <SectionHeading number="05" id="fixes" title="Common Install Fixes" />
          <DataTable
            caption="Troubleshooting POP717 APK errors"
            headers={['Error', 'Likely cause', 'Quick fix']}
            rows={[
              ['App not installed', 'Low storage or older conflicting signature', 'Free 250 MB+, remove the old copy, and reinstall'],
              ['There was a problem parsing the package', 'Incomplete download or very old Android version', 'Re-download on stable Wi-Fi/4G using Chrome'],
              ['Blank white screen after opening', 'Cached asset issue or blocked network', 'Clear app cache in Android settings and reopen'],
              ['Install button does nothing', 'Opened inside an in-app browser', 'Copy the URL and open it directly in Chrome or Safari'],
            ]}
          />
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="faq">
          <SectionHeading number="06" id="faq" title="App Download FAQ" />
          <FaqAccordion items={FAQS} />
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-label="More guides">
          <SectionHeading title="Related POP717 Guides" />
          <ExploreGrid excludePath="/app-download" />
        </section>
      </RevealSection>

      <BottomCtaBanner />
      <ImageLightbox image={lightbox} onClose={() => setLightbox(null)} />
    </div>
  );
}
