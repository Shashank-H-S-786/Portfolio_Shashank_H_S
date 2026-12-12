# Shashank H S — Developer Portfolio

Personal portfolio built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

## Quick Start

```powershell
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build & Start

> **Note:** Stop any running `npm run dev` process before running `npm run build` so `.next/` is not locked.

```powershell
npm run build
npm start
```

## Customizing Content

- Edit profile details, education, experience, skills, projects, and contact info in `src/data/portfolio.ts`.
- Profile photo and resume PDF live in `public/profile.jpg` and `public/Shashank_H_S_Resume.pdf`.
- Configure `FORMSPREE_ENDPOINT` (or SMTP/email transport) in `.env.local` for `src/app/api/contact/route.ts` in production.
