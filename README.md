# Legend of Clooby

An idle RPG that runs in the browser. Your hero fights waves of monsters on their own while you open chests, swap gear, pick skills and runes, raise pets and climb the Lantern Tower. Built for phones in portrait, plays fine on desktop too.

No server, no ads, no build step. Progress saves in the browser's localStorage.

## Playing

Open `index.html` in a browser, or use the GitHub Pages site once it's deployed. On a phone you can add it to your home screen and it works offline after the first visit.

## What's in it

- 100 stages across ten zones, each with its own monsters, chapter boss, painted background and music
- Warrior, Archer and Mage, each with two advanced classes, their own skills and a talent tree
- Gear in 8 slots and six rarities, with zone sets that give bonuses at 2, 4 and 6 pieces
- Skill chests, runes that change how skills look and work, and rune dust for forging the ones you're missing
- Eight pets that level up from duplicates and evolve at max level
- The Lantern Tower, 60 floors with auto-climb
- Daily goals, medals, a monster codex and a lifetime stats page
- Cursed energy, a second currency from bosses, Cursed elites, the tower, dailies and medals, spent in a shop with daily deals, Cursed gear (a rarity above Mythic with a curse and a drawback), hero auras, outfits, pet skins and full hero skins that work on any class
- Up to 12 hours of offline rewards

## Files

- `game.js` is all of the game logic. It has no DOM code and runs in node.
- `index.html` is the renderer and UI. `admin.html` lets you tune every balance number and edit a save.
- `art.js`, `v1art.js`, `zone2.js` to `zone10.js`, `skills.js`, `advskills.js`, `pets.js` and `ui.js` draw everything as SVG.
- `rig.js` bakes the SVG into canvas sprites and animates them.
- `music.js` generates the soundtrack with Web Audio.
- `sw.js` and `manifest.webmanifest` make it installable.
- `previews/` has standalone pages for looking at art.
- `tools/` has the balance sims and browser tests.

## Tools

You need Node 18 or newer. `npm install` pulls in Playwright for the browser tests.

```
npm test                 # node smoke test and a headless browser pass
node tools/sim.js 1440 3 # simulate 3 heroes for 24 hours of play
node tools/zones.js      # tour every zone's bosses in the browser
node tools/icons.js      # re-render the app icons
```

Sim output and screenshots go to `tools/out/`, which git ignores.

## Deploying

Pushing to `main` runs the Pages workflow. It copies the game into `_site`, writes `version.json` with the commit hash, and stamps the service worker with the same hash so returning players get the new files and see a reload prompt. Turn it on once under Settings → Pages → Source: GitHub Actions.
