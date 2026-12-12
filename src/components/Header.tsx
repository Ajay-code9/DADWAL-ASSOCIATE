import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  HairlineArrowDiag,
  HairlineArrowRight,
  HairlineClose,
  HairlineMenu,
  HairlinePhone,
  HairlineSearch,
} from './BrandIcons';
import { FIRM_CONTACT } from '../data/dadwalData';
import { HEADER_MENU_STRUCTURE } from '../data/navigationMenu';
import { findServicePageByTitle, getServicePathBySlug } from '../utils/serviceRouting';
import { type FirmPageId, type StandalonePageId } from '../utils/firmRouting';

interface HeaderProps {
  activeServiceSlug?: string | null;
  activeCategoryLabel?: string | null;
  isFirmPageActive?: boolean;
  activeStandalonePage?: StandalonePageId | null;
  onNavigateHome: (sectionHash?: string) => void;
  onNavigateService: (slug: string) => void;
  onNavigateFirmPage: (id: FirmPageId) => void;
  onNavigateStandalonePage: (id: StandalonePageId) => void;
  onSelectConsultation: (serviceTitle?: string) => void;
  onOpenQuickSearch: () => void;
}

function ChevronDown({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 12 12"
      fill="none"
      className={`h-3 w-3 shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
      aria-hidden="true"
    >
      <path
        d="M2.5 4.25L6 7.75L9.5 4.25"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function getDropdownAlignmentClass(id: string): string {
  if (id === 'audit-compliance' || id === 'our-firm') {
    return 'right-0';
  }
  if (id === 'advisory-setup') {
    return 'left-1/2 -translate-x-1/2';
  }
  return 'left-0';
}

export function Header({
  activeServiceSlug,
  activeCategoryLabel,
  isFirmPageActive = false,
  activeStandalonePage = null,
  onNavigateHome,
  onNavigateService,
  onNavigateFirmPage,
  onNavigateStandalonePage,
  onSelectConsultation,
  onOpenQuickSearch,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpandedId, setMobileExpandedId] = useState<string | null>('tax-einvoicing');
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const closeTimeoutRef = useRef<number | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 42);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [activeServiceSlug]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenuId(null);
        setMobileOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenuId(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, []);

  const cancelCloseTimer = () => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const openMenu = (id: string) => {
    cancelCloseTimer();
    setOpenMenuId(id);
  };

  const scheduleCloseMenu = () => {
    cancelCloseTimer();
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpenMenuId(null);
    }, 100);
  };

  const handleJumpSection = (href: string, presetService?: string) => {
    setOpenMenuId(null);
    setMobileOpen(false);
    if (presetService) {
      onSelectConsultation(presetService);
      return;
    }
    if (href === '/about') {
      onNavigateFirmPage('about');
      return;
    }
    if (href === '/insights') {
      onNavigateFirmPage('insights');
      return;
    }
    if (href === '/how-we-work') {
      onNavigateFirmPage('how-we-work');
      return;
    }
    if (href === '/api-scope-desk') {
      onNavigateFirmPage('api-scope-desk');
      return;
    }
    if (href === '/contact' || href === '#contact') {
      onNavigateStandalonePage('contact');
      return;
    }
    if (href === '/get-a-quote' || href === '/scope-calculator' || href === '#planning') {
      onNavigateStandalonePage('scope-calculator');
      return;
    }
    onNavigateHome(href);
  };

  const handleSelectSubService = (title: string) => {
    setOpenMenuId(null);
    setMobileOpen(false);
    const page = findServicePageByTitle(title);
    if (page) {
      onNavigateService(page.slug);
    }
  };

  // Navbar stays dark Royal Navy at top of page even when hovering menus;
  // switches to light ivory only when scrolled down or mobile drawer is open.
  const solidHeader = isScrolled || mobileOpen;

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-40 w-full transition-all duration-300 ${
        solidHeader
          ? 'border-b border-[#E5E1D8] bg-[#F9F8F5]/97 shadow-[0_8px_28px_rgba(7,29,59,0.08)] backdrop-blur-md'
          : 'border-b border-white/12 bg-[#051328]/72 backdrop-blur-md'
      }`}
    >
      {/* 2px Antique-Gold Scroll Progress Hairline */}
      <div
        className="pointer-events-none absolute top-0 left-0 h-[2px] bg-gradient-to-r from-[#B88933] via-[#DFBA68] to-[#FFF1CC] transition-[width] duration-150"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      {/* Responsive 3-Zone Top Bar — Balanced Spacing Across All Screen Widths */}
      <div className="mx-auto flex h-[70px] w-full max-w-[1440px] items-center justify-between gap-4 px-4 sm:h-20 sm:px-6 lg:px-8 xl:gap-6 min-[1440px]:gap-8">
        {/* Zone 1: Brand Wordmark Lockup */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setOpenMenuId(null);
            setMobileOpen(false);
            onNavigateHome();
          }}
          className="flex shrink-0 items-center gap-2.5 rounded-md py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99D47]"
          aria-label="Dadwal & Associate Home"
        >
          <img
            src={solidHeader ? FIRM_CONTACT.logoLightPath : FIRM_CONTACT.logoDarkPath}
            alt="DA monogram"
            className="h-8 w-auto shrink-0 object-contain sm:h-8.5"
          />
          <span
            className={`font-display text-[14.5px] font-semibold tracking-[0.06em] whitespace-nowrap transition-colors sm:text-[15px] min-[1440px]:text-[16px] min-[1440px]:tracking-[0.075em] ${
              solidHeader ? 'text-[#071D3B]' : 'text-white'
            }`}
          >
            DADWAL{' '}
            <span className={solidHeader ? 'text-[#B88933]' : 'text-[#DFBA68]'}>&amp;</span>{' '}
            ASSOCIATE
          </span>
        </a>

        {/* Zone 2: Desktop Horizontal Navigation with Compact Anchored Floating Popovers */}
        <nav
          className="hidden min-w-0 items-center justify-center gap-0.5 xl:flex min-[1360px]:gap-1 min-[1440px]:gap-1.5"
          aria-label="Primary navigation"
        >
          {HEADER_MENU_STRUCTURE.map((item) => {
            const hasDropdown = Boolean(item.columns || item.aboutLinks);
            const isOpen = openMenuId === item.id;

            if (!hasDropdown) {
              const isContactActive = item.id === 'contact' && activeStandalonePage === 'contact';
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => {
                    cancelCloseTimer();
                    setOpenMenuId(null);
                  }}
                  onClick={() => handleJumpSection(item.href || '/contact')}
                  aria-current={isContactActive ? 'page' : undefined}
                  className={`relative cursor-pointer rounded-lg px-2 py-2 text-[12.5px] font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99D47] min-[1360px]:px-2.5 min-[1360px]:text-[13px] min-[1440px]:px-3 min-[1440px]:text-[13.5px] ${
                    isContactActive
                      ? solidHeader
                        ? 'bg-[#071D3B]/[0.06] text-[#9E7324]'
                        : 'bg-white/[0.11] text-[#DFBA68]'
                      : solidHeader
                        ? 'text-[#24364E] hover:bg-[#071D3B]/[0.05] hover:text-[#071D3B]'
                        : 'text-white/90 hover:bg-white/[0.09] hover:text-white'
                  }`}
                >
                  {item.label}
                  {isContactActive && (
                    <span
                      className={`pointer-events-none absolute right-2.5 bottom-0.5 left-2.5 h-[1.5px] ${
                        solidHeader ? 'bg-[#B88933]' : 'bg-[#DFBA68]'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            }

            const isCategoryActive =
              activeCategoryLabel === item.label || (isFirmPageActive && item.id === 'our-firm');

            return (
              <div
                key={item.id}
                className="relative"
                onMouseEnter={() => openMenu(item.id)}
                onMouseLeave={scheduleCloseMenu}
              >
                <button
                  type="button"
                  onClick={() => setOpenMenuId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  className={`relative inline-flex cursor-pointer items-center gap-1 rounded-lg px-2 py-2 text-[12.5px] font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99D47] min-[1360px]:px-2.5 min-[1360px]:text-[13px] min-[1440px]:px-3 min-[1440px]:text-[13.5px] ${
                    isOpen || isCategoryActive
                      ? solidHeader
                        ? 'bg-[#071D3B]/[0.06] text-[#9E7324]'
                        : 'bg-white/[0.11] text-[#DFBA68]'
                      : solidHeader
                        ? 'text-[#24364E] hover:bg-[#071D3B]/[0.05] hover:text-[#071D3B]'
                        : 'text-white/90 hover:bg-white/[0.09] hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown open={isOpen} />
                  {(isOpen || isCategoryActive) && (
                    <span
                      className={`pointer-events-none absolute right-2.5 bottom-0.5 left-2.5 h-[1.5px] ${
                        solidHeader ? 'bg-[#B88933]' : 'bg-[#DFBA68]'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </button>

                {/* Spacious Premium White Floating Dropdown Card */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.985 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 5, scale: 0.985 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      className={`absolute top-full z-50 pt-3 ${getDropdownAlignmentClass(item.id)}`}
                    >
                      <div
                        className={`overflow-hidden rounded-2xl border border-[#E2DDD3] bg-white shadow-[0_28px_72px_rgba(5,19,40,0.22)] ${
                          item.columns
                            ? 'w-[740px] min-[1400px]:w-[820px]'
                            : 'w-[540px] min-[1400px]:w-[600px]'
                        }`}
                      >
                        {/* Refined Editorial Top Header */}
                        {item.tagline && (
                          <div className="flex items-center justify-between gap-6 border-b border-[#ECE8DF] bg-[#FAF8F4] px-7 py-4">
                            <div className="min-w-0">
                              <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#9E7324]">
                                {item.label}
                              </p>
                              <p className="mt-1 text-[13.5px] font-medium leading-snug text-[#2A3B52]">
                                {item.tagline}
                              </p>
                            </div>
                            <span
                              className="h-8 w-px shrink-0 bg-[#E5E1D8]"
                              aria-hidden="true"
                            />
                            <span className="shrink-0 text-[11px] font-medium tracking-wide whitespace-nowrap text-[#6D7B8D]">
                              Dubai, UAE
                            </span>
                          </div>
                        )}

                        {item.columns && (
                          <div className="grid grid-cols-2 gap-x-9 gap-y-4 px-7 py-6">
                            {item.columns.map((col) => (
                              <div key={col.heading} className="min-w-0">
                                <p className="border-b border-[#ECE8DF] pb-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9E7324]">
                                  {col.heading}
                                </p>
                                <ul className="mt-3 space-y-1">
                                  {col.items.map((serviceName) => {
                                    const targetPage = findServicePageByTitle(serviceName);
                                    const isCurrentService =
                                      Boolean(activeServiceSlug) &&
                                      targetPage?.slug === activeServiceSlug;
                                    return (
                                      <li key={serviceName}>
                                        <a
                                          href={
                                            targetPage
                                              ? getServicePathBySlug(targetPage.slug)
                                              : '#services'
                                          }
                                          onClick={(e) => {
                                            e.preventDefault();
                                            handleSelectSubService(serviceName);
                                          }}
                                          aria-current={isCurrentService ? 'page' : undefined}
                                          className={`group flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-[13.5px] font-medium transition-colors ${
                                            isCurrentService
                                              ? 'bg-[#071D3B] text-white'
                                              : 'text-[#1D3048] hover:bg-[#F7F5EF] hover:text-[#071D3B]'
                                          }`}
                                        >
                                          <span className="leading-snug">{serviceName}</span>
                                          <HairlineArrowRight
                                            className={`h-3.5 w-3.5 shrink-0 transition-all ${
                                              isCurrentService
                                                ? 'text-[#DFBA68] opacity-100'
                                                : 'text-[#B88933] opacity-0 group-hover:translate-x-0.5 group-hover:opacity-100'
                                            }`}
                                          />
                                        </a>
                                      </li>
                                    );
                                  })}
                                </ul>
                              </div>
                            ))}
                          </div>
                        )}

                        {item.aboutLinks && (
                          <div className="grid grid-cols-2 gap-3 p-5">
                            {item.aboutLinks.map((lnk) => (
                              <button
                                key={lnk.label}
                                type="button"
                                onClick={() => handleJumpSection(lnk.href)}
                                className="group flex cursor-pointer items-start justify-between gap-3 rounded-xl border border-transparent bg-[#FAF8F4]/70 p-4 text-left transition-all hover:border-[#DFDBD2] hover:bg-[#FAF8F4]"
                              >
                                <div className="min-w-0">
                                  <p className="text-[14px] font-semibold text-[#071D3B] transition-colors group-hover:text-[#9E7324]">
                                    {lnk.label}
                                  </p>
                                  <p className="mt-1 text-[12.5px] leading-relaxed text-[#526276]">
                                    {lnk.detail}
                                  </p>
                                </div>
                                <HairlineArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-[#B88933] opacity-60 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                              </button>
                            ))}
                          </div>
                        )}

                        {/* Signature Royal Navy Footer Bar */}
                        <div className="flex items-center justify-between gap-6 bg-[#071D3B] px-7 py-4 text-white">
                          <p className="text-[12.5px] leading-snug text-[#C7D3E3]">
                            {item.highlightNote ??
                              'Speak directly with our Dubai advisory desk — written scope agreed upfront.'}
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              setOpenMenuId(null);
                              onSelectConsultation(`${item.label} Consultation`);
                            }}
                            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg bg-[#DFBA68] px-4 py-2 text-[12.5px] font-semibold whitespace-nowrap text-[#051328] transition-colors hover:bg-[#E8C87D]"
                          >
                            <span>
                              {item.columns ? `Discuss ${item.label}` : 'Schedule Consultation'}
                            </span>
                            <HairlineArrowDiag className="h-3.5 w-3.5 text-[#051328]" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Zone 3: Quick Search Trigger, Scope Calculator CTA & Responsive Drawer Trigger */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={() => {
              setOpenMenuId(null);
              setMobileOpen(false);
              onOpenQuickSearch();
            }}
            aria-label="Search services and UAE insights"
            title="Search services & guides (Ctrl+K)"
            className={`inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99D47] ${
              solidHeader
                ? 'border-[#D4CFC3] bg-white/75 text-[#071D3B] hover:border-[#071D3B] hover:bg-white'
                : 'border-white/22 bg-white/[0.06] text-white hover:border-[#DFBA68]/70 hover:text-[#DFBA68]'
            }`}
          >
            <HairlineSearch className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => handleJumpSection('/get-a-quote')}
            aria-current={activeStandalonePage === 'scope-calculator' ? 'page' : undefined}
            className={`hidden cursor-pointer items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-[12.5px] font-semibold whitespace-nowrap shrink-0 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99D47] sm:inline-flex min-[1440px]:px-4.5 min-[1440px]:text-[13px] ${
              activeStandalonePage === 'scope-calculator'
                ? solidHeader
                  ? 'bg-[#B88933] text-white shadow-[0_2px_10px_rgba(184,137,51,0.22)]'
                  : 'bg-[#E7C679] text-[#051328] ring-1 ring-white/50 shadow-[0_2px_12px_rgba(0,0,0,0.25)]'
                : solidHeader
                  ? 'bg-[#071D3B] text-white shadow-[0_2px_10px_rgba(7,29,59,0.14)] hover:bg-[#0D2952]'
                  : 'bg-[#DFBA68] text-[#051328] shadow-[0_2px_12px_rgba(0,0,0,0.2)] hover:bg-[#E7C679]'
            }`}
          >
            <span>Get a Quote</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-lg border px-2.5 text-[13px] font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99D47] sm:px-3.5 xl:hidden ${
              solidHeader
                ? 'border-[#D4CFC3] bg-white/70 text-[#071D3B] hover:border-[#071D3B] hover:bg-white'
                : 'border-white/25 bg-white/[0.06] text-white hover:border-white/60 hover:bg-white/12'
            }`}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <HairlineClose className="h-5 w-5 shrink-0" />
            ) : (
              <HairlineMenu className="h-5 w-5 shrink-0" />
            )}
            <span className="hidden sm:inline">{mobileOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </div>

      {/* Tablet & Mobile Full Accordion Navigation Drawer (< 1280px) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="max-h-[calc(100vh-4.5rem)] overflow-y-auto border-t border-[#E5E1D8] bg-[#F9F8F5] shadow-[0_24px_48px_rgba(7,29,59,0.14)] xl:hidden"
          >
            <div className="mx-auto max-w-3xl px-5 py-6 sm:px-8">
              <nav className="divide-y divide-[#E5E1D8]" aria-label="Mobile navigation">
                {HEADER_MENU_STRUCTURE.map((item) => {
                  const hasChildren = Boolean(item.columns || item.aboutLinks);
                  const isExpanded = mobileExpandedId === item.id;

                  if (!hasChildren) {
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleJumpSection(item.href || '#contact')}
                        className="flex min-h-[48px] w-full cursor-pointer items-center justify-between py-3.5 text-left text-[15px] font-semibold text-[#071D3B] transition-colors hover:text-[#9E7324]"
                      >
                        <span>{item.label}</span>
                        <HairlineArrowRight className="h-4 w-4 text-[#B88933]" />
                      </button>
                    );
                  }

                  return (
                    <div key={item.id} className="py-1">
                      <button
                        type="button"
                        onClick={() => setMobileExpandedId(isExpanded ? null : item.id)}
                        aria-expanded={isExpanded}
                        className={`flex min-h-[48px] w-full cursor-pointer items-center justify-between py-3 text-left text-[15px] font-semibold transition-colors ${
                          isExpanded ? 'text-[#9E7324]' : 'text-[#071D3B] hover:text-[#9E7324]'
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown open={isExpanded} />
                      </button>

                      {isExpanded && (
                        <div className="grid gap-5 pb-5 pl-2 sm:grid-cols-2">
                          {item.columns?.map((col) => (
                            <div key={col.heading}>
                              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9E7324]">
                                {col.heading}
                              </p>
                              <ul className="mt-2.5 space-y-1 border-l border-[#DFDBD2] pl-3">
                                {col.items.map((subTitle) => {
                                  const targetPage = findServicePageByTitle(subTitle);
                                  const isCurrentService =
                                    Boolean(activeServiceSlug) &&
                                    targetPage?.slug === activeServiceSlug;
                                  return (
                                    <li key={subTitle}>
                                      <a
                                        href={
                                          targetPage
                                            ? getServicePathBySlug(targetPage.slug)
                                            : '#services'
                                        }
                                        onClick={(e) => {
                                          e.preventDefault();
                                          handleSelectSubService(subTitle);
                                        }}
                                        aria-current={isCurrentService ? 'page' : undefined}
                                        className={`block w-full cursor-pointer rounded-md px-2 py-1.5 text-left text-[13px] font-medium transition-colors ${
                                          isCurrentService
                                            ? 'bg-[#071D3B] text-white'
                                            : 'text-[#2A3B52] hover:text-[#071D3B]'
                                        }`}
                                      >
                                        {subTitle}
                                      </a>
                                    </li>
                                  );
                                })}
                              </ul>
                            </div>
                          ))}

                          {item.aboutLinks && (
                            <ul className="space-y-1.5 border-l border-[#DFDBD2] pl-3 sm:col-span-2">
                              {item.aboutLinks.map((lnk) => (
                                <li key={lnk.label}>
                                  <button
                                    type="button"
                                    onClick={() => handleJumpSection(lnk.href)}
                                    className="block w-full cursor-pointer rounded-md py-1.5 text-left text-[13px] font-medium text-[#2A3B52] transition-colors hover:text-[#071D3B]"
                                  >
                                    {lnk.label}
                                  </button>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </nav>

              <div className="mt-6 grid gap-3 border-t border-[#E5E1D8] pt-5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => handleJumpSection('/get-a-quote')}
                  className="w-full cursor-pointer rounded-lg bg-[#071D3B] px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#0D2952]"
                >
                  Get a Quote
                </button>
                <a
                  href={FIRM_CONTACT.phoneHref}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#D4CFC3] bg-white px-5 py-3 text-sm font-medium text-[#071D3B] transition-colors hover:border-[#071D3B]"
                >
                  <HairlinePhone className="h-4 w-4 text-[#9E7324]" />
                  <span className="font-mono-tabular">{FIRM_CONTACT.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
