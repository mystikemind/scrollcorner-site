# scrollcorner-site

Front end for [scrollcorner.com](https://scrollcorner.com): Next.js (App Router) static export served by Cloudflare Workers Assets.

- Articles live as JSON in `content/<Category>/<slug>.json`, committed by the [pipeline](https://github.com/mystikemind/ScrollCorner) every 3 hours. Articles older than 7 days are removed weekly.
- Every push to `main` triggers a Cloudflare Workers Build: `npm run build` (→ `out/`) then `npx wrangler deploy` (see `wrangler.toml`).
- The header ticker is fetched from BBC / Al Jazeera / DW RSS at build time (`src/lib/ticker.ts`).

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static export to out/
```
