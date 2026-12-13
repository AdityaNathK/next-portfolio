# Aditya Nath Portfolio

A single-page portfolio built with Next.js 13 App Router, React, TypeScript, and Tailwind CSS.

## Personalizing the portfolio

Edit [`src/data/siteData.ts`](src/data/siteData.ts) to update the site identity, metadata, logo text, profile copy and images, social profiles, project cards, and skill stack. Keep image files in `public/assets` and update their paths in the data file. The page components read from this data so a new portfolio can reuse the same layout.

## Getting started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Installable app

The site includes a web app manifest, install icons, and a production service worker. After deployment over HTTPS, supported browsers can install it from their browser menu or install prompt. On iPhone and iPad, use Share → Add to Home Screen. The service worker caches the app shell and static assets for repeat visits and provides an offline page; contact form submissions still require a network connection.

## Contact form configuration

The contact form uses EmailJS. Add these values to a `.env.local` file in the project root:

```dotenv
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

Restart the development server after changing environment variables. The form reports a configuration error if any value is missing.

## Project structure

- `src/app` contains the App Router page and root layout.
- `src/components` contains the portfolio sections and reusable UI.
- `src/styles/globals.css` contains global styles and background effects.
- `public/assets/images` contains static images and icons.

## Available scripts

- `npm run dev` starts the development server.
- `npm run build` creates a production build.
- `npm run start` serves the production build.
- `npm run lint` runs Next.js ESLint checks.
