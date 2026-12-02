// trying fonts on the „სწავლა“ page (2026-12-02: DejaVu Serif and FreeMono; 2026-12-03 every font of the user's Drive folder
// „ფონტები (Claude-ისთვის — არ წაშალო)“: „ყველას საჩვენებელი მომიწყე … რომ შევადარო“). Only this page, only this device
// (`sg-letters-font`). The five old-keyboard fonts (Geo Katerina, Geo Xozo ASTER, Klivlendi, LitMtavr, Geo XucurNusx) were moved
// onto Georgian letters as they are — their shapes untouched. index.css holds every @font-face; `.sg-font-try` puts the chosen one
// over the whole page through `--try-font`.
import React from 'react';
import { ChevronDown, Check, Type } from 'lucide-react';
import { Press, Rows, Row, Sheet } from '../../../components/ui2';

export type TryFont = { id: string; label: string; family: string; note?: string };

export const TRY_FONTS: TryFont[] = [
  { id: 'base', label: 'ჩვეული', family: '' },
  { id: 'dm-themestia', label: 'DM Themestia', family: '"Try DM Themestia"', note: 'მცხეთის ჯვრის წარწერის სტილი' },
  { id: 'gl-venuri', label: 'GL Venuri', family: '"Try GL Venuri"' },
  { id: 'gl-parizuli', label: 'GL Parizuli', family: '"Try GL Parizuli"' },
  { id: 'rajavi-vazi', label: 'Rajavi Vazi', family: '"Try Rajavi Vazi"' },
  { id: 'mecomicse', label: 'TF Mecomicse', family: '"Try TF Mecomicse"' },
  { id: 'geo-katerina', label: 'Geo Katerina', family: '"Try Geo Katerina"' },
  { id: 'geo-xozo', label: 'Geo Xozo ASTER', family: '"Try Geo Xozo"' },
  { id: 'klivlendi', label: 'Klivlendi', family: '"Try Klivlendi"' },
  { id: 'litmtavr', label: 'LitMtavr', family: '"Try LitMtavr"' },
  { id: 'geo-xucurnusx', label: 'Geo XucurNusx', family: '"Try Geo XucurNusx"' },
  { id: 'dejavu', label: 'DejaVu Serif', family: '"Try DejaVu Serif"' },
  { id: 'mono', label: 'FreeMono', family: '"Try FreeMono"' },
];

const KEY = 'sg-letters-font';
const find = (id: string): TryFont => TRY_FONTS.find(f => f.id === id) ?? TRY_FONTS[0];

export const useTryFont = (): [TryFont, (id: string) => void] => {
  const [id, setId] = React.useState<string>(() => {
    try { return localStorage.getItem(KEY) || 'base'; } catch { return 'base'; }
  });
  const set = (next: string) => {
    setId(next);
    try { localStorage.setItem(KEY, next); } catch { /* storage closed */ }
  };
  return [find(id), set];
};

/** the page root's class and style for the chosen font */
export const tryFontProps = (f: TryFont): { className: string; style?: React.CSSProperties } =>
  f.family ? { className: 'sg-font-try', style: { ['--try-font' as string]: f.family } } : { className: '' };

const SAMPLE = 'აირჩიეთ ჩათი · საგალობელი 123';

export const FontTry = ({ value, onChange }: { value: TryFont; onChange: (id: string) => void }): React.ReactElement => {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Press
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="flex h-tap w-full items-center gap-2.5 rounded-tile bg-surf px-3.5 text-left ring-1 ring-line active:bg-soft"
      >
        <Type aria-hidden="true" className="size-5 shrink-0 text-wine" />
        <span className="min-w-0 flex-1 truncate text-body">
          <span className="text-mut">ფონტი: </span><span className="font-bold">{value.label}</span>
        </span>
        <ChevronDown aria-hidden="true" className="size-5 shrink-0 text-mut" />
      </Press>
      <Sheet open={open} title="ფონტის არჩევა" onClose={() => setOpen(false)}>
        <Rows>
          {TRY_FONTS.map(f => (
            <Row
              key={f.id}
              onClick={() => { onChange(f.id); setOpen(false); }}
              title={<span style={f.family ? { fontFamily: f.family } : undefined} className="text-lead">{SAMPLE}</span>}
              sub={f.note ? `${f.label} — ${f.note}` : f.label}
              wrap
              right={f.id === value.id ? <Check aria-label="არჩეულია" className="size-5 text-leaf" /> : null}
            />
          ))}
        </Rows>
      </Sheet>
    </>
  );
};
