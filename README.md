# FixMate

FixMate connects customers with technicians for device and home appliance repairs. Customers follow a job through completion and pay the technician’s final quote through Stripe test Checkout.

**Assignment 9 · Category 006**  
**Live URL** — pending production configuration and verification.  
**API source** — https://github.com/imamul-dev/fixmate-a9-server

## Features

- Twelve seeded repair listings across seven categories. The homepage highlights the latest six available, approved services. Browse supports shareable server-side search, category/mode filters and price/date ordering.
- BetterAuth email registration and login, session-backed JWTs, role-aware navigation and profile editing with ImgBB uploads.
- Customers submit repair details, track jobs, cancel requested jobs, pay completed jobs and see payment history.
- Technicians manage listings, toggle availability, handle requests and set the final amount. Editing a service returns it to moderation.
- Admins review listings, manage account roles and inspect bookings, transaction records and revenue.
- Responsive layouts, loading states, custom errors, accessible dialogs, status badges, inline feedback and overview charts.

## Run locally

Use Node.js 22.16+ or 24. Start the Express API and seed its MongoDB database using the server README. Run the following in this repository.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. The server's PUBLIC_ORIGIN must match the browser origin. Set API_ORIGIN in .env.local to the Express origin (default http://localhost:4000). Production uses the same-origin /api proxy. Set API_ORIGIN before running npm run build.

## Assignment demo logins

| Role | Local seeded email | Password environment variable |
| --- | --- | --- |
| Admin | admin@fixmate.example | SEED_ADMIN_PASSWORD |
| Technician | farhana@fixmate.example | SEED_TECH_PASSWORD |
| Customer | rafi@fixmate.example | SEED_CUSTOMER_PASSWORD |

Use the matching SEED_*_PASSWORD values when seeding the assignment database. The second technician is tanvir@fixmate.example and uses the technician seed password.

## Packages

Next.js App Router, React, React DOM, Tailwind CSS, @tailwindcss/postcss, daisyUI and lucide-react. All illustrations are included under public/media.
