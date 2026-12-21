# UkeTrainer

**Fret Reflex**: a game for learning the ukulele fretboard (GCEA, high or low G) until finding notes is a reflex.

**Play it:** https://ernestryles.github.io/UkeTrainer/

## What's in it
- **Learn:** a lesson path that climbs the neck four frets at a time. Each unit has note lessons, chord lessons and a challenge with three hearts that unlocks the next frets.
- **Play:** 60-second Blitz, Survival and Chord Rush, each with a personal best.
- **Neck:** a mastery map showing how fast and accurately you know every spot.
- **Progress:** XP, levels, a daily goal, streaks and awards.

## Install on iPhone
Open the link in Safari, tap **Share → Add to Home Screen**, then launch it once while online. After that it opens full-screen and works offline. Progress is saved on the device.

## Updating
Pull down at the top of any screen to check for a new version. The version number is at the bottom of each screen.

When releasing a change, bump `APP_VERSION` in `index.html` and `VERSION` in `sw.js` to the same number.

## Files
- `index.html`: the whole app
- `sw.js`: service worker for offline use
- `manifest.webmanifest`, `icon-*.png`: home-screen app details
