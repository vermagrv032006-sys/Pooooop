import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, ChevronRight, X } from 'lucide-react';
import { ASSETS, EXPLORE_CARDS, LAST_UPDATED } from '../data/siteConfig';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function RevealSection({
  children,
  className = '',
  immediate = false,
}: {
  children: React.ReactNode;
  className?: string;
  immediate?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(immediate);

  useEffect(() => {
    if (immediate) return;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    observer.observe(node);
    const safetyTimer = window.setTimeout(() => setVisible(true), 900);
    return () => {
      observer.disconnect();
      window.clearTimeout(safetyTimer);
    };
  }, [immediate]);

  return (
    <div ref={ref} className={`reveal-block ${visible ? 'is-visible' : ''} ${className}`}>
      {children}
    </div>
  );
}

export function AnimatedStat({
  target,
  prefix = '',
  suffix = '',
  label,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [display, setDisplay] = useState(target);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(target);
      return;
    }
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;

    let started = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !started) {
          started = true;
          const duration = 700;
          const start = performance.now();
          const tick = (now: number) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setDisplay(Math.round(target * eased));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div
      ref={ref}
      className="card-lift relative overflow-hidden rounded-xl border border-slate-200/90 bg-white px-4 py-5 text-center shadow-sm"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0D6EBD] via-[#7C3AED] to-[#F59E0B]"
      />
      <p className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-[#0B3A7A] to-[#0D6EBD] bg-clip-text text-transparent tabular-nums">
        {prefix}
        {display.toLocaleString('en-IN')}
        {suffix}
      </p>
      <p className="mt-1 text-xs sm:text-sm font-semibold text-slate-600">{label}</p>
    </div>
  );
}

interface HeroBannerProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  meta?: string;
  showLogo?: boolean;
  children?: React.ReactNode;
}

export function HeroBanner({
  title,
  subtitle,
  breadcrumbs,
  meta,
  showLogo = false,
  children,
}: HeroBannerProps) {
  return (
    <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0B3A7A] via-[#0C5CA9] to-[#1382DF] px-6 py-9 sm:px-10 sm:py-12 text-white shadow-[0_18px_40px_-20px_rgba(11,58,122,0.5)]">
      {/* Subtle geometric radial highlights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-amber-300/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-purple-500/20 blur-3xl"
      />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="min-w-0 flex-1">
          {breadcrumbs && breadcrumbs.length > 0 && (
            <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-sky-100/90">
              {breadcrumbs.map((crumb, idx) => (
                <React.Fragment key={`${crumb.label}-${idx}`}>
                  {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-sky-200/70" aria-hidden="true" />}
                  {crumb.to ? (
                    <Link to={crumb.to} className="hover:text-white underline-offset-2 hover:underline">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-white font-medium" aria-current="page">
                      {crumb.label}
                    </span>
                  )}
                </React.Fragment>
              ))}
            </nav>
          )}

          <h1 className="animate-fade-up max-w-3xl text-3xl sm:text-4xl lg:text-[2.7rem] font-extrabold tracking-tight leading-[1.12] text-white">
            {title}
          </h1>

          {subtitle && (
            <p className="animate-fade-up-delay-1 mt-4 max-w-2xl text-base sm:text-[17px] leading-relaxed text-sky-50/95">
              {subtitle}
            </p>
          )}

          {meta && (
            <p className="animate-fade-up-delay-1 mt-4 text-xs text-sky-100/85">
              {meta}
            </p>
          )}

          {children && <div className="animate-fade-up-delay-2 mt-6">{children}</div>}
        </div>

        {showLogo && (
          <div className="animate-fade-up-delay-1 shrink-0 hidden sm:flex items-center justify-center">
            <div className="relative">
              <div
                aria-hidden="true"
                className="animate-ambient-glow absolute -inset-2 rounded-3xl bg-gradient-to-tr from-amber-400/55 via-purple-400/45 to-sky-300/35 blur-lg"
              />
              <img
                src={ASSETS.logo}
                alt="POP717 official logo emblem"
                width={128}
                height={128}
                decoding="sync"
                fetchPriority="high"
                referrerPolicy="no-referrer"
                className="relative h-28 w-28 lg:h-32 lg:w-32 rounded-2xl object-cover border-2 border-amber-300/80 shadow-xl"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

interface SectionHeadingProps {
  number?: string;
  title: string;
  id?: string;
  subtitle?: string;
}

export function SectionHeading({ number, title, id, subtitle }: SectionHeadingProps) {
  return (
    <div id={id} className="mb-5 scroll-mt-24">
      <div className="flex items-center gap-3">
        {number && (
          <span className="inline-flex h-7 min-w-[30px] items-center justify-center rounded-lg bg-gradient-to-br from-[#0B3A7A] to-[#6D28D9] px-1.5 font-display text-xs font-black tracking-tight text-amber-300 shadow-sm tabular-nums shrink-0">
            {number}
          </span>
        )}
        <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0B3A7A]">
          {title}
        </h2>
      </div>
      <div
        aria-hidden="true"
        className="mt-2 h-[3px] w-12 rounded-full bg-gradient-to-r from-[#0D6EBD] via-[#7C3AED] to-[#F59E0B]"
      />
      {subtitle && (
        <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-slate-600 max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export interface TocItem {
  id: string;
  label: string;
}

export function TableOfContents({ items, defaultOpen = false }: { items: TocItem[]; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="rounded-xl border border-slate-200 bg-white">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex w-full min-h-[48px] items-center justify-between px-5 py-3.5 text-left text-sm font-semibold text-slate-900 hover:bg-slate-50 rounded-xl transition-colors"
      >
        <span>On this page</span>
        <ChevronDown
          className={`h-4 w-4 text-slate-500 transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>
      {open && (
        <nav aria-label="On this page" className="animate-accordion-in border-t border-slate-200 px-5 py-4">
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-sm">
            {items.map((item, idx) => (
              <li key={item.id} className="flex items-baseline gap-2.5">
                <span className="text-xs font-semibold text-slate-400 tabular-nums">
                  {String(idx + 1).padStart(2, '0')}.
                </span>
                <a
                  href={`#${item.id}`}
                  className="text-slate-700 hover:text-[#0D6EBD] hover:underline underline-offset-2"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}
    </div>
  );
}

interface DataTableProps {
  headers: string[];
  rows: (React.ReactNode[])[];
  caption?: string;
  numericCols?: number[];
}

export function DataTable({ headers, rows, caption, numericCols = [] }: DataTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          {caption && <caption className="sr-only">{caption}</caption>}
          <thead>
            <tr className="bg-[#0D6EBD] text-white">
              {headers.map((header, idx) => (
                <th
                  key={header}
                  scope="col"
                  className={`px-4 py-3 font-semibold whitespace-nowrap ${
                    numericCols.includes(idx) ? 'text-right tabular-nums' : 'text-left'
                  }`}
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/80">
            {rows.map((row, rIdx) => (
              <tr key={rIdx} className={`${rIdx % 2 === 1 ? 'bg-[#F7FAFE]' : 'bg-white'} hover:bg-[#EEF5FC] transition-colors`}>
                {row.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    className={`px-4 py-3 text-slate-700 align-top leading-relaxed ${
                      cIdx === 0 ? 'font-semibold text-slate-900' : ''
                    } ${numericCols.includes(cIdx) ? 'text-right tabular-nums whitespace-nowrap' : ''}`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export interface FaqItem {
  question: string;
  answer: React.ReactNode;
  plainAnswer: string;
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <h3>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="flex w-full min-h-[52px] items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-semibold text-slate-900 hover:bg-slate-50 transition-colors"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-150 ${
                    isOpen ? 'rotate-180 text-[#0D6EBD]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            {isOpen && (
              <div className="animate-accordion-in px-5 pb-4 text-sm sm:text-[15px] leading-relaxed text-slate-600">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
  width?: number;
  height?: number;
  fetchPriority?: 'high' | 'low' | 'auto';
  onClick?: () => void;
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  eager = false,
  width,
  height,
  fetchPriority,
  onClick,
  fallbackLabel,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-[#EFF4FA] border border-slate-200 text-center p-4 text-xs font-medium text-slate-500 ${className}`}
        role="img"
        aria-label={alt}
      >
        {fallbackLabel ?? alt}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'sync' : 'async'}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      onClick={onClick}
      className={className}
    />
  );
}

export interface LightboxImage {
  src: string;
  alt: string;
  caption?: string;
}

export function ImageLightbox({
  image,
  onClose,
}: {
  image: LightboxImage | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!image) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={image.caption ?? image.alt}
      onClick={onClose}
    >
      <div
        className="animate-screen-swap relative max-h-[92vh] max-w-4xl flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close full screen preview"
          className="mb-3 self-end inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-900 hover:bg-slate-200 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
        <img
          src={image.src}
          alt={image.alt}
          decoding="async"
          referrerPolicy="no-referrer"
          className="max-h-[78vh] w-auto rounded-xl object-contain shadow-2xl"
        />
        {image.caption && (
          <p className="mt-3 text-center text-sm text-slate-200 max-w-xl">{image.caption}</p>
        )}
      </div>
    </div>
  );
}

export function ExploreGrid({ excludePath }: { excludePath?: string }) {
  const cards = excludePath
    ? EXPLORE_CARDS.filter((c) => c.to !== excludePath)
    : EXPLORE_CARDS;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {cards.map((card) => (
        <Link
          key={card.to}
          to={card.to}
          className="card-lift group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 hover:border-[#0D6EBD] hover:bg-[#F7FAFE]"
        >
          <div>
            <h3 className="text-base font-bold text-[#0B3A7A] group-hover:text-[#0D6EBD] transition-colors">
              {card.title}
            </h3>
            <p className="mt-1 text-sm text-slate-600 leading-relaxed">{card.subtitle}</p>
          </div>
          <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#0D6EBD]">
            Read guide
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </span>
        </Link>
      ))}
    </div>
  );
}

export function BottomCtaBanner({
  title = 'Start Playing POP717',
  subtitle = 'Register with a username you will remember, install the app and check Events for your signup bonus.',
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0B3A7A] via-[#0C5CA9] to-[#1382DF] px-6 py-11 sm:px-10 text-center text-white shadow-[0_18px_40px_-20px_rgba(11,58,122,0.45)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2 h-40 w-80 rounded-full bg-amber-300/15 blur-3xl"
      />
      <h2 className="relative mx-auto max-w-xl text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
        {title}
      </h2>
      <p className="relative mx-auto mt-3 max-w-xl text-sm sm:text-base text-sky-50/90 leading-relaxed">
        {subtitle}
      </p>
      <div className="relative mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/app-download"
          className="cta-sheen inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#F59E0B] px-6 py-2.5 text-sm font-extrabold text-slate-950 hover:bg-[#D97706] transition-colors whitespace-nowrap"
        >
          <span>Open POP717</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link
          to="/register"
          className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-slate-950/35 border border-white/25 px-6 py-2.5 text-sm font-semibold text-white hover:bg-slate-950/50 transition-colors whitespace-nowrap"
        >
          POP717 Register Guide
        </Link>
      </div>
      <p className="relative mt-5 text-xs text-sky-100/80">
        18+ only · Real-money games carry financial risk · Play within limits · Help: Tele-MANAS 14416 · Updated{' '}
        {LAST_UPDATED}
      </p>
    </section>
  );
}

export function NumberedStepList({ steps }: { steps: { title: string; body: React.ReactNode }[] }) {
  return (
    <ol className="space-y-3">
      {steps.map((step, idx) => (
        <li
          key={step.title}
          className="card-lift flex items-start gap-4 rounded-xl border border-slate-200 bg-white px-5 py-4"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0D6EBD] text-xs font-bold text-white tabular-nums mt-0.5">
            {idx + 1}
          </span>
          <div className="text-sm sm:text-[15px] leading-relaxed text-slate-700">
            <span className="font-bold text-slate-900">{step.title}: </span>
            {step.body}
          </div>
        </li>
      ))}
    </ol>
  );
}
