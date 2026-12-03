// The week served by its typikon (data/weekTypikon.ts, the user's №685): every step it names is on the page, every app step
// it keeps is found, its readings are read, and the priest's steps are kept.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildServices, guessRank, weekTone } from '../src/utils/dayService';
import { WEEK_TYPIKON } from '../src/data/weekTypikon';
import { addDays } from '../src/data/churchFeasts';

const cal = JSON.parse(readFileSync(new URL('../src/data/calendar/2026.json', import.meta.url), 'utf8')).days;

test('every day of the week is served as its typikon sets it', () => {
  for (const [iso, wk] of Object.entries(WEEK_TYPIKON)) {
    const day = cal[iso];
    let sun = iso;
    while (new Date(`${sun}T12:00:00Z`).getUTCDay() !== 0) sun = addDays(sun, -1);
    const rank = guessRank(iso, day, null);
    assert.equal(rank, wk.rank, iso);
    const sv = buildServices({ iso, day, tone: weekTone(day, cal[sun]), rank, patron: null, prev: cal[addDays(iso, -1)] });
    // the page shows the typikon's three parts (a vigil: the evening, the night's vigil, the day)
    assert.deepEqual(sv.map(x => x.tab), wk.vigil
      ? ['საღამოს მსახურება', 'ღამისთევის მსახურება', 'დღის მსახურება']
      : ['საღამოს მსახურება', 'დილის მსახურება', 'დღის მსახურება'], iso);
    const mine = sv.flatMap(x => x.steps).filter(st => !st.priest && !st.head);
    const items = Object.values(wk.services).flat();
    const missing = items.filter(it => typeof it === 'string' && !mine.some(st => st.title.startsWith(it.slice(1))));
    assert.deepEqual(missing, [], `${iso}: app steps not found`);
    assert.equal(mine.length, items.length, `${iso}: ${items.length} steps named, ${mine.length} shown`);
    for (const it of items) if (typeof it !== 'string' && it.rd) {
      assert.ok(mine.some(x => x.note === it.n && x.extras?.some(e => e.kind === 'readings')), `${iso}: readings of „${it.k ?? it.t}“ not read`);
    }
    for (const x of sv) assert.ok(x.steps.some(st => st.head), `${iso} ${x.id}: no headings`);
    assert.ok(sv.every(x => x.note?.includes('№685')), `${iso}: no typikon line`);
    // the priest's own parts stay
    assert.ok(sv.find(x => x.id === 'liturgy')!.steps.some(st => st.priest), `${iso}: the liturgy lost the priest's steps`);
  }
});
