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

const PARISH = 'სამრევლო ტაძრებში არ აღესრულება';
const head = (title: string, note?: string): Step => ({ title, who: [], head: true, ...(note ? { note } : {}) });
/** the heading goes right before the step whose title starts so (its priest's opening stays above it) */
const before = (steps: Step[], start: string, h: Step): Step[] => {
  const at = steps.findIndex(st => !st.priest && !st.head && st.title.startsWith(start));
  return at < 0 ? steps : [...steps.slice(0, at), h, ...steps.slice(at)];
};
/** everything from the step whose title starts so */

/** the services laid out as the typikon prints the day: „საღამოს მსახურება: IX ჟამი — მწუხრის ჟამი — სერობის ჟამი“,
 *  „დილის მსახურება: შუაღამის ჟამი — ცისკრის ჟამი — I ჟამი“, „დღის მსახურება: III ჟამი — VI ჟამი — საღმრთო ლიტურგია“;
 *  a vigil: „საღამოს მსახურება: IX ჟამი — მცირე მწუხრი“, „ღამისთევის მსახურება: დიდი მწუხრი — დიდი ცისკარი — I ჟამი“ */
const layout = (sv: Service[], vigil: boolean): Service[] => {
  const of = (id: string) => sv.find(s => s.id === id);
  const v = of('vespers'), m = of('matins'), h = of('hours'), l = of('liturgy');
  if (!v || !m || !l) return sv;
  const out: Service[] = [];
  // the evening: the ninth hour first
  const [ninthPart, vespersPart] = (() => {
    const at = v.steps.findIndex(st => st.title.startsWith('მეცხრე ჟამი'));
    if (at < 0) return [[], v.steps] as [Step[], Step[]];
    // the ninth hour = its step and the priest's opening before it
    return [v.steps.slice(0, at + 1), v.steps.slice(at + 1)] as [Step[], Step[]];
  })();
  const firstHour = (steps: Step[]) => before(steps, 'პირველი ჟამი', head('I ჟამი'));
  if (vigil) {
    out.push({ ...v, tab: 'საღამოს მსახურება', title: 'საღამოს მსახურება', steps: [head('IX ჟამი'), ...ninthPart, head('მცირე მწუხრი', 'ღამისთევის წინ')] });
    out.push({
      ...m, id: 'matins', tab: 'ღამისთევის მსახურება', title: 'ღამისთევის მსახურება', slot: v.slot, when: v.when,
      steps: [head('დიდი მწუხრი'), ...vespersPart, head('დიდი ცისკარი'), ...firstHour(m.steps)],
    });
  } else {
    out.push({
      ...v, tab: 'საღამოს მსახურება', title: 'საღამოს მსახურება',
      steps: [head('IX ჟამი'), ...ninthPart, head('მწუხრის ჟამი'), ...vespersPart, head('სერობის ჟამი', PARISH)],
    });
    out.push({ ...m, tab: 'დილის მსახურება', title: 'დილის მსახურება', steps: [head('შუაღამის ჟამი', PARISH), head('ცისკრის ჟამი'), ...firstHour(m.steps)] });
  }
  // the day: the third and sixth hours, then the Liturgy
  const hours = h ? [...before(before(h.steps, 'მესამე ჟამი', head('III ჟამი')), 'მეექვსე ჟამი', head('VI ჟამი'))] : [];
  out.push({ ...l, tab: 'დღის მსახურება', title: 'დღის მსახურება', steps: [...hours, head('წმ. იოანე ოქროპირის საღმრთო ლიტურგია'), ...l.steps] });
  // anything else the day has (none this week) stays after
  return [...out, ...sv.filter(s => !['vespers', 'matins', 'hours', 'liturgy'].includes(s.id))];
};

export const applyWeekTypikon = (iso: string, services: Service[]): Service[] => {
  const wk = WEEK_TYPIKON[iso];
  if (!wk) return services;
  const rebuilt = services.map(s => {
    const items = wk.services[s.id as WeekService];
    return items ? rebuild(s, items, wk.label) : s;
  });
  return layout(rebuilt, !!wk.vigil);
};
