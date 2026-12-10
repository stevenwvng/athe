# everydayathe.com

## Domain & DNS
- Domain: `everydayathe.com`
- DNS: Cloudflare (full setup, proxy enabled / orange cloud)
- Apex: CNAME flattened → `swang2798.github.io`
- www: CNAME → `swang2798.github.io`
- SSL: Full (Cloudflare edge + GitHub Pages origin)

## Hosting
- GitHub Pages (repo: `swang2798/athe`)
- SPA routing: `public/404.html` redirect + decode script in `public/index.html`
- Router: `BrowserRouter` (react-router-dom v6), clean URLs — no hash

## Storage (Cloudflare R2)
All media lives in R2, never in the repo or `public/`.
- Bucket: `athe`
- Public base URL: `https://pub-e607f1b3e5cd407c80ae57baa3c09ecc.r2.dev/` (the object key is the URL path)
- Code hardcodes full URLs; trip pages with many photos use a `BASE` constant + filename list (e.g. `src/trips/TaiwanTrip.tsx`)

### Layout
Everything lives under `assets/`:
```
assets/
  soft-open-flyer.webp
  cafe/athe-drink-menu.webp
  home/ss26/<name>.webp                 # archive 01 images (src/components/editions/Edition01.tsx)
  cooking/<dish-slug>/thumb.webp|mp4    # used by src/data/dishes.ts
  cooking/<dish-slug>/2.webp, 3.webp, video.mp4
  travel/<trip>/thumb.webp              # trip card image (src/data/trips.ts)
  travel/japan/{food,attractions,places}/<spot-slug>.webp|mp4   # JapanTrip.tsx spots
  travel/{korea,nyc,taiwan}/IMG_xxxx.webp                       # flat photo dumps
```
- Names: lowercase kebab-case slugs for named things; camera filenames (`IMG_xxxx`, `DSCxxxxx`) are kept for photo dumps
- Images: always WebP. Videos: MP4.
- Leftover `.png`/`.jpg` files in `travel/taiwan`, `travel/nyc` and `home/scanned-document-*.png` aren't referenced in code (left over from the WebP migration)

### Uploading
`wrangler` must be logged in (`wrangler login`; check with `wrangler r2 bucket list`). Wrangler can't list objects; use the Cloudflare API (`GET /accounts/<id>/r2/buckets/athe/objects`) if you need a listing.
```bash
# convert first (keep quality ~90)
python3 -c "from PIL import Image, ImageOps; ImageOps.exif_transpose(Image.open('in.jpg')).save('out.webp', 'WEBP', quality=90, method=6)"
wrangler r2 object put athe/assets/travel/<trip>/<name>.webp --file out.webp --content-type image/webp --remote
```
- Always pass `--remote` (otherwise it writes to a local emulated bucket) and `--content-type`
- **Orientation:** the WebPs have no EXIF data, so the pixels are what the browser shows. Apply `exif_transpose` (or rotate the pixels) before converting, or iPhone portraits end up sideways. Then label to match: trip spots take `orientation: "landscape"` (the default is portrait); `TaiwanTrip`/`KoreaTrip`/`NYCTrip` use separate `landscape`/`portrait` arrays
- Overwriting a key replaces the live file with no version history, so download the old one first if you might need it (`wrangler r2 object get athe/<key> --remote --file backup.webp`)
- r2.dev isn't cached by Cloudflare's CDN, so a re-uploaded file shows up after a browser hard refresh

## App Stack
- React 18 + TypeScript (Create React App)
- react-router-dom v6
- CSS Modules
- Fully static, no backend

## Deploy
```bash
npm run build && npm run deploy
```
- `build` compiles to `build/`
- `deploy` runs `gh-pages -d build` → pushes to `gh-pages` branch
- **`deploy` does NOT rebuild** — always run build first
- Cloudflare CDN caches in front; purge cache if you need instant updates

## Git
- Source branch: `main`
- Deploy branch: `gh-pages` (managed by gh-pages package)
- Remote: `github.com:swang2798/athe.git`
