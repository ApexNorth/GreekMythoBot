# Changelog: The Descent (GreekMythoBot)

All notable changes to this project, newest first. Dates are in
day month year. Each entry says what changed and why, in plain English.

Headings to use under each date: **Added** (new things), **Changed**
(existing things that work differently), **Fixed** (mistakes put right),
**Removed** (things taken out).

---

## 14 December 2026: Edge and Firefox tested, and real browser screenshots (George)

**Added**
- Microsoft Edge 159 and Firefox 162 results for tests B1-B10: every check passed, the same as
  Chrome and Safari. Firefox couldn't be tested earlier because it had never been opened on the test
  Mac; once it had, it ran normally.
- 68 screenshots of real browser windows (`screenshots/browsers/chrome`, `edge`, `firefox` and
  `safari`): 17 pages in each browser, with the browser's own tabs and address bar showing, so it's
  clear which browser each one comes from. Two overview pictures put all four side by side, and the
  testing log has a table linking every screenshot.

**Changed**
- The browser compatibility section, summary, "What we haven't tested yet" and final summary now
  cover all four browsers. Firefox is no longer listed as still to test; a real iPhone is.

## 14 December 2026: Browser compatibility tests (George)

**Added**
- Tests B1-B10 in `Documentation/testing/frontEndTesting/testing-log.md`: every public page (computer
  and phone size) and the whole journey (sign up, Gods page, a quiz, a god's page, chat with Zeus,
  Profile, log out) run in Google Chrome and in Safari's engine (WebKit), on `main` with the real
  server. Until now the log only used Chrome, and the marking asks whether the site works for
  everyone. All 10 passed in both browsers, with no errors.
- Three side-by-side screenshots of Chrome and Safari (`screenshots/browsers-*.jpg`). They look the
  same apart from Safari's own style for the empty date box and the quiz answer circles.
- Notes on Firefox (wouldn't start on our test Mac, so it's still to check by hand) and Internet
  Explorer (retired by Microsoft in 2022 and not supported by React 19 or Vite 8).

**Changed**
- The summary now shows 215 browser tests, 214 passed. The requirements coverage table lists the new
  tests, which makes 61 of 69 requirements covered (quick checks of Nora's god cards and god pages,
  FE-08 and FE-40). "What we haven't tested yet" now asks for a Firefox check and a real iPhone.

## 12 December 2026: JSDoc module headers for the front end (George)

**Added**
- Every front-end file (58 of them) starts with a short `@module` and `@description` block, the same
  format Nick and Alex used for the back end, so the documentation website can be generated for the
  whole project. The only file left out is the empty `routes/dbtests.jsx`.
- One-line JSDoc comments on the five functions that didn't have one (`test` in `App.jsx`, `Chat`,
  `doNothing` in Profile, `generateCaptcha` in Register and `PanelCorners` in Zeus's chat). Comments
  only: nothing works differently.

## 10 December 2026: Testing log linked to the new requirements (George)

**Added**
- A "Requirements coverage" section in the testing log: every FE and NFR requirement from
  `Documentation/requirements.md` with the tests and unit test files that check it, and a note for
  the ones with no test (mostly Nora's pages or decided by the server). 59 of the 69 requirements
  we plan to meet have at least one test; FE-24 is "Won't" this time.

**Changed**
- About 100 older tests now show the new requirement numbers they already covered (for example
  the quiz tests show FE-47 to FE-49, the profile picture tests FE-52, Forgot and Reset password
  FE-33, the sound tests FE-54). Only the "What we checked" labels changed, not the results.
  T11 now says FE-12 (clouds on the way back) instead of FE-10. "What we haven't tested yet" now
  lists the Delete account button, which isn't written up in the log.

## 10 December 2026: Testing log for the finishing touches, Retry and Start again (George)

**Added**
- Tests T1-T16 in `Documentation/testing/frontEndTesting/testing-log.md`, run on `main` with the
  real server: page titles, the logged-in homepage, "Lost in Tartarus", "Did you know?", the
  perfect-score laurel, the floating favour change (quiz and offering), the clouds to and from
  Zeus's chat (with reduce motion and double clicks), Retry, Start again, the Pantheon's skip link
  and 360 px phones. All 16 pass; T14 (Start again) failed first and passed after the fix.
- Three screenshots: the laurel, the clouds parting and the Retry button.

**Changed**
- Totals: 205 browser tests, 204 passed; 217 unit tests (page titles and myth facts added to the
  unit test table). Lighthouse: the Pantheon is now 100 for accessibility (was 96), the Homepage
  still 100 / 100 / 100. "Still open" problems: none. "What we haven't tested yet" no longer lists
  the quiz changing Zeus's favour, which now works with the real server.

## 10 December 2026: Start again no longer leaves Send switched off (George)

**Fixed**
- Pressing Start again in the same visit (without leaving the chat first) left the Send button
  switched off for good: Zeus's greeting was already typed out, so it never said it had finished
  and the chat kept waiting. The greeting now starts typing afresh every time Start again is
  pressed, and Send comes back when it's done. Found while testing for the testing log.

## 10 December 2026: Testing log for the tab icon and mouse pointer (George)

**Added**
- Testing log section "Tab icon and mouse pointer" (tests C1-C9), run on `main`: the new temple
  icon and its backups load at the right sizes and read clearly at 16 px; the stone arrow shows on
  all 13 pages with the click point at its tip, while links and buttons keep the hand and text
  boxes the text cursor; the arrow is easy to see on light and dark backgrounds. All 9 passed.
- 2 pictures: the icon at three sizes and the pointer on light and dark backgrounds.

**Changed**
- Totals: 189 browser tests, 188 passed (unit tests unchanged at 182). Homepage checked again in
  Lighthouse: still 100 / 100 / 100.

## 10 December 2026: Frontend requirements brought up to date (George, agreed with Nick)

**Changed**
- `Documentation/requirements.md` now matches the site as built. FE-07, FE-09, FE-10, FE-11, FE-14,
  FE-19, FE-27, FE-31 and FE-32 are reworded for the team's decision to focus on Zeus (one chat, other
  gods as guests). FE-24 (example questions) is marked "Won't (this time)". The intro now says ages
  13-16 (players must be 13 or over), as the site does.

**Added**
- 22 new requirements for features built during development, in the existing groups plus two new
  ones: FE-33 to FE-36 (forgotten password, date of birth and 13+, captcha and Terms, delete
  account), FE-37 to FE-39 (homepage, About/Privacy/Terms, page not found), FE-40 to FE-41 (god
  pages, myth facts), FE-42 to FE-44 (guest gods, Zeus's poses and typing, conversation kept),
  FE-45 to FE-46 (offerings counter, favour change), **Quizzes** FE-47 to FE-51, FE-52 to FE-53
  (profile pictures, gifts on the profile), **Sound** FE-54, and NFR-15 to NFR-16 (page titles,
  skip link). Numbers continue from FE-32 so nothing is renumbered.

## 10 December 2026: Skip link works on the Pantheon page (George)

**Fixed**
- The Pantheon page (`/travel`) had no main area marked, so the "Skip to main content" link had
  nowhere to go and screen readers couldn't jump to the content. Its outer box is now the page's
  `<main id="main">`, like every other page (NFR-16). One line in Nora's `GodSelection.jsx`.

## 10 December 2026: Start again button in Zeus's chat, and the example questions taken out (George)

**Added**
- FE-23: a "Start again" button under the message box in Zeus's chat. It clears the conversation on
  screen, the guest god leaves, Zeus's greeting types out again and the conversation starts from the
  beginning (the server's conversation stage is reset too). The cursor goes back to the message box.
  It only shows once there is a conversation, and is switched off while Zeus is replying. Earlier
  messages stay saved on the server, so they come back the next time you log in.

**Removed**
- The four example questions at the start of a chat (added earlier today, FE-24). George decided
  not to have them. FE-24 is now listed as not built. `ChatSuggestions.jsx` + `.css` deleted.

## 10 December 2026: Retry button for a message that didn't send (George)

**Added**
- FE-25: when a message to Zeus fails ("Zeus couldn't hear you just now"), a Retry button now appears
  under the message. It sends the same words again, so nothing has to be typed twice, and the failed
  message and its error are replaced by the new attempt. Only the newest failed message can be
  retried, and the button is switched off while Zeus is replying.

**Changed**
- The 0.9-second "thinking" pause now starts as a timer the moment a message is sent, instead of
  reading the clock and measuring later. It behaves the same, and keeps React's code checks happy now
  that Retry also sends messages. (Nora's `GodChat.jsx` + `GodChat.css`.)

## 10 December 2026: Finishing touches, step 8: cloud transitions between the Pantheon and Zeus's chat (George)

**Added**
- FE-10 and FE-12: "Speak with Zeus" on the Pantheon page and "Back to the Pantheon" in the chat
  now travel through the clouds. The cloud wall from the log in page closes over the page you're
  leaving (0.7 s, with the clouds sound), the new page loads behind it, and then the clouds part to
  reveal it (1.1 s). The clouds block clicks while they move, so a double click can't send you twice.
  With "reduce motion" on, the page changes straight away (NFR-04). Ctrl/Cmd-click on the back
  link still opens a new tab as normal.
- `components/CloudTravel.jsx` + `.css` and `utils/cloudTravel.js` (any page can use
  `useCloudTravel()`); `App.jsx` wraps the pages in it; one line each in Nora's `GodSelection.jsx`
  and `GodChat.jsx`.

## 10 December 2026: Finishing touches, step 7: see your favour change (George)

**Added**
- When Zeus's favour changes, a small green "+12" or coral "−3" now floats up next to the favour
  number and fades away: after a quiz (on the quiz's favour bar) and after an offering (in the chat's
  Divine Favour panel). It shows the real change, so if favour is already near 100 it shows only
  what was actually added. This makes it clear what each action did (an idea from Nora's issue #34).
  With "reduce motion" on it doesn't move, only fades. Screen readers skip it, because both pages
  already say the result in words. `components/FavourChange.jsx` + `.css`; one line each in
  `Quiz.jsx` and Nora's `GodChat.jsx`.

## 10 December 2026: Finishing touches, step 6: example questions in Zeus's chat (George)

**Added**
- FE-24: a new conversation with Zeus now shows "Not sure what to ask Zeus? Try one of these:" with
  four example questions ("Who are you?", "Tell me about Athena", "Tell me a myth", "Can I take
  your quiz?"). Clicking one (or pressing Enter on it) sends it as your message. Each was checked
  against Nick's chat server first, so Zeus gives a real answer to every one (Athena even appears
  beside him). They are switched off while Zeus is replying and disappear after your first message.
  `components/ChatSuggestions.jsx` + `.css`; a few lines in Nora's `GodChat.jsx` (the send function
  can now be given a question to send).

## 10 December 2026: Finishing touches, step 5: "Did you know?" myth facts (George)

**Added**
- A "Did you know?" box on the Pantheon page, under the Zeus section: a random question from the
  quizzes, its answer and the fact that explains it, with an "Another fact" button that always
  picks a different one. It reuses the 72 facts already written for the quizzes, so there is
  something new to learn every visit, and the facts always agree with the quizzes. New facts are
  read out by screen readers. `utils/mythFacts.js`, `components/MythFact.jsx` + `.css`; 5 lines in
  Nora's `GodSelection.jsx` to place it.
- 13 unit tests for picking facts, including that "Another fact" never repeats the one on screen
  (217 in total).

## 10 December 2026: Finishing touches, step 4: a themed "Page not found" (George)

**Changed**
- An address the site doesn't have now shows "Lost in Tartarus", with Tartarus's picture and a
  short line about the pit beneath the underworld, so even a mistake stays in the world of the
  myths. A gold "Climb back to Olympus" button goes to the homepage, and players who are logged in
  also get a link to the Pantheon.

## 10 December 2026: Finishing touches, step 3: a celebration for a perfect quiz score (George)

**Added**
- Getting every question right now shows a gold laurel wreath (the ancient Greek prize for winners)
  with a burst of gold stars above "You got 4 out of 4!", so a perfect score feels special. It is
  decoration only, so screen readers skip it and still hear the score. With "reduce motion" turned
  on, the wreath simply appears and no stars fly (NFR-04). `components/Celebration.jsx` + `.css`.

## 10 December 2026: Finishing touches, step 2: the homepage knows you're logged in (George)

**Changed**
- Logged-in players no longer see "Sign up free" and "Create your free account" on the homepage.
  The top button becomes "Chat with Zeus", and the last section becomes "Your descent continues"
  with "Chat with Zeus" and a link to the Pantheon. Logged-out visitors see the page as before.

## 10 December 2026: Finishing touches, step 1: a title for every page (George)

**Added**
- The browser tab now says which page you're on, e.g. "Log in · The Descent", "Zeus's quiz · The
  Descent" or "The Pantheon · The Descent", instead of "The Descent" everywhere. Easier with several
  tabs open and in the browser history, and screen readers read it out first (WCAG 2.4.2, page
  titled). `utils/pageTitles.js` + `components/PageTitle.jsx`, one line in `App.jsx`.
- 22 unit tests for the titles, including addresses the site doesn't have (204 in total).

## 10 December 2026: Stone arrow mouse pointer (George)

**Added**
- A carved-stone arrow replaces the normal mouse pointer on every page, to fit the ancient Greek
  look (`frontend/public/cursors/`, 32 px plus a 64 px version for sharp screens). Links and
  buttons still show the hand and text boxes the text cursor, so it stays clear what you can click
  and type in. Phones and tablets have no pointer, so nothing changes there. The picture is a stock
  image and is credited in the project report.

## 10 December 2026: Pantheon favicon (George)

**Changed**
- The browser tab icon is now a gold Greek temple on Nora's navy, matching the navbar and the
  "The Descent" logo. It replaces Vite's purple lightning logo, which had been there since the
  project was created. Simple, thick shapes, so it still reads at 16 pixels.

**Added**
- `favicon-32.png` for browsers that can't show SVG icons, and `apple-touch-icon.png` (180 px)
  for when someone adds the site to an iPhone or iPad home screen.

## 10 December 2026: Tidy-up (George)

**Removed**
- `frontend/src/data/gifts.js`: our copy of the old 16 gift groups. Nothing has used it since the
  gift groups were cut to two on 9 December (the server now picks quiz gifts itself).
- An unused `USE_FAKE_SERVER` switch in `ForgotPassword.jsx`, left over from the F3 fix (the page
  already talks to the real server). It was one of the two lint errors; only Alex's `test()` in
  `App.jsx` is left.

## 10 December 2026: Testing log for the sound effects (George)

**Added**
- Testing log section "Sound effects" (tests S1-S16), run on `feature/sounds` with the real
  server: the clouds when signing up and logging in (and silence when logging in fails), each
  god's voice in the quizzes, the gift sound, Zeus thinking and reacting to offerings he likes and
  doesn't like, the sound on/off button by keyboard, sound really staying off, a sound file that
  can't load, and the navbar from 360 to 1920 wide. All 16 passed.
- 2 screenshots of the navbar with sound on and off.

**Changed**
- Totals: 180 browser tests, 179 passed; 182 unit tests (was 152). Log in checked again in
  Lighthouse after adding the button: still 100 / 100 / 100.
- "What we haven't tested yet" now says someone should listen to the sounds, because the tests
  check which sound plays and when, not how it sounds.

## 10 December 2026: Sound effects, step 4: sound on/off button (George)

**Added**
- A round speaker button in the navbar (`components/SoundToggle.jsx` + `.css`) turns every sound
  effect on or off, logged in or out. Players in a classroom or a quiet room can switch sound off.
  It works with the keyboard and tells screen readers whether sound is on (`aria-pressed`). When
  sound is off, the ring goes dashed and the speaker shows a cross, so it isn't shown by the icon
  alone. The choice lasts until the page is closed, because nothing is saved in the browser.

**Changed**
- Navbar on small phones (up to 400px): slightly tighter spacing and a smaller logo, so the
  logged-in navbar with the new button still fits on one line at 360px (NFR-01).

## 10 December 2026: Sound effects, step 3: Zeus's chat (George)

**Added**
- Zeus hums thoughtfully (`thinking_m`) while he works out a reply.
- Making an offering plays the gift sound, then Zeus approves (`approval_m`) if he liked the
  gift or grunts (`grunt_m`) if he didn't, matching the "pleased" / "displeased" message.

## 10 December 2026: Sound effects, step 2: the quizzes (George)

**Added**
- Each god reacts to an answer in their own voice: approval for a right answer, a grunt for a
  wrong one. Goddesses (Aphrodite, Athena, Rhea, Themis, Gaia, Nyx) use Alex's female sounds,
  every other god the male ones (`voiceFor` and `playGodSound` in `utils/soundEffects.js`).
- The gift sound plays when a quiz earns a gift.
- 19 more unit tests for the voices (182 in total).

## 10 December 2026: Sound effects, step 1: the clouds (George)

**Added**
- `utils/soundEffects.js`: plays Alex's sounds (`sound.jsx`) at a set volume (0.6), with one
  on/off switch for every effect. The switch only lasts while the page is open, because the site
  saves nothing in the browser (see the Privacy page). A sound that can't play never stops the page.
- The clouds now make a whoosh as they part after logging in or signing up (`clouds.mp3`, in
  `CloudGate`). Alex's sounds were on main but no page played them yet.
- 11 unit tests for the sound helper (163 in total).

## 10 December 2026: Frontend requirements grouped (George)

**Changed**
- `Documentation/requirements.md`: the frontend functional requirements (FE-01 to FE-32) are now
  split into six groups, like the backend section: Account Management, Application Introduction,
  Character Selection and Navigation, Conversational Interface, Gift and Relationship System, and
  User Profile. Easier to find a requirement and to see what each part of the site has to do.
  The numbers and wording are unchanged, so the testing log, code comments and report still match.

## 9 December 2026: Testing log for the 9 December changes (George)

**Added**
- Testing log section "Chat quiz link, Profile info boxes and the reading pages" (tests D1-D25),
  run on `main` with the real server: starting a quiz from Zeus's chat and coming back to the same
  conversation, the Profile's god and gift info boxes (checked against the server's values), the
  skip link, the footer on all 13 pages, About, Privacy, Terms, the Register links and Page not
  found. All 25 passed (D9 after its fix).
- 5 screenshots in `docs/testing/screenshots/`.

**Changed**
- Lighthouse run again on every page (9 December): 100 for accessibility, best practices and SEO
  on all our pages, up from 96 / 83 on 29 November. Nora's Gods page: 96 (no main landmark).
- Unit tests: 152 (was 142), totals: 164 browser tests, 163 passed.

**Found and fixed**
- D9: on the Profile, a god's info box opened over the god below it. Fixed (see the entry below)
  and tested again: passed.

## 9 December 2026: Profile info opens inside each god and gift (George)

**Fixed**
- On the Profile, a god's info box opened over the god below it, so moving the pointer straight
  down from one god to the next kept the first box open and you couldn't reach the next one
  (testing log D9). Gift boxes opened upwards, so moving up from a gift did the same. The info now
  opens inside its own god or gift, which grows to show it, so it never covers anything around it.
  Tab, Escape and tapping on a phone work as before.

**Changed**
- A gift's info no longer repeats its name (it's written just above); the description comes first,
  in gold, like the gods'.
- A short fade when the info opens, switched off with "reduce motion".

## 9 December 2026: Skip link has a proper target on every page (George)

**Fixed**
- Each page's main area now has `id="main"`, so the "Skip to main content" link points at
  something real. It already worked (it moves focus with code), but Lighthouse marked pages
  down for it (Register scored 98 for accessibility). Added to the homepage, the form pages,
  Profile, the quiz, and Nora's chat and god profile pages (one attribute each). The Gods page
  has no `<main>` yet, so the link goes to its heading there.

## 9 December 2026: Terms of Use, real links on Register, and a Page not found screen (George)

**Added**
- A Terms of Use page (`/terms`) in plain words: 13 and over, be respectful and keep personal
  details out of the chat, Zeus is a character (and AI replies can be wrong), gifts and favour
  have no real value, how to delete your account, and that the site is a student project.
- A "Page not found" screen for any address the site doesn't have, with a link back to the
  homepage. Before, a mistyped address showed an empty page (NFR-06).

**Changed**
- The Register checkbox now links to the Terms and the Privacy Policy. Before, you had to agree
  to two pages that didn't exist. The links open in a new tab, so nothing you've typed in the
  form is lost, and screen readers are told "opens in a new tab".

## 9 December 2026: Privacy Policy page (George)

**Added**
- A Privacy Policy page (`/privacy`), written for teenagers in plain words, as the ICO
  Children's Code asks. It starts with "the short version", then a table of everything the
  server saves and why (email, username, hashed password, date of birth, join date, profile
  picture, the chat with Zeus, favour, offerings and gifts), what we never ask for, cookies (none)
  and how Delete account removes everything.
- It explains the AI helper honestly: only if you say yes when Zeus offers to "consult a power
  even mightier", the server sends OpenAI your username, your age and your recent messages with
  Zeus. Never your email, password or date of birth. Checked against the backend code so the page
  only says true things.

## 9 December 2026: About page (George)

**Added**
- An About page (`/about`): what The Descent is, what you can do, who it's for (13+), how Zeus
  answers (written by the team, with the AI helper only if you say yes), a note that myths have
  more than one version, and that it's a student project with no ads and nothing to buy.

## 9 December 2026: Footer on every page (George)

**Added**
- A footer on every page with links to About, Privacy and Terms, and "A Bournemouth University
  student project, 2026", so the reading pages are always one click away. On Zeus's chat page it
  sits just below the chat, where you scroll to see it.
- `components/InfoPage.jsx`: one shared layout (navy card on Mount Olympus) for the About,
  Privacy, Terms and Page not found pages, so they look the same and the code isn't repeated.
  Footer links open the new page at the top straight away.

## 9 December 2026: Gift info on the Profile page (George)

**Added**
- Hover over a gift on the Profile (or Tab to it, or tap it) to see what it is, what
  offering it to Zeus does, and how you got it, e.g. "A bronze tool for measuring the stars
  and telling the time. Lorecraft: not Zeus's kind of gift. Offering it lowers his favour by
  16. Earned by scoring 3 or more in a quiz." The box opens above the gift, so it doesn't
  run off the bottom of the page.
- `data/giftDescriptions.js`: a short line for each of the 43 gifts, because the database
  only stores a gift's name, value and group.
- Which group Zeus likes comes from the server (GET /api/god/getGod), and the favour number
  is the gift's real value, so the box says exactly what the chat's offering will do.
- `readProfile` now keeps each gift's value; 1 new unit test (152 in total).

**Not yet**
- The server doesn't save which god's quiz a gift came from, so the box says "Earned by
  scoring 3 or more in a quiz" (true, because quizzes are the only way to get a gift). A
  `TODO BACKEND` note marks where "Earned in Athena's quiz" would go once it is saved.

## 9 December 2026: God info on the Profile page (George)

**Added**
- Hover over one of the other gods on the Profile (or Tab to them, or tap them) to see who
  they are and their symbols, e.g. "Goddess of Wisdom and Strategy. Symbols: Owl, olive tree
  and shield." It uses the same god details as the god profile pages.
- `components/HoverInfo.jsx`: one small reusable info box. It opens on hover, keyboard focus
  or a tap, stays open while you move onto it, closes with Escape, and screen readers read
  the same text, because hover-only boxes can't be used with a keyboard or on a phone
  (WCAG 1.4.13). A closed box takes no room, so it can't cause sideways scrolling on phones.

## 9 December 2026: "Skip to main content" link (George)

**Added**
- Pressing Tab on any page now first shows a "Skip to main content" link in the top corner.
  It moves the keyboard focus straight past the navbar to the page itself, so keyboard users
  don't have to go through the navbar links on every page (WCAG 2.4.1). On the Gods page,
  which has no main section yet, it goes to the page heading. Hidden for everyone else.

**Checked**
- An accessibility check of every page (home, register, log in, forgot and reset password,
  Gods, god profile, chat, quiz, Profile): every picture has alt text (described where it
  matters, empty where it is only decoration or the name is written next to it), every
  button and link has a name, every box has a label, and there are no repeated ids. Left
  for Nora (her files): the god beside Zeus in the chat isn't announced to screen readers,
  the Gods page has no `<main>`, and its pictures' alt text repeats the card names.

## 9 December 2026: Zeus's quiz offers open the quiz, and the chat is kept (George)

**Added**
- When you ask Zeus to quiz you ("quiz me", "test me") and pick a god, his reply now has a
  **"Start <god>'s quiz →"** button under it. Nick's server already said which god in each
  reply (`quizState`, e.g. `athena`), but the chat page didn't use it, so nothing happened.
  The button appears once Zeus has finished his line, so you can read it first, and the
  quiz's back link says "Back to Zeus's Chat". It works for all 18 gods.
- `readQuizGod` in `utils/serverReplies.js` reads `quizState` and only gives back a god we
  have a quiz for, so a strange reply never shows a broken button (NFR-12). 9 new unit tests
  (151 in total).

**Changed**
- Going from the chat to a quiz and back no longer loses the conversation. Before, only the
  last 10 messages came back from the server, the god beside Zeus disappeared and the
  conversation started over. Now every message, the guest god and where you were in the
  conversation come back, and nothing types itself out again. This is only kept while the
  site is open and for the same player (nothing is saved in the browser); after a refresh
  the last 10 messages load from the server as before. The Take Quiz button uses the same
  code.

## 9 December 2026: Unit tests in the testing log and the README (George)

**Added**
- A "Unit tests (Vitest)" section in `docs/testing/testing-log.md`: what each of the 6 test
  files checks, which requirement or test ID it comes from, the results (142 of 142 passed on
  9 December, commit `c855b26`), the three mistakes put in on purpose to show the tests catch
  them, and what the unit tests don't cover. "How we test", the summary and the final summary
  mention them too, so the report can point to one place.
- A "Running the tests" section in the README, so everyone on the team knows to run
  `npm test` in the `frontend` folder before pushing a change to a tested file.

## 9 December 2026: Unit tests for saving Zeus's favour (George)

**Added**
- `utils/favour.test.js` now also tests `applyFavourChange`, the code that saves Zeus's new
  favour after a quiz answer. It uses a pretend server, so no real server is needed: it adds
  the change to the latest favour and saves it for the right player and god, never saves more
  than 100 or less than 0, saves nothing if the server can't say what the favour is, and gives
  nothing back if the save failed (so the page never shows a favour that wasn't saved).
- 8 new tests, 142 in total. To check they can catch a mistake, the 0-100 limit was taken out
  on purpose: the "never more than 100" and "never less than 0" tests failed, then passed
  again once it was put back.

## 9 December 2026: Unit tests for reading the server's replies (George)

**Changed**
- The code that reads the server's replies on the Quiz (`readFavour`, `readRewardGift`) and
  the Profile (`readProfile`, `readMetGods`) now lives in `frontend/src/utils/serverReplies.js`.
  It was hidden inside the pages, so it couldn't be tested on its own. The code is exactly the
  same, and both pages still show the real favour, gifts and picture from the server (checked
  in the browser with a local test player).

**Added**
- `utils/serverReplies.test.js` (28 tests, 134 in total): each reader gets a normal reply (the
  same shape as Alex's and Nick's routes) and broken ones: empty, an error message, numbers
  written as text, favour above 100, gifts with no name, gods that don't exist. None of them
  break the page; they are left out or replaced (NFR-12: don't break on unexpected data).

## 9 December 2026: Unit tests for favour, Zeus's poses and the profile pictures (George)

**Added**
- `utils/relationship.test.js`: the favour words ("Dislikes you", "Neutral"...) on both sides
  of every edge (0, 1, 33, 34, 66, 67, 100), plus "Not met yet" and values outside 0-100.
  These edges match the ones Nick's chat server uses, so the page and Zeus's replies agree.
- `data/zeusPoses.test.js`: the right pose for each favour (same edges), the neutral pose
  when the favour hasn't loaded or is odd, and every pose has its 3 pictures.
- `utils/favour.test.js`: favour is always a whole number from 0 to 100 before it is saved,
  even after a big offering or a wrong-group gift.
- `data/avatars.test.js`: each of the 6 profile pictures is saved as the right number and
  comes back as the same picture, and anything unexpected from the server shows the owl
  (NFR-12: don't break on unexpected data).
- 61 new tests, 106 in total. To check they can catch a mistake, the 33 edge was moved to
  32 on purpose: both the favour word test and the pose test failed (the pose depends on the
  word), then passed again once it was put back.

## 9 December 2026: Unit tests for the Register and Log in checks (George)

**Changed**
- The username, date of birth and captcha checks (from `Registration.jsx`), the "is the
  password box empty" check (from `Login.jsx`) and `todayAsText` now live in
  `frontend/src/utils/checks.js` with the other form checks. They were hidden inside the
  pages, so they couldn't be tested on their own. The code is exactly the same and both
  pages show the same messages as before (checked in the browser).

**Added**
- 23 more unit tests in `checks.test.js` (45 in total): the username length edges (2 and 21
  characters refused, 3 and 20 accepted) and characters, the captcha and Log in password
  boxes, and the dates. The date tests pretend today is 9 December 2026, so they give the
  same result on any day: tomorrow is "in the future", 31 December 1899 is too old but
  1 January 1900 is fine, and someone who turns 13 today can join but someone who turns 13
  tomorrow can't (R7, the minimum age). To check the tests can catch a mistake, the age was
  changed to 12 on purpose: the "turns 13 tomorrow" test failed, then passed again once 13
  was put back.

**Fixed**
- The first unit test entry below said the email test was R4 in the testing log; it is R3
  (R4 is the username rules).

## 9 December 2026: Unit tests for the form checks (George)

**Added**
- Vitest, a test runner built on Vite (which we already use), as a development package in
  `frontend/package.json`, plus an `npm test` command. Until now our tests were written down
  in the testing log and run by hand or by browser scripts; unit tests can be re-run by anyone
  in under a second after every change, so a broken rule shows up straight away.
- `frontend/src/utils/checks.test.js`: 22 tests for the email, new password and confirm
  password checks used by Register, Log in and Reset password. They test each rule, empty and
  spaces-only boxes, and the edges of the password length (7 characters refused, 8 accepted).
  The expected messages come from FE-03 and the testing log (R3, R5, R6), not from the code.
  To check the tests can really catch a mistake, the 8-character rule was changed to 7 on
  purpose: the length test failed, then passed again once the rule was put back.

## 7 December 2026: The gods stand on the ground in the three ages (George)

**Fixed**
- On big screens, Zeus, Kronos and Chaos in "The world of the myths" now stand at the bottom of
  their section, on the ground in the picture. Before, they were centred top to bottom, so Kronos
  looked like he was floating in the air.

## 7 December 2026: A more powerful Meet Zeus (George)

**Changed**
- Meet Zeus now fills the width of the screen with a stormy night sky, faint gold lightning bolts
  that flash now and then, and a golden glow behind Zeus. He's bigger, raises his thunderbolt and
  floats gently. The heading is bigger, with "King of the gods" above it and three badges for his
  powers. Zeus is the main character of the site, so his section should stand out. With "reduce
  motion" turned on, nothing moves.

## 7 December 2026: A bigger "His mood follows your favour" section (George)

**Changed**
- Zeus's moods now have their own section on the homepage, straight after Meet Zeus, instead of a
  small row of pictures. Four cards go from Angry to Likes you, each with a bigger picture on a
  glow in the mood's colour, the favour it needs (0, 1 to 33, 34 to 66, 67 to 100) and what Zeus
  does. A favour scale from 0 to 100 sits underneath. This shows clearly how the chat works.
- The four mood pictures are bigger (440 pixels tall) so they stay sharp on the larger cards.

## 7 December 2026: "Coming soon" boxes for the other gods (George)

**Added**
- A "Coming soon" box (`components/ComingSoon.jsx`) on the homepage ("More gods to talk to") and
  on the Profile ("Get to know the other gods"). It has a gold ribbon, the plans (chatting with the
  other gods, giving them gifts, winning their favour) and a "For now" line saying what you can
  already do. So visitors know the other gods are on the way, and nobody thinks the site is broken
  because only Zeus talks back. On the homepage, six gods are shown greyed out to show they're not
  ready yet.

## 7 December 2026: The navbar logo always goes to the homepage (George)

**Changed**
- Clicking "The Descent" in the navbar now goes to the homepage even when you're logged in. Before,
  it went to the Gods page once you'd logged in, so there was no way back to the homepage.

## 7 December 2026: Testing log: "Zeus only" with the real server (George)

**Added**
- A new section in `docs/testing/testing-log.md`, "Zeus only, with the real server" (Z1-Z19,
  all passed): the reworded homepage and Meet Zeus, Zeus's card and the other gods on the
  Profile, and the quiz on the real server (Zeus's favour from the database, gifts saved and shown
  on the Profile, the server failing while saving, keyboard only, phone to big screen). Three
  screenshots.

**Changed**
- The summary is now 139 tests, 138 passed. J3 (wrong password), J5 (new players had no favour)
  and J9 (the quiz showed a different favour) are fixed and moved out of "Still open". The old
  Homepage, Profile and Quiz sections say what changed on 7 December, and "What we haven't
  tested yet" lists the parts waiting for the server.

## 7 December 2026: Keyboard focus lands on the quiz score again (George)

**Fixed**
- After the last question, keyboard and screen reader users lost their place: the focus went back
  to the top of the page instead of the "You got 3 out of 4!" heading. Found while testing the
  real-server quiz; the last answer is now cleared before the results show, like before.

## 7 December 2026: The Profile only shows what the server knows (George)

**Changed**
- The other gods no longer show a best quiz score: the server doesn't save quiz scores yet.
- "Met in Zeus's chat" / "Not met yet" only shows once the server's profile reply has `metGods`
  (Nick agreed to add it). Until then each god shows just their picture and name, instead of
  saying "Not met yet" for gods the player may have met.
- Zeus's card and the homepage no longer say his quiz wins his favour.

## 7 December 2026: The quiz uses the real server (George)

**Changed**
- The quiz now uses Nick's real server instead of the pretend one, so it shows the same numbers as
  everywhere else (George: everything has to match the server). Zeus's favour bar comes from the
  database (`GET /api/user/userRelationship`), and a gift for 3 or more right answers is saved on the
  player's profile with `POST /api/gift/addGift`, so it shows up on the Profile straight away. It is
  always a gift from that god's group that the player doesn't have yet.
- Answers are marked on the page (the questions are in the front end for now).
- `data/gifts.js` now has each gift's giftID from the database (they start at 2), which `addGift` needs.

**Removed**
- Things the server can't save yet: Zeus's quiz changing his favour, the 2 tries a day ("Come back
  tomorrow" and "Reset for demo") and the favour change messages. They come back once Nick adds the
  routes (marked `TODO BACKEND` at the top of `Quiz.jsx`).
- The quiz parts of the pretend server (`utils/demoServer.js`), and the quiz styles nothing uses now.

## 7 December 2026: "The world of the myths" and new feature cards on the homepage (George)

**Changed**
- "Meet the gods" is now "The world of the myths": the three ages are there to learn about (Zeus can
  tell you about them all), each one says "6 gods, 6 quizzes to take", and "Meet the Titans" is now
  "The age of the Titans". The old wording made it sound like you could visit and chat with each god.
- The "Explore" button now takes you to "Meet Zeus", the first section under the welcome.
- "Test what you know" is now "Take 18 quizzes".

**Removed**
- The "Travel between worlds" card. Players don't travel to each god's world any more; it's replaced
  by a "Meet the other gods" card (they appear beside Zeus when he talks about them, and the Profile
  keeps track of who you've met and your quiz scores).

## 7 December 2026: "Meet Zeus" on the homepage (George)

**Added**
- A "Meet Zeus" section right under the welcome: a big picture of Zeus, a short example chat with him
  (in the same bubbles as the chat page), a line saying that when Zeus talks about another god their
  picture appears beside him, and his four moods (Likes you, Neutral, Dislikes you, Angry) with the
  matching pictures. Visitors can see straight away who they'll be talking to.
- Four small mood pictures for it (`assets/home/zeus-mood-*.webp`, about 20 KB each), so the homepage
  doesn't load the big chat pictures.

## 7 December 2026: The homepage says you chat with Zeus (George)

**Changed**
- The homepage no longer suggests you can chat with every god: "Chat with Zeus, king of the gods",
  the parents section and the sign-up section ("Zeus is waiting") now match how the game works.
- The feature cards say "Talk to Zeus" and "Win Zeus's favour", and "Give gifts" is now "Earn gifts":
  score 3 out of 4 in any god's quiz, collect the gift on your Profile and offer it to Zeus. The
  old card promised that every god loves different gifts, which isn't how it works.
- The page description search engines show (in `index.html`) says the same.

## 7 December 2026: The other gods show "met" and their best quiz score on the Profile (George)

**Changed**
- The Relationships list is now "The other gods". Their favour bars are gone, because only Zeus has
  favour. Each god shows "Met in Zeus's chat" (their picture appeared while Zeus talked about them)
  or "Not met yet" (picture greyed out), and the player's best quiz score ("Best quiz score: 3 of 4"
  or "Quiz not taken yet").
- "Met" comes from the server's profile reply as `metGods` (names or godIDs). Nick agreed to add it;
  until then every god shows "Not met yet". Quiz scores come from the pretend server, like the quiz.

## 7 December 2026: Zeus gets his own card on the Profile page (George)

**Added**
- A Zeus card at the top of the Profile page: his pose picture that matches how he feels about you
  (happy, neutral, annoyed or angry), the mood in words, his favour bar out of 100 and a short tip on
  how to win his favour. Zeus is the only god with favour now, so he gets the spotlight.

**Changed**
- Zeus no longer appears in the list of gods below the card (the rest of that list changes next).

## 7 December 2026: Only Zeus's quiz changes favour (George)

**Changed**
- The team agreed that Zeus is our one main god: only Zeus has favour, and only Zeus can receive
  gifts. The other 17 gods keep their quizzes, but now they give a score only: no favour bar and no
  +5 / -3. Getting 3 or more right still earns a gift, now described as "a gift to offer Zeus".
- Zeus's own quiz works as before: every answer changes his favour, and a good score earns a gift.
- The pretend server only keeps Zeus's favour, and it now remembers each god's best quiz score, so
  the Profile can show it (next step).

## 7 December 2026: Zeus's real pose pictures (George)

**Added**
- The 15 real pictures of Zeus (5 moods x 3 frames) replace the placeholders, so he now really moves
  while he thinks or talks, and each mood has its own gesture: thinking strokes his beard, happy
  opens his arms wide, neutral explains with an open palm, annoyed wags a finger with a hand on his
  hip, and angry raises a crackling thunderbolt.
- The pictures were cut from 5 sprite sheets and lined up by the cloud he stands on, so he doesn't
  jump when the frames or moods swap. They're WebP, about 100 KB each, and the page only loads the
  moods it shows.

**Changed**
- `data/zeusPoses.js` finds the pictures by name (`zeus-<mood>-<frame>.webp`) instead of using the
  placeholder.

## 6 December 2026: The gods' words type out letter by letter, and Zeus moves while he talks (George)

**Added**
- A god's new messages (their greeting and every reply) now appear letter by letter, like the text
  boxes in old video games. Long replies speed up so it never takes more than about 3 seconds. The
  bubble is full size from the start, so the text doesn't jump around as it types. Earlier messages
  you come back to show straight away.
- Screen readers get the whole message at once instead of letter by letter.
- Each of Zeus's poses now has 3 frames (still, arm halfway, arm up). While he thinks or talks they
  play in turn, so he gestures as the words appear, then he goes back to standing still. For now all
  the frames are placeholders using today's Zeus picture; the new art only needs importing in
  `data/zeusPoses.js`.

**Changed**
- Send waits until the god has finished "speaking" before you can send the next message, so two
  replies never type over each other.
- With "reduce motion" switched on, the text appears all at once and Zeus stays still (NFR-04).

## 6 December 2026: Zeus changes pose, and thinks before he answers (George)

**Added**
- Zeus's big figure on the chat page now changes pose: a "thinking" pose while he works out his
  answer, then a pose that matches how he feels about the player (happy 67-100, neutral 34-66,
  annoyed 1-33, angry 0, the same groups as the favour panel). The old pose fades out and the new
  one fades in; with "reduce motion" switched on it just swaps (NFR-04).
- The poses live in `data/zeusPoses.js`. For now they're placeholders that all use today's Zeus
  picture; the new art only needs to be imported there.

**Changed**
- Replies now appear about 0.9 seconds after you send a message instead of straight away, so it
  feels like Zeus is thinking ("…" shows meanwhile). It's always under a second after the reply
  arrives (NFR-05).
- `ParallaxScene` can show other pictures in place of a god's figure (used for Zeus's poses).

## 6 December 2026: Delete account button on the Profile page (George)

**Added**
- A red "Delete account" button next to Log out at the bottom of the Profile page, so players can
  ask for their account and data to be removed (BE-05, user story US-03 "As a registered user, I
  want to be able to delete my account").
- Clicking it opens a pop-up: "Are you sure?" with "Yes, delete it" and "No, keep it". "No" has
  the focus, so pressing Enter by accident keeps the account. Escape also closes it.
- "Yes" sends the request and then says "Your request has been submitted. You'll receive an email
  once your account has been deleted." If the request fails, it says so and offers Try again.
- For now it uses the pretend server (`requestAccountDeletion` in `demoServer.js`), marked
  `TODO BACKEND: POST /api/user/deleteAccount`. Nothing is really deleted yet.

## 6 December 2026: Smaller god and background pictures (George)

**Changed**
- The 119 god pictures, Gods page backgrounds and chat backgrounds are now WebP instead of PNG,
  at the same size in pixels. Together they went from 156 MB to 18 MB, and the built website
  from about 120 MB to 17 MB, so pages load much faster on phones and the project zip is
  smaller. The pictures look the same.
- The Gods page, chat page, parallax scenes and quiz now load the `.webp` files (only the file
  endings changed in the code).

**Not changed**
- Eight pictures that no page uses yet were left as they are (for example `zeus-triumphant.png`
  and `owl-leaves.png`), so Nora can decide whether to keep them.

## 6 December 2026: Testing log: the whole journey with the real server, and F3 tested again (George)

**Added**
- A new part of the testing log, "Whole journey with the real server" (tests J1-J15): register,
  log in, chat with Zeus, favour, coming back to a chat, server stopped, phone size and log out,
  all with the real Express server and database for the first time. 14 of 15 passed. J3 failed
  (a wrong password still logs you in) and J5 found that new players can't chat yet: both are in
  the server code and were passed to Alex.
- A screenshot of the chat working on a 360-pixel phone (`chat-real-server.jpg`).

**Changed**
- F3 (Forgot password) now passes, and the summary is 120 tests, 119 passed.
- "What we haven't tested yet" now only lists the quiz, Profile and profile pictures for the real
  server, because the rest has been tested with it.

## 6 December 2026: Forgot password gives the same reply for every email (George)

**Fixed**
- Forgot password showed "Something went wrong" when the email had no account, but the "we've
  sent you a link" message when it had one. Anyone could use that to find out which emails are
  signed up (test F3). Now every email gets "If <email> has an account, we've sent it a link...",
  and "Something went wrong" only shows when the server's reply makes no sense.

## 6 December 2026: The god chat now talks to Nick's chat server (George)

**Changed**
- Messages on a god's chat page now go to Nick's chat server (`POST /api/chat/message`) and the
  god's reply appears underneath, so the chat finally answers. Before, your message just sat there.
- The page keeps the `nextState` from each reply and sends it back with the next message, as Nick
  asked, so conversations (and the "consult a higher power?" yes/no) carry on properly.
- When you come back to a god you've talked to before, your last 10 messages with them are shown
  under "Your last messages with <god>", so it feels like they remember you. Gods you haven't
  talked to yet still start with their greeting.
- The Send button shows "Sending..." and the god shows "…" while the reply is on its way, and
  messages are limited to 200 characters (the most Nick's server accepts).
- If the server can't be reached, a short note says the god couldn't hear you, instead of nothing.
- The page never saves messages itself: Nick's server does that, in the order it needs.
- The Divine Favour panel on the chat page now reads the god's favour from the database
  (`GET /api/user/userRelationship`), the same number Nick's chat server uses to pick the god's mood.
  Before, it came from the pretend server, so it could say 64% while the god was acting on 50%.
- Log in now keeps the player's userID, username and profile picture when the server sends them,
  so the chat can tell Nick's server who is talking.
- If the chat doesn't know who you are, it says so and the Send button stays off, instead of every
  message failing.

**Still to do** (marked `TODO BACKEND` in the code)
- Log in only replies `{matched: 1}` at the moment, without the userID, so the chat can't reply
  until the server sends `{userID, username, avatar}`. New players also need a favour row for each
  god, which the chat server needs.

---

## 30 November 2026: New look, step 4: the welcome message and a check of every page (George)

**Changed**
- The "Welcome back!" / "Welcome, <name>!" message that appears when the clouds open after
  logging in or registering is now a navy card with gold Georgia text. It was the last cream
  box with a black outline on our pages.

**Checked** (the whole site, after the new look)
- Every page at 360, 768, 1440 and 1920 px wide: nothing scrolls sideways. The pages checked were
  Home, Log in, Register, Forgot and Reset password, and (logged in) the Gods page, a chat, a quiz
  and Profile.
- Keyboard: the order on Log in is logo, Log in, Register, Email, Password, Forgot your password?,
  the Log in button, Create an account, and every one shows a gold focus ring.
- Lighthouse (mobile) on Log in and Register: Accessibility 100, SEO 100, Best Practices 96 (the
  96 is the test line in `Chat.jsx` that calls `/api/user/addMessage` on every page).

## 30 November 2026: New look, step 3: the Profile page (George)

**Changed**
- The Profile card is now see-through navy with a thin gold border, Nora's Greek key corners and
  a gold Georgia "Profile" with her lightning divider underneath, like the other pages.
- Each god's row and each gift is a dark navy box with a thin gold border. The god names are
  gold, the favour bars are gold on a dark track (like the chat's favour bar), and happy gods get
  a gold feather. Angry gods (like Ares) are marked in light coral so they still stand out.
- The picture picker matches: dark tiles, with the chosen picture in a gold outline and a tick.
  "Change picture" and "Cancel" are dark pills with a gold border, and "Save" and "Log out" are gold
  pills. The error and loading messages use the same navy box as the form pages.

## 30 November 2026: New look, step 2: Log in, Register, Forgot and Reset password (George)

**Changed**
- The card all four form pages share is now see-through navy with a thin gold border, Nora's Greek
  key corners and a gold Georgia title with her laurel divider underneath. Before, it was cream
  with a thick black outline.
- The input boxes are dark navy with a thin gold border (like the chat's message box), with cream
  labels and text. The buttons are gold pills, and the links are gold.
- Error messages are light coral instead of dark red, so they're easy to read on the navy. The date of
  birth picker's calendar icon is light so it shows up too. All text passes the 4.5:1 contrast check.
- Nora's divider is now a shared `GoldDivider` component, used by the homepage and the form card.

## 30 November 2026: New look, step 1: the navbar (George)

**Changed**
- The navbar is now dark navy with a gold line underneath, a gold Georgia "The Descent", cream
  links with a gold underline for the page you're on, a gold ring round your profile picture, and
  gold pill buttons for Register and Log out. Before, it was the last cream and terracotta strip
  above Nora's navy and gold pages and the new homepage.
- It stays the same height (70px), because the chat page works out its own height from it, and
  everything still fits on one line on a 360px phone.

## 30 November 2026: Homepage refresh, step 7: Nora's gold decorations (George)

**Added**
- Nora's gold dividers from the Gods page now sit under every big heading on the homepage,
  mixed down the page: the laurel (Olympians), the lightning bolt (Titans) and the moon and stars
  (Primordials), two facing a little star. They replace the plain gold lines, so the homepage
  matches the Gods page and the chat.
- Each age's card under "Meet the gods" has its own divider under the title.
- Nora's gold Greek key corners on the welcome card, the three age cards and the quiz question
  card, like the chat panels. They're a little smaller on phones so they don't touch the text.
- The dividers are small WebP copies of Nora's pictures, cut down to just the artwork (about
  8 KB each instead of 180 KB), so the homepage stays quick to load. The corners reuse the chat
  page's picture (`CardCorners` component, so any card can have them).

## 30 November 2026: Homepage refresh, step 6: the clouds part (George)

**Added**
- When the homepage opens, a wall of clouds slides apart to reveal Mount Olympus behind the
  welcome card. It uses the same clouds and movement as the end of Log in and Register, so the
  game greets you the same way from the very first page (the UX document's "cloud transitions").
  The front clouds move faster than the back ones, which gives depth.
- It's done with CSS only and plays once. People who turn on "reduce motion" don't see the
  clouds at all: Olympus is just there. The welcome card can be read the whole time.

## 30 November 2026: Homepage refresh, step 5: "Can you answer this?" (George)

**Added**
- A "Can you answer this?" section on the homepage with one real question from the gods'
  quizzes, picked at random from all 72. Anyone can answer it without an account. It shows which
  answer was right (in words as well as colour) and the fact behind it, then offers "Try another
  question" or a link to sign up for that god's full quiz. Before this, the homepage was all
  reading and nothing to try, so visitors had no taste of the game before signing up. It also
  shows parents the learning side.
- It works with just a keyboard, and screen readers read the result out.

## 30 November 2026: Homepage refresh, step 4: what you can do now (George)

**Added**
- A "Test what you know" card for the quiz, with an example question. The quiz is one of the
  game's biggest features but the homepage never mentioned it.
- A "Choose your companion" card showing the six profile pictures, so new players can see they
  pick a picture instead of uploading a photo.

**Changed**
- The "Give gifts" and "Win their favour" cards now use pictures of Alex's real gifts (a ruby
  ring, a scroll, a pearl and a laurel wreath) instead of the early placeholders (apples, honey,
  pomegranates and an oak wreath), which aren't gifts in the game.

**Removed**
- The four placeholder gift pictures, since nothing uses them any more.

## 30 November 2026: Homepage refresh, step 3: all 18 gods (George)

**Changed**
- "Meet the gods" now shows every god, not just Zeus, Kronos and Chaos. Each age's card
  lists its six gods with a round portrait, their name and one line on what they're the god of
  (e.g. "Poseidon, God of the sea"). Before, 15 of the 18 were just names, so visitors couldn't
  see who they'd be talking to. The portraits are the same small pictures the Profile page uses,
  so nothing new is downloaded.

## 30 November 2026: Homepage refresh, step 2: the same look as the rest of the site (George)

**Changed**
- The homepage now uses Nora's navy and gold look from the Gods page and the chat, so the whole
  site feels like one game. Before, it was still in the old cream and terracotta.
  - The cards are see-through navy with a thin gold border.
  - The headings are gold Georgia, each with the gold line and star underneath.
  - The buttons are gold and dark pills, and the bands are navy with the gold Greek key.
  - The Titans and Primordials cards use their own colours, like on the Gods page.
- All the text still passes the 4.5:1 contrast check, even where a card sits on the brightest
  part of a picture.

## 30 November 2026: Homepage refresh, step 1: small fixes (George)

**Fixed**
- The Primordials list on the homepage said "Uranus". Everywhere else (the database, the Gods
  page, the chat and the quiz) uses the Greek name "Ouranos", so the homepage does too now.
- The browser tab said "frontend". It now says "The Descent".

**Added**
- A short description of the site for search engines, and a `robots.txt` that lets them visit
  every page. Lighthouse marked both as missing (SEO score 83).

## 30 November 2026: Chat page redesign (Nora) and follow-up fixes (George)

**Changed**
- Nora redesigned the chat page in the same navy and gold style as the Gods page: a
  colour scheme for each god group, the god's picture next to their messages, and a
  "Divine Favour" panel beside the chat (favour bar, relationship, offerings, quiz).
- The favour panel now shows the god's real favour from the pretend server, the same
  number and word as the Profile and Quiz pages. A god you haven't met yet starts at
  50% "Neutral". (TODO BACKEND: the real favour route, same as the Quiz page.)
- Your own messages show the profile picture you chose (owl, phoenix...) instead of a
  "U", so the chat matches the navbar.
- The "Take Quiz" button now opens that god's quiz. It was greyed out as "coming soon",
  but the quiz already works.
- The decorative panel corners are now a small WebP picture (2 KB instead of 199 KB), so
  the page loads faster.

**Fixed**
- An address with a god that doesn't exist (e.g. `/chat/hades`) showed an empty page. It
  now says the god couldn't be found and points back to the Gods page.
- The chat page now has a main area and the god's name as the page heading, so screen
  readers can find their way around it.

## 29 November 2026: Testing log, batch 5 Lighthouse, security and the final summary (George)

**Added**
- A re-check on `main` after everything was merged (8 tests, M1-M8, all passed): Log in and
  Register with Alex's server code, profile pictures saved as numbers, and the new navbar.
- Lighthouse scores for every page on `main` (accessibility 100 on all our pages), the
  security checks, the problems found (still open, fixed, and fixed while building), what we
  haven't tested yet, and a final summary: 105 tests, 104 passed (F3 is the one to fix).

**Changed**
- The testing log's intro and summary now cover all the pages, including profile pictures
  and the quiz.

**Fixed**
- The intro at the top of this CHANGELOG (the title and which headings to use) went missing
  when the front end was merged into `main` on 28 November. It's back.

## 28 November 2026: Profile pictures saved as numbers, like the database (George)

**Changed**
- Alex's database stores the profile picture as a number (`user.avatar`, starting at 0), so
  the pages now turn each picture into its number when talking to the server: 0 owl,
  1 pegasus, 2 Cerberus pup, 3 dolphin, 4 hero helmet, 5 phoenix. Inside the pages the
  pictures keep their names, so nothing looks different.
- Saving now goes to Alex's route, `POST /api/user/changeAvatar`, and understands its reply
  (`{updated: true, avatar}`). The pretend server replies the same way. Until the login
  gives the page a userID, the real route can't be used yet (`TODO BACKEND` note).
- A number the server doesn't know shows the owl instead of breaking the page (NFR-12).

**Tested**
- Saving a new picture, the navbar picture, logging out and in again (the saved number comes
  back as the right picture), and the "couldn't save" messages.

## 27 November 2026: Quiz step 4c: questions for the Primordials (George)

**Added**
- Quizzes for Chaos, Chronos, Gaia, Nyx, Tartarus and Ouranos (4 questions each, 3 answers,
  a "Did you know?" fact after each), on the Primordials' night-sky background. With this,
  every god on the Gods page has a quiz, so no player sees "There's no quiz for ... yet".

**Tested**
- Took each quiz from its Quiz button: every right answer is marked right, and a good score
  gives a gift from that god's group (e.g. Gaia: Stones, Nyx: Obsidian).

## 27 November 2026: Quiz step 4b: questions for the Titans (George)

**Added**
- Quizzes for Atlas, Hyperion, Kronos, Prometheus, Rhea and Themis (4 questions each,
  3 answers, a "Did you know?" fact after each), on the Titans' background. Plain English
  for players aged 13 and up, from the best-known myths.

**Changed**
- Took out the line in the step 4a entry saying the Titans and Primordials would wait for
  the team to decide which gods stay: we're writing quizzes for every god now.

**Tested**
- Took each quiz from its Quiz button: every right answer is marked right, and a good score
  gives a gift from that god's group (e.g. Atlas: Relics, Themis: Incense).

## 27 November 2026: Quiz step 4a: questions for Aphrodite, Athena and Poseidon (George)

**Added**
- Quizzes for Aphrodite, Athena and Poseidon (4 questions each, 3 answers, a "Did you know?"
  fact after every answer), so all six Olympians now have a quiz. Written in plain English
  for players aged 13 and up, from the best-known myths. Each god gives gifts from their own
  gift group (Aphrodite: Gems, Athena: Scrolls, Poseidon: Pearls).

**Tested**
- Took each quiz from its Quiz button on the Gods page: every right answer is marked right,
  and a good score gives a gift from that god's group.

## 27 November 2026: Quiz step 3b: styles for tries and gifts (George)

**Added**
- Styles for the new quiz parts, in Nora's look: the angry-god warning in a coral outline,
  "Tries left today" in gold, the gift in a gold-bordered box with its picture, and
  "Reset for demo" as a small underlined link under "Back to the gods".
- Buttons look faded and can't be clicked while the server is answering (NFR-09).

**Tested**
- Contrast at least 4.5:1 on the new text (the coral warning has no tinted background,
  which would have dropped it to about 4.4:1). No sideways scrolling at 360 or 1920px.

## 27 November 2026: Quiz step 3a: tries, scoring and gifts (George)

**Added**
- Gifts: get 3 or more of the 4 questions right and the god gives you a gift from their own
  gift group (Alex's list, e.g. Zeus gives Gold, Ares gives Weapons), picked at random from
  the ones you don't have yet. The results show its picture and name, and it appears on
  your Profile. If you already have them all, the results say so.
- 2 tries per god per day (George's rule). A try counts when you press "Start quiz", so
  quitting halfway doesn't give a free retry. The start screen says how many are left,
  and after 2 tries the page says "Come back tomorrow".
- "Reset for demo" under "Come back tomorrow", so all of this can be shown in a demo. It
  only appears while the pretend server is on and goes away with the real server.
- Angry gods (favour 0) can still be quizzed: the start screen says the god is angry and
  that doing well is how to win back their favour.
- The score is added up by the server, not the browser, and each question only counts
  once (so nobody can farm favour). Where the real server goes: `TODO BACKEND` notes for
  `GET /api/quiz/info`, `POST /api/quiz/start` and `POST /api/quiz/finish`.
- `data/gifts.js` (which gift group each god likes, and the gifts in each group, copied
  from the database) and `utils/giftPictures.js` (finds a gift's picture by its name,
  now shared by Profile and the Quiz instead of living in Profile).

**Fixed**
- Going straight from one god's quiz to another (e.g. with the browser's Back button)
  kept the first quiz's answers and score. Each god now starts a fresh quiz.

**Tested**
- Every case with the pretend server: winning gifts, owning every gift, a low score, an
  angry god, no tries left + reset, a god without a quiz yet, and the server being
  unreachable at the start and at the end (the player can try again).
## 26 November 2026: Profile pictures step 3: your picture in the navbar (George)

**Changed**
- The navbar's Profile link now shows the player's own round picture instead of the
  plain person icon. It changes as soon as a new picture is saved on Profile.
- `App.jsx` (shared file, a few lines): remembers the player's picture next to
  "logged in", asks for it after logging in or signing up, and goes back to the owl on
  log out. Where the real server goes: `TODO BACKEND` (the login reply should send the
  player's picture).

**Tested**
- The new picture shows in the navbar after saving, and is still there after logging out
  and back in. Keyboard focus ring and the "Profile" name for screen readers unchanged.

## 26 November 2026: Profile pictures step 2: changing your picture (George)

**Added**
- A "Change picture" button on Profile. It opens the 6 pictures with their names; the
  player picks one and clicks "Save picture", or "Cancel" (or Escape) to leave it as it
  was. The picked picture gets a tick and an outline, so it doesn't rely on colour alone.
- Works with the keyboard: the arrow keys move between pictures, and the focus goes back
  to "Change picture" when the picker closes (NFR-03).
- Messages: "Picture changed to <name>.", "We couldn't save your picture. Please try
  again." and "We can't reach the server right now..." (the picker stays open so the
  player can try again). The button says "Saving..." and can't be clicked twice (NFR-09).
- Pretend server saves the picture so it stays changed while you move around the site.
  Where the real server goes: `TODO BACKEND: POST /api/user/avatar { avatar }`.

**Tested**
- Saving, Cancel and Escape; the two error messages (with `?test=offline` and
  `?test=junk`); 3 pictures across on 360px phones and 6 on wide screens, no sideways
  scrolling at 360 or 1920px.

## 26 November 2026: Profile pictures step 1: your picture on Profile (George)

**Added**
- 6 profile pictures for players to choose from (owl, pegasus, Cerberus pup, dolphin,
  hero helmet and phoenix), in the site's Greek pottery style and on round medallions.
  None of them are gods, and players can't upload their own photos, so we never handle
  pictures of under-18s (ICO Children's Code, NFR-13). Only the picture's name (e.g.
  "owl") is saved.
- `data/avatars.js`: the list of pictures, with the owl as the starting picture for new
  players. Anything else the server sends is ignored and the owl is shown (NFR-12).
- Profile shows the player's picture above "Hello, <name>!". The pretend server sends it
  with the rest of the profile.

## 26 November 2026: Pictures for all 43 gifts (George)

**Added**
- A picture for every gift in Alex's list (43, in `frontend/src/assets/gifts/`), drawn in
  the same Greek pottery sticker style as the rest of the site. Each file is named after
  the gift (e.g. "Worn Copper Coin" -> `worn-copper-coin.webp`), so Profile shows them
  straight away and the quiz can use them when it starts giving gifts.
- Shrunk to small WebP files (about 10 KB each, 408 KB in total instead of 44 MB) so
  pages stay quick to load.

## 26 November 2026: Quiz step 2c: the Quiz page in Nora's look (George)

**Added**
- `Quiz.css`: the Quiz page now looks like Nora's Gods page (navy card, gold border,
  Georgia headings, gold pill buttons) on her background for the god's age, so the two
  pages match. Answers are big rounded boxes that are easy to tap on phones.
- The god's favour bar is gold on navy, under the god's name. It slides to its new size
  after each answer (it just jumps if the player has turned on reduced motion, NFR-04).
- The right answer gets a green border and the wrong pick a coral one, as well as the
  words "Right answer" / "Your answer", so it doesn't rely on colour alone.

**Tested**
- All text on the card has a contrast of at least 5.3:1 (needs 4.5:1), with visible
  focus rings on the answers and buttons.
- No sideways scrolling at 360, 768, 1440 and 1920px. No errors in the console.

## 26 November 2026: Quiz step 2b: the Quiz page (George)

**Added**
- A Quiz page for each god at `/quiz/<god>` (logged-in players only). It starts with the
  god's picture, how much the god likes you and a Start button, then asks 4 questions
  one at a time, each with 3 answers. After each answer it shows "Correct!" or "Not
  quite.", marks the right answer (and yours, if it was wrong) and gives a short "Did
  you know?" fact, so players learn something either way.
- The god's favour is shown as a word ("Neutral", "Likes you"...), a bar out of 100 and
  the number, and it changes straight after every answer (George asked for this). The
  feedback says what happened, e.g. "+5 favour. Zeus now likes you!" or "Ares's favour
  can't go any lower." The results show your score and how the favour changed overall.
- Messages for when the favour can't load or an answer can't be sent, so the page never
  breaks (NFR-06, NFR-12). "Check answer" says "Checking..." and can't be clicked twice.

**Changed**
- The Quiz button on each god card on the Gods page now opens that god's quiz (it was
  greyed out). It also gets a hover and focus colour like the Chat button. Nora agreed.

**Tested**
- Zeus goes from 64 (Neutral) to 69 (Likes you) with one right answer; angry Ares stays
  at 0 on a wrong answer and goes to 5 on a right one; Profile shows the new numbers.
- Works with just a keyboard: Tab to an answer, arrow keys to change it, Enter to check,
  and the focus moves to "Next question" and then to the next question's heading.
  "Pick an answer first." shows if you check without choosing.
- `?test=offline` shows the can't-reach-server messages. No errors in the console.

## 26 November 2026: Quiz step 2a: quiz questions and favour rules (George)

**Added**
- Questions for Zeus, Ares and Hermes (`data/quizzes.js`): 4 each, 3 answers to choose
  from, and a short "Did you know?" fact for after answering. The other 15 gods come in a
  later step.
- The pretend server can now give one god's favour and mark a quiz answer. A right
  answer gives +5 favour and a wrong one takes 3 away, always staying between 0 and 100
  (agreed 26 Nov). The new favour is saved, so Profile shows it too. With the real server,
  marking the answer and saving the favour happen on the server (`TODO BACKEND`).

**Changed**
- The words for how a god feels about you ("Likes you", "Neutral", "Dislikes you",
  "Angry") moved from the Profile page into `utils/relationship.js`, so the Quiz page
  uses exactly the same words and limits.

## 26 November 2026: Quiz step 1: Profile joins Nora's branch, one pretend server (George)

**Changed**
- The quiz is built on Nora's new Gods page (`feature/god-selection-redesign`), so the
  Profile page was brought into that branch. It merged in with no clashes.
- The Profile page's pretend server moved into `utils/demoServer.js`, which the Quiz will
  share. That way, when a quiz changes a god's favour or gives you a gift, Profile shows
  it straight away in the demo.
- The pretend replies now use the same names as Alex's database (`godName`, `favor`,
  `giftName`, `groupName`), so connecting the real server later needs fewer changes.
- The demo starts with gods in every mood (Zeus nearly "Likes you", Ares angry) and four
  gifts from Alex's gift list instead of the old made-up ones (honey, pomegranate...).
- Gift pictures are now found by the gift's name (e.g. `assets/gifts/worn-copper-coin.webp`),
  ready for the new gift art. Until then gifts show the gift box icon.

**Tested**
- Profile still shows the normal, new-player (`?test=new`), server-down (`?test=offline`)
  and broken-reply (`?test=junk`) states, with no errors in the console.

## 21 November 2026: Profile page step 4: Log out and final checks (George)

**Added**
- A Log out button at the bottom of the Profile page (FE-04). It works the same as the
  navbar's Log out: you go back to the homepage and the navbar shows Log in and Register
  again. It also shows when the profile fails to load, so you can always log out.

**Removed**
- The Chat button on each god. Players should go to the gods page (the Gods link in the
  navbar) to choose who to chat with, so the profile is only for seeing how you're
  getting on with them.

**Fixed**
- The "Relationships" and "Gifts" headings were almost invisible in dark mode, because
  the shared `index.css` makes headings light in dark mode. They now always use the
  dark text colour (NFR-02).

**Tested**
- No sideways scrolling at 360, 390, 768, 1440 and 1920px. Usable with just a keyboard
  (Tab to the profile icon, Enter, Tab to Log out) with a visible focus ring. Lighthouse
  (phone, logged in): Accessibility 100, Best Practices 100.

## 21 November 2026: Profile page step 3: gifts (George)

**Added**
- A Gifts section at the bottom of the Profile page, like the bottom row of the
  Figma wireframe. It lists the gifts on the player's profile (PROFILE.gifts in the
  ERD), each with its name and type (`gift_name`, `gift_type`).
- Honey, pomegranate, golden apples and oak wreath reuse the small pictures from the
  homepage. Any other gift gets a simple gift box icon, so a new gift from the server
  never shows a broken picture.
- Players with no gifts see "No gifts yet."

## 20 November 2026: Profile page step 2: relationships (George)

**Added**
- The Profile page now shows how the player is getting on with every god (FE-32),
  grouped into Olympians, Titans and Primordials in the same order as God Selection.
- Each god has a round picture, their name, a feather icon with a word and a bar out
  of 100: **Likes you** (67-100), **Neutral** (34-66), **Dislikes you** (1-33) or
  **Angry: won't talk to you** (0, matching the Gifts flowchart). Gods the player
  hasn't met yet say **Not met yet**. The word means it doesn't rely on colour alone.
- A Chat button on each god opens their chat. Angry gods have no Chat button, because
  they won't talk to you.
- New players see "You haven't met any gods yet" with a link to choose a god.
- 18 small round god pictures (128px WebP, 176 KB in total) made from the god
  artwork, so the page doesn't load the 2 MB originals.

**Changed**
- The profile card is wider (960px) so the gods sit in two columns on big screens.

## 20 November 2026: Profile page step 1 (George)

**Added**
- A Profile page at `/profile` (FE-31), opened from the round profile icon in the
  navbar. Only logged-in players can open it; anyone else is sent to Log in, the same
  as god selection and chat. Until now the icon led to an empty page.
- It greets the player by name and shows a message while it loads. If the server
  can't be reached or sends back something strange, it says so with a Try again button
  instead of showing a blank page (NFR-06, NFR-12).
- Until the server is ready, a pretend server answers (`TODO BACKEND: GET /api/profile`).
  Its reply uses the names from our database plan (ERD) so the backend can match it.

## 20 November 2026

### Added
- Added initial parallax backgrounds for Ouranos, Chronos, Gaia, Nyx and Tartarus.
- Added Chaos to the god selection assets.
- Added login protection for God Selection and individual god chats.

### Changed
- Updated Zeus's scene to use his complete character image.
- Moved the background image imports and scene configurations into a separate `parallaxScenes.js` file to organise the code.
- Connected God Selection and God Chat to the homepage, login and navbar.
- Moved God Selection to `/travel` so the homepage can use `/`.
- Updated login and registration to open God Selection after the cloud animation.
- Updated the Back to God Selection link and logout navigation.

### Fixed
- Fixed the React Fast Refresh lint error in `ParallaxScene.jsx`.

### Removed
- Removed the separate Zeus eagle and lightning images after updating his character artwork.

## 19 November 2026: Navbar step 3: tidy up (George)

**Changed**
- On the cloud pages (Log in, Register, Forgot / Reset password) the navbar now
  stretches across the whole screen instead of sitting in a 1126px box.
- The page fills exactly the space under the navbar, so Log in no longer scrolls
  a little on bigger screens.
- The card's title ("Log in", "Register" ...) is now the page's main heading.

**Removed**
- The big "The Descent" heading above the card, because the navbar already shows
  the name and it appeared twice.

**Tested**
- No sideways scrolling and the navbar stays on one line at 360, 768, 1440 and
  1920px, logged in and logged out. Lighthouse (phone): Accessibility 100, Best
  Practices 100. The old nav-link contrast problem is gone.

## 27 November 2026: Testing log, quiz batch (George)

**Added**
- A quiz section in `docs/testing/testing-log.md`: 22 tests covering the whole quiz, from
  the Quiz button to the gift: right and wrong answers, favour (including never going below
  0), gifts, two tries a day, "Come back tomorrow" and the demo reset, the server being down
  or sending something broken, keyboard only, reduced motion, screen sizes and contrast.
  All passed. Plus three screenshots.
- Tested on `feature/profile-pictures` (commit `f7fdb03`), because the quiz isn't in `main`
  yet. The pretend-server table now lists the quiz test addresses, Hermes and the reset.
- Seven of the tests (Q4, Q6, Q7, Q10, Q14, Q18, Q19) were also checked by hand on 27 November.

## 27 November 2026: Testing log, batch 4 Profile and profile pictures (George)

**Added**
- Batch 4 of `docs/testing/testing-log.md`: 13 tests for the Profile page and 8 for profile
  pictures, all passed, plus two screenshots. Tested on `feature/profile-pictures` (commit
  `f7fdb03`), because Profile isn't in `main` yet.
- Since the first run on 22 November, Profile shares its pretend server with the quiz, every
  gift has a picture, and players can change their profile picture, so the tests were
  updated and new ones added (PR13: quiz results show on Profile, PP1-PP8: profile pictures).
- The pretend-server table now lists the Profile test addresses and the demo log in.
- Seven of the tests (PR1, PR3, PR11, PP2, PP3, PP4, PP5) were also checked by hand on 27 November.

## 27 November 2026: Testing log, batch 3 Navbar and Homepage (George)

**Added**
- Batch 3 of `docs/testing/testing-log.md`: 6 tests for the navbar and 7 for the
  homepage, all passed, plus two screenshots. The navbar and homepage aren't in `main`
  yet, so they were tested on `feature/profile-pictures` (commit `f7fdb03`), where they
  sit with Nora's gods page, the quiz and profile pictures. The log says so.
- Since the first run on 22 November, the navbar now shows your profile picture and the
  quiz page is locked when logged out too, so those tests were updated. The gods page no
  longer scrolls sideways on small phones.
- Six of the tests (N2, N5, N6, H2, H3, H6) were also checked by hand on 27 November.

## 27 November 2026: Testing log, batch 2 Log in, Forgot and Reset password (George)

**Added**
- Batch 2 of `docs/testing/testing-log.md`: 22 tests for the Log in, Forgot password
  and Reset password pages, run on `main` (commit `3259205`) now that these pages are
  merged. 21 passed. One failed: Forgot password now gives a different message when an
  email has no account, so it needs fixing and testing again. Plus two screenshots.
  First run on 24 November, run again on 27 November before uploading (same results);
  the six checks marked "By hand" were done by hand on 27 November.
- A "Front end only" note in "How we test": the log checks what the pages do in the
  browser, not the server or database, so it's clear what the results cover.

**Changed**
- The pretend-server table now explains that Log in and Forgot password are connected to
  the server code, so the test script answers in the server's place for those tests.

## 27 November 2026: User flow diagrams (George)

**Added**
- `Documentation/Graphs/User flow/`: five user flow diagrams (PDF) showing how a player moves
  around the website, for the report and so everyone on the team can see the whole journey:
  1. Whole website overview (logged out and logged in)
  2. Signing up
  3. Logging in and forgotten password
  4. Once you're logged in (Gods page, Chat, Quiz, Profile, profile pictures, navbar)
  5. Taking a quiz (tries, questions, favour, gifts, come back tomorrow)
- They were checked against the code on 27 November: every page, button and message in them
  matches the site (quiz and profile pictures as on `feature/quiz` and
  `feature/profile-pictures`).

## 22 November 2026: Testing log, batch 1 Registration (George)

**Added**
- `docs/testing/testing-log.md`, a record of how George's pages are tested
  against the requirements (FE / NFR numbers), plus a screenshot. This first batch
  covers the Registration page: 19 tests, all passed, 6 of them also checked by
  hand. The other pages will be added in later batches, so the testing can be
  followed step by step and each batch is tested on the day it goes up.

## 22 November 2026: Registration page, captcha (Alex)

**Added**
- Captcha now uses a function to generate a 6-digit code that comprises of 
  a random lowercase, uppercase and number. 


## 19 November 2026: Registration page, minimum age 13 (George)

**Added**
- Register now checks the player is 13 or older and, if not, says "Sorry, you need
  to be 13 or older to join The Descent." The team decided to aim the game at
  13 and up: under UK data protection rules (UK GDPR Article 8 and the ICO
  Children's Code), under-13s would need a parent's consent, which would make
  sign-up much more complicated. The server should check this again.

## 19 November 2026: Navbar step 2: connected to Log in and Register (George)

**Added**
- The navbar now knows if you're logged in. After logging in or registering it
  shows **Gods** (back to picking a god), a round **profile** icon and **Log out**
  (FE-04, FE-11, FE-31). Logging out takes you home and brings back Log in and Register.
- `App.jsx` keeps track of whether you're logged in and passes it to the navbar.
  Nothing is saved in the browser (NFR-14). Until the server can check for a login
  session, refreshing the page logs you out (`TODO BACKEND` notes in `App.jsx`).

**Changed**
- Brought the Log in, Register, Forgot password and Reset password pages into the
  navbar branch so they can be connected. The old plain links in `App.jsx` are
  replaced by the navbar on every page.

## 19 November 2026: Navbar step 1 (George)

**Added**
- One shared navbar for the top of every page (`components/Navbar.jsx`) in the
  pottery style: "The Descent" on the left (goes home), "Log in", and "Register" as
  a pill button. It replaces the plain Home / Chat links, which were too faint to
  read on the light background (1.7:1 contrast, NFR-02). It highlights the page
  you're on, works with the keyboard and fits on one line at 360px.

**Removed**
- The Chat link at the top, because you need to pick a god before you can chat.

## 19 November 2026: Login page, step 5: Reset password (George)

**Added**
- A "Choose a new password" page at `/reset-password`. It's the page the emailed
  reset link opens (`/reset-password?token=...`). It sends the token and the new
  password to the server (`POST /api/reset-password`), then says the password has
  changed with a link to log in. Uses a pretend server until the backend is ready.
- If the link has expired, was already used or is missing its token, the page
  says so and links back to ask for a new one, instead of showing a broken form.

**Changed**
- The password strength rules and the "passwords match" check moved into
  `utils/checks.js` (as `checkNewPassword` and `checkConfirmPassword`), so Register
  and Reset password use exactly the same rules.

## 19 November 2026: Login page, step 4: Forgot password (George)

**Added**
- A "Forgot your password?" link under the Password box on Log in, so players who
  forget their password aren't locked out.
- A Forgot password page at `/forgot-password`: type your email and the server
  (`POST /api/forgot-password`) sends a link to choose a new password. It always
  gives the same answer ("If that email has an account, we've sent it a link"), so
  nobody can use it to find out which emails have accounts. Uses a pretend server
  until the backend is ready, with the same "can't reach the server" message.

**Changed**
- The bold, terracotta-underlined link style now applies to every link in a form
  card, not only the one at the bottom, so all the form links look the same.

## 19 November 2026: Login page, step 2 (George)

**Added**
- Log in now sends the email and password to the server (`POST /api/login`), with
  the button greyed out ("Logging in...") so it can't be clicked twice. Until the
  server is ready, a pretend server answers so the page can be tested.
- Clear messages when the email or password is wrong (FE-03) and when the server
  can't be reached (NFR-06). The wrong-details message doesn't say which one was
  wrong, so nobody can use it to find out which emails have accounts.
- When the details are right the clouds open with "Welcome back, <name>!"
  (FE-06). An odd reply from the server shows a message instead of crashing (NFR-12).

## 19 November 2026: Login page, step 1 (George)

**Added**
- A Log in page at `/login` with Email and Password boxes, on the same cloud wall
  as Register (FE-02). It shows a message under a box that's empty or has an
  email that doesn't look right. Sending to the server comes in the next step.
- Links between the two forms: "New here? Create an account" on Log in and
  "Already have an account? Log in" on Register, so nobody gets stuck.

**Changed**
- The cream card, page layout and big black button moved out of `Registration.css`
  into a reusable `FormCard` component, so Register and Log in share one look
  instead of copying the same CSS (NFR-07, NFR-08). Register looks the same as before.
- The email check moved into `utils/checks.js` so both pages use the same rules.

## 19 November 2026: Registration page, date of birth (George)

**Added**
- A "Date of birth" box after Username (Alex's suggestion), using a date picker.
  It shows a message under the box if it's empty, in the future or before 1900.
  The date is sent to the server with the other details as `dateOfBirth`
  ('YYYY-MM-DD'), so the database will need a column for it.
- `SingleInput` takes an optional `max`, so the date picker can't go past today.

## 18 November 2026: Registration page, step 8 (George)

**Added**
- Two more cloud layers in front. When closed they sit a little further out so
  the clouds look layered, and when opening they slide away faster than the back
  clouds, which gives the reveal some depth.
- A pale sky colour behind the cloud pictures, so the title and form stay
  readable if the pictures don't load (and in dark mode).

**Changed**
- The page's outer box is now a `<main>` element, so screen-reader users can jump
  straight to the form.

**Tested**
- No sideways scrolling and the card fits at 360, 768, 1440 and 1920px wide.
- Lighthouse on phone and desktop: Accessibility 95, Best Practices 100. The
  only accessibility issue left is the Home / Chat / Registration links in the
  shared nav (`App.jsx`), which are hard to read on the light sky.

---

## 18 November 2026: Registration page, step 7 (George)

**Added**
- The form is now sent to the server through one function, `sendRegistration`,
  which already has the real `fetch('/api/register')` code in it. Until the
  backend is ready, a switch (`USE_FAKE_SERVER = true`) uses a pretend server so
  the page can be demoed and tested. Set it to `false` to use the real one.
- The server should reply `{ok: true}`, or `{ok: false, error: 'captcha'}` /
  `{ok: false, error: 'email-taken'}`, as in the Registration flowchart.
- Messages for each way sign-up can fail: wrong captcha (under the captcha box),
  email already used (under Email), and server can't be reached (under the
  button), so the page never just breaks (FE-03, NFR-06, NFR-12).
- The button says "Registering..." and can't be clicked again while sending.
- "Welcome, [username]!" appears over Olympus once the clouds open, using a new
  `openMessage` setting on `CloudGate`. Screen readers read it out.

**Changed**
- The page now only checks that the captcha isn't empty. Whether it's right is
  checked by the server, because only the server will know the real code.

---

## 18 November 2026: Registration page, step 6 (George)

**Added**
- The clouds now open after a successful sign-up: the form fades, the cloud
  walls slide off to each side and Mount Olympus is revealed (FE-06). Done with
  plain CSS, switched on by a new `isOpen` setting on `CloudGate`, so Login can
  use the same effect.
- When "reduce motion" is turned on, the clouds disappear without sliding (NFR-04).
- Once the form has faded, it can't be reached with the Tab key, so keyboard
  users don't get lost in invisible boxes.

**Changed**
- Until the server is connected, a valid form opens the clouds straight away.
  `TODO` notes mark where the server reply and the move to the Travel screen go.

**Fixed**
- The Olympus picture was compressed too much and the sky looked stripy once it
  was fully visible. Re-exported at higher quality (10 KB to 39 KB).

---

## 18 November 2026: Registration page, step 5 (George)

**Added**
- `CloudGate`, a reusable component that puts a full-screen wall of clouds,
  with Mount Olympus behind it, under whatever is inside it. The Registration
  form now sits on the closed clouds. This is the first step towards the clouds
  opening to reveal Olympus after sign-up (FE-06). Login can reuse it.
- Four cloud pictures from `Assets/12. Login Screen Background`, converted to
  WebP with `cwebp -q 80`. They went from 4.9 MB to 140 KB, so the page loads
  quickly and the repo stays small.

**Changed**
- The plain sky colour behind the form is gone; the clouds replace it.
- On pages that use `CloudGate`, the side borders from `index.css` are hidden,
  because they showed as black lines over the clouds. Other pages are unchanged.

---

## 18 November 2026: Registration page, step 4 (George)

**Added**
- A clear message under each field that says exactly what is wrong (for
  example "Add at least one capital letter"), instead of one message for the
  whole form. The box with the problem gets a red border, and the cursor jumps
  to the first one. Our users are 12-16, so the messages use plain words (FE-03).
- Screen readers read each field's message (`aria-invalid` and
  `aria-describedby`), so the errors are not shown by colour alone.
- `SingleInput` takes an `error` prop, so Login can show messages the same way.

**Changed**
- Each check now returns a message instead of true/false. The rules build on
  Alex's original checks: email must look like `name@example.com`; username is
  3-20 letters, numbers or `_`; password needs 8+ characters, a capital, a
  small letter and any symbol (before, only `. , ; : ! ?` counted).
- The password placeholder now shows the password rules up front.
- Turned off the browser's own email pop-up (`noValidate`), so only our
  friendly messages appear.

---

## 18 November 2026: Registration page, step 3 (George)

**Added**
- Greek pottery styling for the Registration page: a cream card with a thick
  black outline and a thin terracotta line inside, pill-shaped inputs, and a
  black Register button that turns terracotta on hover. Matches the team's
  agreed colours and the UI element art.
- `SingleInput.css`, so every page that uses `SingleInput` (e.g. Login) gets the
  same input style.
- Clear focus rings on inputs, the checkbox and the button, so keyboard users
  can see where they are (NFR-03).
- Mobile layout below 600px. Tested at 360, 390 and 768px with no sideways
  scrolling (NFR-01).
- Button animations switch off when the device is set to reduce motion (NFR-04).

**Fixed**
- In dark mode the checkbox showed as a dark square on the cream card. The page
  now always uses light form controls.

---

## 18 November 2026: Registration page, step 2 (George)

**Added**
- Confirm password field, so a typo in the password is caught before the
  account is made.
- "I agree to the Terms and Privacy Policy" checkbox, which must be ticked to
  register, because we store personal details (email).
- Results now show as a message on the page instead of a pop-up, and screen
  readers read it out (`role="alert"`).
- `TODO BACKEND` markers where the captcha and the register request will connect
  to the server.

**Changed**
- Fields now follow the agreed list and the Figma wireframe: Email, Username,
  Password, Confirm password, Captcha, terms checkbox, Register button.
- The fields are now a real `<form>`, so pressing Enter submits it (keyboard use).
- Page heading is "The Descent" with a "Register" card title, as in the wireframe.

**Fixed**
- The captcha check was called without the typed code, so it always failed.
- Removed `alert()` pop-ups and `console.log` debugging.

---

## 18 November 2026: Registration page, step 1 (George)

**Added**
- This changelog, so the team can see how the project changed over time and why.
- A `<label>` for every input in `SingleInput`, so screen readers can name each
  field and clicking the label focuses the box (accessibility, WCAG 2.2).

**Changed**
- `SingleInput` now takes `id`, `label` and `type` props, so the same component
  can be used for email, password and text fields.

**Fixed**
- Every input had the same `id="user-input"`. Each input now has its own id, so
  labels point at the right box.
- The password field showed the password as plain text. It now uses
  `type="password"`.
- Removed an unused `useState` import from `SingleInput`.

---

## 16 November 2026: Registration placeholder (Alex)

**Added**
- First Registration page with email, password, username and captcha checks.
  Uses placeholders until the database is ready.

---

## 15 November 2026: Routing (Alex)

**Added**
- React Router with Home and Chat pages, and a `components` folder.

---

## 13 October 2026: Project started (Alex)

**Added**
- Base project: React + Vite front end, Express back end, and one command
  (`npm run dev`) to run both.
