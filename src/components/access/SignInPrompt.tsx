import React, { useEffect, useState } from 'react';
import { Hourglass, Lock, LogIn } from 'lucide-react';
import { useAuth } from '../../context';
import { Btn, Sheet } from '../ui/kit';
import { SignInChoices, SignInStep } from './SignInChoices';
import { useNewLook } from '../../design/newLook';
import { SignInScreenV2, dropSignInStep } from '../../pages/v2/gatsnoba/SignInScreenV2';
import { LockedV2 } from '../../pages/v2/gatsnoba/LockedV2';

// The sign-in sheet, mounted once in App: Google or a link by e-mail (SignInChoices).
// askSignIn('ბიბლიოთეკა') — "საჭიროა რეგისტრაცია": guests see these sections' buttons, but opening one asks them to sign in.
// openSignIn() — the plain "შესვლა" from the header.
// A member who signed in but waits for a superadmin (utils/memberAccess) gets „მიმდინარეობს დამატება“ instead.
const EVENT = 'sg-ask-sign-in';

/** `note`: a line or two saying what the place holds and what happens after signing in (2026-12-10: a guest's tap on
 *  „სწავლა“ met the sign-in with no word why). */
export const askSignIn = (what: string, note?: string) =>
  window.dispatchEvent(new CustomEvent(EVENT, { detail: { what: what || 'ეს განყოფილება', note: note || '' } }));
export const openSignIn = () => window.dispatchEvent(new CustomEvent(EVENT, { detail: '' }));

/** `logoUrl`: the school's logo on the new look's sign-in screen. */
export const SignInPrompt: React.FC<{ logoUrl?: string }> = ({ logoUrl }) => {
  const { user } = useAuth();
  // null = closed; '' = plain sign-in; otherwise the locked section's name
  const [what, setWhat] = useState<string | null>(null);
  const [note, setNote] = useState('');
  const [step, setStep] = useState<SignInStep>('choose');
  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<string | { what: string; note: string }>).detail;
      setStep('choose');
      setWhat(typeof d === 'string' ? d : d?.what ?? '');
      setNote(typeof d === 'string' ? '' : d?.note ?? '');
    };
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, []);
  const nl = useNewLook();
  useEffect(() => {
    if (!user) return;
    if (nl) dropSignInStep();
    setWhat(null);
  }, [user]); // eslint-disable-line react-hooks/exhaustive-deps
  if (what === null) return null;
  if (user) {
    return (
      <Sheet open onClose={() => setWhat(null)} title="მიმდინარეობს დამატება" footer={<Btn size="lg" full onClick={() => setWhat(null)}>კარგი</Btn>}>
        <WaitingText />
      </Sheet>
    );
  }
  // the new look: a calm screen of its own (board x-shesvla)
  if (nl) return <SignInScreenV2 what={what} note={note} logoUrl={logoUrl} onClose={() => setWhat(null)} />;
  const locked = what !== '';
  return (
    <Sheet open onClose={() => setWhat(null)} title={locked ? 'საჭიროა რეგისტრაცია' : 'შესვლა'}>
      <div className="space-y-4 py-1">
        {step === 'choose' && <div className="text-center">
          <div className="mx-auto w-16 h-16 rounded-3xl bg-[#7a2028]/[0.08] text-[#7a2028] flex items-center justify-center">
            {locked ? <Lock className="w-8 h-8" /> : <LogIn className="w-8 h-8" />}
          </div>
          {locked && <p className="mt-4 font-serif-ge text-lg font-bold text-[#4a3426]">„{what}“ — მხოლოდ წევრებისთვის</p>}
          <p className={`${locked ? 'mt-1' : 'mt-3'} text-[15px] text-[#75685a] leading-relaxed`}>{note || 'Google-ით ან ელფოსტით, პაროლის გარეშე.'}</p>
        </div>}
        <SignInChoices onStep={setStep} />
      </div>
    </Sheet>
  );
};

/** „მიმდინარეობს დამატება“: what a member waiting for a superadmin reads. */
export const WaitingText: React.FC = () => (
  <div className="text-center py-1">
    <div className="mx-auto w-16 h-16 rounded-3xl bg-[#b7791f]/[0.1] text-[#9a6212] flex items-center justify-center">
      <Hourglass className="w-8 h-8" />
    </div>
    <p className="mt-4 font-serif-ge text-lg font-bold text-[#4a3426]">თქვენი დამატება მიმდინარეობს</p>
    <p className="mt-1.5 text-[15px] text-[#75685a] leading-relaxed max-w-sm mx-auto">
      სკოლის ადმინისტრაცია განიხილავს თქვენს რეგისტრაციას. დადასტურებისთანავე ყველაფერი თავისით გაიხსნება — ხელახლა
      შესვლა არ დაგჭირდებათ. მანამდე შეგიძლიათ ისარგებლოთ ღია ნაწილებით.
    </p>
  </div>
);

/** In place of a page a guest may not open (e.g. after a reload). The new look opens the part's own page and says what a
 *  member gets there (board x-dakhuruli). */
export const LockedPage: React.FC<{ what: string }> = ({ what }) => (useNewLook() ? <LockedV2 what={what} /> : <LockedPageOld what={what} />);

const LockedPageOld: React.FC<{ what: string }> = ({ what }) => useAuth().user ? (
  <div className="w-full max-w-sm mx-auto py-16 px-4"><WaitingText /></div>
) : (
  <div className="w-full max-w-sm mx-auto py-16 px-4 text-center space-y-4">
    <div className="mx-auto w-16 h-16 rounded-3xl bg-[#7a2028]/[0.08] text-[#7a2028] flex items-center justify-center"><Lock className="w-8 h-8" /></div>
    <p className="font-serif-ge text-xl font-bold text-[#4a3426]">„{what}“ — მხოლოდ წევრებისთვის</p>
    <p className="text-[15px] text-[#75685a]">შედით Google-ით ან ელფოსტით, რომ ეს ნაწილი გაიხსნას.</p>
    <SignInChoices />
  </div>
);
