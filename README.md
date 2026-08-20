# SUULANTA Ayurveda & Panchakarma Clinic

Runnable Next.js starter for the SUULANTA clinic website.

## Requirements

- Node.js 20.9+
- npm 10+

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000 or http://localhost:3000/en.

The current build runs in **demo mode**. The booking API validates the request and returns success without requiring PostgreSQL, so the UI can be previewed immediately.

## Production build

```bash
npm run typecheck
npm run build
npm start
```

## Database

The Prisma schema in `prisma/schema.prisma` is retained as the planned PostgreSQL model. Before collecting real patient/customer data, connect a production PostgreSQL database, install/configure Prisma, add server-side validation and authentication, and run migrations.

## Important

Do not commit `.env` or real secrets to GitHub. Use `.env.example` as the template.

Do not publish demo testimonials, placeholder product data, or unreviewed medical content as genuine clinic information.
