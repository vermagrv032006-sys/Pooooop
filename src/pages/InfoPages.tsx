import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { LAST_UPDATED, SITE_DOMAIN, SITE_NAME } from '../data/siteConfig';
import { usePageSeo } from '../hooks/usePageSeo';
import {
  BottomCtaBanner,
  DataTable,
  ExploreGrid,
  HeroBanner,
  NumberedStepList,
  SectionHeading,
} from '../components/UiBlocks';

export function AboutPage() {
  usePageSeo({ path: '/about' });

  return (
    <div className="mx-auto max-w-[900px] px-4 sm:px-6 pt-7 sm:pt-9 space-y-10">
      <HeroBanner
        showLogo
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]}
        title={`About ${SITE_DOMAIN}`}
        subtitle="An independent, plain-language documentation hub covering POP717 (Pop 717) app download, login, registration, gift codes, wallet rules, colour trading, 2,785+ games, and agent rewards."
        meta={`Last reviewed ${LAST_UPDATED}`}
      />

      <div className="rounded-2xl border border-slate-200 bg-white px-6 py-8 sm:px-10 space-y-6 text-[15px] sm:text-base leading-[1.75] text-slate-700">
        <section className="space-y-2.5">
          <h2 className="text-xl font-extrabold text-[#0B3A7A]">Why this site exists</h2>
          <p>
            Search results for POP717 are filled with confusing clone pages, expired gift-code claims, and modified APK
            downloads. <strong className="text-slate-900">{SITE_DOMAIN}</strong> exists to give adult Indian readers a
            calm, accurate reference showing where every button sits inside the app and how play-through, rewards, and
            security rules work.
          </p>
        </section>
        <section className="space-y-2.5">
          <h2 className="text-xl font-extrabold text-[#0B3A7A]">Independence disclosure</h2>
          <p>
            {SITE_NAME} ({SITE_DOMAIN}) is an <strong className="text-slate-900">independent informational website</strong>.
            We do not own, operate, or process deposits or withdrawals for POP717, DM Play, 51 Game, S1 Game, Roxi/Raxi
            Win, or any third-party gaming platform.
          </p>
        </section>
        <section className="space-y-2.5">
          <h2 className="text-xl font-extrabold text-[#0B3A7A]">Editorial standards</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Guides are grounded in real app layouts and published rule tables rather than speculation.</li>
            <li>Every page emphasizes safety checks, 18+ age eligibility, and responsible budget limits.</li>
            <li>
              Spot an outdated figure? Reach us via the{' '}
              <Link to="/contact" className="text-[#0D6EBD] font-semibold hover:underline">
                Contact page
              </Link>
              .
            </li>
          </ul>
        </section>
      </div>

      <BottomCtaBanner />
    </div>
  );
}

export function ContactPage() {
  usePageSeo({ path: '/contact' });

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Guide correction');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    if (!name.trim() || !cleanEmail || !message.trim()) {
      setError('Please complete your name, email address, and message before submitting.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 15) {
      setError('Please add a little more detail (at least 15 characters) so our team can review it.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-[900px] px-4 sm:px-6 pt-7 sm:pt-9 space-y-10">
      <HeroBanner
        showLogo
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
        title={`Contact ${SITE_DOMAIN}`}
        subtitle="Send guide feedback, report outdated numbers, or request a correction. For POP717 account, deposit, or withdrawal issues, use official in-app Support."
      />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <div className="md:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <h2 className="text-lg font-extrabold text-[#0B3A7A]">Before you write</h2>
          <p className="text-sm leading-relaxed text-slate-600">
            <strong className="text-slate-900">{SITE_DOMAIN}</strong> cannot access POP717 accounts, reset passwords,
            credit bonuses, or track UPI/bank transactions. For any account issue, open{' '}
            <strong className="text-slate-900">Mine → Support</strong> inside the official POP717 app.
          </p>
          <div className="border-t border-slate-200 pt-4 space-y-2 text-sm text-slate-700">
            <p>
              <span className="font-semibold text-slate-900">Editorial team:</span>{' '}
              <span className="text-[#0D6EBD]">editorial@{SITE_DOMAIN}</span>
            </p>
            <p className="text-xs text-slate-500">Never send passwords, OTPs, UPI PINs, or payment screenshots here.</p>
          </div>
          <Link to="/customer-care" className="inline-block text-sm font-semibold text-[#0D6EBD] hover:underline">
            Read POP717 Customer Care Guide →
          </Link>
        </div>

        <div className="md:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          {submitted ? (
            <div className="py-8 text-center space-y-3" role="status">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" aria-hidden="true" />
              <h2 className="text-xl font-extrabold text-slate-900">Feedback recorded</h2>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Thank you, {name.trim()}. Your note about <span className="font-semibold">{topic}</span> has been
                logged for editorial review.
              </p>
              <button
                type="button"
                onClick={() => {
                  setName('');
                  setEmail('');
                  setMessage('');
                  setSubmitted(false);
                }}
                className="mt-2 inline-flex min-h-[40px] items-center justify-center rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <h2 className="text-lg font-extrabold text-[#0B3A7A]">Editorial feedback form</h2>
              {error && (
                <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
                  {error}
                </div>
              )}
              <div>
                <label htmlFor="contact-name" className="block text-sm font-semibold text-slate-800 mb-1">Your name</label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3.5 text-sm text-slate-900"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-sm font-semibold text-slate-800 mb-1">Email address</label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3.5 text-sm text-slate-900"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label htmlFor="contact-topic" className="block text-sm font-semibold text-slate-800 mb-1">Topic</label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900"
                >
                  <option value="Guide correction">Guide correction / outdated info</option>
                  <option value="Broken link">Broken link or display issue</option>
                  <option value="General feedback">General feedback</option>
                  <option value="Privacy or removal request">Privacy or removal request</option>
                </select>
              </div>
              <div>
                <label htmlFor="contact-message" className="block text-sm font-semibold text-slate-800 mb-1">Message</label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900"
                  placeholder="Describe the page or detail you would like us to update..."
                />
              </div>
              <button
                type="submit"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#0D6EBD] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#095594] transition-colors"
              >
                Submit Feedback
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export function ResponsibleGamingPage() {
  usePageSeo({ path: '/responsible-gaming' });

  return (
    <div className="mx-auto max-w-[900px] px-4 sm:px-6 pt-7 sm:pt-9 space-y-10">
      <HeroBanner
        showLogo
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Responsible Gaming' }]}
        title="Responsible Gaming: Limits, Warning Signs & Free Help"
        subtitle="Real-money gaming carries financial risk and can become addictive. Use practical limits, recognize warning signs early, and reach free confidential support anytime."
        meta="Adults 18+ only · Free India helpline: Tele-MANAS 14416"
      />
      <section aria-labelledby="limits" className="space-y-4">
        <SectionHeading number="01" id="limits" title="Practical Limits That Work" />
        <NumberedStepList
          steps={[
            { title: 'Treat play as entertainment, not income', body: 'Never rely on slots, crash games, or live tables to pay rent, bills, or debts.' },
            { title: 'Decide your cap before logging in', body: 'Only use spare entertainment money you can afford to lose completely.' },
            { title: 'Never chase losses', body: 'Increasing stakes after a losing streak is the fastest way to overspend.' },
            { title: 'Use a timer and take breaks', body: 'Step away when your planned session ends, whether you are ahead or behind.' },
            { title: 'Check Mine → Reports weekly', body: 'Review real rupee totals rather than relying on memory.' },
          ]}
        />
      </section>
      <section aria-labelledby="warning-signs" className="space-y-4">
        <SectionHeading number="02" id="warning-signs" title="Early Warning Signs" />
        <DataTable
          caption="Warning signs of problem gaming"
          headers={['Sign', 'Recommended immediate step']}
          rows={[
            ['Borrowing money or selling items to deposit', 'Stop playing immediately, uninstall the app, and talk to a trusted family member'],
            ['Hiding time or spending from family', 'Share your weekly spend honestly with someone you trust'],
            ['Feeling irritable or anxious when unable to play', 'Call Tele-MANAS (14416) for free confidential counseling'],
            ['Skipping work, study, or sleep to play', 'Remove saved bookmarks/APKs and set device screen-time blocks'],
          ]}
        />
      </section>
      <section aria-labelledby="helplines" className="space-y-4">
        <SectionHeading number="03" id="helplines" title="Free Confidential Support in India" />
        <DataTable
          caption="India free mental health and support helplines"
          headers={['Service', 'Contact', 'Availability']}
          rows={[
            ['Tele-MANAS (Govt. of India)', '14416 or 1-800-891-4416', '24×7, toll-free, 20+ Indian languages'],
            ['Kiran Mental Health Helpline', '1800-599-0019', '24×7, toll-free'],
          ]}
        />
        <p className="text-sm text-slate-600">
          Note: Laws governing online real-money gaming vary across Indian states. Strictly 18+ only.
        </p>
      </section>
    </div>
  );
}

export function PrivacyPolicyPage() {
  usePageSeo({ path: '/privacy-policy' });

  return (
    <div className="mx-auto max-w-[900px] px-4 sm:px-6 pt-7 sm:pt-9 space-y-8">
      <HeroBanner
        showLogo
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]}
        title="Privacy Policy"
        subtitle={`How ${SITE_DOMAIN} collects, uses, and protects visitor information.`}
        meta={`Effective date: ${LAST_UPDATED}`}
      />
      <div className="rounded-2xl border border-slate-200 bg-white px-6 py-8 sm:px-10 space-y-6 text-[15px] leading-[1.75] text-slate-700">
        <section className="space-y-2">
          <h2 className="text-lg font-extrabold text-[#0B3A7A]">1. Information we do not collect</h2>
          <p>{SITE_DOMAIN} is an informational website. We do not ask for, store, or process your POP717 username, password, OTP, UPI PIN, bank details, or identity documents.</p>
        </section>
        <section className="space-y-2">
          <h2 className="text-lg font-extrabold text-[#0B3A7A]">2. Voluntary contact messages</h2>
          <p>If you submit feedback through our Contact page, you provide your name, email address, and message solely for editorial review.</p>
        </section>
        <section className="space-y-2">
          <h2 className="text-lg font-extrabold text-[#0B3A7A]">3. Cookies and technical logs</h2>
          <p>Standard web hosting infrastructure may record basic technical logs (browser type, referring page, timestamp) to keep the site reliable and secure.</p>
        </section>
        <section className="space-y-2">
          <h2 className="text-lg font-extrabold text-[#0B3A7A]">4. Third-party platforms</h2>
          <p>Guides discuss third-party platforms that operate under their own privacy policies, which we do not control.</p>
        </section>
        <section className="space-y-2">
          <h2 className="text-lg font-extrabold text-[#0B3A7A]">5. Age restriction</h2>
          <p>This website is intended strictly for adults aged 18 and older.</p>
        </section>
      </div>
    </div>
  );
}

export function TermsPage() {
  usePageSeo({ path: '/terms-and-conditions' });

  return (
    <div className="mx-auto max-w-[900px] px-4 sm:px-6 pt-7 sm:pt-9 space-y-8">
      <HeroBanner
        showLogo
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Terms & Conditions' }]}
        title="Terms & Conditions"
        subtitle={`General terms and informational disclaimers for ${SITE_DOMAIN}.`}
        meta={`Effective date: ${LAST_UPDATED}`}
      />
      <div className="rounded-2xl border border-slate-200 bg-white px-6 py-8 sm:px-10 space-y-6 text-[15px] leading-[1.75] text-slate-700">
        <section className="space-y-2">
          <h2 className="text-lg font-extrabold text-[#0B3A7A]">1. Informational purpose only</h2>
          <p>Everything published on {SITE_DOMAIN} is general informational content about third-party gaming platforms. We are not the operator, developer, agent, or payment processor of POP717 or any listed app.</p>
        </section>
        <section className="space-y-2">
          <h2 className="text-lg font-extrabold text-[#0B3A7A]">2. No financial or winning guarantees</h2>
          <p>Nothing on this website is financial advice or a promise of income, bonuses, or winnings. Real-money games involve risk of financial loss.</p>
        </section>
        <section className="space-y-2">
          <h2 className="text-lg font-extrabold text-[#0B3A7A]">3. Age & local law compliance</h2>
          <p>By reading {SITE_DOMAIN}, you confirm you are at least 18 years old and responsible for complying with local state rules.</p>
        </section>
        <section className="space-y-2">
          <h2 className="text-lg font-extrabold text-[#0B3A7A]">4. Trademarks & accuracy</h2>
          <p>All product names, studio names, and logos mentioned belong to their respective owners and are used strictly for identification and commentary.</p>
        </section>
      </div>
    </div>
  );
}

export function NotFoundPage() {
  usePageSeo({
    path: '/404',
    title: 'Page Not Found – POP717 Hub',
    description: 'The requested page could not be found on pop717game.cv.',
    noindex: true,
  });

  return (
    <div className="mx-auto max-w-[1000px] px-4 sm:px-6 pt-12 space-y-10">
      <div className="rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center space-y-4">
        <p className="text-sm font-bold text-[#0D6EBD] tabular-nums">404</p>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B3A7A]">Page not found</h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto">
          The page you tried to open may have moved. Use the button below or browse our main POP717 guides.
        </p>
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#0D6EBD] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#095594]"
        >
          Back to POP717 Home
        </Link>
      </div>
      <section aria-label="POP717 guides">
        <SectionHeading title="Popular POP717 Guides" />
        <ExploreGrid />
      </section>
    </div>
  );
}
