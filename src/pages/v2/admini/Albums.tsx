import React, { useMemo, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Button, Chips, Helper, Note, Rows, ToggleRow } from '../../../components/ui2';
import { ALL_ALBUMS, ALBUM_NAMES, MTKMELI_ALBUMS, isAlbumOn } from '../../../components/admin/AlbumRights';
import { FAIL } from '../../../components/admin/CentreDownload';
import { changed } from '../../../components/admin/changed';
import {
  type AlbumRight, type AlbumRights, setEveryAlbum, setEveryoneAlbum, setMemberAlbum, useEveryoneAlbums, useMemberAlbums,
} from '../../../data/albumAccess';
import { matchScore, searchNormalize } from '../../../utils/searchMatch';
import { SearchBox } from '../klasi/teacher/SearchBox';
import { useAdmin } from './ctx';

const PAGE = 25;
// a switch turns an album on for listening and saving at once (2026-12-02, the user's pick: „მოსმენა და ჩამოწერა“)
const ON: AlbumRight = { l: true, d: true };
const OFF: AlbumRight = { l: false, d: false };
const wordOf = (r: AlbumRight) => (r.l && r.d ? 'მოსმენა და ჩამოწერა' : r.l ? 'მხოლოდ მოსმენა' : r.d ? 'მხოლოდ ჩამოწერა' : 'დამალულია');
/** every album, listening and saving — what the main switch gives everyone */
const ALL_ON: AlbumRights = Object.fromEntries(ALL_ALBUMS.map(a => [a[0], ON]));

/** The albums, each with its own switch: on = listening and saving, off = hidden (x-skola-albomebi).
 *  `inherited` = what every member has already (a member's own list, or the main switch): its switch stays on. */
const AlbumList: React.FC<{
  rights: AlbumRights;
  inherited?: AlbumRights;
  inheritedWord: string;
  onSet: (album: string, name: string, next: AlbumRight, before: AlbumRight) => void;
}> = ({ rights, inherited = {}, inheritedWord, onSet }) => {
  const [query, setQuery] = useState('');
  const [onlyOn, setOnlyOn] = useState<'all' | 'on'>('all');
  const [limit, setLimit] = useState(PAGE);
  const onCount = ALL_ALBUMS.filter(a => isAlbumOn(rights[a[0]]) || isAlbumOn(inherited[a[0]])).length;
  const list = useMemo(() => {
    const q = searchNormalize(query);
    let l = ALL_ALBUMS.filter(a => onlyOn === 'all' || isAlbumOn(rights[a[0]]) || isAlbumOn(inherited[a[0]]));
    if (q) {
      l = l.map(a => ({ a, s: matchScore(ALBUM_NAMES.get(a[0]) ?? '', q) }))
        .filter((x): x is { a: (typeof l)[number]; s: number } => x.s !== null)
        .sort((x, y) => x.s - y.s)
        .map(x => x.a);
    }
    return l;
  }, [query, onlyOn, rights, inherited]);
  const shownOf = (id: string): AlbumRight => {
    const r = rights[id] ?? {}, i = inherited[id] ?? {};
    return { l: Boolean(r.l || i.l), d: Boolean(r.d || i.d) };
  };

  return (
    <>
      <SearchBox value={query} onChange={v => { setQuery(v); setLimit(PAGE); }} placeholder="ალბომის ძებნა" />
      <Chips label="რომელი ალბომები" value={onlyOn} onChange={v => { setOnlyOn(v); setLimit(PAGE); }}
        items={[{ id: 'all', label: `ყველა · ${ALL_ALBUMS.length}` }, { id: 'on', label: `ჩართულები · ${onCount}` }]} />
      {list.length === 0 ? (
        <Helper>{onlyOn === 'on' ? 'ჯერ არცერთი ალბომი არ არის ჩართული.' : 'ასეთი ალბომი ვერ მოიძებნა.'}</Helper>
      ) : (
        <Rows>
          {list.slice(0, limit).map(([id, name, count]) => {
            const r = shownOf(id);
            const shared = isAlbumOn(inherited[id]);
            const own = rights[id] ?? {};
            return (
              <ToggleRow key={id} title={name} wrap on={isAlbumOn(r)} disabled={shared}
                sub={`${count} ჩანაწერი · ${shared ? inheritedWord : wordOf(r)}${MTKMELI_ALBUMS.has(id) ? ' · მთქმელი' : ''}`}
                onChange={on => onSet(id, name, on ? ON : OFF, { l: Boolean(own.l), d: Boolean(own.d) })} />
            );
          })}
        </Rows>
      )}
      {list.length > limit && (
        <Button kind="ghost" full icon={<ChevronDown />} onClick={() => setLimit(l => l + PAGE * 4)}>კიდევ · სულ {list.length}</Button>
      )}
    </>
  );
};

/** x-skola-albomebi — the albums for every member: one main switch for all of them, and a switch for each. */
export const SchoolAlbums: React.FC = () => {
  const { say } = useAdmin();
  const { rights, every } = useEveryoneAlbums();
  const allOn = isAlbumOn(every);
  const n = ALL_ALBUMS.filter(a => isAlbumOn(rights[a[0]])).length;
  const setAll = (on: boolean) => {
    const before = { l: Boolean(every.l), d: Boolean(every.d) };
    setEveryAlbum(on ? ON : OFF).then(
      () => changed('right', `ყველა ალბომი ყველა წევრს: ${on ? 'ჩართულია' : 'გამორთულია'}`, '', () => setEveryAlbum(before)),
      () => say(FAIL, 'error'));
  };
  return (
    <>
      <Rows>
        <ToggleRow title="ყველა ალბომი ყველა წევრს" wrap on={allOn} onChange={setAll}
          sub={allOn ? `ჩართულია · ${ALL_ALBUMS.length} ალბომი · მოსმენა და ჩამოწერა` : `გამორთულია · ცალკე ჩართული: ${n}`} />
      </Rows>
      <Note>{allOn
        ? 'წევრები ყველა ალბომს ისმენენ და იწერენ. ცალკე ღილაკები მაშინ მუშაობს, როცა მთავარი გამორთულია.'
        : n ? `ყველა წევრს ჩართული აქვს ${n} ალბომი.` : 'წევრებს ჯერ არცერთი ალბომი არ უჩანთ.'} ცალკე წევრს — მის გვერდზე, „როლი და უფლებები“. ადმინები და მასწავლებლები ყველა ალბომს ხედავენ.</Note>
      <AlbumList rights={rights} inherited={allOn ? ALL_ON : undefined} inheritedWord="ჩართულია მთავარი ღილაკით"
        onSet={(album, name, next, before) => {
          setEveryoneAlbum(album, next).then(
            () => changed('right', `„${name}“ — ყველა წევრს: ${wordOf(next)}`, '', () => setEveryoneAlbum(album, before)),
            () => say(FAIL, 'error'));
        }} />
    </>
  );
};

/** A person's „ალბომები“: this member's own albums (what everyone has shows as the least they can have). */
export const MemberAlbumsV2: React.FC<{ uid: string; name: string }> = ({ uid, name }) => {
  const { say } = useAdmin();
  const { rights } = useMemberAlbums(uid);
  const school = useEveryoneAlbums();
  const allOn = isAlbumOn(school.every);
  // the main switch on: every album is theirs already
  const everyone = allOn ? ALL_ON : school.rights;
  const own = ALL_ALBUMS.filter(a => isAlbumOn(rights[a[0]])).length;
  const shared = ALL_ALBUMS.filter(a => isAlbumOn(everyone[a[0]])).length;
  return (
    <>
      <Note>{own ? `ჩართულია ${own} ალბომი` : 'ალბომები არ აქვს ჩართული'}{shared ? ` · + ${shared} ყველასთვის ჩართული` : ''}.</Note>
      <AlbumList rights={rights} inherited={everyone} inheritedWord={allOn ? 'ჩართულია ყველასთვის (მთავარი ღილაკი)' : 'ჩართულია ყველასთვის'} onSet={(album, albumName, next, before) => {
        const inh = everyone[album] ?? {};
        const mine = { l: next.l && !inh.l, d: next.d && !inh.d };
        setMemberAlbum(uid, album, mine).then(
          () => changed('right', `${name} — „${albumName}“: ${wordOf(next)}`, uid, () => setMemberAlbum(uid, album, before)),
          () => say(FAIL, 'error'));
      }} />
    </>
  );
};
