# Capton Visa Point — Backend API

Express + MongoDB API for the website forms, the blog and the admin panel. Requires Node 18+ and pnpm.

## Setup

1. **Install dependencies**

   ```bash
   cd backend
   pnpm install
   ```

2. **Configure `backend/.env`** (never commit this file):

   | Variable | Purpose |
   |---|---|
   | `MONGO_URI` | MongoDB Atlas connection string |
   | `JWT_SECRET` | Long random string used to sign admin tokens (the server refuses to start without it) |
   | `PORT` | Port to listen on (default 5000) |
   | `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Admin login created by the seed script. The password must be 12+ characters. |
   | `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Blog image uploads |
   | `TELECRM_ENTERPRISE_ID`, `TELECRM_ASYNC_TOKEN` | Optional: mirror leads to TeleCRM |

3. **Seed the database** (creates the admin if missing, plus sample blogs if there are none):

   ```bash
   pnpm run seed
   ```

   To change the existing admin's password, update `ADMIN_PASSWORD` and run:

   ```bash
   pnpm run seed -- --reset-password
   ```

4. **Start the server**

   ```bash
   pnpm run dev     # with auto-reload
   pnpm start       # production
   ```

## API endpoints

Public:
- `POST /api/leads` — general enquiry forms
- `POST /api/eligibility` — eligibility check
- `POST /api/service-leads/<form>` — `mbbs-india`, `mbbs-abroad`, `study-abroad`, `work-abroad`, `healthcare-jobs`, `jobs-after-12th`, `technical-jobs`, `hospitality-jobs`
- `GET /api/blogs`, `GET /api/blogs/:id`, `GET /api/blogs/slug/:slug` — published posts only
- `POST /api/auth/login`
- `GET /health` — returns 503 when the database is not connected

Admin (Bearer token):
- `GET /api/{leads|eligibility|service-leads}` with filters, `?page=&limit=` (max 100)
- `GET .../stats`, `GET .../export` (CSV), `PUT .../:id`, `DELETE .../:id`, `POST .../:id/telecrm-retry`
- `GET /api/blogs/admin`, `POST /api/blogs`, `PUT /api/blogs/:id`, `DELETE /api/blogs/:id`
- `GET /api/auth/me`

## Limits

- Login: 10 attempts per 15 minutes per IP + email
- Public form submissions: 20 per hour per IP
- Anonymous requests: 100 per 15 minutes per IP (authenticated admin requests are exempt)
