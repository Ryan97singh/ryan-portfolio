# Ryan Singh — Web & Mobile Apps

Freelance portfolio site: **https://ryan-singh-dev.vercel.app**

An animated, single-page portfolio showing web apps, iOS/Android apps and AI work, with a downloadable PDF version.

## Stack

Vite · React 19 · TypeScript · Tailwind CSS v4 · Motion · Lenis (smooth scroll). Static output, hosted on Vercel.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build into dist/
```

## Editing content

All copy (services, projects, stats, process, contact) lives in `src/content.ts`.
Project screenshots are in `public/shots/` as `<slug>-web.jpg` (1440×900) and `<slug>-mob.jpg` (iPhone viewport).

## Structure

```
src/
  content.ts               all text and links
  App.tsx                  page layout + smooth scroll
  components/
    HeroShowcase.tsx       laptop + phone "app builds itself" hero animation
    Devices.tsx            laptop / phone frames
    Sections.tsx           nav, hero, services, work, stats, process, contact, footer
    ui.tsx                 reveal, magnetic button, counter, cursor glow, icons
print/
  portfolio.html           3-page A4 PDF layout (QR placeholders {{QR_SITE}} / {{QR_WA}})
  og.html                  1200×630 social preview image
public/
  Ryan-Singh-Portfolio.pdf, og.png, favicon.svg, shots/
```

## Regenerating the PDF and preview image

Uses headless Chrome:

```bash
cd print
python3 -c "s=open('portfolio.html').read(); s=s.replace('{{QR_SITE}}',open('qr-site.svg').read()).replace('{{QR_WA}}',open('qr-wa.svg').read()); open('portfolio.built.html','w').write(s)"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
"$CHROME" --headless=new --no-pdf-header-footer --virtual-time-budget=6000 --print-to-pdf=../public/Ryan-Singh-Portfolio.pdf "file://$PWD/portfolio.built.html"
"$CHROME" --headless=new --hide-scrollbars --virtual-time-budget=6000 --window-size=1200,630 --screenshot=../public/og.png "file://$PWD/og.html"
rm portfolio.built.html
```

## Deploy

The Vercel project is connected to this repo: every push to `main` deploys to production automatically, and pull requests get preview links.
Manual deploy (if ever needed): `npm run build && vercel deploy --prod --yes`.

## Accessibility

All animations respect `prefers-reduced-motion`; decorative animation is hidden from screen readers.
