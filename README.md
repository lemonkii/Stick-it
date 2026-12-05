# Stick It

Rooftop flips. Land on your feet or eat concrete.

A one-page 3D parkour flipping game. Hold to lean, release to jump, hold in the air to flip.

## Play on iPhone as an app

1. Open the GitHub Pages link for this repo in Safari.
2. Tap **Share → Add to Home Screen** (keep "Open as Web App" on).
3. Launch it from the Home Screen icon: full screen, no browser bars, no zooming, and it works offline after the first open.

## Files

- `index.html`: the whole game
- `manifest.webmanifest`, `icon-*.png`: Home Screen app name and icon
- `sw.js`: offline cache (always fetches the newest version first when online)
- `maps/*.jpg`: the pictures on the Maps cards
- `tools/mapshots.js`: renders those pictures with the game itself (`node tools/mapshots.js`, needs Playwright). After adding a map to `MAPS` in `index.html`, run it and give the map `pic:'maps/<name>.jpg'`
