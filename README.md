# AfterClass Kigali

A directory of after-school clubs for parents and teenagers in Kigali. Visitors can search and filter clubs, compare monthly prices, and build a weekly plan that warns them about time clashes.

Built for the Ishvexa Hub Web Development Internship (November to December 2026). This is a learning project. It is not a real booking service and it is not an official product.

> All clubs, prices, times, and contact details are fictional sample information. Nothing on the site takes payments or sends emails. Please do not enter real personal details.

## Live preview

- **Frontend (Netlify):** https://afterkigali.netlify.app/
- **Backend API (Render):** [add your Render address here, or delete this line]


## What you can do on the site

- **Home:** a hero that changes every 6 seconds (with a pause button), a search bar, a welcome section, eight activity links (a swipeable carousel on phones), and featured clubs.
- **Clubs:** search by keyword and filter by activity, age group, day, area, and a monthly budget slider. Sort by price or name. Active filters show as removable chips, and a clear message appears when nothing matches.
- **My weekly plan:** add clubs to a plan, see the monthly total and a timetable, and get a warning when two clubs overlap in time. Plans are saved to your account in the database.
- **Sign-in:** create a sample account with a nickname and password. No email and no real name are asked for. Passwords are hashed before they are saved.
- **About:** the purpose of the site, how to use it, and a contact form that saves messages to the database. No email is sent.
- **Reliable data:** the club list loads while the site runs, with loading, empty, error, and retry states, and every record is checked before it is shown.

## Tech stack

This is a monorepo with a client (frontend) and a server (backend).

| Part | Technology |
|---|---|
| Languages | HTML, CSS, JavaScript |
| Frontend | React 18, Vite, React Router, Tailwind CSS v4, Lucide icons |
| Backend | Node.js 20 or newer, Express 4, Mongoose, JSON Web Tokens, bcryptjs, Zod |
| Database | MongoDB Atlas (free cluster) |
| Hosting | Netlify (frontend), Render (backend) |

## Setup and installation (local)

### Prerequisites

- Node.js LTS (version 20 or newer)
- A MongoDB Atlas account (free), or a local MongoDB server

### 1. Get the code

```bash
git clone https://github.com/mahoro-belyse/AfterKigali.git
cd AfterKigali
```

### 2. Start the backend

```bash
cd server
npm install
```

Create a file named `.env` in the `server` folder (use `.env.example` as a template):

```env
PORT=3001
NODE_ENV=development
CLIENT_ORIGIN=http://localhost:5173
JWT_SECRET=your_long_random_secret_of_at_least_32_characters
MONGODB_URI=your_mongodb_connection_string
```

Then run:

```bash
npm run dev
```

The server runs at http://localhost:3001. On its first run it adds the 8 sample clubs to the database.

### 3. Start the frontend

Open a second terminal:

```bash
cd client
npm install
```

Create a file named `.env.local` in the `client` folder:

```env
VITE_USE_BACKEND=true
VITE_API_URL=http://localhost:3001
```

Then run:

```bash
npm run dev
```

The site runs at http://localhost:5173.

If `VITE_USE_BACKEND` is left out, the client runs on its own in static mode: clubs come from a local file and accounts and plans stay in the browser. This is the quickest way to see the site without a database.

### Other commands

| Where | Command | What it does |
|---|---|---|
| client | `npm run build` | Builds the site into the `dist` folder |
| client | `npm run preview` | Shows the built site locally |
| server | `npm start` | Starts the server without auto-restart |
| server | `npm test` | Runs the API tests |

No lint command is set up. The client has no automated tests, so it was tested by hand (see Testing).

## Environment variables

**Server (`server/.env`)**

| Variable | Meaning |
|---|---|
| `PORT` | Port the server listens on (default 3001) |
| `NODE_ENV` | `development` or `production` |
| `CLIENT_ORIGIN` | The one frontend address allowed to call the API (CORS) |
| `JWT_SECRET` | Secret used to sign sign-in tokens, at least 32 characters |
| `MONGODB_URI` | MongoDB connection string |

**Client (`client/.env.local`, or Netlify environment settings)**

| Variable | Meaning |
|---|---|
| `VITE_USE_BACKEND` | `true` to use the backend, left out for static mode |
| `VITE_API_URL` | The backend address, for example `http://localhost:3001` |

Secrets stay in `.env` files and in the hosting settings. They are never committed to GitHub.

## Deployment

- **Database:** MongoDB Atlas (free cluster). The network access list allows `0.0.0.0/0` so that Render can connect. This is acceptable only for a learning project with a strong database password and sample data.
- **Backend:** Render (web service). It reads its settings from environment variables.
- **Frontend:** Netlify, with the base directory set to `client`. `VITE_USE_BACKEND` and `VITE_API_URL` are set in the Netlify environment settings.

## Folder structure

```text
AfterKigali/
├── client/                   React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/       Header, Footer, HeroSlideshow, SearchBar, ClubCard,
│   │   │                     FilterPanel, ActivityStrip, ContactForm, and more
│   │   ├── context/          Auth, Plan, and Clubs contexts
│   │   ├── lib/              api.js, filter, plan, and data helpers
│   │   ├── pages/            Home, Clubs, Plan, Auth, About, NotFound
│   │   └── main.jsx
│   ├── vite.config.js
│   └── package.json
├── server/                   Express backend
│   ├── src/
│   │   ├── data/             Seed data for the clubs
│   │   ├── middleware/       Sign-in guard, error handler, rate limits
│   │   ├── models/           Mongoose models (User, Club, Plan, Message)
│   │   ├── routes/           API endpoints
│   │   ├── services/         Business rules
│   │   ├── utils/            Helpers
│   │   ├── app.js            Express app setup
│   │   ├── config.js         Checks the environment variables
│   │   ├── db.js             MongoDB connection
│   │   └── server.js         Starts the server
│   ├── tests/                API tests (node:test and supertest)
│   └── package.json
├── docs/                     Data schema, source log, link-check and test records
└── README.md
```

## API endpoints

All routes start with `/api`.

| Method | Endpoint | What it does |
|---|---|---|
| GET | `/health` | Checks that the server is running |
| GET | `/clubs` | Returns the clubs. Supports `q`, `activity`, `age`, `day`, `area`, `price`, and `sort`. |
| POST | `/auth/register` | Creates an account and signs the user in |
| POST | `/auth/login` | Signs in |
| POST | `/auth/logout` | Signs out |
| GET | `/auth/me` | Returns the signed-in user |
| GET | `/plan` | Returns the signed-in user's club plan |
| PUT | `/plan` | Saves the signed-in user's plan (up to 8 clubs) |
| POST | `/contact` | Saves a contact message. No email is sent. |

Errors always have this shape: `{ "error": { "code": "...", "message": "...", "fields": { } } }`. The `fields` part appears only for validation errors.

## Data

- The club list is 8 fictional sample clubs, one for each of the 8 activities. They are added to the database on the first run of the server and are also kept in a local file for static mode.
- Contact emails use `example.com`, which cannot reach a real person.
- Kigali neighbourhood names are used only as locations. The clubs in them are invented.
- The data fields and rules are in `docs/data-schema.md`.

## Accessibility

- Semantic landmarks, a skip link, and one main heading on every page
- A visible focus outline on every link, button, and field
- Labels on every form field, with errors announced to screen readers
- The mobile menu and the Filters button report whether they are open, and Escape closes them
- A pause button on the hero slideshow, which also stops moving when the device asks for reduced motion
- Page changes are announced and the page scrolls back to the top
- Time clashes are marked with the word "Clash", not only with colour

## Testing

- **Server:** `npm test` in the `server` folder runs the API tests.
- **Client:** tested by hand. The records are in `docs/`: the link-check record, the test cases for the search and filters, the tester feedback, the defect log, and the responsive, browser, keyboard, and accessibility checks.

## Security and privacy

- Passwords are hashed with bcryptjs (cost 10) and are never saved or logged as plain text.
- Sign-in uses a signed token in an `httpOnly` cookie. In production the cookie is `secure` with `sameSite: none`, because the frontend and the backend are on different domains.
- Requests are limited (10 per minute for sign-in routes and 5 per minute for the contact form). Helmet sets secure headers, and CORS allows only the frontend address.
- Every input is checked with Zod before it is used.
- `.env` files are never pushed to GitHub.
- Only a nickname and a password are asked for when creating an account. Please use invented details and a password you do not use anywhere else. Sample accounts, plans, and messages may be deleted at any time.

## Known limitations

- This is a learning project, not a security-audited service. There is no email check and no password reset.
- Some browsers block cookies that are shared between two different domains, so sign-in on the live preview may fail there. It works locally and in static mode.
- On Render's free plan the first request after a pause can be slow.
- A club with no time set can never be reported as a clash, because the site cannot know.
- The client has no automated tests.

## Credits

Fonts, icons, libraries, and other assets are listed in `docs/source-log.md`. No photographs are used.

