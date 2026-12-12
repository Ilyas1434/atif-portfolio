# Atif Mohamed Vavanan — portfolio

Static site. Deploy the `site/` folder anywhere (Vercel, Netlify, Cloudflare Pages, GitHub Pages).

- Edit copy: `src/content.mjs`, then `node src/build.mjs`
- Set the real domain before deploying (adds canonical tags, sitemap, social image URL):
  `SITE_URL=https://your-domain.com node src/build.mjs`
- Styles: `src/styles.css` · Lightbox: `src/app.js` · Templates: `src/build.mjs`
- Preview: `python3 -m http.server 4173 --directory site`
- Deploy example: `npx vercel deploy site --prod`

`src/assets.mjs` is the one-time image pipeline (needs the raw scrape + `sharp`); the optimized output is already in `site/assets/`.
