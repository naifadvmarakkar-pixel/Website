# Al Hulool Legal Consultancy — website

![Homepage preview](docs/preview-desktop.png)

Static, multilingual (EN / AR RTL / ML / HI) website built from the Stitch design.

## Build & preview

```bash
npm install
npm run build      # outputs the finished site to dist/
npm run serve      # preview dist/ at http://localhost:3000
```

Upload the contents of `dist/` to any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages, cPanel).

## Where to edit

| What | File |
| --- | --- |
| Phone, WhatsApp, email, address, domain, hero photo | `src/config.js` |
| The 12 practice areas (cards + their pages in `services/`) | `src/data/services.js` |
| Legal Updates (update the `reviewed` date when you revise them) | `src/data/updates.js` |
| Arabic / Malayalam / Hindi text | `src/assets/js/main.js` |
| Page layout and sections | `build.js` |
| Colours, fonts, type scale | `tailwind.config.js` |

Run `npm run build` after any change.

## Before going live

- Set the real phone and WhatsApp number in `src/config.js` (the build warns while they are placeholders).
- Have the practice-area copy and Legal Updates reviewed by the firm.
- Have the Arabic, Malayalam and Hindi strings checked by native speakers.
- Replace the review placeholder slots with a Google reviews embed, or remove them.
- Optionally self-host the hero photo: put it in `src/assets/img/` and update `heroImage`.

## Image credits

Photos are from [Unsplash](https://unsplash.com) under the free Unsplash License and are hosted in `src/assets/img/`:
`justice` (Lady Justice statue), `library` (law library), `columns` (courthouse columns).
