# Tarneit North Cricket Club (TNCC)

Single-page marketing website for Tarneit North Cricket Club — Tarneit, Victoria 3029, Melbourne's west.

Built with **Next.js 14 (App Router)**, **TypeScript**, and **Tailwind CSS**. Deploy-ready for Vercel.

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Sections

`#home` → `#programs` → `#about` → `#gallery` → `#juniors` → `#schedule` → `#news` → `#join` → `#sponsors` → `#contact` (footer)

## Brand

| Token | Hex | Tailwind class |
| --- | --- | --- |
| Navy | `#0d1b2e` | `navy` |
| Gold | `#f5c518` | `gold` |
| Blue | `#1a3a6e` | `clubblue` |
| Teal | `#00aacc` | `teal` |
| Off-white | `#f7f8fa` | `offwhite` |

Fonts are loaded with `next/font/google`: **Bebas Neue** for headings (`font-display`) and **Inter** for body copy (`font-sans`).

## ⚠️ Images are placeholders

Everything in `public/images/` is a generated navy/gold placeholder, not a real photo. Replace each file **with the same filename** and the site picks it up with no code changes:

| File | Used by | Suggested shot | Suggested size |
| --- | --- | --- | --- |
| `tncc-seniors3.jpeg` | Hero background, News card 1, OG image | Wide seniors team photo, sunny day | 2000×1125 |
| `tncc-blast-coaching.jpg` | Programs card 1, News card 3 | Coach with 5–8 year olds | 1200×800 |
| `tncc-juniors1.jpg` | Programs card 2 | Junior team on the ground | 1200×800 |
| `tncc-girls.jpg` | Programs card 3, News card 2 | Girls program | 1200×800 |
| `tncc-seniors2.jpeg` | Programs card 4 | Seniors mid-match | 1200×800 |
| `tncc-seniors4.jpeg` | About section | Club community shot (portrait-ish) | 1200×1000 |
| `tncc-juniors-batsmen2.jpeg` | Gallery (wide) | Junior batsmen walking out | 1600×800 |
| `tncc-juniors2.jpeg` | Gallery | Juniors celebrating | 1200×800 |
| `tncc-juniors-batsmen1.jpeg` | Gallery | Junior batsman driving | 1200×800 |
| `tncc-blast-coaching2.jpg` | Gallery | Blast drill | 1200×800 |
| `tncc-juniors3.jpeg` | Gallery + Junior spotlight | Junior training | 1400×900 |
| `tncc-seniors1.jpg` | Gallery (wide) | Seniors in the field | 1600×800 |

Update the `alt` text alongside the swap — it lives in `app/page.tsx` (programs, news, about, juniors) and `components/Gallery.tsx`.

## Contact form (Formspree)

`components/JoinForm.tsx` posts to:

```
https://formspree.io/f/YOUR_FORM_ID
```

Replace `YOUR_FORM_ID` with the ID from your Formspree dashboard (Formspree → New Form → copy the endpoint). No API key or environment variable is required for the basic HTML form integration — the form ID is a public endpoint.

If you would rather keep the ID out of source, see "Environment variables" below.

## Environment variables

The site has **no required environment variables** as it stands. The Formspree endpoint is hardcoded and public.

Optional, if you want the form ID configurable per environment:

| Variable | Example | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_FORMSPREE_ID` | `xzzabcde` | Then set the form action to `` `https://formspree.io/f/${process.env.NEXT_PUBLIC_FORMSPREE_ID}` ``. Must be `NEXT_PUBLIC_` prefixed to be readable in the browser. |

Add it in Vercel under **Project → Settings → Environment Variables**, and locally in `.env.local`.

## Deploy to Vercel

```bash
npm i -g vercel
vercel          # first deploy / preview
vercel --prod   # production deploy
```

Or connect the GitHub repo at [vercel.com/new](https://vercel.com/new) — Vercel auto-detects Next.js, and no build settings need changing (`next build`, output handled automatically).

## Before going live

- [ ] Replace all 12 images in `public/images/`
- [ ] Replace `YOUR_FORM_ID` in `components/JoinForm.tsx`
- [ ] Update phone, email, and social links in `components/Footer.tsx`
- [ ] Confirm the stats in `components/Hero.tsx` (members / teams / premierships / years)
- [ ] Set the real domain in `metadataBase` in `app/layout.tsx`
