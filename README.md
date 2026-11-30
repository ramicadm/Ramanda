# Ross & Amanda — Wedding Website

September 26, 2027 · The Crescent Beach Club · Bayville, NY
Design: Option B "Beach Club Script" (sage green, white, dusty rose · Pinyon Script + Lato)

## Run it locally (Cursor / VS Code terminal)

```bash
npm install
npm run dev        # http://localhost:3000
```

## Change words, times, names

Everything lives in **`content/wedding.ts`**. Edit and save — the dev server reloads.
Anything in `[brackets]` is a placeholder still to fill in.

## Add photos

1. Put image files in `public/photos/` (JPG, ideally under ~500 KB each, about 1600 px wide).
2. In `content/wedding.ts`, set the `photo` field, e.g. `photo: "/photos/beach.jpg"`.
   Empty `""` shows the colored placeholder.

- `heroPhotos` — the three photos under the banner (landscape or square works best)
- `party.amanda` / `party.ross` — round headshots (square crops)

## Colors and fonts

`app/globals.css`, top of the file (`--sage`, `--rose`, etc.). Fonts load in `app/layout.tsx`.

## Build and deploy

`npm run build` writes a static site to `out/`.
Hosted free on Vercel: every push to `main` on GitHub redeploys automatically.
