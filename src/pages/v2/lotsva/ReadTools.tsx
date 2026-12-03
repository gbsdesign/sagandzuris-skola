import React, { useEffect, useRef } from 'react';
import { Button, Press, Row, Rows, Sheet, Stepper } from '../../../components/ui2';
import { cx, FOCUS } from '../../../components/ui2/cx';

/** The reading tools' row shared by a prayer (x-lotsva) and the reader's day service (2026-12-03, the user: „ეს ფუნქციები
 *  დაამატე მედავითნესთანაც … ტექსტის თითით მოზუმვა“): the pill's look, the pill, the size sheet and the two-finger zoom. */

export const SIZE_MIN = 50;
export const SIZE_MAX = 200;

export const toolLook = (night: boolean, on: boolean) => cx(
  'flex h-tap min-w-0 flex-auto cursor-pointer items-center justify-center gap-1 rounded-full px-2 text-meta font-bold whitespace-nowrap transition',
  'active:scale-[0.97] [&_svg]:size-4 [&_svg]:shrink-0',
  on ? 'bg-wine text-white' : night ? 'bg-night-surf text-night-ink' : 'bg-surf text-ink',
  FOCUS,
);

/** One pill of the tools' row: an icon and a short word; `on` = pressed in (night, ხუცური). `help`: the ready answers of
 *  „მკითხე“ that speak of it (pages/v2/mkitkhe/light.ts lights it). */
export const Tool: React.FC<{ icon: React.ReactNode; on?: boolean; night: boolean; label?: string; help?: string; onClick: () => void; children: React.ReactNode }> = ({
  icon, on, night, label, help, onClick, children,
}) => (
  <Press onClick={onClick} aria-pressed={on === undefined ? undefined : on} title={label} data-help={help} className={toolLook(night, !!on)}>
    <span aria-hidden="true" className={cx('flex items-center', on ? 'text-white' : night ? 'text-blush' : 'text-wine')}>{icon}</span>
    {children}
  </Press>
);

/** the tools' row: sticky under the bar, the narrowest phones get two a row */
export const ToolsRow: React.FC<{ night: boolean; children: React.ReactNode }> = ({ night, children }) => (
  <div
    role="group"
    aria-label="კითხვის ხელსაწყოები"
    className={cx(
      'sticky top-[env(safe-area-inset-top,0px)] z-10 -mx-1 flex flex-wrap gap-1.5 px-1 pt-0.5 pb-1.5',
      // the ⏬'s own wrapper grows like the other pills
      '[&>span]:flex [&>span]:flex-auto [&>span>button]:w-full max-[339px]:grid max-[339px]:grid-cols-2',
      night ? 'bg-ink' : 'bg-page',
    )}
  >
    {children}
  </div>
);

export const SizeSheet: React.FC<{ open: boolean; size: number; onSize: (v: number) => void; onClose: () => void }> = ({ open, size, onSize, onClose }) => (
  <Sheet open={open} title="ასოების ზომა" onClose={onClose}>
    <Rows>
      <Row
        title="ზომა"
        sub={size === 100 ? 'ჩვეულებრივი' : 'ორი თითით ტექსტზეც გაადიდებ და დააპატარავებ'}
        wrap
        right={(
          <Stepper label="ასოების ზომა" value={size} min={SIZE_MIN} max={SIZE_MAX} step={10} onChange={onSize}
            format={v => `${v}%`} className="[&_output]:min-w-14" />
        )}
      />
    </Rows>
    {size !== 100 && <Button kind="quiet" size="md" onClick={() => onSize(100)} className="self-start">ჩვეულებრივი ზომა</Button>}
  </Sheet>
);

const dist = (t: TouchList) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);

/** Two fingers on the text make it bigger or smaller (its CSS `zoom`, `size` in %). While the fingers move only the element's
 *  zoom changes (no redraw); when they lift the size is kept by `onSize`. One finger still scrolls the page. */
export const usePinchZoom = (el: HTMLElement | null, size: number, onSize: (v: number) => void) => {
  const latest = useRef({ size, onSize });
  latest.current = { size, onSize };
  useEffect(() => {
    if (!el) return;
    let d0 = 0;
    let s0 = 100;
    let cur = 100;
    const start = (e: TouchEvent) => {
      if (e.touches.length !== 2) return;
      d0 = dist(e.touches);
      s0 = cur = latest.current.size;
    };
    const move = (e: TouchEvent) => {
      if (e.touches.length !== 2 || !d0) return;
      e.preventDefault();
      const v = Math.round(Math.min(SIZE_MAX, Math.max(SIZE_MIN, (s0 * dist(e.touches)) / d0)) / 5) * 5;
      if (v === cur) return;
      cur = v;
      el.style.zoom = String(v / 100);
    };
    const end = (e: TouchEvent) => {
      if (!d0 || e.touches.length >= 2) return;
      d0 = 0;
      if (cur !== latest.current.size) latest.current.onSize(cur);
    };
    el.addEventListener('touchstart', start, { passive: true });
    el.addEventListener('touchmove', move, { passive: false });
    el.addEventListener('touchend', end);
    el.addEventListener('touchcancel', end);
    return () => {
      el.removeEventListener('touchstart', start);
      el.removeEventListener('touchmove', move);
      el.removeEventListener('touchend', end);
      el.removeEventListener('touchcancel', end);
    };
  }, [el]);
};
