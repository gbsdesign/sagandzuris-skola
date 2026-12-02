# საგანძურის სკოლა — Claude-ის სამუშაო ჩანაწერი

> ეს ფაილი Claude-სთვისაა: ყოველ ახალ სესიაში (კომპიუტერზეც და ღრუბელშიც) ის ავტომატურად კითხულობს,
> რომ იცოდეს პროექტის წესები და აქამდე გაკეთებული საქმე. ქვემოთ ტექსტი ინგლისურადაა, რადგან ასე უფრო ზუსტია.
> შეცვლა თავისუფლად შეიძლება.

## How to work with this user (most important)

- **Talk simply and briefly (the user's rule, 2026-11-05: „მარტივად მელაპარაკე … არ დამღალო“).** Short, plain Georgian
  sentences; no technical words (file, code, script, function, branch, JSON…) — say what changes for the user, not how it
  is done. Progress notes = one or two lines; no long lists, tables or explanations unless the user asks. Few, short questions.
- **Write every message in Georgian**, including short progress notes deep inside long technical tasks.
  The user is a beginner: before acting, say in Georgian what you are about to do; after each step, say what
  was done ("✅ …"). Say which stage you are at on long tasks. No long silent tool chains.
- **The word is „კანონი“ — never „კათიზმა“ (the user's rule, 2026-11-19: „სადაც ნახავ სიტყვა კათიზმას სინამდვილეში ესაა სიტყვა
  კანონი“).** A part of the Psalter is „კანონი“ („დავითნის კანონი 18“, „20 კანონი“) in every text a person reads: the app, the
  news, the course, the games' questions — and your own messages to the user. Where it could be taken for the matins canon, write
  „დავითნის კანონი“. Only the search's hidden words keep the other word (`searchIndex.ts` keys, `mkitkhe.ts` keys: someone who
  types it must still find the kanon); the saints' lives' „კათისმის მონასტერი“ is a place's name. The books (`public/wignebi`)
  say „კანონი“ themselves.
- **Names only in Georgian letters (the user's rule, 2026-11-22: „მინდა რომ მხოლოდ ქართულად ეწეროს ყველგან“).** A member's
  name shown anywhere goes through `kaName()` (`src/utils/georgianName.ts`), which spells Latin (Google) names in Georgian
  letters. The reading hooks (`useClasses`, `useDirectChat`, `useClassChat`, `directory.shownName`) already do it; any new place
  that shows `user.displayName` or a stored name wraps it in `kaName()`.
- **The games are frozen (the user's rule, 2026-11-20: „თამაშებს არ შეეხო … თამაშებს არ ვავითარებთ სანამ არ გეტყვი მე“).** Don't
  develop, restyle or fix anything in the games — the hub, any game's page, rooms, print kits, their data — until the user says
  so himself. A flaw seen there is only written down for him. (A change elsewhere that would break a game must still keep it working.)
- **Don't widen scope.** Change only what was asked (one chant means one chant). Ask before deleting or moving files.
- **Ask before starting.** Before any task — and before each stage of a long one — ask the open questions first
  (one short round, recommended option first), even when the user says „აბა შენ იცი“.
- **Ask which files before heavy processing** when a request names files vaguely — the user was once charged
  for scanning the wrong books.
- **Visual quality matters**: this is a school app shown to students. Think the design through for a 390px phone. Rough
  visuals get rejected.
- **No preview pictures — build it straight into the app (the user's rule, 2026-11-22: „ამას რომ აწყობ … ხარჯავ უფრო მეტ დროს
  და ფულს, პირდაპირ აპში ააწყე … არ მინდა ჩვენება“).** Don't draw screenshots, mock pages or preview images of a change (no
  headless-browser shots, no sample HTML) and don't send them to the user — make the change in the app, run only the needed
  checks, merge, and say in one line what changed. Only when the user himself asks to see a picture or a prototype.
- **Roomy UI**: comfortable controls (play ~44–48px, icon buttons 36px); fit phones by wrapping, never by shrinking.
- **Never auto-scroll** a player to the playing line. No octave-leap checks in note audits.
- Never put the user's email in request headers/URLs (e.g. API User-Agent).
- **Only the steps the task needs.** Don't hand the user optional extra steps — „to be safe“ detours such as re-making a key
  they showed in a screenshot, extra settings, hardening. Only when something is actually broken or they ask.
  (The user's rule, 2026-10-28: „ეგეთ რამეებს ნუ მტენი“.)
- **Ready → merge it yourself, then say it in red.** When a chat's work is finished and its PR is ready (local checks
  pass, GitHub checks green, no conflict), merge it right away — PRs that change `firestore.rules` too — and end the reply
  with „🔴 **შეერთდა** — PR #N“ (Markdown has no red text, so the red circle + bold). Never write „შესაერთებელია“ and wait;
  only if merging is impossible (red check, conflict) say why. **A red check that main itself already fails** (the same tests
  red on main's own last state — e.g. after the daily books' or calendar's automatic update) is not this PR's: merge anyway and
  say it in one line (the user, 2026-11-21: „ჩაიწერე წესებში რომ ავტომატურად შეაერთო და მომწერო წითლად რომ შეერთდა“). (The user's rule, 2026-10-27, widened 2026-10-28; repeated
  2026-11-21: „ჩაწერე წესებში რო სუ შეაერთო“ — this is his standing permission to merge every finished PR; in a cloud session
  merge with `gh api -X PUT repos/gbsdesign/sagandzuris-skola/pulls/<N>/merge -f merge_method=squash`.)

## Saving tokens (the user pays for every session)

- **Never read these files whole** — search them (Grep) or read a small line range:

  | File | Size | What |
  |---|---|---|
  | `src/data/calendar/2026.json`, `2027.json` | ~900 KB each | church calendar, one line per day (2027 computed — see `src/data/CLAUDE.md`) |
  | `scripts/calendar-gen/az.json` | 596 KB | azbyka's readings 2026–2028 for the calendar generator |
  | `src/data/ancestorsBioTexts.ts` | 370 KB | ancestors' biographies |
  | `src/data/mtkmeliData.ts` | 93 KB | authors and works (full texts: `public/mtkmeli/<id>.json`) |
  | `src/data/library/saintLives.json` | 292 KB | saint lives index |
  | `src/data/library/dzveliAgtqma.json` | 126 KB | Sacred History book |
  | `src/data/chantMediaRegistry.ts` | 65 KB | recordings; the binding map `VARIANT_MEDIA` is near line 1320 |
  | `src/data/sitqvaWords.ts` | 195 KB | word bank of „დღის სიტყვა“ — made by `node scripts/build-sitqva-words.mjs`, never edit by hand |
  | `src/data/lyricsPool.ts` | 75 KB | folk songs' words line by line for „გააგრძელე!“ — made by `node scripts/build-lyrics-pool.mjs`, never edit by hand |
  | `public/notes/**`, `public/lives/**`, `public/prayers/**`, `public/bible/**`, `public/mtkmeli/**` | thousands of JSON files | content data |
  | `src/assets/images/*.jpg` | ~900 KB each | images — never open |

- Folder notes load only when you work there: `src/data/CLAUDE.md` (chant books, ids, recordings,
  calendar), `src/pages/notes/CLAUDE.md` (notes page, church mode, liturgy program).
- Repeated jobs have skills — use them instead of re-deriving the steps: `/add-recording`, `/publish`,
  `/phone-check`, `/update-calendar` (in `.claude/skills/`).
- A hook (`.claude/hooks/guard-big-read.mjs`) refuses whole-file Reads of text files over 200 KB — use Grep
  or offset/limit; don't try to work around it.
- Keep command output small: `npm run build 2>&1 | tail -20`, `git diff --stat` before a full diff,
  `git log --oneline -5`. Don't print whole JSON files.
- **Work split (the user asked for it, 2026-10-21):** Opus stays the main worker — plans, decides, reviews, does
  design, `firestore.rules`, publishing and anything hard to undo. Hand off only clearly specified routine work:
  `helper` (Haiku) = one small edit or lookup; `worker` (Sonnet) = a bigger mechanical job (many similar edits, data
  moves, a wide search). Each brief names the files + line ranges, the exact change and what not to touch (agents start
  cold — a vague brief costs more than doing it). Small fixes: do them directly. Review every result (`git diff`);
  if fixing it would cost more than redoing, revert and do it yourself. Say in one Georgian line who does what.
  A kind of job an agent fails twice → stop delegating it and note it here: —
- No other subagents/workflows unless the user asks.
- Progress notes in Georgian should be one or two short lines; save detail for the final summary.
- Don't re-read a file you just edited, and don't re-run a check that already passed.
- **Only the checks a change needs (the user's rule, 2026-10-28: „მხოლოდ აუცილებელი ტესტები, არ ქნას უაზროდ“; tightened
  the same night: „ემულატორები დაივიწყე“).** Run the tests of the files you changed (`npx tsx --test tests/<name>.test.ts`),
  `npm run typecheck`, and `npm run build` once before the PR — nothing else. **No Firebase emulators at all**: no local
  emulator runs, no seeded made-up data, no emulator screenshots, no local rules test — the GitHub workflow tests
  `firestore.rules` on the PR by itself. No extra review agents or repeated runs „just in case“.
- The user's task template is `docs/დავალების-შაბლონი.md`. If a request is unclear, ask one short
  question instead of exploring the whole codebase.

## Several computers, one GitHub

- The user works on several computers, with the project in a different folder on each. GitHub `main` is the one thing
  they share: never copy project files between folders or computers, and never make a second copy on one computer.
- Work only in the folder this session was opened in (the one holding this file). If the session starts outside the
  project (e.g. the user's home folder), ask which folder before touching any file.
- At session start a hook (`.claude/hooks/session-git-check.mjs`) reports the folder and how far this copy is behind
  or ahead of GitHub. Behind → tell the user and `git pull` (with their OK) before editing. When a piece of work is
  done, remind the user it reaches the other computers only after `/publish`.

## Cloud sessions

- A cloud session sees only what is pushed to GitHub. Local-only things are NOT available there: the user's
  `Downloads` folder (PDF chant books, recordings, drawings), OMR scripts in old session scratchpads, Google Drive files.
- Work on a branch and open a pull request. **Merging into `main` publishes the live site within minutes**
  (Cloudflare Pages), so tell the user clearly what a PR changes before they merge.
- Firestore rules: `.github/workflows/firestore-rules.yml` runs `tests/firestore-rules.test.mjs` in the emulator on PRs and
  publishes `firestore.rules` when it reaches main (secret `FIREBASE_SERVICE_ACCOUNT`; added 2026-10-27). Until that secret
  exists, the user publishes them by hand in the Firebase console. The reminders Worker is published by
  `.github/workflows/reminders-worker.yml` when `worker/reminders/**` reaches main (or by „Run workflow“; secret
  `CLOUDFLARE_API_TOKEN`, added 2026-10-28 — without it the run only warns). The notes Worker (`worker/notes`, R2) is
  published by `.github/workflows/notes-r2.yml` (same token; it already holds R2 · Edit). The audio Worker
  (`worker/wrangler.toml`) is still deployed from the user's PC with wrangler.

## Project basics

- React + TypeScript + Vite + Tailwind v4, Firebase (Auth + Firestore), PWA (Workbox in `vite.config.ts`).
  **Updates (2026-11-06):** `skipWaiting` + `clientsClaim` are written out in `vite.config.ts` — the plugin sets them only for
  `injectRegister: 'auto'`; with the old `'inline'` a new version waited forever in the Android app (TWA) and the user had to
  clear the app's storage to see news. **Since 2026-11-07** (the user: „ყველა სიახლე მაქსიმალურად მალე ყველასთვის“, then
  „სწრაფად განახლდეს ყველასთან … გახსნილი დაიხუროს და გაიხსნას“) it all lives in `src/utils/appUpdate.ts` (`startAppUpdates`
  from `main.tsx`) + `public/prayer-notify-sw.js`: **pages come from the site first** (the worker's own fetch listener, loaded
  before Workbox's routes, `stopImmediatePropagation`; 3 s, then the precache's `/index.html`; `NOT_PAGES` = the old denylist), so
  every opening shows the newest version. `/sw.js` registered with `updateViaCache: 'none'` and fetched `no-cache` (the domain gives
  `.js` a 4-hour browser cache); a check on opening, on coming back and every 2 min on screen (the owner every minute —
  `setUpdateCheckEvery` in AuthContext), and with the app closed on every push and Chrome's periodic sync `sg-update`
  (`askForUpdate`). A newer version = the live `/sw.js` no longer lists this page's `assets/index-*.js` (`liveHasMe`): the page
  restarts at once, on screen and on notes too (if the worker in charge gives pages from the site — it answers `sg-fresh?`; once a
  version per tab, `sg-left-version`), or when the new worker takes over (`controllerchange`). It waits only while `busy`:
  `holdUpdates` — church mode (NotesContext), a call (callSession `set`), the synth (ChantSynth play/pause), the microphone
  (`voiceRecorder`, `singCapture`, + `holdUpdatesFor` a minute after for the take) —, a recording sounding, typed words, or a touch in
  the last 3 s; then it restarts the moment that ends (a 2 s poll). A lazy part the site no longer has (`vite:preloadError`) restarts
  too. Keep these when touching them.
  An old browser (no oklch / color-mix / `CSS.registerProperty` — Tailwind v4's floor) gets a plain note with an update button
  from an old-style inline script in `index.html` (✕ = a week, `sg-old-browser`).
- `npm run dev` (Vite, port 5173), `npm run typecheck`, `npm run build` (`tsc && vite build`).
- GitHub `gbsdesign/sagandzuris-skola`, branch `main` → https://sagandzuris-skola.pages.dev (auto-deploy on push).
- Firebase project `psalms-reading-group-ge-dev`. Security rules live in `firestore.rules`.
- No URL router: pages are switched by `NavigationContext` (history.state `sgNav`, `sgDepth`, …).
  Notes pages use `NotesContext` (`?c=&v=`, `?p=`), saint lives use their own `sgLife` history entry.
  The region open on the songs/მთქმელი map (or an open instrument) is `sgNav.mapItem` (`openMapItem`), so the
  one top-bar „უკან“ first returns to the map. **Every map's small locator** in a region's head takes a tap since 2026-11-08
  (the user: „კი, პატარაზეც“): `RegionLocator onPick` (another region opens in place — `openMapItem(id, true)`, so „უკან“ still
  goes straight to the map; Tbilisi gets a pale dot of its own) — songs, მთქმელი, videos, instruments, churches. The big
  `RegionPuzzleMap` lifts a piece only for a mouse (a finger's lift moved the piece under it and a tap near its edge missed).
- **`overscroll-contain` only on a box that really scrolls** (has a height). Since Chrome 144 a box with `overflow-y-auto` +
  `overscroll-contain` that has nothing to scroll still swallows the finger, so the page under it stops scrolling — the messages
  page's list „got stuck“ on phones this way (2026-11-08; now `lg:overflow-y-auto lg:overscroll-contain`, on a phone the page
  scrolls). That page's title is „წერილები“ like the header's 💬 (the 🔔 is „შეტყობინებები“); chats nobody wrote in yet sort
  under the ones with messages; the superadmin's „ყველა ჩათი“ is only the 👁 under 380 px.
  **The list's five ideas (the same night, the user: „ყველა იდეა გააკეთე“)**: the class chips became one pill „ყველა კლასი ▾“
  (`ClassPicker` in `pages/messages/ListParts.tsx`: a kit `Sheet` of the classes with their unread chats, ✕ back to all); an unread
  chat shows how many wait (`NewCount`; `hooks/useUnreadCounts.ts` — one `getCountFromServer` of `messages` after my read time per
  unread chat and newest message, kept for the visit; a dot until counted or offline); my last message in a private chat shows ✓ /
  green ✓✓ (`Tick`, `seenByOther`; `lastIsMine`, `readSince` in useDirectChat); a long press or a right click opens `ChatMenu`
  (თავში მიმაგრება · წაკითხულად · სიიდან დამალვა), a swipe left hides (with „გაუქმება“), right marks read (unread only) — the
  shared `components/ui/SwipeRow.tsx` (two sides; the 🔔 list uses it too); `hooks/useChatListPrefs.ts`: `students.chatPins`
  (≤ 5, newest pin on top) and `students.chatHidden` {id: newest message ms} — a newer message brings it back, a search finds it,
  the fold „დამალული ჩათები · N“ at the list's end; opening a hidden chat unhides it; a one-time tip `ListTip` (`sg-chats-tip`).
- Fixed/full-screen UI must respect `env(safe-area-inset-*)` (`viewport-fit=cover` is on); helpers
  `.safe-x`, `.safe-top`, `.safe-bottom`, `.safe-bleed` in `index.css`.
- **Kit rules (redesign stage 1, 2026-10-25)** — `components/ui/kit.tsx`: every inner page has the one `PageBar`
  (44px round ←, title left, 36px round 📌/✎ right; the router gives most pages theirs; full-screen windows with their own
  sticky bar use the same `BackBtn` and show the title only once the big one scrolls away, `useScrolledAway`); asking before deleting
  goes through `askConfirm` (shown by `ConfirmHost` in `App.tsx`), never `window.confirm`; new text ≥12px, nothing
  below 11px anywhere; one paper background for every page in `App.tsx`. Signing out lives only at the profile's
  bottom (`views/ProfileActions.tsx`); the admin panel opens only from the profile's wine row (`views/AdminEntry.tsx`,
  no header shield since 2026-10-27), and the profile's details are three folds with „შენახვა“ shown only while changed; the home's
  day card (today's saints + the reviews due, 2026-10-31) was taken off at the user's wish on 2026-11-06 („მოხსენი, ეს არ უნდა“) —
  don't bring it back unasked (`TodaySaintsCard`, `home/LearnDue.tsx` stay unused); on the home vine „აბიტურიენტს“ hangs as a tab
  under „გალობა“'s left side (one swaying group in `GrapeNav`, 2026-11-06; საკრავები/მთქმელი moved down a little on phones); in
  the header the 🔍 sits in the top row on every phone (under sm).
  **Header since 2026-11-06** (`layout/Header.tsx`; the user: „ბიბლიოთეკა აიტანე მაღლა სერჩის წინ … მრგვალად, ბიბლიოთეკის ადგილზე
  იხსნებოდეს ლოცვანი, დავალების ღილაკიც მაღლა … ლოგოს მარჯვნივ და აქვე შეტყობინებების ღილაკი … ჩამოსაშლელი“): [logo] [🔔] … (the 📋 left on 2026-11-08 — see „Tasks, chests and habits“)
  [📚] [🔍] [💬 „წერილები“] [👤] (the ☁ went 2026-11-08 — see „Offline“ below); the chips row = საგანძურის გზა · კლასი · ლოცვანი (opens `biblioteka` on `prayers` in one
  step; with several classes one „კლასი ▾“ drops `ClassesPanel` — a chip a class overflowed phones and pushed the page sideways,
  2026-11-07; the three chips need ~362 px at 380 px wide, so keep any new chip as narrow); 📚 and 🔍 move beside the chips from sm up. 📋 and 🔔 drop their list under the header (one at a time, a dim backdrop
  closes it, going anywhere closes it). **🔔** (`layout/Bell.tsx`, `hooks/useNotices.ts`): app news (`data/appNews.ts` — **add a
  plain line there whenever members will notice a change**; since 2026-11-22 the bell gathers a day's lines into ONE summary at
  21:00 Tbilisi, each line's `title` a bullet — `utils/newsDigest.ts`; the user: „წარამარა კი არ გაიგზავნოს … ყოველ საღამოს
  დაჯამდეს … მოკლედ და ლაკონურად“ — so keep titles short and self-explaining), an admin's notice for everyone (`announcements/{id}`, written from
  the list's „ყველას მიწერა“, taken back with 🗑; rules: admins create/delete, the signed-in read), a teacher's / the
  administration's private message to me — since the same day every private message to me, a classmate's too —, a teacher's
  or admin's message in my class chats (the newest 25 of each, ≤ 3 shown) and a teacher's card for me (`pins`, `to == me`); last
  30 days, news always. Its number = what came since I last opened it (`students.bellSeenAt` ms + the device's `sg-bell-seen`).
  The list (the user's pick, 2026-11-06): „ახალი“ (since the last look: white cards, a red dot) and „ადრე“; a row swiped aside
  (`SwipeRow`) is hidden for me on every device — `students.bellHidden` (ids, ≤ 200; a private chat's id carries its last
  message's time), the device's `sg-bell-hidden` for guests — with the kit's „გაუქმება“. An admin's notice also goes to the
  phones: `notifyAnnouncement` → the reminders Worker's `/announce { token, id }` (the writer's own fresh notice, staff only,
  once — meta `announce:<id>`; every device with `subs.chat`), kind `notice`, a tap opens `/?open=bell` → `requestOpen('bell')`.
  **„რჩეული“ prayers** (2026-11-06, `components/prayers/FavPrayers.tsx`): ☆ beside 📌 on a prayer page's bar (`FavButton`), the
  chosen ones at the top of ლოცვანი (`FavPrayers` in `PrayersTab`, ★ takes one off with „გაუქმება“); `students.favPrayers` (≤ 40),
  the device's `sg-fav-prayers` for guests. **My psalter kanon on top** (2026-11-09): `useMyKanons` in FavPrayers — a member of a class's psalter group sees
  this cycle's kanon as its own row („ჩემი კანონი · group“, no ★, not again among the starred). „წავიკითხე“ ticks the habit of the
  member's own list (`myHabitOfPrayer`: a linked prayer, else a book button holding it, else the school's; evening → habit_15).
  The bar's „უკან“ checks 450 ms later that history stepped back; if not (or onto the same page, no overlay key) it goes up in
  place (`goUp`; a prayer with nothing remembered → ლოცვანი; the return stack keeps `item` = the mapItem). Since the evening of 2026-11-06 (the user: „დახვეწე, თვალისთვის მარტივი გახადე“) the
  ★ sits inside the pill (no chevron), and the book (`PrayerBook` in `views/HabitPrayerMenu.tsx`) is three groups with small
  headings — `BOOK_GROUPS`: ყოველდღიური · წმინდა წერილი · განსაკუთრებული დღეებისთვის —, each pill's icon in a soft round.
  **Profile the same evening**: small headings „ჩემი“ · „პარამეტრები“ · „ჩემი მონაცემები“ (`ProfileCaption` in `AppRouter`),
  „ჩემი სამოსი“ as a card row like the others (`ChemiSamosi row`: tile + name + how far the chokha is + ▾; the path page keeps
  the round button), „ჩემი ღილაკები“ two a row on the profile with a line „მთავარ გვერდზე, ვაზის ქვეშ · N / 30“ (the home shelf
  keeps `SHELF_GRID`). **Later that evening (the user's picks 2 · 3 · 4):** „ღამის ფურცელი“ — 🌙 beside ხუცური on the prayer
  page's bar (`ReadingToolbar night/onNight`, `PrayerPage` keeps it in `sg-prayer-night`): the text card gets class `sg-night`
  and index.css turns it dark with gold headings; the favourites' ✎ shows ▲ ▼ in place of the ★ (`useFavPrayers().move`); a
  search field over the book (`components/prayers/PrayerSearch.tsx`, `searchPrayers` over every prayer, akathist, kanon, hour and
  Bible chapter — „ფს 50“ → its kanon, „მათე 5“ → the chapter; while typed, the favourites and the book step aside).
  **Night over the whole screen** (PR #183, the user: „მინდა მთლიანად ვრცელდებოდეს“): `PrayerPage` puts `sg-night-page` on `<html>`
  while 🌙 is on; index.css darkens the paper (`.sg-paper` on App's wrapper), header and every light card/text colour under it.
  **Profile the same evening (ideas 5–8)**: `app/MyMonthStrip.tsx` under the head (this month: active days, habit ticks, phrases
  practised — from `deedsOf`), `app/MyClassCard.tsx` under „ჩემი“ (a row a class, `nextLessonLine` „ხვალ 18:00“, opens the class),
  `app/RemindersCard.tsx` under „პარამეტრები“ (one window: prayer hours, timed habits, the review's time — the same stores the
  habits' ✎ and the prayer page use). **Own photo**: a tap on the profile's photo (`views/PhotoCrop.tsx` `PhotoButton` + the crop
  window: drag, slider or two fingers) keeps a ≤192 px JPEG data URL in `students.photo` and a 96 px one in `directory.photoURL`
  (`hooks/useMyPhoto.ts` `saveMyPhoto`; sign-in in `AuthContext` no longer covers the directory photo while `students.photo`
  exists); shown on the profile head and the header (`useShownPhoto`). Class member lists, chats and psalter groups keep the
  account's photo (copied at joining; a member may not rewrite the class) — no rules change.

## Offline (2026-11-08)

- The header's ☁ and the page „ოფლაინ რეჟიმი“ are gone (the user: „ჩამოტვირთვის ლოგო დავშალოთ … ავტომატურ ნაწილს თავად წერდეს
  ფონში ისე რომ არსად არ ჩანდეს“). Each list has a round 36px ☁ (`components/offline/OfflineButton.tsx` `kind`) that opens its part
  in a kit `Sheet` (`OfflineSheet.tsx`, lazy): `galoba` (on the chant page's bar in place of 📌 — the 📌 is gone there only) = the
  books' pages (+ each book's recordings) and the chants' recordings by service; `simghera`; `abituri`; `library` (the library's
  front room) = the saints' lives + the chant albums. A recordings group unfolds in place (no second window). The automatic packs
  download by themselves (`startOffline` in main.tsx) and are shown nowhere. `pages/OfflinePage.tsx` only sends an old history
  step home.

## Audio and sheet music (details in `src/data/CLAUDE.md`)

- Recordings stay in the user's Google Drive and play through the Worker
  `https://sagandzuri-audio.mr-gabunia.workers.dev/<driveFileId>` (Drive sends no CORS headers).
  Binding is only the explicit `VARIANT_MEDIA` map — use `/add-recording`.
  **Every `<audio>` / `new Audio()` that plays a Worker URL must set `crossOrigin = 'anonymous'`** (as `ChantPlayer` does):
  the Worker answers only requests carrying the site's `Origin`, and a plain media request sends none → 403, silence
  (the „დღის ჰანგი“ bug of 2026-10-28).
- **Recordings go on in the background** and show ▶/⏸ in the phone's pull-down panel (2026-10-30, `utils/mediaControls.ts`):
  `ChantPlayer` sounds through Web Audio, which Android does not count as media, so a silent looping `<audio>` (`keepAlive`)
  plays beside it; the albums' player and a list's quick listen are named with `showInControls`. Nothing pauses on
  `visibilitychange` any more (only a list's synth preview stops), and `main.tsx` does not restart for a new version while
  `recordingSounds()`. `ChantPlayer` keys its audio on the tracks' addresses — callers build `media` afresh each render, and a
  new array used to stop the recording when a song page scrolled. The Drive folders „🎵 გალობა და სიმღერა“ and „ფოლკლორის
  ცენტრი“ must stay „anyone with the link“ (a closed folder = the Worker gets Google's sign-in page → 502, silence).
- Book notes (`public/notes/<book>/`) come from the chant-book PDFs by OMR; the books' OMR scripts are not in the repo —
  only the anthology's (`scripts/omr/`, also in the cloud). Chant tabs ხელდასხმა · ჯვრისწერა · პანაშვიდი (2026-10-29) are
  `data/riteChants.ts`; anthology versions everywhere come from `data/anthologyChants.ts` (East Georgian vols II–IV, X–XI:
  `data/anthologyEastChants.ts`, the western ones from vol. V: `data/anthologyWestChants.ts`; done: all 29 vols). The anthology's notes
  files are not in the repo: Cloudflare R2 bucket `sagandzuri-notes` behind the Worker `worker/notes`
  (https://sagandzuri-notes.mr-gabunia.workers.dev, `utils/notesBase.ts`), uploaded by pushing a branch `notes-upload`
  (`.github/workflows/notes-r2.yml`, steps in `scripts/omr/README.md`) — the site may hold only 20 000 files.
  Many version placements are unreviewed guesses — don't present them as confirmed.

## Main features (all published on main as of 2026-10-06, commit a2b345d)

- **Notes page** (details in `src/pages/notes/CLAUDE.md`): tapping a chant version opens a full notes page
  with synth, recording, church mode and the regent's „დღევანდელი წირვა“ program. The choir reads these
  notes live during the Liturgy: nothing may sound by accident, must work offline.
- **სასწავლო რეჟიმი** (2026-10-27, `components/learn/`): „სწავლა“ beside the zoom on the notes page (`LearnMode`) and
  „სასწავლო რეჟიმი“ on a song's recording (`LearnAudio`, songs without notes). Parts = lines of the book notes (a short
  line joins its neighbour) or ~12 s of a recording (`utils/learn.ts` + test); a part loops, 50/75/100%, my voice alone /
  everyone / everyone but me; singing is checked like the pearls (80% learns it), a recording's part is self-marked
  „ვიცი“. Reviews after 1, 3, 7 days. Progress `students.learning.{piece}` (`hooks/useLearning.ts`; device for guests).
  Takes go to the teacher through the pearls' store (`pearlTakes`, ids `learn~<piece>~<part>`, approval in
  `pearlShine`) — no rules change; teachers hear them in the member's window (`LearnReview`). AI teacher shares the
  pearls' 3 a day.
  Since 2026-10-28: three steps per part (`StepBar`: მოისმინე 50% my voice → ერთად 75% everyone but me → მარტო 100%, sing;
  three loops move on by themselves); a singing mirror (`LearnMirror`: the part's notes as bars, my voice as a line, moved
  into the part's key from my first steady note); a soft band over the notes picture follows the playing beat
  (`markerAt` — since 2026-11-05 on the sounding note's head, gliding on in its last 15%: the books' note places were read
  from the pictures by `scripts/notepos/notepos.py` into each score's `nx` (x per note start) and `ny` (each voice's staff); a
  line not read — 28 of 11 567, mostly songs — falls back to the old guess from note lengths; the anthology on R2 not yet;
  run the script on a book's folder after its notes or pictures change); a recording is split at its quietest
  places between 6 and 16 s (`partsAtBreaths` over `utils/audioEnergy.ts`, falls back to equal parts); a song's words
  beside every part (`wordsForPart`, only roughly — no timings); home line „დღეს გასამეორებელი“ (`home/LearnDue.tsx`,
  opens the piece through `utils/learnOpen.ts`) and one daily phone reminder on the reminders Worker
  (`utils/learnReminder.ts`, id `learn-review`, kept apart from the habits' list in `prayerReminders.ts`).
  A teacher's chant/song assignment (also 2026-10-28): the learning mode notes each piece's part count in
  `students.learnParts.{piece}` (no rules change); `assignedProgress`/`allLearned` (`utils/learn.ts` + test) — a song counts
  by its best-learned recording. Every part learned = the assignment is done (`workDone(…, mine)`; the member sees
  „ნასწავლია“, a teacher's „ჩათვლა“ still shows „ჩათვლილია“; marking on the path still counts for the teacher). A teacher's
  assignment card's „ისწავლა N/M ▾“ unfolds each member's bar (`WhoLearns`, `learn/PartsBar.tsx`); the member's window lists a
  bar per piece (`LearnReview`). The member's „სწავლა“ on an assignment opens the learning mode on the assigned voice
  (`learn/openLearning.ts`: `learnPieceOf`, `useOpenLearning`; `requestLearn(piece, voice)`).
  **One way since 2026-11-05** (the user: „მეორე გვერდის ფუნქციები აქ გადმოიტანე და ერთი კარგი სასწავლო თემა შექმენი“; the
  „მარტივი · სრული“ switch and `LearnFull` are gone; answers „ა ა“): `learn/LearnEasy.tsx`, one big button saying what to do. A
  phrase = small pieces of my voice (`chunksOfPart` in `utils/learn.ts` + test: 3–7 notes; golden on the notes, the rest veiled —
  `PartPicture span`; heard once, sung back, 70% passes) → „ერთად“ (two voices or more; practice, not checked: my first note + two
  soft taps at the phrase's pace — `countIn` in chantSynth —, then the phrase goes round with a 1.5 s breath — `ChantSynth.loopGap`,
  the place stays at the start meanwhile —, three rounds → „მარტო“ with a haptic and a 3 s line) → „მარტო“ (the whole phrase sung,
  80% learns it — `students.learning`). After singing my notes turn green / red on the picture (`PartPicture marks` over the staff of
  `score.ny`; `melodyGroups` maps a hit to its notes; lines not read show the old dots); „დეტალურად“ unfolds the mirror
  (`LearnMirror`); hear myself, AI teacher, send to the teacher. A learned phrase (a review) opens on „მარტო“; all learned → „ყველა
  ფრაზა ერთად“ (`current` 'all': „ერთად“ + „მარტო“ over the phrases learned from the first, practice only). „მორგება“: სისწრაფე
  50/75/100 (`sg-learn-speed`, the old `sg-learn-slow` read once; the „ნელა“ chip is the same setting), რა ისმის — ჩემი ხმა · ჩემი
  ხმა წინ (the others at 35%, `setVolume`) · ყველა · ჩემ გარეშე, set anew by each step —, ტონი −7…+7 (`sg-learn-tone`, the cue note
  too — `useSinging transpose`), ყურსასმენი (`sg-learn-phones`: me left, the others right, only on ყველა / ჩემი ხმა წინ). Songs'
  `LearnAudio` keeps its three steps, with the same breath between rounds and the 3 s line when a step moves on. The singing engine
  is the hook `useSinging` (LearnShared); the voice picker `VoiceChoice` names the three voices (მთქმელი · მოძახილი · ბანი).
  **Clearer screen (2026-11-07, stage 1 of the plan https://claude.ai/artifact/QPKSZiwP5MWiy8JpGBZGut):** the step row says „ნაბიჯი N / M“
  with › between the pills and the open piece named („ნაწყვეტი 2“); a legend under the phrase dots names only the states the chant
  has (`DOT_LEGEND`); `ReviewReminder` is one folded row (the hour or „გამორთულია“, the switch and hours inside).
  **Notes (stage 2, the same night; the user's pick „ოდნავ მკრთალად“):** `PartPicture focus` veils the other voices' staves (`otherBands`
  over `score.ny`: a voice's band = a little above its staff to a little above the next one's, so its words go with it; lines not
  read stay plain). A tap on the picture or its ⤢ opens `BigNotes` (LearnEasy): the lines across the screen, the same `say` and main
  button, its own history step `sgLearnBig` inside the frame's `sgLearn`; an upright phone (`UPRIGHT`) halves each line
  (`PartPicture split`, `cutOf` = between the two notes nearest the middle, from `score.nx`), on its side the words and button stand beside.
- **კლასის სტუდია** (2026-10-29, `components/studio/ClassStudio.tsx`): a program chant with book notes gets „სტუდია“ in its
  window (`ItemSheet` in `classes/ClassProgram.tsx`). One window `Studio` since 2026-11-05: a member records; a teacher gets two
  tabs „კლასის ჩანაწერები“ (none yet → three steps, „კლასს ვთხოვ“ = a line in the class chat) and „ჩემი ხმა“. A member sings their voice over the synth (their own voice muted) and the
  take, cut by the output lag, goes to the pearls' store as `studio~<vid>` (no rules change). The class's teacher ticks whose
  takes go in, hears them together and „კლასის ჩატში“ sends one mixed MP3 (made in the browser) as a voice message.
- **Song albums** (2026-10-29; chants later): 329 albums from Drive „ფოლკლორის ცენტრი“ under the songs map („ალბომები“),
  3 534 sure takes in their songs; each album opened per member by admins — 🎧 / ⬇ apart (`data/albumAccess.ts`). **Since
  2026-12-02** (the user: „ალბომები გამოაჩინე ღილაკით რომ შემეძლოს ჩართვა გამორთვა“; his picks: both a main switch and one per
  album, listening and saving together) ⚙ „სკოლა → ალბომები“ has the main switch „ყველა ალბომი ყველა წევრს“
  (`settings/albumAccess.every`) and each album's row is a switch (on = 🎧 + ⬇, off = hidden); a member's own list works the
  same way. Its „სხვა“
  folder (same day): two albums under the მთქმელი map and „მელექსეები“ in a region (`maps/Reciters.tsx`), an instrument with
  recordings opens a window (`views/SakravebiView.tsx`); details in `src/data/CLAUDE.md`.
- **Folk songs map** (`data/songsData.ts`, `components/maps/GeorgiaMap.tsx`; on top of the map, for everyone, the Folklore
  Centre's banner `CentreBanner` — its logo + „ფოლკლორის ცენტრის ჩანაწერები“, 2026-11-05; logo `assets/images/folk-centre-logo.png`
  cut from the user's screenshot). **Instruments live on this page since 2026-11-08** (the user: „სიმღერებს დააწერე სიმღერები და
  საკრავები … საკრავების ღილაკი წაშალე მთავარიდან“, answer „ორი ჩანართი ზემოთ“): tabs „სიმღერები · საკრავები“ on top (since the evening of 2026-11-08: the Centre's banner is one small line shown only on
  the songs' tab, the 📌 on this page's bar is a round 🔍 that unfolds the songs' search — `maps/songSearch.tsx`)
  (`SongsTab`, kept for the visit in `sg-songs-tab`; shown while `section('sakravebi')` is open, or locked — a guest gets the sign-in
  prompt), the instruments' tab = `SakravebiView`; the old page `sakravebi` (home buttons, search, the path, old history steps) renders
  the same page on that tab (`startTab`). **The instruments' tab is a map too since 2026-11-08** (the user: „საკრავებშიც … რუკის
  პრინციპი“, answer „რუკა + სია ქვემოთ“): `SakravebiView` = `RegionPuzzleMap` (a region = `mapItem` „i:<region>“, its instruments with
  their local name where it differs — `here`) then „ყველა საკრავი“ (a card a row on phones, `where` under the name). Each instrument's
  `regions` in `data/instrumentsData.ts` (`instrumentsIn`) were checked in polyphony.ge (by instrument and by province) + ka.wikipedia /
  geofolk.ge; Tusheti counts as კახეთი, Khevsureti/Pshavi/Khevi/Mtiuleti as მცხეთა-მთიანეთი, „rarely“ places left out. The vine has no „საკრავები“ label: „სიმღერები\nდა საკრავები“ (`wide`, two set lines; only
  „სიმღერები“ when the instruments are hidden from the person), and on phones ეკლესია-მონასტრები and მთქმელი stepped
  down / aside to make room. And the **მთქმელი authors map**
  (`data/mtkmeliData.ts`, `MtkmeliMap.tsx`, shared `RegionPuzzleMap.tsx`). Full texts only for authors who
  died before 1956; others get title + description + wiki link.
- **„ხალხური“ (2026-11-09**, the user: „სიმღერა საკრავებს გადაარქვი და დააწერე ხალხური … მთქმელის ინტეგრაცია … ვიდეოები …
  კუთხეებში … mp3 ჩამოტვირთვა და ოფლაინ პატარა ღილაკი“, answers „მთქმელი მთავარზე ჯერ დარჩეს · ჩანართში მთქმელი · ჩვენი ჩანაწერიდან ·
  მონასტრები ეკლესია-მონასტრებში, ეთნოფორის ჩანართი“): page `simghera` (and the old `sakravebi` → „ყველა საკრავი“) is titled
  „ხალხური“, the vine's label too. **2026-11-09** (the user: „ფოლკლორის ცენტრის ჩანაწერები მოხსენი … სიმღერების ჩანართში … რაოდენობები მოხსენი … ალბომები
  ბიბლიოთეკაში ჩამოსაშლელად“): the big map has the region's tabs too (`MapByTab`: სიმღერა · საკრავი · მთქმელი · ეთნოფორი,
  `sg-khalkhuri-tab`; the counts and the extra cards follow the tab — „ეთნოფორი“ adds ლაზეთი, its „უცხოეთში ჩაწერილი“ is one folded row under
  the map (`AbroadFold`, films open as `abroad~e/<id>`); „დასაზუსტებელი“ has no card any more —, an empty region's card is
  pale, a tap opens the region on that tab; **the map is `RegionPuzzleMap rich`** (the user, 2026-11-09 night: „ციფრები რუკაზე … თითის
  დაჭერისას სახელი … გაადიდე, ჩარჩო მოხსენი … კუთხეები ჩამოსაშლელი“): no frame, every region's name on the map — the short `regionCode` on phones, the full name (two lines at a space or hyphen)
  from sm — with a count pill under it (`LABEL_NUDGE` steps Guria's and Adjara's apart; Tbilisi keeps only its pill), a tap (the user's
  later pick, 2026-11-09 01:18: „დააჭერ — იხსნიდეს … მანამდე 2 წამი დიდდებოდეს … შუქმა შემოურბინოს“) draws the region again on top,
  grown (`.sg-map-go`: 1 → 1.7 → 1.6× with an overshoot, a deep drop shadow `#puzzle-piece-lift`, a breathing gold glow
  `#puzzle-glow` / `.sg-map-glow` behind it and a white sheen `#puzzle-sheen` over it; the svg is `overflow="visible"` and the grown piece slides a little toward the map's
  centre — `--sg-go-dx/dy` = 30 % / 20 % of its distance from it — so a border region stays on the screen) with its full name and count, a bright dash running once round its border (`.sg-map-run`, `pathLength` 100, 0.9 s), the
  rest dimmed to 0.28, and opens it after `GO_MS` 1.3 s (the user, 2026-11-09 01:36: „უფრო დიდად … ელვის ზოლის კრუგი 1 … ჯამში 1.3 წამი“; reduced motion: at once); no name pill under the map; the
  cards fold behind one round ▾; the rows „ყველა საკრავი“ and „სრული გადაცემები“ are gone (`MoreRows` removed; the old items
  `all-i` / `ep` still open); the region keeps its own tabs; „საკრავი“ has the same map since the same night (the user: „საკრავებზეც ესე ქენი“) with „ყველა საკრავი“
  folded under it (`InstrumentsFold` → `SakravebiView listOnly bare`, each instrument's regions named under it)); `CentreBanner` over the map only on „სიმღერა“; the map's cards show
  the name and the count compactly; the Centre's song albums left the map — the library's shelf folds them under „ჩანაწერები“
  (`library/FolkAlbums.tsx`, `CentreAlbums bare onOpen`), an album = the library's `falbum:<id>` (`SongAlbumPage` + `SongPage`); an old
  „album:<id>“ step still opens on the songs page. `GeorgiaMap` = one songs map (no top tabs); a region (`KhalkhuriRegion`) has horizontal tabs
  სიმღერა · საკრავი · მთქმელი · ეთნოფორი (`Tabs stack cols={n}`; a closed or empty one hidden, a locked one asks to sign in) —
  `mapItem` „<region>“, „<region>~i|~m|~e“, a film „/<yt id>“, an old „i:<region>“ still opens. Under the map rows (`MoreRows`):
  „ყველა საკრავი“ (`all-i`), „ეთნოფორი“'s full episodes (`ep`), „უცხოეთში ჩაწერილი“ (`abroad~e`), then the Centre's albums. Parts
  reused bare: `RegionPlaylist bare`, `SakravebiView bare|listOnly`, `MtkmeliRegion bare` + `useMtkmeliCount` (MtkmeliMap),
  `EtnoRegionFilms` / `EtnoEpisodes` (VideosPage, lazy). A song's recording row has ⬇ MP3 + ☁ offline (`maps/TakeTools.tsx`: the
  player's IDB store, ⬇ only where the player allows). The monasteries' TV reports moved to „ეკლესია-მონასტრები“: a region's tabs
  „ტაძრები · ვიდეოები“ (`v:<region>[/<yt>]`, `MonasteryFilms` lazy), „უცხოეთის მონასტრები“ under the map (`v:abroad`); a church
  window's film opens there. „მთქმელი“'s videos tab now holds only films and St Paisios (the map there is gone). The მთქმელი page
  and vine label stay until the user removes them.
- **ვიდეოები live on „მთქმელი“'s page since 2026-11-08** (the user: „ვიდეოების ინტეგრაცია მოახდინე მთქმელში როგორც საკრავების მოხდა
  სიმღერებში … მთქმელი ეწერება მარტო მთავარზე და ვიდეოების ღილაკი მოიხსნება … ვიდეოები რუკის მიხედვით დალაგდეს“, answer „ერთი რუკა“):
  `components/maps/MtkmeliPage.tsx` = tabs „მთქმელი · ვიდეოები“ over the two first screens (`sg-mtkmeli-tab`; each part by its own
  switch — one closed, no tabs), `VideosPage` lazy inside; the old page `videos` (home button `section:videoebi`, the churches' TV reports,
  old history) renders it on the videos' tab (`startTab`) titled „მთქმელი“. The vine's „ვიდეოები“ label is gone — its „მთქმელი“ spot opens
  the videos only when the poets are hidden / „მალე“ for the person. **One map**: the videos' first screen = a line, `RegionPuzzleMap` with
  songs + monasteries counted together (`regionCount`; cards ლაზეთი, უცხოეთი), then „სხვა ვიდეოები“ rows → `mapItem` „ep“ / „k“ / „p“
  (each list with its own heading, `ListHead`). A region opens on its songs (`<region>`; one with no song on its monasteries,
  `regionItem`) with tabs „სიმღერები · მონასტრები“ when it has both (`m:<region>` = monasteries, swapped in place). The tabs below
  („სიმღერები · მონასტრები · გადაცემები · ფილმები · პაისი“) are gone; the rest of this entry still holds for the data.
- **ვიდეოები** (2026-11-07, page `videos`, section `videoebi`, `pages/VideosPage.tsx`; the user: „საქართველოს კუთხეების მიხედვით …
  ვაზზე დაამატე ვიდეოების ღილაკი … საქ. რუკა როგორც მთქმელში … ეთნოფორის ვიდეოები მიამაგრე“, answers „ა ა ა“): the vine's label
  „ვიდეოები“ (right of the trunk) opens the Adjara TV programme „ეთნოფორი“ (YouTube @etnofori, მიხეილ გაბაიძე) — tabs „კუთხეებით“
  (the songs on `RegionPuzzleMap` like მთქმელი, Tbilisi for ქალაქური, cards ლაზეთი + „უცხოეთი“ `ABROAD`; a region = its places as chips
  + a search line + the films) · „სრული გადაცემები“ (by date, year chips). A film plays in a `Sheet` (youtube-nocookie embed, ‹ › through
  the list shown); `mapItem` = region id or „ep“, + „/<YouTube id>“ while a film is open (`openMapItem(…, replace, stay)` — `stay` keeps
  the list's scroll). Open to everyone, guests too (`GUEST_OPEN`, `FOR_EVERYONE` in useAccess: a member needs no superadmin's grant; the
  admin's switch still hides it). Data `data/etnoforiVideos.json` (lazy chunk via `data/etnofori.ts`) — **generated, never edit by hand**:
  `yt-dlp --flat-playlist --print "%(id)s\t%(title)s\t%(duration)s" https://www.youtube.com/@etnofori/videos > /tmp/etno.tsv` then
  `python3 scripts/etnofori/build.py /tmp/etno.tsv` (places → regions in `scripts/etnofori/places.py`; episodes' ordinal words → №
  in `episodes.py`). 2026-11-07: 1814 songs, 331 episodes; ~150 titles that name no place (the 2020 „დარჩი სახლში“ home takes, talk
  shows) and the announcements are left out. Not updated by itself — re-run when the user asks.
  **„მონასტრები“** (the same day, the user: „მონასტრებზე ვიდეოები იპოვე“, answers „ა ა ა“): a third tab — the tabs are now
  „სიმღერები · მონასტრები · გადაცემები“ (`sg-videos-tab`) —, TV reports on 72 monasteries (106 films: Imedi, GPB, ერთსულოვნება…;
  history and life, no short news) on the same map + an „უცხოეთი“ card (Athos, Jerusalem, Petritsoni, Istanbul…); a region = its
  monasteries as chips; `mapItem` „m:<region>[/<id>]“. Data `data/monasteryVideos.ts`, picked by hand: each monastery's region
  checked in two places (OpenStreetMap + the Georgian Encyclopedia / Wikipedia / georgia.travel, or the report's title) — six
  that could not be checked were left out. Add new films at the end of their region.
  **„ქართული ფილმები“ and „წმინდა პაისი“** (the same night, the user: „ქართული კინოები და თეატრების ჩანაწერები … ღირებული … არ
  ეწინააღმდეგება მართლმადიდებლურ სულს … ჟანრების მიხედვით თეგები“, answers „სამივე · უფროსებისას ცალკე ნიშნით · კერძო არხებიც ·
  დაიწყე“; then „ეს სერიალი … ყველა სეზონი … ცალკე სექციად“ + „ესეც მიაბი“): tabs four and five (`Tabs cols={5}` in the kit = three
  over two on a phone, one row from md). Films: `data/georgianFilms.ts` (78, picked by hand — 41 films, 16 plays, 21 cartoons; kind
  chips, genre toggles drama · comedy · history · war · music · kids · lit · faith, „ბავშვებთან ერთად“ hides `adult` = war, violence,
  heavy tragedy; a film in `parts` plays them from the window's chips); `mapItem` „k/<id>“. Mostly ordinary people's uploads — they
  may vanish. St Paisios: `data/paisiVideos.ts` — TV Imedi's two seasons (9 + 12, all its channel has) and „პაისი ათონელი“ in Georgian
  (7, Irakli Aslanikashvili), chips per part; `mapItem` „p/<id>“. Every video checked embeddable (YouTube oEmbed 200).
- **ეკლესია-მონასტრები** (2026-11-07, page `churches`, section `eklesiebi`, `pages/ChurchesPage.tsx` + `pages/churches/ChurchCard.tsx`;
  the user: „ვაზზე ახალი ღილაკი … როგორც ვიდეობის შემთხვევაშია … საქ რუკა … ინფო, ფოტო … საკონტაქტო მარტო ადმინებს და ვისაც ჩაურთავს
  … გუგლ მაპი იხსნებოდეს … ახლოს მდებარე ტაძრები … რომელი მოქმედია და რომელ საათებში“; he showed Tevdore Gogoladze's app „გზა
  ტაძრისაკენ“ (a Google My Maps map) and asked to build our own the same way — nothing taken from that map): the vine's label „ტაძრები“ (since 2026-11-09 on the games' old leaf, x 86 y 28, phone 83/20; the games' label is
  „სახალისო“, right of the trunk under „გალობა“, x 82 y 47, phone 82/51) opens the regions' map (`RegionPuzzleMap`, Tbilisi for „ქალაქური“; Abkhazia has none — the
  source leaves out the occupied lands), a search over all (name hits first, `byName`) and „ახლოს მდებარე ტაძრები“ (the phone's place,
  the nearest 40 with their distance, kept for the visit in `lastFix`, asked again after 10 min). A region = kind chips (ყველა ·
  მოქმედი · მონასტრები · არ მოქმედებს), a municipality list, a search line, rows in steps of 60. `mapItem` = region id, „near“ or
  „all“, + „/<church id>“ while a church's window is open. The window: the Commons photo (credit link), where, მოქმედი / არ მოქმედებს /
  მშენებარე, monastery, when built, the Wikidata line + the source's note, Wikipedia, „Google Maps-ში“ (the place, its Google photos),
  „საათები და მსახურება“ (`churchInfo/{id}` — everyone reads), „კონტაქტი“ (`churchContacts/{id}` — only admins and the uids in
  `settings/churchContactViewers`, switched on in the person's window „დამატებითი უფლებები“ → `ChurchContactsSwitch`, listed in
  ⚙ „სკოლა“'s `ExtraRightsFold`), an admin's „საათების და კონტაქტის ჩაწერა“ form, and the footer's „გზა Google Maps-ით“
  (`maps/dir/?api=1&destination=`). Hooks `hooks/useChurchExtras.ts`; rules + tests in `firestore.rules` / the rules test. Open to
  everyone, guests too (`GUEST_OPEN`, `FOR_EVERYONE`). Data `data/churches.json` (lazy chunk via `data/churches.ts`; 3 407 churches,
  212 photos, 134 Wikipedia links) — **generated, never edit by hand**: `scripts/churches/build.py` over the toc.ge sheet (Indigo,
  2021 — its „განედი“/„გრძედი“ columns are swapped; 20 points far from their municipality dropped) and two Wikidata queries (a photo
  joins only when close and sharing a name word — a saint's name alone within 150 m); steps in `scripts/churches/README.md`. Hours are
  not in any open source — the admins write them. Test `tests/churches.test.ts`.
  **More the same night** (the user: „გოგოლაძეც გამოიყენე … გუგლ მაპიდან ფოტოები … იდეები“; picks: Gogoladze admins-only until his
  permission, Google photos the official way, ideas 1 2 3 5): the first screen has tabs „კუთხეებით · რუკა“ (`sg-churches-tab`):
  „რუკა“ = `pages/churches/PinsMap.tsx` (lazy; Leaflet over OpenStreetMap's tiles, every located church a canvas dot in its kind's
  colour — monasteries bigger —, a green ring = visited, a tap opens the window, „ჩემი ადგილი“; on a phone ¾ step closer than the
  whole width). **„დღეს ტაძრობაა“** (`data/churchFeasts.ts` + `tests/churchFeasts.test.ts`): `FEAST_RULES` read the feast from the name
  (first match wins, the specific first; a plain „ღვთისმშობლის“ gets none), fixed dates checked against `calendar/2026.json` by
  each rule's `check` word, Easter by the Julian computus +13; `FeastCard` (today, else the next day with feasts) → list „feast“;
  the window's „ტაძრობა: …“. **„მომლოცველის წიგნაკი“** (`hooks/useChurchVisits.ts`: `students.churchVisits {id: day}`, the
  device's `sg-church-visits` for guests; no rules change): the window's „ვიყავი აქ“ (undo), `BookCard` (12 region dots) → list
  „book“ (a stamp a region, n / all, the churches newest first), a green ✓ on a row's picture, a „ვიყავი“ chip in the lists.
  **TV reports** in the window (`data/churchFilms.ts` `FILM_CHURCH`: the videos page's monastery → a church id, picked by hand; the
  test checks both sides): a tap opens „ვიდეოები“ at `m:<region>/<film>`. **Google Maps' photos** (`hooks/useGooglePhotos.ts`):
  Google's terms forbid keeping them, so the window asks each visit — Text Search IDs-only (free) in a ~400 m box with
  `includedType place_of_worship`, then the place's `photos` (Place Details Essentials IDs Only — free too; the place id is shared,
  `placeIdOf`), each photo loaded only when shown (Place Details Photos, 1 000/month free) with its author + „Google Maps“; the gallery shows Wikimedia's first, ‹ ›. The key
  lives in `settings/googlePlaces { key }`, pasted by an admin in `GoogleKeyBox` at the page's bottom (the user makes it in the
  Firebase project's Cloud console, held to the site's addresses and Places API (New)). Gogoladze's map waits for its link (the user
  sends it from his app's ⋮ → share); its photos and list are to show only to admins until he gives permission (tedo881@gmail.com).
  **Tidied the same night (the user: „დახვეწილი, მარტივად აღსაქმელი … დაიწყე“, answer „ყველა 1–7“)**: the first screen = the search
  on top, one line of numbers, three tiles in one row (`WaysRow`: ახლოს · ტაძრობა · წიგნაკი — no big button or cards), „ბოლოს
  ნანახი“ (`RecentRow`, the device's `sg-church-recent`, ≤ 6, written on `open` — `rememberChurch` in `utils/churchShare.ts`), then the
  კუთხეებით · რუკა tabs; the dots map has the kinds' chips + „რუკაზე N ტაძარი“ (`Dots`). The phone's place is one for every part:
  `hooks/useMyPlace.ts` (`useMyPlace(want)`, `locateMe`, `myPlace`; ten minutes fresh) — `Nearby`, the map's „ჩემი ადგილი“ and the
  window's „· N კმ შენგან“ (`Distance`, never asks itself). The window: „ვიყავი“ + „გაზიარება“ in one row (`ShareButton` →
  `shareChurch`: the phone's share sheet with name, place, feast and the Google Maps link; a computer copies it — „დაკოპირდა“),
  empty hours / contact as one quiet line (`Quiet`), a box only when written. A region's municipality is picked in a kit `Sheet`
  (`MuniPicker`, rows with counts) — no native select. The Google key moved to ⚙ „სკოლა“ → „Google-ის ფოტოები“
  (`admin/GooglePhotosFold.tsx`; the page has no admin box). **„საათები Google Maps-იდან“** (2026-11-07, the user's picks: hours, website, phone; on a button): `useGoogleInfo` asks
  Place Details Enterprise (1 000/month free, then $20 a 1 000) only on the tap, once a church per visit — the weekly hours as
  lines by `utils/googleHours.ts` + test (24 h, Monday first, equal days joined, today tinted), „ახლა ღიაა / დაკეტილია“, closed
  for now / for good, the website, and the phone only for those who see the contacts; „საათები ჯერ არ არის ჩაწერილი“ steps
  aside when Google has hours. The user's key (made 2026-11-07, project „Psalms Reading Group Dev“) is held to Places API (New)
  only, no site restriction. Churches are in the one search (group „ტაძრები“, `churchItem` in
  `searchIndex.ts`; `SearchPanel` loads the list once two letters are typed — `useChurchItems`; `requestOpen('churches', id)` →
  the page's `useOpenRequest` opens `all/<id>`).
  **2026-11-09** (the user: „სამაგრის ადგილას ლუპა ჩასვი … ასარჩევი პანელი გააუქმე … უცხოეთის მონასტრები ჩამოსაშლელი“): the bar's 📌
  is a round 🔍 (`ChurchSearchButton`, `maps/songSearch.tsx` `makeFold`); the search fields (first screen, a region, the feasts) show
  only while it is open (`useFoldedQuery`, closing clears them); „უცხოეთის მონასტრები“ unfolds its films in place
  (`sg-churches-abroad`, a film = `va/<id>`; the old `v:abroad` still opens).
  The same night (the user: „რუკის ნიშანი მრგვალად ძებნის ღილაკთან … კუთხეები პირდაპირ დატოვე … კომპაქტური“): no „კუთხეებით · რუკა“ tabs —
  the regions map shows at once, the bar's round 🗺 before the 🔍 (`ChurchMapButton`) swaps in the dots map; the three ways' tiles are
  compact (small icon beside the name, ~60 px tall), „ბოლოს ნანახი“ chips one line.
  **„მსახურებები“ (2026-11-12**, the user's screenshot of a Facebook post's comments: which churches serve daily; „მარტო ადმინები
  და მასწავლებლებისთვის … ცალკე კატეგორია“, answers „სიაში · გადაამოწმე · მეოთხე ფილად“): `data/churchServices.ts` (12 churches by
  hand, each matched to churches.json within 70 m — all were in the list already, other spellings: ქაშუეთი, ფერიცვალება; mamadaviti
  = `1960dc5d`), shown only to `isTeacher` (admins included): a fourth tile in `WaysRow` (four tiles = 2×2 on phones) → list
  `services` (`ServicesList`), and a box in the church's window. The hours could not be confirmed online — the source line says
  „მრევლის ცნობით“; orthodoxy.ge's old directory differs for ჯვართამაღლება (`checked`). Test in `tests/churches.test.ts`.
  Later the same night (the user: „დროის არჩევის რეჟიმი … დილის და ღამის … უფრო მაღლა, მარტივად, კომპაქტურად“, answers „დილით
  ჩავთვალოთ · ტაძრობის ქვემოთ“): an entry's `slots` {when morning|night, what, days, time?} — a plain „every day“ counts as morning;
  the list has chips ყველა · დილით · ღამით (`hasTime`, `sg-services-time` for the visit); rows by `pages/churches/ServiceSlots.tsx`
  (`SlotRow`: ☀ / 🌙 round + what · days + the hour pill); the window shows `ServiceSlots` right under the feast line (no Box).
- **Prayers** (`data/prayers.ts`, `public/prayers/`, `public/bible/`), psalter kathismas, 73 akathists,
  commemoration name lists (`utils/commemoration.ts`), prayer reminders via Web Push Worker
  `sagandzuri-reminders` (`worker/reminders/`; push works only on the deployed site).
  **⏬ on every reading page** (2026-11-06; `AutoScrollButton` in `views/ReadingTools.tsx`: prayers, saints' lives, ancestors,
  the library's books, the liturgical books, poems, songs' words — `source` = the text, `scroller` = an overlay's own box): a tap
  on ⏬ drops a small menu at the button (the user's pick, 2026-11-06) — „აქ გადახვევა“ (the page's own bar) or „სრულ ეკრანზე“,
  which opens „წამყვანის ეკრანი“ (`views/Prompter.tsx`, the user: „წამყვანებს წინ რომ ეკრანი აქვთ“; no mirror —
  declined): a copy of the text as on screen, big, a tap pauses, მუქი/ღია + size kept on the device (`sg-prompter-theme`/`-size`),
  the bar's speed = the same letters a second; it starts and gives the page back at the block read. It opens standing still: ▶
  counts 3-2-1 (after a pause it goes on at once). Three ways (`sg-prompter-mode`, the user asked for all three after hearing the
  sideways crawl is harder on the eye; since 2026-11-06 the two last only for admins — others always get „ზემოთ“): „ზემოთ“ (the
  text goes up), „გვერდზე“ (one line crawls left, a finger drags it — `Ticker`)
  and „სიტყვით“ (one word in one place, its key letter on a fixed spot — `Flash`), both in `views/PrompterFlow.tsx` over
  `wordsOf`; a switch keeps the place. „ზემოთ“'s reading line (band + ▸ ◂) shows only when turned on (▸–◂ button,
  `sg-prompter-guide`), and its arrows drag it up or down (`sg-prompter-line`, 22–70 %). Speeds 1…20 since 2026-11-06 (`SPEEDS`, the
  page's bar too). „სიტყვით“ shows 1–5 words at once („ერთად“, `sg-prompter-chunk`; a sentence's end closes a group — `groupEnd`).
  A psalter kanon (`ReadingToolbar psalter` = its number → `prompterCopy(…, true)` → `markPsalter`): no psalm headings, no verse
  numbers, „დიდებაი“ golden on its own line, each psalm's first block spaced; a line on top „კანონი N · პირველი დიდება · 18
  ფსალმუნი“ follows the reading in all three ways (the glory = the „დიდებაი“ marks passed, the psalm = the last h3's number;
  the 151st = the h2 after the 150th). Next / previous kanon (or Bible chapter) from inside it: `ReadingToolbar neighbours`
  (`PrayerPage`; the toolbar stays mounted while the next text loads) → the place card's ‹ › and, at the text's end, a big
  „კანონი N+1 ›“ card; the host (`FullScreen` in ReadingTools) opens the page's neighbour, waits for its new text, copies it
  again and the prompter counts 3-2-1 and goes on by itself (`autoStart`).
- **საგანძურის გზა** (page `gz`) = „ჩემი დღე“ since 2026-10-28: the round buttons (`PathOrbs`; four since 2026-11-05 — the pearls
  game's fifth was removed), then the habits card.
  **„ბიბლიოთეკა“ orb (2026-11-09**, the user: „ბიბლიოთეკის ღილაკი აქ ჩამოიტანე … 5 / 112 წიგნიდან წაკითხული … ღილაკი წავიკითხე“,
  answers „წიგნები + ცხოვრებები · ზემოდან მოიხსნას · ზედა ზოლში“): the header's 📚 is gone; a fifth orb (teal ring, `PATH_ORBS`
  id `library`, shown by the library's own switch) shows „N / M“ and opens the library. M = the library's books
  (`data/libraryBooks.ts` `LIBRARY_BOOK_IDS` — the „სასულიერო“ `BOOKS` moved there) + every listed life (not `x`). „წავიკითხე“
  (`pages/library/ReadButton.tsx`) on a book's head (BookTab, `book:<place>`) and a life's bar (`life:<id>`); kept by
  `hooks/useBooksRead.ts` in `students.booksRead {id: day}` (FieldPath — lives' ids hold „/“), guests `sg-books-read`. The
  „დღეს“ card on top (`PathToday`: next lesson, nearest assignment, reviews due) was taken off at the user's wish (2026-11-05) —
  don't bring it back unasked. A piece's name without its book № = `pieceName` (LearnReview), used by the home's line.
- **„ნასწავლი“'s pearls and chests (2026-11-05, the user: „მარგალიტები ცალკე გავაუქმოთ … თითოეული მარგალიტი იყოს თითო საგალობლის
  წინ ნასწავლში … მაღლა სკივრები“, answers „ყველაფერი · გაპრიალებული · ყველას · ჯილდო დარჩეს“)**: the old pearls game is gone
  (its path button and chests panel, the hub game with its class chest and print kit, the teacher's 💎 and `PearlReview`, section
  `margalitebi`, its search line and home button, `pearlWish`, `pearlTeams`; the vine no longer counts sung pearls). Every item of
  the path — chant, song, poem, instrument — has a pearl before its name in „ნასწავლი“ (`LearnPanel` in `views/PathOrbs.tsx`;
  rules `utils/pathPearls.ts` + test): matte while new, polished once the member marks a voice (or the poem / instrument), shining
  once a teacher confirmed one (`confirmations/{uid}`, „ჩათვლა“ in `MemberPathEditor`). The pearl is `pearls/PearlIcon.tsx`
  (nacre lustre, a glint, a gold halo with sparks and a sheen for a shining one; a pearl that moves up pops — `.sg-pearl…` in
  index.css, still under „reduce motion“). On top one card (`pearls/LearnChests.tsx`; hooks in `LearnChests`, the picture in
  `ChestsView`): three chests — one opens on every 10 polished pearls (`chestsOf`, `CHEST_SIZE` 10, `CHEST_COUNT` 3, no more), ten
  little beads each —, then the two pearls' meaning with their counts. **The chests give „ჩემი სამოსი“ nothing since 2026-11-08**
  (the user: „სკივრთა კავშირი გააუქმე, ჩოხის ეს სხვა თემაა“ — `pearlGifts.ts`, `usePearlGifts`, `PearlGift.tsx`, `NextGiftLine` and
  the chest's part are gone; `students.pearlGifts` is no longer read). The chests are Georgian კიდობნები (the user's pick „ჩუქურთმა +
  ბორჯღალი“): a gold braid on the lid, two carved
  rosettes, a gold borjgali lock that turns on the chest being filled (which shakes now and then when ≤ 2 are left and hops as a
  pearl drops in — `sg-bead-in`). A chest opened since
  this device last saw it plays the opening once (`sg-chest-open`: shake, the shut lid swings away and the open one rises, light,
  sparks and pearls; fireworks; `sg-chests-seen:<uid>`, never on a teacher's look — `useViewing`). The admin's activity counts
  the polished ones (`personActivity`); **A voice marked flies (2026-11-09**, the user: „ბრილიანტი ბრწყინავდეს … სკივრში ჩადიოდეს … სკივრი იკეტებოდეს და ბრუნდებოდეს
  უკან თავის ადგილას“): `pearls/PearlFlight.tsx` — the row's token (`data-token={id}`, hidden by a style while it flies) lights up,
  rises to the upper middle and shines (glow, rays, sparks), its chest (`chestIdOf`, the card's `data-chest-art`; from below when off
  screen) flies out under it and opens (`TreasureChest motion 'opening'`), the token drops in, the lid slams (`'closing'`), the chest
  flies back and the token hops back into its row (`sg-bead-in`); 3.6 s, no blocking, none for „reduce motion“. the Android widget's „მარგალიტები“ ring = the share that shines (`WidgetSync`, no app
  change). `data/pearls.ts` (`CHESTS`, 60 chants) stays only as the chant games' pool; `utils/pearls.ts` keeps `phraseOf`,
  `chantName`, `VOICE_NAMES`, `noteName`, `PearlShine`; `hooks/usePearls.ts` = the takes' store + approvals the learning mode,
  studio and readings use (`pearlTakes`, `students.pearlShine`; `students.pearls` is no longer read or written).
- **Tasks, chests and habits (2026-11-08, the user: „დავალების ღილაკი მოიხსნას … გვერდზე გადაწევით … დიდხანს დაჭერით …
  შესრულდა, წაშლა … სკივრებს … ეწეროს წირვა … გელათი კახური გურული … მტევანი, გრაგნილი, მედალიონი … სამუშაო → ჩვევები“, answers
  „1ბ 2ა 3ბ“)**: the header's 📋 is gone; every assignment lives in „ნასწავლი“ (`MyClassWork` in `teacher/MyClassWork.tsx`, over
  `useClassWork` of `classes/ClassWork.tsx`): a member's still to do = a swipe carousel (`WorkCarousel`, scroll snap, dots), a long
  press (`hooks/useLongPress.ts`) opens `TaskMenu` — „შესრულდა“ marks the assigned voices on the path (`usePathMarks().markAll`, undo
  by `restore`; an exercise → `markDrillDone`), „წაშლა“ deletes an assignment given to me alone (rule: a member may delete one whose
  `studentIds == [uid]`) or hides a class one for me (`students.workHidden`); done ones leave the carousel. Teachers get each class's
  `AssignmentsFold` under it. The chests (`pearls/LearnChests.tsx`, rules `utils/pathChests.ts` + test): a chest a service of
  `SERVICE_LISTS` (+ „სხვა გალობა“ when needed), „სიმღერები“ (songs + instruments, white grape bunches), „მთქმელი“ (scrolls),
  „ვიდეოები“ (enamel medallions = films marked „ნანახია“ — `hooks/useWatchedVideos.ts`, `students.videosSeen {ytId: day}`, guests
  `sg-videos-seen`; the mark on every row and in the player of `VideosPage`). Top 3 = the fullest, „ყველა ▾“ opens all in a Sheet; a
  long press opens `ChestOpening` (portal, z-95): the chest big, a chant chest's three schools rise (`SCHOOL_ROWS`: გ.ს. გელათური,
  ქ.კ. კახური, შ.ს. გურული) each with one big pearl and its count, else one token with the total. Tokens `pearls/Tokens.tsx`
  (`TokenIcon`, `GrapeIcon`, `ScrollIcon`, `MedallionIcon`); the list's rows show a chant's pearl, a song's or instrument's grape, a
  poem's scroll. **Chests give „ჩემი სამოსი“ nothing** (a part stays only by its photo — see the outfit's notes). The path's fourth orb keeps id `work` but is „ჩვევები“: the daily habits' share over 30 days (`useHabitsAverage`), a tap
  scrolls to the habits card; „დამოუკიდებელი სამუშაო“ is a row under the day's habits (`WorkHabitRow` in `ChvevebiPanel`) opening
  its calendar in a Sheet.
- **Habits** ticked per day (`students/{uid}.habitLog`, kept whole since 2026-10-16; each tick writes only its day),
  goals in `habitsAndManera.ts`. Views „დღე · კვირა · თვე · წელი“ + a habit's own page in `components/habits/`
  (one shared model `useHabits.tsx`; a new view = one entry in `VIEWS` in `ChvevebiPanel.tsx`), stats in
  `utils/habitStats.ts`. Ticks allowed for the last 7 days (`canTickDay`). Colours/icons/counters: `data/habitLooks.ts`,
  member's choice in `habitSetup.looks/counters`; counter numbers in `students.habitCounts` (sent 1.2 s after the last tap).
  One habit editor (2026-10-28): the habit window's ✏️ (`HabitCardEditor`); the rows only have „›“.
  Simplified the same day (the user: „ტვინი ირევა“, sketch approved): the card's head holds the day's count, the run and the
  view menu „დღე ▾“ (ⓘ „განმარტება“ moved into it); the day = 7-day strip + one status line; a row = the round button (a
  counted habit's button adds its step, +10 for the Jesus prayer) + the name + its number + „›“ — no „+“, ⓘ note (now on the
  habit's page), run or ten dots; „კვირაში და თვეში“ folds to one line „N / M“ (`sg-habits-rare-open` on the device).
- **ოსტატობა** (2026-10-27): „დღის სავარჯიშო“ on top (a teacher's assigned exercise, then the weakest marked tip, then by
  day), 11 performance tips (`MANERA_ITEMS`; `num` is the key of teachers' marks, the list shows the position; 10 = დგომა,
  11 = სუნთქვა ფრაზებს შორის were added) and 4 exercise groups — სმენა, სამხმიანობა, ხალხური ხერხები, რიტმი
  (`data/vocalDrills.ts`; a tip is drill `tip-<num>`). Every drill = lesson + timed exercise (`DrillSheet` in
  `components/mastery/ManeraLessonSheet.tsx`): synth notes from a low/high base, three voices with the student's own left
  out, a click (bpm/bar/accents), a mic tuner + recording (≤90 s) sent to teachers (`drillTakes/{uid}/takes/{drillId}`,
  rules published by the workflow; teachers hear them in the member's window, `DrillReview`). „შევასრულე“: device days
  (`utils/maneraPractice.ts`) + `students.drillDone.{id}` = last day. Teachers can assign an exercise (`assignments.exercise`).
  Scores (2026-10-28): „შეფასებით“ runs the exercise with the microphone — notes and rhythm are scored in the browser
  (`utils/drillScore.ts` + test: each look vs the step's note, any octave; claps vs the beat grid after a one-bar count-in,
  the click silent after it; the note to sing sounds only 1.2 s so the phone hears the student), the tips by the AI teacher
  (`askAiScore`, JSON score, its own 3 a day — scope `manera`). Best % in `students.drillScore.{id}` + device
  (`utils/drillScores.ts`); the ring = `useMastery` (ManeraPanel): all 27 exercises, a teacher's mark wins, unscored = 0.
  **„ოსტატობის გზა“ since 2026-11-07** (the user: „0 დონიდან … პროფესიონალ მგალობლამდე“, plan doc
  https://claude.ai/artifact/BNanxAMNuUZMjHNuhx7oo5; „მიყევი გეგმას და გააკეთე ყველაფერი“): the panel (`mastery/MasteryContent.tsx`)
  = the level card (`MasteryPath.tsx` `LevelCard`: level N, its bar, the four lines' dots ხმა · სმენა · რიტმი · გალობა, „საწყისი
  ტესტი · 5 წთ“ until taken), „დღეს“ (`DayPlan`: 3–4 exercises — a teacher's first, a warm-up, the weakest line's next, the chant
  line's next or `m-review` from level 2; kept for the day in `sg-mastery-day`), the class lessons, the six levels as a list
  (`PathLevels`, line chips, the levels above the current one locked), „გაკვეთილები“ (`LessonLibrary`: the 11 tips + 7 talks, the
  teachers' marks) and „სხვა სავარჯიშოები“ (the old drills off the path). Levels: `data/masteryPath.ts` (`MASTERY_LEVELS`, 66 items
  `{no, id, line, check}`, 12·12·12·14·10·6 — 0 საფუძველი … 5 ოსტატი); the new drills `data/masteryDrills.ts` (`m-…`, joined into
  `ALL_DRILLS`; `trainer` = the phone asks and listens, `open` = it opens the learning mode / a game / the notes / the reviews,
  `read` = a lesson ticked „წავიკითხე“). Rules `utils/masteryPath.ts` + test: a scored item (app / quiz) passes at 80, any other once
  done; a level is closed at 80% of its items (`levelNeed`) or below the entry test's start; `recordFromDoc` reads `drillScore`
  (the device's best too), `maneraReview` (tip-<num>, a teacher's mark wins), `drillDone`, `mastery.start`. Trainers
  `components/mastery/trainers/` (`TrainerView` routes the kinds; questions and scoring `utils/earTrainer.ts` + test — ten rounds,
  octave-free, the melodies from `MELODY_POOL`, chords from `CHORD_POOL`, the eight tones from vol. VIII's heirmoi; a held note in a
  ±0.3 semitone band, `m-pure` 20 cents; along / drone forgive 0–0.5 s of the phone's lag; earphones advised): `Quiz`, `Dict`,
  `Sing`, `Measure`, `Taps`, `Listen` (tones, schools), `Open`; the voice's range `sg-manera-voice`; each run's score through
  `useFinish` (none on a teacher's look). The entry test (`EntryTest.tsx`: range, a held note, higher/lower, echoes, three
  intervals → `placement` 0/1/2) writes `students.mastery {start, at, range}` + device `sg-mastery-start`. The path's orb shows
  „დონე N“ and the level's share (`useMasteryPath`), the widget's ring the same; the class roll and `DrillReview` show the
  member's level; the assignment picker lists the drills by level (`LEVEL_DRILL_GROUPS`). Lessons written by Claude, unchecked
  by a teacher.
  **No window since the evening of 2026-11-07** (the user: „არ მომწონს ამომხტარი ფანჯარა“, answers „მთელ ეკრანზე · ყველგან · 1–4“):
  `DrillSheet` (every caller — the path, ManeraPanel, the groups, a chat card, assignments) is a screen of its own (`DrillScreen`: a
  sticky bar with `BackBtn`, the big title, its own history step `sgDrill`); a trainer that opens something else calls
  `onClose(then)` — the step is taken back first, then `then` runs (`LearnDue onOpen` for the reviews). The path's list: the
  exercise's number inside its round (`0.7` → 7), the line chips one row (`flex-auto px-2`, wrap only under ~350 px), an open level
  takes the whole width (no path line through it); `LevelCard` = name, one line „კიდევ N“, count, bar (the line dots went);
  `DayPlan` keeps the minutes only in its head and a reason only for the teacher's, the warm-up and the weakest line.
- **„ღვთისმსახურება“ (2026-11-09**, the user: „გალობას დააწერე ღვთისმსახურება … მედავითნეობა მთავარიდან ჩახსენი … ხალხური მის ადგილას,
  ხალხურის ადგილას ლოცვანი“, answers „გადამრთველი გალობა · მედავითნე, მედავითნეზე პირდაპირ წიგნები, თავში სასწავლო ბარათი · ძველი
  ადგილი ცარიელი · ლოცვანი 10%-ით პატარა“): the vine's hero label and both pages' bar say „ღვთისმსახურება“; no „მედავითნეობა“ label on
  the vine (ხალხური on its old leaf 35/13 · phone 29/14; ლოცვანი 19/44 · phone 20/51, its font ×0.9; ტაძრები 84/19 so the long hero
  fits; the qvevri's top is empty). `pages/galoba/WorshipSwitch.tsx` = the „გალობა · მედავითნე“ tabs on the services' screen and the
  reader's front, shown while section `medavitneobaTopic` is open; a switch replaces the history step. Page `medavitneoba`: no mapItem /
  „w“ = the switch, „დღის მსახურება“ (`DayServiceButton` → mapItem `day`, see `src/data/CLAUDE.md`; since 2026-11-11 the reader's text stands open in order, with switches „მღვდლის ტექსტები“ · „ხუცური“ and the sheet „ჩემი ტაძრის წესი“), `LearnCard` („მედავითნეთათვის
  სასწავლო“ → `learn`) and the books' shelves (everyone since 2026-11-09); „learn“ = the
  course's overview, a lesson's id under it (the old „გაკვეთილები · წიგნები“ tabs are gone; „up“ goes lesson → learn → books).
- **მედავითნეობა** (page `medavitneoba`, built 2026-10-27): the reader's course on the vine's „მედავითნეობა“ label
  (section `medavitneobaTopic`, „მალე“ until the admin opens it). 10 lessons in `data/medavitneLessons.ts` (the 9th „დიდი მარხვა“
  and the 10th „აღდგომა და ზატიკი“ added 2026-11-19 from the day service's own rules; `tests/medavitneLessons.test.ts`), shown step by
  step (learn / order / read aloud / quiz / task) in `pages/MedavitneobaPage.tsx` + `pages/medavitneoba/parts.tsx`; the
  open lesson is `mapItem`. Prayer texts copied from the app's ლოცვანი, psalms cut from the kathismas (`loadPsalmHtml`),
  the Apostle from `public/bible/`. A reading's take stays in the browser unless „მასწავლებელს გაგზავნა“ (≤3 min, 16 kHz/24 kbps
  `toSmallMp3`) puts it in the pearls' store (ids `read~…`, `utils/dayReadings.ts`); teachers hear and „ჩათვლა“ it in the member's
  window (`learn/MedavitneReview.tsx`). „დღის წესი“ card (`medavitneoba/DayCard.tsx`, calendar feature only): today / coming
  Sunday — tone (a weekday takes the Sunday before), saints, readings parsed from the calendar text (`readingsOf` + test); an
  Apostle reading unfolds with text and recorder; the tone opens `ToneSheet` = that tone's Sunday chants in the books
  (`utils/toneChants.ts` + test: prokeimenon, alleluia, „ღმერთი უფალი“, troparion…, chips open their notes). A take of a known
  text shows its pace (`utils/readingPace.ts` + test: syllables ÷ voiced seconds; slow < 3 ≤ even ≤ 5 < fast: plain defaults,
  the user declined tempo research) in `PaceMeter`, and sends it as the take's `score` (×10). Progress in `students.medavitne`
  (`hooks/useMedavitneProgress.ts`). Content not yet checked by a priest/regent — the page says so.
  Since 2026-10-28 two tabs „გაკვეთილები · წიგნები“: „წიგნები“ (`pages/medavitneoba/Wignebi.tsx`, menu `data/wignebi.ts`,
  texts `public/wignebi/<collection>/<NN>.json`, fetched on open, kept by the service worker) = the liturgical books of the
  „საღვთისმსახურო წიგნები“ app (ღვთისმშობლის მიძინების მონასტერი) in that app's menu order: Bible (NT, OT, ტრაპეზის სახარება,
  სამოციქულო), calendar 2024–2027, კონდაკი, კურთხევანი, პარაკლიტონი, საზიარო თვენი, ჟამნი, ზატიკი, დავითნი, მგალობელთათვის,
  წარდგომები, ლოცვანი, პარაკლისები, ანდრია კრიტელი. Place = `mapItem` „w…“ (`utils/wignebiPath.ts` for „←“ after a reload).
  **Open to everyone since 2026-11-09** (the monastery gave its permission). The texts were extracted from that
  app's bundle; its old nuskhuri-font texts were converted with the app's own table (archaic letters kept).
  **Generated — never edit `public/wignebi` or `data/wignebi.ts` by hand**: `scripts/wignebi/` (plain Python, no packages:
  `hermes.py` reads the app's Hermes bundle — v98 up to app 1.1.3, v99 since 1.1.4, opcode tables `ops98.txt`/`ops99.txt`
  (v99 = the opcode-name order inside hermesc 260318099 from npm) — and finds each book's module by its export name,
  `convert.py` + table = the legacy font, `build.py` writes the files, menu labels from `labels.json` keyed by the data's
  keys). `.github/workflows/wignebi-update.yml` runs `update.py` daily: asks the app's Expo update server (runtime = app
  version, probes the next ones; last update in `scripts/wignebi/state.json`), checks the hash, rebuilds, refuses an update
  that loses items or >3% of a book's text, and commits straight to main (the user's choice, 2026-10-28). A newer app from
  the Play store: `python3 scripts/wignebi/update.py --apk <file>` (then the server is asked for that version's updates).
  Applied: the 22 Sep 2026 update (commemorations ილია → შიო after Patriarch Shio III's election, 3 typos) and the 1.1.4 APK
  (199 small fixes + ზატიკი, the user's upload 2026-10-28). ზატიკი: after ჟამნი as in the app's menu, 13 items with the app's
  own labels (weeks: part 1 = კვირა … 7 = შაბათი, each day's service begins the evening before), its abbreviation codes from
  the app's own converter in `zatiki_table.json` (our output = the app's display for 99.93% of its strings, archaic letters kept).
  The shelves' last tile fills its row when left alone (`tileLook` in Wignebi.tsx).
  **„დამატებითი წიგნები“ (2026-11-18**, the user: „ჩასვი და ყველას უჩანდეს“, answers „ცალკე თაროდ · შენიშვნით ვაჩვენო“): a row under the
  shelves → the pseudo collection `x` (`w:c:x`, `w:c:x:<n>[:<part>]`; menu `data/extraBooks.ts` in four groups, texts
  `public/wignebi-x/<NN>.json` — never in `public/wignebi`, whose daily update refuses an unknown folder). 32 books from the school's
  PDFs: 21 saints' / icons' services, Lent (თეოდორე ტირონი, the II–IV Saturdays, the Akathist Saturday, Great Friday), blessings
  and molebens, the bishop's services. `scan: true` books show „ტექსტი სკანერიდანაა, შეიძლება შეცდომა იყოს“ (`ScanNote`); one
  (ახალი წლის პარაკლისი, a 19th-century print) is page pictures (`pages`, `PagesView`). **Generated — never edit by hand**:
  `scripts/extra-books/` (README: the PDFs and scans live outside the repo). Left out: the 1711 Kondaki and „აწ დები“ (unreadable
  scans). Group `c` = „ქართველ წმიდათა ცხოვრებანი“ (დეკ. ზაქარია მაჩიტაძე, 2018; the user asked for it the same day): a book a
  month + „გარდამავალი ხსენებანი“ (books 33–45, 128 lives with their dates, the month's list first; `scripts/extra-books/lives.py`).
  Over an extra book the small line names its group (`kickerOf`); a group may carry a `note`. Test `tests/extraBooks.test.ts`.
- **ხუცური for the whole site** (2026-10-28, moved 2026-10-29): a switch in the profile („ხუცური“, `views/KhutsuriSwitch.tsx`,
  under the profile in `AppRouter`; no header button — guests have no profile, so they don't get it) sets `html.khutsuri`
  (`utils/khutsuri.ts`, device only, set before the first paint in `main.tsx`). index.css then swaps
  `--font-sans`/`--font-serif-ge` to „SG Nuskhuri“ (h1–h3: „SG Asomtavruli“) — the nuskhuri fonts of the „საღვთისმსახურო
  წიგნები“ app, moved onto Unicode Georgian by `scripts/fonts/build-sg-nuskhuri.py` (`public/fonts/sg-*.woff`, only letters +
  punctuation; digits/Latin fall back; `size-adjust: 70%` because the app's letters are ~1.5× wider). The text stays
  ordinary Georgian. Everything turns, buttons too (the user's choice). The prayer page's own „ხუცური“ turns only that prayer
  (its nuskhuri/asomtavruli conversion with red initials, `useKhutsuri` in `views/ReadingTools.tsx`), now drawn with these
  fonts: „SG Old Script“ = the same two files for only the old scripts' code points (ⴀ…ⴥ, Ⴀ…Ⴥ), first in `--font-serif-ge`,
  so any old-script letter on the site is the app's alphabet.
- **Android app** (Google Play, `android/`, 2026-10-29; memory `google-play-app`): a Trusted Web Activity of the live site
  (so the site's updates need no app update) plus the app's own Java parts in `android/app/src/main/java/ge/sagandzureli/app/`
  (version 1.1.3, code 5; minSdk 26): six home-screen widgets — buttons (the home vine's places, picked in `ButtonsConfigActivity`),
  habits (tap ticks / counts), the path's five rings + reviews due, the church day, my psalter kanon, the saying of the day — the
  icon's long-press menu (`res/xml/shortcuts.xml`), „გაზიარება → საგანძური“ into a class chat (manifest share target → the site's
  `share_target` + `public/prayer-notify-sw.js` → `components/app/ShareHost.tsx`), church mode's „არ შემაწუხო“
  (`SilenceActivity`, back after 3 h) and the prayer reminders' bell (`BellDelegationService`, `res/raw/bell.ogg`).
  1.1.3 (code 5, 2026-11-05) declares androidbrowserhelper's `NotificationPermissionRequestActivity` (the library does not):
  on Android 13+ the site's notification request goes Chrome → `BellDelegationService` → that screen; without it the request never
  came back and „ჩართვა“ hung on „ირთვება…“ (`bindChatDevice` now gives up after 45 s / 30 s and says to update the app).
  Since 1.1.2 (code 4, 2026-11-05) `BellDelegationService` also turns the site's ring (tag `call-d-…` / `call-c-…` with its two
  buttons) into a phone call — channel „ზარები“ with the phone's ringtone, `FLAG_INSISTENT`, `CATEGORY_CALL`, gone after 45 s —
  and opens `IncomingCallActivity` on a locked or dark screen (full-screen intent, `USE_FULL_SCREEN_INTENT`; Android 14+ grants
  it by default only after the Play Console's calling declaration — without it the ring is a heads-up that still rings):
  „პასუხი“ opens the app at `/?open=call&b=<base>`, „უარი“ sends Chrome's own „უარი“ of the notice (the service worker ends the
  call); the window closes once the ring's notice is gone. The same tag without buttons („გამოტოვებული ზარი“) replaces the ring.
  Messages (`chat-d-…` / `chat-c-…`) go to „პირადი შეტყობინებები“ / „კლასის ჩათები“ (high, heads-up; each mutable in the phone's
  settings). With no browser that can hold a TWA the app opens in its own WebView (`FALLBACK_STRATEGY` webview). The member's
  widgets read the reminders Worker's `/widget/*` (a secret from the profile's „ვიჯეტის დაკავშირება“, `utils/widgetLink.ts`; the
  open site leaves the summary there, `components/app/WidgetSync.tsx`); the day and saying widgets read `public/widget/days-<year>.json`
  (`node scripts/build-widget-days.mjs`). The site knows it runs in the app by `utils/androidApp.ts` and talks to the app through
  `sagandzuri://` links (`openInApp`). Widget links open `/?open=sc&id=<home button id>`. Icons: `node scripts/android/icons.mjs`.
  Only GitHub Actions can build it (`.github/workflows/android.yml` → branch `android-build`, unsigned); sign in a session.
  **Own window, stage 1 of 3 (2026-11-11**, the user: no Chrome — „როგორც iPhone-ის აპი“): the launcher is `MainActivity` (a WebView of
  the live site; mic/camera, place, file + camera pick, full-screen video, downloads, back = history; other sites open outside,
  `intent://` / `sagandzuri://` go to the app's screens) and `Bridge.java` puts `window.sgApp` (platform 'android', the same calls as
  the iPhone's `sgIOS`: info, notifyState/Ask, google, external) into every page; `utils/iosApp.ts` serves both (`isIphoneApp` = Apple's
  sign-in only), `isAndroidApp` reads it too. Google's sign-in = `SignIn.java` (Credential Manager, the web client id in build.gradle) —
  needs the Firebase project's Android app with the Play signing key's SHA-1, else 'not-ready'. The Firebase Android app
  „Sagandzuri Android“ (`ge.sagandzureli.app`, app id `1:781443193404:android:7d3bb396d4cb36ba738139`) holds the SHA-1 of the Play
  signing key, the previous one and the upload key (2026-11-18); build.gradle carries its values as the resources google-services.json
  would give (the „Android key (auto created by Firebase)“, no app restriction).
  **Stage 2 (2026-11-18, version 1.2.0, code 6)**: notices through FCM. `Bridge.script()` also puts a `Notification` and a service
  worker `pushManager` into every page (as `Shim.swift`), endpoint `https://android.sagandzureli.ge/fcm/<token>` keys `android`; the
  Worker's `sendFcm` sends such rows data only (`androidOf`: kind, title, body, tag, url, answer, decline as JSON, HIGH, ttl; test in
  `tests/iosPush.test.mjs`). `PushService` (FirebaseMessagingService) leaves rings and chats out while `MainActivity.onScreen`, else
  `Notices.show` builds them (the channels of `BellDelegationService`: ზარები with the ringtone, INSISTENT, 45 s, full-screen
  `IncomingCallActivity`, „უარი“ = `DeclineReceiver` → Worker `/decline` with the ticket; პირადი / კლასის ჩათები; ლოცვის ზარი; შეტყობინებები).
  `BellDelegationService` stays declared but gets nothing any more. Stage 3 = share target (SEND filters removed for now), widgets
  check, the site's own made files (blob downloads).
- **New Play app since 2026-11-22** (the old one's upload key was lost and Google never confirmed the reset): applicationId
  `ge.sagandzureli.skola` („საგანძურის სკოლა“, Play Console app 4973691488709855036; the old „საგანძური“ = `ge.sagandzureli.app`,
  4973525522189619825). The Java `namespace` stays `ge.sagandzureli.app`; the shortcuts' `targetPackage`, the file provider and the
  Firebase app („Sagandzuri Skola Android“, `1:781443193404:android:933a1cc80e10f903738139`, upload key's SHA-1 in it) follow the
  new id. `sgApp.pkg` tells the site which app it runs in (`openInApp`); `assetlinks.json` lists both. Signed with the same upload
  key from Drive. The Play signing key (SHA-1 `5E:3B:…:D5:B2`) is in the Firebase app, its SHA-256 in `assetlinks.json`.
- **iPhone app** (App Store, `ios/`, 2026-11-05; published under the user's friend's Apple developer account — the user is an
  Admin of that team): the live site https://sagandzureli.ge in the app's own WKWebView (site updates need no app update), bundle
  `ge.sagandzureli.app`, iPhone only, iOS 16+. Swift in `ios/Sagandzuri/`; the Xcode project, Info.plist and entitlements are made
  from `ios/project.yml` by XcodeGen on GitHub's Mac (`.github/workflows/ios.yml`: a PR = simulator build; main or „Run workflow“ =
  archive with automatic signing by the App Store Connect API key, export by Apple's cloud certificate, upload → TestFlight; build
  number = run_number×10 + attempt; `.github/scripts/asc.py` makes the bundle id, says whether the app's page exists, and revokes the
  „Created via API“ development certificate each run makes). Secrets: `ASC_KEY_ID`, `ASC_ISSUER_ID`, `ASC_KEY_P8` (Admin team key),
  `APPLE_TEAM_ID`. App-bound domains (sagandzureli.ge, www, pages.dev) keep other sites out of the app (they open in Safari's sheet)
  and give the site its service worker (offline notes). `Shim.swift` puts `window.sgIOS` (the bridge, `NativeBridge.swift`) into
  every page, plus a `Notification` and a service worker `pushManager` made of the app's parts: the subscription's endpoint is
  `https://ios.sagandzureli.ge/fcm/<FCM token>` with keys `ios`, so `groupPush.ts` / `prayerReminders.ts` bind the phone unchanged and
  the reminders Worker sends those rows through FCM v1 (`sendFcm`, `apnsOf`; a ring = `ring.wav` + category CALL „პასუხი“ / „უარი“,
  time-sensitive; „ended“ replaces it by `apns-collapse-id`; a prayer hour's words are made by `prayerMessage` + `bell.wav`; test
  `tests/iosPush.test.mjs`). The app leaves calls and chat notices out while it is on screen. Sign-in: Google blocks its page in a web
  view, so `AuthContext` asks the app (`utils/iosApp.ts` `iosCall('google' | 'apple')`, `SignIn.swift`) and signs in with
  `signInWithCredential`; „შესვლა Apple-ით“ shows only in the app (`SignInChoices`). Needs `ios/Sagandzuri/GoogleService-Info.plist`
  (Firebase console → the iOS app; its REVERSED_CLIENT_ID is put into the URL scheme by the workflow) — without it the app builds
  without Google sign-in and notifications. A tapped notice / universal link goes through `window.sgOpenUrl` (App.tsx). Files the site
  saves come to the share sheet (WKDownload). „ანგარიშის წაშლა“ (profile bottom, everyone; `utils/deleteAccount.ts` → Worker
  `/delete-account`: own docs, classes/psalter groups arrays, admins role, D1 rows, then the Auth user; chat messages stay).
- **„საპატრიარქოს ბიბლიოთეკა“ as text (2026-11-19**, the user: „სადაც საშუალება მოგეცემა პდფ კითხვასთან ერთად პირდაპირ კითხვა
  … როგორც ლოცვანია“, answer „ჯერ ტექსტიანები“): a book whose PDF / Word / EPUB has a text layer opens on „ტექსტი · PDF“ tabs
  (`library/PatriarchText.tsx`; the choice in `sg-patriarq-view`, size `sg-patriarq-font`, the page reached `sg-patriarq-page:<id>`,
  „გვერდი N / M“ pill → jump). 721 of 1 546 books; scans (~35 %) stay PDF only. The texts live in the owner's Drive folder „00
  ტექსტები (აპისთვის — არ წაშალო)“ (inside the shared „საპატრიარქოს ბიბლიოთეკა“): 55 bundles ≤ 3 MB of gzip pieces (one or more a
  book, a piece = `{l, p: pages[paragraphs[]]}`), read by one Range request each with the Drive key; `data/patriarchTexts.json` =
  bundle ids + `{fileId: [pages, [bundle, offset, length]…]}` — **generated** by the scripts outside the repo (download → PyMuPDF
  text, legacy AcadNusx / Kolkheti fonts turned to Unicode, lines joined back into paragraphs by the column's right edge → pack →
  upload); not in the repo, re-made in a session when asked.
- **Library** page (`biblioteka`): საღმრთო ისტორია, დღესასწაულები, წმიდანთა ცხოვრება.
  Footer church calendar (`data/churchCalendar.ts`, `data/calendar/<year>.json`, made by
  `node scripts/fetch-church-calendar.mjs <year>`). **2027 is computed by the Church's rules (`scripts/calendar-gen`, 2026-11-18)
  until orthodoxy.ge publishes it; `.github/workflows/calendar-update.yml` swaps in the official days by itself.** Don't add
  "წყარო: orthodoxy.ge" lines (the user removed them).
- **Saint lives** (`components/saints/SaintLifeOverlay.tsx`, `public/lives/`, linking in
  `scripts/lib/saint-lives-match.mjs`).
- **One search** (`components/search/`, index `data/searchIndex.ts`, matching `utils/searchMatch.ts` + test):
  header 🔍, home field, `/` or Ctrl+K. Finds functions, chants, prayers/akathists/Bible chapters („მათე 5“),
  psalter („ფს 50“), songs, chanters, feasts. Pages take the picked item via `useOpenRequest` (`utils/searchOpen.ts`).
- **აბიტურიენტს** (page `abituri`, `pages/AbituriPage.tsx` + `pages/abituri/`, data `data/abituriProgram.ts`):
  University of Chant admission — 2026 chant/boys/girls lists from galoba.edu.ge PDFs merged with the old site
  sites.google.com/view/asabituri (its Drive folders), colloquium, registration. Opened from the small label under
  „გალობა“ on the home vine. Tracks "e:<path>" play through the audio Worker's `/edu/` route.
  **Simplified 2026-11-06** (the user: „გაამარტივე … ღილაკები დამღლელი … რომ მიზანს არ მოწყდეს მოსწავლე“): on top one card
  „ჩემი მომზადება“ (`abituri/MyPrep.tsx` over `utils/abituriPrep.ts` + test: a row an exam with its share and note, one big
  „შემდეგი ნაბიჯი“ button = the first open step of the exam furthest behind; a tap opens that tab at the place — `Focus` /
  `useFocus` in `abituri/shared.tsx`, element ids `piece-<list>:<title>`, `lesson-<id>`, `trainer`, `mock`, `quiz`, `docs`). The
  progress record (`students.abituri`, device for guests) grew: `pieces` (the I exam's „ვიცი“ ✓ per piece, keys `chant:` /
  `boys:` / `girls:` + title), `docs` (the registration's documents ticked) and `who` (boys / girls, asked once in the top card
  or the song list). I exam = two lists „გალობა · სიმღერა“ (my song list; the other folds under it with „ეს არის ჩემი სია“,
  the 2025 boys' list folds too); a card has one main „მოსმენა“ pill, notes/links as quiet text buttons (`Quiet`), the ✓ at
  the right. Theory tab's top card = one progress line + „დაიწყე / გააგრძელე“ + the fold with the test's 7 tasks (the three-step
  list went into the page's card); a lesson's bottom row = „გავიარე“, „შემდეგი“, a quiet „ივარჯიშე“ (no „დახურვა“). The
  lessons load through `useLessons` in shared.tsx. The teacher's line in StudentsOverview counts the pieces known.
  Theory tab (2026-10-08): 11 lessons in `data/abituriLessons.ts` built on the university's own samples (theory test =
  7 tasks: modes, intervals, chords 5/3·6·6/4, transposition, grouping, letter names, rests; 3-voice dictation), solved
  inside. Notation by abcjs (lazy, `pages/abituri/Staff.tsx`), sound by `playLessonNotes` in `utils/chantSynth.ts`;
  answers computed by `utils/musicTheory.ts` and checked in `tests/musicTheory.test.ts`. Terms as the test writes them
  (წ./დ./პ., მაჟ./მინ., „მარცვლოვანი“, German letters: B = სი♭, H = სი).
  Practice (same day): endless tasks of all 7 test kinds + by ear + 3-voice dictations (`utils/theoryDrills.ts`, tested
  in `tests/theoryDrills.test.ts`; UI `pages/abituri/drills/`), a mock test in the sample's form (32 points), colloquium
  „გამოიცანი სმენით“ (`ColloquiumQuiz.tsx`, YouTube without controls so chapter names don't show), I round practice
  (`RoundOnePractice.tsx`: motifs to sing back; sight-reading = `SIGHT_READING`, 19 short vol. I chants outside the
  program). Progress (`hooks/useAbituriProgress.ts`) in `students/{uid}.abituri` for members (device for others);
  teachers see a line in StudentsOverview. Dictations: `data/abituriDictations.ts` (the university's + 6 written here).
- **Class chat** with voice messages (`components/classes/ClassChat.tsx`, `hooks/useClassChat.ts`,
  `utils/voiceRecorder.ts`); since 2026-11-04 a teacher's / an admin's 📎 (`classes/PinSheet.tsx`: who → „კომენტარი“ or
  „დავალება“ — a real assignment for that member alone, `NewAssignment` `forWhom` + `onMade`) puts a card for one member
  (`classes/PinCard.tsx`, `hooks/useChatPins.ts`): in a class's chat it lives in `classes/{c}/pins` (rules: read by that
  member — `where to == uid` —, the class's teachers and admins only), laid in among the messages, with 🔒 and the member's
  „პასუხი“ = their private chat with the writer; in a private chat it is a message of kind `note` / `work` (`pinCard` in the rules); calls are the app's own (`components/calls/`, `utils/callSession.ts`), Jitsi is gone.
  **Who calls whom (2026-11-06, the user: „ადმინს შეეძლოს ვიდეო ზარი, მოსწავლეს არა … ეკრანის გაზიარება ყველას ყველასთან“):**
  `mayStartChatCall` in `callActions.ts` + the rules — either side of a teacher's or classmates' chat starts a call, by voice or
  video (`canVideo` is true for every private chat now); in the administration's chat only an admin answering it, voice or video
  (the member sees the admin's face, the name stays „ადმინისტრაცია“; the member never rings — only answers). A class's call is
  still started by a teacher or an admin. **Screen sharing**: a third track `screen` on the peer card (rules: `peers` keys in
  all three places), sent by `toggleScreen` (`getDisplayMedia`, 15 fps, 2.5 Mbit, `contentHint` detail; stopping = `replaceTrack(null)`
  on the same sender, so a new share reuses the track name), always received by everyone (`sync` pulls `p.screen` outside `MAX_VIDEOS`,
  `midScreen` keeps it apart from the camera; `RemotePeer.screenStream`); the call screen shows it whole on top (`ScreenTile`) with
  the people in a strip below; the button shows only where `canShareScreen()` — phones' browsers (Android, iOS) have no screen
  capture, so from computers only. The phone-ring card (`PhoneRingSetup`) gives up after 20 s and tells the Android app's user to
  allow notifications in the phone's settings (then binds by itself on coming back). Voice MP3s are Firestore Bytes
  (no Firebase Storage). Kept light on phones (2026-11-05, the user: „ჩათი ჭედავს“): `markChatSeen` writes `students.chatSeen` at
  most once a minute a chat (and when the page hides) — that record has ~16 live listeners, each write redrew much of the app —,
  this device's marks reach `useChatSeen` at once; `useChat` keeps an arrived message's object (and the list when nothing
  changed); `ChatPanel` draws the messages in a `useMemo` (`listBody`), so typing and the recording clock do not redraw them —
  give it stable props (a default like `isCall` is the module's `NEVER`); a drawing in the chat stays still until ↺.
- **The chat's synthesizer (2026-11-23**, the user: „სინთეზატორი … კლავიატურა … ტონი … სიჩქარე … ჩაწერა … ყველა ვოისს სიჩქარის და
  ჩამოტვირთვის ფუნქციები“ + ideas 3 and 4): the field's 🎹 (`ToolSign` after the mic) puts `components/classes/synth/SynthPanel.tsx`
  (lazy) in place of the field row: sound chips (პიანინო · ორღანი · სალამური · ჩონგური, `sg-synth-instr`), ტონი −12…+12 and სიჩქარე
  50–200 % steppers, `Keyboard.tsx` (C2–C7, ten white keys to the width, ‹ › an octave, fingers slide, several at once), „ჩაწერა“
  (starts at the first key, ≤ 5 min / 800 notes) → hear / 🗑 / send. It goes as an ordinary voice message (MP3 rendered offline,
  so every phone plays it) with its notes baked into the chosen tone and pace in the message's `mel` (`utils/melody.ts`
  `encodeMelody` + test; no rules change — voice messages' fields are not listed). A message with `mel` = `MelodyBubble`: plays from
  the notes (`utils/melodyPlay.ts`), ტონი − +, the pace pill, ⬇ MP3 (the stored one, or rendered in the tone and pace set), 🎹 →
  `MelodyKeys` sheet: keys lit as it plays, „მიყევი“ (the next key in a gold ring, `.sg-key-target`), a part picked by its first and
  last note, „გამეორება“ loops it. Every voice message's `VoicePlayer` (given `fileName`) has the pace pill `SpeedPill` (1 · 1.25 · 1.5
  · 2 · 0.5 · 0.75, pitch kept) and ⬇ MP3 (`saveBlob`).
- **Calls and messages on the phone with the app closed (2026-11-05, the user: „ზარი შედიოდეს ტელზე, როგორც მესენჯერი“)**:
  the reminders Worker's `POST /ring { token, base, end? }` (the caller's own call of the last minute in `dms/{id}` — callBy,
  callAt — or `classes/{id}/call/state` — by, at; `end` within two minutes = „გამოტოვებული ზარი“, sent by the caller's app only
  when nobody answered: `giveUpAfter`, a failed join, or `afterLeave(…, unanswered)` from the call screen's hang-up while
  „waiting“/„connecting“), `POST /chat-notify { token, base, id, pin? }` (the writer's own message of the last two minutes; text,
  voice, drawing and a teacher's card — a class's `pins/{id}` goes to its member alone; calls and games have their own pushes)
  and `POST /decline { base, uid, at, t }` (the ring's own HMAC `ringTicket`, made in the Worker from `VAPID_PRIVATE_JWK`, so the
  service worker's „უარი“ ends a private call — writes `callEnd` — without a sign-in). Who hears it: `chatTargets` in
  `reminders.js` (+ `tests/chatPush.test.mjs`): a class's members and teachers (admins may call or write without teaching it), a
  private chat's other member, the administration's chat: the member hears „ადმინისტრაცია“, a member's message goes to all staff
  (a member's call rings nobody). Devices: column `subs.chat` (schema 4; rows already bound to a person got 1), bound by
  `bindChatDevice` (`utils/groupPush.ts`; `/account` now keeps every switch the call does not name) — quietly once a day where
  notifications are allowed, else `components/calls/PhoneRingSetup.tsx` asks once at the bottom (4 s after opening, never during
  a service or a call, „მოგვიანებით“ = a week). The site calls `notifyRing` in `callActions.ts` and `notifyChat` in the senders
  (`useClassChat.ts`, `useChatPins.ts`). `public/prayer-notify-sw.js` `showTalk`: nothing while a window of the site is
  visible (the app rings itself); a ring = tag `call-d-<id>` (private) / `call-c-<id>` (a class), „პასუხი“ / „უარი“, kept until touched; `call-end` replaces it
  silently; a message = tag `chat-d-<id>` / `chat-c-<id>` (a private chat's each message sounds — `renotify` —, a class's once, then only updated).
  A tap on a notice opens `/?open=chat&id=<dmId | class:id>` (a ring's: the chat with the app's own ringing screen), a ring's
  „პასუხი“ `/?open=call&b=<base>` (App.tsx: the chat + `wantAnswer`, and the incoming
  screen answers or joins once it sees the call — `takeAnswer`/`useAnswerWanted`). The Worker needs only its publish (the
  workflow does it on main).
- **Whom a ring reached; a phone's own check (2026-11-24**, the user: „რატომ არ ირეკება მოსწავლეებთან … უნდა რეკავდეს დაბლოკილ
  ეკრანზეც“): the Worker's `/ring` answers JSON `{people: [{uid, phones, ok, kinds, quiet, why}]}` (`ringReport`; `deliver` now gives
  each phone's outcome, `sendFcm` FCM's own error word — `fcmWord`); `notifyRing` returns it, `callActions` keeps it with the names
  (`utils/ringReport.ts` + test) and the call screen's `calls/RingLine.tsx` shows it — a class's call: „ტელეფონზე დაირეკა N / M ▾“, the
  not-reached first (ტელეფონზე ზარები არ აქვს ჩართული · ჩუმი საათები · ტელეფონამდე ვერ მივიდა + the word); a private call: a line
  while it rings. Settings → „შეტყობინებები“ starts with `v2/shetkobinebebi/CallsHere.tsx`: the server's own answer whether this
  phone rings (`/my-phone {endpoint}` → bound, kind, the last test), „ჩართვა“ (`bindChatDevice(true)` — before, the one-time card was
  the only way), „სატესტო ზარი“ (`/my-phone {test}`: rings this phone 10 s later as a class's call, tag `call-c-test`; the outcome
  is kept in D1 meta `phonetest:<uid>` for a test the locked screen cut). The Play app from 1.2.2 (code 9) adds `ringCheck`
  (Android 14+ full-screen permission, background restriction, the calls channel's sound, the maker) and `ringFix {what}` (opens
  those settings; Xiaomi's autostart); `pushToken` gives Firebase's error word; `sgApp.can` lists them. The store apps bind again at
  every opening (`chatBoundFresh`). `CallLayer` mounts for `classes` too (a member without private letters missed class calls).
  The Worker keeps its lines in Workers Logs (`[observability]` in wrangler.toml). The iPhone app's Firebase app „Sagandzuri iPhone“
  (`1:781443193404:ios:542d2b663723163c738139`) and its `ios/Sagandzuri/GoogleService-Info.plist` were added 2026-11-24; pushes reach
  iPhones only once an APNs key is uploaded in Firebase → Cloud Messaging → the iOS app (needs the user's Apple sign-in).
  The same day, later (the user: „ზარი არ შედის არავისთან … გააკეთე ყველაფერი“): `/phones {uids}` (staff only) → each person's phones
  bound for calls; the class's „წევრები“ tab (`usePhonesOn`) marks „ზარები ტელეფონზე გამორთული აქვს“ and counts „ზარი ტელეფონზე
  დაურეკავს N / M“. `PhoneRingSetup` asks a student again the next day (the staff a week) until the phone is bound, says why a
  quiet bind failed, and tells a blocked phone the way to the settings (`RingAsk blocked`, the Play app's `ringFix notices`); the
  iPhone app without its push parts gets no card (`info.firebase`).
- **Class page** (`pages/ClassPage.tsx`, rebuilt 2026-10-24, simplified 2026-10-28 „ერთი რამ, ერთ ადგილას“ from an approved
  sketch): title bar (🎵 + one ✎ for teachers — its list opens name/logo/mode, the timetable `ScheduleSheet`, the program
  `ProgramEditor`, adding a member `AddMemberSheet`; 💬 to the teacher for a member), the timetable chips; the members are a
  sticky left column on a computer (`lg`) and on a phone, since 2026-11-05, a third tab „წევრები“ (no window; the user: „ჩათის
  გვერდით ღილაკად … ამომხტარი ფანჯრის გარეშე“; the kit's `Tabs stack` puts the icon over the label under 460 px). Both show the
  class's teachers on top (a member's 💬 to each) and a small „+ დამატება“ by the title; the class's teachers get `ClassRoll`
  (`teacher/StudentsOverview.tsx`: the three figures as tiles on top — `RollFigure` —, „დასწრება“ as a block of its own with
  „მოვიდა N / M“ and a worded „ყველა მოვიდა“ — `AttendanceDays`, no „სა,“ on the chips when the lessons share a weekday —,
  then the names with 💬 and ✓; a name opens the member's own page, „მიწერა“/„ამოღება“). On a phone the „ჩათი“ tab fills the
  screen (`ClassChat fill chain`, `h-[calc(100dvh-5.5rem)]`; a tap on the tab takes the page down to its field), a computer keeps
  the newest three. The class's name stays on one line, growing smaller when long (`OneLine` in kit, 2026-11-06).
  **A student's own page** (2026-11-04, page `student`, `pages/StudentPage.tsx`, `openStudent(uid, classId)` — mapItem
  „uid|classId“; the user: „მის გზაზე გადავდივართ, მის პირად პროფილზე და თან მაქვს ცვლილებების უფლება ზუსტად ისე როგორც მას“):
  opened by a teacher or an admin from the class roll, a member's photo / name in the class chat (`ChatPanel personOpener`)
  and the private chat's head (`PaneTitle onOpen`). On top who it is (`StudentHead`), then their „საგანძურის გზა“
  (`views/PathPageBody.tsx`, the same body as page `gz`) and their profile (`StudentProfileCard member` + outfit + home
  buttons) inside `ViewAsStudent` (`context/AuthContext.tsx`): there `useAuth()` is the student (a Proxy of the real User
  with their uid, name, photo; a member's role) and a nested `ChantSelectionProvider` holds their path, so every part reads
  and writes their record; the sign-in stays the viewer's. One-place-for-the-app caches go by `useRealAuth()` (membership,
  kids' mode, `useAccess`, album rights, centre downloads, song-text editors); `useMyClasses` / `useMyPsalterGroups` list the
  viewer's own classes / groups the student is in (a teacher may not list by the student); device side effects stay off
  there (`useViewing()`: the habits' and the review's phone reminders, the assignments' bell) and so does the microphone
  (`utils/othersPage.ts` `holdSinging` → `singingSupported()` false: the student sings their parts and exercises
  themself). Rules: a teacher of the student (`teachesMe`) updates any field but `teacherIds`, `teacherVia`, `userId`,
  `email`, `authProvider` and the sung scores `pearls`, `drillScore`, and their `directory` name (`teachesThem`). At the bottom „მასწავლებლისთვის“ (`StudentTools` = the
  old member's window inline: takes to hear, figures, attendance, the path editor, the manera's marks, the kids'
  mode, „მიწერა“, „ამოღება“) — never shown to the student.
  Since 2026-11-04 two tabs (kept per visit in sessionStorage; the user: „პროგრამა პროგრამაა“). The assignments' round 📋
  (`WorkButton` in `classes/ClassWork.tsx`; the user: „მრგვალი სიმბოლო … ჩამოშლა … აინთოს ინდიკატორი“) sat left of them on
  2026-11-05 and **since 2026-11-06 is in the header right of the logo, for all my classes at once** (`useClassWork(classes)`;
  the class page has only its tabs now): a tap drops every assignment — chants, songs and „ოსტატობა“'s exercises together —
  down under the header, a part a class with its name when there are several (`WorkPanel`:
  `AssignmentsFold` without `only` for teachers — the class's name with a small „+ ახალი“ beside it, a line between classes,
  2026-11-07 —, its „ახალი დავალება“ asks chant or exercise; `WorkItems` for members). A
  member's badge is red and pulsing while an assignment came that they have not opened (`students.workSeenAt`, the same mark
  as the path's „ნასწავლი“; opening the list moves it), then quiet with the number still to do; a teacher's = how many are
  current. „პროგრამა“: `ClassProgram` with its name on top („სასწავლო პროგრამა“ N), the member's bar „შენ იცი N/M · ხმები“,
  a line per item with only its status (my voices, else the learning bar; a teacher sees how many know it), a tap opens
  `ItemSheet` (ნოტები / სიმღერა and სწავლა big; „ხმები“ = one row a voice: my round mark + who knows it, a tap unfolds the
  names; under them two small buttons: the studio — „ჩემი ხმის ჩაწერა“, a teacher's „ჯგუფური ჩანაწერი“ — and a teacher's
  „დავალებად მიცემა“ = `NewAssignment` with `preset`), and for teachers „+ პროგრამაში დამატება“ under the list
  (`ProgramQuickAdd`: the catalogue tree, saved once when it closes — order and ✕ stay in ✎ → „სასწავლო პროგრამა“); the
  program's offline save is a round 36px ☁ at the right of the card's title (2026-11-05 evening — the big box under the list was
  too big, the user: „სადმე სხვაგან პატარაზე“; `OfflineButton` + one short line under the title only while it works or just
  finished, `OfflineNote`, both over `useProgramOffline` in `classes/ProgramOffline.tsx`; `utils/programOffline.ts`): a chant
  version's book pages, drawings and school recording by `saveOffline` (offlineNotes), a folk song's recordings through the
  offline queue (`chooseItems` in offlineFiles — items `s:<song>`, the header's cloud shows them); the size in the ☁'s label, a ring
  fills round it while it works, green ✓ once saved; the notes' JSON and poems' texts are in the automatic packs already. Then
  folded cards: ოსტატობა (`ClassLessons fold`; its „+ ახალი გაკვეთილი“ inside, under the lessons), the psalter group
  (folded head line with „შენი: N“; `focus` opens it) — „ჩათი“ (`ClassChat`; a dot while unread). An assignment card =
  `WorkCardHead` — the chant's own name big + one grey line (`utils/assignmentLines.ts` + test), a tap opens its notes / song
  / exercise (`hooks/usePathItemOpener.ts`, moved out of PathOrbs); the deadline is `dueUntil` „10 ნოემბრამდე“ on both cards —
  **no „N დღეში“** (the user, 2026-11-04); the teacher's „ისწავლა N/M ▾“ unfolds the book's place, the members' bars and
  „დავალების წაშლა“. No pearls on the class page any more (the card went 2026-11-04, the 💎 N and `PearlReview` 2026-11-05 with
  the pearls game). „სასწავლო პროგრამა“ is the name everywhere (not „კლასის პროგრამა“). The timetable
  chips also sit under the chat's title on the messages page. Teacher-only parts never show to members; attendance is
  teacher-only in `firestore.rules` too (members no longer read it).
- **Games hub** (`pages/GamesPage.tsx`, 2026-10-27; **one list since 2026-10-30**, the user's „ყველა თამაში 1 სიად“ — no category
  tabs): every game of `data/games.ts` `GAMES` (the board games too) is a card with a button per variant it has — ონლაინ ·
  ჰიბრიდული · სამაგიდო (the user's word, was „უტელეფონო“); the app's variants open the game („სამშვილდის ღამე“ on the variant
  tapped: `requestOpen('samshvilde', 'online' | 'table')`), სამაგიდო makes the PDF on the phone (see „Kits drawn in the browser“). A game that answers to a
  known one shows it in brackets (`like`: მაფია, Wordle, Alias, კატანი…) and ⓘ unfolds 2–3 lines on what that game is and how
  ours differs (`about`; „რა? სად? როდის?“ has ⓘ without brackets). Only what is ready shows — a game and a variant alike (since
  2026-10-28 the user had the unbuilt plan games taken off; the plan doc keeps them, don't bring them back unasked); a game's app
  variants follow its section, a printed kit always shows. Since 2026-11-04 (the user's „დახვეწე, გაათანამედროვე და არ იყოს დამაბნეველი“): the three variants' legend, a search field
  (name · known game · line · ⓘ — the name counts most), „დღის თამაშები“ (`DAILY_GAMES`: a tile each, ✓ when played today, a tap
  opens the day's game), then the list under four headings (`GAME_GROUPS`: the user's own მუსიკალური · ქართული · ცოცხალი of 10-27 +
  დაფის თამაშები — still one list, no tabs; `tests/gameGroups.test.ts` keeps every game under exactly one); since 2026-11-09 no chips —
  each heading is a fold, all shut at first (`sg-games-open`, the visit; the user: „ჩახსენი … ჩამოსაშლელად“); a card's buttons stand in one row (ონლაინ filled, ჰიბრიდული tinted, სამაგიდო beige; icons only from `lg`). The vine label „თამაშები“ opens it. The pearls game was removed 2026-11-05 (its pearls live in „ნასწავლი“). The plan with 42 games and the six Georgianized board games:
  https://claude.ai/artifact/Dw24amtHhQvSGUd1pPE4fg
- **First two games (2026-10-28)**: „დღის ჰანგი“ (`pages/games/HangiGame.tsx`; logic `utils/hangi.ts` + test; pool
  `data/hangiPool.ts` = every recording the member may hear — `VARIANT_MEDIA` via `codeBoundMedia()`, `CHANT_RECORDINGS`, folk
  mp3s; the day's pick = rendezvous hash of `date|id`, the same for the whole school, Tbilisi day; six tries 1·2·4·7·11·16 s;
  record `students.games.hangi.days[iso]` through `hooks/useHangi.ts`, the device for guests, no rules change) and „ამიხსენი“
  (`pages/games/AmikhseniGame.tsx`; rules `utils/amikhseni.ts` + test; ~1370 cards in `data/amikhseniWords.ts`, 15 themes — the
  app's own data (chant and church, saints, ancestors, songs, instruments…) + the wider Georgian world since 2026-11-01; settings
  stay on the device, a device that had the old ten themes all on gets all fifteen; since 2026-11-04 that one-phone game is the
  „ჰიბრიდული“ tab, `pages/games/amikhseni/Table.tsx`, see the quick games below for „ონლაინ“). `components/games/TableScreen.tsx` is the full-screen face of every live game
  (wake lock, safe areas). Both open inside the hub as `mapItem` (`GameDef.item`; the bar title from `gameTitleOfItem`).
- **Word games (2026-10-28, same day, second PR)**: „დღის სიტყვა“ (`pages/games/SitqvaGame.tsx`; rules `utils/sitqva.ts` + test;
  Wordle-like, 4–6 letters, six tries, one word a day for the whole school: the day's feast always, a saint of the church calendar
  every third day (`isSaintDay`; `candidatesOfDay` over `calendar/<year>.json`), else the bank `data/sitqvaAnswers.ts` (~300 words of
  six kinds: church, region, food, nature, hero, culture — widened 2026-11-01); the hint kind is
  shown from the start; guesses must be in the bank or in `data/sitqvaWords.ts` (lazy chunk, `utils/sitqvaDictionary.ts`);
  screen keyboard `components/games/GeoKeyboard.tsx`, a physical keyboard works too; „ნახე აპში“ opens the search with the word —
  `openSearch(query)`) and „ოთხეული“ (`pages/games/OtkheuliGame.tsx`; rules `utils/otkheuli.ts` + test; Connections-like, 16 words
  in four hidden groups, four mistakes; 70 groups in `data/otkheuliGroups.ts` — curated (church, saints, chant, regions… and since
  2026-11-01 heroes, battles, castles, animals, birds, trees, films, painters, cheese, sport…) + instruments, costume parts, the
  archive's songs by region and chants by service, at most one group of a family per grid (family `virtues` = the church's and the
  knight's virtues); the day's grid `gridOfDay` + unlimited extra grids
  with a random seed, not saved). Both records go through `hooks/useDailyRecord.ts` (`students.games.<game>.days[iso]`, the device
  for guests; `useHangi` is now a wrapper of it), no rules change. All three daily games count days from 2026-10-28.
  Both got „ჰიბრიდული“ (2026-11-01): the page has two tabs „ონლაინ · ჰიბრიდული“ (`pages/games/rounds/variants.tsx` `VariantPage`, the
  tab kept in `sg-sitqva-tab` / `sg-otkheuli-tab`; the hub's buttons open their tab — `requestOpen('sitqva' | 'otkheuli', …)`).
  „ოთხეული“'s (`pages/games/otkheuli/Teams.tsx`, rules `utils/otkheuliTeams.ts` + test): 2–6 teams in turn pick four on one grid, a
  found group = 2 points in its team's colour, its link said before „ჯგუფის ჩვენება“ = +1 (the host marks it); every pick passes
  the turn, a wrong one too („ერთი აკლია!“ shows), the turn's clock (30/60/90 s) passes it as well; after three groups the last four
  join by themselves and the next team may name their link. 1–3 grids, none of a group twice. „დღის სიტყვა“'s (`pages/games/sitqva/
  Teams.tsx`, rules `utils/sitqvaTeams.ts` + test; like Lingo): a bank word (never the day's — `sitqva/dayPick.ts`), teams in turn try
  a word on one board (each row with its team's dot), found in row r = 7 − r points, the clock (30/45/60 s) passes the turn without a
  row; 3/5/7 words; „პირველი ასო ჩანს“ = easier. Kept in `sg-otkheuli-teams` / `sg-sitqva-teams`, settings `sg-*-table`. The
  teams' editor, chips and turn clock are shared: `pages/games/rounds/teams.tsx` (`TeamsEditor`, `TeamChips`, `useTurnClock`,
  `TEAM_TINT`; „ჩამოთვალე!“ uses them too).
- **Live games (2026-10-28, third PR)**: „გათვლა“ (`pages/games/GatvlaGame.tsx`; rules `utils/gatvla.ts` + test; one phone in
  the circle: names light up per beat of a rhyme and the last beat picks who starts, the picked are skipped next time; the
  „ვისი ჯერია?“ wheel picks the one asked least (counts on the device); teams of 2–4. Rhymes: the old alphabet names, numbers,
  the school's own „მთქმელი, მოძახილი, ბანი“ + the teacher's own on the device; names typed or a managed class's members
  in one tap, all in localStorage `sg-gatvla`) and „ცხელი ჩურჩხელა“ (`pages/games/ChurchkhelaGame.tsx`; rules
  `utils/churchkhela.ts` + test; Hot Potato: the phone plays a pool recording (`hangiPool`, a random start offset) and stops
  after a random 5–45 s, the bell rings, a task card comes up, „შეასრულა/ვერ“ tallied; source „ჩემი ხმით“ = the teacher sings
  and the phone only times — the mode guests get). Shared: `utils/gameSounds.ts` (openAudio in the tap, bell, tick),
  `components/games/Chip.tsx`. Nothing saved but settings; no rules change.
  Since 2026-11-04 „გათვლა“'s one-phone tool is its „ჰიბრიდული“ tab (`pages/games/gatvla/Table.tsx`, store `gatvla/store.ts` over
  `sg-gatvla`, tiles `gatvla/parts.tsx`) and „ონლაინ“ is a quick-games room „ვის შეხვდება?“ (`gatvla` in `ROUND_GAMES`/`ROOM_GAMES`/
  the rules/the Worker's titles; rules `utils/gatvlaRounds.ts` + test; face `gatvla/face.tsx`): the host reads the rhyme in the
  room's call, every phone shows the circle of the room's names (`shortNames`: first names, the whole name where two share one)
  and the rhyme's words; a player taps the one its last word lands on (`landing` = `countOut`), 1000…500 by speed, 30 s. The
  reveal counts it on every phone, a beat a name (`GATVLA_BEAT_MS`), and the one it lands on starts and leaves the circle: a
  round's `before` = who was picked so far, so the rounds give the whole order (`drawGatvla`: one round fewer than the players at
  most, the rhymes in turn). The draw gets the room's names: `RoundFace.draw(count, program, players)`.
  Since 2026-11-04 „ცხელი ჩურჩხელა“'s one phone is its „ჰიბრიდული“ tab (`pages/games/churchkhela/Table.tsx`) and „ონლაინ“ is a
  quick-games room (`churchkhela` in `ROUND_GAMES`/`ROOM_GAMES`/the rules/the Worker's titles; rules `utils/churchkhelaRounds.ts` +
  test; face `churchkhela/face.tsx`, the art and the clock `churchkhela/parts.tsx`): everybody holds the churchkhela on their own
  phone while a pool recording plays there; a round burns at a random `burn` (6–24 s, a tenth of a second) and whoever has not let
  go by then is burnt and does the round's task in the call (`taskSeats`; nobody burnt → the first to let go); a let-go earns its
  share of the time held, 10…1000 (`holdPoints`, the pick = tenths + 1, 0 = burnt). Each phone keeps the time by its own music
  (`useHeat`: `burn` after the music began on this phone — `usePieceState`, `useSnippet`'s bus —, or after `FALLBACK` 2.5 s when it
  has not; at the burn `hushSnippets` stops it), so a slow download burns nobody; the room's clock = the burn + `BURN_GRACE` 5 s.
  New face hooks: `everyPhone` (the piece always sounds on every phone, no lobby choice — on the host's phone alone its delay would
  tell), `selfTimed` (no clock, no send button; the Pick sends by itself) and `Sent` (my card once sent). On a phone on its side
  the churchkhela stands beside its button (`[@media(max-height:500px)]` classes).
- **„რა? სად? როდის?“ (2026-10-28)**: the team quiz (`pages/games/RaSadRodisGame.tsx`, `mapItem` `rsr`; rules
  `utils/raSadRodis.ts` + test). The user's answers „1ა 2ა 3ა“: ~100 questions written by Claude from the app's own texts — 111 in
  `data/raSadRodisQuestions.ts` (+ since 2026-11-01 the shared broad bank `data/kartuliQuiz.ts`: 153 facts with three wrong answers
  each in 15 topics — history, heroes, great people, literature, film, song, dance, cuisine, costume, regions, monuments, nature,
  tales, sport, music; 264 questions, 18 topics: the faith ones — saints, sacred history, chant — after them), stable ids, not yet checked by a teacher (the setup says so) — plus the teacher's own
  („ჩემი კითხვები“, device only, `sg-rsr-mine`); every team answers the same question on paper at once, the host's phone shows it,
  counts the minute (tick at 10 and 3-2-1, bell), shows the answer + note and the host ticks who got it; topic „მოისმინე“ makes a
  question from a `hangiPool` recording (`listenQuestion`: a feast's chant → which feast, a song → its region, else the chant's name)
  and plays 20 s from a random point. `drawGame` spreads the topics, asks the unasked first (`sg-rsr-seen`, last 60), a dry topic
  lends its slot; „სხვა კითხვა“ swaps one, „წინა პასუხი“ goes back to fix ticks. The game is kept after every step (`sg-rsr-game`,
  `parseGame`), so ✕ only pauses — the setup shows „გაგრძელება“. No rules change, nothing in Firestore.
  Since 2026-11-04 that one-phone game is the „ჰიბრიდული“ tab (`pages/games/rsr/Table.tsx`; store `rsr/store.ts`, topics
  `rsr/topics.ts` + `rsr/Topics.tsx`, „ჩემი კითხვები“ `rsr/MineEditor.tsx` under both tabs) and „ონლაინ“ is a quick-games room
  (`rsr` in `ROUND_GAMES`/`ROOM_GAMES`/the rules/the Worker's titles; face `rsr/face.tsx`, device keys under `store: 'sg-rsr-klasi'`
  — `sg-rsr` is the one phone's): the host reads the question in the room's call (it is on every phone too), each player writes the
  answer on their own phone in the minute. The first game **answered in words**: a face's `typed: { placeholder }` gives the field
  and its send button in the screen's bottom bar (`rounds/typed.tsx`), the act carries `text` (≤ 80; rules: a string ≤ 240), a
  `RoundRules.typed` round keeps it in the answer and `publicView` shows everybody's `texts` only at the reveal. The app judges the
  words (`rsrMatch` in `utils/raSadRodis.ts` + test: every form of the answer — outside brackets and each bracket's content —, a
  word's stem by its endings (`stemOf`), one letter's slip in a long word, numbers as digits — roman, cardinal and ordinal words
  too — and a date's month must match; 75 % of an answer's weighty words), and at the reveal the host taps a line to judge it again
  (`judgeRound`, the room's move `judge`; the points follow). One point a right answer. A teacher's own question's other forms go
  in brackets (the editor says so). `rsrMatch` also takes a written word with the copula („ფარნავაზია“ = ფარნავაზი) and refuses a
  list of guesses: more weighty written words than the form's + `extra` (`RSR_EXTRA` 3) is no answer.
  „ამიხსენი“ online (2026-11-04, the second game answered in words; `amikhseni` in `ROUND_GAMES`/`ROOM_GAMES`/the rules/the
  Worker's titles; rules `utils/amikhseniRounds.ts` + test, kept free of the cards' data since the room's store is in the first
  bundle; face `pages/games/amikhseni/face.tsx`, device keys under `store: 'sg-amikhseni-klasi'`): the host is the explainer
  (`ROOM_GAME_INFO.host` „ამხსნელი“ — the lobby and the player's lines now name each game's own leader), the word is on their
  phone only (`Secret`; on a wide screen the round screens put `Secret` beside the clock), the players see its theme and write
  the word, one try, 1000 at once … 500 at the last second (`amikMatch` = `rsrMatch` with `AMIK_EXTRA` 2); before anybody
  answers the host may take „სხვა სიტყვა“ of the same theme (the face's `Tool`, which now gets `answered`; `swapAmikhseni`). The
  draw (`drawAmikhseni` over `drawGame`) turns the chosen themes, the words shown lately last (`sg-amikhseni-seen`, 200). Both tabs
  share the themes (`amikhseni/store.ts` over `sg-amikhseni`, chips `AmikThemes` with the print kit's colours and marks in
  `amikhseni/parts.tsx`).
- **„სამშვილდის ღამე“ on the phone (2026-10-30)**: the hybrid variant of the printed Mafia (`pages/games/SamshvildeGame.tsx`,
  screens `pages/games/samshvilde/`, `mapItem` `samshvilde`; rules `utils/samshvilde.ts` + test; its entry in `GAMES` has
  `item`, so its hub card's ონლაინ/ჰიბრიდული open it while section `tamashebi` allows, else only the PDF shows). The user's answers
  „1ა 2ა“: the printed kit's roles, table (6–16 players, piper optional 11–14, kids' variant ≤9) and words; the roles are dealt by
  the phone passed round (each sees their card secretly) or by the printed cards — then the host marks on the first night who
  wakes (`markAsks`), the boss among the spies. The phone is the host's (მემატიანე): the night in the dark `TableScreen tone="night"`
  (each step's words, who wakes, whom they point at; the warden's nod; a role that is out keeps its words and an 8 s pause), the
  morning, the speeches' clock with „ვაბრალებ“, the hands (one accused needs more than half, a tie talks 30 s and votes again),
  the verdict, the end with every card open and the chronicle. Privacy: day screens never show roles or the quiet night's reason,
  „უკან“ never goes back into the deal, the host's table opens only after a confirm. Kept after every step (`sg-samshvilde-game`,
  settings `sg-samshvilde`), ✕ only pauses. No rules change, nothing in Firestore.
- **„სამშვილდის ღამე“ online (2026-10-30)**: the user's answers „1ა 2ა + ზარი, 3ა“ — a მემატიანე who does not play hosts it on
  their phone, every player sees their role and points at night on their own phone, the app counts hands and time; anyone in a
  class (member or teacher) opens a room. The page's tabs „ონლაინ · ჰიბრიდული“ (`conf.mode`; online first when signed in).
  Engine `utils/samshvildeOnline.ts` + test: the host's phone holds `OnlineState` (the hybrid `SamGame`, uids, the step's answers
  `by`, the speech clock `clock`/`clockAt`, the hands) and writes in one batch the public view (`publicView` — no role before the
  end), each changed seat (`seatView`: role, mates, checks) and `host/state` (a reload goes on); players write only `joins/{uid}`
  and `acts/{uid}` `{key, pick, end, at}`, each applied once and only for the step's `keyOf` (`applyAct`). Store
  `utils/gameRoom.ts` + test (`createRoom`, `roomPath`) over `utils/gameRoomFirestore.ts` (`rooms`, `useRoom`, `useClassRooms`).
  Room `classes/{c}/games/{r}` + `joins`, `seats`, `acts`, `host/state`, `peers`: the host alone writes the room, seats and state; a
  seat is read only by its player and the host (not teachers). Screens `pages/games/samshvilde/online/` (`OnlineSetup`,
  `OnlineRoom`, `Lobby`, `HostGame` = the hybrid screens fed by the phones, `PlayerGame`); the hybrid screens take online props
  (`NightScreen online`, `DayScreen`/`TieScreen` `clock`+`clockAt`+`onClock` — the clock runs on every phone from the host's start,
  `VoteScreen ballots`, `VerdictScreen hands`). Invitations: a class-chat card (`sendGameMessage`, kind `game`), a push by the
  reminders Worker's `/game-invite` (`notifyGameInvite` in `utils/groupPush.ts`; devices with group or assignment reminders; link
  `/?open=samshvilde&c=&r=`) and the strip `components/games/GameInvites.tsx` (✕ = `dismissRoom`, this device); all open through
  `useOpenGameRoom` (`utils/gameRoomOpen.ts`). The game's own call (`online/GameCall.tsx`): the school's calls on the room's path
  (`gameCallInfo`), opened as the small bar (`TableScreen` and the strip sit under it); `useHush` turns the players' microphone and
  camera off at night and an out player's microphone by day (not the farewell). Not yet tried by real people on several phones.
- **The quick games (2026-10-31, the tender's top five; the user: „გააკეთე 5-ვე ონლაინ და ჰიბრიდული“, answers „აააა“)**: one
  engine of rounds, `utils/roundGames.ts` + test — a round is asked once, every player answers once on their own phone
  (`Act.ms` = their own time), the last answer or the time reveals it; each game's `RoundRules` (steps, seconds, points,
  `secret` fields kept from the view until the reveal, `valid`); the hybrid = one phone, 2–6 teams, the host marks each team
  (`HybridState`, `markTeam`, kept on the device so ✕ only pauses). The room store is generic since then: `utils/gameRoom.ts`
  `createRooms(be, engine, moves)` over a `RoomEngine` (`games` it plays; samshvilde's is `utils/samshvildeRoom.ts`), the
  app's two stores in `utils/gameRoomFirestore.ts` (`rooms` = samshvilde, `roundRooms` = the quick games: `timeUp(key)`,
  `reveal`, `next`); the rules let a room be opened for every `ROOM_GAMES` game (29 since 2026-11-04), up to 40 players, an act may carry `ms` (and `text`).
  Invitations name their game: `data/roomGames.ts` (titles, the hub item, a chat card's `room` = `game:roomId` — a
  samshvilde card keeps the bare id), the Worker's `GAME_TITLES`, `/?open=<game>&c=&r=`, icons
  `components/games/roomGameIcons.ts`; the online tab of every room game is `components/games/RoomSetup.tsx`. Screens
  `pages/games/rounds/` (`RoundsPage` = intro + tabs ონლაინ · ჰიბრიდული, `RoundsRoom`, `RoundsLobby` — 5/8/12 rounds, the
  piece on every phone (from home) or only on the host's (one room) — `RoundsHost`, `RoundsPlayer`, `RoundsHybrid`;
  `useSnippet` = one `<audio>` a screen, the piece starts at the same share `from` of the recording on every phone); a game
  is a `RoundFace` (`rounds/face.ts`; optional `Ask` = the round in words under the clock, `Options` = the game's own
  choices in the lobby and the hybrid setup, `Extra` = more on its page; a hybrid round without a piece starts its time
  with „დროის დაწყება“). Built so far: „საიდანაა სიმღერა?“ (mapItem `kutkhe`, like GeoGuessr; `utils/kutkhe.ts`
  + test: the songs map's 13 regions, neighbours `KUTKHE_NEAR`, right 1000…700 / neighbour 400…300 by speed, 40 s, a 30 s
  piece; `drawKutkhe` — a different song each round, never one region twice running, only regions with ≥3 songs, the songs
  not asked lately on the device first (`sg-kutkhe-seen`); pool `data/kutkhePool.ts` = 688 songs' whole takes from
  FOLK_SONGS — own versions that are not parts, archive recs, the Centre's mp3s, not the per-member albums — empty while the
  recordings are hidden; face `pages/games/kutkhe/` — the map to tap + region chips, the reveal green / neighbours /
  counts; hybrid marks კუთხე 2 · მეზობელი 1 · ვერა 0) and „ოთხიდან ერთი“ (mapItem `otkhi`, like Kahoot; `utils/otkhi.ts` +
  test: four answers in ა ბ გ დ colours, the right one 1000…500 by speed, 30 s; 121 own questions in `data/otkhiQuestions.ts` + the
  broad bank `data/kartuliQuiz.ts` (274, 19 topics), written by Claude from the app's texts with the right answer first — not yet checked by a teacher, the page says
  so; „მოისმინე“ = `listenItem` over `hangiPool` (a feast's chant → which feast, a chant → which one, wrong ones from its own
  service; a song → which song), a 20 s piece; the teacher's own (right + 1–3 wrong) on the device; `drawGame` of
  raSadRodis.ts is shared; topics, own questions and the asked ids on the device — `pages/games/otkhi/store.ts`
  `sg-otkhi-*`; hybrid marks სწორი 1 · ვერა 0; its four answers `rounds/four.tsx`, shared) and „ხმა-ხმად“ (mapItem `khmebi`,
  like Bandle) + „სამ ნოტში!“ (mapItem `notebi`, like Name That Tune): rules `utils/chantRounds.ts` + test — a round of three
  steps, four chant names, right 1000…800 / 650…520 / 350…280 by step and speed; the piece is the chant's book notes on the
  synthesizer (`useSnippet`'s `Clip` = a recording's piece, `{score, voices}` = from that voice down — the bass alone, + the
  middle voice, all three, from their first note, 16 s — or `{score, pitches, within}` = the top voice's first 3 / 6 different
  pitches begun within 7 / 11 s, then its first phrase; `utils/chantClips.ts`); the chants `data/chantGamePool.ts` = the
  pearls' sixty without the short answers, litanies and a tone's own pieces (41 names), plus the class's program (`draw(count,
  program)`: the room's class, on one phone all mine); one name once a game, the wrong three of the same service, old
  spelling one name (`nameKey`: ვ = უ, ჲ dropped); the asked ids on the device `sg-khmebi-seen` / `sg-notebi-seen`. A step
  moves on by its time or the host's „შემდეგი ხმა“ / „მეტი ნოტი“ (the hybrid keeps `HybridState.step`, `hybridStep`; its next
  step plays at once); hybrid marks by the step the team wrote: 3 · 2 · 1 · ვერა 0; face `pages/games/chants/face.tsx`. And
  „ხმების ტურნირი“ (mapItem `turniri`, like SingStar; `utils/turniri.ts` + test): three rounds (`fixedRounds`), a round = a
  known chant's first phrase (the same pool), every singer picks their voice I/II/III (`sg-turniri-voice`), hears its phrase
  and sings it into the phone in any key — `pages/games/turniri/Sing.tsx` scores it as the pearls do (`scoreSinging`), the
  share in per cent is the points (online sent as the act's `pick`, 0…100; a take may be sung again before sending, another
  voice drops it — `Pick`'s `onPick(null)`); no piece of its own (`clip` none). Its hybrid goes one by one (`turns`, `sides`
  „მომღერლები“): the phone passed hand to hand, each one's take kept as their mark; any name can sing (again) out of turn.
  Every quick game is now built. Not yet tried by real people on several phones. Its kit (`khmebis-turniri.js`, 7 sheets, 2026-11-01)
  is a knockout tournament: 18 chants' first phrases, each voice on its own staff with its first note (`openingOf`, seed 31), the
  brackets for 8 and 16 singers (duels numbered, „№“ of the chant), nine voting cards (ა one side, ბ the other — the class votes
  for the better of the two who sang the same phrase in the same voice) and the points sheet (three rounds, 0–3, as in the app).
  „დღის ჰანგი“ with a class (2026-11-01, the whole-list stage 1): a room game too (`hangi`, `utils/hangiRounds.ts` + test: six
  steps of the recording's start 1·2·4·7·11·16 s, four names of the same kind and service/region, 1000…250 by step; face
  `pages/games/hangi/face.tsx`, device keys under `store: 'sg-hangi-klasi'` because `sg-hangi` is the daily record). `RoundsPage`
  takes an optional `solo` tab — the daily game stays its first tab („დღის ჰანგი · ონლაინ · ჰიბრიდული“); `useSnippet`'s `Clip` may
  carry its own `seconds`.
  „ქართული აკორდი“ (mapItem `akordi`, like Perfect Ear; `utils/akordi.ts` + test) and „რვა ხმა“ (mapItem `rvakhma`, like Functional
  Ear Trainer; `utils/rvakhma.ts` + test), same day: two steps each, 1000/500 by step and speed, hybrid marks 2 · 1 · 0. A chord = a
  moment of the book notes where all three voices strike together; nine kinds by their exact spacing over the bass (`CHORD_KINDS`,
  counted from the bass as the theory names them: 1-1-1, 1-5-8, 1-4-8, 1-3-5, 1-6-8, 1-4-5, 1-5-7, 1-5-9, 1-2-5), 20 a kind in
  `data/chordPool.ts` — generated by `node scripts/build-chord-pool.mjs`, never edit by hand; levels „საწყისი“ (`BASIC_KINDS`, always
  the same four answers) / „ყველა“ (the right one + 3); it sounds as `useSnippet`'s `{notes}` clip (`playLessonNotes`, chords allowed):
  together, then from the bass up; the page's guide plays every kind. Tones: vol. VIII's heirmoi (`data/rvakhmaPool.ts`, tone t =
  files 8t+1…8t+8; five left out whose first phrase another tone's heirmos shares note for note — the test checks it on the notes),
  12 s then 26 s on the synthesizer, eight buttons, the reveal plays the tone's model to compare (`modelOf`), the eight models listed
  under the tabs. Shared: `rounds/steps.tsx` (the step bar), `rounds/samples.tsx` (a sample's ▶, `useSampler`).
  „რუკის ვიქტორინა“ (2026-11-01, the plan's №11, like Seterra; mapItem `ruka`, `utils/ruka.ts` + test): a name — a town, a lake, a
  dish, a fortress, a person — or a folk song is put on the songs map's 13 regions (`KutkheMap` with `near={false}`, Tbilisi for
  ქალაქური — `rukaRegionName`), right 1000…500 by speed, 15 s (a song 20 s); 121 places of five topics in `data/rukaPlaces.ts`
  (a note each, written by Claude, unchecked; no name may name its region — `NAMES_A_REGION`, the test checks it) + the songs
  (`data/rukaPool.ts`: `kutkhePool` takes when they can be heard — „მხოლოდ ჰანგით“ hides every title —, else the known titles);
  `drawRuka` turns the topics, spreads the regions (the least asked first, never one twice running), the unseen first. Its tabs
  „მარტო · ონლაინ · ჰიბრიდული“: „მარტო“ = ten in a row on my phone; hybrid marks 1 · 0.
  „მარტო“ is one screen for any one-step quick game (`rounds/Solo.tsx` `RoundsSolo`: the face's draw, `Ask`, `Pick` — a tap answers
  at once —, verdict, `Answer`, `Reveal` with `mine`; points by the game's own rules; `utils/soloRun.ts` + test; the best run in
  `<store>-best` on the device, `rounds/soloStore.ts`).
  „გააგრძელე!“ (2026-11-01, the plan's №10, like Don't Forget the Lyrics!; mapItem `gagrdzele`, `utils/gagrdzele.ts` + test): a folk
  song's title and the line or two before a gap — which line comes next? Four lines of the same song (none alike — `alike`, letter
  pairs), right 1000…500 by speed, 20 s; with a recording (`kutkhePool` takes) its first 12 s play first and the line asked is
  the fourth or later. The words: `data/lyricsPool.ts` — generated by `node scripts/build-lyrics-pool.mjs` from the songs' `lyrics`
  and `public/song-texts/<id>.json` (`utils/lyricLines.ts` drops singers' labels, numbers, repeat marks; a song is kept only when
  it can give a round), never edit by hand, run it again after a song's text changes. A cut = a line sung once after a line sung
  once (`cutsOf`). Tabs „მარტო · ონლაინ · ჰიბრიდული“; on one phone no options show: the teams sing or write the line from memory,
  marks ზუსტად 2 · თითქმის 1 · ვერა 0.
  „ოთხი ჰანგი, ერთი სიტყვა“ (2026-11-01, the plan's №12, like 4 Pics 1 Word; mapItem `hangebi`, `utils/hangebi.ts` + test): four
  clues, one word built from a bank of letters (`pages/games/hangebi/Bank.tsx`: a box a letter, a tap puts / gives back; a full
  word that is one of `HANGEBI_WORDS` is the pick — sent as its index, so alone it answers at once — any other says „no such
  answer“), right 1000…500 by speed. By word (40 s): the groups of „ოთხეული“ under the word that names them (`data/hangebiWords.ts`
  `KEY`; four rivers → მდინარე, a region's song titles → that region; a clue holding the answer's stem or a region's adjective is
  left out — `cluesOf`; four clues no other answer's group holds three of — `sureClues`); by ear (60 s, only when the recordings
  may be heard): a region with ≥ 4 `kutkhePool` songs, four 6 s pieces each with its own ▶ (`useSampler`), the answer the region
  (`data/hangebiPool.ts`). The first 13 `HANGEBI_WORDS` are the regions in `KUTKHE_REGIONS` order. Levels „ორივე · სიტყვით ·
  ყურით“ (`sg-hangebi-level`). Tabs „მარტო · ონლაინ · ჰიბრიდული“; on one phone the screen shows the clues, the boxes and the
  letters, the teams write the word, marks სწორი 1 · ვერა 0.
  „ექო“ (mapItem `eqo`, like Simon; `utils/eqo.ts` + test) and „მფრინავი ნოტები“ (mapItem `mprinavi`, like Staff Wars;
  `utils/mprinavi.ts` + test), 2026-11-01, both over `data/melodyPool.ts` — 42 melodies (the chant games' chants + the program's
  songs: top voice and bass as they sound, a repeated pitch once, the first 40 notes) made by `node scripts/build-melody-pool.mjs`,
  never edit by hand. ექო: a melody's opening (`eqoLine`, ≤ 8 different pitches = the keys) sounds even (`eqoTimed`) and is tapped
  back on coloured bars (`eqo/Keys.tsx`; `useLit` lights them through `useSnippet`'s bus `useSounding` — what plays and when); round
  r = 3 + r notes, the taps sent as one int (`encodeTaps`, base 9), 100 a note right from the start, 200 a note when whole; options
  „ფერებით / მხოლოდ ყურით“. „მარტო“ = endless Simon (`eqo/Solo.tsx`, best `sg-eqo-best`); its hybrid tab is a circle
  (`eqo/Circle.tsx`: the phone hand to hand, keys or singing judged by the host, a miss is out, the phrase grows once all who are in
  have played — `EqoRing`; kept in `sg-eqo-circle`, ✕ only pauses). მფრინავი: online = four notes of a melody on a staff, named in
  order (250 a note, half by the end, 20 s); „მარტო“ = notes fly from the right to the clef (`mprinavi/Flight.tsx`: three lives,
  faster every four right — `flightSeconds`); its hybrid = the same flight round the circle with the class's record
  (`sg-mprinavi-class-best`); clefs სოლის / ფას / ორივე, names დო რე მი / C D E (H = სი); the staff is drawn with abcjs's own signs
  (`mprinavi/glyphs.ts`, `Staff.tsx`). `RoundsPage` takes `table` — a node in place of the hybrid setup;
  `components/games/CircleNames.tsx` = the circle's names (`sg-circle`, a class in one tap), shared by both.
  „ხმის წყვილები“ (2026-11-01, the plan's №3, like Memory; mapItem `tsqvilebi`, `utils/tsqvilebi.ts` + test): cards face down, a
  sound card plays a chant's opening on the synthesizer (book notes, `voices: 0`, 6 s) or a folk song's take (`kutkhePool`, else the
  program's songs with notes — `data/tsqvilebiPool.ts`), its pair is its name or (easier) the same sound; 8 / 12 / 16 cards (three
  columns for twelve), chants / songs / both, kept in `sg-tsqvilebi-*`. The board (`tsqvilebi/Board.tsx`, `useBoardPlay`): a 3-D turn
  (`.tsq-*` in index.css), a miss closes once its sound is over, an open or found sound card plays again, a found pair keeps green or
  its team's colour; long names break between syllables (`softBreaks`, soft hyphens). Online = three boards (`fixedRounds`), the
  same deal on every phone, 30 s + 14 s a pair; 100 a pair + up to 600 for a cleared board by fewer moves; the answer is
  `encodeResult(pairs, moves)` and goes by itself — whole at once, else as the time runs out (the face's new `autoSend` /
  `sendLate`, RoundsPlayer). „მარტო“ = one board, fewest moves, the record per size and way (`sg-tsqvilebi-best-<cards>[-same]`);
  its hybrid tab = teams in turn on one phone (`tsqvilebi/Teams.tsx`, a pair goes again, kept in `sg-tsqvilebi-teams`).
  „მესამე ხმა“ (2026-11-01, the plan's №6, like Smule; mapItem `mesame`, rules `utils/trio.ts` + test, screens `pages/games/mesame/`):
  the phone sings two voices of a chant from its book notes, I sing the third. A take (`useTrioTake`): the microphone opens, my first
  note sounds while 3-2-1 is counted, the synthesizer plays the others (`setMuted`, or mine softly with „ჩემი ხმაც ჩუმად“); the take
  is laid on the score by the delay that fits best (`fitDelay`: the guess = play start + 50 ms + `LAG` 0.12 s, searched −0.1…+0.5 s)
  and scored per note (`scoreTrio`: in tune = within ¾ semitone of the note in any octave, `pcOff`/`foldNear`; a note's credit = its
  in-tune share ÷ 0.6, weighted by length; notes after a stop are not counted unless `strict`); the score shows at once, the MP3
  follows (`making`). The mirror `Lane.tsx` (karaoke lane: my notes run to the „now“ line, my voice a line folded by octaves, passed
  notes green when sung) + the book's line with the beat band (`components/learn/PartPicture.tsx`, moved out of LearnMode). Tabs
  „მარტო · ონლაინ · ჰიბრიდული“: „მარტო“ (`Solo.tsx`) = a chant of the class program or the pearls' chests (`chants.ts`,
  `ChantPicker` with 🎲), my voice, the opening (`openingEnd`: lines until ≥ 12 s, ≤ 3; a chant whose opening is all of it shows no
  choice — `openingIsWhole`) or the whole, ×0.8 „ნელა“; then %, hits, each line's share, the best per chant·voice·length on the
  device (`sg-mesame-best`), „მოუსმინე სამივეს“ (`mix.ts` `trioMix`: the others rendered offline, my take on them by the fitted
  delay, one MP3) and „კლასის ჩატში“ (`components/games/ClassSend.tsx`: a line + the voice message; `useMine` there = my classes and their program).
  Online = three rounds of a known chant's opening (`knownChants`, `fixedRounds`), every player in earphones on their own phone,
  the score = the round's points (sent as the act's `pick` 0…100, sung again before sending allowed, `strict` so a stop counts the
  rest as missed); 120 s. Hybrid (`Table.tsx`) = one phone's speaker sings one or two voices (`sg-mesame-table`), the class the
  rest; each voice's first note in turn, 3-2-1, the book's line on screen, the room recorded (≤ 290 s) and sent to the class chat.
  Its kit (`src/print/games/mesame-khma.js`, 6 sheets): 12 openings in three voices, two a page with each voice's first
  note named (the app's chant games' chants, seed 29), nine voice cards (I მთქმელი · II მოძახილი · III ბანი, three trios) with one
  back, a jury sheet (six trios × three rounds × დაწყება · ხმა · ბოლო, 0–2 each); the trios sing, the cards move on after a round.
  „ჩემი გუნდი“ (2026-11-01, like Incredibox; mapItem `gundi`, the hub opens its tab by `requestOpen('gundi',
  'online' | 'table')`; rules `utils/gundi.ts` + test, screens `pages/games/gundi/`): a little theatre of six (`Stage.tsx`, SVG,
  moved by rAF without React) — მთქმელი, მოძახილი, ბანი stand (the book's voices I–III), ტაში, დოლი, ფანდური sit — over a folk
  song's phrase that goes round (`loopsOf`: 6–22 s, on a bar line when the song's meter is sure — `songMeter` —, its end going back
  into its start, ≤ 3 a song; the songs = `SONG_ITEMS` with notes but 9 and 10, `gundi/songs.ts`). Each role has variants
  (`VARIANTS`: the bass ჰანგი / ბურდონი, claps, drum, panduri patterns — `trackOf`; the syllables a class says, `patternWords`). The
  engine `gundi/engine.ts` (`GundiStage`: a role joins at once, a new phrase at the pass's end; sounds `gundi/sounds.ts` — clap,
  drum, Karplus–Strong panduri; a take ≤ 120 s rendered offline from its log, `renderTake`). Tabs „სცენა“ (`Studio.tsx`: ▶, 🎲
  `randomStage`, ● → save or the class chat) and „ჰიბრიდული“ (`ClassStage.tsx`: each role phone / class / nobody — `CLASS_PARTS`;
  the conductor's screen: the class's first notes, 3-2-1, a class group tapped comes in at the next pass, beat dots, the players'
  syllables, the book's lines with the beat band, the room recorded ≤ 290 s). Device keys `sg-gundi`, `sg-gundi-klasi`,
  `sg-gundi-tab`. Its kit (`chemi-gundi.js`, 6 sheets): the eight songs' phrase 1 in three voices between repeat signs (first
  notes, the drone, the count), six role cards with the app's own figures (`FigureCard` through esbuild + react-dom/server) and
  every pattern's syllables in 2 and 3, twelve conductor's cards (a little stage of who is in; „ფინალი“ kept aside), the ensemble
  map (six roles × eight passes). `music.js` since: a score's voices on a 32nd's grid counted from its start (`onGrid` — a fast run
  no longer pushes its voice late) and a staff too full for its box is drawn again smaller.
  „ჩამოთვალე!“ (2026-11-01, the plan's №9, like Sporcle; mapItem `chamotvale`, rules `utils/chamotvale.ts` + test, screens
  `pages/games/chamotvale/`): name every member of a list against the clock (`chamoSeconds`: 15 s + 8 a member, 40–150 s). 17 lists
  in `data/chamotvaleLists.ts` (five topics: საქართველო, სარწმუნოება, მუსიკა, მსოფლიო, პატარებს; a member's `alt` names, a box's
  `hint` — a date, a value, a kind —, a list's `also` = notes for near misses; `kutkheebi` = the songs map's 13 regions in
  `KUTKHE_REGIONS` order, `map: true` fills the map). Written by Claude from well-known facts and the app's data, unchecked — the
  page says so. Matching (`tryName`): while typing only a whole strict name counts (letters only), and it waits while another
  unfound member's name goes on from it; a member's own longer name typed after its short one is swallowed (`continuesForm`,
  Entry's `tail`); Enter tries the lenient form (a last ი dropped), the `also` notes, then one or two letters' slip
  (`editDistance`, `slipsFor`) when only one member is that near. Latin typing turns Georgian; the screen keys
  (`sg-chamotvale-keys`, on by default on touch phones; `GeoKeyboard onSpace` adds „ჰარი“) stick to the screen's bottom. Tabs „მარტო ·
  ონლაინ · ჰიბრიდული“: „მარტო“ (`Solo.tsx`, the best per list `sg-chamotvale-best`); online = a round per list, the found ones
  as a bitmask (`maskOf`, ≤ 30 members), 100 each, a whole list +100 and up to +300 by time left, sent whole at once or as the
  time runs out; the reveal counts how many named each one. Hybrid (`Teams.tsx`, kept in `sg-chamotvale-teams`): 2–6 teams take
  turns on one phone (a turn's clock, a find keeps its team's colour and passes the turn, „ვერ თქვეს“ passes it, every team
  passing in a row ends it). Its kit (`chamotvale.js`, 9 sheets): ten lists a page each (the boxes with the app's hints, the
  numbered map for the regions), a blank page for the teacher's own list, the host's key on two pages with the other names
  that count, and the score sheet.
- **„ასოების ბადე“** (2026-11-01, the plan's Georgian game №3, like Word search; mapItem `bade`, rules `utils/bade.ts` + test,
  screens `pages/games/bade/`): words of a theme hidden in a square of letters, found by a finger's drag or by tapping the first
  and the last letter (`lineOf` snaps to the eight ways). Levels `LEVELS`: 8×8 · 6 words · → ↓, 10×10 · 8 · + diagonals (the
  day's), 12×12 · 9 · backwards too; `buildBade` hides each word exactly once (`countWord`), none inside another, the filler from
  the words' own letters + the alphabet. Themes `data/badeThemes.ts` = the „ოთხეული“ groups but songs/chants + five „ჩამოთვალე!“
  lists. The grid may be drawn in nuskhuri or asomtavruli (`utils/oldScripts.ts`: `toScript` moves mkhedruli by code point, shared
  with „ხუცური წარწერა“; the app's „SG Old Script“ draws them), the words stay mkhedruli and the alphabet's key
  (`AlphabetKey`) shows under the grid. Tabs „ონლაინ · ჰიბრიდული“: online = one grid a day for the whole school (`gridOfDay`,
  record `students.games.bade.days[iso]` through `useDailyRecord('bade')` — found words, `t:<secs>`, `s:<script>`; the clock
  starts at the first touch and stops while hidden) + endless extra grids of any level (not saved); hybrid (`bade/Teams.tsx`,
  rules `utils/badeTeams.ts` + test) = 2–6 teams before one screen, a team calls a word, the host draws it and taps who found it
  (or picks it in the list), 2/3/5 minutes a grid, 1–3 grids, the list shown or only the theme; ✕ pauses the clock
  (`spent` + `t0`), kept in `sg-bade-teams`; on a computer the grid stands left of the list. Its kit (`asoebis-bade.js`, 6
  sheets): twelve 10×10 grids, four a script (mkhedruli, nuskhuri, asomtavruli — the old ones with the key strip), two a page
  cut into A5 cards; the big key (33 letters in three scripts + their old names) with two own grids behind it (not cut), the
  answers with coloured capsules.
- **„ხუცური წარწერა“** (2026-11-01, the plan's Georgian game №4, like Cryptogram; mapItem `tsartsera`, rules `utils/tsartsera.ts`
  + test, screens `pages/games/tsartsera/`): a known line in asomtavruli or nuskhuri (`TS_SCRIPTS`), an empty box under each old
  letter; the player names today's letter of each (`Guesses` keyed by the true letter — one guess fills all its boxes, a guess
  used under another letter moves). Lines `data/tsartseraLines.ts` (68: Rustaveli, poems from the app's მთქმელი texts, the fathers'
  sayings, proverbs written by Claude and unchecked — the page says so; only today's 33 letters, `usable`; ids stay, add at the
  end of a kind). Ways (`sg-tsartsera-mode`): „საიდუმლო“ = 1–3 letters given (`givenLetters`), wrong guesses allowed,
  „შეცდომები“ shows them for a hint; „გასაღებით“ = the key under the board, a wrong letter refused. Tabs „ონლაინ · ჰიბრიდული“:
  online = one line a day for the whole school (`lineOfDay`, record `students.games.tsartsera.days[iso]` through
  `useDailyRecord('tsartsera')` — `t:` secs, `h:` hints, `s:` script, `m:` mode; the way there in `sg-tsartsera-now`) + endless
  extra lines (`sg-tsartsera-seen`); the letters a player read themself, without a hint, are kept per script
  (`sg-tsartsera-known`, „შენი ანბანი“). Hybrid (`tsartsera/Teams.tsx`, rules `utils/tsartseraTeams.ts` + test) = „სასწაულების
  ველი“: teams in turn call a letter — present = a point a box and the turn stays, absent = it passes; a team may read the line
  (right = the boxes left + `READ_BONUS` 5, wrong = it opens for nobody); 3/5/7 lines, a turn's clock 0/30/45/60 s, kept in
  `sg-tsartsera-teams`; the screen keyboard's back key is „უკან“ (`GeoKeyboard` `backLabel`), on a computer the board stands
  left of the keys. Its kit (`khutsuri-tsartsera.js`, 6 sheets): twenty lines four a page (asomtavruli 1–12, nuskhuri 13–20,
  each page with the key strip; the kit's `script` sizes the boxes to fill the page and stops the build on an overflow), the
  signature in old letters too („ვინ თქვა?“), a secret letter of one's own, the big key with an asomtavruli copybook behind it,
  the answers and the class game's sheet (letters called, the teams' points). The old scripts' fonts, key strip and big key are
  shared with „ასოების ბადე“'s kit: `src/print/oldScript.js`.
- **„დროის ხაზი“** (2026-11-01, the plan's Georgian game №7, like Timeline; mapItem `khazi`, rules `utils/khazi.ts` + test, screens
  `pages/games/khazi/`): an event without its year is put into a line of cards in time order — between, before or after; the year
  opens and judges, a wrong card still joins at its right place, marked (the line stays true). Cards `data/khaziCards.ts` (105, four
  decks: ისტორია h1–h30 and კულტურა k1–k26 written by Claude, unchecked — the page says so; ქართველები = the births of `MTKMELI_AUTHORS`
  and of `ANCESTORS` with a year; წირვის რიგი t1–t18 = the Liturgy's parts, `when` = their place, label „№ N“; ids stay, add at the
  end). Equal years fit either side (`fits`). Tabs „ონლაინ · ჰიბრიდული“: online = the day's line for the whole school (`dealOfDay`:
  ten cards of the three year decks, distinct years, ≤ 4 a deck; record `students.games.khazi.days[iso]` through
  `useDailyRecord('khazi')`, the marks `r:<0/1 a card>`; the line on the way in `sg-khazi-now`) + the endless game of one deck with
  three lives, its best per deck on the device (`sg-khazi-best`). Hybrid (`khazi/Teams.tsx`, rules `utils/khaziTeams.ts` + test) =
  2–6 teams in turn on one screen: right = a point and the card in the team's colour, the turn always passes, goal 5/7/10, the
  round goes to its end; turn clock 0/30/60 s, „წინა სვლის გაუქმება“, kept in `sg-khazi-teams`; on a computer the line stands left
  of the card. Its kit (`drois-khazi.js`, 9 sheets): eighteen cards of each deck (the event in front, the year + note behind), two
  sheets a deck, rules with a drawn line.
- **„ჩემი ვაზი“** (2026-11-01 as a game; **since 2026-11-09 no game** — the user: „თამაში აქედან ამოიღე … სამაგიდო და ჰიბრიდული
  მოსპე … ჩვევებს თავში … ჩვევების მოტივაციად … კონცეფცია არ შეცვალო“, answer „სრული, ყველაფერი ღია“): it heads „ჩვევები“
  (`components/habits/vine/HabitVine.tsx` first in `ChvevebiContent`, so the path page, the orb's habits and a teacher's look at a
  student all show it) — the picture with the mood and three numbers, the month's bunch bar, the last 14 days; „როგორ იზრდება ვაზი“
  opens from a round ⓘ at the picture's top right in a kit `Sheet` (a guest's line there too), and the „დღეს“ card is gone (the user,
  2026-11-09: „ჩახსენი … ინსტრუქცია პატარა ნიშით … მარჯვნივ მაღლა“); the old „ჩვევების მონიშვნა“ button is gone. Off the hub: its `GAMES` entry, the class's „რთველი“
  (`Harvest.tsx`), `VaziGame`, the `vazi` open target and the kit `chemi-vazi.js` were removed. Rules `utils/vazi.ts` + test
  unchanged, picture `utils/vineShape.ts` + `habits/vine/VineArt.tsx`, data `habits/vine/useVine.ts`: every member's vine grows from
  what they did — nothing new is stored, it is
  read from `students/{uid}` (`deedsOf`: habits ticked, daily games `done`, the learning mode's parts by `at`, drills'
  last days; a guest's from the device's `sg-<game>` daily records only). A deed = a leaf, ≤ `LEAF_CAP` 8 a day;
  a month's leaves give bunches at `BUNCH_AT` 12 · 30 · 50, green that month, ripe (purple and golden by month) after; the season
  runs from November (`seasonOf`), earlier seasons' bunches are in the qvevri (`cellar`). The wood grows from every leaf ever
  (`leaves`), the leaves drawn are the last `RECENT_DAYS` 30 days' (`recent`, picked over all the wood by `leafPlaces` — a thin vine
  loses them all over); three idle days yellow it (`yellowShare`), a month bare, never dead. No rules change.
- **„ჩაიცვი ქართულად“** (2026-11-01, the plan's Georgian game №8, like Dress-up; mapItem `chaitsvi`, rules `utils/chaitsvi.ts` +
  test, screens `pages/games/chaitsvi/`): dress the chokha — or the Georgian dress — part by part in the order it is worn, against
  the clock. Parts, pictures and stories are „ჩემი სამოსი“'s (`SAMOSI_PARTS`, `KABA_PARTS`; the dress only while its pictures are
  published — `useKaba`); the order is `CHOKHA_STEPS` / `KABA_STEPS` (a part's `needs` + the `why` said when it comes too early; the
  chokha's hat = one of `HATS` a game, `pickHat(seed)`); a part too early goes back and costs `PENALTY_MS` 3 s. `DressBoard`
  (`Dress.tsx`): 3-2-1, then the tray in a shuffled order (`shuffled(seed)`), the figure filling as „ჩემი სამოსი“'s layers. Tabs
  „ონლაინ · ჰიბრიდული“: alone (`Solo.tsx`: with names or „მხოლოდ სურათებით“, the best per way in `sg-chaitsvi-best`, then every
  part's story) and teams in turn on one phone (`Teams.tsx`, `newDressTeams`/`recordTurn`/`ranking`, kept in `sg-chaitsvi-teams`,
  ✕ only pauses) — or a real chokha, the host tapping each part as it goes on. Its kit (`chaitsvi-qartulad.js`, 6 sheets): two
  paper dolls drawn at 1:1 in `src/print/dolls.js` (a piece = its drawing + the shapes its grey cut line goes round,
  `halo`), the chokha's ten pieces (four hats) and the dress's five, their backs mirrored with what each goes on after (`afterOf`,
  read from the app's `needs`), the host's sheet (reasons, stories, „რომელი ქუდი?“) with the scores behind it.
- **„სამი დამწერლობა“** (2026-11-01, the plan's Georgian game №2, like Duolingo; mapItem `anbani`, rules `utils/anbani.ts` + test,
  screens `pages/games/anbani/`): the old scripts learned step by step. A script's path = nine steps (`UNITS`): seven of letters,
  most frequent first so words come early (`LETTER_UNITS`: აეიმდ · ოსრლბ · ნვგთუ · კცხშქ · ტყწპზ · ჩძჯღ · ფჭჰჟ), then words
  (`WORDS_UNIT`), then lines (`LINES_UNIT`). A lesson (`buildLesson`, `Lesson.tsx`) = a new letter met („intro“: the three scripts
  and its old name), asked both ways (`pick` old → today's, `find` today's → old), traced with a finger (`trace`, `Trace.tsx`: the
  app's „SG Old Script“ drawn faint; the check paints letter and ink on 120 px masks — `traceScore`: ≥ 60 % of the letter covered,
  ≥ 70 % of the ink on it; „გამოტოვება“ after two misses), words of the letters learned so far (`readable`; four options) and a
  line's words put in order (`order`). Three hearts (`HEARTS`): a miss costs one and the exercise comes back once at the end
  (`answered`); none left — „თავიდან“. The words (`data/anbaniWords.ts`) = „დღის სიტყვა“'s answers + „ოთხეული“'s groups but the
  songs' and chants' titles; the lines = „ხუცური წარწერა“'s of 3–7 words. Progress is the daily record (`useDailyRecord('anbani')`,
  a day's `guesses` = the lesson ids done, `a1`…`a9` / `n1`…`n9`, `ap`/`np` = practice), so a step is done once its id is anywhere
  (`unitsDone`) and the streak is `streakOf`; the letters missed most stay on the device (`sg-anbani-weak`, `updateWeak`) and lead
  „გაიმეორე ნასწავლი“ (practice). Tabs „ონლაინ · ჰიბრიდული“: the path (`Path.tsx`: script chips `sg-anbani-script`, streak / today /
  steps, nine round steps zig-zag) and „სწრაფი კითხვა“ (`Teams.tsx`, rules `ReadTeams`: an old letter, word or line on one screen,
  the host taps the team that read it first — a line 2 points —, the key strip shown or hidden, 10/15/20, kept in
  `sg-anbani-teams`; on a computer everything larger). Its kit (`sami-damtserloba.js`, 11 sheets): the big key + an asomtavruli
  copybook, a nuskhuri copybook + „ჩემი გზა“ (both paths to colour, a six-week streak calendar, the master's badge), a reading sheet
  a script (each step's letters and six words of the letters so far, then twelve long words and six lines with the key), 99 letter
  cards (33 × 3 scripts, number + old name in the corner, one back) for „სამეული“ (Happy Families), „ჰოპ!“ (Snap) and memory, the
  answers and the class game with two score tables.
- **„ციხის გასაღები“** (2026-11-01, the plan's Georgian game №12 „ტაძრის გასაღები“ turned into castles — no church pictures; like an
  Escape room; mapItem `tsikhe`, rules `utils/tsikhe.ts` + test, screens `pages/games/tsikhe/`): four castles (`data/tsikheRooms.ts`:
  ნარიყალა ადვილი, ანანური and გონიო საშუალო, ქაჯეთის ციხე რთული — written by Claude, unchecked, the page says so), five doors each, then
  the gate. A door is a lock (`Door.kind`): word (may carry an old-script inscription, read with `components/games/KeyStrip.tsx`, moved
  out of anbani), code (padlock wheels; the old letters' numbers ა1…ჩ1000 — `NUMERALS`), pick, listen (a chant's or a song's opening
  from the book notes on the synthesizer — `tune`, the test checks it is in `MELODY_POOL`), order, echo (the bells of „ექო“). A door
  opened gives a letter of the key word, the five scrambled (`piecesOf`); the gate = putting them in order. 30 minutes counted up
  (`Clock {spent, t0}`, `t0` 0 = paused), hints 1 + 1 + 3 min (the third is the answer), a wrong try 30 s; the clock waits while a
  door's note shows (`solved`); ★★★ in time without hints, ★★ in time, ★ late. Tabs „ონლაინ · ჰიბრიდული“: online (`Solo.tsx`) = alone
  or friends round one phone, the run in `sg-tsikhe-run` (✕ pauses), the best per castle `sg-tsikhe-best`; hybrid (`Teams.tsx`,
  `TsikheTable`, kept in `sg-tsikhe-table`) = 1–6 teams (or the whole class as one) with the printed cards and the host's phone as
  the locks — a team brings its answer, the host taps the team and tries it on its door (options and items in the cards' order: the
  seed is `printSeed(room)`), then hands the next card; one clock, each team's own penalty, the first through the gate wins. Its kit
  (`tsikhis-gasaghebi.js`, 13 sheets): a castle = two sheets of four 99×140 mm cards (five doors + the gate, each from №2 showing the
  piece the door before gave; the castle's story; its scroll — the old script's key, ნარიყალა's with the numbers), a teacher's page a
  castle (answers, both hints, the tune's opening on a staff, the bells' phrase, the notes to read aloud), the teams' sheet and the
  hint tokens (two hints + one answer a team). A door card's empty part holds a faint castle (`.ts-fill`, dropped when too small).
- **„წინაპრის გზა“** (2026-11-01, the plan's Georgian game №10, like Choose Your Own Adventure; mapItem `tsinapari`, rules
  `utils/tsinapari.ts` + test, screens `pages/games/tsinapari/`): a real ancestor's life told as forks — at each one three ways, the
  one the ancestor took and two what-ifs, each with where it would have led (`then`) and what really happened (`real`). Four stories in
  `data/tsinapariStories.ts` (ფილიმონ ქორიძე, კარბელაშვილები, ექვთიმე კერესელიძე, არტემ ერქომაიშვილი; 5–8 forks each, their facts from
  the app's „წინაპრები“ biographies — `ancestor` = the bio's id —, the scenes and what-ifs written by Claude, unchecked, the page says
  so). The ways' order a fork = `choiceOrder(seed, step)`; stars by the ways the ancestor took (`starsOf`: all but one ★★★, half ★★).
  The monogram (`Medallion`) is the initials in asomtavruli — no portraits, and no ქ (its old capital looks like a cross). Tabs
  „ონლაინ · ჰიბრიდული“: alone (`Solo.tsx`: the run in `sg-tsinapari-run`, ✕ pauses, the best per story `sg-tsinapari-best`, the end shows
  the real path and opens the ancestor's biography when its section is open) and the class (`Teams.tsx`, `PathTable`, kept in
  `sg-tsinapari-table`): teams hold up their ა ბ გ cards, the host taps each team's letter, „რა მოხდა სინამდვილეში?“ gives a point to
  the ancestor's way (a tap after it mends a slip), or the whole class as one team picks a way. Its kit (`tsinapris-gza.js`, 13
  sheets): each story a gamebook of four pages (§ 1 + one § a way, numbers shuffled by a seed of its id; the print's script flows the
  sections over the pages, a § may go on in the next column but never over a page, a tight last page drops its note lines first,
  then the type steps down, room left becomes more note lines), the book's own „ჩემი გზა“ strip, ა ბ გ cards for six teams (the
  letter on both sides, the back in the team's colour), „ჩემი გზა“ for all four stories with „ჩემი წინაპრის გზა“ (ask the family)
  and the class's score sheet behind it, the teacher's key (the letters there are the book's; the app's hybrid shuffles anew).
- **„ნუ იტყვი!“ and „ერთი მინიშნება“** (2026-11-01, like Taboo and Just One; mapItems `tabu`, `minishneba`, the hub opens their tab by
  `requestOpen('tabu' | 'minishneba', …)`): one deck for both — `data/tabuCards.ts`, 180 cards in 12 themes (`TABU_THEMES`), a word +
  five forbidden words from the vaguest to the most telling (written by Claude, unchecked — the pages say so; one word a card, none
  holding another — the test checks it). „ნუ იტყვი!“ (`utils/tabu.ts` + test, `pages/games/tabu/`): „ონლაინ“ = the day's 20 cards for
  the whole school (`dayDeal`), the forbidden words come one by one as clues and the word is typed into letter boxes (`LetterBoxes`,
  `WordField` — the screen keys of `sg-chamotvale-keys`): 5 points with the first clue, one less a clue, a wrong word opens the next,
  after the fifth the card is lost (`tryWord`); the day's record `students.games.tabu.days[iso]` through `useDailyRecord('tabu')`
  (`p:<a digit a card>`, `pointsOf`), the run in `sg-tabu-now`; after the day free cards by theme (`sg-tabu-themes`), stats, share and
  the hub's meta line (`tabuMeta`); the vine counts it. „ჰიბრიდული“ (`tabu/Teams.tsx`, `TabuTable`, kept in `sg-tabu-teams`, settings
  `sg-tabu-table`): 2–6 teams, the explainer's phone shows the card to them and to a watcher of the next team; გამოიცნო +1 · აკრძალა −1 ·
  გამოტოვება −1 or 0; 60/90/120 s; 10/20/30 points; the turn's list can be mended before its points; the winner at the round's end
  (`tabuWinner`). „ერთი მინიშნება“ (`utils/minishneba.ts` + test, `pages/games/minishneba/`): thirteen cards (`JO_CARDS`), one try a
  word: right +1, wrong loses the next card too (the last: a won one), „არ ვიცი“ only this one (`judgeGuess`), the original's scale
  (`joVerdict`). Alone (`Solo.tsx`; `sg-minishneba-run`, `-seen`, `-best`): the clues are a card's forbidden words with the last one or
  two struck as „the same“ (`newJoRun`). The class (`Table.tsx`, `JoTable`, `sg-minishneba-table`): 3–8 names, one phone goes round —
  each giver opens the word and writes a clue in secret, the same ones and parts of the word strike themselves (`judgeClues`, `baseOf`:
  plural and last vowel off), the givers then check the notes and strike by hand what the app missed (`strikeClue`, `off`, `notesOf`),
  the phone goes to the guesser, a reveal can be mended (`mendGuess`). Kits: `nu-itqvi.js` (14 sheets: the 180 cards 47×66 mm,
  sixteen a sheet, + 12 blank, a score sheet, an example card on the cover) and `erti-minishneba.js` (11 sheets: 60 cards of five
  numbered words — 300 nouns hand-picked from the „ამიხსენი“ bank, five themes a card, the build stops if one leaves the bank —, 3
  blank, eight A6 clue boards whose back is the board turned down, a score sheet of ten games with the scale).
- **„პანტომიმა“** (2026-11-01, like Charades; mapItem `pantomima`, the hub opens its tab by `requestOpen('pantomima', 'online' |
  'table')`; rules `utils/pantomima.ts` + test, screens `pages/games/pantomima/`): 150 words in eight themes (`data/pantomimaCards.ts`
  `PANTO_THEMES`, each with the verb that says how it is shown — დაუკარი, იცეკვე, გადაიქეცი, ითამაშე, იმუშავე, ჩაიცვი, მიირთვი,
  გაითამაშე; written by Claude, unchecked — the page says so; no saint to act). Online = a quick-games room (`pantomima` in
  `ROUND_GAMES`/`ROOM_GAMES`/the rules' list/the Worker's titles): the host is the actor in the room's call, the word only on their phone
  (the face's new `Secret` hook — RoundsHost shows it under `Ask`, since `publicView` hides `secret` fields from the host too), the
  players pick it out of four of its theme (`drawPantomima`, `PANTO_RULES`: 60 s, 1000…500 by speed; `talk` = the little ones' way, set
  by the host's draw). Device keys `sg-pantomima-themes` / `-talk` / `-seen` (`pantomima/store.ts`). „ჰიბრიდული“ = `PantomimaTable`
  (`Table.tsx`, kept in `sg-pantomima-game`, settings `sg-pantomima-table`): 2–6 teams, 1/1.5/2 minutes, 1–3 rounds; the actor holds the
  phone („გამოიცნეს“ / „გამოტოვება“), or „შუბლზე“ — a 3-2-1 lead, then the word huge on a full-screen face (`Forehead`, z-75), a nod
  down = guessed, up = skipped (`facingOf` = cos β · cos γ, the screen's up-component in both ways of holding; `readTilt` with
  hysteresis, armed only once the phone stands; iPhones ask `DeviceOrientationEvent.requestPermission` in the tap), the screen's halves
  tap the same; the turn's list can be mended before its points; a skip costs nothing. Its kit (`pantomima.js`, 12 sheets): the 150
  cards 47×66 mm, sixteen a sheet (the verb in the theme's band, the word big, two words on two lines) + 10 blank, the theme on the
  back's strip, a score sheet (12 rounds × 6 teams, the app's settings to tick) and rules with the forehead and little ones' ways and
  the customary signs.
- **„ვინ ვარ მე?“** (2026-11-01, like Guess Who? and Headbanz; mapItem `vin`, the hub opens its tab by `requestOpen('vin', 'online' |
  'table')`; rules `utils/vin.ts` + test, screens `pages/games/vin/`): 50 famous Georgians in `data/vinPeople.ts` (all deceased; sex,
  birth year, kinds, the lari note, 4–5 facts — written by Claude, unchecked, the pages say so; ids stay). 19 ready yes/no questions
  (`VIN_QUESTIONS`: 12 „who“ from the kinds + 7 „born before“ `VIN_YEARS`, none anybody's year). Alone (`Solo.tsx`): the day's person
  for the whole school (`hiddenOfDay`, each once in a round of 50 days) among 24 names (`dayRun`; `boardFor` leaves out the hidden
  one's twins — people every question answers alike), the questions in a sheet, each answer greys the board out (`ruledOut`), a name
  tapped is a guess and a question too, 20 at most; the record `students.games.vin.days[iso]` through `useDailyRecord('vin')` —
  `guesses` = the asked `q:<id>` / `g:<person>`, so the day goes on on any phone; then free games of 24 or all 50 (`sg-vin-free`),
  stats, share, the hub's meta (`vinMeta`); the vine counts it. „ჰიბრიდული“ (`Table.tsx`, kept in `sg-vin-game`, settings
  `sg-vin-table`): 2–6 teams, 1–3 rounds, a turn's clock none / 2 / 3 min (`VIN_SECONDS`); the guesser's back to the screen or the phone
  on the forehead, the class sees the name and the facts and answers; „+1 კითხვა“, „გამოიცნო!“ (the guess is the last question),
  „კითხვა −1“, „ვერ გამოიცნო“; 3 points within 5 questions, 2 within 10, 1 within 20 (`vinPoints`); a phone on its side gets the
  controls in one row and the facts in two columns (`useShort`). Its kit (`vin-var-me.js`, 9 sheets): 50 cards + 4 blank, nine a
  sheet — the name, role, birth, facts and the yes-tags all on the front (the back faces the guesser) —, the board of „ვინ
  ჩაიფიქრა?“ (two players: a row a person, the tags as dots in the questions' columns, so a „no“ crosses out a column), the question
  counter (twenty circles a turn in the points' colours) and the rules of three games (forehead, the duel, „ფაქტებით“ 5…1).
- **„საიდუმლო სახელები“** (2026-11-01, like Codenames; mapItem `saidumlo`, the hub opens its tab by `requestOpen('saidumlo', 'online' |
  'table')`; rules `utils/saidumlo.ts` + test, screens `pages/games/saidumlo/`): 25 words on a board, a hidden key says whose each is.
  Alone (`Solo.tsx`): the app is the captain — the day's board for the whole school (`soloOfDay`) gives four clues one after another,
  each a group of „ოთხეული“ with its count („მწერლები და პოეტები · 3“, sizes 3·3·2·2); `buildSolo` keeps the songs' and chants' title
  groups off the board (`TITLE_FAMILIES`), puts on it no other word of a clue's group, one group of a family, and no word whose stem the
  clue's name holds (`stemIn`: „სიკეთე“ in „ქართველის სიკეთეები“) — fifteen other groups' words around them, one the trap. A word of a
  later clue counts too, four misses or the trap lose; ★★★ without a miss. The day's record `students.games.saidumlo.days[iso]`
  through `useDailyRecord('saidumlo')` (`guesses` = the words touched), then free boards (`sg-saidumlo-free`), stats, share
  (`saidumloShare`), the hub's meta (`saidumloMeta`); the vine counts it. The class (`Table.tsx`): one phone (or the class's screen) is
  the board of a four-digit code (`boardOfCode` over `data/saidumloWords.ts` = the „ამიხსენი“ bank's one-word cards but songs, saints
  and ancestors, ≤ 3 a theme; the key by `sidesFor`: the first team 9, the other 8, nobody's 7, the trap 1); the captains type the
  code in „კაპიტნის გასაღები“ on their own phones — the same words and key come up, nothing is sent (one phone only: 🔑 behind a
  confirm). A touch opens a word: a team's own keeps the turn, any other passes it, the trap loses (`tableView` over the moves);
  „სვლის დასრულება“, undo, a turn's clock none/1/1.5/2 min (`TURN_SECONDS`), wins counted across boards; kept in `sg-saidumlo-game`
  (✕ only pauses), settings `sg-saidumlo-table`; a phone on its side puts the teams and buttons beside a board that fills the height
  (`useShort`, the tiles' `size="fill"`). Its kit (`saidumlo-sakhelebi.js`, 9 sheets): 120 word cards 48×42 mm with a word on each
  side (240 words, every theme in turn, the word also upside down for the far side), 24 key cards with a key on each side (48, the
  app's `sidesFor`, half blue first, the frame in the first team's colour, ▲ = the row farthest from the captains), 27 covers (9 + 9
  of the teams — the first team takes nine —, 8 passers-by with one spare, the trap) and the turn card (blue / red); every colour also
  has its mark (waves, flame, footprints, a bolt) for a print without colour.
- **„უცხო სოფელში“** (2026-11-01, like Spyfall; mapItem `utskho`, the hub opens its tab by `requestOpen('utskho', 'online' | 'table')`;
  rules `utils/utskho.ts` + test, screens `pages/games/utskho/`): everybody knows the place but the stranger. 30 Georgian places in
  `data/utskhoPlaces.ts` (seven roles, five villagers' answers vaguest first, a note; `icon` = a lucide name of `UtskhoIcon`, the app's
  `PLACE_ICON` holds them all; written by Claude, unchecked — the pages say so; no answer holds its place's name — the test checks it;
  ids stay). Alone (`Solo.tsx`): I am the stranger — the day's place for the whole school (`placeOfDay`: each once in a round of 30
  days, `dayDeal` = it among 25 by name), the answers come one by one; 10 points, an answer more −1, a hint (`HINT_CUT` 4 places crossed
  out, three hints) −1, a wrong guess −2 (behind a confirm), three wrong lose (`soloView`, `soloStep` keeps only steps that do
  something). The day's record `students.games.utskho.days[iso]` through `useDailyRecord('utskho')` (`guesses` = the steps: `a`, `h`,
  `g:<place>`), then free games (`sg-utskho-free`), stats, share (`utskhoShare`: 💬💡❌✅), the hub's meta (`utskhoMeta`); the vine
  counts it. The class (`Table.tsx`, `UTable` kept in `sg-utskho-game`, minutes 6/8/10 in `sg-utskho-table`, names = `CircleNames`,
  3–12): the phone goes round — „მე ვარ X — ბარათის ნახვა“, the card (`SecretCard`: the place + a role or „უცხო!“, both alike from
  afar; on its side the icon beside the words), „დავიმახსოვრე“; the last card starts the clock (`dealNext`). Play: the clock, who asks
  first, every place listed, „ჩემი ბარათის ხელახლა ნახვა“; „ბრალდება“ stops the clock (who accuses — once a round, `accusers` —, whom,
  „ყველა თანახმაა“ or `accusationFailed`), „უცხო ვარ“ (who are you — only the stranger goes on —, the place, `guess`); the time over =
  the village's one vote or „ვერ შევთანხმდით“ (`timeout`); ✕ pauses the clock. Points as the original (`roundPoints`: the village 1
  each, the accuser 2; the stranger 2, or 4 for the place or an early wrong vote), the end shows every role, „შემდეგი რაუნდი“ never the
  same stranger twice running (`nextRound`), „დასრულება“ = the podium. Its kit (`utskho-sopelshi.js`, 18 sheets): 210 place cards
  63×52 mm (two places and one „უცხო“ a sheet, one back for all), eight A6 lists of the places, the score sheet (12 rounds × 8 players);
  the kit checks its points against `roundPoints` and stops the build if the app's ever change.
- **„ნახატობანა“** (2026-11-01, like Pictionary; mapItem `nakhati`, hub id `nakhatobana`; rules `utils/nakhati.ts` + test, the lines
  `utils/ink.ts` — a drawing as text: strokes on 1000×1000, colour + width digits, 4 base64url characters a point, ≤ 40 000 —
  drawn by `components/games/Ink.tsx` (`InkPad` with 7 colours + eraser, 3 widths, undo, clear, `aside` = the tools beside it on a
  phone on its side, `extra`; `InkView` still / `grow` / `replay`; `inkPng`), screens `pages/games/nakhati/`): 154 words in seven
  themes of 22 (`data/nakhatiWords.ts`, a note each, written by Claude, unchecked — the pages say so; no church thing to draw —
  the test checks it). Online = a quick-games room (`nakhati` in `ROUND_GAMES`/`ROOM_GAMES`/the rules/the Worker's titles): the
  host is the artist — the word only on their phone (`Secret`), they draw on the face's new `Tool` (RoundsHost renders it; it
  calls the room's new move `edit` → `editRound`: only the round asked now, same kind, valid) about once a second, the round's
  `ink` goes out in the view and grows on every phone; players pick the word out of four of its theme (`otkhiPoints`, 90 s); a
  round's rules may have `spent` (what it keeps once passed — nakhati drops its lines, so host/state stays small); the face's
  `hostLine` replaces the room setup's „წამყვანი“ line. „მარტო“ (`Riddle.tsx`): one of three words (`threeToDraw`) or one's own,
  drawn full screen, sent to a class chat as kind `draw` (`sendDrawMessage`: `ink`, `ans` = the word folded by `foldWord` — not
  secret, just not readable by chance —, `theme` = the theme's name; rules allow kind `draw` with those three fields' sizes) or
  saved/shared as PNG; the draft stays in `sg-nakhati-draft`. The chat shows it as `components/classes/DrawRiddle.tsx`: replay,
  a box a letter, a guess checked on the phone (`sameWord`: the word, or it without the last vowel), „ვნებდები“; what this phone
  guessed in `sg-nakhati-solved`; the tab also lists the classmates' drawings from the class chats (folded). „ჰიბრიდული“
  (`Table.tsx`, `NakhatiTable` kept in `sg-nakhati-game`, settings `sg-nakhati-table`): 2–6 teams, the artist draws on the board
  (the phone in the host's hand) or on the screen; peek → „სხვა სიტყვა“ → 60/90/120 s → „გამოიცნეს!“ / „ვერ“; after every
  circle, if chosen, „ყველა ხატავს“ (every team's artist, the same word, the host taps who guessed first); a turn's result can be
  mended; 2–4 circles. Themes, seen words: `sg-nakhati-themes` / `-seen`. Its kit (`nakhatobana.js`, 7 sheets): „სახატავი გზა“
  (56 squares, 7 a row, every row each theme once, ★ = „ყველა ხატავს“, start/finish), 22 cards of seven words — one a theme,
  shuffled with a seed — + 5 blank, six standing pawns in the app's team colours, a die net, drawing frames, the rules.
- **„საგალობო ლოტო“** (2026-11-01, like Bingo; mapItem `loto`, hub id `sagalobo-loto`; rules `utils/loto.ts` + test, screens
  `pages/games/loto/`): a card of nine names three by three (`cardOf(seed, seat, n)`: the least used names first, every card a
  different set; `LINES` = 8, `linesOf`, `lineCells`, `toLine`). Online = a quick-games room (`loto` in `ROUND_GAMES`/`ROOM_GAMES`/the
  rules/the Worker's titles): 13 rounds, every name once (`lotoRounds`); a seat's card comes from the round's seed and the seat, and
  the marks ride on from round to round inside the round itself (the rounds engine's new `carry`; `points` now gets the seat): a
  pick on my card = 100 + up to 100 by speed, each new line +300 („საგანძური!“), `NOT_MINE` = „ჩემს ბარათზე არ არის“. The face's new
  `keepPick` keeps the card on the phone after sending; `Reveal` and `verdict` get the seat, `Reveal` the names (the host: who
  closed a line, who is one short). Decks (`loto/decks.ts`, `sg-loto-deck`): chants — the pearls' known chants without
  `PLAIN_OPENINGS` (`data/lotoKit.ts`: openings on a reciting tone cannot be told by their sound — `plainOpening`, the test checks
  the list against the notes), the class program's first — on the synthesizer, 16 s from the start; songs and regions only while
  the recordings may be heard. „მარტო“ (`Solo.tsx`, `newLotoSolo`/`soloAnswer`): my card against the deck in a random order, a wrong
  tap erases my last mark and puts it back, a piece of mine let pass comes again; the run in `sg-loto-solo`, the best time per deck
  `sg-loto-best`. „ჰიბრიდული“ (`Table.tsx`, `LotoTable`, kept in `sg-loto-table`): one phone plays; printed cards (`kitCards`: 30
  cards over `LOTO_KIT`'s 20 chants, seed `KIT_SEED` 1501 — never reorder that list) are checked by their number (`checkKitCard`),
  own cards by the names tapped (`checkNames`); the wins with undo. On a phone on its side the card stands beside the rest
  (`Card.tsx` `side`, `useShort`, `CARD_SIDE`). Its kit (`sagalobo-loto.js`, 10 sheets): the 30 cards 98×90 mm six a sheet (each
  name with its service's colour, the number behind), the host's list of the 20 openings on staves, 20 slips to draw, „რა ჟღერდა“
  (four games a side: the order written by each chant — a line counts when its three names have numbers), six blank cards.
- **„საგანძურის ძებნა“** (2026-11-04, the plan's №5, like Geocaching; mapItem `dzebna`, its own tabs in `DzebnaGame.tsx` — the hub
  opens one by `requestOpen('dzebna', 'online' | 'table')`; rules `utils/dzebna.ts` + test, pools `data/dzebnaPools.ts`, screens
  `pages/games/dzebna/`): stations with a task each — კითხვა („ოთხიდან ერთი“'s), კუთხე („რუკის ვიქტორინა“'s places), დრო (the earliest
  of three „დროის ხაზი“ cards), ხუცური (a „სამი დამწერლობა“ word in old letters), მოისმინე (a chant's opening on the synthesizer) — a
  letter for each solved, scrambled (`letterOrder`); the word (`huntBank`, 4–8 letters) opens the chest (`chestCheck`: whose word /
  right letters, other order / none). „ონლაინ“ (`Solo.tsx`) = the day's hunt for the school (`soloHunt`: six regions found on the map
  by three clues, then their tasks; misses cost 10/15/10 s, the clock pauses while hidden), record `useDailyRecord('dzebna')`
  (`t:`, `x:`), free hunts after, the vine counts it. „ჰიბრიდული“ (`Table.tsx`): the teacher's phone sets it up (`Setup.tsx`: 4–8
  stations, 1–6 teams, kinds, hiding places ≤ 40 letters) — the hunt is an eight-digit code (`huntCode`, two check digits), so every
  phone works out the same tasks, team words and letters and nothing is sent; „ბარათები (PDF)“ is made in the browser (`cards.ts`:
  QR cards `/?open=dzebna&h=&s=&n=<next place packed>` read by App.tsx, team slips, the key); the teacher's phone is the chest
  (`Chest.tsx`: clock, arrivals); a scanned card opens its station on a team's phone (`Station.tsx`: team picked once, 15 s wait after a
  miss) — team phones must be signed in, the games are members'. Kit `sagandzuris-dzebna.js` (8 sheets): four hunts of six stations
  in four colours (fixed seeds, no chant; an answer's letter = the station's letter of the word, the wrong ones' letters the word
  has not; an old word's key ≤ 12 letters), six 96×90 mm cards a hunt with a line for where the next hides, team sheets for any hunt,
  the key, the chest's sign and arrivals.
- **„ეზოს მსაჯი“** (2026-11-04, the plan's „ეზოს მსაჯი“, like Capture the Flag; mapItem `ezo`, hub id `ezos-msaji`, the hub opens
  its tab by `requestOpen('ezo', 'online' | 'table')`; rules `utils/ezo.ts` + test, texts `data/ezoGames.ts`, the fields' drawings
  `utils/ezoFields.ts` (one SVG for the app and the kit), screens `pages/games/ezo/`): the teacher's phone referees five yard games —
  ორდროშობანა and ლელობურთი (two teams on a clock), დამალობანა, ზღვა ღელავს (everybody for themself), კლასობანა (one at a time). The
  plan named four; ქალაქობანა (a word game elsewhere in the plan) and „ვისი სული გსურს“ gave way to the last three. Texts written by
  Claude, unchecked — the pages say so; ids stay. „ონლაინ“ (`Rules.tsx`) = each game's rules with its field, the whistle's signs
  (`EZO_SIGNALS`, ▶ plays each — `whistle(ctx, 's' | 'l' | …)` in `utils/gameSounds.ts`) and a quiz of ten (`quizDeal`: one of each
  game at least; best in `sg-ezo-quiz-best`). „ჰიბრიდული“ (`Referee.tsx`) = the referee: names by `CircleNames` (its new `label`), teams
  split fairly by the season (`splitTeams`: snake order by `strengthOf`, a player moved by a tap; „რევანში“ keeps them —
  `keepTeams`); a match (`Match.tsx`, `EzoMatch` in `sg-ezo-match`, ✕ only pauses): 3-2-1, the long whistle, +1 a team with two
  short ones, the last minute shown, the time or an early end whistles three and records the round; hide and seek (`Seek.tsx`): the
  phone counts 20/30/50 aloud with the seeker, a long whistle, 3/5/8 minutes, two long = „ყველა შინ!“, each hider tapped found /
  home, the not found win, the first found seeks next; the sea (`Sea.tsx`): `seaWaves` 6–18 s (`seaStop`), „გაშეშდი!“ with a theme
  of `EZO_FIGURES` (never the last one twice), 10 s still, the best statue wins and leads next; hopscotch (`Turns.tsx`, `EzoTurns` in
  `sg-ezo-turns`: ten classes, „შეცდა / გაიარა“, undo). The class's season (`Season.tsx`, `sg-ezo-season`): a win 3, a draw 1, every
  member of the winning side wins (`standings`), the last line can be undone, „ახალი სეზონი“ asks first; settings `sg-ezo-conf`, the
  tab `sg-ezo-tab`. Nothing in Firestore. Its kit (`ezos-msaji.js`, 7 sheets): the cover with the referee's page (signs, fair teams,
  disputes), a page a game (field, what to bring, how to play, who wins, safety; the sea's 18 themes, a hopscotch tracking table),
  the rules quiz (12, answers upside down), 32 team cards drawn from a bag (8 blue + 8 red a sheet, numbered, one back), the
  season's wall table (30 names × 12 games) with the match sheet (two matches) behind it.
- **„მეფის კარი“ on phones** (2026-11-04, the printed Coup №6 gets its app variants; mapItem `kari`, its entry in `GAMES` has `item`,
  the hub opens its tab by `requestOpen('kari', 'online' | 'table')`, tab `sg-kari-tab`; rules `utils/mepisKari.ts` + test, screens
  `pages/games/kari/`): the kit's five courtiers (`ROLES`: ხაზინადარი = Duke, მანდატური = Assassin, სპასალარი = Captain,
  მსახურთუხუცესი = Ambassador, დედოფალი = Contessa) and seven actions (`ACTS`, the original's costs; 10 თეთრი = a must coup), 2–8
  players, a deck of 15 (20 from 7). One engine for both: a claim opens a doubt window, then a block, a doubt on the block, then the
  result (`declare`, `doubt`, `block`, `letGo`, `lose`, `keep`); the chronicle `Line` (≤ 40). „ონლაინ“ = a room of its own engine
  (`utils/kariRoom.ts` `KARI_ROOM` over `createRooms`; `kari` in `ROOM_GAMES`/the rules/the Worker's titles; store `kariRooms` /
  `useKariRoom` in `gameRoomFirestore.ts` beside `rooms` and `roundRooms`): the host's phone holds the deck and the hands, a seat
  (`kariSeat`) gets only its own cards, the view only how many each has and the turned ones (all at the end). The host may play too
  (the lobby's „მეც ვთამაშობ“; the rules let the host write its own join and acts; a new room's opener joins by itself). Every step
  has a clock (`KARI_SECS`) and the host's phone answers for the late (`timeUp`: let go; income, or the coup at 10; the first card;
  the old cards); the bluff is in the room's call. „ჰიბრიდული“ = the printed cards in hand, one phone keeps the coins, the turns and
  the order (`paper: true`: hands unknown, a doubt asks „აჩვენა?“ — phase `proof` —, the host taps the card turned), kept in
  `sg-kari-table` (✕ only pauses, an ended game is not kept), who starts in `sg-kari-conf`. Screens: `Court.tsx` (a tile a player,
  the step's story `storyOf` — second person for „შენ“), `Pads.tsx` (the actions, the step's clock, `sg-kari-hide` hides my cards,
  a tap peeks 4 s), `Play.tsx` (online), `Table.tsx` (hybrid), `Room.tsx` (lobby), `look.tsx` (colours, icons, cards, chronicle).
  Not yet tried by real people on several phones.
- **„ლურჯი სუფრა“ on phones** (2026-11-04, the printed Azul №5 gets its app variants; mapItem `lurji`, its entry in `GAMES` has
  `item`, the hub opens its tab by `requestOpen('lurji', 'online' | 'table')`, tab `sg-lurji-tab`; rules `utils/lurjiSupra.ts` +
  test, screens `pages/games/lurji/`): the kit's words and its apprentice side — 100 stamps of five ornaments (`ORN_NAMES`, the
  kit's own drawings in `lurji/ornaments.ts`), 2–4 players or teams, 5/7/9 trays (`traysFor`), the meidan with the უსტაბაში token,
  five lines, the wall `ornAt(r, c) = (c − r) mod 5`, the dye −1 −1 −2 −2 −2 −3 −3 (`FLOOR`), the bag refilled from the lid. A
  take (`take`) = all of one ornament from a tray (the rest to the meidan) or from the meidan (the day's first takes the token),
  onto a line from the right or straight onto the dye; the evening prints, scores (`pointsAt`) and charges the dye; the evening a
  row is full ends it with +2 a row, +7 a column, +10 an ornament (`bonusOf`), a tie → more full rows, else shared. „ონლაინ“ = a
  room of its own engine (`utils/lurjiRoom.ts` `LURJI_ROOM`, no seats — nothing is secret; `lurji` in `ROOM_GAMES`/the rules/the
  Worker's titles; `lurjiRooms` / `useLurjiRoom` in `gameRoomFirestore.ts`, whose visible-room hooks loop over the four stores,
  `STORES`): the host may play („მეც ვთამაშობ“), a take is the act's `pick` (`takePick`), 75 s a take, then the phone takes for the
  late one (`autoTake`: fewest spilt, most laid, lowest line), the evening's report stays 14 s (`LURJI_SECS`); „კიდევ ერთხელ“ starts
  with the player after the winner. „ჰიბრიდული“ (`Table.tsx`, kept in `sg-lurji-table`, who begins in `sg-lurji-conf`, names =
  `CircleNames`) = one phone passed round or lying in the middle: it lays the trays, prints and counts; „უკან“ takes back a take
  of the same day; ✕ only pauses. Screens: `Play.tsx` (`LurjiPlay`: the story card, trays + meidan, my board big with the legal
  lines ringed and the take's ghost, the others small; a phone on its side or a computer = two columns), `look.tsx` (`Stamp`,
  `Trays`, `Meidan`, `Loom`, `useCell`), `Room.tsx` (lobby, the step's clock). Not yet tried by real people on several phones.
- **„ორი ტახტი“ — our own game (2026-11-04; the printed №4 was a 7 Wonders Duel, now rebuilt on its own rules)**: mapItem `takhti`,
  its entry in `GAMES` has `item` and no `like`, the hub opens its tab by `requestOpen('takhti', 'online' | 'table')`, tab
  `sg-takhti-tab`; cards `data/takhtiCards.ts` (42: 12 castles of 1–3 points, 9 warriors of strength 1–3, 5 vines + 5 vessels, 6 books,
  5 envoys; notes by Claude, unchecked; ids stay), rules `utils/oriTakhti.ts` + test, screens `pages/games/takhti/`. Seat 0 = west
  (ქუთაისი), 1 = east (თბილისი); eight meetings (`ROUNDS`): five cards turn up (`OFFER`), the divider splits them into two shares (one
  card at least each — `split`, a bit a card), the chooser takes one, the divider the rest; an envoy takes one card (not an envoy)
  from the other share for its king — the chooser's envoys first, then the divider's; the roles change every meeting; 40 cards are
  laid, 2 stay in the box. The count (`scoreOf`): a castle its points, the stronger army `ARMY_PTS` 8 (a tie `ARMY_TIE` 4 each), a vine
  with a vessel = a wine of `WINE_PTS` 5, a book as many points as the court's other kinds; a tie → the army's strength, then the
  castles. One number a move (`applyPick`); `botPick` = the careful move (bot against bot 199:201 over 400 seeds). „ონლაინ“ = a room of
  its own engine (`utils/takhtiRoom.ts` `TAKHTI_ROOM`, no seats: all is open but the deck — `publicOf`; `takhti` in `ROOM_GAMES`/the
  rules/the Worker's titles; `takhtiRooms` / `useTakhtiRoom`): exactly two play, the host may be one; a step's clock (`TAKHTI_SECS`:
  split 90 s, choose 60, an envoy 40), then the host's phone moves (`timeUp` → `botPick`). „ჰიბრიდული“ (`Table.tsx`, kept in
  `sg-takhti-table`, names + who divides first in `sg-takhti-conf`) = one phone between the kings; „უკან“ only within the meeting
  (`canBack`). Screens: `Play.tsx` (the story with the eight meetings, the shares with what each would give both kings now —
  `gainsIf` —, the courts kind by kind, the results, the chronicle `lineText`; two columns on a phone on its side or a computer —
  `components/games/useTwoCols.ts`), `look.tsx`, `words.ts` (`KIND_INFO`: names, colours, one-line rules — the kit's too). Its kit is
  drawn in the browser (`takhti/printKit.ts`, see „Kits drawn in the browser“). Not yet tried by real people on several phones.
- **„ქარავანი“ — our own game (2026-11-04; the printed №3 was a Ticket to Ride, now rebuilt on its own rules the same day)**: mapItem
  `qaravani`, its entry in `GAMES` has `item` and no `like`, the hub opens its tab by `requestOpen('qaravani', 'online' | 'table')`,
  tab `sg-qaravani-tab`; the page is `React.lazy` in GamesPage — its map is ~95 KB. The board is the kit's own:
  `node scripts/build-qaravani-map.mjs` writes `data/qaravaniRoutes.ts` (47 cities with their worth 1–5 and cargo, 74 roads, for the
  rules) and `data/qaravaniMap.ts` (the drawing from the kit's `appMap()`: land, rivers and peaks, the passes, the print's names, the
  worth circles, the goods' marks) — never edit them by hand, run it again after the kit's map changes. Rules `utils/qaravani.ts` +
  test (no cards, no letters): each house places its first caravanserai in reverse order (the first house last) in a town of worth
  ≤ `START_MAX` 2 with no caravanserai in it or next to it; a turn = three dice (`DICE_N`), an abazi moves one die by one (1–6, as
  often as one has them), then a caravanserai (`INN_COST` 3, in a city of one's caravan, `INNS` 3 a house with the first) and one
  road whose cells some one, two or three dice add up to (`sumsOf`, `diceFor`; a mountain road wants a pair among the dice, a water
  road a six — `hasPair`/`hasSix`), touching one's caravan unless no free road does (`joins`, `netOf`) — or a trade (+`TRADE` 2). A
  guest's road into another's caravanserai city gives its owner +`GUEST` 1; a double road is never one house's twice, with ≤ 3 players
  one lane only (`roadOpen`). Journeys `roundsFor` 12/10/9/8, carts `cartsFor` 20/18/16/15 for 2/3/4/5. The end (`scoreOf`,
  `holdersOf`, `resultOf`): a city's worth to the house with most weight there (roads + `INN_WEIGHT` 2 a caravanserai; a tie shares it,
  rounded down), the kinds of cargo one's net reaches by `CARGO_PTS` (1, 3, 5, 8, 11, 15, 20, 25), `INN_PTS` 2 a caravanserai; a tie →
  more cities, then more abazi. The dice fall on the game's seed, so a move (`tweakPick`, `TRADE_PICK`, `claimPick`, `innPick`) is
  pure; `botPick` = the careful move, `timeUp` plays it for the late. „ონლაინ“ = a room of its own engine (`utils/qaravaniRoom.ts`
  `QARAVANI_ROOM`, no seats — nothing is secret; `qaravani` in `ROOM_GAMES`/the rules/the Worker's titles; `qaravaniRooms` /
  `useQaravaniRoom`): 2–5 play, the host may be one („მეც ვთამაშობ“; a new room's opener joins by itself), the rest watch; a turn's
  clock (`QARAVANI_SECS`: 60 s a start town, 75 a turn — an abazi does not stop it), then the host's phone moves. „ჰიბრიდული“
  (`Table.tsx`, kept in `sg-qaravani-table`, who begins in `sg-qaravani-conf`, names = `CircleNames`) = one phone in the middle of the
  table, the printed board beside it if one likes; „უკან“ only for a move that rolled nothing new (`canBack`); ✕ only pauses. Screens
  `pages/games/qaravani/`: `Map.tsx` (pinch, drag, ctrl+wheel, + / − / ⤢; a tap picks a road or a city; every city's worth in its circle
  and its cargo beside it, the roads in their owners' colours, a ring round each city in the colour of who would take it now; names as
  12 px screen labels that give way to each other — my caravan's first —, from 2.5 px a mm the print's own), `Play.tsx` (story, the
  dice — a gold mark on a die's ± says how many new roads it opens —, the roads the dice open with what each brings, the caravanserai
  to build, my caravan's points and cargo now, the houses, the chronicle, the results with every city counted; a phone on its side or
  a computer = two columns, the map sticky), `Sheets.tsx` (`RoadSheet`, `CitySheet`: what a road or a caravanserai would add, or why
  not), `look.tsx`, `Room.tsx`. Not yet tried by real people on several phones.
- **„ოქროს ხანა“ — our own game (2026-11-04; the printed №1 was a Catan, now rebuilt on its own rules)**: mapItem `okros`, its entry
  in `GAMES` has `item` and no `like`, the hub opens its tab by `requestOpen('okros', 'online' | 'table')`, tab `sg-okros-tab`; rules
  `utils/okrosKhana.ts` + test, screens `pages/games/okros/`. The board is the songs map's 13 regions (`KUTKHE_REGIONS` order,
  neighbours `NEAR` from `KUTKHE_NEAR`), each giving one good (`REGION_GOOD`: ხე, ქვა, პური, ღვინო, ოქრო; Tbilisi = the market, any
  two). A turn: ride up to `RIDE` 2 steps or stay, gather where you stop (`BASE` 2, +1 for one's estate there, +1 when the king is
  there; a hand holds ≤ `HAND_MAX` 10), then one deed or none — an estate (ხე + ქვა + პური → 2; `PLACES` 2 a region, one a house, not in
  Tbilisi, `ESTATES` 5 a house), goods for the open work here (`WORKS`: 12, one a region but Tbilisi, notes written by Claude,
  unchecked; a good = 1, 2 with the king; who fills the last box takes the card and its bonus +2…+4, a new one is drawn; `OPEN_WORKS`
  3 open) or a feast at one's own estate (პური + ღვინო → 3, 5 with the king; every other rider there +1). A year = everyone once,
  then the chronicle's next card moves the king (12 cards, regions 0–11); 2 houses play 12 years, 3 — 10, 4 — 9 (`yearsFor`), or
  until no work is open; ties → works, then estates. One number a move (`ridePick` — Tbilisi `TBILISI_PICK` + its two goods —,
  `PASS_PICK`, `BUILD_PICK`, `FEAST_PICK`, `givePick` = the counts in base 4); `botPick` = the careful move (`bestRide`,
  `bestDeed`). „ონლაინ“ = a room of its own engine (`utils/okrosRoom.ts` `OKROS_ROOM`, no seats — nothing is secret; `okros` in
  `ROOM_GAMES`/the rules/the Worker's titles; `okrosRooms` / `useOkrosRoom`): 2–4 play, the host may be one („მეც ვთამაშობ“), a
  step's clock (`OKROS_SECS`: 75 s a ride, 60 a deed), then the host's phone moves (`okrosTimeUp` → `botPick`). „ჰიბრიდული“
  (`Table.tsx`, kept in `sg-okros-table`, who begins in `sg-okros-conf`, names = `CircleNames`) = one phone in the middle of the
  table; „უკან“ takes back a move that showed nothing new; ✕ only pauses. Screens: `Board.tsx` (the map: each region's mark, its
  estates' places, the riders, the crown, the open work's castle; while a house rides, the regions it may reach stay bright and
  take a tap), `Play.tsx`, `Room.tsx`, `look.tsx` (the goods' and houses' colours and marks, shared with the kit). Its kit
  (`okros-khana.js`, 16 sheets) reads the numbers, works and names from the app: a 56×39 cm board of four A4 pieces (the regions
  in their goods' tints, each with a plate — the work's castle place, two estate places, the good's mark, the name —, a footprint
  on every border (`crossing`; crowded ones placed by hand, `CROSS_AT`; the build stops if a plate lies across a seam or a
  footprint under a plate), the years' track, the turn panel, the points track 0–49), 12 work cards A6, 12 chronicle cards with
  the houses', the first house's and the market's cards, 4 aid cards A6, 110 goods' chits, estates, markers, five folded figures,
  four rule pages (page 1 sums up a turn and the board's marks) and a box label. Not yet tried by real people on several phones.
- **Printable board games (2026-10-28, fourth PR)**: the სამაგიდო variant (was „უტელეფონო“) of the six board games (plan doc tab „6 სამაგიდო
  თამაში“) as A4 sheets, made by the button since 2026-11-04 (see „Kits drawn in the browser“) — HTML pages; shared pieces in
  `src/print/lib.js` (Noto Georgian fonts in `public/fonts/print/`, 3×3 sheets of 63×88 mm cards with crop marks,
  backs mirrored for long-edge duplex, ⌀25 mm token sheets, series stripe „საგანძურის თამაშები №N“, lucide icons as SVG), one module per
  game in `src/print/games/`. Every file prints „ყველაფერი ორმხრივად“: a module lists its physical sheets
  (`{ key, front, back? }`), `duplex()` makes each sheet two pages (a missing back = a labelled blank page) and the cover names
  sheets by number (`sheetNo`). Portraits are ornament placeholders until the user approves Gemini pictures. Built so far:
  „მეფის კარი“ (№6) and „სამშვილდის ღამე“ (№2); then (fifth PR) „ოქროს ხანა“ (№1 — since 2026-11-04 the school's own game, see
  „ოქროს ხანა“ above) and „ლურჯი სუფრა“ (№5, Azul in Erekle II's Tbilisi: 105 stamps of 20 mm on one sheet whose back
  is one indigo field, four A4-landscape boards turned onto portrait pages — apprentice / master side, trays ⌀90 mm, the უსტაბაში
  token tile-sized to fit a floor place); then (sixth PR) „ორი ტახტი“ (№4 — since 2026-11-04 the school's own game, its kit drawn in the
  browser, see below) and „ქარავანი“ (№3, since 2026-11-04 the school's own
  game — see „ქარავანი“ above; 16 sheets: a 78×56 cm map from eight one-sided A4 pieces — 47 hand-placed cities with their worth and
  cargo, 74 roads (13 mountain, 4 ship, 8 double; the 1872 railway between the doubles, only to look at), the app's region shapes,
  coast, rivers and ridges bent onto the cities by a thin-plate spline; `boardItems()` keeps each piece's bounding box so a printed
  window draws only what it shows; five help cards (a turn in front, the end's points behind), „პირველი ქარავანი“ (the journeys'
  track, its golden stops by the number of players), three cargo maps, 22 carts and four caravanserais a house, the animals as score
  markers, 55 + 11 abazi, three dice nets, a score sheet with every city west to east, four rule pages with figures and an example the
  build counts by the app's `scoreOf` (it stops if the rows don't add up); the cover's back is a glossary of the 47 places).
  A game with sheets gets `print: kit('<id>', sheets)` and `noPhone` in its `modes` in `data/games.ts`; its hub card shows the
  „სამაგიდო · PDF“ button that makes it.
  The app's word games got paper kits too (seventh PR): „დღის სიტყვა“ (grids for 4/5/6 letters, four A6 a side; 78 slips from
  `ANSWER_BANK`; the example coloured by `scoreGuess`), „ოთხეული“ (16 grids of 16 cards = the app's `buildGrid` with fixed seeds,
  kept only when every group of the list allows one answer, with variety rules; the host's answer sheet) and „ამიხსენი“ (45
  cards of six words numbered by a die — fifteen themes, three cards each, the songs only well-known titles — and a two-sided score sheet). Their
  modules import the app's own data;
  their stripe shows a label („ქართული · უტელეფონო“) instead of a number. „რა? სად? როდის?“ has one too (12 sheets): 72 question
  cards = the first four of each of the 18 topics (question in front, answer + note on the back), 9 blank cards, a two-sided score sheet
  (18 questions × 6 teams) and 24 answer slips — so keep the first four of every topic print-worthy. „ოთხიდან ერთი“'s (2026-11-04,
  `otkhidan-erti.js`, 12 sheets): 76 question cards — four a topic of its 19, the first that fit a card (≤ 110 letters, answers
  ≤ 26) and are not on „რა? სად? როდის?“'s cards — with ა ბ გ დ in the app's colours in front (the right one's place by seed 4041,
  each letter once a topic) and the right letter, answer and note behind; 5 blank cards, six square team cards (four coloured
  corners — the letter held at the top is the answer; the back shows the same letters where they are from behind, ბ left and დ
  right) and a score sheet. Both kits' topic colours and icons: `src/print/quizLook.js`.
  „გათვლა“'s (2026-11-04, `gatvla.js`, 4 sheets): the app's three rhymes with every word's beat numbered and where the last word
  lands in circles of 2–12 (`countOut`) + three frames for the class's own; „ვისი ჯერია?“ = wheels of 12 and 24 places spun with a
  paper clip on a pencil point and the fair-turns sheet (30 names, a box a turn — a pick with more boxes than the fewest spins
  again); 64 team tokens ⌀23 mm (four colours, each with its mark, 1–16) and 8 ★ „იწყებს“ to draw from a bag.
  „ცხელი ჩურჩხელა“'s (2026-11-04, `tskheli-churchkhela.js`, 6 sheets): the app's 25 tasks (`TASKS`) as cards + 2 blank, the backs
  in the kind's colour (a host may draw from one pile), four two-sided 20 cm paper churchkhelas (the app's drawing at 0.95 mm a
  unit, a tab with a hole for a thread, cut round by `halo` of `dolls.js`) with what a churchkhela is behind, and the tally
  „ვინ დაიწვა?“ (20 rounds, both sides) with the stop by a die thrown in secret (× 5 s, × 3 for the little ones).
  The musical games' kits (2026-11-01, stage 1; the host sings, so the melodies come from the book notes): `src/print/music.js`
  draws staves with abcjs inside the print page (`abcOf` one voice, every accidental written, numbered marks; `abcScore` three voices
  under each other on one clef, tied to keep time), `melodies.js` = the chants of the app's chant games + the program's songs with
  notes, `kitParts.js` = the shared score sheet and steps. „დღის ჰანგი“ (48 melodies, the host sings 2·3·4·6·8·11 notes), „სამ ნოტში!“
  (49 bidding cards: the clue in front, the staff behind), „ხმა-ხმად“ (24 chants in three voices with four answers, three singers),
  „საიდანაა სიმღერა?“ (a 39×28 cm map of the songs map's 13 numbered regions from two A4 pieces — racha's and samtskhe's labels moved
  off the seam — and 40 song cards from `FOLK_SONGS` by a quota per region, most recorded first, no title that names a region; the
  back = the app's reveal colours on a small map), „ქართული აკორდი“ (a guide a team — the nine kinds on the bass რე, the plainest four
  big on its back —, the host's four games of ten chords drawn by the app's rules with fixed seeds, three singers or a piano; chords by
  `abcChords`, `staff(abc, { zoom })` sizes one box) and „რვა ხმა“ (the eight tones' models, two heirmoi each, a sheet a child; the
  teacher's 24 more, three a tone, two games of twelve; every staff on the octave-down clef). The big region map of these two
  map kits is `src/print/regionMap.js` (`mapBoard`, `miniMap`, `regionKey`); „რუკის ვიქტორინა“'s kit = that map + 52
  place cards (four a region, the name in front, the region, a small map and the note behind), team and score sheets.
  „გააგრძელე!“'s kit = the host's book of 30 songs' words (recorded most first, ≤ 20 lines, four a region; two columns, a song
  never split — `heightOf` holds the print's measured heights) with ✋ at up to three lines to stop before, and a score sheet.
  „ოთხი ჰანგი, ერთი სიტყვა“'s kit = 54 cards, one per puzzle by word but the songs' titles (four clues by `sureClues` in front with
  the answer's boxes, the word and the group's other words for a +1 bonus behind; five topic colours, a book — no church picture —
  for the faith's words), team and score sheets.
  „ექო“'s kit = the host's book of 39 melodies (the app's own phrases, `eqoLine`: twelve even notes, numbered over the staff and
  named under it) + a circle sheet (a row a player, a column a phrase's length, ✓/✗); „მფრინავი ნოტები“'s = 34 note cards (every
  natural from two ledger lines under the staff to two over it, treble and bass; the answer, its place and octave behind, stars
  for the ledger lines) + two help cards, a poster of both clefs and six teams' name cards (the syllable in front, the letter
  behind). Both draw their staves with `src/print/staffSvg.js` (abcjs's signs from node_modules, the notes evenly
  spaced so a word fits under each — abcjs's own layout squeezed them; `clefFor` takes the treble or the octave-down clef,
  whichever needs fewer ledger lines).
  „ხმის წყვილები“'s kit = three Memory decks of 13 pairs, each back its own colour: ა a melody's opening on a staff (the host sings
  it) ↔ its name, ბ a note on the treble staff ↔ its key on a two-octave keyboard, named, გ each region's first song of „საიდანაა
  სიმღერა?“'s kit (`SONGS`, now exported) ↔ its region on the small map; each deck's 27th card is the host's key (ბ: the notes'
  guide), taken out before play.
- **Kits drawn in the browser (the user's rule, 2026-11-04: „შენ კი არ აკეთო პდფ … პდფ ღილაკი იქნება … იქ დააგენერირებს თავად“, for every
  kit since 19:14 — „რომ შენ მარტივად ცვალო მერე რაც გინდა“)**: no ready PDFs, no Playwright, no previews — the hub's „სამაგიდო · PDF“
  (`GameDef.print.make`, a lazy import; a game page's own button = `components/games/KitButton.tsx`) makes the kit on the phone and
  saves it („მზადდება… N%“). `takhti/printKit.ts` draws on canvases (7 sheets: rules, the 42 cards + two thrones + „ლიხის ქვა“, score
  boxes). The other 47 are the old print modules moved into the app: `src/print/games/<id>.js` → `{ title, css, head, script, pages }`
  (may import the app's modules, never a top-level await); `print/makeKit.ts` lays the pages out in a hidden frame (the fonts of
  `public/fonts/print/`, abcjs, the kit's `script`, then `fitScript`), turns each A4 page into an SVG picture of its own markup with the
  fonts inside, draws it at 200 dpi and gives the JPEGs to `utils/scorePdf.ts` `buildPdf` (`margin: 0`); a browser that refuses (old
  Safari) gets the frame's print window. A musical kit reads book notes at once (`music.js` `loadScore`): list them in `print/kits.js`
  `SCORES` (a missed one is fetched on the spot with a console warning). Icons by name: `src/print/icons.js`, made by
  `node scripts/print-icons.mjs` — run it after a kit names a new lucide icon. scripts/ tools read the app and the kits through
  `scripts/lib/appData.mjs` (esbuild in memory; `globalThis.__sgLoadScore` reads the notes files).
- **Our own games, not copies (2026-11-04)**: a board or party game is the school's own game in its genre — its own mechanics and
  Georgian content —, never a known game copied one-to-one under another name. „ოქროს ხანა“, „ქარავანი“ and „ორი ტახტი“ are rebuilt;
  then the user stopped (2026-11-04 18:56: no new games, no more reworks — ლურჯი სუფრა, მეფის კარი and the word and party games
  stay as built unless asked; next is a review of every built game and the hub page, after the user's OK on its cost). A genre's
  general idea (a daily word, a team quiz, a map to tap) may stay; the hub's `like` bracket names only a game ours still resembles.
- **The games' review (2026-11-04, the user's „ყველა, ბოლომდე“; log https://claude.ai/artifact/Gok8rRVTkDm38eYB185Jo8)**: how a
  game is played is numbered steps — `components/games/HowTo.tsx` (`HowTo` = a fold, open the first time, `sg-howto`; `Steps` = the
  bare list for a game's first card) — never a long grey paragraph under „დაწყება“. A quick game's steps come from its face's
  `online` / `hybrid` words (`stepsOf` in `RoundsPage`), so a `table` setup under it has none of its own. An end screen names the
  winner through `pages/games/rounds/winLine.ts` (`winLine`: nobody above 0 → „ამჯერად ქულა არავის აქვს“, and no trophy); the
  Podium crowns only a score above 0. A board game's end says what broke a tie on points (ოქროს ხანა: works, then estates;
  ქარავანი: the number of cities, then abazi; ლურჯი სუფრა: full rows; ორი ტახტი: the army, then castles), and its online
  steps leave out who opens the room — the room card's `hostLine` says it.
- **No religious pictures in the games (the user's rule, 2026-11-01; corrected the same day: „რელიგიური და მუსიკალური კითხვები
  დატოვე, უბრალოდ ვიზუალს ნუ გამოიყენებ“)**: no cross, church, icon or domed-church mark anywhere in a game or a print kit (the
  series emblem is `grapeEmblem` in `src/print/lib.js`, the caravan map's shrines an old gate); a monument card that will get a picture is a secular one. Faith and chant stay as content —
  questions, words, feasts and saints, chant audio, place names — beside the wider Georgian topics.

## Redesign 2026-11-18 (plan doc canvas; the user: „ყველაფერი ისეთი უნდა იყოს როგორც პროტოტიპებშია“)

- **Stage 1 „საძირკველი“ (PR #278)**: design tokens `src/design/tokens.css` (+ `tokens.ts`; colours page/surf/line/ink/mut/wine/gold/leaf/sea…,
  text cap 12 … hero 28, radii card 28 / tile 20 / field 14 / chip 8, tap 44 / tap-lg 48 / icon 36); `tests/designRules.test.ts` keeps hex
  colours, stock sizes, radii and shadows out of the LOCKED folders (`src/components/ui2`, `src/components/aiLesson`) — new-look parts go
  there and use only the tokens. The error log: `utils/errorLog.ts` (+ `errorLogCore.ts`, test) keeps a scrubbed line per fault in
  `errorLog/{fingerprint}`, admins read it in ⚙ „სკოლა“ → „შეცდომების ჟურნალი“.
- **New kit `components/ui2`** (Button, RoundButton, Card, Rows/Row, Sheet, Seg, Toggle/ToggleRow, Stepper, Bar, Hero, Dot…): the
  prototypes' look; the old `ui/kit.tsx` stays for the old pages until each stage moves them.
- **AI teacher, step 1 — „დღის გაკვეთილი“** (`components/aiLesson/`, words `utils/aiLesson.ts` + test): 10 or 5 minutes — გახურება ·
  გამეორება · ახალი ფრაზა · გალობა · შეჯამება —, a full screen of its own (`AiLesson.tsx`, history step `sgAiLesson`, `openAiLesson()`).
  Notes are measured on the phone (`useTake`, `readTake`), the teacher's words are ready sentences (`READY_SENTENCES` lists them all), no
  AI call in the lesson. Progress = the learning mode's `students.learning` (`saveLearnPart`) + `students.aiLesson {last, days}`. Shown
  as a strip on the path page and a hero in ოსტატობა (`TodayLesson.tsx`) while the switch `aiTeacher` (⚙ „სკოლა“ → განყოფილებები →
  საიტის სხვა ნაწილები, default hidden = admins only) is open. School rules (`utils/aiRules.ts`, `settings/aiTeacher` {budget,
  perStudent, hintsFirst, kidsNoAi}; ⚙ „სკოლა“ → „AI მასწავლებელი“, `AiRulesSheet`): every Gemini answer of `aiTeacher.ts` is counted in
  `aiUsage/{YYYY-MM}` (+ `/people/{uid}`; ≈ 0.01 $ an answer), stops at the month's budget, and none in the kids' mode.

- **AI teacher, step 2 — „მეხსიერება და გეგმა“** (rules `utils/aiPlan.ts` + test, store `aiLesson/useAiNote.ts`): what the teacher
  remembers is `students.aiNote` {intro {before, minutes, goal, days, at}, voice {low, high, part, hold, echo1, echo3, level, at},
  week1 {step: day}, misses {"from>to" MIDI: {n, last, p: "piece~part"}}, takes [{d, p, h, n, t}] ≤ 80, fit, skip} — each part
  written whole (`mergeFields`), shown and deletable line by line in „ჩემი ხმა“. The lesson's first visit: `Intro` (three
  questions) → `VoiceCheck` (two minutes: range, a held note, echoes; „სრული ტესტი“ = the old EntryTest) → `Plan` (levels' weeks
  by the pace, `planOf`) → a beginner (`before: 'never'`) gets `FirstWeek` (one level-0 exercise a day — `FIRST_WEEK`, a step
  counts once its drill's `drillDone` is today, a missed day only waits; day 6 learns „ალილუია“ `FIRST_PIECE` v-14-1 in the
  day lesson, day 7 puts it on the path with the member's voice — the first pearl). A leap missed three times this week
  (`weakLeap`) turns the review part into `WeakSpot` (board ai-susti: the leap alone, its phrase, then the interval's „ოსტატობა“
  exercise — `leapDrill`; then its count starts again; skipping it = the lesson's ⋯). Each phrase is moved into the measured voice (`fitShift`, ≤ a fourth; `usePlayer`'s `transpose`) unless
  „ნოტები ჩემს ხმაზე“ is off. „ჩემი ხმა“ (`MyVoice` via `MyVoiceHost`, `openMyVoice` in open.ts, own history step `sgMyVoice`,
  z-75): tabs დღიური (weekly ten-of bars from the takes) · ხმის ზომა · AI-ს რვეული (the four lines of „ოსტატობის გზა“ + the
  remembered lines); opened from the lesson's start (📖) and under the card of „ოსტატობა“. Reviews now 1 · 3 · 7 · 14 · 30 days,
  a review sung ≥ 95 % skips a step (`utils/learn.ts`; old records kept at level 4 stay kept — kept = learned with no `due`).
  The pace ladder (slow, then the real tempo after two good tries) was already step 1's.
- **Stage 2 „ჩონჩხი“ (2026-11-18)** — behind the switch `newLook` „ახალი სახე“ (⚙ „სკოლა“ → განყოფილებები → საიტის სხვა ნაწილები;
  **open for everyone since PR #283** — the user: „ჩართე ყველასთვის ახლავე“; the admin can still hide it). `design/newLook.ts` holds it (App.tsx sets it from `useAccess().on('newLook')`; `html.sg-new`; `useNewLook`,
  `isNewLook`, and `hideNav()` / `useNavHidden` for a page that needs the bottom free — the class chat's `fill`). In the new look: no
  header and no footer (`Footer bare` keeps only the church calendar's window); the home page gets `shell/HomeBar` (logo, name, 🔔 →
  page `notices`); every page the bottom menu `shell/BottomNav` (მთავარი · გზა · წერილები · პროფილი + the round wine 🔍 → page
  `search`; which place a page belongs to and the pages without it: `shell/tabs.ts`); the menu's own pages (gz, messages, profile)
  have no „უკან“ and a big name; the old kit's `PageBar` / `BackBtn` draw the new bar themselves (`useNewLook`); the floating „უკან“
  comes in at the top (`.sg-float-top`); a page fades in (App, `animate`, none for reduce motion); `Suspense` shows
  `shell/PageSkeleton`; a page that cannot load shows `shell/NotLoadedView`. New pages in `pages/shell/`: `NoticesPage` (the 🔔's
  list as a page: chips, „ახალი“ / „ადრე“, swipe to hide, the admin's „ყველას მიწერა“), `SearchPage` (the one search as a page:
  `pendingSearchQuery` / `setPendingQuery` in utils/searchOpen, recents, „ხშირად გახსნილი“ `sg-search-often`), `SettingsPage`
  (reminders, ხუცური, widget, calendar, install, personal info → profile, contact sheet, privacy, sign out, delete — the profile
  drops these in the new look; its ⚙ opens the page). `shell/ShellLinks` turns every `openSearch`, `/`, Ctrl+K and the 🔔's link
  into these pages. Counts: `hooks/useShellCounts.ts` (`useUnreadChats`, `useMyNotices`, `useMyAllClasses`). **Page addresses**:
  `utils/pageAddress.ts` + test — in the new look every step writes `/p/<page>[/<what>]` (service slug, class id, prayer id, chat id
  or the mapItem), and any such address opens that page (NavigationContext's boot); the old look leaves a `/p/` address for „/“.

- **Stage 3 „სიჩქარე“ (2026-11-18)**: the first load fell from 4.5 MB (1.27 MB gzip) to 1.5 MB (0.47 MB gzip). Keep it so:
  App.tsx and the first screen must not import the chant books, songs, მთქმელი or the registry. The chant index is
  `data/chantLookupLazy.ts` (`loadChantLookup`, `chantLookupNow`, `chantLookupLoaded`, `useChantLookupReady`; chantLookup.ts calls
  `noteChantLookup` when any page brings it in): NotesContext waits for it before opening notes / a notes link, useLiturgy lets a
  program's ids pass unchecked until it is here (never drops them), a chant's home button and the widget summary wait for it. The
  path's check against every book (`utils/variantValidationLazy.ts`, `filterValidSoft`) arrives a moment after the start;
  `data/placements` starts in idle time (and by itself in `usePlacements`); App loads AppLinks, SaintLifeOverlay, FirstMeeting,
  KanonGate, CallLayer, PhoneRingSetup, GameInvites and `app/ClassMarksSync` lazily (`later`), the router GalobaPage, PathPageBody,
  StudentPage and `pages/ProfilePage.tsx` (the profile moved there), AppModals its two windows; confetti loads when it fires;
  `views/pathPanelOpen.ts` and `app/appLinkRequests.ts` are the small openers. Every game loads on its own (GamesPage `lazy`;
  `utils/tabuDay.ts` keeps the list's „ნუ იტყვი!“ line light). The service worker no longer downloads in advance what `LATER` in
  vite.config.ts names (every game, churches' and videos' data, ancestors' texts, sitqvaWords, admission and admin pages, jsQR —
  built into `assets/later/`, kept on first opening by the /assets/ route, 250 entries): precache 15.4 → 12.0 MB. Never put a part
  of the notes page, the program, the chant books, prayers or the calendar there. Measure with a build: the first load = the
  files `dist/index.html` links.
- **Stage 4a — home and „გზა“ (2026-11-18)**: the new look's pages are built in `src/pages/v2/<area>/` (LOCKED in the design rules
  like ui2) and drawn by AppRouter when `nl`; the old pages stay for the old look. Home = `pages/v2/home/HomeV2.tsx` (board
  x-mtavari; `HomeV2View` the vine with its labels in the boards' order — each still obeys `useAccess().section` like the old
  GrapeNav; the saying of the moment `useSayingSlot`; the qvevri's „გააგრძელე“ = `nextStep.ts` + `useNextStep` (boards
  x-ultra-gaagrdzele: a lesson within 3 h · a newcomer's first step · the AI lesson · a review due · the chant of the last 7
  days · the book read last; pure, no heavy imports — keep the first load small), `LearnOpen` lazy). „გზა“ = `pages/v2/gza/`
  (`GzaPage`: `gz` is in `MAP_PAGES`, so `mapItem` sagandzuri · samosi · chvevebi · ostatoba are history steps; the list
  `GzaList` x-gza, `Sagandzuri` x-sagandzuri over `MyClassWork`'s exported `useWorkCtx` / `useHiddenWork`, `Samosi*` x-samosi
  with the try-on and proof parts of the old outfit; chvevebi and ostatoba show the old panels in a ui2 Card until their own
  stage). Still the old screens in 4a: habits (4b), class (4c), messages (4d).
- **Stage 4b — habits (2026-11-18)**: `pages/v2/chvevebi/` — every screen a `gz` mapItem (`nav.ts`: `chvevebi` = the day,
  `~week|month|year`, `~h/<id>` a habit, `~s/<id>` its settings ✎, `~edit` / `~edit~rare` the list to change, `~vazi`; the picked day
  is shared outside React — `useHabitsDate`). `ChvevebiPage` (lazy from GzaPage) holds the one model, the blessing and the phone
  reminders' sync. `Day.tsx` + `DayParts.tsx` (x-chvevebi, x-carieli-chvevebi; „დამოუკიდებელი სამუშაო“ first in the list → sheet
  x-damoukidebeli → the old WorkPanel), `More.tsx` (the bar's „⋯“: views, „ჩვევების შეცვლა“, „განმარტება“; `ViewSwitch` — „დღე“ =
  back), `Periods.tsx` + `Week` / `Month` / `Year` (boards' weeks start on Sunday like the model's; the day strip is Monday-first as
  its board), `Habit.tsx` (x-chveva), `Settings.tsx` (x-chveva-linki + every old HabitCardEditor setting; a link = `{kind:'url'}`),
  `Edit.tsx` (drag by the handle — the old `useDragSort` —, Alt+↑/↓), `NewHabit.tsx` (x-chveva-akhali), `Vazi.tsx` (x-vazi +
  x-vazi-rogor). Settings' single choices wrap (`OneOf`), never scroll sideways. The old `ChvevebiPanel` stays for the old look
  and a teacher's look at a student.
- **„საღამოს კითხვა“ — taken off (2026-11-21, the user: „ეს გააუქმე აღარ უჩვენოს არავის“)**: the evening window, its settings row, the
  phone notice and the Worker's text are gone for everyone; don't bring them back unasked. `utils/eveningCheck.ts` and
  `components/habits/EveningCheck.tsx` stay unused; the Worker skips any old `evening-check` row; `prayerReminders.ts` drops a stored copy.
- **Stage 4c — class, student, psalter (2026-11-18)**: pages `class`, `student`, `psalter` are in `MAP_PAGES` now (their open part
  survives back/forward; `pages/v2/klasi/nav.ts`: class `order`, student `<uid>|<classId>[|gza|ostatoba]`, psalter `dist` / `history`).
  `klasi/ClassRoute` → `ClassScreen` (x-klasi, x-tsevrebi, x-desk-klasi: next lesson card → `TimetableSheet`, tabs პროგრამა · ჩათი ·
  წევრები — the chat is still the old `ClassChat` until 4d; `ProgramTab`, `MembersTab`; a member's „⋯“ = write to a teacher) or
  `teacher/ProgramOrder` (x-klasi-programa-dalageba, saves each move). `teacher/` = `ClassMoreSheet` (x-klasi-meti: დღევანდელი წირვა,
  name and logo `NameLogo`, timetable, program, add member, teachers for admins, psalter group / `NewGroupSheet`, archive), `ProgramAdd`
  (x-klasi-programashi-damateba), `AddMember`. `ClassesList` (x-klasebi) = gz mapItem `klasebi` (several classes); `EmptyClass`
  (x-carieli-klasi). Creating a class stays admins-only (the rules). `mostsavle/StudentScreen` (x-mostsavle + -gza with `marksLock`,
  -ostatoba, -meti; „ნახე მისი თვალით“ = the old `ViewAsStudent` body in an overlay; the old reviews behind „გამოგზავნილი ჩანაწერები“;
  a voice's marking day is not stored, so no date shows). `psalmuni/PsalterScreen` (x-psalmuni, `DistScreen`, `HistoryScreen`,
  `ParamsSheet`, `NewGroup`) and `KanonGateV2` (App renders it in the new look). The AI-teacher rows of these boards wait for AI
  step 3 (instructions to the AI, its weekly report, „ჩათვალა AI-მ“, „რა შენიშნა AI-მ“).
- **Stage 4d — letters, chat, calls, birthdays (2026-11-18)**: `pages/v2/tserilebi/LettersPage` = pages `messages` + `dm` in the new
  look (`DmChat` copies the old `DirectChat`'s logic with its own head; ✎ = sheet „ახალი წერილი“; dates „10 ნოე“). The chat itself
  (`ChatPanel`, `ClassChat` — new `bare` + `ClassCallButton` —, `DirectChatPage`'s `CallButtons` = one round 📞 → sheet ხმოვანი ·
  ვიდეო) and the calls (`calls/CallLayer` + `CallParts`) were restyled IN PLACE with the tokens (both looks get them; no speaker
  button — the session has no output control). `ShareHost` restyled (x-gaziareba-klasshi) and opens for a share saved < 10 min ago
  (the service worker stamps `X-At`) because the page address could drop `?open=share` first. `pages/v2/dabadebis/BirthdaysScreen`
  (x-dabadebis; „მიულოცე“ = a private chat through a shared class, else the admin's chat; staff see ages).
- **The path in a private chat, names, the teacher's chat first (2026-11-21**, the user: „მაღლა ჩამოსაშლელი სია … რა ისწავლა რას
  სწავლობს … აქედანვე სიის ცვლილება, დამატება, წაშლა, ჩათვლა“; then „მასწის ჩათი იხსნებოდეს პირდაპირ … გიორგი (ადმინი)“): a teacher's
  chat and the administration's chat have `v2/tserilebi/ChatPath` under the head — one folded line „ისწავლა N · სწავლობს M“ (learned
  = a shining pearl), unfolded = the student's path with voices 1 · 2 · 3 (chips ყველა · სწავლობს · ისწავლა). The teacher's / staff's
  side: a voice's tap = „ჩათვლა“ (marks it too), a counted one = taken off (undo; an AI pass by `removeAiPass`), „დამატება“ = a
  catalogue search, a name → sheet: notes · „დავალებად მიცემა“ (the 📎 window opened on that chant — `PinSheet preset`) · „სიიდან
  ამოშლა“. The student's side = their own path through `usePathMarks` (the lock holds) + „საგანძურში გახსნა“. A teacher's / admin's
  message line in any chat = „გიორგი (ადმინი)“ / „გიორგი (მასწავლებელი)“ (`staffName` in ChatPanel; since 2026-11-22 every sender's line has the
  surname too — „ნინო ბერიძე“, „გიორგი ბერიძე (ადმინი)“ — `senderName`, the user: „გვარის ეწეროს სახელის მერე ჩათში“); the member's administration chat
  shows staff names and its title „ადმინისტრაცია · გიორგი“ (the last staff writer). `hooks/useMyTeacherChat.ts`: a plain member
  whose classes have one teacher — the bottom menu's „წერილები“ opens that chat (the list one „უკან“ away; not while another chat
  waits — `useUnreadParts`, not from inside the letters); with several teachers the list puts them first, a teacher not written to
  yet as a row „მიწერე მასწავლებელს“.
- **Stage 4e — share card, morning summary, icon badge (2026-11-18)**: a learned item (every voice the member marked confirmed by a
  teacher; a poem / instrument confirmed) shows once per device `LearnedMoment` (App, new look; `sg-learned-seen:<uid>`, the first run
  marks the old ones seen; never on a teacher's look or during notes / program / church mode / a call) → the share card (`pages/v2/barati/`:
  `drawCard.ts` = a 1080×1350 PNG, Web Share or download; choices in `sg-share-card`; rules `utils/learnedCard.ts` + test); a shining
  pearl's sheet on „საგანძური“ has „გაზიარე“. Notices (x-ultra-shejameba, -3): settings → „შეტყობინებები“ (settings mapItem `notify`,
  `notify~summary`; `pages/v2/shetkobinebebi/`) over `utils/notifyPrefs.ts` (`students.notify` + POST `/notify-prefs`; pure rules
  `notifyRules.ts` + test). The reminders Worker (D1 table `notify`, schema 5; test `tests/notifySummary.test.mjs`): in the quiet
  hours a chat message is held and counted, a call rings only with `calls`, announcements and prayer reminders always come; each
  minute `runSummaries` sends „დილის შეჯამება“ at the person's hour (today's lessons from the classes' `schedule`, the held count,
  the AI lesson if `aiTeacher` is open and not done today, else the reviews due, birthdays in their classes, the feast from
  `widget/days-<year>.json`) — nothing to say, nothing sent. The app icon shows the unread chats (`BottomNav`, Badging API; the
  service worker marks it on a chat push with the app closed).
- **AI teacher, step 3a — exam, levels, Sunday (2026-11-18)**: the exam (`pages/v2/gamocda/`: `openExam(variantId, voice)`, host in
  App, history step `sgExam`; x-ai-gamocda-tsin / x-ai-gamocda): the whole voice at its real tempo, the others sounding, scored by
  `utils/trio.ts` strict; passed at 90 % (`utils/aiPass.ts` + test) → `students.aiPass[variantId][voice] {at, hit, total}`, a try a
  day (`examTries`), the take into `pearlTakes` as `exam~<vid>~<voice>`; entries in `LearnEasy` (all phrases learned) and the pearl's
  sheet on „საგანძური“, both only while the `aiTeacher` switch is open for the person. A pass shines the pearl like a teacher's
  confirmation: `useConfirmations(uid, { withAi: true })` for every display/count (editors stay without); the teacher sees
  „ჩათვალა AI-მ“ on the student's `…|gza`, hears the take and may „მოხსნა“ it. Levels (`pages/v2/doneebi/`, gz `ostatoba~levels`,
  `ostatoba~cert/<n>`; x-ai-sapekhurebi, x-ai-motsmoba; `utils/levelsView.ts` + test; a certificate PNG; a newly closed level shows
  its certificate once — `sg-cert-seen:<uid>`). „კვირის წირვა“ (`pages/v2/tsirva/`, gz `tsirva`; x-ai-tsirva; `utils/sundayReady.ts`
  + test): the class's liturgy program for that Sunday, else the tone's chants + the Liturgy's first ten; „მოვამზადე“ writes
  `students.aiLesson.focus {until, pieces}` which the day lesson prefers until that Sunday; the link shows Wed–Sun under the lesson's
  strip / hero and on its start screen.
- **Stage 5a — chant lists (2026-11-18)**: page `galoba` in the new look = `pages/v2/galoba/GalobaV2` (AppRouter, `nl`):
  `ServicesScreen` (x-msakhurebebi: `SECTIONS` of `galoba/ServiceTabs.tsx`, counts, „სხვა მსახურებები“ unfolded, the bar's ☰ program
  + ☁) and `ChantListScreen` (x-sagaloblebi: numbered rows; a row unfolds `Versions` on a phone — x-versiebi: school chips with
  counts, big cards with the notes' start, 4 then „კიდევ N ვერსია“; from `lg` the list + a sticky right panel — x-desk-sia;
  offline: a note on top, rows with nothing saved faded „არ არის ჩამოწერილი“ — x-oplain-sia). The ☁ window (`offline/OfflineSheet`,
  ui2 look for every kind) starts with „ეს მსახურება“ (the old „ჩამოწერა“ pill's job). The class program's ☁ opens
  `v2/klasi/ProgramOfflineSheet` (x-ultra-oplain 1–4); `components/classes/ProgramAutoOffline` (App, signed in) downloads a changed
  program by itself — device settings `sg-program-auto` {classId: {auto, wifi, askedDay, spaceDay}}, Wi-Fi only where
  `navigator.connection.type` tells, else a big one asks once a day; short of room it offers the notes alone (`saveVersionNotes`,
  kept in `sg-program-notes-only`). The ui2 `Sheet` title may take two lines.
- **Stage 5b/5c — notes, learning, program, search (2026-11-18)**: all behind `useNewLook()`, the old look draws as before.
  Notes page (`pages/notes/NotesPage.tsx` keeps its state; new parts `pages/v2/notes/`): `NotesBar` on top, a bottom dock
  (`BottomBar` · `SynthPlayer` · `RecPlayer` · church `ChurchParts`), `MoreSheet`, `ShareSheet`, `MinusControl` („ჩემი ხმის გარეშე“:
  my voice silent — `myVoice.ts` keeps the member's voice), `VoiceFit` (the notes moved into my measured range — `voiceFit.ts`
  over `fitShift`), the Bluetooth pedal (`pedal.ts` + test, `usePedal`, `PedalSheets`; keys Space/Enter/arrows/PageDown turn a
  screen, asleep while a sheet is open); `notes.css` additions only under `html.sg-new .np-root.nl`. The QR scanner has a torch.
  Learning mode (`components/learn/LearnEasy.tsx` + `LearnMode`, `shell` prop; views `pages/v2/learn/`): one phrase and one big
  button a screen, „ნელა“ / „კიდევ ერთხელ“ / „წინა · შემდეგი ფრაზა“, the rest in ⋯ (`LearnMore`, history step `sgLearnMore`);
  the studio (`components/studio/ClassStudio.tsx` → `StudioScreen`, `RecordView`, `MixView`). The exam lies over both (z 88).
  „დღევანდელი წირვა“ (`pages/notes/ProgramPage.tsx` → `pages/v2/program/ProgramV2`): one list (drag ⠿, swipe = remove with undo),
  date / class / templates / offline / „გუნდი მომყვება“ / QR / PDF in ⋯, the AI row → gz `tsirva`. Search page: 🎤 speech
  (`pages/shell/voiceSearch.ts`, `ka-GE`, `search/VoiceSheet.tsx`) and „ძებნა სიმღერით“ (`pages/v2/search/SingSearch.tsx`, own
  history step `sgSing`): the sung notes (`singCapture`) against `data/humIndex.ts` — the top voice's opening of every chant with
  book notes in the repo, **generated by `node scripts/build-hum-index.mjs`, never edit by hand** — scored by
  `utils/humMatch.ts` + test (alignment of the steps between notes, key-free; three answers ძალიან / ჰგავს / ოდნავ; many chants
  open alike, so the right one is often second or third).
- **AI teacher, step 4 — „ხმა და გუნდი“ (2026-11-18)**, all inside the day lesson (`components/aiLesson/`): „შეადარე ყურით“
  after a failed try (`Compare.tsx`: „შენ“ = the take's MP3, „უნდა“ = my voice on the synth, `diffLine`); three stuck tries split
  the stretch's first two notes off and slow down (`splitLine`); `NetLine` says when there is no internet or AI budget (the lesson
  goes on — `loadPiece` gives up after 8 s); the galoba step records and „ასე ჟღერ გუნდში“ mixes me with the other voices
  (`Choir.tsx`, `useChoirTake`, `choirMix.ts`; per-voice sliders, MP3); small theory (`Theory.tsx`, rules `utils/aiTheory.ts` +
  test over what the book notes hold — long note, leap ≥ 5th, rest, melisma, drone, half-tone step; no fermata/ties in the data;
  texts `data/aiTheory.ts`, an admin rewords them in `settings/aiTheory.texts`; seen once per member — `students.aiNote.seen`);
  „ჰკითხე“ (`AskSheet.tsx`, `utils/aiAsk.ts` + test: the school's material first — the class's approved word questions, a 5-word
  glossary, breath / late start from the notes —, then Gemini (10 a day, in the budget); a faith question gets „ეს
  სარწმუნოების კითხვაა — ჰკითხე შენს მოძღვარს.“ without AI); voice commands (`VoiceCommands.tsx`, `utils/voiceCommands.ts` + test:
  კიდევ ერთხელ · ნელა · შემდეგი · მომასმენინე · შეჩერდი, ka-GE, only between tries, never in church mode or a call); the teacher's
  voice (`TeacherVoiceScreen.tsx` settings `sg-ai-voice`; `TeacherSays` plays a ready sentence's recording; 208 sentences,
  `utils/teacherVoice.ts`; the owner's studio `TeacherVoiceStudio.tsx` records them with Gemini's Live API — never tried yet —
  into `aiVoice/{voice}_{hash}` + `aiVoice/index`, rules: the signed-in read, only the owner writes).
- **Stage 6 — reading (2026-11-18)**: prayers `pages/v2/lotsva/` (`LotsvaniScreen` x-lotsvani, `Book`, `PrayerScreen` x-lotsva with
  pills ზომა · ღამე · ხუცური · ავტო and one „წავიკითხე“, `CommemorationScreen` two tabs + ⋯, `AutoMenuSheet`, `PrompterAa`); the old
  pages' logic moved into hooks (`usePrayerReader`, `useCommemorationPage`…). Library `pages/v2/library/` (`LibraryV2` routes the
  same steps incl. „patriarq“, `Front` cloth covers without the shelf, `BookV2` chapters with ✓ — `chapter:<book>:<n>` in
  `students.booksRead` —, `LivesV2`, `FeastsV2`, `PaisiV2`, `Mp3V2`, `AncestorsV2`). Calendar = page `calendar` (`pages/v2/kalendari/`,
  `/p/calendar/<day>`; the footer opens it in the new look). Settings: „ტექსტის ზომა“ (five steps, `sg-text-size`, bold `sg-text-bold`)
  and „იერი“ (ღია · მუქი · ტელეფონის მიხედვით, `sg-theme`) — `design/look.ts`, applied before the first paint in main.tsx; dark =
  `html.sg-dark` over the tokens (`tests/darkTokens.test.ts` checks contrast) and only on the pages listed in `DARK_PAGES` (old pages
  with their own colours stay light — add a page there once it is rebuilt). Old church words: `pages/v2/sitqva/WordMeanings.tsx` dots
  them on the prayer page (not in ხუცური), a tap tells the meaning (`data/churchWords.ts`, 300 words written by Claude, unchecked;
  `utils/churchWords.ts` + test), a long press on an unknown word counts it in `wordRequests/{word}` {n, last} (admins read).
- **Stage 7 — the rest (2026-11-19)**, each behind `useNewLook()` (old look unchanged unless said), routed in AppRouter with `nl`:
  folk `pages/v2/khalkhuri/` (`KhalkhuriV2`: map, regions' tabs, songs, instruments, poets, ethnophore, films — the song page's player
  is still the old `ChantPlayer`), churches `pages/v2/tadzrebi/` (`TadzrebiV2`; new steps `map`, `map:<region>`, `map:near`; the church
  window in two parts „მსახურების განრიგი“ · „ტაძრის ამბავი“; feast „ჩემი კუთხე“ `sg-churches-my-region`), the games
  `pages/v2/tamashebi/` (every game's page is ONE `GameFrame` fed by `components/games/gameVariant.tsx` — tabs, steps, intro, the room
  window `RoomSetupV2` with „ვთამაშობ / მხოლოდ ვუძღვები“ for the five board games, `LobbyV2`, `TurnFrame` for a turn, `Matiane` for the
  end; `CircleNames` drags), the profile `pages/v2/propili/` (`ProfileV2`, personal info, singing, schedule, buttons, photo crop,
  `Reminders` = settings mapItem `reminders`, `MoveSheetV2`, widget link) and the first meeting / sign-in `pages/v2/gatsnoba/`
  (`FirstMeetingV2`, `SignInV2`, `SignInScreenV2`, `LockedV2`, `WaitingHome`); **the first meeting's last three steps (abilities,
  interests, voices) may be skipped** (the user's answer of 2026-11-16, boards x-gatsnoba-5…7): `firstMeeting.skipped`,
  `meetingDone` in `utils/profileFields.ts` lets the app go on while `profileComplete` (the admin's „პროფილი არასრული“) still
  lists them. The admin panel `pages/v2/admini/` (`AdminV2`, Home, People, Person, Classes, Teachers, School, Sections, Numbers,
  Albums; `admin` is in MAP_PAGES; the data hook `components/admin/useAdminData.ts`; the confirm window in the new look inside
  `ConfirmHost`); a class over 12 members folds its roll by voice for teachers (`klasi/MembersTab`). Medavitne `pages/v2/medavitne/`
  and abituri `pages/v2/abituri/` (its old tabs are mapItem screens: `program`, `program/practice`, `theory[/<lesson>]`,
  `theory/trainer`, `theory/mock`, `colloquium[/quiz]`, `admission`; the lesson, trainer, mock and practice still draw the old parts
  inside). The school's AI assistant `pages/v2/damkhmare/` (`openAssistant`, history step `sgAssistant`; ✦ on the class bar and a row
  on the admin home; rules `utils/aiAssistant.ts` + test: plans `message` · `classMessage` · `createClass` done only after „კი“, only
  reachable people, a class only for admins, ≤ 30 people, ≤ 1000 letters; the AI gets first names and class names only). The
  regent's following bar `pages/v2/notes/ChoirBar.tsx` (four states; the regent's switch „გუნდი მომყვება“ on the program page sends
  the program first). Waiting screens: `components/shell/PageSkeleton.tsx` (`Waiting` → a skeleton, after 10 s `LoadFailed`;
  `LinesSkeleton`, `NotesSkeleton`) — no spinners where a page or list loads. The learning mode's result lines `hitsLine` /
  `verdictLine` (`utils/aiLesson.ts`), a miss is gold, `learn/MicHelp.tsx` when the microphone is off. „ოსტატობა“'s AI score
  (`pages/v2/ostatoba/AiScore.tsx`): the daily limit is gone in both looks — the school's month budget only; three lines of one word
  + one tip; offline takes wait in `utils/aiScoreQueue.ts` and go when the connection is back. The phones' ring card in the new look
  `pages/v2/shetkobinebebi/RingAsk.tsx`. Dark mode lists more pages in `DARK_PAGES`. „მკითხე“ (`pages/v2/mkitkhe/`, from the search page): the 40 ready
  answers `data/mkitkhe.ts` (matching `utils/mkitkhe.ts` + test; a faith question gets the priest line), AI only when none fits (10 a
  day, the school's budget, only while `aiTeacher` is on); the pages' „?“ (`HelpButton` on the notes, chant list, class + chat,
  prayer, habits, gza and profile bars) shows that page's three answers, „მაჩვენე ეკრანზე“ lights the place (`data-help` /
  `data-help-way`, `.sg-help-lit`).
- **AI teacher, step 3b — the teacher and the AI (2026-11-18)**, all only while `aiTeacher` is on for the person: instructions to
  the AI (`pages/v2/aiklasi/InstructionScreen`, class mapItem `ai-note`; x-ai-mititeba): `classes.aiNotes[]` for the class,
  `students.aiTeacherNotes[]` for one member, each with a start / end day (`utils/aiTeacherNotes.ts` + test: `activeFor`,
  `aiNotesFor(uid)` — `askAiTeacher` adds them to its prompt; the lesson's start shows two lines; a member sees theirs under the
  program, the student's page „რა შენიშნა AI-მ“). The week's report (`ReportScreen`, mapItem `ai-report`, from the class's „⋯“;
  `utils/weekReport.ts` + test, counted from the members' records, no AI call). „AI გაკვეთილი“ in a program chant's window →
  `ai-prep/<variantId>` (`aiklasi/prep/`, `utils/lessonPrep.ts` + test): the phrases, the words' questions (`askWordQuestions`) the
  teacher approves or edits, kept in `classes.aiLessons.{variantId}`; the day lesson's summary asks two approved ones (`quizFor`).
- **The final review's fixes (2026-11-19**, the user: „მთლიანად გადაამოწმე ყველაფერი დეტალურად“; review log in `/tmp/review` of that
  session): „ოსტატობა“ in the new look = `pages/v2/ostatoba/` (`OstatobaScreen` four rows გზა · გაკვეთილები · სავარჯიშოები · საწყისი
  ტესტი; gz mapItems `ostatoba`, `ostatoba~lessons`, `ostatoba~extra`, `ostatoba~levels` = `doneebi/LevelsScreen` with line chips
  and the open level unfolded); `DrillSheet` opens `DrillScreenV2` (`LessonV2`, `ExerciseV2`; logic in `mastery/useExercise`,
  `useMicTake`, `useDrillHistory`); old parts still inside ask for the light look (`useLightLook`). The teacher's 📎 card =
  `pages/v2/klasi/PinSheetV2.tsx` (switch კომენტარი · დავალება; `useNewAssignment` in AssignmentsPanel); the program item's
  sheet one „სწავლა“ + three voice tiles; „წაიკითხე ლოცვა სახელებით“ (`utils/prayerJump.ts` → the prayer scrolled to its place);
  the song card's player = `ChantPlayer layout="v2"` (same engine, the rest behind „ხმები, სიჩქარე, ტონი“). A call leaves a
  `kind:'call'` message in a private chat (`end`, `missed`, `seconds`: „ზარი დასრულდა · N წუთი“ / „გამოტოვებული ზარი · დაურეკე“) and a
  class chat shows a banner while its call runs (new look only). The school rewords the AI teacher's sentences
  (`settings/aiPhrases.texts`; the recorded voice plays only an unchanged one); a rest is offered also when accuracy falls
  (`accuracyFell`, `restReason`). „მატიანე კლასის ჩატში“ at a game's end. A computer (`lg`) has one top bar `DeskBar` (four places,
  „რას ეძებ?“, 🔔) instead of the bottom pill. The notes' „ავტო“ follows the app's „იერი“. The week report is every class
  teacher's (AI lines only while `aiTeacher`): ivarjisha N / M · attendance % · work, groups „ყურადღება“ / „კარგად მიდის“, a
  ready letter (`aiklasi/LetterSheet.tsx`, sent only by „გაგზავნა“), „AI შეცდა“ = `students.aiErred {week, by, at}` (teachers and
  admins only — rules); Monday from 09:00 the reminders Worker sends each teacher „კვირის შეჯამება მზადაა · <class>“
  (`teacherWeekNotices`, the same counting as `weekReport.ts` — tests/weekReport.test.ts runs both; once a Monday, meta `tweek:<day>`,
  quiet hours hold it — `tweek-wait`; it runs last in its minute). Sign-out asks with what happens next (x-dadastureba).
- **„უკან“ closes what is open (2026-11-20**, the user: „ჩასაკეცი არ არის სანამ უკან არ გამოვალ და უკან გამოსვლისას კიდე
  მაგდებს … ნახე ესეთი რამეებიც ყველგან“): `utils/backToClose.ts` (+ test) keeps ONE history entry per open layer (mark
  `sgOv {d, r, id}` on a copy of the page's state, so the hosts' own popstate handlers still see their keys); the phone's back
  closes the top one. `useBackToClose(open, onClose)` / `openOverlay(close)` — `close(left)`: `left` = the app's own „უკან“
  stepped past it (the page was left, the thing was not closed by hand). The manager wraps `history.back()` / `history.go(-n)`,
  so every page's `if (history.state?.key) history.back()` leaves our entries with its own; `leaveOverlaySteps(then)` first when a
  layer navigates by `replaceState` (the prompter's next kanon, the ⋯ → big notes, a link-opened notes page's close);
  `closeTopOverlay()` for Escape inside a window that catches the keys (`useLearnHistory`). Both kits' `Sheet`s use it (ui2 Sheet
  `back={false}` only for one with a step of its own — the notes' ShareSheet `sgQr`), and the ui2 Sheet closes by a pull down on
  its head. Other layers on it: the games' `TableScreen` (back = its ✕), the prompter and its „Aa“, the auto-scroll bar (the
  bottom menu hides under it), the call screen (back = the small bar), a chat's picked message and voice take, the AI lesson's
  inner screens, „ჩემი ხმა“'s phrase, the studio (stays while recording), the learned moment / share card, „ნახე მისი თვალით“.
  **A new full-screen layer or window must use it** — never leave the phone's back to the page underneath.
  Notes page: the players have a fold pill on top (`v2/notes/DockHandle.tsx`, a tap or a pull down), the phone's back folds the
  open player before it leaves the page; `sg-notes-dock` remembers a fold by hand — then ▶ only plays — until the bar's ⌃ pill
  (`BottomBar onDock`) lifts the player again. Its bar's small line drops the part that repeats the title (`barSub`, old
  spelling ვ = უ) and takes up to three lines. Kit: `TopBar` title and small line two lines (`.sg-fit2`: four with a big
  text size), `Sheet` title three, a `Seg` name of two words wraps, `Stats` stand under each other with a big text size. A page
  drawn as the home page in its place (a guest on /p/search) gets the home's frame (`framePage` in App.tsx). index.html:
  `interactive-widget=resizes-content` (Android's browser shrinks the page above the keyboard, as the Android app's window does).

## AI teacher 2.0 (plan + prototypes: https://claude.ai/artifact/PV3924yX7gnrPEb7zyGw5o; the user, 2026-11-20: „გაყევი გეგმას“)

- Seven stages, one PR each, in the plan's order: 1 ახალი მოსმენა · 2 ოქტავა და მორგება · 3 ეკრანი „ვმღერი“ და შედეგი · 4 გადასვლები და
  დღის გაკვეთილი · 5 რიტმი · 6 გახურება · 7 ადამიანის ხმა და ქართული წყობა. Before each stage say its price and wait for „კი“.
- **Stage 1 „ახალი მოსმენა“ (2026-11-21; the plan called it „ახალი ყური“)**: `utils/ear.ts` + test (`hearPitch`: the YIN difference at half the rate, the pick = the
  shortest period whose dip is within 0.1 of the best one, then its half when that dip is ≤ 0.16 — a rough voice —, silence under
  0.004 RMS, unclear over 0.42; `earFollower`: a look an octave off is put back until it lasts four looks; `cleanFrames`: a take
  tidied in hindsight — gaps of 1–2 looks, short octave slips, stray looks; `earReport`). Made voices for the tests:
  `tests/lib/madeVoice.ts`. `utils/singCapture.ts` is the one place the app listens: it takes the new ear while
  `utils/earChoice.ts` says so — the switch `newEar` „ახალი მოსმენა“ (⚙ „სკოლა“ → განყოფილებები → საიტის სხვა ნაწილები; **open for
  everyone since 2026-11-21** — the user: „თავად ჩართე“; hidden = admins only; App.tsx sets it) — else the first ear, kept only for that and the
  comparison in `utils/earOld.ts`. `stop()` returns the tidied take; parts that read `session.frames` without stopping use
  `tidyFrames` (the mastery trainers' `useMic`). **Never „ყური“ in words a person reads** (the user, 2026-11-21: „რა უბედური სახელია“) — it is „მოსმენა“: „ახალი მოსმენა“, „ძველი მოსმენა“,
  „მოსმენის შემოწმება“; the code keeps `ear`. The trial page „მოსმენის შემოწმება“ (`components/aiLesson/EarTest.tsx`, numbers
  `utils/earTrial.ts` + test): three held notes of four seconds, both ears on the same sound (`startSinging`'s `tap`, `newEar`,
  `record: false`), each ear's share heard, slips and breaks; opened from „ჩემი ხმა“ → „ხმის ზომა“ or `/?open=ear`
  (`openEarTest`). On made voices: a deep bass 100 % against the first ear's ~70–78 %, a quiet voice 100 % against 54 %, half
  the time a look. Not yet tried on real voices: if the user's numbers on the trial page are poor, strengthen the ear before stage 2.

## Home, path, profile, letters (2026-11-21)

- **The home bar's menu** (the user: „მაღლა საგანძურის სკოლის მაგივრად … გალობა სიმღერა საკრავები მედავითნეობა ლოცვანი მთქმელი
  ტაძრები ბიბლიოთეკა ვიდეოთეკა სახალისო აბიტური ამ თანმიმდევრობით … ჩამოიშალოს“): `components/shell/SectionsMenu.tsx` in
  `HomeBar` in place of the name — „განყოფილებები ▾“ drops a list in that order (each row obeys its section's switch as the vine's
  labels did; სიმღერა / მთქმელი open „ხალხური“ on that tab via `sg-khalkhuri-tab`, საკრავები = page `sakravebi`, ვიდეოთეკა =
  `videos`). **The vine has no labels any more** (`HomeV2` passes none; `HomeV2View` keeps the props) — don't bring them back unasked.
- Under the vine (`pages/v2/home/HomeClasses.tsx`): a member — their class(es) + „AI მასწავლებელი“ (`openAiLesson`; the qvevri then
  skips its own AI step); teachers — the classes they lead, admins — every class (`useManagedClasses`). Then `ShortcutShelf habits`:
  no „ჩემი ღილაკები“ heading (✎ only while editing — a long press), the kanon tile only for a psalter member with a kanon (the plain
  `special:kathisma` button is dropped there), and a „ჩვევები“ tile → today's habits in a ui2 Sheet (`pages/v2/home/HabitsSheet.tsx`, lazy).
- **„გზა“ in the profile (2026-11-22**, the user: „გზის ღილაკი აღადგინე … ეს გვერდი იხსნებოდეს ისევ ოღონდ პროფილში“): phones lost the
  bottom menu in #327, so the profile's „ჩემი“ starts with a row „გზა“ (compass, „საგანძური · N / M საგალობელი“ — `useLearnCount`)
  that opens gz `sagandzuri`; shown while section `gza` is not hidden.
- „გზა“ (`gz` with no mapItem) opens „საგანძური“ directly (`SagandzuriPage`, no ←); `GzaList` is no longer drawn (its rows' screens
  still open by mapItem). „სამოსი“ = a pill under the profile's name (`ChokhaThumb`, `pages/v2/gza/ChokhaThumb.tsx`); its row in
  „ჩემი“ is gone.
- **Classmates' private chats are closed** (the user: „მოსწავლეებს ერთმანეთთან მიწერა აღარ შეეძლოთ არც დარეკვა მხოლოდ მასწავლებელს
  და ადმინს ხედავდნენ“; answers „კლასის ჩათი დარჩეს · ძველი ჩათები დაიმალოს“): `contactGroups` gives a member only the class's
  teachers; `useDirectThreads` drops kind `peer` (the superadmin's „ყველა ჩათი“ still shows them, read only); `mayStartChatCall` only
  `teach` / admin; the rules refuse a new `peer` chat, its messages, voice, call and call cards; birthdays' „მიულოცე“ goes only
  through a teacher's chat. The class chat stays.

## „ავტომატური პროგრამა“ (plan 2.0; the user: „AI დაარქვი ყველგან … ავტომატური პროგრამა … კბილანას ლოგო“)

- Plan with 15 prototypes: https://claude.ai/artifact/5eAVduJ7UvyYVbb9AbM9Pn — what the user unticks there is not built. Each stage
  needs his go-ahead and a cost estimate first.
- **Stage 1 (2026-11-20, on today's engine — Gemini through Firebase AI Logic):** the school's assistant (`pages/v2/damkhmare/`,
  was „AI დამხმარე“) is named „ავტომატური პროგრამა“ everywhere it shows, with its own sign `GearSpark` (a cog with a spark — not
  the settings' ⚙). `ProgramFab` (App.tsx, lazy, **superadmins only** — the user's rule) = a small round wine cog on every page:
  dragged by a finger, kept where left (`sg-program-fab`), hidden in church mode, in a call and while the window is open; a tap opens
  the assistant as a small window over the page (`openAssistant({ page, mini })`, `AssistantHost`) and tells it the open page
  (`scope.page` → one line in `assistantPrompt`; „ამ გვერდზე ხარ: …“). Ready offers `utils/programOffers.ts` + test: `pageName`,
  `offersFor` („ამ გვერდზე“ first, then the rest behind „ყველა ▾“ — only what the assistant can really do), `noticedIn` („შევნიშნე“:
  counted from the scope, no AI call; „კი, მოამზადე“ only prepares a plan that still waits for „კი“), `nextSteps` under an answer.
  The cog can be switched off on a device (`damkhmare/fabPref.ts`, `sg-program-fab-off`; the user: „გათიშვა და ჩართვა შემეძლოს … რომ
  ეკრანებზე არ მიედოს“): „პარამეტრები“ → „მცურავი კბილანა“ (superadmins only), and the small window's round „დამალვა“ (with „გაუქმება“).
- **Engine switch (2026-11-22, the user: „ჩართე ხოდა ლადო“):** superadmins see „გუგლის პროგრამა · ლადოს პროგრამა“ (`Seg`) under the
  assistant's head (`damkhmare/enginePref.ts`, `sg-program-engine`, Lado by default); everyone else always asks Google. Lado = Claude
  (`claude-sonnet-5-5`) through the reminders Worker's `POST /lado { token, prompt }` (owner/superadmins only, checked on the server).
  The key is the GitHub secret `ANTHROPIC_API_KEY`, put into the Worker by `reminders-worker.yml` on every run — never in the app. It
  spends the Max plan's monthly API credit ($100, no rollover); when it is gone the call answers 402 → „დაიღალა“, nothing is charged.
- **Kept talks (2026-11-22**, the user: „რო გამოვალ ჩათიდან არ უნდა აივიწყებდეს … წინა ჩათების და ახლის გახსნა … + ღილაკით“):
  `damkhmare/history.ts` — `assistantChats/{uid}/chats/{id}` {title, at, items [{k me|ai|note, t}] ≤ 80} (rules: one's own only; the
  account's deletion takes them); the panel (`keep`) reopens the device's last talk (`sg-program-chat:<uid>`), saves 0.8 s after a
  change, the head's 🕘 lists the talks (open, 🗑) and „+“ starts a new one. A plan is kept as text only (never done again). A Lado
  failure shows its reason small under the plain words (`whyOf`; the Worker sends Claude's error text), and the Worker retries with
  the Console's newer `anthropic-version` when the old one is refused.
  Closing the window does not stop an ask (the user: „ჩათიდან გასვლის მერე წყვეტს მუშაობას … არ მინდა“): the module's `running` map
  (`uid:chatId` → the ask's task) keeps it; its answer is shown if the window is still open on that talk, else written straight into
  the kept talk (`deliver` → `saveChat`), and a window opened on that talk waits for it (busy) and then loads it. Closing also saves
  the talk at once. A plan that arrives while closed is kept as text only. **The server keeps it too (2026-11-22)**: `askLado` sends `keep {chat, items}`, the Worker's `/lado` runs under `ctx.waitUntil` and writes the answer into the talk itself (`keepLadoAnswer`; max_tokens 1500 so it fits), and a window opened on a talk whose last line is a question under 2 min old waits for it (`watchChat`).
- Not built yet: the other „AI“ words in the app (~70 files; „AI მასწავლებელი“ → „ავტომატური მასწავლებელი“), memory, photos and files, the students' program, layout by words. Don't raise Google's under-18 rule again (the user: „მე
  ვიდარდებ“).

## Plan part 1 (built 2026-10-06, branch `claude/peaceful-dijkstra-9lbmeb`, PR gbsdesign/sagandzuris-skola#1)

- **Roles** (`context/AuthContext.tsx`, `firestore.rules`): owner (the founder's address) names ≤3 superadmins,
  superadmins name admins, admins name teachers; staff roles in `admins/{email}.role`. Teachers manage only
  their own classes (`classes.teacherIds`) and psalter groups; students' `teacherIds` give their teachers
  access (`becomingTeacher` rule). No regent role and **no invite links** (the user removed them): members
  are added from `directory/{uid}` (name + photo only). Rules test: `tests/firestore-rules.test.mjs` (emulator).
- **Psalter group** (`utils/psalter.ts` + `tests/psalter.test.ts`, `hooks/usePsalter.ts`, `pages/PsalterPage.tsx`,
  `components/psalter/`): cycles of 1–2 days restart on the 1st and 15th (Georgian time, UTC+4); kathismas
  move +1 on the 1st and 15th; skipped kathismas show only in history. Names at every დიდებაი.
  Since 2026-10-20 a group lives only inside its class (`classes.psalterGroupId`, made from `teacher/ClassHeader.tsx`;
  no standalone „ახალი ჯგუფი“, admin sees it on the class row). The user calls a kathisma „კანონი“ in the UI.
  Since 2026-10-28 the group's members follow its class (`addClassMember`/`removeClassMember`), who reads a kanon is set
  only in the kanon's window, the rest in one settings window (`GroupSettingsSheet`); „წავიკითხე“ on a kathisma also marks
  my kanon (and, since 2026-10-30, one I took over to help — `useTakenByMe`).
  Since 2026-10-30 (the user: „ხალხს ვერ ვუნაწილებ“; „1 კანონი 2 კაცი“): **at most two readers a kanon** (`MAX_READERS`; the
  picker's `max`). The leader's „განაწილება“ row under the tiles (amber when kanons are free or people have none) opens
  `psalter/DistributionSheet.tsx`: „ხალხი“ (a person → their 20 tiles, a tap gives/takes at once) and „კანონები“ (a kanon →
  the picker). „ავტომატური შევსება“ = `fillDistribution` (keeps everyone, fills gaps: newcomer → free kanon, else one of a
  busy reader's, else beside a lone reader; a free kanon → a shared kanon's second reader moves, else the least busy);
  „ყველას თავიდან“ = `autoDistribute` (round by name, second readers past 20, extras past 40 wait). Every save goes through
  `saveOwners` (failures shown) and keeps the old distribution in `psalterGroups.assignmentLog` (`withPast`, once per cycle,
  last 12) so the history names who was to read then (`ownersThen`). A new class member gets a kanon at once
  (`joinClassGroup` → `giveKanon`). The leader sees a line when the admin's section „ფსალმუნთა ჯგუფი“ isn't open (members
  then see nothing). Two readers share one „წავიკითხე“ mark (either one's mark counts for the kanon).
  Since 2026-10-31 a member **without a kanon picks one themself**: the kanon's window offers „ჩემს კანონად არჩევა“ on a
  free kanon or beside one reader (asked once; changing it later is the teacher's) — `pickKanon` adds their uid to that
  list of the stored distribution with a `pick {k, by, at}` note, and the rule `pickingKanon` in `firestore.rules` lets a
  member write only that (own uid, one list under two readers, no kanon before). A pick writes no `assignmentLog`.
  Since 2026-11-06 (the user: „ვისაც კანონი არ აქვთ … სანამ არ აირჩევენ ვერ გააგრძელონ მუშაობა“, answers „ჯერ თავისუფლები · ზარზე
  და ტაძარში დაიცადოს“) a class member (not its teacher) in the group with no kanon gets a locked window over the app,
  `psalter/KanonGate.tsx` (in `App.tsx` under `FirstMeeting`): the twenty tiles, only `pickableKanons` (utils/psalter + test: the
  free ones while any is free, then beside a lone reader) can be tapped, „კანონი N — ჩემია“ saves by `pickKanonIf` (a
  transaction: only while the kanon still has the readers shown, else „ახლახან სხვამ აირჩია“), then „შენია!“ + „გაგრძელება“.
  None when every kanon has two readers, the psalter section is closed, offline, or while notes / program / church mode / a
  call is open. A class member missing from the group's `memberIds` (older classes) can't read the group, so gets no window. The home
  shelf's kanon tile (`KathismaTile`) opens the kanon's text, its ✓ marks it read (it opened the group page before).
- **Teacher panel** (`pages/TeacherPage.tsx`, `components/teacher/`), **admin panel** (`pages/AdminPanelPage.tsx`,
  `components/admin/`): sections open/მალე/hidden (`settings/sections`); JSON export. The panel's recording-binding
  form and logo card were removed 2026-10-20 (the app still reads `settings/recordings` and `settings/logo`).
  Since 2026-10-21 (edu.doit.gov.ge style) a wine-to-gold head `admin/AdminHero.tsx` with 4 big numbers that open
  their list (those filters have no chip), class cards in a 2-column grid, „სკოლა“ as folding cards (`admin/Fold.tsx`).
  Since 2026-10-20 the „one window“ rule: წევრები (one list + count filters; a tap opens the person's window
  `admin/PersonSheet.tsx` — details, role, „დამატებითი უფლებები“, access, approve/refuse, profile edit), კლასები (class
  windows, shared `LeaderChips`). Since 2026-10-28 (stage ②) no tabs: the page has the kit's `PageBar` (role under the
  title, „სკოლა“ on the right — ⚙ from 400 px), the four numbers (`AdminHero`, „—“ until loaded, „ელოდება“ amber) switch
  between the members and the classes, and ⚙ „სკოლა“ is one window (`SchoolSheet` in `admin/SchoolTab.tsx`: sections with
  40 px buttons, most listened, `admin/ExtraRights.tsx` = the centre's recordings + song texts in one card, backup).
  Every window shows its own messages inside it (sticky `Flash`). Empty filter chips hide; „ახალი კლასი“ is the dashed
  last card. **Tidied 2026-11-06 evening** (the user: „დახვეწე … თვალისთვის“): the members' chips stand in two labelled rows —
  „ვინ“ (teachers, admins, active, habits) and „ყურადღება“ (no class, incomplete, 30+ days, twins, refused, left; amber) —
  `CHIP_GROUPS` in `UsersTab`; ⚙ „სკოლა“'s cards under three small headings შეტყობინებები · წყობა · ციფრები (`GroupTitle`);
  the person's window keeps who / activity / note / classes / role open and folds the rest — `Part fold="<one-line summary>"`
  (უფლებები, ალბომები, საბავშვო, სკოლაში, and წვდომა for an admitted member). Numbers of the old სტატისტიკა tab live in `admin/StatsTab.tsx` hooks; old shortcut refs (`admin:sections`,
  `stats`, `recordings`, `requests`, `school`) still open the right part („სკოლა“ ones open the window once).
  Since 2026-10-28 (admin review, stage ①; review doc https://claude.ai/artifact/DbTEz3fwSDQkSbcxwY6yjb) a class is never
  deleted: its ✎ „არქივში“ sets `archived` on the class and its psalter group (every hook hides them, the rules close its chat,
  private chats and lessons to all but admins, the reminders Worker skips them), the fold „არქივი · N“ under the cards brings one back. `students.teacherIds` = the teachers of the member's
  classes in use (`utils/classTeachers.ts` + test): the class ✎ and the archive set it, a teacher's „ამოღება“ takes the
  class's teachers off (rule `leavingTeachers`), and the admin panel puts every list right when it opens (only with the
  server's class list, `useAllClasses().fresh`). The class ✎ keeps teachers missing from the staff list and copies the
  teachers to the class's psalter group. Errors go through `utils/errorText.ts` (plain Georgian). Tile „ყველა“ counts
  everyone; „აქტიური“ only admitted non-staff members.
  Stage ③ (2026-10-28): the person's window has „მიწერა“ (the administration's chat, `openAdminThread`), „აქტივობა“
  (`utils/personActivity.ts` + attendance of their classes), class chips that open the class page + „კლასში დამატება“
  (`addClassMember`), the kids' mode switch, who gave the role / let them in; a newcomer's class is picked before „დაშვება“.
  Filters „კლასის გარეშე“, „პროფილი არასრული“, „30+ დღე არ შემოსულა“ (chip icons hide below 400 px); a row shows the
  class instead of the e-mail; superadmins download the shown list as CSV (`utils/csv.ts`, phones without „+995“). Attention
  lines „N კლასს მასწავლებელი არ ჰყავს“, „N წევრი კლასის გარეშეა“. Class cards show „ბოლო გაკვეთილი“. Admins find people in
  the one search (group „ადამიანები“ from `directory`; `requestOpen('admin', uid)` opens the window).
  Ideas 2, 3, 5, 11 (2026-10-28): a change made at once — a role, a right, the kids' mode, a class added, a section, the
  archive — no longer asks first: the kit's `offerUndo` (dark bar, 5 s, „გაუქმება“; `UndoHost` in `App.tsx`) through
  `admin/changed.ts`, which also writes the change log `adminLog` (`utils/adminLog.ts`: admins add signed lines, superadmins
  read them in ⚙ „სკოლა“ → „ცვლილებების ჟურნალი“, nobody edits one; in the backup). ⚙ „სკოლა“ → „ტელეფონზე შეტყობინებები“
  (`utils/adminPush.ts`, `adminPush/{uid}`): „ახალი წევრი ელოდება“ (superadmins; `ensureMembership` → Worker
  `/access-request`, a tap opens `/?open=admin&person=<uid>`) and „ორშაბათის მიმოხილვა“ (Monday 10:00, `weekText`). The
  Worker sends only to people still in `admins` and adds its `subs.admin` column itself — needs only a publish of the Worker.
  Stage IV (2026-10-28): a class is edited only on its page — the ✎ list gives admins „მასწავლებლები“
  (`classes/ClassTeachersSheet.tsx`, `useLeaders` in `admin/LeaderChips.tsx`, `saveClassTeachers` also sets the members'
  teacherIds and the psalter group) and „არქივში გადატანა“, and a class nobody leads shows admins an amber „დანიშვნა“ line;
  the panel's cards have no ✎ and „ახალი კლასი“ asks only the name, then opens the page. On a computer (`useWide`, `lg`) the
  members list and the person's window stand side by side (the kit's `Sheet docked`). „გასული“ (person's window → „სკოლაში“):
  `settings/leftMembers` (`utils/leftMembers.ts`) — they keep the app; `filterTests` leaves them out of every number and
  list but the chip „გასულები“, birthdays/name days and the Worker's Monday count skip them. ⚙ „სკოლა“ → „განცხადება
  კლასებს“ (`admin/Announce.tsx`): one text into the chat of every ticked class, as the admin's message. „განყოფილებები“:
  one row per section with its „ბავშვებს“ toggle (no second list).
  Since 2026-11-01 (the user: „გამთიშველები ყველასი ცალკ-ცალკე“) the same list has „საიტის სხვა ნაწილები“ — `EXTRA_SWITCHES` in
  `data/sections.ts` (სამოსი, ნასწავლი, ოსტატობა, სამუშაო, ლოცვანი, კლასი, მიმოწერა, ძიება, კალენდარი, ჩანაწერები, აბიტურიენტს,
  დაბადების დღეები; ღია/დამალული only, kept in the same `settings/sections.state`) and „ყველას დამალვა“ (asks, undo). `useAccess().on(id)`
  reads them (admins always on); `useMembership().can` follows them for the member features of the same id; the path page `gz` stays
  while any of its parts (ჩვევები, the orbs) is open, each part shown by its own switch.
  Ideas 7–10, 12–14 (2026-10-28, the review's last PR): under the filters „მასწავლებლები“/„ადმინები“ a teaching person's row
  says what they lead (`admin/TeacherOverview.tsx`: `TeachLine` + `useLastLessons`, one listener per class on its last
  attendance; amber = no class, or no lesson for 14+ days). „მონიშვნა“ on the members list picks several people
  (`admin/BulkActions.tsx` `BulkBar`): „კლასში“ (`addClassMembers`/`removeClassMembers` in `ClassesAdmin.tsx`, with undo),
  „დაშვება“ for waiting ones (superadmins), „ჩანაწერები“ (the centre's right). Filter „შესაძლო ორმაგი“ (`utils/duplicates.ts`:
  the same phone's last 9 digits, or the same two-word name) + an amber box in the person's window that opens the twin. Since 2026-11-06 the row says why („იგივე ტელეფონი“ / „იგივე სახელი“, `whyLabel`) and each twin in the box has „სხვა ადამიანია“ (the pair goes to `settings/notTwins` `pairs`, `utils/notTwins.ts`, and leaves the list) and „ეს ზედმეტია — გასულად“ (`setLeft` on the twin); members marked „გასული“ are never twins. No merging of accounts (the user's pick: the small version).
  „ჩანიშვნა“ in the person's window = an admin-only note (`utils/adminNotes.ts`, `adminNotes/{uid}` {text ≤2000, by = the
  writer's e-mail, at}; rules: admins only; in the backup). A „მალე“ section can get „გახსნის დღე“ (`settings/sections` `openOn`;
  `stateOnDay` in `data/sections.ts` opens it on that Tbilisi day; `useSections().stored` = the saved state). ⚙ „სკოლა“ →
  „სკოლის ზრდა“ (`admin/GrowthFold.tsx`, `utils/growth.ts`): new members by month from `createdAt`, active members by week from
  `settings/growth.weeks` (the panel keeps this week's count when an admin opens it — `hooks/useGrowth.ts`, so weeks start
  2026-10-28) — and „ვის რა შეუძლია“ (`admin/RolesFold.tsx`, a card per role). Idea 15 (automatic backup) waits on the user:
  phone numbers need a protected place first.
- **Access** (`hooks/useAccess.ts`): guests see chant books + synth, prayers, song/მთქმელი names only (no
  recordings anywhere); kids' mode is switched by the teacher per student (`students.kidsMode`, no PIN).
- **Home buttons** (`utils/shortcuts.ts`, `components/home/ShortcutShelf.tsx`, `students.shortcuts`, ≤8; hidden
  until chosen; class `defaultShortcuts`). Class mode filters the chant lists to the class program.
- **Reminders Worker** (`worker/reminders/`, D1 + text pushes + group/assignment reminders): published by the workflow
  above, which also does the old one-time setup of `docs/შეხსენებების-სერვერი.md` (finds or makes the D1 database, fills
  its id into wrangler.toml for the run, runs `schema.sql`, gives the Worker `FIREBASE_SA` once from `FIREBASE_SERVICE_ACCOUNT` — the user agreed 2026-10-28 — and warns when `VAPID_PRIVATE_JWK` is missing).
- `VITE_EMULATORS=1` points the app at local Firebase emulators — not used any more (the user's rule, 2026-10-28).

## Plan part 2 (tab „მე-2 ნაწილის სამუშაო გეგმა“ in the plan doc below; six stages, one PR each)

- **Stage 1 built 2026-10-06** (branch `claude/trusting-ptolemy-e66s0f`): sign-in by an e-mail link
  (`utils/emailLink.ts`, `components/access/SignInChoices.tsx`, `EmailLinkFinish.tsx`; header „შესვლა“ opens
  the sheet via `openSignIn()`). Needs "Email link (passwordless sign-in)" on in the Firebase console.
  „პირველი გაცნობა“ (`components/onboarding/FirstMeeting.tsx`): a locked form (no ✕, only „გამოსვლა“) over
  the app until the profile is complete — six cards: Georgian name, birth date (lists), region (list) + town or
  village, phone, status („დამწყები / ვგალობ / ვმღერი / ვუკრავ“), voices. Every field is required (the user's
  rule); what counts as complete is `utils/profileFields.ts` (+ `tests/profileFields.test.ts`). It waits while
  notes, the program or church mode is open. The user removed „რისთვის მოხვედით?“ — don't bring it back.
  Phone lives only in `students/{uid}.profile.phone` (not in `directory`). `AuthContext` no longer writes empty
  name/photo on sign-in.
- **Admission of new members** (pushed to main 2026-10-06, commit 261611b, with the private chats): `utils/memberAccess.ts`
  (`memberAccess/{uid}` status pending/approved/rejected + features; `accessDecisions/{uid}` who decided, superadmins
  only). Pending = guest view + „მიმდინარეობს დამატება“ (`components/access/MembershipGate.tsx`); refused = signed out
  with „დამატება შეფერხებულია“ every time. Superadmins decide in admin panel → მომხმარებლები, in the person's window (`admin/PersonSheet.tsx`; records and
  `saveAccess` in `admin/AccessRequests.tsx`).
  Old members (students doc, no memberAccess) and staff keep everything. Features not given are hidden, never locked.
  Search and the church calendar are features too (the user's choice): guests and waiting members don't get them.
- The app's Firestore database id is `ai-studio-…`, not `(default)`.

## Roadmap (ideas not built yet — confirm open questions with the user first)

Full plan (Georgian doc): https://claude.ai/code/artifact/f10aa016-d92d-4522-8968-2e6acba2d6ab

**Redesign in 8 stages (agreed 2026-10-25; audit of every page with 204 findings and the stage plan:
https://claude.ai/artifact/Q5taZYajdGvJEVpHmoHVEu).** Each stage = one PR (no emulator screenshots any more — see
„Only the checks a change needs“). 1 საძირკველი — done (kit rules above). 2 class page = the only workplace (teacher panel removed,
psalter group inside the class). 3 library lighter (no plates under the books). 4 birthdays/name days page + push
5/3/1 days before (members see month list without year; teachers/admins all). 5 women's costume beside the chokha
(images by Gemini in the chokha's style, approved by the user first; girls open it first, by `nameGender`).
6 „მანერა“ → „ოსტატობა“ (exercises, tips, step-by-step lessons the teacher builds). 7 pearls game + AI teacher that
listens (Gemini through Firebase AI Logic). 8 calls on Android (wake lock, push, TURN key from the user).

1–3. Built (see above).
4. Pearls/chests game — **removed 2026-11-05** (see „ნასწავლი“'s pearls and chests above; kept here as history) — built 2026-10-25 (redesign stage 7, branch `claude/dazzling-goodall-inv60p`). Since 2026-10-27
   the fifth round button „მარგალიტები“ of „საგანძურის გზა“ (`PathOrbs`, body `pearls/PearlChests.tsx`; the games page is
   the hub above), shown while section `margalitebi` is open (open by default). Three chests in `data/pearls.ts` (cards on
   top: წირვა vol. IX №58–77, მწუხრი and ცისკარი from vol. I), the first phrase of the chosen voice from the book notes
   (`utils/pearls.ts` `phraseOf`), singing heard in the browser (`utils/pitch.ts`: YIN pitch, notes, key-free score —
   since 2026-10-28 an in-order alignment (LCS), so one wrong note no longer pulls the rest out of line; ≥80% polishes;
   `utils/singCapture.ts`); „სად შეცდი“ (`missedNotes`: each missed note too high / too low / not heard, numbered red on
   the mirror). Each voice keeps its own best (`pearls[id].voices`); all three polished = a golden pearl (`isGolden`),
   three dots under each pearl. Sheet `components/pearls/PearlSheet.tsx`. Best try in `students.pearls`, best take (MP3) in
   `pearlTakes/{uid}/takes/{versionId}`; the teacher hears it and approves („ჩათვლა“ → `students.pearlShine`, teachers
   only) in the member's window (`PearlReview`, first in it; the class page's own pearls card was removed 2026-11-04 — a
   💎 N by the member's name in the class roll says whose window to open). Since
   2026-10-28 every 5 shining pearls give the outfit of „ჩემი სამოსი“ its next part (`utils/pearlGifts.ts` + test,
   `hooks/usePearlGifts.ts`: the member's own app adds it from the path page — `PearlGiftBanner` in `PathOrbs` — and keeps
   `students.pearlGifts {steps, parts, seen}`; the pearls panel shows „შემდეგი ჯილდო“), and `utils/pearlWish.ts` opens a
   wished pearl on the path page (the home card „დღის მარგალიტი“ was taken off at the user's wish, 2026-10-31). „AI მასწავლებელი“ (`utils/aiTeacher.ts`, gemini-3.8-flash through
   Firebase AI Logic with the try-on's App Check; 3 a day per device, superadmins unlimited) — works only on the
   deployed site. Tested in the emulator with a fake microphone WAV (Chromium `--use-file-for-fake-audio-capture`).
- Birthdays and name days (redesign stage 4, 2026-10-25): page `birthdays` (`pages/BirthdaysPage.tsx`), records
  `birthdays/{uid}` + staff-only `birthYears/{uid}` written from the profile (`utils/birthdays.ts`), and „ანგელოზის დღე“
  the member picks from the church-calendar days that name their (baptismal) name (`components/birthdays/MyNameDay.tsx`,
  matching in `utils/nameDayMatch.ts` + test, records `nameDays/{uid}` in `utils/nameDays.ts`). Home gold line and phone
  notices 5/3/1 days before for staff: `components/home/BirthdaysSoon.tsx`.
- **„ჩემი სამოსი“: real parts only by photo (2026-11-08**, the user: „მუდმივად … დარჩენა … თუ … კამერის ფუნქციით გადაუღებს საკუთარ
  ნამდვილ ნაწილს … AI შეუმოწმებს … აწყობილი ჩოხა და სამოსის მწვანე პროგრეს ზოლი დაიშალოს როგორც კი გამოვა მაგ გვერდიდან“, answers
  „მხოლოდ კამერით · პატარა ფოტო · კაბაც“): a tapped part of the chokha or the kaba is only **tried on** — `utils/samosiTry.ts`, in
  memory, never saved; `clearTried()` runs when PathOrbs or the profile's (non-`bare`) ChemiSamosi unmounts, so the figure and the
  path's ring (`useSamosiSummary`: `count` with the tried, `real` without — the widget sends `real`) go back on leaving the page. A
  part's card under the figure (`views/SamosiProof.tsx` `PartCard`) has „გადაიღე შენი X“ (`capture="environment"`, not on a teacher's
  look): `utils/samosiProof.ts` `checkRealPart` asks Gemini (`AI_TEACHER_MODEL`, JSON `{ok, why}`; 10 a day on the device, the owner
  none) whether it is a real one of that kind (`PART_WORDS`; a screen or a printed picture is refused), then `saveProof` keeps a
  360 px JPEG in `samosiProof/{uid}/parts/{partId}` (rules: the member writes `image` < 200 KB + `at`; the member, their teachers
  and admins read; they and admins delete; the account's deletion takes them — `OWN_SUBS`) and adds the id to
  `students.samosiReal` / `.kabaReal`. A real part's card shows its photo and „წაშლა“ (back to tried). Tiles: green ✓ real, wine ✓
  tried (`PartMark`, `tileTone`, `ProofLegend`); the bar = real green + tried wine, the count real only; the cheer and fireworks only
  for a proven part. The old `students.samosi` / `.kaba` lists are no longer read.
- „ქართული კაბა“ beside the chokha (redesign stage 5, built 2026-10-25): „ჩემი სამოსი“ gets a ჩოხა / ქართული კაბა switch
  (`ChemiSamosi.tsx`; a girl's name by `nameGender` opens the kaba first; choice in `students.samosiOutfit`, parts in
  `students.kaba`). Parts in `data/kabaData.ts` (კაბა, გულისპირი, სარტყელი, ქათიბი, ლეჩაქი). The pictures are made by the
  owner in „კაბის სახელოსნო“ (`KabaStudio.tsx`, only the owner sees it): Gemini draws the whole dress in the chokha
  photo's style on green, each part is cut out of it, the green is keyed out in the browser (`utils/kabaArt.ts`), kept
  in `samosiArt/kaba-*` (Firestore bytes); members see the kaba only after „გამოქვეყნება“ (`samosiArt/kaba.published`).
  Until the owner makes and publishes the pictures on the live site, members see only the chokha.
  **The user's own outfit (2026-11-15**; the user sent 14 photos of a woman in church in a black velvet katibi: „სამოსის
  განყოფილებაში ასეთი სამოსი ამიწყე ნამდვილი ნახატით როგორც ჩოხაა“, answers „ა ა“ = the studio draws it · the kaba becomes this
  outfit): the dress picture is a pale grey-blue dress under a floor-length black velvet katibi with long hanging slit sleeves
  lined with slate-blue-and-gold brocade (`FIGURE_PROMPT` in `utils/kabaArt.ts`; the brocade is called a blue so the green key
  leaves it), drawn in the chokha photo's style from three garment-only crops of those photos (`public/home/samosi/ref/kaba-*.jpg`,
  nobody's face; kept out of the precache by `globIgnores`). A sixth part „ბაღდადი“ (`baghdadi`, `head` + `over`: the patterned
  silk kerchief worn over the lechaki — the Georgian Encyclopedia's „ბაღდადი“, „ლეჩაქი“, „თავსაბურავი“; no second source found)
  has a picture of its own (`HEAD_PROMPTS`) and lies over the dress's layers (`KabaFigure` lays the collar's room over the dress
  again). Each headdress has its own place (`samosiArt/kaba.heads {id: {y, w}}`, the old `head` = the veil's; `kabaHeadPlace`).
  A part made before the dress picture kept now is stale (`kabaStale`, by `at`): the studio marks it „ძველია“, „ყველა დარჩენილის
  შექმნა“ makes it again, and the dress shows only when `kabaReady`. „გამოქვეყნება“ also keeps how many parts it published
  (`samosiArt/kaba.parts`); `useKabaSettings().published` is true only while that equals `KABA_TOTAL`, and keeping a new dress
  picture unpublishes — so members never get an empty dress tab: it stays hidden until the owner draws the new dress, makes
  all six parts and publishes again. „ჩაიცვი ქართულად“ puts the kerchief on last (`KABA_STEPS`); its paper kit keeps
  its five drawn pieces (it filters the steps). The hanging sleeves' old name („ყურთმაჯი“) was not verified — not in the app's words.
5. **My voice**: the user wants AI to learn their voice. Plan discussed 2026-10-06: speech via ElevenLabs
   voice cloning (supports Georgian); singing via RVC voice conversion (Applio on Google Colab — the user's
   PC has only a 2 GB MX130 GPU). Generated audio is made in advance and served like other recordings.
   Nothing built yet.

Pending small tasks the user mentioned: remove the old Drive `ნოტები` sheets from `chantMediaRegistry.ts`
(only when the user asks); bind mp3s for the folk songs marked `pendingWma` once uploaded to Drive.

- **Words in the vine's grapes (2026-11-22)**: after many tries (flat, amber, photo grapes — all refused) the user kept the first red
  bunch, „ოდნავ სადა“, and asked for all four the same way: `v2/home/LettersBunch.tsx` draws any word, a grape a letter (letters
  always IN the grapes — a name tag under a plain bunch was refused). Left to right: „გალობა“, „სიმღერა“, „ლოცვანი“ (`BUNCH_SPOT` in
  HomeV2View) and „გაკვეთილი“ on the right, which still opens the letters. Those three sections left the home bar's menu
  (`VINE_SECTIONS`); `useSections` (SectionsMenu) gives both the menu's rows and the bunches' taps, with the admin's switches. The
  picture's own bunches were all taken out of `public/home/vine.png`. Don't restyle the grapes unasked.
- **No bottom menu on phones, „წერილები“ as a grape bunch, the library's themes on its front, the AI teacher renamed (2026-11-21**,
  the user: „პროფილის ღილაკი ზევით აიტანე … ლუპა დაპატარავე … სიტყვა წერილები მარცვლებში ჩაწერე ასო ასო და გააცოცხლე მტევანი“; „საპატრიარქო
  ბიბლიოთეკა წაშალე … კატეგორიები გარე უჯრაზევე“; „სადაც AI მასწავლებელი აწერია ყველგან დააწერე ავტომატური სასწავლო პროგრამა“): phones
  draw no `BottomNav` (App mounts only `AppBadge` for the icon's count; `TOP_PAGES` is empty, so gz, messages and profile have „უკან“);
  the home bar = logo · „განყოფილებები ▾“ · 🔍 · 👤 (my photo) · 🔔, all 36 px (`HomeBar`); the computer's `DeskBar` is unchanged. The vine's
  right bunch was taken out of `public/home/vine.png` and is drawn by `v2/home/LettersBunch.tsx` (8 grapes 3·2·2·1 = წ ე რ ი ლ ე ბ ი,
  sways, `sg-grape` lights them in turn, `sg-bunch-hop` + a count while letters wait; a tap = the old menu's „წერილები“ via
  `useNavPlaces`). The library's front (`v2/library/Front.tsx`) has no „საპატრიარქოს ბიბლიოთეკა“ cover: „წიგნები თემებით“ = a row a
  `P_CATEGORIES` entry (reordered) → `patriarq:<category>`; a bare `patriarq` shows the front. The app says „ავტომატური სასწავლო პროგრამა“
  (declined: -ს / -მა / -ის / -თან) wherever it said „AI მასწავლებელი“ — never write the old name again.
- **Classes left the home; class chats head „წერილები“ (2026-11-22**, the user: „აქედან მოხსენი … თითოეული კლასის ჩათი … სიის თავში
  … დაბადების დღეები კლასის თავზე … მარტო იმ კლასის წევრები“): `HomeV2` no longer draws `HomeClasses` (file kept, unused). In
  `LettersPage` class chat items (`Item.cls` = the class's members + teachers) sort before every other chat; over each one
  `BirthdaysSoon row only={cls}` shows that class's coming birthdays (still teachers/admins only). The open class chat's head
  (logo + name) opens the class page (`openClass`) — the class page's way in now. **Same day, later** (the user: „სულ თავში იყოს
  ყოველთვის … განსხვავებულად გამოკვეთე … სხვა ხალხი … ვინც მომწერა ზემოთ“, then „ესეთი დაყოფა არ მინდა … თხლად … მუქ ლურჯში“): one
  list „ჩათები“ — no sections —, the class chats first, each an ordinary row in a thin dark-blue frame (`ChatRow group`: 1.5px,
  sea mixed with ink, `rounded-tile`, inset `p-1.5`); the rest newest message first (pins / a student's teachers still before them). Then (the user: „შიგნით რომაა ეგენი
  გარეთ გამოიტანე … მარტო დაწყების საათი … დიდხანს დაჭერისას რედაქტირება … ფანქარი არ უნდა“): the lesson times left the open class
  chat (`ClassChat timetable={false}` in `LettersPage`) for the class's row — `ClassTimes` in `parts.tsx`: small pills „სამ 18:00“
  (start only, the next one filled, no „N დღეში“); a long press on them opens `ScheduleSheet` for the class's teachers/admins (no ✎;
  they stop the row's own long press/swipe). The open class chat's head is compact (logo 32px, name 15px up to 2 lines, „N წევრი ·
  გვერდი ›“). The list's page name and the home's main button say **„სწავლა“** (was „წერილები“ / „გაკვეთილი“; the user: „სწავლა
  დააწერე აქაც და შიგნითაც“). The times' long press opens the class page's own `TimetableSheet` (`klasi/teacher/Timetable.tsx`, edit).
  Under the open class chat's name (`ClassChat under`) one row of pills (`ClassChatTools` in `parts.tsx`): „პროგრამა“ · „წევრები“ —
  „პროგრამა“ unfolds the class page's `ProgramTab` right there under the head (lazy, scrolls inside up to 60dvh; the user: „შიგნით
  კი არ შედიოდეს … იქვე ჩამოიშალოს“), „წევრები“ opens the class page on that tab (`keepClassTab` + `openClass`), only for the
  class's teachers/admins. The program's
  cog is only its sign (no words), a round button at that row's right end, under the phone (`ClassChatTools end` = `AssistantButton`;
  the user: „წარწერა მოაცილე … ყურმილის დაბლა ჩასვი“), for the class's teachers/admins while `useAssistantAllowed`. The name held long opens the class
  page's „მეტი“ (`ClassMoreSheet openItem` — its program / report / AI-note rows open the class page first, then the item).
- **Hearts and emoji in the chats (2026-11-22**, the user: „როგორც მესენჯერს აქვს … სმს-ებზე დაგულების ფუნქცია … ემოჯის გაგზავნის
  ფუნქცია“, answers „მხოლოდ გული ❤️ · დაჭერა + ორჯერ შეხება · პანელი + დიდი ❤️ · კლასის ჩათები ყველა თავში“): `ChatPanel` (both chats,
  both looks) — a message's `hearts` (uids; `toggleHeart` in useClassChat, `arrayUnion`/`arrayRemove`; rules `heartOnly()`: only
  `hearts` changes and only one's own uid, class and private messages; tests in the rules test). A long press shows „❤️“ (and „წაშლა“
  for one's own) under the message, two taps within 320 ms toggle the heart; the count sits on the bubble's corner, a tap lists who
  (a Sheet; names from the chat's own messages). Not on calls, game cards, a class's pins or sending messages; a heart's write does
  not make a message „sending“ again (useChat keeps `pending` false once arrived). The field's 😊 opens an emoji panel (`EMOJIS`,
  inserted at the cursor, the field's focus closes it, „უკან“ too); an empty field shows the mic and a big ❤️ that sends „❤️“; a
  message of 1–3 emoji is drawn big without its bubble (`bigEmoji`). The letters' list: every class one sees (the chips — for admins
  every class) has its chat on top, never hidden (no swipe, no „დამალვა“ — `ChatMenu keep`); a student's row on a teacher's / the
  administration's side shows their pearls (`usePearlTotals`: items with a voice marked, each student's record read once in 3 min;
  a softly shining `PearlIcon` + the number, under the date). The private chat's head: the name and its small line on one line each;
  „ავტ.პროგ.“ is only its sign now — a round 👩‍🏫 button (the user picked that emoji), no words. Since the evening every member's
  row shows the pearl and its number, 0 too (a matte pearl), unless their record can't be read (the user: „ვის რამდენი მარგალიტი აქვთ ჯამში“).
- **Photos, files and the quick button in the chats (2026-11-22**, the user: „გაგზავნის ისარი ჩასვი … დიდხანს დაჭერისას ფანჯარა და
  სმაილის შეცვლა … თავდაპირველად ისარი ყველგან … ფოტოს ატვირთვა, გადაღება, ვოისი და ფაილი“ as Messenger's; answers „10 მბ-მდე ·
  ბარათი „+“-ში“): `ChatPanel`'s row = + (a file; with `onAttach` a sheet: ფაილი · ბარათი მოსწავლეს) · 📷 (`capture`) · 🖼 (≤ 10) ·
  🎤, folded to one › while typing; the field says „წერილი“; the right button is the arrow, a long press picks the device's quick
  emoji (`ChatMedia.tsx` `QuickSheet`, `sg-chat-quick`; none = the arrow, which on an empty field only focuses it). Kinds `photo`
  (`utils/chatPhoto.ts`: ≤ 1600 px ~2 MB JPEG in parts + a ≤ 55 000-letter `thumb` in the message, `w`/`h`) and `file` (`fname`,
  `size` ≤ 10 MB, `mime`) keep their bytes in the voice messages' `voice/{msg}_{n}` parts, written eight a batch with the message
  last (`sendWithParts`); `text` = „📷 ფოტო“ / „📎 name“ so lists and phone notices need nothing new; rules `mediaFields`. A photo
  opens full screen (`PhotoViewer`, ⬇), a file downloads by a tap.
- **„დასწრება“ (2026-11-22**, the user: „გაუგებარია … მარტივად კლასების მიხედვით ვნიშნავდე … სტატისტიკასაც ვხედავდე … დასწრების
  ღილაკი მიამაგრე“): `pages/v2/daswreba/AttendanceSheet.tsx` — class chips · „მონიშვნა“ (lesson day ‹ ›, „ყველა მოვიდა“, a tap on a
  name) · „სტატისტიკა“ (`utils/attendanceStats.ts` + test: the class's share, each member's share and the newest lessons missed in a
  row, the lessons — a tap marks that day). Opened from the class's „მეტი“ (its first row — `ClassMoreSheet`, so the class chat's
  name held long; only that class's members; the „სწავლა“ head's 📅 went the same evening — the user: „დასწრება გადაუტანე მეტში …
  ყველა კლასს თავისი დასწრება“) and the class's „წევრები“ row (the old card and the ✓ on every name are gone). On every class row the calendar sign is a button for its leaders —
  a tap opens the timetable, a class with none says „გაკვეთილის დანიშვნა“.
- **The psalter group on the „სწავლა“ list (2026-11-22**, the user: „ამას მინდა დაბლა შლიდეს მათთვის ვინც ფსალმუნთა ჯგუფშია სწავლის
  გვერდით“): a round 📖 before the 👁 (anyone in a group — `useMyPsalterGroups` —, while section `medavitneoba` is open) unfolds
  `PsalterFold` (PsalterScreen.tsx: the page's `Body` without its bar, lazy) under the head; „ვინ რომელ კანონს“ / „ეს წრე“ open page
  `psalter` on them.
- **The psalter card's ✎ (2026-11-22**, the user: „მოხაზული ფუნქციები პატარა ფანქარით ჩასვი მაღლა მარჯვნივ … ციფრზე დაჭერისას
  პირდაპირ ფსალმუნს ხსნიდეს, დიდხანს დაჭერისას … წაკითხულად; სიტყვა წაიკითხე მოხსენი“): `Body`'s rows (ვინ რომელ კანონს, ეს წრე,
  ვერ ვკითხულობ, შეხსენება) moved into a sheet behind a round ✎ in the wine card's top right (`Hero corner`); a leader who
  doesn't read keeps the two links inline. A number's tap opens the kanon; a long press marks it read / takes the mark back
  (same rights as the window), else opens the old `KanonSheet`. „დაბრუნება“ of a taken kanon is now a row in the ✎ sheet. The
  card's „წაიკითხე“ is a round 📖 only.
- **The „სწავლა“ list's head (2026-11-22**, the user: „ეს ღილაკები მოხსენი ხოლო იმას ფს.ჯ. დაუწერე გვერდთან“): the 👁 (all chats,
  only to look) and ✎ (new letter) are gone; the psalter group's 📖 is a pill with „ფს.ჯ.“ written beside it (the teacher's
  „დასწრება“ stays; that evening it moved to the class's „მეტი“). The open class chat's tool row lost „წევრები“ (the user: „ეს
  მოხსენი“) and „პროგრამა“ became a round sign before the phone (`ClassChat headTools`; „სიტყვა მოაცილე … ყურმილის წინ“) — the row
  keeps only the cog. A class row's long press opens the class's „მეტი“ (its leaders) and class chats can't be pinned — pins only
  for people (the user: „მიმაგრება დარჩეს მხოლოდ ინდივიდუალურ წევრებზე“); „მეტი“ got „სასწავლო პროგრამა“ (the class page on its
  program tab, `askClassTab`) and the old row is „პროგრამის დალაგება“. Later that evening: the cog went down after the field's
  microphone (`ChatPanel extraTool`); the field's row is compact — 32px signs (`ToolSign`, finger area 36×44) folding to one ›
  while the finger is in the field (`typing`), so the field is wide (the user: „კბილანა მიკროფონის შემდეგ … ღილაკები უფრო
  კომპაქტური … წერილის დასაწერი ადგილი ვიწროა“); the class chips on top of the list are gone — each class row has a ▾ (`ChatRow
  fold`) that shows only its members' chats under the classes, none open = all (the user: „ჩამოსაშლელი ისარი … კლასების
  გადამრთველები მოხსენი“); the lesson's window (`klasi/teacher/Timetable.tsx`) = seven round days in one row, the times and the
  place in boxes, „მზადაა“ then a quiet red „წაშლა“ (the user: „ეს პანელი ძალიან უაზროდ არის დახვეწე“); the home bar's 🔔 stands
  right by the logo, before the name (`HomeBar`, the user's mark); the open class chat's head no longer opens the class page (only
  its long press → „მეტი“ for leaders; the small line is „N წევრი“ — the user: „ჩათის სათაურზე დაჭერისას … გვერდი … არ მინდა“). The class rows were made tighter that evening, then given their first size back (48px logo, the times
  under „კლასის ჩათი · N წევრი“ — the user: „ჩათები ისევ ამ ზომის გახადო“); their ▾ stays. A class row shows only its lesson hours, and nothing
  when none are set (no calendar sign, no „გაკვეთილის დანიშვნა“ — the timetable opens from „მეტი“ or a long press on the hours).
  The pearls on a member's row are live (`usePearlTotals`: one shared listener a student, counted again on every change), 25 %
  bigger (22 px, `text-body`), and a tap on them opens that student's path page (`ChatRow onPearls` → `openStudent` + `studentItem
  …'gza'`). The field's signs (`ToolSign`) never take the focus on the way down — the keyboard closing under the finger used to
  lose the tap (the cog „did nothing“); the field lets go only once the tap has landed. The psalter card's 📖 and „წავიკითხე“
  stand up beside the title before the ✎ (`Hero aside`, `HeroButton small`), the ✎ 20 % smaller (29 px). The private chat (`DmChat`) has the same cog after
  the microphone for teachers and admins (`extraTool`, `openAssistant({ classId, page: 'dm' })`); its 👩‍🏫 up top stays the day lesson. A member's row on the staff side: the pearl (24 px) then the
  outfit's chokha the same size (`ChatRow outfit` from `usePearlTotals().outfits`: the chosen outfit's proved parts — pale with none,
  coloured with one, `.sg-outfit-shine` when whole); a tap opens `StudentOutfit.tsx` (the figure + its parts; since 2026-11-22 a part's tap opens the profile's `PartSheet forUid` — the teacher / admin photographs the student's real part, the AI checks it, it is kept in the student's outfit; rules let the student's teacher or an admin write `samosiProof`). No
  „ჩათები“ heading over the list; the „ფს.ჯ.“ pill is 36 px with the book in a small wine round. The home's „სწავლა“ card has a round ⛪ before its arrow
  for teachers and admins (`lesson.onProgram` = `openProgram`, „დღევანდელი წირვა“). The psalter page has no ⋯: the group's settings (`ParamsSheet`)
  open from the ✎ sheet's row „ჯგუფის პარამეტრები“ (leaders), on the page and in the „სწავლა“ fold alike. The class chat's program fold is `ProgramTab compact` (one header line
  with „N / M“, a thin bar, „+“ beside the ☁, tighter rows, no psalter row).
  open from the ✎ sheet's row „ჯგუფის პარამეტრები“ (leaders), on the page and in the „სწავლა“ fold alike.
- **A superadmin's hand on a member (2026-11-22**, the user: „წაშლა სკოლიდან … შეჩერება დროებით … 404 … წაშლილებში … აღდგენა ან სამუდამოდ
  წაშლა … კლასიდან კლასში ან კლასის გარეშე“; answers „მხოლოდ სუპერადმინებს · ანგარიში და ყველა მონაცემი · ძველიდან ამოვიდეს, ახალში
  შევიდეს“): a member's row's long press (`ChatMenu extra` → `tserilebi/MemberActions.tsx`, superadmins only) = „კლასის შეცვლა“ (out of
  every class, into the picked one, or „კლასის გარეშე“ — `moveMember`), „დროებით შეჩერება“ / „შეჩერების მოხსნა“ and „სკოლიდან წაშლა“.
  `utils/memberRemoval.ts`: `memberAccess.status` 'suspended' | 'deleted' (+ `before` = the old status and features, `removed {at, by,
  classes}`); `MembershipGate` shows the suspended a full-screen „404 · გვერდი ვერ ჩაიტვირთა“ (the user's wish) and the deleted „თქვენი
  ანგარიში წაშლილია“, and signs them out. A deleted member leaves every class and goes into `settings/removedMembers.uids`
  (`utils/removedMembers.ts`) — the letters' list hides them; the admin panel drops them from its lists and shows a row „წაშლილები · N“
  → mapItem `deleted` (`admini/Deleted.tsx`: „აღდგენა“ = the old access + classes back; „სამუდამოდ“ = the reminders Worker's
  `/delete-member` — superadmins (owner e-mail or `admins/{email}.role`), only a member already 'deleted', never staff — the same
  `wipeAccount` as one's own „ანგარიშის წაშლა“; chat messages stay). No rules change (superadmins already write `memberAccess`).
- **The whole path in the chat's fold (2026-11-21 night**, the user: „გზას რომ ჩახსნიდი … ჩამოსაშლელად პირდაპირ ჩათში“, answer „მთელი
  გზა, როგორც გზის გვერდზე“): `ChatPath` — the student's own side unfolds the whole „საგანძური“ page (`SagandzuriPage bare`, lazy: no
  bar, the ✎ by „ჩემი საგალობლები“; numbers, assignments, chips, flights, ოსტატობა); the teacher's side keeps its ჩათვლა / დამატება /
  დავალებად მიცემა and gets the two numbers, the bar and the service chips (`gza/chips.ts` `chipsOf`, shared with the page). The fold
  scrolls inside up to 72dvh.
- **Arranging a service's chant list (2026-11-22**, the user: „დიდხანს დაჭერისას … არქივში გადატანა ან წაშლა ან რიგის შეცვლა“; answers
  „ყველასთვის, მხოლოდ ადმინი ცვლის · არქივი სიის ბოლოს ჩამოსაშლელში, წაშლა სულ ქრება — აღდგენა ადმინის პანელიდან · ▲ ▼“): an admin's long
  press on a row of `v2/galoba/ChantListScreen` opens a sheet — place N / M with „მაღლა“ / „დაბლა“, „არქივში გადატანა“ (the fold „არქივი ·
  N“ under the list, everyone sees it; „არქივიდან დაბრუნება“ there) and „წაშლა“ (asks; gone for everyone). Stored in
  `settings/chantListEdits.services[service] {order, archived, deleted, deletedAt}` (`utils/chantListEdits.ts`, `arrange`; no rules
  change). The admin panel's row „წაშლილი საგალობლები · N“ → mapItem `chants` (`admini/DeletedChants.tsx`, „აღდგენა“). Only this list —
  the search and the books still find a deleted chant.
- **A version card's long press (2026-11-22**, the user: „ეს ღილაკები … დიდხანს დაჭერისას ამოვიდეს ფანჯარა … ცარიელი ადგილები … კლასის
  პროგრამაში და ინდივიდუალურ პროგრამაშიც მიმაგრება … დღის მსახურებაში მონიშვნა“; answers: all four rows · a button „დღის მსახურებაში
  დამატება“ · chants first, songs / poets / films later): `v2/galoba/Versions.tsx` cards have no 🔖 / ≡+ column any more (only a small ✓
  and the liturgy's № in the grey line); a long press opens `VersionMenu.tsx`: ჩემს საგანძურში · დღევანდელ წირვაში (the regent, as
  before) · დღის მსახურებაში (`utils/dayChants.ts`: `students.dayChants {iso: ids}`, Tbilisi day; the day page's `medavitne/DayChants.tsx`
  lists them on top, today's too while it shows „ახლა“) · for teachers / admins „კლასის პროგრამაში მიმაგრება“ (a managed class, toggles,
  `saveClassProgram`) and „მოსწავლის გზაზე მიმაგრება“ (class → member, adds to `selectedChantVariants` unless there). No rules change.
- **Pins on top, a voice's title, forwarding (2026-11-22**, the user: „ვოისებს … გადაზიარების ფუნქცია … ჩათის თავში აპინვა … ვოისს ზემოთ
  სათაურის/ინსტრუქციის მიწერა გაგზავნამდე … კომპაქტურად“; answers „მასწავლებელს და ადმინს · 7“): `ChatPanel canPin` (a class's
  teachers/admins — ClassChat `isAdmin`; either side of a private chat — `canWrite`). The chat's own doc keeps `topPins` (ids, ≤ 7;
  rules: class update and the dms update list, size ≤ 7; tests in the rules test); `useTopPins` / `setTopPin` in useClassChat. One line
  under the head (📌 N/M + the pin in short, `pinPreview`; a tap goes to the message — `data-mid`, lit gold a moment — and the line
  moves to the next; ▾ = a Sheet of all, a voice plays there, ✕ unpins). A held message's menu: ❤️ · მიმაგრება/მოხსნა · გადაგზავნა
  (my own voice) · წაშლა. A voice take gets a one-line title before „გაგზავნა“ (the message's `text`, ≤ `VOICE_TITLE_MAX` 200, drawn
  bold over the player; list lines „🎤 title“). „გადაგზავნა“ = `ChatForward.tsx` (lazy): my classes' chats + my private chats (no
  peer), several at once, `forwardVoice` copies the MP3 parts into a new message with its title.
- **Reply, any message forwarded, pins unfold in place (2026-11-22 evening**, the user's Messenger screenshot: „ნებისმიერი შეტყობინების
  გადაგზავნა და დარეფლება … აპინულზე ლინკის სახელი … ფანჯარა კი არ ამოხტეს არამედ ჩამოიშალოს … კოხტა“): a held message's menu =
  ❤️ · პასუხი · მიმაგრება · გადაგზავნა · წაშლა. „პასუხი“ puts a bar over the field („პასუხი · name“ + the line, ✕) and the next text /
  voice / first photo / file carries `re {id, name, text}` (`replyOf`, `messagePreview` in useClassChat; rules `replyOk`, test); the
  bubble shows the quote on top, a tap goes to it (`goToMessage`, lit gold). „გადაგზავნა“ = any text, voice, photo or file
  (`FORWARDABLE`, `forwardMessage` copies the parts). The pinned line shows a link's site as a pill that opens it (`linkOf`, `LinkPill`);
  ▾ unfolds every pin right under the line (no Sheet; „უკან“ folds it), each with its sender · time, link pill and unpin.
