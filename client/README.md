
# AfterClass Kigali

After-school clubs for parents and teenagers in Kigali. Visitors can search and filter clubs, compare monthly prices, open a club's details, and build a weekly plan that warns them about time clashes.

Built for the Ishvexa Hub Web Development Internship (November to December 2026). This is a  project of  booking service.

live demo: https://afterkigali.netlify.app/

## What you can do on the site

- **Home:** a hero that changes every 6 seconds, a search bar, a welcome section, eight activity links, and featured clubs.
- **Clubs:** search by keyword and filter by activity, age group, day, area, and a monthly budget slider. Sort by price or name. Active filters show as removable chips. A clear message appears when nothing matches.
- **My weekly plan:** add clubs to a plan, see the monthly total and a timetable, and get a warning when two clubs overlap in time.
- **sign-in:** create an account with a nickname and password so each person keeps their own plan.
- **About:** the purpose of the site, how to use it, and a contact form that sends nothing.
- **Reliable data:** the club list loads while the site runs, with loading, empty, error, and retry states, and every record is checked before it is shown.

## Tech

- **Languages:** HTML, CSS, JavaScript (JSX)
- **Framework and tools:** React 18, Vite, React Router, Tailwind CSS v4, Git
- **Icons and fonts:** Lucide icons, Fredoka and Figtree fonts (installed through npm)

## Setup

1. Install Node.js (LTS version).
2. Install the packages:
   ```
   npm install
   ```
3. Start the site:
   ```
   npm run dev
   ```
4. Open the address shown in the terminal (usually http://localhost:5173).

Other commands:

| Command | What it does |
|---|---|
| `npm run build` | Builds the site into the `dist` folder |
| `npm run preview` | Shows the built site locally |

No automated test or lint commands are set up. Testing is done by hand, and the records are in the `docs` folder.

## Pages and addresses

| Address | Page |
|---|---|
| `/` | Home |
| `/clubs` | Clubs, with search and filters |
| `/plan` | My weekly plan |
| `/login` and `/register` | Sample sign-in and registration (one file, `Auth.jsx`) |
| `/about` | About and contact |

The filters live in the page address, so a filtered view can be shared as a link. For example: `/clubs?activity=sports&age=10-13&price=18000`.

## Folder structure

```
afterclass-kigali/
├── docs/                     data schema, source log, link-check record, test records
├── public/
│   ├── data/clubs.json       the club records (loaded while the site runs)
│   └── favicon.svg
├── src/
│   ├── components/           Header, Footer, HeroSlideshow, SearchBar, Welcome,
│   │                         ActivityStrip, FeaturedClubs, ClubCard, FilterPanel,
│   │                         ActiveFilters, AddToPlanButton, AccountItems,
│   │                         ContactForm, ShapesCollage, DataStatus
│   ├── context/              AuthContext, PlanContext, ClubsContext
│   ├── data/activities.js    the eight activities, age groups, and areas
│   ├── hooks/usePageTitle.js
│   ├── lib/                  filterClubs.js, plan.js, auth.js, clubsData.js
│   ├── pages/                Home, Clubs, Plan, Auth, About, NotFound
│   ├── App.jsx               layout and routes
│   ├── index.css             design tokens and base styles
│   └── main.jsx              app entry
├── index.html
└── package.json
```

The rules are kept apart from the screens: `filterClubs.js` holds the search and filter rules, `plan.js` holds the monthly total and clash rules, `clubsData.js` loads and checks the data, and the pages only display the results.

## Club data

The data is in `public/data/clubs.json`. The fields, the rules, and what happens to bad records are in `docs/data-schema.md`.

To see each data state while developing, add one of these to the Clubs address (they work only with `npm run dev`):

| Address | Shows |
|---|---|
| `/clubs?simulate=slow` | The loading state |
| `/clubs?simulate=empty` | The empty state |
| `/clubs?simulate=broken` | Records that are left out |
| `/clubs?simulate=error` | The failure state with Try again |

## Design

Colours and fonts are defined once in `src/index.css`.

| Role | Colour |
|---|---|
| Primary (raspberry) | `#D6336C` |
| Dark primary, for text links | `#B02458` |
| Secondary (cocoa) | `#5C3A2E` |
| Highlight (butter) | `#FFE066` |
| Alerts (brick) | `#B3261E` |
| Page (ivory) | `#FFFBF5` |
| Soft fills (rose sand) | `#F8E1E7` |

No photographs are used. The hero and the welcome picture are made from shapes and colours.

## Accessibility

- Semantic landmarks, a skip link, and one main heading on every page
- A visible focus outline on every link, button, and field
- Labels on every form field, and errors announced to screen readers
- The mobile menu and the Filters button report whether they are open, and Escape closes them
- The hero stops moving when the visitor's device asks for reduced motion
- Time clashes are marked with the word "Clash", not only with colour

## Privacy and the sample sign-in

- The sign-in asks for a nickname and a password only. It asks for no email and no real name.
- Accounts and plans are saved in the visitor's own browser (`localStorage`). Nothing is sent to a server.
- Passwords are never saved as plain text. Each one is salted and hashed in the browser. This is still a practice sign-in and **not real security**, because there is no server. Please do not use a real password.
- The contact form on the About page does not send a message.

## Known limitations

- The club list is a local file, so there is no live data source.
- The sign-in works in one browser only, and signing in on another device shows a different account list.
- Clubs without a time set can never be reported as a clash, because the site cannot know.
- The hero slideshow has no pause button yet.

## Credits

Fonts, icons, libraries, and other assets are listed in `docs/source-log.md`.

