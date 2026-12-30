import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { APP_COMPARISON, LAST_UPDATED } from '../data/siteConfig';
import { usePageSeo } from '../hooks/usePageSeo';
import { InteractivePhoneShowcase } from '../components/PhoneMockups';
import {
  BottomCtaBanner,
  DataTable,
  ExploreGrid,
  FaqAccordion,
  FaqItem,
  HeroBanner,
  RevealSection,
  SectionHeading,
} from '../components/UiBlocks';

const FAQS: FaqItem[] = [
  {
    question: 'Are POP717, DM Play, 51 Game, S1 Game, and Roxi/Raxi Win the same app?',
    plainAnswer: 'No. Each operates its own domain, account database, and lobby layout. An account or balance created on one platform does not carry over to another.',
    answer: 'No. Each operates its own domain, account database, and lobby layout. An account or balance created on one platform does not carry over to another.',
  },
  {
    question: 'What is the main difference between POP717 and DM Play or 51 Game?',
    plainAnswer: 'POP717 (Pop 717) combines colour trading style rounds with a large 24-studio catalog (~2,785 games including crash, cards, slots, fishing, and live tables) using username login, whereas DM Play and 51 Game focus primarily on WinGo/K3/5D timer rounds with phone-number login.',
    answer: 'POP717 (Pop 717) combines colour trading style rounds with a large 24-studio catalog (~2,785 games including crash, cards, slots, fishing, and live tables) using username login, whereas DM Play and 51 Game focus primarily on WinGo/K3/5D timer rounds with phone-number login.',
  },
  {
    question: 'Which app is safest to use?',
    plainAnswer: 'All real-money gaming apps carry financial risk and should be used strictly by adults 18+. Regardless of the platform, install only from the official bar, never pay for fake gift codes, and stick to a strict budget.',
    answer: 'All real-money gaming apps carry financial risk and should be used strictly by adults 18+. Regardless of the platform, install only from the official bar, never pay for fake gift codes, and stick to a strict budget.',
  },
];

export function AllAppsPage() {
  const faqSchema = useMemo(() => FAQS.map((f) => ({ question: f.question, answer: f.plainAnswer })), []);
  usePageSeo({ path: '/all-apps', faqs: faqSchema });

  return (
    <div className="mx-auto max-w-[1000px] px-4 sm:px-6 pt-7 sm:pt-9 space-y-12">
      <HeroBanner
        showLogo
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'All Apps' }]}
        title="All Apps: POP717 Compared With Similar Apps"
        subtitle="Side-by-side overview of POP717, DM Play, 51 Game, S1 Game, and Roxi/Raxi Win covering game focus, catalog size, login method, and language support."
        meta={`Updated ${LAST_UPDATED} · 18+ only`}
      />

      <RevealSection>
        <section aria-labelledby="comparison-table" className="space-y-4">
          <SectionHeading number="01" id="comparison-table" title="Side-by-Side Comparison" />
          <DataTable
            caption="Comparison of POP717 with DM Play, 51 Game, S1 Game, and Roxi/Raxi Win"
            headers={['App', 'Primary focus', 'Catalog', 'Login', 'Languages']}
            rows={APP_COMPARISON.map((a) => [a.app, a.focus, a.catalog, a.login, a.languages])}
          />
          <p className="text-sm text-slate-600 leading-relaxed">
            Want a deeper look at how colour-prediction apps differ from multi-studio casino lobbies? Read{' '}
            <Link to="/blog/colour-trading-vs-casino-apps" className="text-[#0D6EBD] font-semibold hover:underline">
              Colour Trading vs Casino Apps: How They Differ
            </Link>
            .
          </p>
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="pop717-screens" className="rounded-2xl border border-slate-200 bg-white px-5 py-9 sm:px-8 space-y-5">
          <SectionHeading
            number="02"
            id="pop717-screens"
            title="Interactive POP717 Screen Tour"
            subtitle="Switch between Home, Side Menu, Mine, and Events to inspect how POP717 is laid out."
          />
          <InteractivePhoneShowcase />
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="key-notes" className="space-y-4">
          <SectionHeading number="03" id="key-notes" title="Key Takeaways Before Picking Any App" />
          <DataTable
            caption="Key selection factors"
            headers={['Factor', 'What to verify']}
            rows={[
              ['Login type', 'POP717 uses username + password; most WinGo-style apps (DM Play, 51 Game, Roxi/Raxi Win) use phone number + password.'],
              ['Catalog depth', 'POP717 lists 2,785+ games across 24 external studios, broader for slots and live tables than lottery-only apps.'],
              ['Separate wallets', 'Never reuse passwords across multiple apps, and track your combined monthly spend in one place.'],
            ]}
          />
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-labelledby="faq">
          <SectionHeading number="04" id="faq" title="Comparison FAQ" />
          <FaqAccordion items={FAQS} />
        </section>
      </RevealSection>

      <RevealSection>
        <section aria-label="More guides">
          <SectionHeading title="Related POP717 Guides" />
          <ExploreGrid excludePath="/all-apps" />
        </section>
      </RevealSection>

      <BottomCtaBanner />
    </div>
  );
}
