// Lays a week's typikon (data/weekTypikon.ts) over the app's own services for its days. A step that names an app step (`k`)
// keeps that step's texts (a kanon, a fixed text from the books) but not its hymns — the typikon names the day's hymns
// itself; „=…“ keeps an app step whole; the priest's steps stay where they stood, after the step they followed.
import type { Extra, Read, Service, Step } from './dayService';
import { WEEK_TYPIKON, WEEK_TYPIKON_NAME, type WeekItem, type WeekService } from '../data/weekTypikon';
import { parseReadings } from './dayReadings';

const starts = (title: string, key: string) => key.split('|').some(k => title.startsWith(k));
/** the hymns of the day are the typikon's: the app's own troparia and readings links are not carried over */
const keepRead = (r: Read) => !('hymns' in r);
const keepExtra = (x: Extra) => x.kind !== 'troparia' && x.kind !== 'readings';

const stepOf = (item: WeekItem, pool: Step[], used: Set<Step>): { step: Step | null; from: Step | null } => {
  const take = (key: string) => {
    const s = pool.find(p => !p.priest && !used.has(p) && starts(p.title, key)) ?? null;
    if (s) used.add(s);
    return s;
  };
  if (typeof item === 'string') {
    const s = take(item.slice(1));
    return { step: s, from: s };
  }
  const from = item.k ? take(item.k) : null;
  const title = item.t ?? from?.title;
  if (!title) return { step: null, from: null };
  const read = [
    ...(from?.read ?? []).filter(keepRead),
    ...(item.kath && !from?.read?.some(r => 'kathisma' in r) ? [{ kathisma: item.kath } as Read] : []),
  ];
  const readings = item.rd ? parseReadings(item.rd) : [];
  const extras = [
    ...(from?.extras ?? []).filter(keepExtra),
    ...(readings.length ? [{ kind: 'readings', items: readings } as Extra] : []),
  ];
  const step: Step = {
    title,
    who: item.who ?? from?.who ?? ['reader'],
    note: item.n ?? from?.note,
    hint: item.h ? item.h.join('\n') : undefined,
    ...(read.length ? { read } : {}),
    ...(extras.length ? { extras } : {}),
    ...(from?.chants ? { chants: from.chants, toned: from.toned } : {}),
    ...(from?.pt ? { pt: from.pt } : {}),
  };
  return { step, from };
};

/** a service rebuilt by the typikon's list; the app's priest steps are put back after the step they followed */
const rebuild = (s: Service, items: WeekItem[], label: string): Service => {
  const used = new Set<Step>();
  const built = items.map(it => stepOf(it, s.steps, used));
  /** the app's step each priest step came after (null = before every reader's step) */
  const after = new Map<Step | null, Step[]>();
  let last: Step | null = null;
  for (const st of s.steps) {
    if (st.priest) {
      // a priest's step goes with the reader's step before it — only if that one was kept, else with the nearest kept
      const list = after.get(last) ?? [];
      list.push(st);
      after.set(last, list);
    } else if (used.has(st)) last = st;
  }
  const steps: Step[] = [...(after.get(null) ?? [])];
  for (const b of built) {
    if (b.step) steps.push(b.step);
    if (b.from) steps.push(...(after.get(b.from) ?? []));
  }
  return { ...s, steps, note: [label, `${WEEK_TYPIKON_NAME}-ის მიხედვით`].join(' · ') };
};

export const weekTypikonOf = (iso: string) => WEEK_TYPIKON[iso] ?? null;

export const applyWeekTypikon = (iso: string, services: Service[]): Service[] => {
  const wk = WEEK_TYPIKON[iso];
  if (!wk) return services;
  return services.map(s => {
    const items = wk.services[s.id as WeekService];
    return items ? rebuild(s, items, wk.label) : s;
  });
};
