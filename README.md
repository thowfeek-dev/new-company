# Infoniz Qatar

Production-ready B2B website for SMB customers: ERP, website development, and digital marketing.

Company name, logo (`public/brand/infoniz-globe.png`), contact details, and the site URL default to Infoniz Qatar (www.infonizqatar.com). Update `src/config/site.ts` or the environment variables in `.env.example`.

## Deploy on Vercel

This is a Next.js App Router project and deploys on Vercel with the default framework settings (Node.js 20.9+).

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/thowfeek-dev/new-company)

1. Import the GitHub repo in [Vercel](https://vercel.com/new).
2. Leave the framework preset as **Next.js**.
3. Add environment variables from `.env.example` (optional until branding is confirmed).
4. Deploy.

`NEXT_PUBLIC_SITE_URL` is optional. On Vercel the site URL falls back to the project production domain or the deployment URL.

## Pages

- `/` Home
- `/about` About Us
- `/services` Services
- `/contact` Contact

## Stack

Next.js App Router, TypeScript, Tailwind CSS, Motion, Lenis, next-themes, React Hook Form, Zod.

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Branding placeholders

Set these to override the defaults (contact details and site URL are already set):

- `NEXT_PUBLIC_COMPANY_NAME`
- `NEXT_PUBLIC_COMPANY_LEGAL_NAME`
- `NEXT_PUBLIC_PHONE`
- `NEXT_PUBLIC_WHATSAPP`
- `NEXT_PUBLIC_EMAIL`
- `NEXT_PUBLIC_ADDRESS`
- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_ERP` (`false` hides the Learning page and all ERP vendor names; set `true` once licences are in place)
- `NEXT_PUBLIC_GA_MEASUREMENT_ID`
- `CONTACT_WEBHOOK_URL`

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — serve production build
- `npm run lint` — ESLint
