# src/data — chant books, recordings, calendar

Big files here must be searched, not read whole (see the table in the root `CLAUDE.md`).

## Chant books → book notes

Each version has `public/notes/<book>/NNN.json` + `NNN-K.webp`, named after its first number. Multi-number
litanies are one unit (e.g. kk 004 = №4–13). Small (cue-size) heads are deliberately not played.

| Folder | Book | Book page = PDF page − | Placed by |
|---|---|---|---|
| `book` | Gelati school, vol. I (№1–255), code "გ.ს." | — | `gelatiBookChants.ts`, `tsirvaChants.ts` (`TSIRVA_BOOK`) |
| `feast` | Gelati feasts, vol. II (№1–129) | 24 | `feastBookChants.ts` — tab სადღესასწაულო, ids `sd-N` |
| `kk` | Kartli-Kakheti, vol. III (№1–240), code "ქ.კ." | 16 | 3rd list in `gelatiBookChants.ts`; `TSIRVA_KK`; index `kartliKakhetiIndex.ts` |
| `triod` | Gelati Lent + Pascha, vol. IV (№1–151) | 16 | `triodionBookChants.ts` — მარხვანი `mx-N` (№1–94), ზატიკი `zt-N` (№95–151) |
| `v5` | Liturgy vol. V (№1–119 Gelati, №120–142 Shemokmedi) | 30 | `TSIRVA_V5_GS` / `TSIRVA_V5_SH`; index `liturgyVol5Index.ts` |
| `karb` | Karbelaant mode, vol. VII (№1–187) | 16 | `karbelaantBookChants.ts` (`withKarbelaantFeasts/Lent/Pascha`) |
| `pat` | Patarava 2003 (11 of 29 chants) | 18 | `pataravaBookChants.ts` |
| `v9` | Gelati vol. IX, 2023 (scan, №1–101) | 11 | `TSIRVA_V9`; 4th list in `gelatiBookChants.ts`; index `liturgyVol9Index.ts` |
| `v8` | Vol. VIII „რვახმა საცისკრო ძლისპირები" (no school named; code "რ.ძ."; no printed numbers — files 1–166) | −1 / −2 from PDF p. 108 / −3 from p. 307 | `irmosBookChants.ts` — tabs ძლისპირები (`dz-N`, 8 tones) and კატავასიები (`kt-N`, 12 canons + Resurrection kontakia); feast names identified from the first irmos, two canons left unnamed |
| `dasd1` / `dasd2` | „ჰიმნოგრაფიული კრებული" II (tones I–II, files 1–250) / III (tones III–IV, 1–277): stichera on "Lord, I have cried" + the psalm verses (plain and „ჭრელი"); code "ჰ.კ." | 0 | `sticheraBookChants.ts` — tab დასადებლები, 129 groups `ds-N` (tone · day — kind). A title with no music whose footnote says "იხილე — გვ. N, # M" is a cross-reference: its button opens the chant printed on p. N (no file of its own) |
| `momix` | „ჰიმნოგრაფიული კრებული" I, troparia on the Beatitudes (Kereselidze mss., code "ე.კ."; no printed numbers — files 1–268 in book order) | 0 | `beatitudesBookChants.ts` — tab მომიხსენენი, 59 groups `mm-N` (tone + day) |

| `a1`–`a29` | „ქართული გალობის ანთოლოგია“ (29 vols, galobani.ge PDFs: the user's Downloads, Drive „01 ანთოლოგიის ტომეულები“, or `https://pub-f947f7afe8cc44c4928fdba6e2fbb528.r2.dev/antologia_<vol>.pdf`), only versions the books above lack; number with a letter → file number (vols I–III and XXVIII: 76a = 761; from vol. IV on ×100: 12b = 1202, because vol. IV has both 12b and №122 — vol. XXVIII's four მხოლოდ-შობილი files 761…771 stay ×10, its later ones ×100; `numLabel` shows „76a“); a litany of short numbers = one unit file named by its first number (`numLabel` „98–107“) | PDF = book | `src/data/anthologyChants.ts` (`ATTACH` by chant id — any tab — and `NEW_ITEMS` after or before an item; East Georgian vols II–IV and X–XI in `anthologyEastChants.ts` → the ქ.კ. row, the others from vol. V in `anthologyWestChants.ts` → გ.ს.); the rite tabs in `riteChants.ts` |
| `gs` | Versions from the user's own screenshots (no book): notes typed in by hand from the pictures, checked with `notepos.py --draw` | — | `addedChants.ts` (`ADDED` by chant id → after the item's გ.ს. versions); so far chant-40 „ხორცი ქრისტესი“ ჭრელი №125 (2026-11-12) |
| `song` | Admission-program songs (files 1–10; 9–10 are scans: pictures only, no synth) | — | `songBookChants.ts` from `abituriProgram.ts` (`notes: N`); ids `sg-N`, in `NOTES_LISTS` only (no service tab, not in search) |

- Song notes: Finale/Petrucci PDFs from the user's Drive (abituri page folders), read with the books' OMR + `NO_WIN2MAC=1`
  (switch added to `extract.mjs`) and `SCALE=17.52/clefSize`; exporter `export_song.mjs` (`MERGE_GAP=60` = two choirs
  sound together, 6 voices; `VOICES_LAST=3` = ლაჟღვაში plays the sung voices only) and `scan2webp.mjs`, in session
  scratchpad `44aeedc9…/scratchpad`. Songs 5–7 have no tempo mark (72). Recordings on their notes page: `programMedia.ts`.
- The Hymnographical collection (მომიხსენენი, დასდებელნი) is Sibelius/Opus-font engraving: the OMR needed a WinAnsi→MacRoman
  glyph map, "q=80" tempo marks, chant starts from the "Troparion N / Glory. / Now and." titles, and `SMALL_RHYTHM=1`
  (a lone small head sings only where its voice would otherwise come out short by exactly its length). Scripts: session
  scratchpad `dfa1e456…/scratchpad/omr` (`scan_momix.mjs`, `export_momix.mjs`, `gen_momix_ts.cjs`), scale 1.0478.

- Liturgy ids: first ornate kk version `v-n-4`, first plain kk `v-n-3`, further `v-n-kNNN`; vol. V `v-n-vNNN` /
  `v-n-sNNN`; vol. IX `v-n-xNNN`. Vol. III №87–98 is the 4-voice litany (voices I–IV + "ყველა").
- `public/notes/kk/139.json` has a hand fix (B♮ held across a line break, t=80–92). A re-export would undo it.
- Accidental hand fixes (2026-10-26, checked against the page pictures): dasd1/003–012 voice I last line E3→E♭3,
  momix/001–002 voice I t=80–80.5 C♯3→C3, v9/014 voice II t=8.5,10 F♯3→F3, karb/003 voice I t=182 G♯3→G3.
  Different key signatures per voice (e.g. treble 1♭, bass 2♭) are the books' own — not OMR errors.
  Second round (same day, 331 notes in 154 files, every one checked on the page picture): the same E3→E♭3 in dasd1/dasd2
  line 5–6 and momix line 6; mid-line key changes the OMR missed (dasd1/122–125 and 138–205 line 3, feast/045, karb/045, 051, 082; kk/029; v5/087, 098; v8/029, 033,
  056, 061, 067, 135, 159); printed ♯/♮/♭ not read (v9/034 bass ♯G at every cadence, v9/031, 041, 069, 078, 090, 091,
  099, 100; v8/083; karb/153, 173). Carry fixes (an accidental the OMR held over a whole barless line, clashing
  with another voice): book/030, feast/038, karb/100, 180, kk/040, 043, v5/124. The list with the rule per line is in that thread's scratchpad `fixes.txt`.
  Third round (2026-10-27, `fixes2.txt`, 28 notes): key change missed in one or two voices (v8/020 line 5, v8/089
  line 5, v5/136 lines 8 and 11, dasd1/120 bass line 2 kept 7♭), an accidental carried past a real barline (kk/183
  line 27, v5/027 line 1, v8/028 line 3) and an unread ♮ at a line start (v5/028 line 7). These no-clash errors are
  only found by looking: the OMR does not store barlines or key signatures.
  Fourth round (2026-10-27, `fixes3.txt`, 52 notes in 43 files): the same tune repeated across many files compared copy
  to copy, the odd ones checked on the picture — dasd1/133–139, 187, 189, 204, 205 voice II line 2 F→F♯; momix/039–077
  voice II t≈23 G→G♯; dasd1/231–234 bass lines 1–3 key change missed; dasd1/023–028 bass B→B♭ at the cadence.
  Copies that differ in the book too (v5/008 vs 009, kk/183, karb/180) were left as printed.
  Fifth round (2026-10-28, `fixes4.txt`, 19 notes in 6 files): line-end chords with a semitone/tritone clash and a note
  outside the line's key, checked on the picture — a key change after a barline missed in v8/166 lines 3 and 11, kk/210
  line 5, karb/105 line 10, karb/052 line 1 (bass), v8/084 line 8 (bass); karb/150 line 21 voice I last note B♭→A.
  The other line-end clashes are the books' own (per-voice key signatures, printed ♮, divided bass).
  Rhythm fixes (same day; a note of one voice still sounding when its next note starts, checked on the picture):
  dasd2 bass in 29 files (the bar „…შენ-ნი, ღმერ-თო, ა-ლად ცეცხ-ლი-სა“: a doubled F3 quarter → eighth, the rest of the
  line half a beat later), dasd2/003 voice II line 1 rebuilt (beats 0–10), song/004 line 8 voice I two 32nd notes read
  as quarters (everything after the line moved 1.75 beats earlier). The other overlaps are divided voices in the books.
  Silences and early line ends (same day, 104 of 180 lines checked on the picture; the rest are book rests): v5/004
  line 2 voices II–III two beats late, line 10 voice I triplet misread; dasd2/083 line 11 voice II last notes 4 beats
  early; triod/054 the OMR dropped one part of a divided voice in 14 places (voice I lines 3–6, 8, 11, 12; voices II–III
  line 12) — 60 notes added, so voice I there now overlaps itself on purpose.
  The other 76 lines + the first check's side notes (same day, each fix confirmed by a second picture check; exact notes in the
  commit of 2026-10-28 "fix 33 errors"): triod/107 key signatures (2♭) printed mid-line in lines 12, 15, 18 were ignored —
  20 notes → B♭/E♭; dropped eighth rests (a voice half a beat early, its last note stretched) in v5/131 lines 2, 3, 5,
  7, v5/132 line 10, v5/134 line 6, v5/135 line 2, v5/136 line 7 (all voices); v5/132 line 8 F→F♯ (accidental over
  the line break); v5/124 line 4 bass B♭→B, lines 10 and 13 divided voices misread (line 13 one beat shorter); v5/098
  line 2 voice II sextuplet; v8/004 and v8/005 line 6 bass (+ v8/004 voice I) rhythm; triod/140 line 1 bass divided
  part added; song/003 the 5- and 7-note runs fill one beat (3/4 bars; the song is 4 beats shorter) + line 3 eighth
  rest; song/005 missing rests (bars at 58, 107, 152.5) and voice I/II eighth + rest endings in lines 9–12.
  Voice-offset round (2026-10-28, a voice's note starts meeting the others' once moved by a fraction of a beat; each fix
  confirmed by a second picture check): a 16th read as an eighth (a voice ¼ beat late, the line's last notes stretched)
  in v8/052 l.4, v8/056 l.4, v8/090 l.10, v8/128 l.6, v8/160 l.10 and l.16; a dropped eighth rest or misread dot (½ beat)
  in dasd2/030 and 033 l.1, feast/105 l.3, triod/055 l.1; missed ties (two notes of one pitch that must sound as one) in
  karb/151 l.12, karb/163 l.23, karb/183 l.11 (voices II and III), v5/086 l.4. Not applied (the second check never ran):
  v5/133 l.8, v5/134 l.10, v5/135 l.1, v5/138 l.3, v5/140 l.2, v9/063 l.2, v9/091 l.3 — a voice looks ½–1 beat off there.
- The books' OMR scripts live only in the user's old session scratchpads — not in this repo (the anthology's are: `scripts/omr/`).
- Unreviewed guesses (don't present as confirmed): vol. I↔III matches, vol. V/IX placements, which book
  version a liturgy recording follows (the `main` flag in `TSIRVA_BOOK` moves a recording to another version).

## Recordings (`chantMediaRegistry.ts`)

- `CHANT_MEDIA_REGISTRY[key]` holds a Drive folder's tracks `[voice1, voice2, voice3, all]` as
  `https://drive.usercontent.google.com/download?id=<fileId>&export=download`; at load time they are
  rewritten to the audio Worker.
- `VARIANT_MEDIA` ("chant-N|variantCode" → registry key) is the ONLY binding. Steps: `/add-recording`.
- Don't bind Drive `ნოტები` sheets for new recordings — the app shows book notes only.
- Undecided keys: 1.1 / 8.1 / 8.2 (და სულისაცა: chant-15 or chant-26?), 4 (ანტიფონები), 8.0 (no audio).

## Other choirs' chant recordings (`chantRecordings.ts`)

- `CHANT_RECORDINGS[variantId]` = recordings from Drive „ანჩისხატი“ (albums 1–4 by school) and „ალაზანი“ (Artem
  Erkomaishvili, Shavnabada), bound by version id only where one book version fits (built 2026-10-07, 56 files).
  The notes page lists them under „შემსრულებელი“ after the school's own recording. Many more chant files there are
  unbound (several versions of one school, or no notes in the app) — the user chose "don't bind when unsure".
- The user placed the rest on a review page (2026-10-08): `chantAlbums.ts` holds the recordings without notes as
  albums on the chant page under „ჩანაწერები“ (choirs რუსთავი / სამების გუნდი / ფაზისი, one per school,
  „დასაზუსტებელი“), opened via `mapItem` `album:<id>` (`pages/galoba/ChantAlbumPage.tsx`).
- „გადატანა“ (`placements.ts`, `components/archive/MoveSheet.tsx`): the owner and superadmins move an archive song
  recording or an album recording to another region/song/album, or between songs and chants, from the song page or
  the album row. Stored in `settings/placements` (rule: superadmins only) and laid over FOLK_SONGS / ALBUM_RECS in
  place; code edits stay the base, so prefer moving in code when regenerating lists.

## Folk songs (`songsData.ts`)

- Hand-made songs are `BASE_SONGS`; `FOLK_SONGS` = them + `songArchive.ts` (505 songs / 983 one-track recordings
  from Drive „ალაზანი“ + „ანჩისხატი/5 სიმღერები“, generated 2026-10-07 by a scratch script — regen would undo hand
  edits). Same title + region merges into a hand-made song (`recs`). `area` = sub-area (ხევი, თუშეთი…), list filter.
  ~275 archive files were left out (region unclear); ლაზეთი is a list-only region (`FOLK_EXTRA_REGIONS`), ოსეთი too;
  „დასაზუსტებელი“ (region `unsure`, a full-row card) holds the songs the user could not place.
- Song page: `components/maps/SongPage.tsx` (history `sgSong`), words from `song.lyrics` or `public/song-texts/<id>.json`
  (none yet — no bulk source found online; don't write lyrics from memory).
- Region guesses for many hand-made songs are unconfirmed.
- Songs with `pendingWma` wait for the user's mp3 upload to Drive; then bind the new ids and remove the flag.
- Song `fs-e12` „ქ.კ. (ვიდეოდან)“ points to an mp4 — the Worker serves only `audio/*`, so it returns 502.

## Folklore Centre's Drive albums (`centreSongs.ts`, built 2026-10-29)

- Drive „ფოლკლორის ცენტრი“ = three folders — „სიმღერები“ (327 album folders, 6 896 mp3s), „გალობა“ (281, not done yet),
  „სხვა“ (16 folders, 107 files). Each album folder is one album; the user's split left suffixes „• სიმღერები“ / „• გალობები“ /
  „• სხვა“ on the names (cut off in the app).
- „სხვა“ (2026-10-29, the user's choices): a folder whose name is a song album's joins that album (13), two whole albums join the
  songs' list („მრავალხმიანობის კონფერენცია ბორჯომში“, „…თვითმასწავლებელი“), and the rest go by `songs.py` (MTKMELI, INSTRUMENT,
  FORCE, ALBUM_ONLY) — the poets' disc „ლექსის თქმა მწადის ერთისა“ and the ensemble მოყვარე's talk are the მთქმელი map's albums;
  the disc's voices are „მელექსეები“ (`centreOther.ts` by `scripts/centre/mtkmeli.py`: all in მცხეთა-მთიანეთი — the disc is
  Pshav-Khevsur poetry, the web had nothing on the poets; ივანე წიკლაური = გუდამაყარი from Aslanishvili's 1949 file; Kotetishvili's
  readings go to the poem's author or to „ხალხური ლექსები“, id `rc-folk`, not counted as a მელექსე; no texts — 20th-century poets);
  songs on a poet's words („ოდესაც გიცქერ“, „დავრდომილი სნეული“, „ჩემო კარგო ქვეყანა“) → ქალაქური; ფანდური and სალამური (one
  recording each) → the instrument's window; the 2 chants and „სმური“ (unclear whether sung) stay in their albums. Sung
  mountain „ლექსი“ there binds as a song (`NOT_SKHVA`). Inputs `other_albums.tsv` / `other_files.tsv` beside the others.
- Songs done (the user's choice: no review page — every album shows under the songs map with its own name, the sure ones
  also join their songs, the rest the user moves from the album with „გადატანა“). Generated by `scripts/centre/`
  (`dump-songs.mjs` → `songs.py` → `emit.py`; the Drive listing TSVs are not in the repo — make them again with the Drive
  connector: one `search_files` with `pageSize: 1000` per ~20 folders, `parentId = … or …`; the connector's page tokens repeat
  pages, so split by folders or by `createdTime`). Regenerating rewrites `centreSongs.ts`, `centreOther.ts` and `public/centre/`
  — moves made in the app stay (`settings/placements`, keyed by Drive file id).
- Sure = the album is one region's (expeditions, collections, region discs — the `A` table in `songs.py`), the file names the
  region, a local ensemble sings a title its region has, or the title is a song only one region has (not a genre word).
  3 491 takes: 407 songs got more, 1 247 new songs (`fc-…` ids). Files the site already had (same size as a bound file, mostly
  the „• ალაზანი“ albums) are not added again — the album row shows their song through the old file (`same`).
- Learning albums („შევისწავლოთ…“, „სასწავლო ჩანაწერები“): full + voices I–III make one take (`CentreRec.voices`, the player
  offers the voices). Album names that are a land („გურია“) read „ალბომი „გურია““ as a performer.
- **Who hears what** (2026-10-29, the user: „ვერც კი ხედავდეს რომ იქ რამეა“): `data/albumAccess.ts` — staff (teachers,
  admins) every album; a member only what an admin turned on, 🎧 listen and ⬇ download apart, for everyone
  (`settings/albumAccess.all`, ⚙ „სკოლა“ → „ალბომები“) or for them (`albumAccess/{uid}.albums`, their window → „ალბომები“;
  rules: they read, admins write). FOLK_SONGS as `songsData.ts` writes it has none of the albums' takes
  (`withCentreAlbums` adds them); `placements.ts` lays in only the allowed albums' takes (re-applied on `onAlbumAccess`), so a
  song made only of a closed album's takes, the album and the list under the map are not there for that member. In a song,
  a take needs 🎧; its MP3/offline follows ⬇. On the album page ▶ needs 🎧, ⬇ saves the mp3. The UI says only „ალბომები“
  (the user had the Folklore Centre's name taken off).
- Album page `components/maps/SongAlbumPage.tsx` (`mapItem` `album:<folder id>`, list `public/centre/<folder id>.json` fetched on
  open, cached by the service worker as `sagandzuri-centre-v1`); list under the map `CentreAlbums.tsx` (the map's search finds
  albums too). The old Audiomack recordings keep `settings/centreDownload`. The shared player is `utils/useAlbumPlayer.ts`
  (with `crossOrigin` — the chant albums had none).

## Audiomack (2026-11-11, stage 1 of 4: songs)

- The user: listening from Audiomack (audiomack.com/folkcentre, 299 albums / 7 426 tracks), the Drive copy only for offline,
  the MP3 and the learning mode; unsure → Drive stays. `public/centre/am/<n>.json` = Drive file id → Audiomack song slug
  (n = char code of the id's last character), made by `scripts/audiomack/` (steps in its README): 5 668 of the Centre
  albums' 6 952 files + 129 of their older twins (`same`). `data/audiomack.ts` (`useAudiomack`, `driveIdOf`, `useOnline`);
  `maps/AudiomackPlayer.tsx` = Audiomack's iframe (276 px) with voice chips for a learning take. `TakePlayer` (SongPage) uses it for
  Centre and archive takes while online; `SongAlbumPage`'s ▶ opens it under the row. Offline, the learning mode, ⬇ and ☁
  (TakeTools) stay on the Drive copy. Games keep the Drive (they need the audio itself). Stage 2 (chants, the same day): the user
  kept the notes page on the school's own player (it mixes voices); only the library's chant albums (`ChantAlbumPage`, 28 of
  `chantAlbums.ts`' 98) got Audiomack (`scripts/audiomack/5-chants.py`). Stage 3 (the same day): a learning album's voices make one row in `SongAlbumPage` (`rowsOf` over centreSongs' voices takes; `VoiceChips` / `AudiomackPlayer voice onVoice`; ⬇ saves the chosen voice), and another performer's whole take of the same song opens under it for comparison (`compareTakes` → `TakePlayer`). Stage 4 (2026-11-12, the user: „მხოლოდ წევრებს“): two switches in ⚙ „სკოლა“ → განყოფილებები → „საიტის სხვა ნაწილები“ — `recDownload`, `recOffline` (`EXTRA_SWITCHES`, `settings/sections.state`); `hooks/useRecordingTools.ts` = always on for teachers and admins. They hide ⬇ / ☁ in `ChantPlayer`'s menu, `TakeTools`, `SongAlbumPage` and the recordings in `OfflineSheet` / `OfflineButton` (simghera, abituri); the class program's ☁ and the learning mode are not touched.

## Calendar (`calendar/<year>.json`, `churchCalendar.ts`)

- Generated by `node scripts/fetch-church-calendar.mjs <old-style year>`; it also links saint lives
  (`scripts/lib/saint-lives-match.mjs`). Folder 2026 covers 14 Jan 2026 – 13 Jan 2027. Steps: `/update-calendar`.
- **2027 is computed (2026-11-18)** — orthodoxy.ge had not published it: `python3 -I scripts/calendar-gen/gen.py` writes
  `calendar/2027.json` (`"computed": true`, every day `c: 1`; `CalendarDayView` then shows one quiet line „…წესებით არის შედგენილი“).
  How: the fixed part of each day = the 2026 calendar's same old-style date (the units, readings and notes tagged fixed by
  `extract.py`); the movable part = the 2026 day at the same distance from Pascha (k −70…63, Pascha 2027 = 2 May) or the 2026 day of
  the same special Saturday/Sunday (`SPECIAL_26`: before/after Theophany, Elevation, Nativity, the councils' fathers, Dimitri
  Saturday, Forefathers); Holy Thursday–Pascha copied whole. The weekday readings are made afresh: the lectionary week tables
  (`lect.py` from azbyka's plain days, `az.json` = azbyka 2026–2028 fetched by `fetch_az.py` + `az_parse.py`; the Georgian
  calendars fill gaps — `geolect.py`), rendered in the Georgian calendars' own wording; a great saint (`rank.py`: the 2026 calendar
  left the day without its own readings, else the monastery's 2025 calendar) moves them to a free neighbour as „… ზედმობმით“
  (`ordinary.py plan_week`; Lent, Bright Week, the eves of Nativity and Theophany never take any). Jan 14–18 2027 have none
  (Theophany's „უკუქცევა“, as in 2026), Jan 21 – Feb 20 follow the Typikon's backward shift (weeks 30–33 again before the
  Publican). Hand-set days and the 2026 file's typos as read here: `override()` in gen.py, `o26fix.py`. Checks: `tests/calendar2027.test.ts`,
  `check27.py` (against azbyka), `anomalies.py`. The patriarch's lines: Ilia II's name day and enthronement left out; Shio III's
  enthronement (12 May 2026) added on 12 May.
- **`.github/workflows/calendar-update.yml`** asks orthodoxy.ge every day (`scripts/calendar-official.mjs`): once a computed (or
  missing) year is published there, it is fetched, each official day replaces ours, the widget's day files are rebuilt and it
  commits to main by itself.

## Texts and copyright

- მთქმელი (`mtkmeliData.ts`): full texts only for authors who died before 1956 (kept in
  `public/mtkmeli/<work id>.json`, fetched when opened; the work has `hasText: true`); others get title +
  description + wiki link. Use only titles verified on Wikipedia/Wikisource.
- Saint lives are from the Patriarchate's „წმიდანთა ცხოვრება“ (2001); the user chose to include full texts.
- Prayers: `prayers.ts` + `public/prayers/<id>.json`; `girsArs.ts` has the seasonal Axion rules.

## Anthology notes (R2 bucket `sagandzuri-notes`, not in the repo)

- Since 2026-10-30 the files `a<vol>/NNN.json`, `NNN-K.webp`, `i/NNN.webp` live in Cloudflare R2 (the site may hold only
  20 000 files) and are read from https://sagandzuri-notes.mr-gabunia.workers.dev/ (`utils/notesBase.ts`; Worker
  `worker/notes`; offline: the service worker keeps them in `sagandzuri-notes-v1` like the other notes). New or corrected
  files: push a branch `notes-upload` (workflow „Notes on R2“ — steps in `scripts/omr/README.md`). Every other book stays
  in `public/notes/<book>/`.

- Read from the vector music font of the galobani.ge anthology PDFs (Finale Petrucci / Maestro) by `scripts/omr/omr.py`
  (how to run: `scripts/omr/README.md`; in a cloud session set `ANTH_DIR` to a folder holding the PDF): stems, beams (also
  `re` rectangles), flags, dots, ties, triplets („3“), bracketed editorial accidentals, two voices on one staff (stems up and
  down close together; a stemless note beside a stemmed one), a head with two stems, small (cue) heads not played; a
  recitation note (breve) lasts until the other voices' next note (else ½ beat per syllable); tempo 72. `--to <last>`
  reads several numbers as one unit.
- Vol. I's Petrucci subset gives its glyphs other codes (heads are control characters): `REMAP_V1` in omr.py, each glyph
  identified on the page pictures (vol. VIII's subset numbers heads and rests differently again: `REMAP_V8`, chosen when
  the font has \x05); its bracketed accidentals are single glyphs; a note in round brackets and an ossia line
  („ან ასე:“) are not played; short pieces may stand two to a row (staves under 150 pt, twin numbers).
- Duplicates are found by comparing the notes with the site's versions (`compare.py`, `matrix.py`): a match stays on the
  site and the anthology version is left out. Compare within the chant's own versions, transposition-free, and also by staff
  steps (the anthology often renotates a chant without the edition's flats: same notes, other accidentals — a duplicate).
  Done: მხოლოდ-შობილი from all volumes (study collections: only 04 lists „მხოლოდ-შობილო (ხ.)“ — not compared yet); the whole
  of vol. I (2026-10-29): its Chrysostom liturgy is vol. V (same Koridze edition), its Presanctified/Holy Week chants are
  vol. IV; 54 files added — წირვა versions, მარხვანი (Lenten hours, Presanctified), the feast „წმიდა ფილიმონ მგალობელი —
  12 ივლისი“, and the new tabs პანაშვიდი (funeral), ჯვრისწერა, ხელდასხმა. A chant there that vol. VIII already has with the
  same words is shown from vol. VIII (same tune with other words — the funeral canon's irmoi — gets its own file).
  Unreviewed guesses: „ზეცით გამოჩინებულისა“ (Basil's liturgy, after შენდამი იხარებს), „მოსლვისა შენისა“ starting the
  wedding part.
- Vols. II–III (2026-10-29, East Georgian = ქ.კ. row after kk): ~560 versions in `anthologyEastChants.ts` (with vol. IV's),
  kept only when no version of the target chant (or of any book) has the same notes (≥ 0.9 by containment or intervals).
  Vols. II–III print the number beside its system (`music_top`), letter variants as „81-a“; a litany of many short numbers
  is one unit (`--to`), but a TOC range of whole versions (prokeimena „6–11 ხმა ა“, ის პოლლა 146–150) is read one by one.
  Two numbers in one row: the row is split by side, full-width lines below continue the right-hand one. Music below a
  page's footnotes (a plain small line „1) …“, not the bold markers) is an example quoted there and is not read — unless
  the chant's own number stands there. Up to 10 voices (II №211–214, 215–217). Left out: the
  fragments the book itself calls unperformable (II 36a, 289, 347; III 221, 337). New items (guesses from the books'
  introductions, vol. II pp. 18–24, vol. III pp. 11–15): the bishop's meeting chants before/after chant-1–2, აქებს სული ჩემი,
  three weekday antiphons, დიპტიქი, წარდგომანი დღიურნი, three hymns after განიცადე; feast antiphons, რაოდენთა (შობა),
  ჯვარსა შენსა (ჯვართამაღლება), feast prokeimena (III №73 under both ნათლისღება and ბზობა), Pascha's in zt-6, the funeral
  litany in pn-2, and the feast „წმიდა ძმანი კარბელაშვილნი — 24 აგვისტო“ (6 Sep new style, calendar 2026).
- Vols. IV–V (2026-10-30): IV (Chijavadze-Mikhailov's and Arakishvili's liturgy, Basil's, Holy Week, the hours, the
  Presanctified, the Karbelashvilis' wedding and ordination) → 202 versions in `anthologyEastChants.ts` (ქ.კ.); V (Khundadze's
  liturgy 1911, Koridze's Pascha and great feasts) → 129 versions in `anthologyWestChants.ts` (გ.ს.); 32 and 69 were duplicates.
  Both print their tables of contents in two columns (read by word positions) and vol. V prints some heads „@60.“ (`head_num`
  drops the „@“). New items: „ნეტარ არს კაცი (ზიარებისას)“ after chant-v5-99, four wedding chants in ჯვრისწერა (`jv-a4-192…196`),
  the feast group „შესხმანი — წმიდანთა და დღესასწაულთა“ (`sd-a5-68`, V №68–72) after sd-35. Placements are guesses.
- Vols. VI–VIII (2026-10-30) = the Heirmologion (Kereselidze's mss. Q684 — Anton Dumbadze, Q687, Q689 — Aristo Kutateladze;
  Gelati school, გ.ს.) → 479 versions in `anthologyWestChants.ts` (VI 143, VII 126, VIII 210; 33 duplicates). The user's
  choice: every irmos goes to its tone in ძლისპირები (`dz-1…8`, now `withAnthology`) — or to the katavasia canon (`kt-N`)
  whose irmos has the same opening words, ode and tone; no tone in the book („?“) → new item „ხმა უცნობია“ (`dz-a8-12`); other
  kinds go to their chants (VII: ნეტარ არს კაცი, the tone-1 anabathmoi in ck-11, Resurrection stichera in mw-8, ნათელი მხიარული,
  the wedding's წმიდანო მოწამენო / დიდება შენდა; VIII: Pascha's იპაკო, ღირს არს, უმეტესად კურთხეულსა) or, without a
  place of their own, to „სხვა საგალობლები — ძლისპირთა წიგნებიდან“ (`dz-a6-1`). A notes match with other words (a sticheron
  sung to an irmos' tune, vol. VIII's „ქება ქებულთა“ №203–220 vs vol. I) is not a duplicate: words are compared by their
  first 12 letters. Left out: VIII №202 „ფეხის-ბანა“ (the archdeacon's one-voice recitation). Placements are guesses.
- Vols. IX–XI (2026-10-30): IX (Kereselidze's Pascha, ms. Q692, გ.ს.) → 101 versions: Holy Saturday's matins → mx-20, the
  Paschal night → zt-1…7 (canon I–VI zt-2, VII–IX zt-3, praises zt-4, hours zt-5, liturgy and Bright Week prokeimena zt-6,
  Thomas Sunday zt-7); its canon's troparia match vol. VIII's irmoi by notes but have other words — kept. X–XI (the Karbelashvilis'
  vigil, ქ.კ.; X 83 + XI 188 versions, 94 + 16 duplicates mostly of `kk` and `karb`): vespers → mw-*, matins → ck-*, a feast's
  vespers troparion („ოხითა“) and magnification („სადიდებელი“) → its sd item; new items (the user chose the weekdays „ცისკარში,
  დღის მიხედვით“): ck-a10-107 „ცისკრის დასაწყისი (შუაღამისა ჟამნიდან)“ before ck-1, ck-a10-133 „კვირის დღეების ტროპარები“ and
  ck-a10-197 „საცისკრო წარდგომანი რვა ხმისანი“ after ck-v9-79, ck-a11-40 „იბაკონი აღდგომისანი“ after ck-10, sd-a10-93
  „წმიდა არჩილ მეფე — 15 იანვარი“, sd-a10-94 „ღირსნი ქსენოფონტე…“ (dates from the app's church calendar), sd-a11-19
  „საზოგადო სადიდებლები“. The matins' anabathmoi of all eight tones (XI №48–133) are versions of ck-11. Vols. X–XI print
  lettered numbers „55-b.“ (`head_num`); their TOC rows carry the section („ორშაბათსა“…) the placement uses. The words check
  for same-tune duplicates applies only to matches in the books of shared tunes (dasd, momix, v8, a6–a8).
  `MWUKHRI_CHANTS`/`CISKARI_CHANTS` were not `withAnthology` before 2026-10-30, so vol. VII–VIII's 14 pieces there were hidden.
  The OMR warns of a voice 2 beats short in IX №70–82 (the 9th ode's refrains: a divided first voice) — not fixed.
- Vols. XII–XIII (2026-10-31, Kereselidze's ms. Q672, გ.ს.): XII (vespers) → 208 versions in mw-* (the eight tones'
  Resurrection stichera mw-8, glory mw-9, dogmatika mw-10; Saturday's aposticha → new item `mw-a12-160` after mw-16; the eight
  tones' troparia → ck-4 / ck-v9-79); XIII → 188 versions: feast troparia to their sd item, 16 saints the site lacked to new feast
  items `sd-a13-<num>` with the book's old-style date (the user's choice „თითოეულს თავისი დღესასწაული“; ids and titles in
  NEW_ITEMS), the Triodion/Pentecostarion to mx-*/zt-*, and the two paracleses — XIII №89–183 to the Theotokos, №184–237 to
  Sweet Jesus — to the new tab „პარაკლისი“ (`PARAKLISI_CHANTS` in `riteChants.ts`, items pr-1 / pr-2; the user's choice).
  XIII prints dates like „8 (21) სეკდემბერს“ that `head_num` takes for a number: three jobs were set to the contents page
  (№8, 29, 30). Troparia of one tone share a tune: here a notes match is a duplicate only when it is a version of the same
  target chant or has the same opening words (XIII №16 and №40 — the same common troparion with another saint — kept).
- Vols. XIV–XVIII (2026-10-31, Kereselidze's mss. Q673 — XIV–XVII, the vigil's matins — and Q674 — XVIII, the Chrysostom
  liturgy; გ.ს.): 740 versions (XIV 139, XV 256, XVI 124, XVII 151, XVIII 70; 352 duplicates). XIV: the Sunday midnight
  office's Trinity canons → their tone in ძლისპირები (their irmoi share vol. VIII's tunes with other words — kept), its „ღირს
  არს“ verses and „უფალო, ბაგენი ჩემნი“ → ck-a10-107, small doxology ck-1, litany ck-2, „ღმერთი უფალი“ ck-3, Resurrection
  troparia ck-4 / ck-v9-79 (mostly vol. IX's), Lent's alleluia with the Trinity hymns → mx-2. XV: sessional hymns → ck-a10-197,
  polyeleos ck-6 / ck-7 / ck-5, the feasts' magnifications and matins prokeimena → their feast, evlogitaria ck-9, hypakoe
  ck-a11-40, anabathmoi ck-11, Gospel prokeimena ck-14, after the Gospel ck-15…ck-19, Psalm 50's Lenten troparia mx-1.
  XVI = vol. VIII's irmoi (most duplicates), its kontakia kt-13, katavasiai to their canon, Magnificat ck-20, „წმიდა არს
  უფალი“ ck-22, the exapostilaria (with their theotokia and the „საცისკრო გერი“ of the 11 Gospels, the weekdays') → new item
  ck-a16-131 after ck-22, Lent's photagogika → mx-1. XVII: „ყოველი სული“ ck-15, the praises' stichera → new item ck-a17-3
  after ck-15, „უმეტესად“ ck-23, doxology ck-24…26, litanies ck-16/17/27/28, the first hour → new item ck-a17-112 before
  ck-29, the feasts' sessional hymns → their feast, the liturgy's prokeimena and alleluia → chant-13 / chant-a3-48 /
  chant-14. XVIII → the წირვა items (new: chant-a18-1 „აღმოსავალითგან მზისა“ before chant-1). St George's 23 April →
  new feast sd-a15-91 after sd-22. A notes match counts as a duplicate only with the same opening words, or as a version of
  the same single chant (not a group item or an item of many texts — `MANY` in the scratch classify script); a piece
  repeated inside the batch (XVII/XVIII prokeimena, XV's evlogitaria twice) is kept once.
  Reading: XIV and XVII print some numbers bare on their own line („78a.“, `head_num`); XIV/XVII litanies print versions
  a, b, c one after another, so a unit „78a–82a“ takes only its letter; XVI prints №63 as a second „62.“ (№62 read with
  `SAME_NUM_ENDS=1` so it ends there, №63 as „62“ from p. 144 into file 63; both duplicates); XVIII's „2) საშუალო მოძრაობით - Andante“ is a tempo, not a footnote (it had cut XVIII №79
  and XIV №109). The contents tables slip a row in XVI from №81 on — titles from the pages. Feast date lines
  („14 [27] სეკდემბერს“) read as numbers are dropped by page order. 17 pieces have one line whose voices end at different
  beats (the reader's „!“ warning) — not checked.
- Vols. XIX–XXIII (2026-10-31): 601 versions (XIX 63, XX 67, XXI 106, XXII 217, XXIII 148; 348 duplicates — XX mostly of
  vol. V/IX, Koridze's edition of the same Gelati chants). XIX–XXI = Kereselidze's Q674 goes on: XIX the liturgy's plain styles
  (№1–59, „წირვის წესი“ №60–80) → წირვა, the hours №81–90 → mx-5, the Presanctified №91–98 → mx-8, Holy Thursday's vespers-liturgy
  №99–110 → mx-a23-114, Holy Saturday's №111–139 → mx-20, Basil's anaphora → chant-28…31 / chant-a1-158; XX the feasts' liturgy
  chants (antiphons' refrains, entrance verses, troparia, prokeimena, alleluia, the 9th ode instead of „ღირს არს“) → their feast
  item (Lazarus Saturday mx-15, Pascha zt-1/5/6/7), the communion verses №188–206 → their feast (№188 to the three Theotokos
  feasts, №194 to ფერისცვალება and სვეტიცხოვლობა, the saints'/the departed's to chant-38); XXI the Beatitudes' Resurrection
  troparia → each tone's Sunday group in მომიხსენენი (`MOMIXSENENI_CHANTS` is `withAnthology` since then), hours, saints'
  troparia, tone VI's sessional hymns, the funeral → pn-*, ordination → kh-*, wedding → jv-*, and its table songs → new
  item `jv-a21-134` „მოსალხენი (სუფრაზე)“ (an explicit item of `JVRISWERA_CHANTS` — the rite tabs don't take NEW_ITEMS).
  XXI prints №45 and №47 twice (tone VIII's two series): read as 45a/45b, 47a/47b (files 4501…). XXII (the Nativity's whole
  service, Koridze, Kereselidze, Khundadze) and XXIII (Holy Thursday's) — the user's choice „ნაწილებად“: new items after
  sd-13 `sd-a22-1` სამეფო ჟამები, `-38` დიდი მწუხრი, `-80` ცისკარი, `-96` ცისკრის კანონები, `-210` წირვა, and after mx-18
  `mx-a23-1` სამსაგალობელი, `-44` ცისკარი: ტროპარი და კანონი, `-97` დასდებელნი, `-114` ჟამი, მწუხრი და წირვა, `-161` ფერხთბანა.
  Left out: XXI №138 and XXIII №167, the archdeacon's one-voice foot-washing chant (as VIII №202). A NEW_ITEMS entry with its
  own `pieces` now also shows the pieces the volumes attach to it (vol. IV's and XIX's „ზეცით გამოჩინებულისა“, XI's ფილიმონ
  were hidden before). XX №21: the head picked by page order was a feast date's „21“ — set to its page by hand. 13 pieces
  carry the reader's „!“ warning (one line whose voices end at different beats) — not checked.
- Vols. XXIV–XXIX (2026-10-31, the last): 603 versions (XXIV 138, XXV 127, XXVI 25, XXVII 63, XXVIII 125, XXIX 125;
  332 duplicates). XXIV–XXV Good Friday's and XXVI–XXVII Holy Saturday's whole service (Koridze, Kereselidze, Khundadze) —
  in parts as XXII–XXIII: after mx-19 `mx-a24-1` ცისკარი: აღსავალნი (XXIV №1–101), `-102` სამსაგალობელი (კოზმასი), `-127`
  ცისკრის დასასრული, `mx-a25-1` სამეფო ჟამები, `-29` მწუხრი (+ the psalm verses №99–146), `-48` კანონი ჯვარცმისათვის; after
  mx-20 `mx-a26-1` ცისკარი: ქებანი (all of XXVI), `mx-a27-1` ცისკრის კანონი, `-47` ცისკრის დასასრული, `-64` მწუხრი, `-108`
  ბასილი დიდის წირვა — and XIX №111–139 (Holy Saturday's vespers-liturgy, in mx-20 till then) moved into the last two.
  XXVII prints №33 as „64.“ (read with `NEAR_ALL=1`, which ends a chant at any other number, into file 33); XXVI–XXVII's
  stanza numbers „1.…36.“ inside a chant drop out by page order. XXVIII: №1–54 = the liturgy Andria Mrevlishvili wrote down
  in 1842 (East Georgian) → `anthologyEastChants.ts` with `east: true` (`AnthPiece.east` overrides the volume's row, so these
  show ქ.კ.), №55–178 Khundadze's liturgy (გ.ს.), №179–206 Holy Thursday, Basil's, the hours, the Presanctified, №207–219
  ordination (+ new item `kh-a28-218` „საფრხე შეიმუსრა“ in `KHELDASKHMA_CHANTS`). XXIX: the three liturgies' chants the
  earlier volumes lacked → წირვა (bishop's meeting, litanies, antiphons, prokeimena, alleluia, cherubic hymns, anaphora,
  communion), the hours mx-5, the Presanctified mx-8, Basil's chant-31 / chant-a1-158, Holy Saturday's Cherubic mx-a27-108.
- **Whole anthology read again (2026-11-01, the user: „დეტალურად შეამოწმე … ბევრია“)**: nine faults of the reader were found
  on the page pictures and fixed (list in `scripts/omr/README.md`): a key signature's ♭/♯ taken by a neighbouring first
  note (A → A♭ and the line without its key), key changes inside a line ignored, two lines side by side reading each other
  (played twice), the bracketed ♯ ♭ `a A [ {` unknown (~7 600 signs), the 16th flags `R r` read as quarters, a bracketed
  fermata dropping its note, crossed stems of a divided voice dropping half a line. All 4 153 files of the site were read
  again with each piece's `page` as the start page (specials: XXI №45/47 as num 45/47 on pp. 86/89/97; XXVII №33 as
  num 64 with `NEAR_ALL=1` from p. 78); 2 335 changed — 34 327 notes another pitch, 136 with another timing, 11 with new
  pictures (I №129 „ამინ“ had read №130's lines; XIII №45 had lost its first page, p. 155; ossia lines and empty end
  lines dropped). Left, not checked on the pictures: 244 lines in 160 files whose voices end at different beats (the
  reader's `!`, mostly vols II–IV's divided voices and IX №70–82) and 284 lines where two voices sing one letter with
  different accidentals at once (many are the books' own: per-voice key signatures, the editors' bracketed suggestions).
  The lists: re-make them with `OMR_AUDIT=1 OMR_SPELL=1` (each file's log, `spell`).
  Second round the same evening (the user: „სხვადასხვა ხერხებით … რამე ხომ არ გამოიპარა“): every sign on the pages counted
  against what the reader used, the voices' timing checked inside each line, near-copies of one chant compared, odd
  spellings and melodic steps listed. Eight more faults fixed (list in `scripts/omr/README.md`: smaller staves and
  small-headed voices, a key change before a line's first note, a small note's ♭/♯ landing on its neighbour, the 16th's
  4-pt beams, stacked rests, a whole-note unison, „5/6/7“ groups); 389 files changed again, 24 lines that were silent
  now sound. The near-copies' differences and the E♯/C♭/F♭ that remain are the books' own.
  Third round that night (the user: „გაასწორე ეგ 2000“ — the ~2 000 places where a voice fell silent inside a line with no
  rest printed): the commonest causes fixed in the reader (list in `scripts/omr/README.md`: a 16th's long stem to its beam
  — it made the note a second voice and every other note of the line was lost —, a second's two voices printed side by
  side, a small head's stem, „3“ printed against a head and a triplet's window, a dotted rest); the audit's gaps fell
  2 073 → 947, lines whose voices end apart 205 → 95. What is left is filled: a note lasts until its voice's next note or
  rest, a voice's last note until the line ends, so the voices stay together (the pitch of a dropped note is still
  missing there). 534 files changed (228 only longer notes; +909 notes found again).

## „დღის მსახურება“ (2026-11-09, stage 1 of the plan doc „დღის მსახურების გეგმა“ https://claude.ai/artifact/1aMLay5C9hF151FFEJe9cZ)

- `utils/dayService.ts` (pure, tested in `tests/dayService.test.ts`): rank guess (great feast → patron's day / Georgian vigil
  days / Sunday → readings at vespers or a matins Gospel → a red saint), kathismas (Typikon ch. 17, winter/summer), the
  troparia order at the entrance (ch. 52, by the temple: Lord's/Theotokos' temple first on weekdays), the four services' steps.
- Page `pages/medavitneoba/DayService.tsx` (`mapItem` „day“, button `DayServiceButton` on the reader's front). Temple:
  `hooks/useTemplePatron.ts` → `students.templePatron` (presets = `FEAST_RULES`, or a saint searched in the calendar).
  Rank override per date `sg-day-rank`, „აქ ვარ“ `sg-day-at`. Books and texts open to everyone (the monastery's permission, 2026-11-09).
- Stages 2–4 (2026-11-11): `utils/serviceTexts.ts` + `tests/serviceTexts.test.ts` = where each changing hymn stands in the books
  (Octoechos by tone and the evening's weekday, part 6 = the Sunday; the common services `tveni` by the saint's kind from the calendar
  words — `saintKindOf`; exapostilaria, prokeimena, ზატიკი by the week after Easter); a step's `extras` `{kind:'text', src}` unfold the
  slice. A step's `chants` = SERVICE_LISTS ids → „ნოტები“ beside the who-pills opens `NotesSheet` (`toned` = the week's tone first;
  the test checks every id exists). Weekdays: daily antiphons (the user's answer), Sunday / polyeleos+: typika + beatitudes. `seasonOf`:
  Lent weekdays (no liturgy Mon/Tue/Thu, the Presanctified Wed/Fri, „ალილუია“, Ephrem's prayer), Basil's liturgy days, Holy Friday,
  Bright Week (own services, Paschal hours), the Paschal forty days („ქრისტე აღდგა“, „ანგელოზი ღაღადებდა“), Ps 136, kneeling vespers.
  No Triodion book in `wignebi` — Lent links ჟამნი 25 (see stage 4 below).

### „საკითხავი რიგი“, the priest's texts, the temple's order (2026-11-11, PR after #260)

The user: „გამოუცდელმა დამწყებმა მედავითნემ ღვთისმსახურება შეძლოს თავიდან ბოლომდე, მხოლოდ წაკითხვა უწევდეს … ძველქართული …
მღვდლის ტექსტების ღილაკი … საკითხავი ძირითად ღერძად, გალობის ღილაკები გვერდით“; answers: Saturday evening and a weekday's
evening in his temple = vespers alone (matins in the morning), „სხვა მედავითნემ თავად განსაზღვროს“.

- **Rules checked against the weekly „ტიბიკონი“ of the Facebook group „მედავითნეთათვის“** (№682, 27.10–02.11 old style; the user
  drops the PDFs into the chat — they are only for checking, never copy their text into the app; **exception since 2026-12-03**: the user asked for №685 to be served as written — `data/weekTypikon.ts`, see below). What it fixed: the hours take
  the saint's troparion and kontakion (Sunday: the resurrection's, „დიდება“ the saint's, only the resurrection's kontakion; the
  ninth hour — the day before's); the liturgy's troparia and kontakia by the temple's kind (`hymnsOf`: a plain weekday ends
  „დიდება — წმიდათა თანა განუსვენე, აწდა — სასოო და შესავედრებელო“; a saint with the great doxology leaves the weekday's out;
  Saturday; Sunday in the Lord's, the Theotokos' and a saint's temple — `tests/dayService.test.ts` holds each); a plain day
  reads the praises and the doxology, has „ღირს არს“ after the ninth ode, the katavasia only after odes 3, 6, 8, 9 and no small
  litany after its kathismas (with the great doxology: after the first two; Saturday, Sunday, feasts: after each).
- **`TempleOrder`** (`DayInput.order`, default `DEFAULT_ORDER` = the user's temple; the page keeps it on the device,
  `sg-day-order`, sheet „ჩემი ტაძრის წესი“): `sat` apart · vigil · litya (Saturday evening and a vigil saint's eve), `weekday`
  apart · joined. Joined = no ninth hour before a vigil, no dismissal after vespers, matins from the six psalms; apart = the
  great vespers ends with its troparia and dismissal, matins begins with psalms 19 and 20. Litya and the bread only with `litya`.
- **Steps**: `priest: true` = the priest's and deacon's own part (every litany with the choir's answers, the blessing, the
  dismissal — made by `P(…)`) — shown only with the page's switch „მღვდლის ტექსტები“ (`sg-day-priest`); `pt` = their words from
  კონდაკი shown under a step with the switch on; `read` = the reader's own text in order, open on the page (`Read`: a book
  source, a kathisma of დავითნი, the day's troparia / kontakia, a line to say). A step's number on screen counts only the shown
  ones; the „აქ ვარ“ mark keeps the step's place in the whole list. A reader's text already passed folds („ტექსტის ჩვენება“).
- **The fixed texts** (`utils/serviceTexts.ts` `FIX` from ჟამნი, `PRIEST` from კონდაკი 1 · 2 · 4): a source may start by a
  section's heading *or first paragraph* (`find`), run `count` sections, `until` another, or to the n-th „ამინ“ (`amens` — a
  litany with its exclamation); `noHead` / `skipParas` drop a rubric. კონდაკი is the bishop's order (speakers in the headings:
  დიაკონი · გუნდი · წინამძღვარი) — a priest's service says the same words. The test finds every one in the files.
- **ხუცური** on the page (`sg-day-khutsuri`): the app's `useKhutsuri` over the steps' list; the list is `font-sans` and every
  text box `font-serif-ge`, so only the texts turn; turning it off remounts the list.
- **Stage 4 of the plan „მედავითნე: წიგნები, კალენდარი, დღის მსახურება“ (2026-11-18, the user: „სრულყოფილად ააწყე“; answers
  „სერობა ცალკე ჩანართად · საზრდო ტიბიკონის წესით“):** `utils/triodion.ts` + test = the movable days by the distance from Pascha
  (`TRIODION` −70…56: Lent's and the Pentecostarion's Sundays, Saturdays, Holy Week, Shio −52, Dodo 45, David 46, the departed −57/−36/−29/−22/48),
  their troparia and kontakia in ჟამნი 25 (`triodionSrc`, `splitHymns` — the book calls Ascension's kontakion „ტროპარი“: two troparia
  and no kontakion = the second is it), `movableOf` (own · after = Mid-Pentecost / Ascension / Pentecost afterfeast · paschal =
  Pascha's kontakion last on the Pentecostarion's weekdays). `hymnsOf`: a `Hymn` may carry `e` (ჟამნი 25) or `md` (a fixed feast's
  old-style day in ჟამნი's month); the fixed feasts' fore/after/leave days come from the calendar's own words (`feastTideOf`); a
  Theotokos feast on Sunday keeps the resurrection's hymns. `ServiceId` `compline` = „დიდი სერობა“ (Lent Mon–Thu evenings, ჟამნი 11;
  the first week split after „მრწამს“ for St Andrew's part, `kriteli` 1–4); `holyWeek` = each day's own order (the Bridegroom's
  matins, the Presanctified with the Gospel, Thursday's and Saturday's Basil with vespers, Friday's 12 Gospels / Royal Hours /
  the Shroud's vespers from „დამატებითი წიგნები“ 25); the Great Canon (−17), the Akathist (−15, book x 24), Lent's Saturdays (x 23),
  Theodore's kolyva (−44, x 22), forgiveness (−48), the great prokeimenon on Lent's Sunday evenings, the departed's panikhida.
  `data/ownServices.ts` = the 21 saints' / icons' own services (x 1–21) by their old-style days — linked beside the common
  service. `utils/fasting.ts` + test = „დღის საზრდო“ on the page's head (the calendar's own words lead, the rule beneath).
  Where the app has no text (the Triodion's stichera and canons) the step says it is in the printed Triodion.
- **Stage 4b + stage 5 (the same night):** the eves of Christmas and Theophany (`paramony`: the Royal Hours, Basil's liturgy with
  vespers on a weekday; on Saturday or Sunday the hours move to the Friday before — `royalFriday` — and Basil's liturgy to the feast;
  checked with orthodoxwiki, the UOCC typikon and the Metropolitan Cantor Institute), the Great Blessing of the Waters (18 and 19 Jan,
  კურთხევანი 25), the Exaltation's rite (კონდაკი 8), the Meeting's candles (x 26), Palm Sunday's palms, the Transfiguration's grapes;
  the Annunciation on a movable day keeps both days' hymns; a fixed feast's leave-taking drops the saint. A hymn whose text ჟამნი
  lacks says so on the page (a saint with only a kontakion → the common one by the saint's kind). `tests/dayServiceYear.test.ts`
  serves every day of 2027 and Lent–Pentecost 2028: four services, every text and book a step opens found, every movable hymn's text.
- **Review (2026-11-18, the user: „გადახედე მთლიან საქმეს … შეცდომები“):** Lent's kathismas by the Typikon's tables (`lentPsalter`:
  weeks 1–4 and 6, the 5th week, Holy Mon–Wed; the hours' kathismas; the winter order ends at the Prodigal Son's Sunday — checked
  with OCA, liturgy.royaldoors.net and a third table; the 5th Thursday's hours differ between them — left unnamed), a Lent evening's
  vespers by `lentEve` (the evening's own day), the Holy Spirit's Monday (`GREAT_MOVABLE[50]`, Pentecost's hymns), Christmas' and
  Theophany's vigil always joined. Rank `doxology` is „დიდებამაღალიანი“ as the books call it („სადიდებელი“ is the magnification).
  The course (`medavitneLessons.ts`) speaks the books' words: „დიდი კვერექსი“, „დიდებამაღალიანი“, „ექვსიანი“, „დასაბამი“, the epistle's
  „მოხედენ“ · „მშვიდობა ყოველთა“ · „სიბრძნით“ · „და სულისაცა შენისა თანა“ (კონდაკი 4). The 2027 calendar's Sunday tones and matins
  Gospels, Lent's weekday readings and the movable days' names were checked by script — no fault.
- **Audit (2026-11-19, the user: „ყველაფერი გადაამოწმო დეტალურად … მარხვა და ზატიკი“; answers „სრულად, ერთიანად · სიტყვები და
  რიგი“):** the calendar's own word goes before the rules — `liturgyNoteOf` („ლიტურგია პირველშეწირულისა / არ აღესრულება / ბასილი
  დიდისა / იოანე ოქროპირისა“), `vespersLinesOf(iso, day)` = `{eve, same}` (a feast's readings of the evening before · the day's own,
  read after its hours: Lent's weekdays, Cheesefare's Wed and Fri, Holy Week), `sixthHourReading`. `DayInput.prev` = the day before
  (the page loads it): in Lent its calendar names the evening's readings and whether a liturgy was joined to vespers. **A Lent
  weekday as ჟამნი sets it** (`lentPlain`): rank `doxology` does not act there (`guessRank` gives simple; only the Head 24 Feb and
  the Forty Martyrs 9 Mar old style, the temple's day, or a matins Gospel in the calendar make `polyeleos` — `lentPolyeleos`);
  matins = `lentMatins()` („ალილუია“ + the tone's triadic hymns, the Triodion's three odes by weekday `TRIODES`, „ღირს არს“ after
  the 9th ode, the tone's Lenten photagogikon, the doxology read, „ტაძარსა ამას…“ — no litany and no dismissal before the first
  hour); hours = III, VI (with the calendar's prophecy), IX and the typika (`lentHours()`; ჟამნი: 16 prostrations at III, VI and
  after the typika, three at IX); vespers = `lentVespers()` after the hours, ჟამნი's ending; the day after a liturgy joined to
  vespers the vespers tab is one pointer step (`eveLiturgy`). Liturgy of such a day (`lentLiturgy`): the Presanctified on Wed, Fri,
  the Great Canon's Thursday and a polyeleos feast (then with its Epistle and Gospel), none else; Cheesefare's Wed and Fri are
  served in Lent's way without liturgy (`cheese`); the Annunciation on a Lent weekday (`annunLent`) = Lent's vespers with entrance on
  the eve, Great Compline as the vigil's start (`festalCompline`), Chrysostom's liturgy joined to vespers (`vesperalHead` + the
  ordinary liturgy from the trisagion), in Holy Week's first days too. No Great Compline on the Great Canon's evening. The Lenten
  texts are slices of ჟამნი 04–10 (`FIX.hourLentTroparion`, `hourLentVerses`, `alleluiaVerses`, `triadic(tone)`,
  `lentPhotagogikon(tone)`, `lentMatinsEnd`, `lentEveTroparia`, `ephrem`, `lentEveClose`). The two great prokeimena of Lent's Sunday
  evenings take turns (ჟამნი 25); Bright Week's evenings have each its own (`BRIGHT_PROKEIMENA`, ზატიკი 02), Pascha's evening its
  Gospel, a saint's matins Gospel after the 6th ode; the Cross in mid-Lent (−28 matins and „ჯუარსა შენსა“, −27/−25 first hour,
  −23 after the typika), Thomas Tuesday's commemoration, the lesser blessing of waters (14 Aug), the artos. ~20 hymn openings were
  set by the app's own books and chant lists (`/home/claude/audit/incipits.py` is gone with the session — check a new quotation
  against `public/wignebi` or the anthology lists before writing it). **Readings**: `readingsOf` reads only the day's own lines
  (`mainText`: everything from the first „* …“ footnote on is commentary; a „შენიშვნა“ is skipped by itself — Pascha's readings
  stand after one); `optionalReadingsOf` = the notes' („თუ უპირატესი ინებებს“) — their matins Gospel is shown only when the reader
  picks the polyeleos; a line that only goes on with a service's list („მოციქულისა: 1) …“ after „მწუხრ.: … 3) ზაქ. 14…“) keeps that
  service's label. `feastTideOf(day, iso)` reads the tide from the names, then from the text, Theophany's by the date. **Fasting**
  (`utils/fasting.ts`): a Wednesday, Friday or fast weekday is relaxed by ჟამნი's own marks (`FISH_OLD`, `OIL_OLD`, old-style days —
  as the calendars printed in Georgia do), not by the saint's rank; the page's `weightOf` passes only a great feast or the temple's
  day; Lazarus Saturday fish, the Annunciation in Holy Week oil. **2027 calendar**: `fix_2027` in `gen.py` moves the lines 2026's
  coincidences put on the wrong day (the zone Feb–June: matins Gospels, the Meeting's and the Annunciation's tide, the Forty
  Martyrs, St George, the fathers' Sundays) and names Lent's sixth week the sixth — rerun `gen.py` after any change there.
- Still open (shown to the user as questions, not changed): Theophany on a Monday — Basil's liturgy by the Typikon, the official
  2026 text says Chrysostom's; fish on 1–2 January „პატრიარქის კურთხევით“; Wed/Fri food in the Pentecostarion; Great Compline on
  Lent's Sunday evenings; the 5th Thursday's kathismas at the hours and the Presanctified; vigil-rank Georgian saints (St Nino,
  გიორგობა) on a Wednesday or Friday follow ჟამნი (no mark → „მარხვა“).
- **Without internet and with the screen on (2026-11-19 evening, the user's „გააკეთე ყველაფერი“ — items 6, 7, 9 of nine):**
  `utils/dayOffline.ts` + test = `dayFiles(inp)`, every file a day's four services read (ჟამნი, დავითნი's kanons, the tone's
  პარაკლიტონი, the saint's month, კონდაკი, the Apostle's book — about 20 files, 1.6 MB before compression) and `daySignature`.
  The page asks for today's and tomorrow's once (`saveDayTexts`, `useDaySaver` in `DayService.tsx` — from the day's page and from
  the reader's front through `useDayBrief`; 2.5 s after opening, not offline or on a data-saving phone; the service worker keeps
  what was fetched; `sg-day-saved` {iso: signature}, so a day is asked again only when its rank, tone, temple or order changes).
  `useDayInput(iso, …)` builds a day's `DayInput` (the old body of `useDayService`). `hooks/useScreenAwake.ts`: the screen stays
  on while the day's page is open, lets go 30 minutes after the last touch; switch „ეკრანი არ ჩაქრეს“ in the new look's „მეტი“
  (`sg-day-awake`, on unless turned off; shown only where the browser can — Android's own-window WebView cannot: stage 3 of that
  work must give it a bridge call, church mode needs it too). The new-look sheet says the texts are kept by themselves.
- **„ახლა“, „შემდეგი“, the front, the books' order, „შეცდომა ვნახე“ (2026-11-20, items 2–5 and 8 of the nine; built without a
  prototype — the user said „გააკეთე ყველაფერი“ twice):** every `Service` has a `slot` — when it is served against its church
  day: prev (the day before in daytime: a Lent evening's vespers joined to that morning's service) · eve · night (Pascha's
  matins) · day · late (Great Friday's and Pascha's own vespers) · with (a tab that only points into the day's liturgy).
  `nowPart(today, hour)` = the church day served now (before 14:00 the day's own morning; from 14:00 the next day's evening;
  the two „late“ days stay until 17:00), `serviceNow(services, part, hour, marked)` = the service the page opens on (the first
  of that part of the day — or the last of them with an „აქ ვარ“ mark), `serviceAfter` = the next one as served, `nowWord`
  („დღეს საღამოს“ …). Test `tests/dayNow.test.ts`. `useDayService`: `picked` (the reader's own tab; none = now), `isNow`,
  `nowIso`, `goNow`, `goStep(i)`, `startService(id)`; another day keeps the tab. New look `Day.tsx`: the pill „ახლა“ before the
  when-line; an opened step ends with `NextButton` („შემდეგი“: the place moves on, the next step opens under this one and
  comes to the top — the passed one stays open, so nothing above shifts; after the last step „შემდეგი მსახურება“) and
  `ReportLink` → `Report.tsx` (`utils/dayReport.ts` + test: the reader's words go as a letter into their own chat with the
  administration — `openAdminThread` + `sendThreadText` — with the day, service, step and what the page was set to; no store
  of its own, no rules change). Away from „now“ the day card's middle says „ახლაზე დაბრუნება“. Front (`MedavitneV2.tsx`): the
  hero = the service served now (`useDayBrief().now`; „ხვალ — …“ when its church day is tomorrow's), the course one row with
  its next lesson. `utils/readerBooks.ts` + test: ჟამნი, დავითნი, სამოციქულო (a book of the Bible's shelf), წარდგომები,
  პარაკლიტონი, საზიარო თვენი, ზატიკი first; every other shelf under the fold „სხვა წიგნები“ (`sg-medavitne-more-books`, the
  visit); „ბოლოს გახსნილი“ = `sg-wignebi-recent` {c, p, t, s}, written by the new look's reader. The old look gets only the
  opening on „now“ (its link back says „ახლა“). Looked at 320–390 px through a temporary preview page (a mock admin by a
  Vite alias of `AuthContext`, Playwright with a fixed clock — deleted after; one line there looked garbled only because the
  container's fallback font hints oddly at some heights).
- **The rank below the polyeleos (2026-11-20, item 1 of the nine):** `guessRank` called a day „დიდებამაღალიანი“ whenever the
  calendar printed a name bold — and the calendar prints a feast's tide so too. Now (`tests/dayRank.test.ts`): a red name that
  only says the feast goes on — „…წინადღესასწაული“, „…შემდგომი დღესასწაული“, a Saturday or Sunday before / after it — is no
  red saint (`redSaint`; a name of two sentences counts by its other one: „…ქრისტესშობისა. კრება ყოვლადწმიდისა
  ღმრთისმშობელისა“); a leave-taking is `doxology` (`feastTideOf` kind `leave`); a saint ჟამნი relaxes the fast for
  (`jamniMark` in `utils/fasting.ts` — its „ხსნილი ღვინითა და ზეთითა“ follows the Typikon's ch. 33, a saint with the great
  doxology) is `doxology` even when the calendar prints the name plain. Over 2026–2027: 43 tide days fell to simple, 12 rose
  (St Barbara, Sts Cosmas and Damian twice a year, St Mary Magdalene, St Athanasius, the prophet Daniel; the Exaltation's
  leave-taking). **What the user's book gave:** the 2021 and 2022 „კალენდარი მცირე ტიპიკონით“ are among the library's texts
  (`data/patriarchTexts.json`, Drive ids 1osRvgS7…/1FdU6bbL…; read with the app's own Drive key, no need of his computer).
  They name no rank in words and print readings only for some days; their signs are ჟამნი's — „უქმი“ (20 days: 15 are
  polyeleos or higher in the app, 5 doxology), the fast's relaxations, and „სადიდებელი“ on the great days — all agree with
  the guess from the polyeleos up. They add matins Gospels from Russian and Greek books („თუ უპირატესი ინებებს“: the
  apostles' days, icons of the Theotokos, St Barbara, St Spyridon) that orthodoxy.ge does not give — not taken: the app follows
  the official calendar. **Still a guess:** a day whose only sign is a red saint's name (about a hundred a year, mostly
  Georgian saints) stays `doxology` — no source at hand tells „ექვსიანი“ from it; the reader sets the rank in „⋯“.
- **Everything unfolds under its step (2026-11-20 evening, the user: „ტექსტები პირდაპირ ჩამოსაშლელი იყოს ყველაფერი და არა
  კანონზე გადასვლა … რაც იმ დღეს იკითხება ან იგალობება“):** in the new look a step's kanon, prayer and book pills no longer
  leave the page — `Extras` in `v2/medavitne/DayParts.tsx` folds them open in place (`PrayerInline`, `BookInline` over
  `loadBookParts`; a step without `read` shows its first kanon / prayer at once). `Extra` kathisma may carry `glory: 1` =
  only up to the first „დიდებაი“ (`kathismaSrc(n, glory)`) — „ნეტარ არს კაცი“ on a feast's eve. The „აწდა“ theotokion after
  the troparia („აღდგომის განსატევებელი, ტროპარის ხმაზე“) now has its text: `useTroparia` reads the tone from the troparion
  before it and takes პარაკლიტონი's Saturday-evening section after the troparion (tone 8: the section's second paragraph).
  A step's „ნოტები“ window (`NotesSheet` in `DaySheets.tsx`) = numbered chant rows that unfold the chant page's own
  `v2/galoba/Versions` (school tabs, cards with the notes' beginning and ▶); it closes once a card opens its notes. The old
  look keeps its links.
- Still open: the common services have no ikos; a second rank „ექვსიანი“ is not told apart from a plain day; with the great
  doxology the tibikon sings the typika at the liturgy — the app keeps the daily antiphons on weekdays (the user's temple).

- **„საგალობლები“ list (2026-11-22**, the user: „ტიპიკონის მიხედვით თავიდან თავად ალაგებდეს … მე შემეძლოს დალაგება … ლადოს ღილაკი …
  ვერსიებიდან მოვნიშნავ სასურველს და მონიშნულები დარჩება“): `v2/medavitne/DayPlan.tsx` under the day card — the open service's chants
  in the steps' order (`autoChants`, only chants with book notes), a ⋮⋮ handle drags one (kept per day·service in
  `students.dayPlan {"<iso>~<service>": ids}`, guests for the visit; „ტიპიკონით დალაგება“ drops it); a tap unfolds the versions with a
  tick each — `students.chantPicks {chantId: vids}`, for every day; ticked first, then the week's tone; ♪ opens the notes.
  **Since 2026-12-03 the list shows only while „მეტი“'s switch „საგალობლები“ is on (`sg-day-chants`, off by default), and the
  plan's button is „მეტი“'s row „ავტო პროგრამა“ (it turns the list on).** „ავტო პროგრამა“ (was „ლადოს პროგრამა“; superadmins, the Worker's `/lado` via `askLado` in `damkhmare/ask.ts`) sends the day's calendar text, tone, rank,
  the steps and the offered chants (the service's lists, `OFFER`) and keeps the ids it returns as that day's order (+ its note).
  Rules `utils/dayPlanRules.ts` + `tests/dayPlan.test.ts`. No rules change (a member writes their own record).

- **A week served by its typikon (2026-12-03**, the user: „მოკლეს დღის მსახურება გამართე იდეალურად … ჩემი ჩაგდებული დოკუმენტის მიხედვით“, answer
  „ეს კვირა ფაილით“): `data/weekTypikon.ts` = №685 (17–23 Nov old style = 30 Nov – 6 Dec 2026), each day's rank and each service's steps as the
  PDF sets them; `utils/weekTypikon.ts` `applyWeekTypikon` lays them over the rules' services (`buildServices` = it over `buildByRules`):
  a step with `k` borrows the app step's texts (kanons, fixed texts, sedalens; not its troparia or readings), „=…“ keeps an app step,
  `rd` = readings in the calendar's form (`parseReadings`), `h` = grey detail lines (shown with `whitespace-pre-line`); the priest's
  steps stay after the step they followed; `guessRank` takes the week's rank. The page's tabs and headings follow the PDF too (`layout` in utils/weekTypikon.ts: „საღამოს მსახურება“ IX ჟამი · მწუხრის ჟამი · სერობის
  ჟამი, „დილის მსახურება“ შუაღამის ჟამი · ცისკრის ჟამი · I ჟამი, „დღის მსახურება“ III · VI ჟამი · ლიტურგია; a vigil day: „საღამოს“ = IX ჟამი ·
  მცირე მწუხრი, „ღამისთევის მსახურება“ = დიდი მწუხრი · დიდი ცისკარი · I ჟამი; the hours' tab joins the day's) — `Service.tab` names a tab,
  `Step.head` is a heading (no number, nothing to open; both looks draw it). Test `tests/weekTypikon.test.ts`. Other days still
  follow the rules — the gaps the PDF showed (two saints' service, Wednesday's rank, the second saint's readings) are not fixed there.
