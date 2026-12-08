# Link-check record

Check the site and write **Pass** or **Fail** for each row, with the date. Do not fill in a result before you have really tested the link. Copy this file for each full check (for example Week 4, Week 5, Week 6) so you keep the history.

How to check: click or press Enter on each item, look at where you land, then use the browser Back button. For email links, confirm that your email app opens with the right address. Open the browser console (F12) on every page and note any red errors.

## Where and how you checked

Run the checks in each setup you will present or submit. Fill in one line per setup.

| Setup | Address | Date | Browser and version | Screen width | Done |
|---|---|---|---|---|---|
| Local, backend mode | http://localhost:5173 (server running) | | | | |
| Local, static mode | http://localhost:5173 (no `VITE_USE_BACKEND`) | | | | |
| Live preview | https://afterkigali.netlify.app/ | | | | |

## Navigation (on every page)

| Link | Expected | Result | Notes |
|---|---|---|---|
| Skip to main content (press Tab once) | Appears and jumps to the main content | | |
| Logo | Goes to `/` | | |
| Nav: Home, Clubs, About, My plan | Each opens its page and is marked as the current page | | |
| Nav: Sign in and Register (signed out) | Open `/login` and `/register` | | |
| Nav: Sign out (signed in) | Signs out and shows Sign in again | | |
| Menu button (at 360px) | Opens and closes the menu, and Escape closes it | | |
| After clicking a nav link | The new page starts at the top and focus moves to the main content | | |

## Home

| Link | Expected | Result | Notes |
|---|---|---|---|
| Browse clubs | Opens `/clubs` | | |
| Hero pause button | Stops the slides, and Play starts them again | | |
| Search button | Opens `/clubs` with the chosen filters already set | | |
| Try the directory | Opens `/clubs` | | |
| Activity links (all 8) | Each opens `/clubs` with that activity chosen | | |
| Activity dots (phone width) | Each dot jumps to its pair of activities, and the dots follow a swipe | | |
| Featured clubs: contact email (3) | Opens an email to that club | | |
| Featured clubs: Add to plan | Signed out: opens `/login`. Signed in: adds or removes the club. | | |
| See all clubs | Opens `/clubs` | | |

## Clubs

| Link | Expected | Result | Notes |
|---|---|---|---|
| Club cards load | All 8 clubs appear after a short loading state | | |
| Contact email (all 8 cards) | Opens an email to that club | | |
| Add to plan (cards) | Signed out: opens `/login`, then returns here. Signed in: adds or removes. | | |
| Filters button (360px and 768px) | Opens and closes the filters panel | | |
| Filter chips | Removing a chip removes only that filter | | |
| Clear filters | Removes every filter and keeps the sort order | | |

## My plan, sign-in, and registration

| Link | Expected | Result | Notes |
|---|---|---|---|
| Sign in and Create an account (signed out) | Open `/login` and `/register` | | |
| Register with a new nickname | Creates the account and signs in | | |
| Register with a taken nickname | Shows "already taken" beside the field | | |
| Sign in with a wrong password | Shows one message that does not say which part was wrong | | |
| Reload the page while signed in | Still signed in | | |
| Add clubs, reload, then open My plan | The plan is still there (backend mode) | | |
| Sign in on a second browser | The same plan appears (backend mode) | | |
| Remove and Clear plan | Update the plan and the monthly total | | |
| Browse clubs (empty plan) | Opens `/clubs` | | |
| After signing in from Add to plan | Returns to the page you came from | | |

## About and footer

| Link | Expected | Result | Notes |
|---|---|---|---|
| About: Browse clubs | Opens `/clubs` | | |
| About: contact email | Opens an email to the shown address | | |
| Contact form with invalid details | Shows a message beside the wrong field | | |
| Contact form with valid sample details | Shows that the message was saved (backend mode) or that nothing was sent (static mode) | | |
| Footer: Home, Clubs, About | Match the navigation links | | |
| Footer: contact email | Opens an email | | |

## Addresses that should not break

| Address | Expected | Result | Notes |
|---|---|---|---|
| `/something-wrong` | "Page not found" with a link back to Home | | |
| `/clubs/club-001` (the old details page) | "Page not found" | | |
| `/clubs?activity=zzz` | The unknown filter is ignored and all clubs show | | |
| Refresh the page on `/clubs`, `/plan`, and `/about` (live preview) | The page loads again and is not a 404 | | |

## Backend and failure handling

| Check | Expected | Result | Notes |
|---|---|---|---|
| Backend health address (`/api/health`) | Shows `{"status":"ok"}` | | |
| Stop the backend (or go offline in DevTools) and reload Clubs | "We could not load the clubs" with a Try again button | | |
| Press Try again after the backend is back | The clubs load | | |
| Press Add to plan while the backend is off | The change is undone and a message appears under that card | | |
| First visit after the live backend slept | A loading state shows, then the clubs appear | | |
| Sign in on the live preview in a second browser (for example Firefox or Safari) | Works, or the problem is written down in the notes | | |

## Console and files

| Check | Expected | Result | Notes |
|---|---|---|---|
| Console errors on each page | None | | |
| Fonts and icons load | No missing fonts or icons | | |
| Network tab on the live preview | No requests to the wrong address and no blocked requests | | |
| No broken images | There are no photographs, so nothing should be missing | | |

