import { useState } from 'react';
import { CheckCircle2, Download, Gift, ShieldCheck, Sparkles, Trophy, UserPlus, Zap } from 'lucide-react';
import { ASSETS } from '../data/siteConfig';

const HIGHLIGHTS = [
  '2,785+ Games across 24 Studios',
  'Signup Bonus up to ₹999',
  '138 Live Dealer Tables',
  'Daily Salary up to ₹60,000',
  'Extra 10% Direct Agent Bonus',
  'POP Lucky Lottery ₹250,000 Jackpot',
  'Weekly & Monthly up to ₹10,00,000',
  'English & Hindi Support',
];

export function HighlightsTicker() {
  const repeated = [...HIGHLIGHTS, ...HIGHLIGHTS];
  return (
    <div
      className="ticker-wrap relative overflow-hidden rounded-xl border border-amber-300/60 bg-gradient-to-r from-[#2E1065] via-[#0B3A7A] to-[#4C1D95] py-2.5 text-white shadow-sm"
      aria-label="POP717 key highlights"
    >
      <div className="ticker-track items-center gap-8 px-4 text-xs sm:text-[13px] font-bold tracking-wide">
        {repeated.map((text, idx) => (
          <span key={`${text}-${idx}`} className="inline-flex items-center gap-2 whitespace-nowrap">
            <Sparkles className="h-3.5 w-3.5 text-amber-300 shrink-0" aria-hidden="true" />
            <span>{text}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

const BONUS_CARDS = [
  {
    icon: Gift,
    value: 'Up to ₹999',
    label: 'Signup Bonus',
    note: 'Checked in Events after joining',
    accent: 'text-amber-300',
  },
  {
    icon: Zap,
    value: '10% Extra',
    label: 'Agent Recharge Bonus',
    note: 'On 3x direct downline recharge',
    accent: 'text-sky-300',
  },
  {
    icon: Trophy,
    value: '₹2,50,000',
    label: 'Lucky Lottery Jackpot',
    note: '1 valid referral = 2 free tickets',
    accent: 'text-emerald-300',
  },
  {
    icon: Sparkles,
    value: '₹60,000 / Day',
    label: 'Daily Agent Salary',
    note: 'Top tier for 500+ team members',
    accent: 'text-purple-200',
  },
];

export function RegisterBonusShowcase({
  heading = 'POP717 Register Now & Claim Welcome Rewards',
  subheading = 'Explore every published POP717 signup, invite, and agent reward in one place. Buttons below are in preview mode — nothing opens externally.',
  compact = false,
}: {
  heading?: string;
  subheading?: string;
  compact?: boolean;
}) {
  const [notice, setNotice] = useState<'register' | 'apk' | null>(null);

  return (
    <section
      id="register-bonus-showcase"
      aria-label="POP717 bonus highlights and Register Now showcase"
      className="bonus-glow-shell overflow-hidden rounded-2xl px-5 py-8 sm:px-9 sm:py-10 text-white"
    >
      {/* Ambient glow orbs */}
      <div
        aria-hidden="true"
        className="animate-ambient-glow pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full bg-amber-400/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-ambient-glow pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-sky-400/20 blur-3xl"
      />

      <div className="relative z-10 space-y-7">
        {/* Top identity + headline */}
        <div className="flex flex-col md:flex-row md:items-center gap-6 justify-between">
          <div className="flex items-start sm:items-center gap-4">
            <div className="relative shrink-0">
              <div
                aria-hidden="true"
                className="animate-ambient-glow absolute -inset-1.5 rounded-2xl bg-gradient-to-tr from-amber-300 via-purple-400 to-sky-300 blur-md"
              />
              <img
                src={ASSETS.logo}
                alt="POP717 official logo"
                width={72}
                height={72}
                referrerPolicy="no-referrer"
                className="relative h-16 w-16 sm:h-[72px] sm:w-[72px] rounded-xl object-cover border-2 border-amber-300 shadow-lg"
              />
            </div>
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/60 bg-amber-400/15 px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-200">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-amber-300" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-400" />
                </span>
                <span>Bonus Highlights · 2026</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight text-white">
                {heading}
              </h2>
              <p className="text-sm sm:text-[15px] text-purple-100/90 max-w-2xl leading-relaxed">
                {subheading}
              </p>
            </div>
          </div>
        </div>

        {/* Glowing Bonus Tiles */}
        {!compact && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
            {BONUS_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.label}
                  className="bonus-tile rounded-xl border border-white/20 bg-white/10 backdrop-blur-md p-4 sm:p-5 text-center space-y-1.5"
                >
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 border border-white/15">
                    <Icon className={`h-5 w-5 ${card.accent}`} aria-hidden="true" />
                  </div>
                  <p className={`font-display text-xl sm:text-2xl font-extrabold tabular-nums ${card.accent}`}>
                    {card.value}
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-white">{card.label}</p>
                  <p className="text-[11px] text-purple-100/80 leading-snug">{card.note}</p>
                </div>
              );
            })}
          </div>
        )}

        {/* Glowing CTA Buttons — stay on page (no redirect, no fake login form) */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 pt-1">
          <button
            type="button"
            onClick={() => setNotice((prev) => (prev === 'register' ? null : 'register'))}
            className="glow-register-btn inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#FBBF24] via-[#F59E0B] to-[#F97316] px-8 py-3 text-base font-extrabold text-slate-950 cursor-pointer whitespace-nowrap"
          >
            <UserPlus className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>Register Now — Up to ₹999 Bonus</span>
          </button>

          <button
            type="button"
            onClick={() => setNotice((prev) => (prev === 'apk' ? null : 'apk'))}
            className="glow-apk-btn inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl border border-sky-300/60 bg-gradient-to-r from-[#0D6EBD] via-[#2563EB] to-[#7C3AED] px-7 py-3 text-base font-extrabold text-white cursor-pointer whitespace-nowrap"
          >
            <Download className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>Download APK (Android / iOS)</span>
          </button>
        </div>

        {/* Inline non-blocking preview feedback — nothing opens externally */}
        {notice && (
          <div
            role="status"
            aria-live="polite"
            className="animate-accordion-in mx-auto max-w-xl flex items-start gap-2.5 rounded-xl border border-amber-300/50 bg-slate-950/60 px-4 py-3 text-xs sm:text-sm text-amber-100 backdrop-blur-sm"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-300 mt-0.5" aria-hidden="true" />
            <span>
              {notice === 'register'
                ? 'Register Now button is currently in preview mode — no external link or form opens yet. Bonus figures shown above are from the published POP717 charts (18+ only).'
                : 'Download APK button is currently in preview mode — no file download starts yet. Review Android & iPhone setup steps below before installing (18+ only).'}
            </span>
          </div>
        )}

        {/* Quiet trust / safety line */}
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-[11.5px] text-purple-100/80 pt-1">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
            Username + Password Login
          </span>
          <span>•</span>
          <span>INR (₹) Single Wallet</span>
          <span>•</span>
          <span>English &amp; Hindi</span>
          <span>•</span>
          <span>18+ Only</span>
        </div>
      </div>
    </section>
  );
}
