# Content, asset, and service source log

Every asset, library, service, and piece of content used in AfterClass Kigali is listed here. Fill in the dates and the bracketed parts when you have checked each entry. Check each licence on its own website before you submit.

## Content

| Item | Type | Source | Licence | Fictional or real | Date added |
|---|---|---|---|---|---|
| Eight club records (names, descriptions, ages, days, times, areas, monthly prices) | Text and numbers | Written by me | Own work | Fictional | [date] |
| Club contact emails  | Text | Written by me | Own work | Fictional. The `example.com` domain cannot reach a real person. | [date] |
| Kigali neighbourhood names (Kimihurura, Kacyiru, Remera, and others) | Place names | Public place names | Public information | Real places, used only as locations. The clubs in them are invented. | [date] |
| Page text (Home, Clubs, About, sign-in, plan) | Text | Written by me | Own work | Written for this project | [date] |
| About page contact email | Text | Written by me | Own work | Fictional | [date] |
| Test accounts, plans, and contact messages | Data | Made by me and my testers | Own work | Fictional. Invented nicknames and details only. | [date] |

## Design assets

| Item | Type | Source | Licence | Date added |
|---|---|---|---|---|
| AfterClass Kigali logo mark ("AC" square) | Graphic | Made with CSS for this project | Own work | [date] |
| Hero slideshow shapes and stickers | Graphic | Made with CSS for this project | Own work | [date] |
| Welcome and About collages | Graphic | Made with CSS for this project | Own work | [date] |
| Favicon (`favicon.svg`) | Graphic | Made for this project | Own work | [date] |
| Colour palette | Design | Chosen by me | Own work | [date] |

No photographs are used on the site. Stock photos were considered early on and dropped, so there are no photo credits and no images of children.

## Fonts and icons

| Item | Source | Licence | Date added |
|---|---|---|---|
| Fredoka (headings) | `@fontsource/fredoka` on npm | SIL Open Font License 1.1 | [date] |
| Figtree (body text) | `@fontsource/figtree` on npm | SIL Open Font License 1.1 | [date] |
| Lucide icons | `lucide-react` on npm (lucide.dev) | ISC | [date] |

## Libraries and tools

**Frontend (`client`)**

| Item | Use | Licence |
|---|---|---|
| React and React DOM | Building the pages | MIT |
| React Router | Page addresses and links | MIT |
| Vite | Development server and build | MIT |
| Tailwind CSS | Styling | MIT |

**Backend (`server`)**

| Item | Use | Licence |
|---|---|---|
| Express | The web server and routes | MIT |
| Mongoose | Talking to MongoDB | MIT |
| jsonwebtoken | Signed sign-in tokens | MIT |
| bcryptjs | Hashing passwords | MIT |
| Zod | Checking every input | MIT |
| Helmet | Secure HTTP headers | MIT |
| cors | Allowing only the frontend address | MIT |
| cookie-parser | Reading the sign-in cookie | MIT |
| express-rate-limit | Limiting repeated requests | MIT |
| dotenv | Reading `.env` settings | BSD-2-Clause |
| morgan | Request logging in development | MIT |
| supertest | Testing the API (development only) | MIT |

**Other tools:** Git and GitHub (version history), Node.js built-in test runner (`node:test`), Chrome DevTools, [accessibility checker you used, for example axe DevTools or Lighthouse].

## Online services

| Service | Plan | What it is used for | What data it holds | Approval |
|---|---|---|---|---|
| MongoDB Atlas | Free cluster | The database | Sample clubs, sample accounts (nickname and password hash), plans, and contact messages. All fictional. | [Approved by [name] on [date]] |
| Render | Free web service | Hosting the backend | No stored data. Reads its secrets from environment settings. | [Approved by [name] on [date]] |
| Netlify | Free plan | Hosting the frontend | No stored data | [Approved by [name] on [date]] |
| GitHub | Free | The code repository | Code only. No secrets. | Not needed |

The handbook asks for approval before using production services or publishing a public preview. Write the real name and date of the approval above, or remove the service if it was not approved.


## Credentials and private information

- No passwords, API keys, tokens, or personal details are stored in the repository. The `.env` files are listed in `.gitignore`.
- The database password, the database connection string, and `JWT_SECRET` are kept only in `.env` files and in the Render settings.
- Accounts store only a nickname and a bcrypt password hash. No email and no real name are asked for.
- Sample accounts, plans, and messages will be deleted from the database after the internship: [date or plan].