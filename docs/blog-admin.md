# Blog admin: setup and running

The blog is managed from `/admin`. Posts and photos are stored in a **MySQL** database that belongs to the
site. There is no outside CMS. Built and tested on MySQL 8.0. The same code runs on Hostinger and on a VPS; only the settings differ.

## Where the code is

| Folder | What it is |
|---|---|
| `backend/` | All the server logic: database (`db.ts`), posts and validation (`posts.ts`), login (`auth.ts`), photo processing (`media.ts`), API helpers (`http.ts`). No pages or screens in here. |
| `src/app/api/admin/` | The JSON API (`/api/admin/*`): thin routes that call `backend/`. |
| `admin/` | The admin panel: its own small React app with its own `package.json` and build. It only talks to the API. |
| `src/app/blog/`, `src/app/page.tsx` | The public blog pages, which read posts through `backend/posts.ts`. |

The admin is built into `public/admin-app` and served at `/admin`. `npm run build` builds the admin first, then the website,
so the normal deploy command is enough. To work on the admin alone: run the site (`npm run dev`), then `npm run dev:admin`
and open http://localhost:5173/admin-app/

## Settings (environment variables)

See `.env.example`. Nothing secret is stored in the code.

| Setting | Meaning |
|---|---|
| `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` | MySQL connection. Or use one `DATABASE_URL=mysql://user:pass@host:3306/name`. |
| `MEDIA_STORAGE`, `MEDIA_DIR` | Where photos are kept: `db` (default, inside the database) or `disk` (files in the folder `MEDIA_DIR`). See "Photo storage" below. |
| `SESSION_SECRET` | Random string, 32+ characters, that signs login cookies. Admin login is refused without it in production. |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Used once, to create the first admin when none exists. Remove them afterwards. |

Generate a secret: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`

## Hostinger (now)

1. hPanel > **Databases > MySQL Databases**: create a database and a user, and note the host, name, user and password.
2. hPanel > the Node.js app > **Environment variables**: add the settings above.
3. Redeploy. The tables are created automatically the first time the site or admin touches the database.
4. Open `https://<your domain>/admin`, log in with `ADMIN_EMAIL` / `ADMIN_PASSWORD`, then change the password
   under **Account** and delete `ADMIN_PASSWORD` from the settings.

## VPS (later)

1. Install MySQL 8, create a database and a user with rights only on that database.
2. Run the app with Node 20+ behind Nginx with HTTPS (login cookies are `Secure` in production, so use `https://`).
3. Put the same settings in the app's environment. Photos live in the database, so there is no uploads folder to move.
4. To move from Hostinger: `mysqldump` the Hostinger database, import it on the VPS, point the settings at it.

## Photo storage

- **`MEDIA_STORAGE=db` (default):** photos are stored inside the database. Nothing else to set up; a database backup includes them.
- **`MEDIA_STORAGE=disk`:** photos are real `.webp` files (`<id>.webp` and `<id>-s.webp`) in `MEDIA_DIR`. Use a folder **outside** the app
  folder so a redeploy cannot delete it, make it writable by the app's user, and back it up together with the database.
- Every photo remembers where its file is, so you can change the setting at any time. Older photos keep working from where they were saved.
- To move existing photos over: `node --env-file=.env.local scripts/media-move.mjs disk` (database to folder) or `... db` (folder to database).
  Add `--dry` to preview. Run it with the same settings the site uses.
- Moving from Hostinger to the VPS: export the database and import it, set the same settings, and if photos are in a folder, copy that folder too.

## Backups

With `MEDIA_STORAGE=db`, posts and photos are all in the one database, so a database backup is a full backup. With `disk`, also copy the `MEDIA_DIR` folder.


    mysqldump -u USER -p DB_NAME > blog-backup.sql

Take one before any big change, and on a schedule once the client is publishing regularly.

## Good to know

- Saving in the admin refreshes the blog, the home page and the sitemap immediately.
- Photos are resized to 1800 px wide and converted to WebP when uploaded (a smaller 800 px copy is used on cards).
- A post set to a future date stays hidden until that date.
- Photos that no post uses are cleaned up whenever a post is deleted (photos uploaded in the last day are kept, in case a post is still being written).
- Database changes should only ever add columns or tables, so older code keeps working after a rollback.
- The login locks an email and address for 15 minutes after 6 wrong attempts (reset if the server restarts).
- Changing the password signs out every other login. Writes to the API are refused unless they come from the site itself.

## Bookings and the dashboard

The admin also tracks booking activity. Nothing extra to set up: the two tables (`bookings`, `click_events`) are created automatically, and the same database and environment variables are used.

What is counted:

| Source | What it means |
|---|---|
| Booking widget | A visitor pressed "Begin your stay" with check-in and check-out dates filled in. This is interest, not a confirmed reservation. |
| Enquiry form | After a search, the visitor left their name and a phone or email. That search becomes one enquiry (it is never counted twice). |
| Added by staff | A booking entered by hand in the admin (Bookings, Add a booking): phone, WhatsApp, walk-in. |

The side bar's Reserve, Call, WhatsApp and Email buttons are counted separately as "button clicks" on the dashboard.

- **Dashboard:** today, last 7 days, last 30 days and all-time totals, a 30-day chart, a split by source and resort, and the latest bookings. Cancelled bookings are not counted. Days use Indian time.
- **Bookings page:** search and filter, change a status from the list (New, Confirmed, Cancelled), edit or delete, and **Download for Excel** (a CSV of whatever the filters show).
- **Spam protection:** the public endpoints only accept requests from the site itself, are rate limited per visitor, and the enquiry form has a hidden trap field for bots.
- **When the real booking engine is connected:** the widget's TODO in `src/components/BookingBar.tsx` is where to hand the search to it. The click is already counted before that.

## TripAdvisor review cards

The homepage has a "Loved by our guests" section after Responsible Tourism: one card per resort, with the overall TripAdvisor rating and star row on top, and below it the resort's best review. The code is `src/lib/tripadvisor.ts` (data) and `src/components/sections/TripAdvisorReviews.tsx` (cards).

**Right now (no API key yet):** the cards show the ratings and review counts typed into `LISTINGS` in `src/lib/tripadvisor.ts`, copied from each resort's TripAdvisor page on the date in `MANUAL_AS_OF` (Days 5.0 / 1,733, Riverside 4.8 / 2,379, Hotel 4.9 / 4,294). They are real numbers but do not update by themselves, there is no review text, and the footer line says "as of" that date. To refresh them by hand, edit those numbers and the date.

**To go live** (needs the client's TripAdvisor Content API key, free "Discover" plan):
1. The client opens tripadvisor.com/developers, picks Discover, adds a card, and sends the API key.
2. Add one environment variable in Hostinger and redeploy: `TRIPADVISOR_API_KEY`.
3. The three resorts' TripAdvisor ids are already built in, so nothing else is needed. (To override one, set `TRIPADVISOR_LOCATION_BLANKET_DAYS_THEKKADY`, `..._BLANKET_RIVERSIDE_MUNNAR` or `..._BLANKET_HOTEL_MUNNAR`.)

**How it behaves**
- Each resort uses live data when the key works for it, and falls back to the typed-in numbers if TripAdvisor does not answer, so the section never breaks.
- The best review is the highest star rating (4 stars or more), then the fuller text, then the newest. Long reviews are shortened. Low-rated reviews are never chosen.
- TripAdvisor is called at most once a week per resort (results are cached); visitors never wait on it.
- Review text is shown as plain text, and the links only ever go to a tripadvisor address.
- TripAdvisor's display rules ask for its logo and a link back with its content. The cards link back; add the official TripAdvisor logo if the client's agreement requires it.
