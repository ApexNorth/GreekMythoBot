# Testing log: George's pages

This is a record of how we check that George's pages do what our requirements say. It
covers the **Registration, Log in, Forgot password, Reset password, Navbar, Homepage,
Profile, profile pictures and Quiz** pages, the **footer, About, Privacy, Terms and Page not
found** pages and the chat's quiz button, added in batches, plus Lighthouse scores,
security checks, the problems we found and a final summary at the end.

Each test says which requirement it checks (the FE / NFR numbers from
`Frontend_requirements.docx`), what we did, what should happen and what actually happened.

## How we test

- **Automated browser tests:** every test is run by a script that opens Chrome (and, for the
  browser compatibility tests, Safari's engine, Edge and Firefox too) and clicks, types and checks the result
  the same way a person would. That makes the tests
  quick to repeat after every change.
- **Unit tests:** small automated tests (Vitest) that check one function at a time, such as
  the form checks or the favour rules, without opening a browser. All 182 run in under a
  second with `npm test`, so they can be run after every change (see "Unit tests (Vitest)").
- **Checked by hand:** the most important tests are also done by hand by George, in a
  normal browser window. The "By hand" column shows which ones.
- **Phone size first:** tests use a phone-sized window (390 × 844) unless they say
  otherwise, because most of our players will be on phones.
- **Front end only:** these tests check what the pages do in the browser. Testing the
  server and the database themselves is not part of this log.

**Key:** ✅ passed · ❌ failed · ⚠️ found a problem somewhere else

---

## Summary

| Page | Date tested | Version tested | Tests | Passed | Problems found |
|---|---|---|---|---|---|
| Registration | 22 November 2026 | `feature/profile`, commit `9d9b81d` | 19 | 19 | None |
| Log in | 27 November 2026 | `main`, commit `3259205` | 12 | 12 | None |
| Forgot password | 27 November 2026 (F3 again on 6 December) | `main`, commit `3259205` (F3: the fix on `deb3835`) | 5 | 5 | None (F3 fixed) |
| Reset password | 27 November 2026 | `main`, commit `3259205` | 5 | 5 | None |
| Navbar | 27 November 2026 | `feature/profile-pictures`, commit `f7fdb03` | 6 | 6 | None |
| Homepage | 27 November 2026 | `feature/profile-pictures`, commit `f7fdb03` | 7 | 7 | None |
| Profile | 27 November 2026 | `feature/profile-pictures`, commit `f7fdb03` | 13 | 13 | None |
| Profile pictures | 27 November 2026 | `feature/profile-pictures`, commit `f7fdb03` | 8 | 8 | None |
| Quiz | 27 November 2026 | `feature/profile-pictures`, commit `f7fdb03` | 22 | 22 | None |
| Re-check on `main` after merging | 29 November 2026 | `main`, commit `57d1fab` | 8 | 8 | None |
| Whole journey with the real server | 6 December 2026 | `main`, commit `deb3835`, plus the chat connection | 15 | 14 | 1 (J3, in the server code) |
| Zeus only, with the real server | 7 December 2026 | `feature/zeus-only`, commit `c88a0b7` (Z16 on `d3906c4`) | 19 | 19 | None (one bug found and fixed while testing, Z16) |
| Chat quiz link, Profile info boxes, reading pages | 9 December 2026 | `main`, commit `4ea842d` (D8, D9, D12, D13 again after the fix, `529b0ee`) | 25 | 25 | 1 found and fixed (D9) |
| Sound effects | 10 December 2026 | `feature/sounds`, commit `f13baaf` | 16 | 16 | None (one found and fixed while building) |
| Tab icon and mouse pointer | 10 December 2026 | `main`, commit `2d3e748` | 9 | 9 | None |
| Finishing touches, Retry and Start again | 10 December 2026 | `main`, commit `9de8011` (T14 again after the fix, `6c4c020`) | 16 | 16 | 1 found and fixed (T14) |
| Browser compatibility (Chrome, Edge, Firefox, Safari) | 14 December 2026 | `main`, commit `988b461` | 10 | 10 | None |
| **Total** | | | **215** | **214** | **3 (J3, now passes: Z18; D9 and T14, fixed the same day)** |

The table above is the browser tests. On top of those there are **217 unit tests** (10 December
2026, `main`, commit `9de8011`), all passing: see "Unit tests (Vitest)" below.

Registration was tested on the branch where all of George's pages are joined together
with Nora's god selection and chat, so everything was tested working together. From
24 November we test `main`, because the Log in pages have now been merged into it.
On 28 November everything was merged into `main`, so the last part of testing (29
November) re-checks the merged pages on `main` itself. Before that, the navbar, the
homepage, the Profile page and the quiz weren't in `main` yet (it still has the old
row of links and an empty Home page), so on 27 November they were tested on
`feature/profile-pictures`, the branch where they sit together with Nora's gods page, the
quiz and profile pictures. On 6 December the whole journey (register, log in, chat with
Zeus, log out) was tested with the real server for the first time. On 7 December the
homepage, Profile and quiz were changed for "Zeus only" and tested again, with the quiz and
Profile now on the real server too (tests Z1-Z19). On 9 December the chat's quiz button, the
Profile's info boxes, the skip link and the new footer and reading pages were tested on `main`
with the real server (tests D1-D25), and Lighthouse was run again on every page. On 10 December
the new sound effects and the sound on/off button were tested with the real server (tests S1-S16),
and then the new tab icon and the stone mouse pointer on `main` (tests C1-C9). Last, the finishing
touches (page titles, the logged-in homepage, the perfect-score laurel, the "page not found" page,
"Did you know?", the floating favour change and the clouds between the Pantheon and the chat) and
the chat's Retry and Start again buttons were tested on `main` with the real server (tests T1-T16).
On 14 December the pages and the whole journey were run again in Safari's engine, Microsoft Edge
and Firefox as well as Chrome (tests B1-B10), with screenshots of every page in a real window of each browser.

---

## Before you start: the pretend server

The backend isn't finished yet, so the pages use a **pretend server** that answers like
the real one would. That means we can test every kind of reply, including the error ones,
by using these special test details:

| Page | Type this | What happens |
|---|---|---|
| Registration | Email `taken@example.com` | Says the email already has an account |
| Registration | Email `offline@example.com` | Acts like the server is down |
| Registration | Any captcha except `2s1` | Says the captcha is wrong |
| Log in | Email `wrong@example.com` | The test script answers "no match" |
| Forgot password | Email `unknown@example.com` | The test script answers "no account with that email" |
| Log in, Forgot password | Email `offline@example.com` | The test script acts like the server is down |
| Reset password | Address ending `?token=expired` | Says the link has expired |
| Reset password | Address ending `?token=offline` | Acts like the server is down |
| Log in (on `feature/profile-pictures`) | Any email and password | Logs in as "Demo Player" |
| Profile | Address ending `?test=offline` / `?test=junk` / `?test=new` | Server down / a broken reply / a brand new player |
| Profile pictures | Saving while the address ends `?test=offline` / `?test=junk` | Server down / a broken reply |
| Quiz | Address ending `?test=offline` / `?test=junk` | Server down / a broken reply |
| Register (on `main` from 28 Nov) | Email `taken@example.com` | The test script answers "not added" |
| Quiz | Hermes's quiz | Starts with both of today's tries used, to show "Come back tomorrow" |
| Quiz | "Reset for demo" (under "Come back tomorrow") | Gives that god's 2 tries back. Only there while the pretend server is on |

Anything else counts as "it worked". **These tests will need doing again once the real
server is connected.**

**From 7 December** the quiz and Profile use the real server, so the Profile and Quiz rows
above (and Hermes's tries and "Reset for demo") only apply to the tests from 27 November.

**Log in and Forgot password (from 23 November):** these two pages are now connected to
the team's server code, so they no longer have a pretend server built in. To test just
the pages, the test script answers in the server's place, with the same kind of reply
the real server sends. Reset password still has its pretend server.

---

## Registration (`/registration`)

**Tested:** 22 November 2026

![The Register form after clicking Register with every box empty: a friendly message under each box](screenshots/reg-errors.jpg)

| ID | What we checked | What we did | What should happen | What happened | Result | By hand |
|---|---|---|---|---|---|---|
| R1 | FE-01: there is a sign-up form. Accessibility: every box has a label | Opened the page | Email, Username, Date of birth, Password, Confirm password, Captcha and the Terms tick box, each with its own label. Passwords hidden | All 7 there, all labelled, passwords hidden as dots, date box opens a date picker | ✅ | |
| R2 | FE-03: clear message when sign-up fails | Clicked Register with everything empty | A message under every box, "Please fix the problems shown above", and the cursor jumps to the first problem | All 7 messages shown (for example "Please enter your email."), cursor moved to Email | ✅ | ✅ 22 Nov |
| R3 | FE-03: email check | Typed `hermes.example.com` (no @) | "That doesn't look like an email..." | Exactly that | ✅ | |
| R4 | FE-03: username rules | Tried `Zeus King` (has a space) and `Ze` (too short) | "Use only letters, numbers and _" and "needs 3 to 20 characters" | Both messages shown | ✅ | |
| R5 | FE-03: password rules | Tried passwords that were too short, had no capital, no small letter, no symbol | A different message for each one | "at least 8 characters", "Add at least one capital letter", "...small letter", "...symbol" | ✅ | |
| R6 | FE-03: passwords match | Typed two different passwords | "The passwords don't match." | Exactly that | ✅ | |
| R7 | FE-34: minimum age 13 (team decision) | Tried a date next year, a date in 1899, someone who is 12, and someone who turns 13 today | Future date, very old date and age 12 are stopped. Age 13 is allowed | "That date is in the future", "Please check the year you were born", "Sorry, you need to be 13 or older to join The Descent." Age 13 was accepted | ✅ | |
| R8 | FE-35: terms must be ticked | Left the Terms box empty | "Please tick the box to agree before you register." | Exactly that | ✅ | |
| R9 | Registration flowchart, FE-35: wrong captcha | Typed the captcha `abc` | "That code isn't right", cursor goes back to the captcha box | Both happened | ✅ | |
| R10 | Registration flowchart: email already used | Used `taken@example.com` | "That email already has an account. Try logging in instead." | Exactly that | ✅ | ✅ 22 Nov |
| R11 | NFR-06: server down | Used `offline@example.com` | A friendly message, never a blank page, and the form keeps what you typed | "We can't reach the server right now..." and nothing was lost | ✅ | ✅ 22 Nov |
| R12 | NFR-09: button feedback while sending | Clicked Register and looked at the button straight away | The button says "Registering..." and can't be clicked twice | Both true | ✅ | |
| R13 | Registration flowchart + FE-06: success | Filled everything in correctly | The clouds open, "Welcome, Hermes_1!", then the gods page, and the navbar shows you're logged in | All of that. The gods page opened 4.1 seconds after clicking (1 second for the server, 3 for the clouds) | ✅ | ✅ 22 Nov |
| R14 | NFR-14: passwords never saved in the browser | Looked in the browser's storage after signing up | Empty | Completely empty | ✅ | |
| R15 | NFR-03: works with just a keyboard | Used only Tab, Space and Enter | Tab visits every box in order, Space ticks the Terms box | Email → Username → Date of birth → Password → Confirm → Captcha → Terms → Register. Space ticks the box | ✅ | ✅ 22 Nov |
| R16 | NFR-03: you can see where you are | Tabbed into a box | A clear outline around it | A thick 3px outline | ✅ | |
| R17 | NFR-01: phones to big screens | Checked at 360, 768, 1440 and 1920 pixels wide | No sideways scrolling | None at any size | ✅ | |
| R18 | NFR-04: "reduce motion" | Turned on "reduce motion" and signed up | No cloud animation, and the next page comes sooner | The clouds just disappear, and the gods page opened 2 seconds after clicking instead of 4 | ✅ | ✅ 22 Nov |
| R19 | Getting around | Clicked "Already have an account? Log in" | Goes to Log in | It did | ✅ | |

**A note on R13 and R15:** both failed the first time we ran them. Neither was a bug in
the page: the test didn't wait long enough for the clouds to finish (R13), and in Chrome,
Tab moves through the day, month and year parts of a date box before leaving it (R15).
We fixed the tests, ran everything again and all 19 passed.

---

## Log in (`/login`)

**Tested:** 27 November 2026

![The Log in form after clicking Log in with both boxes empty: a message under each box](screenshots/login-errors.jpg)

| ID | What we checked | What we did | What should happen | What happened | Result | By hand |
|---|---|---|---|---|---|---|
| L1 | FE-02: there is a log in form | Opened the page | Email and Password boxes with labels, password hidden | As expected | ✅ | |
| L2 | FE-03: clear message when log in fails | Clicked Log in with both boxes empty | A message under each box, cursor on Email | "Please enter your email." and "Please enter your password.", cursor moved to Email | ✅ | ✅ 27 Nov |
| L3 | FE-03: email check | Typed `zeus.example.com` | "That doesn't look like an email..." | Exactly that | ✅ | |
| L4 | Login flowchart: wrong details | Used `wrong@example.com` | "That email or password isn't right." It doesn't say which one, so nobody can use it to find out who has an account | Exactly that | ✅ | |
| L5 | NFR-09: button feedback | Looked at the button while logging in | "Logging in..." and can't be clicked twice | Both true | ✅ | |
| L6 | NFR-06: server down | Used `offline@example.com` | Friendly message, no blank page, the form keeps what you typed | "We can't reach the server right now..." and the email was still there | ✅ | ✅ 27 Nov |
| L7 | Login flowchart: success. NFR-03: Enter works | Typed the details and pressed Enter instead of clicking | The clouds open with a welcome message. (Moving on to the gods page comes with the navbar update, which isn't in `main` yet) | The clouds opened and "Welcome back!" appeared | ✅ | |
| L8 | NFR-14: passwords never saved in the browser | Looked in the browser's storage after logging in | Empty | Completely empty | ✅ | |
| L9 | NFR-10: what people type is shown as plain text only | Logged in as `<b>zeus</b>@example.com` (code hidden in the email) | Nothing on the page turns into real page code | Nothing went bold, the welcome just said "Welcome back!" | ✅ | |
| L10 | Getting around | Clicked "Forgot your password?" and "Create an account" | They go to Forgot password and Register | Both did | ✅ | ✅ 27 Nov |
| L11 | Easy to tap on a phone | Measured the "Forgot your password?" link | At least 24 pixels tall | 31 pixels | ✅ | |
| L12 | NFR-01: phones to big screens | Checked at 360, 768, 1440 and 1920 pixels wide | No sideways scrolling | None at any size | ✅ | |

---

## Forgot password (`/forgot-password`)

**Tested:** 27 November 2026

![The message you get after asking for a reset link](screenshots/forgot-sent.jpg)

| ID | What we checked | What we did | What should happen | What happened | Result | By hand |
|---|---|---|---|---|---|---|
| F1 | FE-33: empty email | Clicked "Send reset link" with nothing typed | "Please enter your email.", cursor on Email | Exactly that | ✅ | ✅ 27 Nov |
| F2 | FE-33: email check | Typed `nope` | "That doesn't look like an email..." | Exactly that | ✅ | |
| F3 | Privacy, FE-33: it can't be used to find out who has an account | Asked for a link for an email that has an account and for one that doesn't, with the real server (6 December) | The same reply both times | "If ... has an account, we've sent it a link to choose a new password..." both times | ✅ | |
| F4 | NFR-06, FE-33: server down | Used `offline@example.com` | Friendly message | "We can't reach the server right now..." | ✅ | |
| F5 | FE-33: getting around | Clicked "Back to log in" | Goes to Log in | It did | ✅ | |

**About F3:** this passed before the page was connected to the server code on
23 November, then failed on 27 November: the page showed "Something went wrong" when the
email had no account, so it could be used to find out who has one. Fixed on 6 December:
the page now shows the "If ... has an account" message whenever the server answers, and
"Something went wrong" only when the reply makes no sense. Tested again on 6 December with
the real server (both emails got the same message), with the server stopped ("We can't
reach the server right now...") and with a nonsense reply ("Something went wrong").

---

## Reset password (`/reset-password`, the page the email link opens)

**Tested:** 27 November 2026 (still uses its pretend server)

| ID | What we checked | What we did | What should happen | What happened | Result | By hand |
|---|---|---|---|---|---|---|
| P1 | FE-33: broken link | Opened the page without the code from the email | A message saying the link isn't complete, with a link to ask for a new one | "This link has expired or isn't complete. Ask for a new one", and the link goes to Forgot password | ✅ | |
| P2 | FE-33: password rules | Tried empty boxes, a password with no capital, and two different passwords | The same rules and messages as Register | "Please choose a password.", "Add at least one capital letter (A-Z).", "The passwords don't match." | ✅ | ✅ 27 Nov |
| P3 | FE-33: success | Typed a good password twice | "Saving..." on the button, then "Your password has been changed" with a Log in link | All of that | ✅ | ✅ 27 Nov |
| P4 | FE-33: old link | Used `?token=expired` | The "expired" message with a link to ask for a new one | Exactly that | ✅ | |
| P5 | NFR-06, FE-33: server down | Used `?token=offline` | Friendly message | "We can't reach the server right now..." | ✅ | |

---

## Navbar (on every page)

**Tested:** 27 November 2026

![The navbar at 360 pixels wide while logged in: logo, Gods, your profile picture and Log out on one line](screenshots/nav-360.jpg)

| ID | What we checked | What we did | What should happen | What happened | Result | By hand |
|---|---|---|---|---|---|---|
| N1 | NFR-08: the same navigation on every page (logged out) | Opened Log in while logged out | "The Descent" (home), "Log in" and "Register", with the page you're on marked | All three, and "Log in" marked as the page you're on | ✅ | |
| N2 | Logged-in pages are locked | While logged out, typed the addresses of the gods page, a chat, a quiz and the profile | Each one sends you to Log in | All four did | ✅ | ✅ 27 Nov |
| N3 | FE-04, FE-11, FE-31: logged-in links | Logged in and tried each link | "The Descent" and "Gods" go to the gods page, your profile picture goes to Profile, and there's a "Log out" button | All there and going to the right places | ✅ | |
| N4 | NFR-01: fits on small phones | Logged in, checked at 360 and 1920 wide | Everything on one line, no menu button needed | One line at both sizes. The gods page didn't scroll sideways at 360 either | ✅ | |
| N5 | NFR-03: keyboard | Pressed Tab from the top of a logged-in page | The Descent → Gods → Profile → Log out, each with a clear outline | Exactly that order, each with a 3-pixel dark outline | ✅ | ✅ 27 Nov |
| N6 | FE-04: log out | Clicked "Log out" | Back to the homepage, the navbar shows Log in and Register again, and the gods page is locked again | All of that | ✅ | ✅ 27 Nov |

---

## Homepage (`/`)

**Tested:** 27 November 2026

**Changed on 7 December:** parts of this page changed for "Zeus only". See "Zeus only, with the real server" (Z1-Z19).

![The top of the homepage on a phone](screenshots/home-top.jpg)

| ID | What we checked | What we did | What should happen | What happened | Result | By hand |
|---|---|---|---|---|---|---|
| H1 | FE-05, FE-37: an opening screen when the website loads | Opened the website | "The Descent" title and all the sections | Title plus "Meet the gods", "What you can do", "For parents and carers" and "Begin your descent" | ✅ | |
| H2 | FE-37: the Explore button | Clicked "Explore ↓" | Scrolls down to "Meet the gods" | Scrolled smoothly until "Meet the gods" was right at the top | ✅ | ✅ 27 Nov |
| H3 | FE-37: sign-up and log-in buttons | Clicked "Sign up free", "Create your free account" and "Log in" | The first two go to Register, the last to Log in | All correct | ✅ | ✅ 27 Nov |
| H4 | Accessibility: pictures described for screen readers | Checked every picture | Every picture has a description, or is marked as decoration | All 14 done: the 3 god pictures are described (for example "Zeus holding lightning bolts, with an eagle on his shoulder"), the other 11 are decoration. 13 only load when you scroll to them, so the page opens faster | ✅ | |
| H5 | NFR-01: phones to big screens | Checked at 360, 768, 1440 and 1920 wide | No sideways scrolling | None | ✅ | |
| H6 | NFR-04: "reduce motion" | Turned on "reduce motion" and clicked "Explore ↓" | Jumps straight to "Meet the gods" instead of scrolling smoothly | It jumped (without the setting, it scrolls smoothly) | ✅ | ✅ 27 Nov |
| H7 | NFR-03: keyboard | Pressed Tab from the top | The Descent → Log in → Register → Explore ↓ → Sign up free | Exactly that order | ✅ | |

---

## Profile (`/profile`)

**Tested:** 27 November 2026

**Changed on 7 December:** parts of this page changed for "Zeus only". See "Zeus only, with the real server" (Z1-Z19).

![The top of the Profile page on a phone: your picture, Change picture and the gods](screenshots/profile-top.jpg)

The pretend server starts every player with the same example gods (Zeus 64, Athena 50,
Hermes 45, Ares 0, Kronos 20, Gaia 90) and four gifts, and it's shared with the quiz, so
quiz results show up on Profile.

| ID | What we checked | What we did | What should happen | What happened | Result | By hand |
|---|---|---|---|---|---|---|
| PR1 | FE-31: a profile page for logged-in players | Logged in and clicked your picture in the navbar | "Loading your profile..." for a moment, then "Hello, Demo Player!" | Exactly that | ✅ | ✅ 27 Nov |
| PR2 | The gods in their groups | Looked at the gods | All 18 gods in Olympians, Titans and Primordials | 18 gods in those 3 groups | ✅ | |
| PR3 | FE-32: relationship with each god. Gifts flowchart: 0 means angry | Looked at the example levels | 67-100 "Likes you", 34-66 "Neutral", 1-33 "Dislikes you", 0 "Angry: won't talk to you", no level "Not met yet" | Gaia "Likes you (90 / 100)", Zeus "Neutral (64 / 100)", Kronos "Dislikes you (20 / 100)", Ares "Angry: won't talk to you (0 / 100)", Poseidon "Not met yet" | ✅ | ✅ 27 Nov |
| PR4 | FE-53: gifts on the profile (ERD) | Looked at the Gifts section | Each gift with its picture, name and group | Worn Copper Coin (Coins), Faded Papyrus Note (Scrolls), Smooth River Pebble (Stones) and Frankincense Resin Bundle (Incense), all with their pictures | ✅ | |
| PR5 | No Chat buttons on the profile (George's decision) | Looked at every god | No Chat buttons. You choose who to chat with on the gods page | None | ✅ | |
| PR6 | A brand new player | Used `?test=new` | "You haven't met any gods yet" with a "Choose a god" link, "No gifts yet.", and the owl picture | All shown, and "Choose a god" goes to the gods page | ✅ | |
| PR7 | NFR-06: server down | Used `?test=offline`, then clicked "Try again" | Friendly message and a Try again button that really asks again | "We can't reach the server right now...", and Try again showed "Loading..." and asked again | ✅ | |
| PR8 | NFR-12: the server sends back something broken | Used `?test=junk` | A message, not a crash | "Something went wrong loading your profile. Please try again." | ✅ | |
| PR9 | NFR-01: phones to big screens | Checked at 360, 768, 1440 and 1920 wide | No sideways scrolling. One column of gods on phones, two on big screens | No sideways scrolling, one column at 360 and 768, two at 1440 and 1920 | ✅ | |
| PR10 | NFR-02: readable in dark mode | Turned on dark mode | All headings stay dark on the cream card | All headings dark | ✅ | |
| PR11 | FE-04: log out from the profile | Clicked the Log out button at the bottom | Back to the homepage, logged out | It did | ✅ | ✅ 27 Nov |
| PR12 | NFR-03: keyboard | Tabbed from the navbar into the page | Nothing to get stuck on, everything can be reached | After the navbar: "Change picture", then the page's Log out button | ✅ | |
| PR13 | FE-47: quiz results show on Profile | Got 4 out of 4 in Zeus's quiz, then opened Profile | Zeus's new favour and the gift he gave are on Profile | Zeus "Likes you (84 / 100)" and the Gilded Laurel Wreath in the gifts | ✅ | |

---

## Profile pictures (on the Profile page)

**Tested:** 27 November 2026

![Choosing a new picture on a phone: six pictures, Phoenix picked with a tick and a thick outline](screenshots/profile-picker.jpg)

| ID | What we checked | What we did | What should happen | What happened | Result | By hand |
|---|---|---|---|---|---|---|
| PP1 | FE-52: new players start with the owl | Opened Profile as a new player | The owl on Profile and in the navbar, described for screen readers | "Your profile picture: Owl" on Profile, the owl in the navbar | ✅ | |
| PP2 | FE-52: opening and closing the picker | Clicked "Change picture", then Cancel; opened it again and pressed Escape | "Choose your picture" with the 6 pictures named; Cancel and Escape close it without changing anything, and the focus goes back to "Change picture" | Owl, Pegasus, Cerberus pup, Dolphin, Hero helmet, Phoenix; both closed it, nothing changed, focus back on "Change picture" | ✅ | ✅ 27 Nov |
| PP3 | FE-52: saving a new picture | Picked Phoenix and clicked "Save picture" | "Saving...", then "Picture changed to Phoenix." and the new picture on Profile | Exactly that | ✅ | ✅ 27 Nov |
| PP4 | FE-52: the navbar shows it too | Looked at the navbar after saving, then logged out and in again | The navbar picture changes straight away and is still there after logging in again | Phoenix in the navbar, and still Phoenix after logging in again | ✅ | ✅ 27 Nov |
| PP5 | NFR-03, FE-52: keyboard, and not just colour | Opened the picker and used the arrow keys | The arrow keys move between pictures; the picked one has a tick and a thick outline | The focus started on the current picture and moved with the arrows; the picked one showed "✓" and a dark outline | ✅ | ✅ 27 Nov |
| PP6 | NFR-06, FE-52: server down while saving | Saved with `?test=offline` | A friendly message, and the picker stays open to try again | "We can't reach the server right now...", picker still open | ✅ | |
| PP7 | NFR-12, FE-52: a broken reply while saving | Saved with `?test=junk` | A message, not a crash | "We couldn't save your picture. Please try again.", picker still open | ✅ | |
| PP8 | NFR-01, FE-52: phones to big screens | Opened the picker at 360 and 1440 wide | 3 pictures across on phones, 6 on big screens, no sideways scrolling | Exactly that | ✅ | |

---

## Quiz (`/quiz/<god>`)

**Tested:** 27 November 2026

**Changed on 7 December:** parts of this page changed for "Zeus only". See "Zeus only, with the real server" (Z1-Z19).

![A quiz on a phone: Kronos's favour bar, question 1 of 4 and an answer picked](screenshots/quiz-phone.jpg)

The pretend server starts with the same example gods as Profile (for example Zeus 64,
Ares 0), and Hermes has already used both of today's tries. Each quiz has 4 questions with
3 answers. A right answer gives +5 favour and a wrong one -3, always between 0 and 100.
3 or more right earns a gift from that god's gift group, and each god can be quizzed twice a
day.

| ID | What we checked | What we did | What should happen | What happened | Result | By hand |
|---|---|---|---|---|---|---|
| Q1 | FE-47, FE-07: getting to a quiz | Clicked "Quiz" on Zeus's card on the gods page | Zeus's quiz opens | It opened at `/quiz/zeus` | ✅ | |
| Q2 | FE-47: every god has a quiz | Opened the quiz of each of the 18 gods | A quiz for every one, never "There's no quiz for ... yet" | All 18 have a quiz | ✅ | |
| Q3 | FE-47: the start screen | Looked at Zeus's start screen | The god's picture, their favour as a word, a bar and a number, what the quiz is, and today's tries | Zeus's picture, "Neutral 64 / 100", "How well do you know Zeus? Answer 4 questions to find out. Get 3 or more right to earn a gift!" and "Tries left today: 2 of 2" | ✅ | |
| Q4 | FE-47: an angry god can still be quizzed | Opened Ares's quiz (favour 0) | A warning that he's angry, and the quiz still works | "Ares is angry with you right now. Do well in the quiz to win back Ares's favour." and the quiz started | ✅ | ✅ 27 Nov |
| Q5 | FE-47: checking without picking an answer | Clicked "Check answer" with nothing picked | A message asking for an answer | "Pick an answer first." | ✅ | |
| Q6 | FE-47, FE-48: a right answer | Picked the right answer and clicked "Check answer" | "Checking...", then "Correct!", +5 favour, the right answer marked in words, a fact, and the bar moves | "Correct! +5 favour. Zeus now likes you!", "✓ Right answer", a "Did you know?" fact, and the bar went from 64 to 69 | ✅ | ✅ 27 Nov |
| Q7 | FE-47, FE-48: a wrong answer | Picked a wrong answer | "Not quite.", -3 favour, your answer and the right one both marked in words | "Not quite. -3 favour. Zeus doesn't like you as much now.", "✗ Your answer" and "✓ Right answer" | ✅ | ✅ 27 Nov |
| Q8 | FE-48: favour never goes below 0 | Answered wrong in Ares's quiz at 0, then right | It stays at 0 and says so; a right answer then lifts it | "Ares's favour can't go any lower.", then "Correct! +5 favour. Ares isn't angry with you any more." | ✅ | |
| Q9 | FE-47: the results | Finished Zeus's quiz with 3 out of 4 | The score, a short line, and how the favour changed | "You got 3 out of 4!", "Great work! Zeus is pleased with you." and "Zeus's favour went from 64 to 76." | ✅ | |
| Q10 | FE-49: a gift for 3 or more right | Same quiz | A gift from the god's gift group, with its picture | "Zeus gave you a gift: Gilded Laurel Wreath! You'll find it on your Profile." with the picture (Zeus gives Gold gifts) | ✅ | ✅ 27 Nov |
| Q11 | FE-49: no gift for fewer than 3 | Got 1 out of 4 | It says how to earn one | "Get 3 or more right to earn a gift from Zeus." | ✅ | |
| Q12 | FE-49: every gift already owned | Won Zeus's quiz until all three of his gifts were owned | No duplicate gift, and it says so | Two more gifts, then "Zeus is pleased, but you already have every gift Zeus can give." | ✅ | |
| Q13 | Two tries a day | Took Zeus's quiz twice, then opened it again | "1 more try", then "last try", then "Come back tomorrow" | "You have 1 more try at Zeus's quiz today.", "That was your last try for today. Come back tomorrow!", then the "Come back tomorrow" screen | ✅ | |
| Q14 | "Come back tomorrow" and the demo reset | Opened Hermes's quiz, then clicked "Reset for demo" | The "Come back tomorrow" screen, and the reset gives 2 tries back | "Come back tomorrow" straight away; after the reset "Tries left today: 2 of 2", with the focus on "Start quiz" | ✅ | ✅ 27 Nov |
| Q15 | NFR-06, FE-47: server down at the start | Opened Athena's quiz with `?test=offline` and clicked Start | A friendly message, and no try used up | "We couldn't load Athena's favour right now.", then "Starting..." and "We can't reach the server right now..."; afterwards she still had both tries | ✅ | |
| Q16 | NFR-06, FE-47: server down during the quiz | Checked an answer, and later added up the score, with `?test=offline` | A friendly message, nothing lost, and trying again works | "We can't reach the server right now..." both times; the picked answer stayed picked, and both worked when tried again | ✅ | |
| Q17 | NFR-12, FE-47: a broken reply | Checked an answer with `?test=junk` | A message, not a crash | "Something went wrong checking your answer. Please try again." | ✅ | |
| Q18 | NFR-03, FE-47: keyboard only | Took Hyperion's whole quiz without the mouse | Tab, the arrow keys (or Space), and Enter are enough, and the focus follows | One Tab to "Start quiz"; Enter moved the focus to "Question 1 of 4"; arrows/Space picked, Enter checked and moved the focus to "Next question"; the results heading got the focus at the end | ✅ | ✅ 27 Nov |
| Q19 | NFR-04, FE-47: "reduce motion" | Checked the page's styles with and without "reduce motion" | The favour bar slides normally, but jumps when "reduce motion" is on | Normally it slides over 0.4 seconds; with "reduce motion" the slide is switched off | ✅ | ✅ 27 Nov |
| Q20 | NFR-01, FE-47: phones to big screens | Checked a question at 360, 768, 1440 and 1920 wide | No sideways scrolling, big answer boxes on phones | None at any size | ✅ | |
| Q21 | NFR-02, FE-47: contrast | Measured the quiz colours on the navy card | At least 4.5 to 1 | Text 7.8, gold headings 5.5, warnings 5.3, "Right answer" green 5.9, button text 8.7 | ✅ | |
| Q22 | FE-47: going back and forth between quizzes | Answered a question in Zeus's quiz, moved to Rhea's, then pressed the browser's Back button | Each god starts fresh, nothing carried over | Rhea's start screen, then a fresh Zeus start screen (this was a bug found and fixed while building) | ✅ | |

![After a right answer: the answer marked "✓ Right answer", +5 favour and a "Did you know?" fact](screenshots/quiz-right.jpg)

![The results: 3 out of 4, the favour change and the gift Zeus gave](screenshots/quiz-results.jpg)

---

## Re-check on `main` after merging (29 November)

**Tested:** 29 November 2026, on `main`, commit `57d1fab`

When everything was merged into `main` on 28 November, Log in and Register were joined with
Alex's server code, and profile pictures started being saved as numbers (0 owl ... 5 phoenix)
to match the database. These tests check those changes on `main` itself. The server can't
run on our test Mac (port 5000 is taken by the Mac's AirPlay Receiver), so for Log in and
Register the test script answers with the same replies Alex's routes send.

| ID | What we checked | What we did | What should happen | What happened | Result | By hand |
|---|---|---|---|---|---|---|
| M1 | Register works with Alex's server code | Filled in the form with the right captcha | The clouds open with a welcome, then the gods page; the server gets what it expects | "Welcome, Demo_Player!", then the gods page; the server was sent username, pass, email, dob and date | ✅ | |
| M2 | Wrong captcha | Typed a wrong captcha | "That code isn't right." | Exactly that | ✅ | |
| M3 | Email already used | Used `taken@example.com` | "That email already has an account." | Exactly that | ✅ | |
| M4 | Log in works with Alex's server code | Logged in with the right details | "Welcome back!", then the gods page | Exactly that | ✅ | |
| M5 | Wrong details | Used `wrong@example.com` | "That email or password isn't right." | Exactly that | ✅ | |
| M6 | NFR-06: server down on Log in | Used `offline@example.com` | "We can't reach the server right now..." | Exactly that | ✅ | |
| M7 | FE-52: profile pictures saved as numbers | Saved the hero helmet, logged out and in again | The saved number comes back as the same picture | The hero helmet came back in the navbar | ✅ | |
| M8 | The new navbar replaced the old row of links | Looked at the top of the page on `main` | The navbar, no old "Home / Chat / Registration / Login" links | Only the navbar | ✅ | |

---

## Whole journey with the real server (6 December)

**Tested:** 6 December 2026, on `main`, commit `deb3835`, plus the chat connection
(`feature/chat-connection-v2`)

![Chatting with Zeus through the real server on a 360-pixel phone](screenshots/chat-real-server.jpg)

For the first time, these tests use the real Express server and database instead of
pretend replies. To get around the AirPlay problem, the server ran on port 5001 on our test
Mac. One test player was made through the Register page. The tests ran in two rounds:

- **Round 1 (J1-J4):** the server code exactly as it is on `main`.
- **Round 2 (J5-J15):** with the two small login changes we asked Alex for, tried on our
  test Mac only (log in sends back the player's userID, username and picture). For J6-J15 the
  test player was also given the starting favour of 50 with every god (BE-07), which new
  players don't get yet. Both changes were undone after testing.

| ID | What we checked | What we did | What should happen | What happened | Result | By hand |
|---|---|---|---|---|---|---|
| J1 | FE-01: register with the real server | Filled in the form and typed the captcha shown | The account is saved, "Welcome, JourneyTest!", then the gods page | Exactly that; the player is in the database | ✅ | |
| J2 | FE-03: unknown email | Logged in with an email that has no account | "That email or password isn't right." | Exactly that | ✅ | |
| J3 | FE-03: wrong password | Logged in with the test player's email and a wrong password | Refused | **Logged in** ("Welcome back!"), because the server code on `main` only checks the email | ❌ | |
| J4 | The chat without a player ID | Opened Zeus's chat after logging in (round 1: `main` doesn't send the userID yet) | A clear message, no failed messages | "We couldn't find your account details, so Zeus can't reply yet...", Send turned off | ✅ | |
| J5 | A brand-new player | Chatted as the new test player before they had any favour | The page copes with the server's error | The server answered with an error (no favour for this player), the page said "Zeus couldn't hear you just now..." and the favour panel "Couldn't load it" | ⚠️ | |
| J6 | FE-14, FE-15, FE-16, FE-17: chat with Zeus | Sent "Hello Zeus" and "What are your powers?" | Zeus's replies appear under each message | Both replies appeared, in order | ✅ | |
| J7 | FE-20: waiting for a reply | Watched the page straight after Send | "Sending..." on the button and "…" from Zeus | Both showed until the reply came | ✅ | |
| J8 | Conversations carry on | Asked "Who is your father?", then answered "yes" | Zeus carries on about Kronos | He told the story of the Kronia festival; the page had sent back Nick's `awaitingFatherConfirm` state | ✅ | |
| J9 | FE-28: favour from the database | Looked at the Divine Favour panel | The test player's favour with Zeus (50) | "50%", "Neutral" | ✅ | |
| J10 | FE-44: coming back to a god | Left Zeus's chat and opened it again | The earlier messages are still there | "Your last messages with Zeus" and the earlier messages | ✅ | |
| J11 | FE-21: empty and long messages | Typed only spaces; checked the box's limit | Nothing sent; no more than 200 characters | Nothing sent; the box stops at 200 | ✅ | |
| J12 | Gods without conversations yet | Sent "Hello Athena" on Athena's chat | A clear reply | "This god is not available for conversation yet." | ✅ | |
| J13 | An address with no god | Opened `/chat/hades` | A clear message | "We couldn't find that god. Go back and choose one from the Gods page." | ✅ | |
| J14 | NFR-06: server stopped | Stopped the server, then sent a message | A friendly message, no blank screen | "Zeus couldn't hear you just now. Please try again in a moment." | ✅ | |
| J15 | NFR-01, FE-04: phone size and log out | Chat at 360 pixels wide; then Log out and opened the chat address again | No sideways scrolling; logged out, sent to Log in | Page exactly 360 wide; Log out went to the homepage, the chat address went to Log in | ✅ | |

**About J3 and J5:** both are in the server code, not the pages, and were passed to Alex
(log in needs to check the password and send back the player; new players need a favour
with every god). With Alex's login change tried in round 2, the wrong password was refused.
With both changes, the chat works from start to finish (J6-J15).

---

## Zeus only, with the real server (7 December)

**Tested:** 7 December 2026, on `feature/zeus-only`, commit `c88a0b7` (Z16 again on `d3906c4`
after its fix), with the real server from `main` (`4ea9b82`)

![Meet Zeus on the homepage, on a phone](screenshots/home-meet-zeus.jpg)

The team decided that Zeus is the one god you chat with: only Zeus has favour, gifts are for
Zeus, and the other 17 gods keep their quizzes, which earn gifts to offer him. The homepage,
Profile and quiz were changed to match, and **the quiz and Profile now use the real server and
database instead of the pretend server**, so they show the same numbers as the chat. Things the
server can't save yet (the quiz changing Zeus's favour, 2 tries a day, best quiz scores, which
gods you've met) are switched off until it can.

The server ran on port 5001 on our test Mac (the AirPlay problem). A new test player was made
through the Register page. Z6, Z8 and Z14 need replies the database can't give a new player
(other favour levels, met gods, every gift already owned), so for those the test script
answered in the server's place.

| ID | What we checked | What we did | What should happen | What happened | Result | By hand |
|---|---|---|---|---|---|---|
| Z1 | FE-05, FE-37: the homepage says you chat with Zeus | Opened the homepage | Zeus is the one you chat with, nothing says you can chat with every god | "Chat with Zeus, king of the gods.", sections Meet Zeus, The world of the myths, What you can do, Can you answer this?, For parents and carers, Begin your descent. None of the old wording ("Pick a god", "Who will you visit first?", "Travel between worlds") is left | ✅ | |
| Z2 | The Explore button | Clicked "Explore ↓" | Goes to "Meet Zeus" | "Meet Zeus" right at the top of the screen | ✅ | |
| Z3 | FE-37: meet Zeus and the feature cards | Looked at the section and the cards | Zeus described for screen readers, the mood pictures as decoration (their names are written under them), cards that match the game | Zeus: "Zeus standing on a cloud, holding out an open hand as he explains something", the other 7 pictures decoration. Cards: Talk to Zeus, Earn gifts, Win Zeus's favour, Take 18 quizzes, Choose your companion, Meet the other gods | ✅ | |
| Z4 | NFR-01, NFR-04: homepage sizes and "reduce motion" | Checked at 360, 768, 1440 and 1920 wide; turned on "reduce motion" | No sideways scrolling; no smooth scrolling with "reduce motion" | None at any size; scrolling switched to instant | ✅ | |
| Z5 | FE-32: Zeus's card on the Profile, from the database | Opened Profile as the new player | Zeus's picture, his mood, his favour from the database (50 for a new player) | "Zeus, King of the gods, Neutral, 50 / 100" and the neutral pose. This also shows the old J5 problem is fixed: new players now get their favour | ✅ | |
| Z6 | FE-43: Zeus's pose follows his mood | Test script answered with Zeus at 80, 20 and 0 | The matching pose and words each time | 80: "Likes you", happy pose; 20: "Dislikes you", annoyed pose; 0: "Angry: won't talk to you", angry pose | ✅ | |
| Z7 | FE-32: the other gods on the Profile | Looked at "The other gods" | 17 gods (not Zeus), no favour bars, and no "met" words while the server doesn't send them | 17 gods, Zeus not in the list, no bars, no met words. "No gifts yet." for the new player | ✅ | |
| Z8 | FE-32: "Met" once the server sends it | Test script added Athena and Kronos (as godID 9) to the reply | "Met in Zeus's chat" for those two, "Not met yet" (greyed picture) for the rest | Athena and Kronos "Met in Zeus's chat", Ares "Not met yet" with a grey picture | ✅ | |
| Z9 | FE-48: Zeus's quiz uses the real favour | Opened Zeus's quiz | His favour from the database, what the quiz is, no tries line | "Zeus's favour: Neutral 50 / 100", "Get 3 or more right to earn a gift you can offer to him!" | ✅ | |
| Z10 | FE-47: another god's quiz | Opened Athena's quiz | No favour bar, and the gift is for Zeus | No bar, "Get 3 or more right to earn a gift you can offer to Zeus!" | ✅ | |
| Z11 | FE-47: marking answers | Clicked "Check answer" with nothing picked, then a right and a wrong answer | A hint, then "Correct!" / "Not quite." with the answers marked in words and a fact | "Pick an answer first.", "Correct!" with a "Did you know?" fact, "Not quite." with "✓ Right answer" and "✗ Your answer" | ✅ | |
| Z12 | FE-49: a gift for 3 or more right, saved on the server | Got 4 out of 4 in Zeus's quiz, then opened Profile | A gift from Zeus's group, saved in the database and on the Profile | "You earned a gift: Gilded Laurel Wreath!", and Profile listed it (with a Hermes gift from Z15) after loading it from the server | ✅ | |
| Z13 | FE-49: no gift for fewer than 3 | Got 1 out of 4 in Athena's quiz | It says how to earn one, nothing saved | "Get 3 or more right to earn a gift to offer Zeus." | ✅ | |
| Z14 | FE-49: every gift already owned | Test script said the player owns all three of Ares's gifts, then got 4 out of 4 | No duplicate, and it says so | "Well done, but you already have every gift this quiz can give." | ✅ | |
| Z15 | NFR-06, FE-49: server down while saving the gift | Blocked the save, clicked "See my score", then unblocked and clicked again | A friendly message, still on the last question; trying again saves it | "We can't reach the server right now...", still on "Question 4 of 4"; the second click saved "Mint-Condition Gold Sovereign" | ✅ | |
| Z16 | NFR-03, FE-47: quiz by keyboard only | Took Poseidon's (4 right) and Themis's (1 right) quizzes without the mouse | The focus follows: Start, the question, Next, and the score at the end | Start quiz → Question 1 of 4 → Next question (×3) → See my score → "You got 4 out of 4!" / "You got 1 out of 4!". The first run found the focus lost at the end; fixed in `d3906c4` and passed | ✅ | |
| Z17 | NFR-01: Profile and quiz sizes | Checked both at 360, 768, 1440 and 1920 wide | No sideways scrolling | None | ✅ | |
| Z18 | J3 again: wrong password | Logged in with a real player's email and a wrong password | Refused | "That email or password isn't right. Check them and try again." (Nick's server now checks the password) | ✅ | |
| Z19 | FE-32: the same favour everywhere | Compared Zeus's favour on the quiz and the Profile | The same number from the database | 50 / 100 on both (the old J9 problem, where the quiz showed 64, is gone) | ✅ | |

![Zeus's card on the Profile, from the database](screenshots/profile-zeus-card.jpg)

![Zeus's quiz with the real server: favour from the database and a gift saved on the Profile](screenshots/quiz-real-server.jpg)

---

## Chat quiz link, Profile info boxes and the reading pages (9 December)

**Tested:** 9 December 2026, on `main`, commit `4ea842d`, with the real server and database
(port 5001 on our test Mac, the AirPlay problem). The player was a test player made through
the Register page.

![Zeus's "Start Kronos's quiz" button in the chat, on a phone](screenshots/chat-quiz-button.jpg)

Three things were added on 9 December:

- **The chat's quiz link (PR #70):** when you ask Zeus for a quiz, he asks which god, and a
  "Start <god>'s quiz →" button under his reply opens that god's quiz. "Back to Zeus's Chat" brings
  you back with the whole conversation still there.
- **Info boxes on the Profile (PR #72):** hover over a god (or Tab to it, or tap it) to see who
  they are and their symbols. Hover over a gift to see what it is, what offering it does to Zeus's
  favour, and how you got it. The same PR added a "Skip to main content" link.
- **The reading pages (PR #76):** a footer on every page, an About page, a Privacy Policy, Terms
  of Use (now linked from the Register checkbox) and a "Page not found" screen.

| ID | What we checked | What we did | What should happen | What happened | Result | By hand |
|---|---|---|---|---|---|---|
| D1 | FE-50: asking Zeus for a quiz | Typed "quiz me" in Zeus's chat | Zeus asks which group of gods | "...Choose between the Primordials, Titans or gods of Olympus." | ✅ | |
| D2 | FE-50: picking a group | Typed "titans" | Zeus lists the Titans | "...Choose between Kronos, Rhea, Hyperion, Themis, Atlas or Prometheus..." | ✅ | |
| D3 | FE-50: the quiz button appears when Zeus has finished | Typed "kronos" and watched while Zeus typed his reply | No button while he types, then "Start Kronos's quiz →" | No button while typing, then the button under his reply | ✅ | |
| D4 | NFR-03, FE-50: the button by keyboard | Moved the focus to the button and pressed Enter | Kronos's quiz opens, with a way back to the chat | `/quiz/kronos`, "Kronos's quiz", "← Back to Zeus's Chat" | ✅ | |
| D5 | FE-50, FE-49: the quiz from the chat saves its gift | Got 4 out of 4 | A gift saved in the database | "Kronos gave you a gift to offer Zeus: Hammered Gold Bullion Bar!", and it was on the Profile afterwards (D11) | ✅ | |
| D6 | FE-50, FE-44: back to the chat without losing it | Clicked "Back to Zeus's Chat" | The same conversation, not typed out again, and you can carry on | All 16 messages still there, the quiz button still under Zeus's reply, no re-typing, Send working | ✅ | |
| D7 | FE-32: a god's info box on the Profile | Hovered over Athena | Who she is and her symbols | "Goddess of Wisdom and Strategy. Symbols: Owl, olive tree and shield." | ✅ | |
| D8 | WCAG 1.4.13: you can move onto the info | Moved the pointer from Athena's name onto her info, then away | It stays open on the info and closes when you leave | Stayed open, closed when the pointer left (after the D9 fix the info is part of her row, so it can't close on the way) | ✅ | |
| D9 | Moving down the list of gods | Rested on Aphrodite, then moved straight down onto Athena, Poseidon and Atlas; then back up; then the same down the right-hand column | Each god's info in turn | **First run: failed.** Aphrodite's box opened over Athena's row (box from 400 to 475 pixels down the screen, Athena's row from 405 to 495), so the pointer landed on Aphrodite's box and it stayed open. **Fixed** in commit `529b0ee`: the info now opens inside the god's own row, which grows. **Re-test: passed.** Down: Aphrodite, Athena, Poseidon, Atlas; up: the same in reverse; right column: Ares, Hermes. The god beside an open one keeps its size | ✅ | |
| D10 | NFR-03: info boxes by keyboard and screen reader | Tabbed to Athena, pressed Escape | Opens on Tab, Escape closes it and the focus stays; screen readers are given the same text | Opened on Tab, closed on Escape, focus stayed on Athena; the row is described by the box (a "tooltip") | ✅ | |
| D11 | FE-53: a gift's info box matches the server | Hovered over both gifts and compared them with the server's reply | The right group and the gift's real value from the database | Bronze Astrolabe: "Lorecraft: not Zeus's kind of gift. Offering it lowers his favour by 16." Hammered Gold Bullion Bar: "Regalia: Zeus loves these. Offering it raises his favour by 20." The server said Lorecraft 16 and Regalia 20. Both: "Earned by scoring 3 or more in a quiz." | ✅ | |
| D12 | FE-53: gift info doesn't run off the page or cover anything | Hovered over the gifts at the bottom of the Profile (after the D9 fix), at 1440, 768 and 360 wide | The info opens inside the gift's card; closed cards keep the name beside the picture | Opened inside the card, which grew; the Log out buttons moved down instead of being covered. Names beside the pictures at every width | ✅ | |
| D13 | NFR-01, FE-53: tapping a gift on a phone | Tapped a gift at 360 pixels wide (before and after the D9 fix) | The info opens and fits on the screen | Opened both times and fitted the screen, no sideways scrolling | ✅ | |
| D14 | WCAG 2.4.1, NFR-16: the skip link | Opened the homepage, Register, Log in, About and Privacy, pressed Tab once, then Enter | "Skip to main content" appears first, and Enter jumps past the navbar | It appeared on screen on all five, and Enter moved the focus to the page's main area each time | ✅ | |
| D15 | FE-38: the footer on every page | Looked for it on the homepage, Register, Log in, Forgot password, About, Privacy, Terms, Page not found, the Gods page, Zeus's chat, a quiz, a god profile and the Profile | On every page; on the chat page just below the chat | On all 13; on the chat page it starts exactly at the bottom of the screen | ✅ | |
| D16 | FE-38: footer links start the page at the top | Scrolled to the bottom of the homepage and clicked About, Privacy and Terms | The new page opens at the top | All three opened at the top (the first try didn't, because of the homepage's smooth scrolling; fixed before merging) | ✅ | |
| D17 | NFR-03, NFR-09, FE-38: the footer by keyboard | Tabbed through the footer links and pressed Enter | A visible focus ring, Enter opens the page, links easy to tap | Gold focus ring, Enter opened Privacy, links 44 pixels tall | ✅ | |
| D18 | FE-38: the About page | Opened `/about` | What the site is, who it's for, how Zeus answers, who made it | Sections: What is The Descent?, What can you do?, Who is it for?, How does Zeus answer?, About the myths, Who made it? | ✅ | |
| D19 | NFR-13, FE-38: the Privacy Policy says what's really saved | Opened `/privacy` and compared it with the database | Everything the server saves, and when the AI helper is sent anything | "Last updated: 9 December 2026", the short version, a table of 8 things that matches the database's tables, "Only if you say yes," for the AI helper, and no cookies | ✅ | |
| D20 | FE-38: the Privacy table on a phone | Looked at it 360 pixels wide | Easy to read, no sideways scrolling | The table turns into one item at a time (what, then why) | ✅ | |
| D21 | FE-38: the Terms of Use | Opened `/terms` | The rules, in plain words | "Last updated: 9 December 2026", the short version, Who can use The Descent, Being a good guest on Olympus, What Zeus says, Gifts, favour and quizzes, The pictures and words, Your account, Your privacy | ✅ | |
| D22 | FE-35, FE-38: the Register checkbox links | Typed an email, clicked "Privacy Policy" in the checkbox, then clicked the checkbox's words | Opens in a new tab, the form keeps what you typed, the link doesn't tick the box, the words still do | New tab on the Privacy Policy, the email still there, box not ticked; clicking the words ticked it. Screen readers hear "I agree to the Terms (opens in a new tab) and the Privacy Policy (opens in a new tab)" | ✅ | |
| D23 | NFR-06, FE-39: an address that doesn't exist | Opened `/abc` | A message and a way home, not a blank page | "Page not found", "Go back to the homepage" (which worked), and the footer | ✅ | |
| D24 | NFR-01: the new pages at every size | Checked About, Privacy, Terms and Page not found at 360, 768, 1440 and 1920 wide | No sideways scrolling | None on any page at any size | ✅ | |
| D25 | No errors | Watched the browser's error log through all the tests above | No errors | None | ✅ | |

![After the D9 fix: Aphrodite's info opens inside her row, and Athena's row moves down instead of being covered](screenshots/profile-god-info.jpg)

![A gift's info on the Profile, with its real value from the server (after the D9 fix)](screenshots/profile-gift-info.jpg)

![The Privacy Policy's table on a phone](screenshots/privacy-phone.jpg)

![D9 before the fix: Aphrodite's info box covering Athena's row](screenshots/hover-covers-next.jpg)

---

## Sound effects (10 December)

**Tested:** 10 December 2026, on `feature/sounds`, commit `f13baaf`, with the real server and
database (port 5001 on our test Mac). The player was a new test player made through the Register
page.

Alex added the site's sounds (`sound.jsx` and 8 sounds in `frontend/public/sound/`), but no page
played them yet. Four changes connect them:

- **The clouds** whoosh as they part after signing up or logging in.
- **The quizzes:** each god reacts to an answer in their own voice, approving a right answer
  and grunting at a wrong one. Goddesses use Alex's female sounds, the other gods the male ones.
  Earning a gift plays the gift sound.
- **Zeus's chat:** Zeus hums while he thinks of a reply. An offering plays the gift sound, then
  Zeus approves or grunts, matching the "pleased" / "displeased" message.
- **A sound on/off button** in the navbar, for players in a classroom or a quiet room.

**How we checked which sound played:** a small script in the test browser noted every sound the
page started, with its file name and volume. So these tests check which sound plays, when, and
how loud, not what it sounds like (see "What we haven't tested yet").

| ID | What we checked | What we did | What should happen | What happened | Result | By hand |
|---|---|---|---|---|---|---|
| S1 | FE-54: no sound until the player does something | Opened the homepage and waited | Nothing plays on its own | Nothing played | ✅ | |
| S2 | FE-06, FE-54: the clouds when signing up | Registered a new player | The cloud sound plays once as the clouds part, at volume 0.6 | `clouds.mp3` once, volume 0.6, then the gods page with nothing else | ✅ | |
| S3 | FE-54: no sound when logging in fails | Logged out, then logged in with the wrong password | The clouds stay shut and nothing plays | Clouds shut, nothing played | ✅ | |
| S4 | FE-54: the clouds when logging in | Logged in with the right password | The cloud sound plays once | `clouds.mp3` once | ✅ | |
| S5 | FE-54: a goddess reacts in her own voice | Athena's quiz: right, wrong, right, wrong | Female approval for right, female grunt for wrong, no gift sound at 2 out of 4 | `approval_f`, `grunt_f`, `approval_f`, `grunt_f`; "You got 2 out of 4", no gift sound | ✅ | |
| S6 | FE-54: a god reacts in his own voice | Poseidon's quiz, every answer wrong | Four male grunts, no gift sound | `grunt_m` four times; "You got 0 out of 4", no gift sound | ✅ | |
| S7 | FE-54: earning a gift | Zeus's quiz, every answer right | Four male approvals, then the gift sound when the gift is given | `approval_m` four times, then `gift.mp3`; "You got 4 out of 4" and the gift | ✅ | |
| S8 | FE-54: Zeus thinking | Sent "Hello Zeus" in the chat | One thinking sound while he works out his reply, nothing more when it arrives | `thinking_m` once, nothing when the reply came | ✅ | |
| S9 | FE-30, FE-54: an offering Zeus likes | Offered a gift from Zeus's own group | The gift sound, then approval about a second later, with "pleased" | `gift.mp3`, then `approval_m`; "Zeus is pleased with your offering!" | ✅ | |
| S10 | FE-30, FE-54: an offering Zeus doesn't like | Offered the Bronze Dagger, a gift from the other group (given to the test player with Alex's addGift route, because a new player only owns quiz gifts) | The gift sound, then a grunt, with "displeased" | `gift.mp3`, then `grunt_m`; "Zeus is displeased with your offering." | ✅ | |
| S11 | NFR-03, FE-54: the sound button by keyboard | Pressed Tab from the top of the homepage, then Space | The button is reached after the logo with a clear outline, Space turns sound off, and screen readers are told | Reached third (after the skip link and logo), 3px gold outline; "Sound effects" button, pressed changed from true to false; tooltip "Turn sound on"; the ring went dashed and the speaker shows a cross | ✅ | |
| S12 | FE-54: sound off means silent | With sound off, answered a quiz question, then went to other pages and logged out | Nothing plays, and sound stays off | Nothing played; still off on the quiz and after logging out | ✅ | |
| S13 | FE-54: turning sound back on | Moved to the button and pressed Enter | Sound is on again | Pressed changed back to true, and the next quiz answer played its sound | ✅ | |
| S14 | NFR-06, FE-54: a sound that can't load | Blocked the sound files, then logged in | The page works as normal, just without the sound | Logged in and reached the gods page as usual. The only signs were two messages in the browser's error log about the missing file | ✅ | |
| S15 | NFR-01, FE-54: the navbar with the new button | Checked the navbar logged in at 360, 390, 768, 1440 and 1920 wide, and logged out at 360, 390 and 1920 | One line, no sideways scrolling | One line and no sideways scrolling at every size. The button is 36px on small phones and 44px elsewhere (the smallest allowed is 24px) | ✅ | |
| S16 | FE-54: no errors | Watched the browser's error log through S1-S13 and S15 | No errors | None | ✅ | |

**Found and fixed while building:** the first version of the button made the logged-in navbar
26px too wide at 360px, so the page scrolled sideways. The spacing on small phones (up to 400px)
was tightened and the button made a little smaller there, and S15 then passed.

![The navbar on a phone with sound on](screenshots/sound-navbar-on.jpg)

![The same navbar with sound off: a cross on the speaker and a dashed ring](screenshots/sound-navbar-off.jpg)

---

## Tab icon and mouse pointer (10 December)

**Tested:** 10 December 2026, on `main`, commit `2d3e748`, with the real server and database
(port 5001 on our test Mac). The logged-in pages used a new test player made through the Register
page.

Two changes to how the site looks in the browser:

- **The tab icon (favicon, PR #86):** a gold Greek temple on Nora's navy replaces Vite's purple
  lightning logo, which had been there since the project was created. There is also a 32 px
  version for browsers that can't show the main one, and a 180 px version for iPhone and iPad home
  screens.
- **The mouse pointer (PR #87):** a carved-stone arrow on every page, with a sharper 64 px version
  for high-resolution screens. Links and buttons still show the hand and text boxes the text
  cursor, so it stays clear what you can click and type in.

**How we checked the pointer:** the browser draws the pointer itself, so a test browser can't
photograph it. We checked the page's own rules for which pointer each part of the page uses, and
looked at the pointer pictures on a light and a dark background (picture below).

| ID | What we checked | What we did | What should happen | What happened | Result | By hand |
|---|---|---|---|---|---|---|
| C1 | NFR-08: the new tab icon | Opened the icon file the page links to | The gold temple on navy, not the old Vite logo | The temple, in the navbar's gold (#e9c56b) on navy (#1c2742); the old purple logo is gone | ✅ | |
| C2 | The backup icons | Checked every icon the page lists and opened each one | All three load, at the right sizes | The main icon, the 32 × 32 backup and the 180 × 180 home-screen icon all loaded | ✅ | |
| C3 | The icon is readable when small | Looked at it at 16, 32 and 64 px on a light and a dark tab bar | The temple shape is still clear at 16 px | Roof, columns and steps are all clear at every size, on both bars | ✅ | |
| C4 | The pointer pictures | Opened both pointer pictures | Both load, at 32 × 32 and 64 × 64 | Both loaded at the right sizes | ✅ | |
| C5 | The stone arrow on every page | Checked the pointer over plain parts of 13 pages: Homepage, Register, Log in, Forgot password, About, Privacy, Terms, Page not found, the Gods page, Zeus's god page, Zeus's chat, Zeus's quiz and Profile | The stone arrow, with the click point at its tip | The stone arrow on all 13, click point at the tip (1, 0) | ✅ | |
| C6 | NFR-09: links and buttons still look clickable | Checked a link and a button on the same 13 pages | The hand | The hand on all of them | ✅ | |
| C7 | Text boxes still look like text boxes | Checked the boxes on Register, Log in, Forgot password and Zeus's chat | The text cursor | The text cursor on all four | ✅ | |
| C8 | NFR-02: the pointer is easy to see | Looked at both pointer pictures on the light sky and on Nora's dark navy | Clear on both | The light stone edge shows on the navy and the darker sides show on the sky | ✅ | |
| C9 | No errors | Watched the browser's error log through C1-C8, and ran Lighthouse on the Homepage | No errors, scores unchanged | No errors; Lighthouse 100 / 100 / 100 | ✅ | |

![The tab icon at 16, 32 and 64 px, on a light and a dark tab bar](screenshots/favicon-sizes.jpg)

![The stone pointer at 32 and 64 px, on the light sky and on Nora's navy](screenshots/cursor-backgrounds.jpg)

---

## Finishing touches, Retry and Start again (10 December)

**Tested:** 10 December 2026, on `main`, commit `9de8011`, with the real server and database
(port 5001 on our test Mac). The logged-in pages used new test players made through the Register
page (new players start with Zeus's favour at 80). T14 failed on the first run and passed again
after the fix (commit `6c4c020`, same day).

What was added (PRs #88, #89 and #90):

- **Page titles:** every page has its own name in the browser tab, for example "Zeus's quiz · The Descent".
- **Homepage when logged in:** "Chat with Zeus" and "Your descent continues" instead of the sign-up buttons.
- **A laurel wreath and stars** for a perfect quiz score.
- **"Lost in Tartarus":** a friendlier page for addresses that don't exist.
- **"Did you know?"** on the Pantheon: a question about a god, its answer and a short fact, with a button for another.
- **The favour change floats up** ("+12") next to Zeus's favour after a quiz or an offering.
- **Clouds** close when you leave the Pantheon for Zeus's chat, and open again on the chat (and the same on the way back).
- **Retry:** if a message to Zeus fails to send, a button sends the same message again.
- **Start again:** clears the conversation on the screen, and Zeus greets you again.
- **The Pantheon's main area** is marked, so "Skip to main content" works there too.

| ID | What we checked | What we did | What should happen | What happened | Result | By hand |
|---|---|---|---|---|---|---|
| T1 | NFR-15: page titles when logged out | Opened 8 pages: Homepage, Register, Log in, Forgot password, About, Privacy, Terms and an address that doesn't exist | Each tab says which page it is, then "The Descent" | "The Descent" on the homepage; "Sign up · The Descent", "Log in · The Descent", "Forgot password · The Descent", "About · The Descent", "Privacy Policy · The Descent", "Terms of Use · The Descent", "Page not found · The Descent" | ✅ | |
| T2 | NFR-15: page titles when logged in | Opened the Pantheon, Athena's page, Zeus's quiz, Profile and Zeus's chat | The same pattern, with the god's name where there is one | "The Pantheon", "Athena", "Zeus's quiz", "Your profile", "Zeus's chat", each followed by "· The Descent" | ✅ | |
| T3 | FE-37: homepage logged out and logged in | Opened the homepage before and after registering | Logged out: the sign-up buttons. Logged in: a way back into the game, no sign-up | Logged out: "Sign up free", "Create your free account", "Log in". Logged in: "Chat with Zeus" (top and bottom), "visit the Pantheon" and the heading "Your descent continues", no sign-up buttons | ✅ | |
| T4 | FE-39: "page not found" | Opened an address that doesn't exist, logged out and logged in | A friendly message and a way back, never a blank page | "Lost in Tartarus" with "Climb back to Olympus"; logged in it also offers "Or visit the Pantheon" | ✅ | |
| T5 | FE-41: "Did you know?" | Opened the Pantheon and pressed "Another fact" 10 times | A question, its answer and a fact; a different one each time | 11 facts shown, never the same one twice in a row (10 different ones). The question is shown with its answer, for example "What is Themis the goddess of?" | ✅ | |
| T6 | FE-51: the perfect-score celebration | Got all 4 of Zeus's questions right | A laurel wreath and stars; the stars fade away; screen readers aren't told about a picture | "You got 4 out of 4!" under a gold laurel with 12 stars; the stars had faded out 2 seconds later; the picture is hidden from screen readers (the heading says the score) | ✅ | |
| T7 | NFR-04: the celebration with reduce motion | Switched on "reduce motion" on the results | No moving stars or growing wreath | The stars are hidden and the wreath doesn't animate; the favour change just fades | ✅ | |
| T8 | FE-46 and FE-48: favour floats up after a quiz | Took Zeus's quiz as a new player (favour 80) and got 4 right | Favour goes up 5 for each right answer (to 100), and "+20" floats up next to it | 80 / 100 became 100 / 100, with "+20" floating up | ✅ | |
| T9 | FE-46, FE-26, FE-27 and FE-45: favour floats up after an offering | New player: got 3 of 4 right (80 + 15 - 3 = 92, and a gift), then offered the gift to Zeus | Favour changes by the gift's value, the change floats up, and the offerings count goes up | 92% became 100% with "+8" floating up (hidden from screen readers, which hear the new number); "Offerings Made" went to 1 | ✅ | |
| T10 | FE-10 and FE-09: clouds on the way to the chat | Pressed "Speak with Zeus" on the Pantheon | Clouds close over the Pantheon, the chat opens behind them, then they part | The clouds covered the Pantheon, the chat opened after 0.7 seconds and the clouds were gone after about 2 seconds | ✅ | |
| T11 | FE-12 and FE-11: clouds on the way back, and double clicks | Pressed "Back to the Pantheon" in the chat, then double-clicked "Speak with Zeus" | The same clouds on the way back; a double click only opens the chat once | Clouds both ways; the double click added just one page to the browser's history | ✅ | |
| T12 | NFR-04: clouds with reduce motion | Switched on "reduce motion" and pressed "Back to the Pantheon" | No clouds, the page changes straight away | No clouds; the Pantheon opened in under 0.1 seconds | ✅ | |
| T13 | FE-25: Retry | Made the message to Zeus fail on purpose, then pressed Retry | An error with a Retry button; Retry sends the same message once, and the error goes | "Zeus couldn't hear you just now..." with a Retry button. After Retry: Zeus replied, the message shows once (not twice) and the error and button are gone | ✅ | |
| T14 | FE-23 and FE-42: Start again | Asked Zeus about Athena (she appeared), then pressed Start again with the keyboard; sent a message, left the chat and came back; pressed Start again again | The conversation clears, Athena leaves, Zeus greets you again, the cursor goes to the message box and you can send straight away | **First run: failed.** Pressing it in the same visit left the Send button switched off for good. Fixed the same day (commit `6c4c020`). **Again after the fix:** the messages cleared, Athena left, Zeus's greeting typed out again, the cursor was in "Message to Zeus" and Send came back; the new conversation was still there after leaving and coming back, and Start again worked again after that | ✅ | |
| T15 | NFR-16: skip link on the Pantheon | Pressed Tab at the top of the Pantheon, then Enter, then Tab | The skip link comes first and jumps past the navbar | "Skip to main content" came first; the next Tab went to "Speak with Zeus", the first thing on the page | ✅ | |
| T16 | NFR-01 and no errors | Opened the Homepage, Pantheon, Zeus's chat, Zeus's quiz and "page not found" at 360 px wide, and watched the browser's error log through T1-T15 | No sideways scrolling, no errors | No sideways scrolling on any of them. The only error was the one we caused on purpose for Retry (T13) | ✅ | |

**Lighthouse:** the Homepage (phone mode) and the Pantheon (logged in, snapshot mode) were checked
after these changes: both **100 / 100 / 100**. The Pantheon was 96 for accessibility on 9 December
(no main area); see "Lighthouse scores".

**The example questions** (three suggested questions under Zeus's first message, FE-24) were built
in PR #89 and taken out again in PR #90 before they were tested, so they aren't in this log.

![A perfect score on Zeus's quiz: the laurel wreath and stars above "You got 4 out of 4!"](screenshots/quiz-perfect-laurel.jpg)

![The clouds parting on the way to Zeus's chat](screenshots/cloud-travel-closed.jpg)

![A message that failed to send, with the Retry button under it](screenshots/chat-retry.jpg)

---

## Browser compatibility (14 December)

**Tested:** 14 December 2026, on `main`, commit `988b461`, with the real server and database
(port 5001 on our test Mac). The logged-in tests used a new test player made through the Register
page in each browser.

Until now every test in this log used Chrome. This batch runs the same pages and the same
journey in other browsers, to check the site works and looks the same for players who don't
use Chrome (BENF-06 in Nick's back-end list asks for this too).

| Browser | Version | Engine | Tested? |
|---|---|---|---|
| Google Chrome | 158 | Blink | ✅ Yes |
| Microsoft Edge | 159 | Blink (the same engine as Chrome) | ✅ Yes |
| Firefox (made by Mozilla) | 162 | Gecko | ✅ Yes |
| Safari | 27.2 | WebKit | ✅ Yes: the tests used Safari's engine (WebKit 26.6), the screenshots the real Safari app |
| Internet Explorer | none | Trident | ❌ Not supported (see below) |

**How we tested:** the same steps and checks ran in each browser. It opened all 9 public pages at desktop
size (1366 × 768) and phone size (390 × 844), then played the whole journey from sign-up to log
out without reloading the page. On every page it watched for script errors, error messages in the
browser's console, requests that failed and sideways scrolling. Then we put the screenshots from
each browser side by side and compared them.

| ID | What we checked | What we did | What should happen | Chrome | Edge | Firefox | Safari (WebKit) | By hand |
|---|---|---|---|---|---|---|---|---|
| B1 | NFR-01, FE-37, FE-38, FE-39: public pages on a computer | Opened Homepage, About, Privacy, Terms, Log in, Register, Forgot password, Reset password and Page not found at 1366 × 768 | Each page shows its heading, no errors, no failed requests, no sideways scrolling | ✅ All 9 | ✅ All 9 | ✅ All 9 | ✅ All 9 | |
| B2 | NFR-01: public pages on a phone | The same 9 pages at 390 × 844 | The same | ✅ All 9 | ✅ All 9 | ✅ All 9 | ✅ All 9 | |
| B3 | FE-01, FE-06: sign up | Filled in Register (email, username, date of birth, password, captcha, Terms) and pressed Register | The clouds open and you land on the Gods page | ✅ | ✅ | ✅ | ✅ | |
| B4 | FE-08: the Gods page | Looked at the Gods page after sign-up | All 18 gods with Explore and Quiz buttons, Speak with Zeus, no sideways scrolling | ✅ 18 gods | ✅ 18 gods | ✅ 18 gods | ✅ 18 gods | |
| B5 | FE-47: a whole quiz | Took Aphrodite's quiz: picked an answer, Check answer, Next question, to the end | Right and wrong answers marked, "Did you know?" shown, then the score screen | ✅ 4 questions, score shown | ✅ 4 questions, score shown | ✅ 4 questions, score shown | ✅ 4 questions, score shown | |
| B6 | FE-40: a god's page | Back to the Gods page, then Explore on Aphrodite | Her page opens with her picture, symbols and myth | ✅ | ✅ | ✅ | ✅ | |
| B7 | FE-10, FE-14, FE-16: chat with Zeus | Speak with Zeus (clouds), waited for his greeting, sent "Who are your brothers?" | The clouds take you to the chat, Zeus thinks, then answers; no Retry button | ✅ Zeus answered | ✅ Zeus answered | ✅ Zeus answered | ✅ Zeus answered | |
| B8 | FE-31, FE-32, NFR-01: Profile | Opened Profile from the navbar | The Profile with the player's name, picture and Zeus's favour, no sideways scrolling | ✅ | ✅ | ✅ | ✅ | |
| B9 | FE-04: log out | Pressed Log out | Back on the homepage, logged out | ✅ | ✅ | ✅ | ✅ | |
| B10 | NFR-08: looks the same | Put the screenshots side by side: 14 test screenshots in Chrome and Safari (4 computer pages, 4 phone pages, 6 journey pages), and the 17 real browser windows below in all four browsers | Same layout, fonts, colours and pictures | ✅ | ✅ | ✅ Same, apart from one line of homepage text wrapping differently (below) | ✅ Same, apart from two built-in Safari styles (below) | |

**10 tests, all passed in all four browsers.** No script errors, console errors or failed requests
in any of them. In Firefox, 9 pictures on the Gods page were stopped and started again while the
clouds opened: that's how Firefox handles a page that changes while it's still loading, and every
picture was showing at the end of each step (the test checks this).

**Small differences, all from the browsers' own built-in styles, not mistakes in our code:**

- **Date of birth on Register:** while the box is empty, Safari shows today's date in faint
  text where Chrome shows `dd/mm/yyyy`. The box is still empty (the form asks for a date if
  you leave it), but a player could think it's already filled in.
- **Quiz answer circles:** the round buttons next to each answer are white in Safari and
  grey in Chrome.
- **Homepage text in Firefox:** Firefox draws letters very slightly wider, so one line of the
  homepage's welcome text wraps a word earlier. Nothing is cut off or hidden.

**Firefox:** at first the test tool couldn't start Firefox ("Could not find profile folder").
Firefox had never been opened on the test Mac, so it had no profile yet. After opening it once,
every test ran. Firefox is run by a different test tool (Puppeteer) from the other three
(Playwright), because Playwright only works with its own special build of Firefox; the steps and
checks are the same.

**Internet Explorer:** not supported. Microsoft retired it on 15 June 2022 and it doesn't
exist for Mac. The site is built with React 19 and Vite 8, which only work in modern browsers,
so Internet Explorer would show an empty page. Microsoft Edge, which replaced it, passed every
test above.

![Chrome and Safari side by side: Homepage, Register, Log in and Page not found on a computer](screenshots/browsers-public-desktop.jpg)

![Chrome and Safari side by side on a phone: Homepage, Register, About and Forgot password](screenshots/browsers-public-phone.jpg)

![Chrome and Safari side by side through the journey: Gods page, quiz question, quiz score, Aphrodite's page, Zeus's chat and Profile](screenshots/browsers-journey.jpg)

### Real browser windows

To make it clear which browser each picture comes from, every page was also captured as a whole
real browser window, with the browser's own tabs, address bar and buttons: **17 pages × 4 browsers
= 68 screenshots**, at 1440 × 900, on `main` commit `988b461` with the real server. They're in
`screenshots/browsers/` (one folder per browser). Each browser signed up its own new test player,
so the name on the Profile page is different in each.

You can tell the browsers apart by their frames: Chrome's grey tab bar, Edge's rounded tab and
address bar, Firefox's purple-striped address bar with a small robot icon (Firefox's way of
showing a window is being run by a test tool) and Safari's address bar in the middle of the
toolbar.

![Ten pages in Chrome, Edge, Firefox and Safari side by side, part 1: Homepage, Register, Page not found, Gods page and a god's page](screenshots/browsers/all-browsers-1.jpg)

![Part 2: quiz answer, quiz score, chat with Zeus, Profile and the homepage when logged in](screenshots/browsers/all-browsers-2.jpg)

| Page | Chrome | Edge | Firefox | Safari |
|---|---|---|---|---|
| Homepage | [Chrome](screenshots/browsers/chrome/01-home.jpg) | [Edge](screenshots/browsers/edge/01-home.jpg) | [Firefox](screenshots/browsers/firefox/01-home.jpg) | [Safari](screenshots/browsers/safari/01-home.jpg) |
| About | [Chrome](screenshots/browsers/chrome/02-about.jpg) | [Edge](screenshots/browsers/edge/02-about.jpg) | [Firefox](screenshots/browsers/firefox/02-about.jpg) | [Safari](screenshots/browsers/safari/02-about.jpg) |
| Privacy Policy | [Chrome](screenshots/browsers/chrome/03-privacy.jpg) | [Edge](screenshots/browsers/edge/03-privacy.jpg) | [Firefox](screenshots/browsers/firefox/03-privacy.jpg) | [Safari](screenshots/browsers/safari/03-privacy.jpg) |
| Terms of Use | [Chrome](screenshots/browsers/chrome/04-terms.jpg) | [Edge](screenshots/browsers/edge/04-terms.jpg) | [Firefox](screenshots/browsers/firefox/04-terms.jpg) | [Safari](screenshots/browsers/safari/04-terms.jpg) |
| Log in | [Chrome](screenshots/browsers/chrome/05-login.jpg) | [Edge](screenshots/browsers/edge/05-login.jpg) | [Firefox](screenshots/browsers/firefox/05-login.jpg) | [Safari](screenshots/browsers/safari/05-login.jpg) |
| Register | [Chrome](screenshots/browsers/chrome/06-register.jpg) | [Edge](screenshots/browsers/edge/06-register.jpg) | [Firefox](screenshots/browsers/firefox/06-register.jpg) | [Safari](screenshots/browsers/safari/06-register.jpg) |
| Forgot password | [Chrome](screenshots/browsers/chrome/07-forgot-password.jpg) | [Edge](screenshots/browsers/edge/07-forgot-password.jpg) | [Firefox](screenshots/browsers/firefox/07-forgot-password.jpg) | [Safari](screenshots/browsers/safari/07-forgot-password.jpg) |
| Reset password | [Chrome](screenshots/browsers/chrome/08-reset-password.jpg) | [Edge](screenshots/browsers/edge/08-reset-password.jpg) | [Firefox](screenshots/browsers/firefox/08-reset-password.jpg) | [Safari](screenshots/browsers/safari/08-reset-password.jpg) |
| Page not found | [Chrome](screenshots/browsers/chrome/09-page-not-found.jpg) | [Edge](screenshots/browsers/edge/09-page-not-found.jpg) | [Firefox](screenshots/browsers/firefox/09-page-not-found.jpg) | [Safari](screenshots/browsers/safari/09-page-not-found.jpg) |
| Gods page (logged in from here on) | [Chrome](screenshots/browsers/chrome/10-gods-page.jpg) | [Edge](screenshots/browsers/edge/10-gods-page.jpg) | [Firefox](screenshots/browsers/firefox/10-gods-page.jpg) | [Safari](screenshots/browsers/safari/10-gods-page.jpg) |
| A god's page (Aphrodite) | [Chrome](screenshots/browsers/chrome/11-god-page.jpg) | [Edge](screenshots/browsers/edge/11-god-page.jpg) | [Firefox](screenshots/browsers/firefox/11-god-page.jpg) | [Safari](screenshots/browsers/safari/11-god-page.jpg) |
| Quiz: start | [Chrome](screenshots/browsers/chrome/12-quiz-start.jpg) | [Edge](screenshots/browsers/edge/12-quiz-start.jpg) | [Firefox](screenshots/browsers/firefox/12-quiz-start.jpg) | [Safari](screenshots/browsers/safari/12-quiz-start.jpg) |
| Quiz: an answer checked | [Chrome](screenshots/browsers/chrome/13-quiz-answer.jpg) | [Edge](screenshots/browsers/edge/13-quiz-answer.jpg) | [Firefox](screenshots/browsers/firefox/13-quiz-answer.jpg) | [Safari](screenshots/browsers/safari/13-quiz-answer.jpg) |
| Quiz: score | [Chrome](screenshots/browsers/chrome/14-quiz-score.jpg) | [Edge](screenshots/browsers/edge/14-quiz-score.jpg) | [Firefox](screenshots/browsers/firefox/14-quiz-score.jpg) | [Safari](screenshots/browsers/safari/14-quiz-score.jpg) |
| Chat with Zeus, after he answered | [Chrome](screenshots/browsers/chrome/15-chat-with-zeus.jpg) | [Edge](screenshots/browsers/edge/15-chat-with-zeus.jpg) | [Firefox](screenshots/browsers/firefox/15-chat-with-zeus.jpg) | [Safari](screenshots/browsers/safari/15-chat-with-zeus.jpg) |
| Profile | [Chrome](screenshots/browsers/chrome/16-profile.jpg) | [Edge](screenshots/browsers/edge/16-profile.jpg) | [Firefox](screenshots/browsers/firefox/16-profile.jpg) | [Safari](screenshots/browsers/safari/16-profile.jpg) |
| Homepage, logged in | [Chrome](screenshots/browsers/chrome/17-home-logged-in.jpg) | [Edge](screenshots/browsers/edge/17-home-logged-in.jpg) | [Firefox](screenshots/browsers/firefox/17-home-logged-in.jpg) | [Safari](screenshots/browsers/safari/17-home-logged-in.jpg) |

---

## Unit tests (Vitest)

**Run:** 10 December 2026, on `main`, commit `9de8011` (first written on `feature/unit-tests`,
commit `c855b26`, with 142 tests; 152 on 9 December, 182 earlier on 10 December) · **Result:** 217 of 217 passed (in under a second) · **How to run them:** `npm test` in the `frontend` folder

The browser tests above check whole pages. Unit tests check **one function at a time**: they
give it an input and check what comes back. They need no browser and no server, so they are
quick enough to run after every change. They use **Vitest**, the test tool made for Vite (the
tool our front end is built with). Each test file sits next to the code it tests
(`checks.js` and `checks.test.js`), and each test follows the same three steps: set up the
input, call the function, check the answer.

**Where the expected answers come from:** the requirements and the tests above (FE / NFR
numbers and test IDs like R7), never from reading the code. A test that copies the code would
pass even when the code is wrong.

**Edges are tested on both sides.** Most bugs hide at the edge of a rule, so every rule with a
limit is tested just inside and just outside it: a 2 and a 21 character username are refused
but 3 and 20 are fine, favour 33 is "Dislikes you" but 34 is "Neutral", and someone who turns
13 today can join but someone who turns 13 tomorrow can't.

| File | What it checks | Requirement / test | Tests | Passed |
|---|---|---|---|---|
| `utils/checks.test.js` | The Register, Log in and Reset password checks: email, username (3-20 characters, letters, numbers and _), password rules (8+ characters, capital, small letter, symbol), passwords match, date of birth (not in the future, not before 1900, 13 or older), captcha and empty boxes. The date tests pretend today is 9 December 2026, so they give the same answer on any day | FE-01, FE-02, FE-03, R2-R7, L2, P2 | 45 | 45 |
| `utils/relationship.test.js` | The favour words ("Dislikes you", "Neutral"...) on both sides of every edge (0, 1, 33, 34, 66, 67, 100), "Not met yet", and values outside 0-100. Same edges as Nick's chat server | FE-32, NFR-12 | 11 | 11 |
| `data/zeusPoses.test.js` | The right picture of Zeus for each favour (same edges), the neutral picture while the favour loads or if it is odd, and every pose has its 3 pictures | FE-32, NFR-12 | 17 | 17 |
| `utils/favour.test.js` | Favour is always a whole number from 0 to 100. Saving Zeus's favour after a quiz answer, with a pretend server: the right number for the right player, never above 100 or below 0, nothing saved if the server can't give the current favour, nothing shown if the save failed | NFR-06, NFR-12 | 17 | 17 |
| `data/avatars.test.js` | The 6 profile pictures are saved as the numbers the database uses (0 = owl ... 5 = phoenix) and load back as the same picture; anything unexpected from the server shows the owl | PP1-PP8, NFR-12 | 24 | 24 |
| `utils/serverReplies.test.js` | How the Quiz, Profile and chat read the server's replies: a normal reply (the same shape as Alex's and Nick's routes) and broken ones (empty, an error message, numbers written as text, favour above 100, gifts with no name or value, gods that don't exist). Also which god's quiz the chat's button opens (D3), including names in capitals or with spaces, and gods with no quiz. None of them break the page | NFR-12, D3, D11 | 38 | 38 |
| `utils/soundEffects.test.js` | Sounds play at the set volume, the on/off switch really silences them (and only a real "on" turns them on), a sound that fails can never break the page, and each god's voice: the six goddesses use the female sounds, everyone else (and anything odd) the male ones | S5-S14, NFR-06, NFR-12 | 30 | 30 |
| `utils/pageTitles.test.js` | The name in the browser tab for every page, including a god's own page and quiz, Zeus's chat, an address that doesn't exist, and odd addresses (capitals, a slash at the end, a god that doesn't exist) | NFR-15, T1, T2 | 22 | 22 |
| `utils/mythFacts.test.js` | Every "Did you know?" fact has a god, a question, an answer and a fact; there are facts for many gods; "Another fact" never shows the same one twice in a row, even with a pretend random number that keeps picking it | FE-41, T5 | 13 | 13 |
| **Total** | | | **217** | **217** |

**Do the tests catch mistakes?** A test that can never fail proves nothing, so three mistakes
were put into the code on purpose (when there were 142 tests), one at a time, and taken out again afterwards:

| Mistake put in on purpose | Tests that failed | After putting it back |
|---|---|---|
| Minimum age changed from 13 to 12 | 1: "refuses someone who turns 13 tomorrow" | 142 of 142 passed |
| The edge between "Dislikes you" and "Neutral" moved from 33 to 32 | 2: the favour word for 33 **and** Zeus's picture for 33 (the picture is chosen from the word, so one mistake breaks two pages) | 142 of 142 passed |
| The 0-100 limit taken out of saving favour | 2: "never saves more than 100" and "never saves less than 0" | 142 of 142 passed |

**Code moved so it could be tested.** Some checks were written inside the pages, where a
test can't reach them. They were moved, unchanged, into their own files: the username, date of
birth, captcha and Log in password checks into `utils/checks.js`, and the Quiz and Profile
reply readers into `utils/serverReplies.js`. Register, Log in, the Quiz and Profile were
checked in the browser afterwards and show exactly the same messages and data as before.

**What the unit tests don't cover:** how the pages look and what happens when you click (the
browser tests above do that), the chat page (Nora's) and the server itself (Alex's and
Nick's).

---

## Lighthouse scores

**Tested:** 9 December 2026, on `main`, commit `4ea842d`, phone mode (first run 29 November)

Lighthouse is a checker built into Chrome. It scores a page out of 100 for accessibility
(can everyone use it?), best practices (is it built safely and properly?) and SEO (can
search engines understand it?). Pages you need to log in for were checked in "snapshot"
mode after logging in, because reloading the page logs you out.

| Page | Accessibility | Best Practices | SEO | On 29 November |
|---|---|---|---|---|
| Homepage | **100** | **100** | **100** | 100 / 96 / 83 |
| Registration | **100** | **100** | **100** | 100 / 96 / 83 |
| Log in | **100** | **100** | **100** | 100 / 96 / 83 |
| Forgot password | **100** | **100** | **100** | 100 / 96 / 83 |
| Reset password | **100** | **100** | **100** | 100 / 96 / 83 |
| About | **100** | **100** | **100** | new |
| Privacy Policy | **100** | **100** | **100** | new |
| Terms of Use | **100** | **100** | **100** | new |
| Page not found | **100** | **100** | **100** | new |
| Profile (logged in) | **100** | **100** | **100** | 100 / 100 / 67 |
| Quiz (logged in, on a question) | **100** | **100** | **100** | 100 / 100 / 67 |
| Zeus's chat (Nora's page, logged in) | **100** | **100** | **100** | not run |
| Gods page (Nora's page, for comparison) | 96 (**100** on 10 December) | **100** | **100** | 98 / 100 / 67 |

- **Best Practices is back to 100:** the test line in `Chat.jsx` that caused an error on every
  page has been removed.
- **SEO is now 100:** the site has a description for search engines and a `robots.txt` file.
- **The skip link:** on the first run today Register scored 98, because the skip link pointed at
  `#main` and no part of the page had that name. Every page's main area now has `id="main"`
  (PR #76), and Register scored 100 again.
- **The Gods page (96):** it still has no "main" landmark, which screen readers use to jump to the
  main content, so the skip link has nothing to jump to there either. It's Nora's page, so we've
  passed it on. **Fixed 10 December** (PR #90): the page's main area is now marked, and it
  scored **100 / 100 / 100** (logged in, snapshot mode).
- **10 December, after adding the sound button:** Log in (which has the navbar) was checked again
  in phone mode: still **100 / 100 / 100**.
- **10 December, after the new tab icon and mouse pointer:** the Homepage was checked again in
  phone mode: still **100 / 100 / 100**.
- **10 December, after the finishing touches, Retry and Start again:** the Homepage was checked
  again in phone mode: still **100 / 100 / 100**.
- Lighthouse also lists an `llms.txt` file (a note for AI tools) as missing. That's a newer
  "agentic browsing" check, not part of the three scores.

---

## Security checks

**Checked:** 29 November 2026, all the front-end code on `main` (`frontend/src`)

| What we checked | Requirement | Result |
|---|---|---|
| Text typed by players is never turned into page code (no `dangerouslySetInnerHTML`) | NFR-10 | ✅ None anywhere. Test L9 also proves it in the browser |
| Passwords are never saved in the browser (no `localStorage` or `sessionStorage`) | NFR-14 | ✅ None anywhere, and tests R14 and L8 found the browser's storage empty |
| No passwords, API keys or secrets written in the code | NFR-11 | ✅ None |
| Errors shown on the page, never with pop-up boxes (`alert()`) | Team rule | ✅ None in our pages. ⚠️ One unused test function in `App.jsx` still contains `alert()` (Alex's) |
| No leftover debugging messages (`console.log`) | Code quality | ✅ None in our code. ⚠️ Leftover test messages from the server connection: "time test" in Register, the test line in `Chat.jsx`, and the server helpers log what they send |
| Every place the backend will connect is marked `TODO BACKEND` | Team rule | ✅ 22 markers across 10 files |

---

## Requirements coverage

Which tests check each requirement in `Documentation/requirements.md` (updated 10 December 2026),
so you can see at a glance what has been tested and what hasn't. "Unit" means a unit test file (see
"Unit tests (Vitest)"); "Security" means the security checks above. A requirement can be covered by
tests written before it had a number: the test labels above were updated to show the new numbers.

**61 of the 69 requirements** we plan to meet have at least one test (FE-24 is "Won't" this time). The others are listed with the reason in the Notes column; most are on Nora's pages or decided by the server, which aren't part of this log.

**Account Management**

| Requirement | Priority | Tests | Unit | Notes |
|---|---|---|---|---|
| FE-01: Sign-up form | Must | R1, J1, B3 | `checks.test.js` |  |
| FE-02: Log in form | Must | L1 | `checks.test.js` |  |
| FE-03: Clear message when sign-up or log in fails | Must | R2, R3, R4, R5, R6, L2, L3, J2, J3 | `checks.test.js` |  |
| FE-04: Log out | Must | N3, N6, PR11, J15, B9 | - |  |
| FE-33: Forgotten password | Should | F1, F2, F3, F4, F5, P1, P2, P3, P4, P5 | - |  |
| FE-34: Date of birth, 13 and over only | Must | R7 | - |  |
| FE-35: Captcha and Terms | Should | R8, R9, D22 | - |  |
| FE-36: Delete account | Should | - | - | **Not in this log yet.** The button was tried when it was built (6 December) but not written up |

**Application Introduction**

| Requirement | Priority | Tests | Unit | Notes |
|---|---|---|---|---|
| FE-05: Opening screen | Must | H1, Z1 | - |  |
| FE-06: Clouds open after sign-up or log in | Should | R13, S2, B3 | - |  |
| FE-37: Homepage for visitors and players | Should | H1, H2, H3, Z1, Z3, T3, B1, B2 | - |  |
| FE-38: About, Privacy, Terms and footer | Should | D15, D16, D17, D18, D19, D20, D21, D22, B1, B2 | - |  |
| FE-39: Page not found | Should | D23, T4, B1, B2 | - |  |

**Character Selection and Navigation**

| Requirement | Priority | Tests | Unit | Notes |
|---|---|---|---|---|
| FE-07: A card for each god | Must | Q1 | - |  |
| FE-08: Name and picture on each card | Must | B4 | - | Nora's Pantheon page: only a quick check in four browsers (all 18 cards shown) |
| FE-09: Zeus card opens the chat | Must | T10 | - |  |
| FE-10: Clouds on the way to the chat | Should | T10, B7 | - |  |
| FE-11: Back to the god selection | Must | N3, T11 | - |  |
| FE-12: Clouds on the way back | Should | T11 | - |  |
| FE-13: Olympians, Titans and Primordials | Must | - | - | Nora's Pantheon page: not in this log |
| FE-40: A page for each god | Should | B6 | - | Nora's god pages: only a quick check of one page (Aphrodite) in four browsers |
| FE-41: "Did you know?" fact | Could | T5 | `mythFacts.test.js` |  |

**Conversational Interface**

| Requirement | Priority | Tests | Unit | Notes |
|---|---|---|---|---|
| FE-14: Chat with Zeus | Must | J6, B7 | - |  |
| FE-15: A box to type in | Must | J6 | - |  |
| FE-16: Send button and Enter | Must | J6, B7 | - |  |
| FE-17: Replies shown in order | Must | J6 | - |  |
| FE-18: Reply when Zeus doesn't understand | Must | - | - | What Zeus says is decided by the server (Nick's): not in this log |
| FE-19: Zeus's name and picture | Must | - | - | Nora's chat page: not in this log |
| FE-20: Waiting for a reply | Should | J7 | - |  |
| FE-21: Empty and long messages | Must | J11 | - |  |
| FE-22: Scrolls to the newest message | Should | - | - | Nora's chat page: not in this log |
| FE-23: Start again | Should | T14 | - |  |
| FE-24: Example questions | Won't (this time) | - | - | Won't (this time): taken out before testing |
| FE-25: Retry | Should | T13 | - |  |
| FE-42: Guest gods beside Zeus | Should | T14 | - |  |
| FE-43: Zeus's poses and typing | Should | Z6 | - |  |
| FE-44: Conversation kept | Should | J10, D6 | - |  |

**Gift and Relationship System**

| Requirement | Priority | Tests | Unit | Notes |
|---|---|---|---|---|
| FE-26: The gifts you can give | Must | T9 | - |  |
| FE-27: Give Zeus a gift | Must | T9 | - |  |
| FE-28: New favour shown after a gift | Must | J9 | - |  |
| FE-29: Zeus refuses to talk when favour is too low | Must | - | - | What Zeus says is decided by the server (Nick's): not in this log |
| FE-30: Liked or disliked gift | Should | S9, S10 | - |  |
| FE-45: Offerings counter | Could | T9 | - |  |
| FE-46: Favour change floats up | Could | T8, T9 | - |  |

**Quizzes**

| Requirement | Priority | Tests | Unit | Notes |
|---|---|---|---|---|
| FE-47: A quiz for each god | Should | PR13, Q1, Q2, Q3, Q4, Q5, Q6, Q7, Q9, Q15, Q16, Q17, Q18, Q19, Q20, Q21, Q22, Z10, Z11, Z16, B5 | - |  |
| FE-48: Zeus's quiz changes his favour | Should | Q6, Q7, Q8, Z9, T8 | - |  |
| FE-49: A gift for 3 or more right | Should | Q10, Q11, Q12, Z12, Z13, Z14, Z15, D5 | - |  |
| FE-50: Quiz from Zeus's chat | Should | D1, D2, D3, D4, D5, D6 | - |  |
| FE-51: Perfect-score celebration | Could | T6 | - |  |

**User Profile**

| Requirement | Priority | Tests | Unit | Notes |
|---|---|---|---|---|
| FE-31: Profile page | Must | N3, PR1, B8 | - |  |
| FE-32: Relationship with Zeus on the Profile | Must | PR3, Z5, Z7, Z8, Z19, D7, B8 | `relationship.test.js`, `zeusPoses.test.js` |  |
| FE-52: Profile pictures | Should | PP1, PP2, PP3, PP4, PP5, PP6, PP7, PP8, M7 | - |  |
| FE-53: Gifts on the Profile | Should | PR4, D11, D12, D13 | - |  |

**Sound**

| Requirement | Priority | Tests | Unit | Notes |
|---|---|---|---|---|
| FE-54: Sound effects and on/off | Could | S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16 | - |  |

**Non-functional requirements**

| Requirement | Priority | Tests | Unit | Notes |
|---|---|---|---|---|
| NFR-01: 360 px to 1920 px, no sideways scrolling | Must | R17, L12, N4, H5, PR9, PP8, Q20, J15, Z4, Z17, D13, D24, S15, T16, B1, B2, B4, B8 | - |  |
| NFR-02: Readable text, 4.5 to 1 contrast | Must | PR10, Q21, C8 | - |  |
| NFR-03: Keyboard only | Must | R15, R16, L7, N5, H7, PR12, PP5, Q18, Z16, D4, D10, D17, S11 | - |  |
| NFR-04: Reduce motion | Should | R18, H6, Q19, Z4, T7, T12 | - |  |
| NFR-05: Reply shown within 1 second | Should | - | - | Not measured. Zeus's reply starts appearing as soon as it arrives, then types out over up to 3 seconds (FE-43) |
| NFR-06: Clear message when the server is down | Must | R11, L6, F4, P5, PR7, PP6, Q15, Q16, M6, J14, Z15, D23, S14 | `favour.test.js`, `soundEffects.test.js` |  |
| NFR-07: Reusable components | Should | - | - | Checked by reading the code, not a test: `FormCard`, `SingleInput` and `CloudGate` are shared by 4 pages each and `InfoPage` by 4 more |
| NFR-08: Consistent look | Should | N1, C1, B10 | - |  |
| NFR-09: Feedback on buttons | Should | R12, L5, D17, C6 | - |  |
| NFR-10: Typed text shown as plain text | Must | L9, Security | - |  |
| NFR-11: No secrets in the code | Must | Security | - |  |
| NFR-12: No crash on odd server replies | Must | PR8, PP7, Q17 | `relationship.test.js`, `zeusPoses.test.js`, `favour.test.js`, `avatars.test.js`, `serverReplies.test.js`, `soundEffects.test.js` |  |
| NFR-13: Only the personal data needed | Must | D19 | - |  |
| NFR-14: No passwords saved in the browser | Must | R14, L8, Security | - |  |
| NFR-15: Page titles | Should | T1, T2 | `pageTitles.test.js` |  |
| NFR-16: Skip link | Should | D14, T15 | - |  |

---

## Problems found

### Still open

None. The last one (the Gods page had no "main" landmark) was fixed on 10 December.

### Fixed since the first run

- **T14: Start again left Send switched off** (10 December): pressing it without leaving the
  chat first meant Zeus's greeting never said it had finished typing, so the chat kept waiting.
  Fixed the same day (commit `6c4c020`) and the re-test passed.
- **The Gods page had no "main" landmark** (9 December): now marked (PR #90). Test T15 found the
  skip link working there, and Lighthouse gave it 100 for accessibility.
- **The `Chat.jsx` test line** that saved a chat message on every page load (29 November):
  removed from the code by 7 December. Lighthouse on 9 December gave Best Practices 100 on every
  page again.
- **D9: Profile info boxes covered the next god** (9 December): the info now opens inside the god
  or gift itself (commit `529b0ee`), and the re-test passed the same day.
- **SEO 83 / 67** (29 November): the site now has a description for search engines and a
  `robots.txt`, and every page scored 100 for SEO on 9 December.

- **J3: a wrong password logged you in** (6 December): fixed in Nick's server. Test Z18
  found the wrong password refused on 7 December.
- **J5: new players had no favour, so they couldn't chat** (6 December): fixed in Nick's
  server. Log in now sends back the player too. Test Z5 found a new player at 50 with Zeus.
- **J9: the quiz and Profile showed a different favour from the chat** (6 December): the quiz
  and Profile now use the real server (7 December). Test Z19 found 50 on both.

- **The gods page scrolled sideways on small phones** (found on 22 November): fixed in
  Nora's new gods page. Tests N4 and Q20 found no sideways scrolling.
- **F3: Forgot password could show who has an account** (found on 27 November): fixed on
  6 December. The page now gives the same reply for every email; tested again with the
  real server.

### Bugs we found and fixed while building

Testing didn't only happen at the end. We checked every push as we built it, and these are
the problems that turned up and got fixed along the way:

| Found in | Problem | How it was fixed |
|---|---|---|
| Registration (the first version) | The captcha always failed, because the check was being given nothing to compare | Fixed in commit `a904bcc` |
| Registration (the first version) | Typing an email with no @ made the page crash | The email check was rewritten in commit `5362451` |
| Registration (the first version) | Every box had the same id and the password was shown as plain text | `SingleInput` got its own id per box and a password type in commit `509ae6f` |
| Registration (the first version) | Errors popped up in `alert()` boxes | Messages appear on the page instead (commit `a904bcc`), then under each box (commit `5362451`) |
| Navbar | The links were pale purple on a pale sky, which was hard to read (1.72 to 1, needs 4.5 to 1) | The new navbar uses dark text on cream |
| Homepage | The oak wreath picture wasn't centred | The pictures were re-cut around the artwork |
| Profile | The section headings turned almost white in dark mode | They now always use the dark colour |
| Profile | Two god pictures (Atlas, Prometheus) had their faces cut off | Re-cut around the faces |
| Quiz | Going straight from one god's quiz to another (for example with the Back button) kept the first quiz's answers and score | Each god now starts a fresh quiz (test Q22) |
| Quiz | The angry-god warning's tinted background dropped the text contrast to about 4.4 to 1 | The tint was removed (now 5.3 to 1, test Q21) |
| Profile pictures | The database stores the picture as a number, but the pages used names | The pages now turn each picture into its number when talking to the server (commit `41b9802`, test M7) |
| Quiz | After the real-server change, the keyboard focus was lost at the end of a quiz instead of moving to the score | Fixed in commit `d3906c4` (test Z16) |
| Log in, Register | When merging into `main`, both pages clashed with Alex's server code | Alex's code was kept exactly, with our layout and "go to the gods page" added (commit `b0984c6`, tests M1-M8) |
| Profile | A gift's info box ran off the bottom of the page, over the Log out button | Gift boxes opened above the gift; since the D9 fix the info opens inside the gift's card (test D12) |
| Footer | A footer link at the bottom of the homepage opened the new page part of the way down, because the homepage scrolls smoothly | The reading pages jump to the top straight away (test D16) |
| Skip link | The link pointed at `#main`, which didn't exist, so Lighthouse marked pages down | Every page's main area has `id="main"` (commit `b24ea4b`, test D14) |

---

## What we haven't tested yet

- **The parts waiting for the server.** 2 tries a day, best quiz scores and "Met in Zeus's chat"
  are switched off until the server can save them. They need testing once those routes exist.
  (The quiz changing Zeus's favour now works with the real server: tests T8 and T9.) Profile pictures were not tested again with the real
  server.
- **Guest gods and offerings in full.** Other gods beside Zeus and making an offering are Nora's
  chat work. This log only touches them on the way (a guest god leaving in T14, an offering in
  T9); her own checks cover the rest.
- **Staying logged in after a refresh.** Refreshing the page logs you out at the moment.
  Keeping you logged in needs a login session on the server.
- **Listening to the sounds.** The sound tests (S1-S16) check which sound plays, when and how
  loud, not what it sounds like. Someone should listen through on a laptop and a phone, and check
  that two sounds close together (for example clicking quickly through a goddess's quiz, whose
  approval sound is 3 seconds long) don't get annoying.
- **Delete account.** The button was tried when it was built (6 December) but isn't written up
  in this log yet (FE-36).
- **A real iPhone.** Chrome, Edge, Firefox and Safari were all tested on a Mac on 14 December
  (tests B1-B10). Safari on an iPhone uses the same engine, but a quick try on a real phone is still
  worth doing.
- **A real screen reader.** Lighthouse checks the labels and descriptions, but nobody has
  gone through the pages with VoiceOver yet.
- **Real people.** The UX document plans user testing (register, pick a god, chat, give a
  gift, check the profile). That's a team task once chat and gifts are finished.

---

## Final summary

- **Requirements:** 61 of the 69 front-end requirements we plan to meet have at least one test
  (see "Requirements coverage"). The rest are on Nora's pages, decided by the server, or listed
  under "What we haven't tested yet".
- **217 unit tests** (Vitest), all passing in under a second, for the form checks, the
  favour rules, Zeus's pictures, the profile pictures, reading the server's replies, the
  sound effects, the page titles and the "Did you know?" facts. Three
  mistakes put in on purpose were each caught by the right tests.
- **215 tests** across 9 pages, the merged `main`, the whole journey with the real server, the
  "Zeus only" changes, the 9 December changes (the chat's quiz button, the Profile's info
  boxes and the reading pages), the sound effects, the tab icon and mouse pointer, and the
  finishing touches with Retry and Start again (10 December) and the browser compatibility
  check in Chrome, Edge, Firefox and Safari (14 December), **214 passed**. J3 (in the server
  code) passes now (Z18). D9 (an info box covering the next god on the Profile) was found, fixed
  and passed again on 9 December, and T14 (Start again leaving Send switched off) on 10 December. Every page was also checked by hand on its key tests (the "By
  hand" column).
- **The real server:** registering, logging in, Forgot password, chatting with Zeus, starting a
  quiz from the chat, the quiz (Zeus's favour and saving gifts) and the Profile all work with the
  real server and database (tests J1-J15, Z1-Z19 and D1-D13).
- **Accessibility:** 100 in Lighthouse on all our pages (9 December), keyboard-only use works
  everywhere, a skip link on every page, contrast is above 4.5 to 1, and "reduce motion" is respected.
- **Phones to big screens:** no sideways scrolling from 360 to 1920 pixels on any page.
- **Browsers:** every public page and the whole journey work the same in Chrome, Edge, Firefox and
  Safari (tests B1-B10, 14 December), with a screenshot of every page in a real window of each.
  Internet Explorer isn't supported (Microsoft retired it in 2022).
- **Security:** nothing typed by players is turned into page code, no passwords are saved
  in the browser, and there are no secrets in the code.
- **No problems left in our pages:** D9 (the Profile's info boxes covering the next god) was
  fixed the same day it was found. F3 on Forgot password was fixed and passed again on
  6 December, and J3, J5 and J9 were fixed by 7 December (tests Z5, Z18, Z19).
