import React, { useEffect, useRef, useState } from 'react';
import { FacebookLogo, WhatsappLogo } from '../../icons/phosphorShim';
import { triggerHaptic } from '../../utils/haptics';
import { CALENDAR_EVENT, todayIso } from '../../data/churchCalendar';
import { ChurchCalendarPanel } from '../calendar/ChurchCalendarPanel';
import { useMembership } from '../../utils/memberAccess';
import { useNavigation } from '../../context';

const FB_PAGE = 'https://www.facebook.com/passangermgzavrebi';

interface FooterProps {
  logoUrl: string;
  /** the new look: only the church calendar's window (the links live on the settings page) */
  bare?: boolean;
}

// the open calendar is a history entry of its own (sgCal), so the phone's „back“ closes it
const historyCal = () => { try { return !!(window.history.state || {}).sgCal; } catch { return false; } };

export const Footer: React.FC<FooterProps> = ({ logoUrl, bare }) => {
  // the church calendar opens as a sheet over the page (the page underneath stays where it was)
  const [calOpen, setCalOpen] = useState(historyCal);
  const [visible, setVisible] = useState(false);
  const [calIso, setCalIso] = useState(todayIso);
  const sheetRef = useRef<HTMLDivElement>(null);
  // the calendar's button lives in the library now (pages/library/Shelf.tsx); the sheet stays here and opens by CALENDAR_EVENT.
  // It is for members a superadmin gave it to (utils/memberAccess); for others it does not show
  const canCal = useMembership().can('calendar');
  const canRef = useRef(canCal);
  canRef.current = canCal;
  // the new look: the calendar is a page of its own (pages/v2/kalendari, board x-kalendari), its day the page's mapItem
  const nav = useNavigation();
  const toPage = useRef<((iso: string) => void) | null>(null);
  toPage.current = bare ? (iso: string) => {
    nav.navigateTo('calendar');
    nav.openMapItem(iso === todayIso() ? '' : iso);
  } : null;

  const open = (iso?: string) => {
    if (iso) setCalIso(iso);
    sheetRef.current?.scrollTo({ top: 0 });
    if (historyCal()) return;
    try { window.history.pushState({ ...(window.history.state || {}), sgCal: 1 }, ''); } catch { /* still opens */ }
    setCalOpen(true);
  };
  const close = () => {
    triggerHaptic(8);
    if (historyCal()) window.history.back();
    else setCalOpen(false);
  };

  useEffect(() => {
    const onPop = () => setCalOpen(historyCal());
    // "სრულად" on today's-saints line, a feast in the library: the sheet opens on that day
    const onOpen = (e: Event) => {
      if (!canRef.current) return;
      const iso = (e as CustomEvent<string>).detail || todayIso();
      if (toPage.current) toPage.current(iso);
      else open(iso);
    };
    window.addEventListener('popstate', onPop);
    window.addEventListener(CALENDAR_EVENT, onOpen);
    return () => {
      window.removeEventListener('popstate', onPop);
      window.removeEventListener(CALENDAR_EVENT, onOpen);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const shown = calOpen && canCal;
  useEffect(() => {
    if (!shown) { setVisible(false); return; }
    const r = requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true)));
    return () => cancelAnimationFrame(r);
  }, [shown]);

  const calendar = shown && (
        <div
          ref={sheetRef}
          role="dialog"
          aria-modal="true"
          aria-label="საეკლესიო კალენდარი"
          className={`fixed inset-0 z-[80] overflow-y-auto overscroll-contain bg-[#fbf6ec] safe-top safe-bottom safe-x transition-[opacity,transform] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            visible ? 'opacity-100 translate-y-0 duration-300' : 'opacity-0 translate-y-3 duration-200'
          }`}
        >
          <ChurchCalendarPanel iso={calIso} onChange={setCalIso} onClose={close} />
        </div>
  );
  if (bare) return <>{calendar}</>;

  return (
    <footer className="safe-bleed safe-bottom border-t border-[#e8dcc8] bg-[#fbf6ec]">
      {calendar}
      {/* one row: [Facebook] [WhatsApp] (icon-only on a phone), the © line under it;
          the logo and the name only from the sm breakpoint up — a phone has them in the header already */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col items-center gap-3 text-xs text-[#8a7a6a]">
        <div className="w-full flex items-center justify-center sm:justify-between gap-3">
          <div className="hidden sm:flex items-center gap-2.5">
            <img
              src={logoUrl}
              alt="აქ საგანძურია"
              className="w-8 h-8 rounded-lg object-contain bg-white ring-1 ring-[#e8dcc8] p-0.5"
              referrerPolicy="no-referrer"
            />
            <span className="font-serif-ge font-bold text-[#4a3426] text-[15px]">აქ საგანძურია</span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={FB_PAGE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 h-10 w-10 sm:w-auto sm:px-4 justify-center rounded-full bg-white/70 hover:bg-white ring-1 ring-[#e8dcc8] hover:ring-[#1877F2]/40 transition-colors duration-200 text-sm group"
              title="Facebook გვერდი"
              aria-label="Facebook გვერდი"
            >
              <FacebookLogo className="w-[18px] h-[18px] fill-[#7a2028] group-hover:fill-[#1877F2] transition-colors duration-200" />
              <span className="hidden sm:inline font-semibold text-[#4a3426]">Facebook</span>
            </a>

            <a
              href="https://wa.me/995591944792"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 h-10 w-10 sm:w-auto sm:px-4 justify-center rounded-full bg-white/70 hover:bg-white ring-1 ring-[#e8dcc8] hover:ring-[#25D366]/50 transition-colors duration-200 text-sm group"
              title="WhatsApp კონტაქტი"
              aria-label="WhatsApp კონტაქტი"
            >
              <WhatsappLogo className="w-[18px] h-[18px] fill-[#7a2028] group-hover:fill-[#25D366] transition-colors duration-200" />
              <span className="hidden sm:inline font-semibold text-[#4a3426]">WhatsApp</span>
            </a>
          </div>
        </div>

        <span>© {new Date().getFullYear()} საგანძურის სკოლა · ყველა უფლება დაცულია</span>
      </div>
    </footer>
  );
};
