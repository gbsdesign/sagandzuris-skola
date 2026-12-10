import React from 'react';
import { GrapeNav } from '../components/home/GrapeNav';
import { PlateScatter, Qvevri, SpiralJug } from '../components/home/PlateOrnaments';
import { ShortcutShelf } from '../components/home/ShortcutShelf';
import { BirthdaysSoon } from '../components/home/BirthdaysSoon';
import { useAccess } from '../hooks/useAccess';
import { SAYINGS_ABOVE, SAYINGS_BELOW, Saying } from '../data/sayings';

interface HomePageProps {
  logoUrl: string;
}


const ROTATE_MS = 15 * 60 * 1000;

/** The same pair for everyone in the same quarter hour; moves on by itself while the page is open. */
function useSayingSlot(): number {
  const [slot, setSlot] = React.useState(() => Math.floor(Date.now() / ROTATE_MS));
  React.useEffect(() => {
    const id = window.setTimeout(() => setSlot(Math.floor(Date.now() / ROTATE_MS)), ROTATE_MS - (Date.now() % ROTATE_MS) + 500);
    return () => window.clearTimeout(id);
  }, [slot]);
  return slot;
}

const FatherSaying: React.FC<Saying & { className?: string }> = ({ text, author, icon, face, className = '' }) => (
  <figure className={`relative w-full max-w-md flex items-start gap-4 text-left ${className}`}>
    <span className="shrink-0 w-[72px] h-[72px] rounded-full overflow-hidden ring-2 ring-[#c9a24a]/70 ring-offset-2 ring-offset-[#fbf6ee] shadow-sm">
      <img
        src={icon}
        alt={author}
        loading="lazy"
        className="w-full h-full object-cover object-top"
        style={face && { transform: `scale(${face.scale})`, transformOrigin: face.origin }}
      />
    </span>
    <div className="min-w-0 pt-0.5">
      <blockquote className="font-serif-ge italic text-[14px] sm:text-[15px] leading-relaxed text-[#4a3b2e]">
        „{text}“
      </blockquote>
      <figcaption className="mt-1.5 text-right text-[13px] text-[#9a3324]">— {author}</figcaption>
    </div>
  </figure>
);

export const HomePage: React.FC<HomePageProps> = ({ logoUrl }) => {
  const slot = useSayingSlot();
  const access = useAccess();
  return (
    <div className="relative isolate overflow-hidden px-5 py-8 sm:px-10 sm:py-12 text-center flex flex-col items-center text-[#2a2017]">
      {/* the user's drawing behind the whole home page, the file exactly as he sent it (2026-12-10) — no filter, no tint */}
      <img
        src="/home/sagandzuri-fon-2.jpg"
        alt=""
        aria-hidden
        className="pointer-events-none absolute top-[-6%] left-[-7%] -z-10 h-[112%] w-[112%] max-w-none object-cover object-[94%_50%]"
      />
      {/* School logo straight on the parchment (multiply drops its white background), vine ornament under it */}
      <PlateScatter />
      {/* the day card (today's saints + the reviews due) was taken off at the user's wish (2026-11-06: „მოხსენი, ეს არ
          უნდა“) — don't bring it back unasked */}
      {/* birthdays: within five days for teachers and admins, today's for members */}
      {access.on('birthdays') && <BirthdaysSoon className="relative mb-3" />}
      <div className="mb-3" aria-hidden />
      {/* holy fathers' words, changing every 15 minutes: toward God above the logo, toward people under the Patriarch's "cross" */}
      <FatherSaying key={`a${slot}`} {...SAYINGS_ABOVE[slot % SAYINGS_ABOVE.length]} className="mb-6" />
      <div className="relative w-full flex justify-center">
        {/* small screens: qvevri and jug from the plate flank the logo */}
        <Qvevri className="orn-bob lg:hidden absolute left-0 sm:left-[6%] bottom-2 w-[18%] max-w-24" />
        <SpiralJug className="orn-bob lg:hidden absolute right-0 sm:right-[6%] bottom-2 w-[18%] max-w-24" />
      <img
        src={logoUrl}
        alt="საგანძურის სკოლა"
        className="w-44 h-44 sm:w-56 sm:h-56 object-contain mix-blend-multiply"
        referrerPolicy="no-referrer"
      />
      </div>
      {/* on a phone the vine takes the page's side padding too, so its labels have room */}
      <div className="relative mt-2 w-[calc(100%+2.5rem)] sm:w-full flex justify-center">
        <GrapeNav />
      </div>

      {/* "ჩემი ღილაკები": the member's own buttons, right under the vine, led by "ჩემი კანონი" for a psalter-group member */}
      <ShortcutShelf />

      {/* the Patriarch's words: typography only, with a cinnabar initial as in old manuscripts */}
      <figure className="relative mt-10 sm:mt-12 w-full max-w-md text-left">
        <blockquote className="font-serif-ge text-[15px] sm:text-base leading-relaxed text-[#3a2d22]">
          <span className="float-left font-serif-ge text-[54px] leading-[0.8] mr-2 mt-1.5 text-[#9a3324]" aria-hidden>ა</span>
          <span className="sr-only">ა</span>დამიანმა სულიერი მოღვაწეობით უნდა შექმნას ერთგვარი ჯვარი, ვერტიკალური და ჰორიზონტალური სწრაფვის. ვერტიკალური ეს არის უფლისადმი მიმართული ქართული გალობა და ჰორიზონტალური ეს არის ხალხური სიმღერა მიმართული ადამიანებისადმი.
        </blockquote>
        <figcaption className="mt-3 text-right text-[13px] text-[#75685a]">— უწმიდესი და უნეტარესი ილია II</figcaption>
      </figure>

      <FatherSaying key={`b${slot}`} {...SAYINGS_BELOW[slot % SAYINGS_BELOW.length]} className="mt-8" />

    </div>
  );
};
