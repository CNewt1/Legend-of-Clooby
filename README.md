# Legend of Clooby

An idle RPG that runs in the browser. Your hero fights waves of monsters on their own while you open chests, swap gear, pick skills and runes, raise pets, run daily dungeons and climb the Lantern Tower and the endless Rift. Built for phones in portrait, plays fine on desktop too.

No server, no ads, no build step. Progress saves in the browser's localStorage.

## Playing

Open `index.html` in a browser, or use the GitHub Pages site once it's deployed. On a phone you can add it to your home screen and it works offline after the first visit.

## What's in it

- 300 stages across thirty zones, each with its own monsters, chapter boss, painted background and music. Zones 1 to 15 climb to the Dawnspire; zones 16 to 30 are the Descent, a mirror of the climb that ends in a burned Bramblebottom
- The Descent adds hellfire hazards in every zone (strikes, burning vents, chains, ash storms and eruptions) and demonic monster traits: Undying foes rise once, Bloodthirsty ones heal as they hit, Brood ones burst into imps, Hellwarded ones start behind a dark-fire shield and Branding ones set you alight
- Malgrath, the Lord Below, waits at stage 300 and rises once after you kill him. Beating him plays the ending and gives the Hellbound Conqueror skin and the Crown of Hellfire aura, which can't be bought
- Warrior, Archer, Mage and Druid (Protector of the Forests, who shifts between Bear and Bloom forms), each with advanced classes, their own skills and a talent tree with two build paths. The Warrior and Druid each have a third, darker path at stage 30: the Hell Knight, who stacks Corruption until it Erupts in black fire and spreads, and the Necromancer, whose slain foes rise as thralls he can blow up for big hits or pay for with his own HP
- Shared keywords (Burn, Bleed, Poison, Shock, Chill and Freeze, Mark, Root, Shield, Corruption) that skills apply, consume and combine into combos
- An ascension for every advanced class at stage 80, with a new look, three new skills and a new talent row
- A Radiant ascension at stage 110, the last one for every class: a radiant look, more stats, a Radiant talent row and the only three Radiant skills in the game. Radiant skills hit harder for every piece of Radiant gear you wear, and their copies drop from Lantern Tower floors past 100
- Extra heroes: every hero that reaches stage 100 opens another slot, up to one of each advanced class. New heroes start at stage 10 and share pets, eggs, snacks, cosmetics, store items, the starter journey and the login calendar. Switch between them from Settings
- Gear in 8 slots and six rarities, with zone sets that give bonuses at 2, 4 and 6 pieces
- Skill chests, runes that change how skills look and work, and rune dust for forging the ones you're missing
- Fourteen pets that level up from duplicates and evolve at max level. Each belongs to a family, and bringing two from the same family gives a pair bonus
- Mythic and Radiant pets, one of each for every keyword (Burn, Freeze, Shock, Bleed, Poison, Mark, Shield, Corruption, Summons). They only come from Hollow Eggs, which Hollow wins drop (and every 10-floor milestone gives one), with a guaranteed Mythic every 10 eggs. Radiant pets set off a unique power every 5 attacks. These pets are hand-painted sprites with idle, attack and happy frames, and evolved ones glow
- Trials: the Lantern Tower (200 floors with auto-climb), three daily dungeons and the Rift
- Radiant gear, the rarity above Cursed, from every 10th tower floor starting at 70. Each piece has a power that fits your advanced class: the Pyromancer's set spreads and detonates Burns, the Berserker's feeds Bleeds and Fury, the Sharpshooter's chases crits on Marked foes, and so on, one power per slot for all ten advanced classes
- Daily dungeons: the Hatchery (eggs and pet snacks), the Ember Forge (embers) and the Rune Vault (rune dust), with 2 attempts a day each, 20 levels, and sweeping for levels already cleared. A lost fight doesn't use an attempt
- The Hollow, a shadow realm that opens after the stage 110 boss. 200 floors across five zones, each with its own boss. Clear five waves against the clock to summon the floor boss, which rolls random affixes (Swift, Vampiric, Undying, Voidtouched and more). Keys regenerate over time and are only spent when you win. Bosses drop Hollow Shards and random Hollowgear: a second gear layer of eight slots that never replaces your normal gear, in six tiers from Dim to Primal Set. Your floor caps the tier and higher floors make good tiers likelier. Each base class has its own set whose six-piece Hollow Pulse changes with your advanced class, plus three sets for everyone. Shards enhance, reroll and come back from salvage
- The Rift, endless floors that open after the stage 150 boss. Every week brings a new foe curse and hero boon, milestones every 5 floors pay embers, Cursed energy and tickets, and the best floor of the week goes on a leaderboard that resets on Monday
- The Forge: enhance each gear slot up to +15 (it stays with the slot), reroll a piece's bonus stats with one locked, and craft a piece from any zone set you've reached
- A 7-day starter journey with daily tasks whose last reward is the First Light aura and a Mythic weapon, and a 28-day login calendar that never resets for missed days
- Daily goals, medals, a monster codex and a lifetime stats page
- Cursed energy, a second currency from bosses, Cursed elites, the tower, dailies and medals, spent in a shop with daily deals, Cursed gear (a rarity above Mythic with a curse and a drawback), hero auras, outfits, pet skins and full hero skins that work on any class
- An Events button on the battle screen that opens a full-screen view with a two-week event wheel (odds shown, a guaranteed grand prize within 60 spins), a four-week season pass with free and premium tracks, a supporter pack and ticket packs. Grand prizes are an exclusive hero skin and pet that never appear in eggs or the Looks shop
- Up to 12 hours of offline rewards (24 with the supporter pack)

## Files

- `game.js` is all of the game logic. It has no DOM code and runs in node.
- `index.html` is the renderer and UI. `admin.html` lets you tune every balance number and edit a save.
- `art.js`, `v1art.js`, `zone2.js` to `zone15.js`, `skills.js`, `advskills.js`, `ascskills.js`, `druidart.js`, `darkart_hk.js`, `darkart_nc.js`, `hollow1.js` to `hollow5.js`, `hollowart.js`, `pets.js` and `ui.js` draw everything as SVG.
- `img/pets/` holds the painted pet sprite strips and `petsprites.js` their sizes. `tools/petimport.py` cuts them out of the painted sheets in `art/pets_src/` (6 frames per pet, background removed); rerun it after updating a sheet.
- `img/bg/` holds the painted zone backdrops, 5 layers each, and `bgpaint.js` lists which zones have them. `tools/bgimport.py` builds them from `art/bg_src/<zone>/` (1_sky to 5_foreground), blending each layer's edges so it tiles; rerun it after adding or updating a zone.
- `img/heroes/` holds the painted hero sprite strips (plus `_p` portraits and `_h` head icons) and `herosprites.js` their sizes. `tools/heroimport.py` cuts them out of the sheets in `art/heroes_src/`, placing each hero where it stood in the template using `anchors.json`, which `tools/heroanchors.js` writes. Hero skins still use the drawn rigs; Novice has its own sheet (`heroes_12.png`) and takes its anchor from the painted feet. Heroes listed in `art/heroes_src/anims.json` get full animation sets instead: `tools/heroanim.py` cuts each frame out of the per-animation sheets (one row per sheet, transparent background), scales them to the hero's painted size and lines them up on the painted shadow. `heroimport.py` runs it after the template cut.
- `img/mons/` holds the painted enemy and boss strips for zones 1 to 10 (plus `_i` codex icons) and `monsprites.js` their sizes. `tools/monimport.py` cuts them from `art/mons_src/` using `anchors.json` from `tools/monanchors.js <zones>` (e.g. `6-10`). A sheet with a matching `.json` lists each frame's column range, for paintings that spill past the template grid. Enemies 6 frames (idle 1, idle 2, windup, attack hit, hurt, death), bosses 8 (two extra attacks before hurt). Enemies without a sprite keep their drawn rigs.
- `art/facing.json` records that every painted sprite was checked frame by frame for facing: enemies face left, heroes and pets right. `flip` lists enemy frames `tools/monimport.py` mirrors about the anchor, and `sum` is the source sheet it was checked against. `tools/facing.js` (in CI) fails when a sprite was never checked or its sheet changed since. `python3 tools/facingsheet.py <ids>` draws the strips with the required direction for the review.
- `skillfx.js` is the effects registry. `fx_*.js` fill it with each class's skill visuals and icons, and `fx_pets.js` with every pet's attack.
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
node tools/hell.js       # browser check of every Descent zone, hazards and the Malgrath finale
node tools/balance.js    # compare every build path at stages 50, 100 and 150
node tools/keywords.js   # keyword, combo and save migration checks
node tools/store-logic.js # wheel, pity, season pass and store checks
node tools/store.js      # Events screen in the browser
node tools/grind-logic.js # dungeon, Rift, forge, journey and calendar checks
node tools/trials.js     # Trials, Forge, journey and calendar in the browser
node tools/grind.js      # dungeon levels and Rift floors each build reaches (needs DUMP=1 node tools/balance.js first)
CLS=mage ADV=pyromancer node tools/fxpreview.js  # capture skill effect frames
node tools/icons.js      # re-render the app icons
```

Sim output and screenshots go to `tools/out/`, which git ignores.

## Deploying

Pushing to `main` runs the Pages workflow. It copies the game into `_site`, writes `version.json` with the commit hash, and stamps the service worker with the same hash so returning players get the new files and see a reload prompt. Turn it on once under Settings → Pages → Source: GitHub Actions.

## Live events

`live.json` is read by the game on start, every 10 minutes and whenever the tab comes back. Edit it on GitHub and the Pages deploy picks it up in a minute or two, no code change needed. Times are ISO dates in UTC. Anything outside its `from`/`to` window is ignored.

```json
{
  "news": [{ "id": "patch-12", "title": "Patch notes", "body": "Line one\nLine two", "from": "2026-12-20T00:00:00Z", "to": "2027-01-03T00:00:00Z" }],
  "events": [{ "id": "frostfall", "name": "Frostfall Weekend", "text": "Shown in the event popup.", "from": "...", "to": "...", "boost": { "gold": 2, "xp": 2, "curse": 2, "luck": 1.5 } }],
  "sales": [{ "type": "hskin", "id": "bone", "off": 40, "from": "...", "to": "..." }],
  "tune": { "K.hskinCost": 400, "K.chestDrop": 3 },
  "wheel": { "id": "sunken", "from": "2027-01-10T00:00:00Z", "to": "2027-01-24T00:00:00Z" }
}
```

- `news` pops up once per player per `id`.
- `events` multiply rewards while active: `gold`, `xp`, `curse` (Cursed energy) and `luck` (Rare and better chest odds). Overlapping events stack.
- `sales` take `off` percent off a shop item. Types: `hskin`, `aura`, `outfit`, `skin` (pet skin style, e.g. `golden`) and `deal` (daily deal id, e.g. `legend`). Ids are in `game.js`.
- `tune` overrides any admin-page value for everyone. Use the key names the admin page saves.
- `wheel` pins the event wheel to one event (`carnival` or `sunken`, from `EVENTS` in `game.js`) for its window. Without it the wheel rotates through the events every `K.evDays` days from `K.epoch`.

## Store and purchases

Everything in the Events screen is earnable right now. Tickets drop from chapter bosses, stage bosses, tower floors and the daily bonus, pass points come from almost everything, and the premium pass, supporter pack and ticket packs cost Cursed energy. Each store item in `STORE` (game.js) has both a `ce` price and a `usd` price.

Setting `K.paid` to 1 (admin page under Store and events, or `"tune": { "K.paid": 1 }` in live.json) switches the store to real prices: buttons show the `usd` price, tickets stop dropping in play, and a purchase emits a `pay` event instead of spending energy. The page currently answers `pay` with a "coming soon" toast. That is where a checkout (Stripe on the web, RevenueCat in app stores) plugs in, with the server granting the item through `buyStore` once payment is confirmed.

Before turning on paid spins, check local rules on paid random rewards. Belgium bans them, the Netherlands restricts them, and the app stores require the odds to be shown (the wheel already lists them).

## Cloud saves and leaderboards

These run on Supabase and only work on the web version (claude.ai artifacts can't reach outside servers).

1. Create a free project at supabase.com.
2. In SQL Editor, run `supabase/schema.sql`. It's safe to run again after an update; it adds any missing columns, such as the Rift board's.
3. In Authentication, URL Configuration, set Site URL to `https://cnewt1.github.io/Legend-of-Clooby/` and add it under Redirect URLs.
4. In Authentication, Email Templates, Magic Link, add `{{ .Token }}` to the email so players can type the code when the link opens in another browser.
5. In Project Settings, API, copy the Project URL and the anon public key into `CLOUD` at the top of `cloud.js`.

Supabase's built-in email sender only allows a few emails an hour. Add your own SMTP (Authentication, SMTP Settings) before opening to many players. Scores are sent by the game itself, so a determined player can fake them; the database only rejects impossible values.
