import React from 'react';
import { ArrowUpRight, Church, type LucideIcon } from 'lucide-react';
import { ChalkboardTeacher } from '../../../icons/phosphorShim';
import { Press, cx, FOCUS, FOCUS_IN } from '../../../components/ui2';

// The new look's home page. Since 2026-11-22 it has no vine and no grapes (the user: „ყურძენი და ხე მოაცილო, თანამედროვე
// ღილაკები დახატო … პირველი მთავარი ღილაკი არის მიმდინარე გაკვეთილი, მერე გალობა სიმღერა ლოცვა, შემდეგ დაბლა სხვა ღილაკები
// მცირედ“), then „დახვეწე … უფრო თანამედროვედ“ and „ულტრა თანამედროვე მინდა“ the same night:
// - one holy father's saying in a quiet white card;
// - „გაკვეთილი“ (until 2026-11-22 „მიმდინარე გაკვეთილი“): a compact wine row with a warm glow (it opens what the vine's
//   „გაკვეთილი“ bunch opened — a student's teacher chat, everyone else the letters);
// - გალობა · სიმღერა · ლოცვანი as a mosaic: გალობა tall on the left, the other two stacked on the right;
// - the other sections as an app grid in one white card: a colour square with a gloss, the name under it.
// 2026-12-04 (the user: „ყველა წარწერას უკან ფონები მოიხსენი … მხოლოდ იკონები დარჩეს“): no card, square, glow or faint big
// icon behind any words or icons; the fonts and the icons are as they were. The same night the words got a ground again: the
// plain parchment cut, untouched, from the middle of the „სახიობა“ album cover (`.sg-paper-card`, /home/qagaldi.jpg).
// Pure: everything comes by props (HomeV2 is the wrapper with the app's data).

export interface HomeTile {
  id: string;
  word: string;
  Icon: LucideIcon;
  /** the section's colour (a design rules' ground: bg-wine, bg-leaf …) */
  tone: string;
  /** the admin set it „მალე“: the tile says so, a tap only tells */
  soon?: boolean;
  onOpen: () => void;
}

export interface HomeV2ViewProps {
  saying: { text: string; author: string };
  /** „გაკვეთილი“: none — the card is not drawn (a member with no letters) */
  /** `onProgram`: the round ⛪ on the card — „დღევანდელი წირვა“ (teachers and admins) */
  lesson?: { unread: number; onOpen: () => void; onProgram?: () => void };
  /** the three big tiles: გალობა · სიმღერა · ლოცვანი (a hidden section is left out) */
  main: HomeTile[];
  /** the other sections, small, four in a row */
  more: HomeTile[];
  /** under the buttons: the classes card and the member's own buttons */
  children?: React.ReactNode;
}

/** the long names may break here on the narrowest phones (with a hyphen), never anywhere else */
const SOFT: Record<string, string> = { 'მედავითნეობა': 'მედავით­ნეობა', 'ბიბლიოთეკა': 'ბიბლიო­თეკა', 'ვიდეოთეკა': 'ვიდეო­თეკა' };
const soft = (word: string) => SOFT[word] ?? word;

/** each section's colour for its icon on the parchment (2026-12-10: the icons were white there and could hardly be seen) */
const INK: Record<string, string> = {
  'bg-wine': 'text-wine', 'bg-leaf': 'text-leaf-ink', 'bg-gold': 'text-gold-ink',
  'bg-sea': 'text-sea', 'bg-plum': 'text-plum', 'bg-clay': 'text-clay',
};

/** a section's mark: its icon in the section's colour on the parchment, light on the red leather */
const Glyph: React.FC<{ tile: HomeTile; size: 'lg' | 'md' | 'sm'; light?: boolean }> = ({ tile, size, light }) => (
  <span aria-hidden="true" className={cx(
    'relative flex shrink-0 items-center justify-center', light ? '' : tile.soon ? 'text-mut' : INK[tile.tone] ?? 'text-wine',
    size === 'lg' ? 'size-13 [&_svg]:size-[26px]' : size === 'md' ? 'size-11 [&_svg]:size-[22px]' : 'size-11 [&_svg]:size-5',
  )}>
    <tile.Icon strokeWidth={2} className="relative" />
  </span>
);

/** one of გალობა · სიმღერა · ლოცვანი: the mark above, the name at the foot, the section's icon faint and large in the corner */
// the buttons lie on the user's red leather with its crosses (2026-12-11, „ღილაკების უკან ფონიც ეგ“), the words and icons light
const MainTile: React.FC<{ tile: HomeTile; tall?: boolean; className?: string; style?: React.CSSProperties }> = ({ tile, tall, className, style }) => (
  <Press onClick={tile.onOpen} style={style} className={cx(
    'sg-up sg-leather-card group relative isolate flex cursor-pointer flex-col items-start justify-between gap-3 overflow-hidden rounded-card p-4 text-left select-none',
    'transition active:scale-[0.97]', tall ? 'min-h-[204px]' : 'min-h-[97px] p-3.5', FOCUS, className,
  )}>
    <Glyph tile={tile} size={tall ? 'lg' : 'md'} light />
    <span className="flex flex-col">
      <span className={cx('leading-tight font-bold tracking-[-0.01em]', tall ? 'text-title' : 'text-lead', tile.soon && 'opacity-75')}>{tile.word}</span>
      {tile.soon && <span className="text-cap leading-tight font-semibold opacity-75">მალე</span>}
    </span>
  </Press>
);

/** the red cross cut from the user's screenshot (2026-12-04), at the page's top and bottom, centred — as it is, never redrawn */
const Cross: React.FC = () => (
  <img src="/home/jvari.png" alt="" aria-hidden="true" className="pointer-events-none mx-auto block h-9 w-auto select-none" />
);

/** a step's delay for the page's gentle rise on opening */
const rise = (i: number): React.CSSProperties => ({ animationDelay: `${i * 45}ms` });

export const HomeV2View: React.FC<HomeV2ViewProps> = ({ saying, lesson, main, more, children }) => (
  // -mt-0.5: the app frame gives the home 4px under its bar, the boards 2px
  <div className="relative z-[1] mx-auto -mt-0.5 flex w-full max-w-lg flex-col gap-3">
    {/* the user's third drawing (the medallion in the sky over hills, standing stones and a cross, upright), the file exactly
        as he sent it (2026-12-10; before it his book-pages drawing, his first drawing, the mountain photo, the flag) — never
        re-encoded, filtered or tinted, only fitted by CSS: it fills the screen; a phone shows it whole in height, a computer the
        medallion and the hills' line (object 50 % 33 %) */}
    <img
      src="/home/sagandzuri-fon-3.jpg"
      alt=""
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-[1] h-full w-full object-cover object-[50%_33%]"
    />
    <Cross />

    {/* one saying, changing every quarter hour: a quiet card, a large faint quote mark in its lower corner (under the short
        author's line, so it never lies under the words) */}
    <figure className="sg-up sg-paper-card relative m-0 flex shrink-0 flex-col gap-1.5 overflow-hidden rounded-card px-5 py-4" style={rise(0)}>
      <blockquote className="relative m-0 text-body leading-[1.5] wrap-break-word text-ink">{saying.text}</blockquote>
      <figcaption className="relative text-meta font-semibold text-wine">— {saying.author}</figcaption>
    </figure>

    {/* the main card: where my learning is now — deep wine, a warm glow behind, one compact row (2026-11-22, the user:
        „მარტო გაკვეთილი ეწეროს … უფრო კომპაქტური გახადე“): the mark, „გაკვეთილი“ (new letters under it), the arrow */}
    {lesson && (
      <Press
        onClick={lesson.onOpen}
        aria-label={lesson.unread ? `სწავლა, ${lesson.unread} ახალი წერილი` : 'სწავლა'}
        style={rise(1)}
        className={cx(
          'sg-up group relative isolate flex min-h-[76px] w-full cursor-pointer items-center gap-3.5 overflow-hidden rounded-card',
          'sg-photo-text px-4 py-3.5 text-left text-white select-none transition active:scale-[0.98]', FOCUS,
        )}
      >
        <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center [&_svg]:size-[22px]">
          <ChalkboardTeacher strokeWidth={2} />
        </span>
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="text-title leading-tight font-bold tracking-[-0.01em]">სწავლა</span>
          {lesson.unread > 0 && (
            <span className="flex items-center gap-1.5 text-cap leading-tight font-semibold text-white/85">
              <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-blush" />
              {lesson.unread} ახალი წერილი
            </span>
          )}
        </span>
        {/* today's service, only its sign (2026-11-22 evening, the user: „ლამაზი მრგვალი ღილაკი დღევანდელი მსახურების … მხოლოდ ლოგო“) */}
        {lesson.onProgram && (
          <span role="button" tabIndex={0} aria-label="დღევანდელი წირვა" title="დღევანდელი წირვა"
            onPointerDown={e => e.stopPropagation()}
            onClick={e => { e.stopPropagation(); e.preventDefault(); lesson.onProgram?.(); }}
            onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); lesson.onProgram?.(); } }}
            className={cx('relative flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full transition active:scale-90 [&_svg]:size-[22px]', FOCUS_IN)}>
            <Church strokeWidth={2} aria-hidden="true" />
          </span>
        )}
        <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-full text-wine transition group-active:scale-90 [&_svg]:size-5">
          <ArrowUpRight strokeWidth={2.5} />
        </span>
      </Press>
    )}

    {/* გალობა · სიმღერა · ლოცვანი — a mosaic: გალობა tall on the left, the other two stacked on the right */}
    {main.length === 3 ? (
      <div className="grid grid-cols-2 gap-2.5">
        <MainTile tile={main[0]} tall className="row-span-2" style={rise(2)} />
        <MainTile tile={main[1]} style={rise(3)} />
        <MainTile tile={main[2]} style={rise(4)} />
      </div>
    ) : main.length > 0 && (
      <div className={cx('grid gap-2.5', main.length === 2 ? 'grid-cols-2' : 'grid-cols-1')}>
        {main.map((t, i) => <MainTile key={t.id} tile={t} style={rise(2 + i)} />)}
      </div>
    )}

    {/* the other sections: an app grid in one white card, four in a row */}
    {more.length > 0 && (
      <section aria-label="სხვა განყოფილებები" className="sg-up flex flex-col gap-2 pt-1" style={rise(5)}>
        <h2 className="sg-photo-text m-0 px-2 text-meta font-semibold text-mut">სხვა განყოფილებები</h2>
        <div className="sg-leather-card grid grid-cols-4 gap-y-1 overflow-hidden rounded-card p-1.5">
          {more.map(t => (
            <Press key={t.id} onClick={t.onOpen} className={cx(
              'flex min-h-[90px] cursor-pointer flex-col items-center justify-start gap-1.5 rounded-tile pt-2.5 pb-2 text-center select-none',
              'transition active:scale-95', FOCUS_IN,
            )}>
              <Glyph tile={t} size="sm" light />
              <span className={cx('text-cap leading-tight font-semibold hyphens-manual', t.soon && 'opacity-75')}>{soft(t.word)}</span>
              {t.soon && <span className="-mt-1 text-cap leading-tight opacity-75">მალე</span>}
            </Press>
          ))}
        </div>
      </section>
    )}

    {children && <div className="sg-bare-shelf flex flex-col items-center gap-3 px-1 pt-1">{children}</div>}

    <Cross />
  </div>
);
