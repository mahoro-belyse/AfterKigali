# Club data: schema notes, sources, and setup

## Where the data lives
`public/data/clubs.json` is a list of club records. The site loads it while it runs
(a `fetch` request), so it can show loading, empty, success, and failure states.

## Fields
| Field | Required | Rule |
|---|---|---|
| id | Yes | Unique text, letters, numbers, dash or underscore, up to 40 characters (for example `club-001`) |
| name | Yes | Text, 1 to 80 characters |
| activity | Yes | One of the eight activity ids: coding, sports, art, music, tutoring, dance, robotics-science, drama-debate |
| description | No | Text, up to 300 characters |
| area | No | Text, up to 60 characters |
| ageMin, ageMax | No | Whole numbers from 0 to 25, ageMin not above ageMax. Use both or neither. |
| days | No | List of day names (Monday to Sunday) |
| priceMonthly | No | Number from 0 to 1,000,000 (Rwandan francs per month) |
| startTime, endTime | No | Text like `16:30`. The start must be before the end. |
| contact | No | An email address |

## What happens to bad data
- A missing or invalid **required** field: the record is left out and counted. The Clubs page says how many clubs could not be shown.
- A wrong **optional** field: that field is dropped and the club is still shown.
- A repeated `id`: the second record is left out.
- A file that is not a list, is not valid JSON, cannot be reached, or takes more than 8 seconds: the page shows an error with a **Try again** button.
- An empty list: the page says no clubs are listed yet, with a **Check again** button.

## Safety
- All text from the file is shown as plain text. The site never uses `dangerouslySetInnerHTML`, so HTML in a name or description is displayed as words and does not run.
- A contact value is used only if it looks like an email address, so a `javascript:` link cannot get in.
- There are no secrets, API keys, or logins in the data or in the front-end code. The data is public.

## Sources and credits
- All eight club records were written for this project. They are fictional.
- Kigali neighbourhood names are used only as locations. The clubs in them are invented.
- Contact emails use `example.com`, which cannot reach a real person.
- No external API is used, so there are no API limits or attribution requirements.

## Setup
1. Install Node.js (LTS).
2. `npm install`
3. `npm run dev`
4. Open the address shown in the terminal. Edit `public/data/clubs.json` to change the clubs, then reload.

## How to test each data state
| State | Easy way (npm run dev only) | By hand |
|---|---|---|
| Normal data | Open /clubs | |
| Loading | /clubs?simulate=slow (shows for 2.5 seconds) | |
| Empty list | /clubs?simulate=empty | Change the file to `[]` |
| Missing field | /clubs?simulate=broken | Delete `"name"` from one record |
| Failed request | /clubs?simulate=error | Rename the data file, or use browser DevTools, Network tab, Offline, then reload |

The `simulate` switch is removed from production builds. To recover from a simulated error, remove `?simulate=error` from the address.
