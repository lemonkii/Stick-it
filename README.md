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
- `tools/mapshots.js`: renders those pictures with the game itself (`node tools/mapshots.js`, needs Playwright). After adding a map to `MAPS` in `index.html`, run it and give the map `pic:'maps/<name>.jpg'`. Maps with day/night variants get one picture per variant

## Maps

- **Rooftops, Crane yard, Skyline, Back alley**: the city
- **Gym**: a gymnastics arena, day (training) or night (competition, full crowd). Pick on the map card.
  - Trampolines: tap as you land to bounce higher (anything in the last 0.3 s before you touch down counts, and it never adds spin), keep holding to flip straight off that bounce, hold on the way down and through the landing to push off to the mat or foam pit, do nothing and the bounces die down until you stick it. Every flip across the bounces counts toward one combo. The bed takes you up to about 54° off upright, and a seat-drop style touchdown still bounces
  - Foam pit: land any way you like, half points
  - Springboard: about 1.5× the height of a standing jump
  - Vaults, uneven bars (let go of the low bar to catch the high one), a balance beam, and a balcony 6 m up with a padded wall across the gap to kick off

## Bails

Hit something hard and you bleed: splats where you hit (walls get drips), a pool under you once you stop moving, droplets that spot the ground, and blood on the body where it hit. How much depends on how bad the hit was: falling flat from your own jump height leaves a few small spots, a head-first bail off a ledge sprays more and leaves a pool, and a big drop leaves a big one. Heads bleed more than hips, hips more than limbs. Blood on the body goes when you respawn; blood in the world stays 3 s and fades out by about 6.5 s. Replays show it arriving when it happened. Foam pit landings stay clean. Settings has a Blood switch to turn it all off.
