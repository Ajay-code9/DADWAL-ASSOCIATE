import { useCallback, useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent, SVGProps } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { HairlineArrowDiag, HairlineClose } from './BrandIcons';
import { FIRM_CONTACT } from '../data/dadwalData';

interface FloatingQuickBarProps {
  onSelectConsultation: (serviceTitle?: string) => void;
}

interface DockPosition {
  x: number;
  y: number;
}

type IconProps = SVGProps<SVGSVGElement>;

/** Crisp executive phone handset icon */
function ConciergePhoneIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
    </svg>
  );
}

/** Authentic high-precision WhatsApp emblem */
function ConciergeWhatsAppIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12.03 2C6.51 2 2.04 6.46 2.04 11.96c0 1.97.57 3.81 1.56 5.36L2 22l4.84-1.54a9.95 9.95 0 0 0 5.19 1.45c5.52 0 9.99-4.46 9.99-9.95C22.02 6.46 17.55 2 12.03 2Zm0 18.14a8.18 8.18 0 0 1-4.18-1.15l-.3-.18-2.87.91.93-2.8-.2-.31a8.12 8.12 0 0 1-1.26-4.35c0-4.5 3.67-8.16 8.18-8.16 4.52 0 8.19 3.66 8.19 8.16 0 4.51-3.67 8.18-8.19 8.18Zm4.49-6.11c-.25-.12-1.46-.72-1.68-.8-.23-.08-.39-.12-.56.12-.16.25-.64.8-.78.97-.14.16-.29.19-.53.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.23-1.45-1.37-1.7-.14-.24-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.24.25-.41.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.41-.56-.42h-.47c-.16 0-.43.06-.66.31-.22.25-.86.84-.86 2.05s.88 2.38 1 2.54c.13.16 1.74 2.65 4.21 3.71.59.25 1.05.4 1.4.52.59.19 1.13.16 1.55.1.47-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.14-1.17-.06-.1-.22-.16-.47-.29Z"
      />
    </svg>
  );
}

/** Crisp executive envelope / mail icon */
function ConciergeMailIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M3.75 5.25A2.25 2.25 0 0 0 1.5 7.5v9a2.25 2.25 0 0 0 2.25 2.25h16.5a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25H3.75Zm.53 1.5h15.44L12 12.15 4.28 6.75ZM3 8.13l8.57 6a.75.75 0 0 0 .86 0l8.57-6V16.5a.75.75 0 0 1-.75.75H3.75a.75.75 0 0 1-.75-.75V8.13Z" />
    </svg>
  );
}

/** 6-dot tactile drag grip handle */
function DragGripIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 10" fill="currentColor" aria-hidden="true" {...props}>
      <circle cx="3" cy="2.5" r="1.25" />
      <circle cx="8" cy="2.5" r="1.25" />
      <circle cx="13" cy="2.5" r="1.25" />
      <circle cx="3" cy="7.5" r="1.25" />
      <circle cx="8" cy="7.5" r="1.25" />
      <circle cx="13" cy="7.5" r="1.25" />
    </svg>
  );
}

const EDGE_MARGIN = 16;
const TOP_SAFE_MARGIN = 92;

export function FloatingQuickBar({ onSelectConsultation }: FloatingQuickBarProps) {
  const [visible, setVisible] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(false);
  const [position, setPosition] = useState<DockPosition | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const dockRef = useRef<HTMLElement | null>(null);
  const dragStateRef = useRef<{
    active: boolean;
    moved: boolean;
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  } | null>(null);

  const clampPosition = useCallback((x: number, y: number): DockPosition => {
    const rect = dockRef.current?.getBoundingClientRect();
    const width = rect?.width ?? 56;
    const height = rect?.height ?? 258;
    const maxX = Math.max(EDGE_MARGIN, window.innerWidth - width - EDGE_MARGIN);
    const maxY = Math.max(TOP_SAFE_MARGIN, window.innerHeight - height - EDGE_MARGIN);
    return {
      x: Math.min(maxX, Math.max(EDGE_MARGIN, x)),
      y: Math.min(maxY, Math.max(TOP_SAFE_MARGIN, y)),
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 340);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Keep dragged dock clamped inside viewport on window resize
  useEffect(() => {
    const onResize = () => {
      setPosition((prev) => (prev ? clampPosition(prev.x, prev.y) : prev));
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [clampPosition]);

  // Global pointer move & pointer up listeners for silky-smooth drag anywhere on screen
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const state = dragStateRef.current;
      if (!state || !state.active || e.pointerId !== state.pointerId) return;

      const dx = e.clientX - state.startX;
      const dy = e.clientY - state.startY;
      if (!state.moved && Math.hypot(dx, dy) < 4) return;

      if (!state.moved) {
        state.moved = true;
        setIsDragging(true);
      }

      setPosition(clampPosition(state.originX + dx, state.originY + dy));
    };

    const endDrag = (e: PointerEvent) => {
      const state = dragStateRef.current;
      if (!state || e.pointerId !== state.pointerId) return;
      const didMove = state.moved;
      dragStateRef.current = null;
      if (didMove) {
        // Delay clearing slightly so click suppression catches trailing click
        window.setTimeout(() => setIsDragging(false), 60);
      } else {
        setIsDragging(false);
      }
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', endDrag);
      window.removeEventListener('pointercancel', endDrag);
    };
  }, [clampPosition]);

  const handleDragStart = (e: ReactPointerEvent<HTMLElement>) => {
    if (e.button !== 0) return;
    const rect = dockRef.current?.getBoundingClientRect();
    if (!rect) return;

    dragStateRef.current = {
      active: true,
      moved: false,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: rect.left,
      originY: rect.top,
    };
  };

  // Automatically place tooltips on the right side when dock is dragged to the left half of viewport
  const dockOnLeftHalf =
    position !== null && typeof window !== 'undefined' && position.x < window.innerWidth / 2;

  const tooltipPositionClass = dockOnLeftHalf
    ? 'left-full ml-3 -translate-x-1 group-hover:translate-x-0'
    : 'right-full mr-3 translate-x-1 group-hover:translate-x-0';

  return (
    <AnimatePresence>
      {visible && (
        <>
          {/* Desktop: Moveable Draggable Advisory Concierge Dock */}
          <motion.aside
            ref={dockRef}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Direct advisory quick actions"
            onPointerDown={handleDragStart}
            style={
              position
                ? { left: `${position.x}px`, top: `${position.y}px`, right: 'auto', transform: 'none' }
                : undefined
            }
            className={`fixed z-30 hidden select-none md:block ${
              position ? '' : 'top-1/2 right-5 -translate-y-1/2'
            } ${isDragging ? 'cursor-grabbing' : ''}`}
          >
            <div
              className={`flex flex-col items-center gap-1 rounded-2xl border bg-[#061830]/96 p-1.5 text-white backdrop-blur-md transition-shadow ${
                isDragging
                  ? 'border-[#DFBA68]/65 shadow-[0_26px_64px_rgba(5,19,40,0.52)]'
                  : 'border-white/15 shadow-[0_20px_50px_rgba(5,19,40,0.38)]'
              }`}
            >
              {/* Tactile Drag Handle + DA Monogram */}
              <div
                title="Drag to move anywhere on screen"
                className="group relative flex w-full cursor-grab flex-col items-center rounded-xl pt-1.5 pb-1.5 transition-colors hover:bg-white/[0.06] active:cursor-grabbing"
              >
                <DragGripIcon className="h-2.5 w-4 text-[#DFBA68]/80 transition-colors group-hover:text-[#DFBA68]" />
                <span className="mt-1 font-display text-[10.5px] font-bold tracking-[0.16em] text-[#DFBA68]">
                  DA
                </span>
                {!isDragging && (
                  <span
                    className={`pointer-events-none absolute top-1/2 -translate-y-1/2 rounded-lg border border-white/15 bg-[#061830] px-2.5 py-1 text-[11px] font-medium whitespace-nowrap text-[#CBD5E1] opacity-0 shadow-lg transition-all duration-200 group-hover:opacity-100 ${tooltipPositionClass}`}
                  >
                    Drag to move
                  </span>
                )}
              </div>

              <span className="h-px w-7 bg-white/12" aria-hidden="true" />

              {/* Action 1: Direct Phone Call */}
              <a
                href={FIRM_CONTACT.phoneHref}
                draggable={false}
                onClick={(e) => {
                  if (isDragging) e.preventDefault();
                }}
                aria-label={`Call ${FIRM_CONTACT.phoneDisplay}`}
                className="group relative flex h-10 w-10 items-center justify-center rounded-xl text-[#E2E8F0] transition-colors hover:bg-white/10 hover:text-[#DFBA68] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBA68]"
              >
                <ConciergePhoneIcon className="h-[19px] w-[19px]" />
                {!isDragging && (
                  <span
                    className={`pointer-events-none absolute flex items-center gap-2 rounded-lg border border-white/15 bg-[#061830] px-3 py-1.5 text-xs font-medium whitespace-nowrap text-white opacity-0 shadow-lg transition-all duration-200 group-hover:opacity-100 ${tooltipPositionClass}`}
                  >
                    <span className="text-[#9FB2CA]">Call</span>
                    <span className="font-mono-tabular text-[#DFBA68]">
                      {FIRM_CONTACT.phoneDisplay}
                    </span>
                  </span>
                )}
              </a>

              {/* Action 2: WhatsApp */}
              <a
                href={FIRM_CONTACT.whatsappHref}
                target="_blank"
                rel="noreferrer"
                draggable={false}
                onClick={(e) => {
                  if (isDragging) e.preventDefault();
                }}
                aria-label="Message Dadwal & Associate on WhatsApp"
                className="group relative flex h-10 w-10 items-center justify-center rounded-xl text-[#E2E8F0] transition-colors hover:bg-[#25D366]/15 hover:text-[#25D366] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
              >
                <ConciergeWhatsAppIcon className="h-[20px] w-[20px]" />
                {!isDragging && (
                  <span
                    className={`pointer-events-none absolute rounded-lg border border-white/15 bg-[#061830] px-3 py-1.5 text-xs font-medium whitespace-nowrap text-white opacity-0 shadow-lg transition-all duration-200 group-hover:opacity-100 ${tooltipPositionClass}`}
                  >
                    WhatsApp Desk
                  </span>
                )}
              </a>

              {/* Action 3: Direct Email */}
              <a
                href={FIRM_CONTACT.emailHref}
                draggable={false}
                onClick={(e) => {
                  if (isDragging) e.preventDefault();
                }}
                aria-label={`Email ${FIRM_CONTACT.email}`}
                className="group relative flex h-10 w-10 items-center justify-center rounded-xl text-[#E2E8F0] transition-colors hover:bg-white/10 hover:text-[#DFBA68] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBA68]"
              >
                <ConciergeMailIcon className="h-[19px] w-[19px]" />
                {!isDragging && (
                  <span
                    className={`pointer-events-none absolute rounded-lg border border-white/15 bg-[#061830] px-3 py-1.5 text-xs font-medium whitespace-nowrap text-white opacity-0 shadow-lg transition-all duration-200 group-hover:opacity-100 ${tooltipPositionClass}`}
                  >
                    {FIRM_CONTACT.email}
                  </span>
                )}
              </a>

              <span className="my-0.5 h-px w-7 bg-white/12" aria-hidden="true" />

              {/* Primary Brushed Gold Action: Book Consultation */}
              <button
                type="button"
                onClick={() => {
                  if (!isDragging) onSelectConsultation();
                }}
                aria-label="Schedule a Consultation"
                className="group relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-[#DFBA68] text-[#051328] transition-colors hover:bg-[#E7C679] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <HairlineArrowDiag className="h-[18px] w-[18px]" />
                {!isDragging && (
                  <span
                    className={`pointer-events-none absolute rounded-lg border border-[#DFBA68]/40 bg-[#061830] px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-[#DFBA68] opacity-0 shadow-xl transition-all duration-200 group-hover:opacity-100 ${tooltipPositionClass}`}
                  >
                    Schedule Consultation
                  </span>
                )}
              </button>
            </div>
          </motion.aside>

          {/* Mobile: Compact Bottom-Right Expandable Contact Menu */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
            transition={{ duration: 0.24 }}
            className="fixed right-4 bottom-5 z-30 flex flex-col items-end gap-2.5 md:hidden"
          >
            <AnimatePresence>
              {mobileExpanded && (
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.96 }}
                  transition={{ duration: 0.2 }}
                  className="w-60 overflow-hidden rounded-2xl border border-white/15 bg-[#061830]/97 p-2 text-white shadow-[0_20px_50px_rgba(5,19,40,0.45)] backdrop-blur-md"
                >
                  <a
                    href={FIRM_CONTACT.phoneHref}
                    onClick={() => setMobileExpanded(false)}
                    className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-medium text-[#E2E8F0] hover:bg-white/10"
                  >
                    <ConciergePhoneIcon className="h-4 w-4 shrink-0 text-[#DFBA68]" />
                    <span className="font-mono-tabular">{FIRM_CONTACT.phoneDisplay}</span>
                  </a>

                  <a
                    href={FIRM_CONTACT.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setMobileExpanded(false)}
                    className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-medium text-[#E2E8F0] hover:bg-white/10"
                  >
                    <ConciergeWhatsAppIcon className="h-4 w-4 shrink-0 text-[#25D366]" />
                    <span>WhatsApp Desk</span>
                  </a>

                  <a
                    href={FIRM_CONTACT.emailHref}
                    onClick={() => setMobileExpanded(false)}
                    className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-medium text-[#E2E8F0] hover:bg-white/10"
                  >
                    <ConciergeMailIcon className="h-4 w-4 shrink-0 text-[#DFBA68]" />
                    <span className="truncate">{FIRM_CONTACT.email}</span>
                  </a>

                  <div className="my-1.5 h-px bg-white/12" />

                  <button
                    type="button"
                    onClick={() => {
                      setMobileExpanded(false);
                      onSelectConsultation();
                    }}
                    className="flex w-full cursor-pointer items-center justify-between rounded-xl bg-[#DFBA68] px-3.5 py-2.5 text-xs font-semibold text-[#051328]"
                  >
                    <span>Schedule Consultation</span>
                    <HairlineArrowDiag className="h-4 w-4" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="button"
              onClick={() => setMobileExpanded((prev) => !prev)}
              aria-expanded={mobileExpanded}
              aria-label={mobileExpanded ? 'Close direct advisory menu' : 'Open direct advisory menu'}
              className="flex h-12 cursor-pointer items-center gap-2 rounded-xl border border-[#DFBA68]/50 bg-[#061830]/96 px-4 text-xs font-semibold tracking-[0.1em] uppercase text-white shadow-[0_14px_34px_rgba(5,19,40,0.4)] backdrop-blur-md"
            >
              {mobileExpanded ? (
                <>
                  <HairlineClose className="h-4 w-4 text-[#DFBA68]" />
                  <span>Close</span>
                </>
              ) : (
                <>
                  <ConciergePhoneIcon className="h-4 w-4 text-[#DFBA68]" />
                  <span>Consult</span>
                </>
              )}
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
