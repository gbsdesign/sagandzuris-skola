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
- **The app's font is LitMtavr everywhere (the user's rule, 2026-12-03: „lit mtavr იყოს საგანძურის აპის ფონტი ყველგან აბსოლუტურად“).**
  `@font-face "SG LitMtavr"` (`public/fonts/sg-litmtavr.woff2`, preloaded in `index.html`) is first in `--font-sans` and in
  `--font-serif-ge` (after „SG Old Script“, so old-script letters stay the app's alphabet), in `.galoba-font` and the notes page's
  font; Georgian letters only — digits and Latin come from the next font. Made from LitMtavrPS of his Drive folder „ფონტები
  (Claude-ისთვის — არ წაშალო)“: an old-keyboard font moved onto the Georgian letters, shapes untouched. Never name another font for
  app text; ხუცური still swaps it. The frozen games' print kits keep their own fonts until the user opens the games again.
- **The user's photos: never touch their pixels (the user's rule, 2026-12-10: „როცა ფოტოს გამოგიგზავნი … არ ჩაერიო შენ პიქსელებში
  არ დააფორმატო მხოლოდ მოჭერი ან ზომები შეცვალე და მოარგე … თუ საჭიროა“).** A photo or drawing he sends goes in byte for byte: no
  re-encoding, no format change, no filter or tint — unless he gives permission. Only cropping or resizing to fit is allowed, and
  only when needed (CSS fitting first).
- **The games are frozen (the user's rule, 2026-11-20: „თამაშებს არ შეეხო … თამაშებს არ ვავითარებთ სანამ არ გეტყვი მე“).** Don't
  develop, restyle or fix anything in the games — the hub, any game's page, rooms, print kits, their data — until the user says
  so himself. A flaw seen there is only written down for him. (A change elsewhere that would break a game must still keep it working.)
- **Don't widen scope.** Change only what was asked (one chant means one chant). Ask before deleting or moving files.
- **Small change — straight in; big job — one short question first** (cleaned up 2026-12-03, the user: „გაწმინდე“). A clear,
  small request (a text, a colour, a button, one fix) is built and merged at once. A big or unclear job — and each stage of a long
  one — gets one short round of questions first (recommended option first), even when the user says „აბა შენ იცი“.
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
  calendar), `src/pages/notes/CLAUDE.md` (notes page, church mode, liturgy program), `src/pages/games/CLAUDE.md` (every game — frozen).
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
  **Header since 2026-11-06 — old look only; the new look (open for everyone since 2026-11-18) has no header** (`layout/Header.tsx`; the user: „ბიბლიოთეკა აიტანე მაღლა სერჩის წინ … მრგვალად, ბიბლიოთეკის ადგილზე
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

## Main features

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
  3 534 sure takes in their songs; each album opened per member by admins — 🎧 / ⬇ apart (`data/albumAccess.ts`). Its „სხვა“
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
  sends it from his app's ⋮ → share); its photos and list are to show only to admins until he gives permission.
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
  answers „წიგნები + ცხოვრებები · ზემოდან მოიხსნას · ზედა ზოლში“): the header's 📚 went, and came back the same night right of the 🔍 (the user: „ბიბლიოთეკის ნიშანი დააბრუნე … ლუპის მარჯვნივ“; the orb stays too); a fifth orb (teal ring, `PATH_ORBS`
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
- **Library** page (`biblioteka`) **since 2026-12-11 = ლოცვანი, ვიდეოთეკა (paisi), the mp3s and albums only** (the user: „ლოცვანის გარდა
  ყველა წიგნი და პდფ წაშალე ისე რომ ვეღარ ადგეს … ვიდეოთეკა დარჩეს … მპ3-ები“): Sacred History, feasts, saints' lives (`public/lives`
  except the sayings' 21 icons), the fathers' books, the Patriarchate's PDFs and texts, „გაიცანი წინაპრები“ (page `tsinaprebi` → the
  home page; its data stays for the frozen games) and the path's „ბიბლიოთეკა“ orb are gone, with their search items and home buttons.
  `openSaintLife` stays as a no-op for the frozen word game. The notes below on those parts are history. Was:
  საღმრთო ისტორია, დღესასწაულები, წმიდანთა ცხოვრება.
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
  `mayStartChatCall` in `callActions.ts` + the rules — either side of a teacher's chat starts a call (classmates' private chats
  and calls are closed since 2026-11-21 — see „Home, path, profile, letters“), by voice or
  video (`canVideo` is true for every private chat now); in the administration's chat only an admin answering it, voice or video
  (the member sees the admin's face; since 2026-11-24 the chat carries the owner's name „გიორგი გაბუნია“, not „ადმინისტრაცია“; the member never rings — only answers). A class's call is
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
- **The games** (hub, every game, rooms, print kits, kits drawn in the browser, „our own games“, no religious pictures):
  all notes live in `src/pages/games/CLAUDE.md` — read it before touching anything there (the games are frozen).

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

## Roles, access, panels (plan part 1, built 2026-10-06)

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

## Sign-in and admission (plan part 2)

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

## More features (birthdays, the outfit)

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
Pending small tasks the user mentioned: remove the old Drive `ნოტები` sheets from `chantMediaRegistry.ts`
(only when the user asks); bind mp3s for the folk songs marked `pendingWma` once uploaded to Drive.

- **The vine left the home page (2026-11-22 night**, the user: „ყურძენი და ხე მოაცილო, თანამედროვე ღილაკები დახატო“): „მიმდინარე
  გაკვეთილი“ first, then გალობა · სიმღერა · ლოცვანი as three tiles, then the other sections as small buttons (`HomeV2.tsx`), each by the
  admin's switches; the home bar's „განყოფილებები ▾“ went too. `LettersBunch.tsx` and the vine parts of `HomeV2View` stay unused —
  the notes below about the vine, its labels and grape bunches are history.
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
- **The home page's background is the user's drawing (2026-12-10**, the user: „ფოტოს პიქსელებში არ ჩაერიო … ორიგინალი იყოს
  … უბრალოდ მოარგე კოხტა“; his third drawing the same night: „საგანძურის მთავარ გვერდზე ეს ცადე“): `public/home/sagandzuri-fon-3.jpg`,
  byte for byte as he sent it (upright: a medallion in the sky over hills, standing stones and a cross; clean edges). Only CSS
  fits it (`HomeV2View`, old `HomePage`): cover, `object-[50%_33%]`, so a phone shows it whole in height and a computer the
  medallion and the hills' line. His book-pages drawing (`sagandzuri-fon-2.jpg`), his first drawing and the mountain photo went.
