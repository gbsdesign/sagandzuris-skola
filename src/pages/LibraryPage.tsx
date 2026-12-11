import React, { Suspense, lazy } from 'react';
import { useNavigation } from '../context';
import { PrayersTab } from './library/PrayersTab';
import { SynthDownload } from './library/SynthDownload';
import { SHELF_IDS, Shelf, ShelfId } from './library/Shelf';
import { useOpenRequest } from '../utils/searchOpen';
import { ChantAlbumPage } from './galoba/ChantAlbumPage';
import { SongAlbumPage } from '../components/maps/SongAlbumPage';
import { SongPage } from '../components/maps/SongPage';

const VideoList = lazy(() => import('./VideosPage'));

// "ბიბლიოთეკა": the prayer book, „ვიდეოთეკა“ and the chant recordings (every other book and PDF was removed on
// 2026-12-11 at the user's wish). A shelf and a part of it ("prayers:<id>", "paisi:<YouTube id>") are steps of their own.

const isShelfId = (id: string | null | undefined): id is ShelfId => SHELF_IDS.includes(id as ShelfId);

export const LibraryPage: React.FC = () => {
  const { mapItem, openMapItem, handleGoBack } = useNavigation();
  // a book picked in the search, or a chapter of it from a button ("book:12")
  useOpenRequest('biblioteka', id => { if (isShelfId(id.split(':')[0])) openMapItem(id); });
  const [shelf, ...rest] = (mapItem ?? '').split(':');
  const open = isShelfId(shelf) ? shelf : null;
  const nav = { part: rest.length ? rest.join(':') : null };

  // an album of chant recordings (a choir, a school), opened from the folded „ჩანაწერები“ on the shelf
  if (mapItem?.startsWith('album:')) return <ChantAlbumPage albumId={mapItem.slice(6)} />;
  // a Folklore Centre album of songs (moved here from the songs map, 2026-11-09); a song in it opens its page over it
  if (mapItem?.startsWith('falbum:')) return <><SongAlbumPage albumId={mapItem.slice(7)} /><SongPage /></>;

  return (
    // the front room widens on a computer, so the whole bookcase stands on one board
    <div className={`w-full mx-auto mb-2 px-1 ${open ? 'max-w-2xl' : 'max-w-2xl lg:max-w-4xl'}`}>
      {!open ? (
        <Shelf onOpen={openMapItem} />
      ) : (
        <div key={open} className="animate-[galoba-unfold_0.25s_ease_both]">
          {open === 'paisi' ? (
            // „ვიდეოთეკა“'s St Paisios; a film opens over the list (`stay`), ‹ › turn it in place
            <Suspense fallback={null}>
              <VideoList id="p" open={nav.part ?? undefined} onPlay={id => openMapItem(`paisi:${id}`, false, true)} onMove={id => openMapItem(`paisi:${id}`, true, true)} onClose={handleGoBack} />
            </Suspense>
          ) : open === 'prayers' ? <PrayersTab key={nav.part} at={nav.part} /> : <SynthDownload />}
        </div>
      )}
    </div>
  );
};
