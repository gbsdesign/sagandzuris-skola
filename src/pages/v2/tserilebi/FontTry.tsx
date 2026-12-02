// trying two fonts on the „სწავლა“ page (2026-12-02, the user sent DejaVu Serif and FreeMono: „ჩასვა ეს ფონტები ამ გვერდზე რომ
// შევხედო“, answer „გადამრთველით“) — only this page, only this device (`sg-letters-font`); index.css draws `.sg-font-*`
import React from 'react';
import { Seg } from '../../../components/ui2/Choices';

export type TryFont = 'base' | 'dejavu' | 'mono';
const KEY = 'sg-letters-font';

const read = (): TryFont => {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'dejavu' || v === 'mono' ? v : 'base';
  } catch { return 'base'; }
};

export const useTryFont = (): [TryFont, (f: TryFont) => void] => {
  const [font, setFont] = React.useState<TryFont>(read);
  const set = (f: TryFont) => {
    setFont(f);
    try { localStorage.setItem(KEY, f); } catch { /* storage closed */ }
  };
  return [font, set];
};

export const tryFontClass = (f: TryFont): string => (f === 'dejavu' ? 'sg-font-dejavu' : f === 'mono' ? 'sg-font-mono' : '');

export const FontTry = ({ value, onChange }: { value: TryFont; onChange: (f: TryFont) => void }): React.ReactElement => (
  <Seg<TryFont>
    label="ფონტი"
    value={value}
    onChange={onChange}
    items={[
      { id: 'base', label: 'ჩვეული' },
      { id: 'dejavu', label: 'DejaVu' },
      { id: 'mono', label: 'FreeMono' },
    ]}
  />
);
