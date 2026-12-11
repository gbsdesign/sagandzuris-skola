import React from 'react';
import { useNavigation } from '../../../context';
import { useOpenRequest } from '../../../utils/searchOpen';
import { TopBar } from '../../../components/ui2';
import { getChantAlbum } from '../../../data/chantAlbums';
import { CENTRE_SONG_ALBUMS } from '../../../data/centreSongs';
import { PrayerSearchButton } from '../../../components/maps/songSearch';
import { CommemorationButton } from '../../../components/prayers/CommemorationButton';
import { PrayersTab } from '../../library/PrayersTab';
import { ChantAlbumPage } from '../../galoba/ChantAlbumPage';
import { SongAlbumPage } from '../../../components/maps/SongAlbumPage';
import { SongPage } from '../../../components/maps/SongPage';
import { Front } from './Front';
import { PaisiV2 } from './PaisiV2';
import { Mp3V2 } from './Mp3V2';
import { Page } from './parts';

// „ბიბლიოთეკა“ in the new look (redesign stage 6b, boards x-biblioteka … x-mp3). The steps are the old page's (LibraryPage):
// `mapItem` = a shelf („prayers“, „audio“, „paisi“) and its part („prayers:<id>“, „paisi:<YouTube id>“), or an album
// („album:<id>“, „falbum:<id>“). Since 2026-12-11 the other books (Sacred History, saints' lives, feasts, the fathers' books,
// the Patriarchate's PDFs) are gone: an old step to them shows the front.

const SHELVES = ['prayers', 'audio', 'paisi'] as const;
type Shelf = (typeof SHELVES)[number];
const isShelf = (id: string | null | undefined): id is Shelf => SHELVES.includes(id as Shelf);

export const LibraryV2: React.FC = () => {
  const { mapItem, openMapItem, handleGoBack } = useNavigation();
  // a book picked in the search, or a chapter of it from a button („book:12“)
  useOpenRequest('biblioteka', id => { if (isShelf(id.split(':')[0])) openMapItem(id); });
  const [shelf, ...rest] = (mapItem ?? '').split(':');
  const open = isShelf(shelf) ? shelf : null;
  const part = rest.length ? rest.join(':') : null;

  // an album of chant recordings (a choir, a school) and a Folklore Centre album: the old pages under the new bar
  if (mapItem?.startsWith('album:')) {
    return (
      <Page>
        <TopBar title={getChantAlbum(mapItem.slice(6))?.title ?? 'ჩანაწერები'} sub="ჩანაწერები" onBack={handleGoBack} />
        <ChantAlbumPage albumId={mapItem.slice(6)} />
      </Page>
    );
  }
  if (mapItem?.startsWith('falbum:')) {
    const id = mapItem.slice(7);
    return (
      <Page>
        <TopBar title={CENTRE_SONG_ALBUMS.find(a => a[0] === id)?.[1] ?? 'ალბომი'} sub="ფოლკლორის ცენტრი" onBack={handleGoBack} />
        <SongAlbumPage albumId={id} />
        <SongPage />
      </Page>
    );
  }

  if (!open) return <Front onOpen={openMapItem} />;

  return (
    <div key={open}>
      {open === 'audio' ? <Mp3V2 onBack={handleGoBack} />
        : open === 'paisi' ? (
          // a film opens over the list (`stay`), ‹ › turn it in place
          <PaisiV2
            open={part ?? undefined}
            onPlay={id => openMapItem(`paisi:${id}`, false, true)}
            onMove={id => openMapItem(`paisi:${id}`, true, true)}
            onClose={handleGoBack}
            onBack={handleGoBack}
          />
        ) : (
          // „ლოცვანი“: the prayer book's own parts under the new bar (its new look is the prayers' stage)
          <Page>
            <TopBar title="ლოცვანი" onBack={handleGoBack} right={<><PrayerSearchButton /><CommemorationButton /></>} />
            <PrayersTab key={part} at={part} />
          </Page>
        )}
    </div>
  );
};

export default LibraryV2;
