# payloadcms-demo

A fun project using **Payload CMS** as a backend and **Next.js** as a frontend.  
The backend manages dynamic pages, reusable content blocks, global header/footer, localization, and contact form submissions.  
The frontend renders CMS-driven content and includes live preview support.

---

## Tech Stack

### Backend (Payload CMS)

- Payload CMS (v3)
- MongoDB
- TypeScript
- @payloadcms/db-mongodb
- Sharp
- Drafts & Versions
- Localization (en, hi)
- pnpm

### Frontend (Next.js)

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Shadcn UI
- Axios
- Zod
- React Hook Form
- pnpm

---

## Project Structure

backend/

- blocks (Hero, Feature, Testimonial, CTA)
- collections (Pages, Media, Users, Contact submissions)
- globals (Header, Footer)
- endpoints (Preview endpoint)
- payload.config.ts

frontend/

- app (pages, preview route, contact page)
- components (blocks, layout, forms)
- lib (CMS fetchers, validation)
- tailwind + config files

---

## Backend Setup

Install dependencies:

```
cd backend
pnpm install
```

Create `.env`:

```
DATABASE_URI=mongodb://127.0.0.1/your-database-name
PAYLOAD_SECRET=YOUR_SECRET_HERE
PAYLOAD_PUBLIC_SERVER_URL=http://localhost:3000
PAYLOAD_PUBLIC_FRONTEND_URL=http://localhost:4000
```

Start backend:

```
pnpm dev
```

Backend URLs:

- http://localhost:3000/admin
- http://localhost:3000/api

---

## Frontend Setup

Install dependencies:

```
cd frontend
pnpm install
```

Create `.env.local`:

```
NEXT_PUBLIC_CMS_URL=http://localhost:3000
NEXT_PUBLIC_DEFAULT_LOCALE=en
NEXT_PUBLIC_FALLBACK_LOCALE=hi
```

Start frontend:

```
pnpm dev
```

Frontend URL:

- http://localhost:4000

---

## Scripts

### Backend Scripts

```
pnpm dev
pnpm build
pnpm start
pnpm generate:types
pnpm generate:importmap
```

### Frontend Scripts

```
pnpm dev
pnpm build
pnpm start
pnpm lint
```

---

## Environment Variables Summary

### Backend

```
DATABASE_URI=mongodb://127.0.0.1/your-database-name
PAYLOAD_SECRET=YOUR_SECRET_HERE
PAYLOAD_PUBLIC_SERVER_URL=http://localhost:3000
PAYLOAD_PUBLIC_FRONTEND_URL=http://localhost:4000
```

### Frontend

```
NEXT_PUBLIC_CMS_URL=http://localhost:3000
NEXT_PUBLIC_DEFAULT_LOCALE=en
NEXT_PUBLIC_FALLBACK_LOCALE=hi
```
