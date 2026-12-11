import React from 'react';
import { cx } from '../../../components/ui2';
import { RUN_BOLD, RUN_RED, RUN_SMALL, type CalPara, type CalendarDay } from '../../../data/churchCalendar';

// The day's whole text as orthodoxy.ge writes it (the old calendar window's body, in the new look): the week's name, the
// commemorations, readings, fasts and notes with the source's red, bold and small print.

const isSmall = (p: CalPara) => {
  let small = 0, all = 0;
  for (const [t, f = 0] of p) {
    const n = t.replace(/\s/g, '').length;
    all += n;
    if (f & RUN_SMALL) small += n;
  }
  return all > 0 && small / all > 0.5;
};

const Run: React.FC<{ text: string; f: number }> = ({ text, f }) => {
  const body = text.split('\n').map((l, j) => <React.Fragment key={j}>{j > 0 && <br />}{l}</React.Fragment>);
  const cls = cx(!!(f & RUN_BOLD) && 'font-bold', !!(f & RUN_RED) && 'text-wine');
  return cls ? <span className={cls}>{body}</span> : <>{body}</>;
};

const Para: React.FC<{ para: CalPara }> = ({ para }) => (
  <>{para.map(([text, f = 0], i) => <Run key={i} text={text} f={f} />)}</>
);

export const DayText: React.FC<{ day: CalendarDay }> = ({ day }) => (
  <div className="flex flex-col font-serif-ge text-ink">
    {day.t && <p className="font-sans text-body font-bold wrap-break-word">{day.t}</p>}
    {day.p.map((p, i) => {
      if (!p.length) return null;
      const afterGap = i > 0 && !day.p[i - 1].length;
      return (
        <p key={i} className={cx(
          'wrap-break-word',
          i === 0 && !day.t ? '' : afterGap ? 'mt-3' : 'mt-1.5',
          isSmall(p) ? 'text-meta leading-relaxed text-mut' : 'text-body leading-relaxed',
        )}>
          <Para para={p} />
        </p>
      );
    })}
    {day.c && (
      <p className="mt-3 rounded-field bg-page px-3 py-2 font-sans text-meta leading-snug text-mut">
        ეს დღე ეკლესიის წესებით არის შედგენილი. ოფიციალური კალენდრის გამოსვლისას თავისით შეიცვლება.
      </p>
    )}
  </div>
);
