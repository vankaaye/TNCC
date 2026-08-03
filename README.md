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

`#home` → `#programs` → `#about` → `#gallery` → `#juniors` → `#schedule` → `#fees` → `#news` → `#join` → `#sponsors` → `#contact` (footer)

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

| File | Used by | Photo it expects | Orientation |
| --- | --- | --- | --- |
| `tncc-seniors3.jpeg` | **Hero background**, News card 1, OG image | Senior squad, bright blue sky, wide-brim hats | Wide landscape |
| `tncc-seniors4.jpeg` | About section | Senior team in jackets, sunny, thumbs up | Landscape |
| `tncc-seniors2.jpeg` | Programs card 4 (Senior) | Senior team, overcast, trees behind | Landscape |
| `tncc-seniors1.jpg` | Gallery (wide, 2-col) | Senior team panorama | Very wide landscape |
| `tncc-juniors1.jpg` | Programs card 2 (Junior) | Junior team, blue/yellow kit, coach kneeling with pink ball | Landscape |
| `tncc-juniors2.jpeg` | Gallery (1-col) | Junior team, navy polo kit, coach standing behind | Landscape |
| `tncc-juniors3.jpeg` | Junior spotlight + Gallery (wide, 2-col) | Older juniors in club tracksuits on the synthetic | Landscape |
| `tncc-juniors-batsmen1.jpeg` | Gallery (1-col) | Two junior batsmen padded up, one thumbs up | Portrait |
| `tncc-juniors-batsmen2.jpeg` | Gallery (1-col) | Junior batsmen touching gloves mid-pitch | Portrait |
| `tncc-girls.jpg` | Programs card 3 (Girls), News card 2 | Two girls in navy kit with bats and helmets | Landscape |
| `tncc-blast-coaching.jpg` | Programs card 1 (Blast), News card 3 | Cricket Blast huddle, coach in navy hat | Landscape |
| `tncc-blast-coaching2.jpg` | Gallery (1-col) | Coach batting off a tee with Blast kids | Portrait |

The gallery's two `wide` slots span 2 columns and take landscape shots; the single-column slots are near-square and suit portrait photos. If you move a photo between slots, check `wide` in `components/Gallery.tsx`.

The `alt` text lives in `app/page.tsx` (programs, news, about, juniors) and `components/Gallery.tsx` — update it alongside any swap.

## Contact form (Formspree)

`components/JoinForm.tsx` posts to the club's live endpoint:

```
https://formspree.io/f/xkoddvnb
```

No API key or environment variable is required — the form ID is a public endpoint. Submissions land in the Formspree dashboard for that form.

If you would rather keep the ID out of source, see "Environment variables" below.

## Season data

Fees, age groups, and season dates in `components/Fees.tsx` come from the club's PlayHQ registration pages for Summer 2026/27 (1 Oct 2026 – 31 Mar 2027). Re-check them against PlayHQ each season and update that one file.

## Environment variables

The site has **no required environment variables** as it stands. The Formspree endpoint is hardcoded and public.

Optional, if you want the form ID configurable per environment:

| Variable | Example | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://tarneitnorthcc.com.au` | Base URL for Open Graph / Twitter card images. Defaults to `https://tncc.vercel.app`. Set this when moving to a custom domain, otherwise social previews keep pointing at the Vercel URL. |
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

- [ ] Replace all 12 images in `public/images/` (still placeholders)
- [x] Formspree endpoint wired up
- [x] Fees, age groups, and season dates from PlayHQ
- [ ] Add senior training night/time to `SCHEDULE` in `app/page.tsx`
- [ ] Point "Register Now" at the PlayHQ registration URLs (currently scrolls to the interest form)
- [ ] Update phone, email, and social links in `components/Footer.tsx`
- [ ] Confirm the stats in `components/Hero.tsx` (members / teams / premierships / years)
- [x] Deployed at https://tncc.vercel.app
- [ ] Set `NEXT_PUBLIC_SITE_URL` in Vercel if you move to a custom domain
