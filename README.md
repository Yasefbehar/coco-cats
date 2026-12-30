# Coco & Cats 🐾

Your cat's happy home — care, play, food portions, safe-food checker and
useful tools in one place. Made by Yasef ❤️

Languages: English · Türkçe · עברית · Español

## Publish (GitHub Pages)

1. Put everything in this folder at the root of the repository
   (`index.html`, `sw.js`, `.nojekyll`, and the `assets/` folder).
2. Repository → Settings → Pages → deploy from the main branch, root folder.
3. The app is then live at `https://<username>.github.io/<repository>/`.

`sw.js` must stay at the root, next to `index.html` — that is what lets
Android install the app to the home screen and lets it open offline.
The manifest (`assets/manifest.webmanifest`) points at the black Coco
icons: 192px and 512px, plus a maskable 512px for Android and a 180px
Apple touch icon for iPhone.

## Add to home screen

- **iPhone (Safari):** open the link → Share button → *Add to Home Screen*.
- **Android (Chrome):** open the link → ⋮ menu → *Install app*
  (or *Add to Home screen*).

## Your cat's data

Everything each person enters — cat name and photo, today's taps, care
and vet dates, weight history, reminders, feeder numbers, chosen brand
and language — is saved on that phone only, in the browser's local
storage. Nothing is sent anywhere, and each phone keeps its own cat.
Today's taps and litter visits start fresh each new day.

## Updating

When a new version is published, bump the `CACHE` name in `sw.js`
(for example `coco-cats-v5`) so phones pick up the new files.
