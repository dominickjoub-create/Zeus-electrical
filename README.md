# Zeus Electrical — Website

A fast, mobile-first marketing site for **Zeus Electrical Pty Ltd**, a 24-hour electrician
in Roodepoort, built with Next.js. Dark, electric brand identity (black + yellow) with an
interactive 3D lightning hero and a WhatsApp-based quote request flow.

## Highlights

- ⚡ **Interactive 3D lightning** hero (Three.js) — glowing procedural bolts with pointer
  parallax. Scales down on mobile, pauses off-screen, and is skipped under
  `prefers-reduced-motion`.
- 📱 **Mobile-first** and fully responsive.
- 💬 **WhatsApp quote form** — pick services + enter details, and it opens WhatsApp with a
  pre-filled message ready to send.
- 🔍 **SEO-ready** — full metadata, Open Graph/Twitter cards, `LocalBusiness` JSON-LD
  (address, 24-hour opening times, 5.0★ Google rating), `sitemap.xml`, `robots.txt`, and a
  web manifest.

## Tech stack

- [Next.js 14](https://nextjs.org/) (App Router) + TypeScript
- [Tailwind CSS](https://tailwindcss.com/)
- [Three.js](https://threejs.org/) for the lightning field
- [Framer Motion](https://www.framer.com/motion/) for scroll reveals

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

Build for production:

```bash
npm run build
npm run start
```

## Editing business details

All business content — phone, email, address, services, hours, rating, offer, trading
area — lives in one file: [`src/lib/site.ts`](src/lib/site.ts). Update it there and every
section, the SEO metadata, and the WhatsApp link update together.

> **Before going live:** set the real domain in `site.url`, confirm the WhatsApp number in
> `site.whatsapp` (international format, e.g. `27607902941`), and set the real Facebook
> page URL and email address.

## Assets to add later

- Real photos of recent work (hero + services) — e.g. the inverter/battery installs from
  the Google Business profile.
- Real customer testimonials — the review cards in
  `src/components/Testimonials.tsx` are placeholders; swap in the actual Google reviews.
- A final logo — the current mark in `src/components/Logo.tsx` and `src/app/icon.svg` is a
  clean vector lightning-bulb concept and can be swapped anytime.
