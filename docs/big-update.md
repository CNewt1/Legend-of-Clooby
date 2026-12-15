# Big update: keywords, builds, skill rework, druid

This is the plan for the overnight update. It was written before the code and updated at the end with final numbers (see "Results").

## Goals

1. Every class and advanced class has 2 or 3 build paths you can feel in play.
2. A shared set of status keywords that skills apply, consume and amplify.
3. Every skill has a clear role and talks to the others through mana and keywords.
4. Every skill gets new visuals with wind-up, impact, hit-stop, shake, flash and layered particles. Ultimates get a short cinematic.
5. Better feel: status-coloured damage numbers, combo callouts, punchier kills.
6. A fourth class line, the Druid (Protector of the Forests), with forms.

## Keywords

All numbers are `K` constants and show up in admin.

| Keyword | Kind | Rule | Cap |
|---|---|---|---|
| Burn | fire DoT | Each stack burns for its own amount over 4s. When a burning enemy dies, up to 2 of its Burn stacks jump to the nearest enemy (Wildfire). | 5 stacks |
| Bleed | physical DoT | Each stack bleeds over 4s. Your direct hits deal +3% damage per Bleed stack on the target. | 8 stacks |
| Poison | nature DoT | Each stack poisons over 6s. Poison ticks deal +6% per Poison stack on the target, so it ramps. When a poisoned enemy dies, half its stacks spread (Plague). | 10 stacks |
| Shock | storm charge | Stacks fade 4s after the last one. Each of your direct hits on a Shocked enemy has 8% per stack to arc for 40% ATK to another enemy. A storm hit on a full stack triggers Overload. | 5 stacks |
| Chill | frost slow | Each stack slows by 8%. The 5th stack Freezes the enemy (1.5s, chapter bosses 0.75s) and resets Chill. Frozen enemies can't be Chilled for 3s after. | 5 stacks |
| Mark | debuff | Marked enemies take +15% damage from everything. Your crits on a Marked enemy give 4 mana. | 1 |
| Root | hold | Rooted enemies can't move or attack, and take +25% damage from DoTs. Chapter bosses are Rooted for half as long. | 1 |
| Shield | hero barrier | Absorbs damage before HP. Some skills scale with or reflect it. | 1 |

### Combos (callouts on screen)

| Combo | Trigger | Effect |
|---|---|---|
| Shatter | A crit on a Frozen enemy | +60% damage on that hit and the Freeze ends |
| Overload | A storm hit on an enemy with 5 Shock | Consumes the Shock and hits every enemy for 120% ATK |
| Rupture | A skill that consumes Bleed | Deals the remaining Bleed damage at once, multiplied by the skill |
| Detonate | A skill that consumes Burn | Same as Rupture for Burn |
| Thaw Blast | Burn applied to a Chilled enemy | Consumes the Chill and deals 30% ATK per Chill stack |
| Wildfire | A burning enemy dies | Burn jumps to the nearest enemy |
| Plague | A poisoned enemy dies | Half the Poison spreads to the nearest enemy |
| Bloom | A skill that consumes Poison | Same as Rupture for Poison |

New stats that talents, sets, pets and ascensions use: `bleedP`, `burnP`, `poisonP` (more damage of that DoT), `shockP` (arc and Overload damage), `chillP` (Freeze length), `markAmp` (extra Mark damage), `bleedCap`, `poisonCap`, `burnCap`, `shieldP` (stronger Shields), `shieldAmp` (damage while Shielded), `reactP` (combo damage), `formP` (druid form bonus), `sapP` (druid Sap conversion), `rootT` (Root length).

## Build paths

| Class | Path | One line |
|---|---|---|
| Warrior | Bleed | Fast cuts stack Bleed, Cleave and Earthsplitter cash it in. |
| Warrior | Bulwark | Shields and stuns, hit harder while Shielded, reflect with Bramble Ward. |
| Paladin | Radiant Shield | Shield uptime, holy Burn from Sunsteel, heal into Shields. |
| Berserker | Frenzy Bleed | Fury stacks, lifesteal on every hit, Bleeds that tick faster. |
| Dawnguard | Sunfire | Holy Burn plus Shields, Verdict pays off on burning enemies. |
| Ravager | Butcher | Bleed to cap, Skullsplitter Ruptures it all. |
| Archer | Deadeye | Mark the target, crit it, refund mana on crits. |
| Archer | Venom | Stack Poison fast, let it ramp, spread on kill. |
| Sharpshooter | Crit Mark | Hunter's Mark always crits, Needlestorm shreds Marked targets. |
| Warden | Rootbind | Roots everything, DoTs hit harder on Rooted, summons stay. |
| Skyhunter | Starfall | Falcon follow-ups, Comet consumes Mark for a huge crit. |
| Wildheart | Plaguepack | Poison waves from wolves, Elder Bloom pops every stack. |
| Mage | Pyro | Burn stacks, Thaw Blast if you mix with Frost. |
| Mage | Storm | Shock stacks, arcs and Overloads. |
| Mage | Frost | Chill to Freeze, then crit to Shatter. |
| Pyromancer | Inferno | Burn to cap, Pyre Burst Detonates. |
| Stormcaller | Tempest | Shock everything, Eye of the Storm Overloads it all. |
| Emberlord | Wildfire | Burns spread on their own, Fire Pillars keep them topped. |
| Skybreaker | Thunderhead | Thunderclap eats Shock for mana, Storm Crown never stops. |
| Druid | Bear | Bear form tanks with Shields and Bleeds. |
| Druid | Bloom | Bloom form poisons, Roots and heals. |
| Moonfang | Feral | Lives in Bear form, Bleeds and Frenzy, Bloodmoon turns every Basic into a cleave. |
| Grovecaller | Sap | Overhealing turns into Sap, Overgrowth and Worldroot fire it as damage. |
| Eclipsefang | Eclipse | Lunar Maul Ruptures, Total Eclipse heals per bleeding enemy. |
| Eldergrove | Worldtree | Huge Roots, Poison and Sap releases. |

Gear sets that now feed paths: Cinder gives Burn damage, Mireborn gives Poison damage, Skyreach gives Shock damage, Hollow gives Bleed damage, Deepcoral gives stronger Shields. Pets: Shellby Chills, Ember Pup Burns, Stormferret Shocks, Gemhopper Marks.

## Druid: Protector of the Forests

- Base class `druid`, picked at level 10. Weapon type: Totem (a carved staff-sickle with a spirit charm), 6 tiers, and every Cursed shop skin has a totem.
- **Forms.** The druid is always in Bear or Bloom form and starts a fight in Bloom.
  - Bear: Basics become melee claws, +20% damage reduction, +15% damage, Basics apply Bleed.
  - Bloom: Basics become ranged thorn seeds, Basics apply Poison and heal 1% max HP.
  - Every druid Core **shifts** form and its effect depends on the form you shift into. The first Basic after a shift is a Primal Strike for double damage.
  - Bear form draws a spirit bear instead of the hero.
- Advanced classes at stage 30: **Moonfang** (bear, Bleed, Frenzy) and **Grovecaller** (treants, Roots, Sap).
- Ascensions at stage 80: **Eclipsefang** and **Eldergrove**.
- **Sap** (Grovecaller line): healing past full HP is stored as Sap, up to 50% max HP. Grovecaller skills release it as damage.

## Skills

Roles: builder (gains mana or stacks), spender (Core), setup (applies keywords), payoff (consumes or scales with keywords), defensive, utility. "Stays" means the skill keeps its id and save data.

### Novice and any class

| Skill | Role | Keywords | Change |
|---|---|---|---|
| Lantern Swing | builder | none | Stays |
| Ember Toss | spender | Burn | Splash now applies 1 Burn |
| Falling Star | payoff | Mark, stun | Marks the target and deals +50% to Frozen or Rooted |
| Glowmoth Swarm | defensive | heal | Overheal from it counts as Sap for druids |
| Bramble Ward | defensive | Shield, reflect | Reflect also applies 1 Bleed |
| Lantern Hound | cut | | Duplicated the class summons. Refunded |
| Quickstep Tonic | cut | | A flat stat buff with no decisions. Refunded |

### Warrior

| Skill | Role | Keywords | Change |
|---|---|---|---|
| Hack | builder | Bleed | Applies 1 Bleed |
| Twin Slash | builder | Bleed | Second cut has +30% crit chance on Bleeding targets |
| Rending Blow | setup | Bleed | Applies 2 Bleed |
| Cleaving Arc | payoff | Bleed | +12% per Bleed stack on each target |
| Ironbreaker | spender | stun, Shield | Gives a Shield of 10% max HP, damage scales with Shield |
| Tin Squire | defensive | Bleed | Swings apply Bleed |
| Iron Roar | utility | Bleed | Also refreshes every Bleed on the field |
| Earthsplitter | payoff | Rupture | Ruptures every Bleed at 150% |
| Sunsteel Strike (Paladin) | builder | Burn, heal | Applies holy Burn while Shielded |
| Aegis Slam (Paladin) | spender | Shield | Damage +100% of your current Shield |
| Dawnbreak (Paladin) | payoff | heal, Shield | Overheal becomes Shield |
| Frenzy Chop (Berserker) | builder | Bleed, Fury | At 5 Fury it applies 2 Bleed |
| Whirlwind (Berserker) | spender | Bleed | Each spin applies 1 Bleed |
| Bloodrage (Berserker) | payoff | Bleed | Bleeds tick twice as fast and lifesteal |
| Sunlance (Dawnguard) | builder | Burn | Pierces and applies Burn to both |
| Solar Verdict (Dawnguard) | payoff | Burn, Shield | +50% to Burning enemies |
| Sunhalo (Dawnguard) | defensive | Shield | Halo pulses for damage based on your Shield |
| Cleaver Rush (Ravager) | builder | Bleed, Fury | Stays, now uses the shared Bleed |
| Skullsplitter (Ravager) | payoff | Rupture | Ruptures its target at 200% |
| Rampage (Ravager) | spender | Bleed | Basics cleave and apply Bleed to all |

### Archer

| Skill | Role | Keywords | Change |
|---|---|---|---|
| Quick Shot | builder | Mark | Crits on Marked give mana (shared rule) |
| Double Nock | builder | Poison | Each arrow applies 1 Poison |
| Thornshot | setup | Poison | Applies 3 Poison |
| Arrow Rain | spender | Poison | Each arrow applies 1 Poison |
| Splitbolt | setup | Mark | Marks the main target |
| Briar Fox | setup | Poison | Bites apply Poison |
| Hawkeye Focus | utility | Mark | Also Marks the strongest enemy |
| Skypierce Arrow | payoff | Mark | +100% to Marked |
| Deadeye Shot (Sharpshooter) | builder | Mark | +40% crit damage on Marked |
| Hunter's Mark (Sharpshooter) | setup | Mark | Stays, uses shared Mark |
| Needlestorm (Sharpshooter) | payoff | Mark | Arrows seek Marked targets first |
| Bramble Lash (Warden) | setup | Poison, Root | 25% chance to Root |
| Spirit Stag (Warden) | spender | Poison, Root | Roots every enemy 1s |
| Wildgrove (Warden) | payoff | Root | Roots all, Rooted take more DoT |
| Falcon Shot (Skyhunter) | builder | Mark | Falcon dive always crits Marked |
| Starpiercer (Skyhunter) | setup | Mark | Marks everything it pierces |
| Comet Arrow (Skyhunter) | payoff | Mark | Consumes Mark for +100% and spreads Mark |
| Thorn Volley (Wildheart) | builder | Poison | Stays |
| Moonwolf Pack (Wildheart) | spender | Poison | Stays |
| Elder Bloom (Wildheart) | payoff | Bloom | Stays, uses shared Poison |

### Mage

| Skill | Role | Keywords | Change |
|---|---|---|---|
| Spark Bolt | builder | Shock | Applies 1 Shock |
| Frost Mote | builder | Chill | Applies 1 Chill |
| Wisp Orb | builder | copies Core | Applies the keyword of your equipped Core |
| Chain Spark | spender | Shock, Overload | Applies Shock on every jump |
| Cinder Wave | setup | Burn, Thaw | Applies 2 Burn |
| Glacial Spike | spender | Chill, Shatter | New. Chills every enemy twice, +100% to Frozen |
| Pebble Golem | defensive | Root | Slams can Root |
| Moonwell | utility | heal, mana | Stays |
| Starfall | payoff | Burn, Shatter | Meteors Burn, and always Shatter Frozen |
| Scorch Bolt (Pyromancer) | builder | Burn | Applies 2 Burn |
| Pyre Burst (Pyromancer) | payoff | Detonate | Detonates Burn at 120% |
| Phoenix Dive (Pyromancer) | setup | Burn | Applies 3 Burn to all |
| Thunder Jolt (Stormcaller) | builder | Shock | Applies 1 Shock, the echo bolt applies another |
| Tempest (Stormcaller) | setup | Shock | Bolts apply 2 Shock |
| Eye of the Storm (Stormcaller) | payoff | Overload | Overloads every Shocked enemy |
| Magma Shard (Emberlord) | builder | Burn | Burn also catches the nearest enemy |
| Fire Pillars (Emberlord) | setup | Burn | Applies 1 Burn per pillar |
| Cataclysm (Emberlord) | payoff | Detonate | Detonates, then reapplies 3 Burn |
| Arc Lance (Skybreaker) | builder | Shock | Arcs apply Shock |
| Thunderclap (Skybreaker) | payoff | Shock | Consumes Shock: mana and damage per stack |
| Storm Crown (Skybreaker) | spender | Shock | Bolts apply Shock, Overload on full |

### Druid

| Skill | Role | Keywords | Bear form | Bloom form |
|---|---|---|---|---|
| Wildclaw | builder | Bleed / Poison | 120%, 1 Bleed | 100% seed, 1 Poison |
| Rake and Seed | builder | Bleed / Poison | Two claws | Two seeds that heal |
| Briarlash | setup | Root / Poison | 25% Root | 2 Poison |
| Wild Shift | spender | Shield / Poison | Shift to Bear: Shield 12%, 150% to all | Shift to Bloom: 150% to all, 1 Poison, heal 6% |
| Thornroot | setup | Root | Shift to Bear: Root all 1s, 250% front | Shift to Bloom: Root all 1s, 2 Poison |
| Sapling | defensive | Root | Treant summon, slams Root |
| Barkskin | defensive | Shield | Shield 20% (double in Bear) and heal |
| Primal Stampede | payoff | Bleed / Poison | Bears charge, 3 Bleed | Wild Bloom, 3 Poison, heal 20% |
| Moonclaw (Moonfang) | builder | Bleed, Frenzy | 2 Bleed and Frenzy | Poison |
| Feral Leap (Moonfang) | spender | Bleed | Leap 400%, 3 Bleed | 250% all, heal per Bleed |
| Bloodmoon (Moonfang) | payoff | Bleed | Forced Bear: Basics cleave, Bleeds tick fast |
| Seedburst (Grovecaller) | builder | Poison, Sap | Root chance | Poison and heal |
| Overgrowth (Grovecaller) | payoff | Root, Sap | Shift: Root all 1.5s, releases Sap |
| Elder Treant (Grovecaller) | spender | Root | Big treant and Root all |
| Eclipse Claw (Eclipsefang) | builder | Bleed | 2 Bleed | Bleed and Poison |
| Lunar Maul (Eclipsefang) | payoff | Rupture | Shift: Ruptures at 250% | Shift: moonbeams Mark all |
| Total Eclipse (Eclipsefang) | payoff | Bleed | 4 Bleed all, heal per bleeding enemy |
| Sap Bolt (Eldergrove) | builder | Poison, Sap | 2 Poison, heal into Sap |
| Worldroot (Eldergrove) | payoff | Root, Sap | Shift: Root all 2s, releases Sap at 150% |
| Verdant Cataclysm (Eldergrove) | payoff | Poison, Sap | 4 Poison all, releases all Sap, heal 30% |

## Runes

Runes change how a skill plays. Plain stat runes were reworked:

- **Searing**: hits apply 1 Burn.
- **Igniting** (new): hits Detonate Burn on the target.
- **Venomous**: hits apply 1 Poison.
- **Frozen**: hits apply 1 Chill.
- **Arcing**: hits apply 1 Shock and arc to another enemy.
- **Hastened**: faster rhythm (attack speed, mana cost or cooldown).
- **Rending** (new): hits apply 1 Bleed.
- **Vampiric**: heal for part of the damage.
- **Reaping**: more damage to low HP enemies, and kills with it refund mana or cooldown.
- **Sundering**: Marks the target.
- **Keen**: always crits Marked, Frozen or Rooted enemies.
- **Quaking**: chance to Root.
- **Warding**: gives a Shield when used.
- **Echoing**: chance to strike again.
- **Overcharged**: +40% damage, but costs more mana or has a longer cooldown.
- **Lasting**: buffs and summons last longer.

## Talents

Base trees now fork by path at tiers 1 and 2: the left talent feeds one path, the right feeds the other. Advanced and ascension rows each have one path talent, one combo talent, one defensive talent and one Ultimate talent.

## Save migration

- Saves get `kw: 1` once migrated.
- Lantern Hound and Quickstep Tonic are removed. Every copy you collected comes back as a skill chest, and their runes come back as dust.
- Talents are reset for free, with a popup explaining why.
- Runes that no longer exist are refunded as dust. Runes that still exist stay equipped.

## Feel and performance

- Hit-stop on crits, kills and big skill hits, scaled by how big the hit is.
- Screen shake scaled by damage, flashes, ground decals, layered particles.
- Ultimates dim the background, punch the camera in and show the skill name.
- Damage numbers: crits get a burst and are bigger, DoT ticks use the keyword's colour, combos get a callout.
- Status pips with stack counts above every enemy's HP bar.
- A particle budget: effects past the budget are skipped, cosmetic layers first. Reduce effects halves the budget and drops hit-stop and camera punches. Shake and 30fps settings are respected.

## Results

### Build balance

`tools/balance.js` runs every build on the same two accounts (sim snapshots of an archer and a warrior save at stages 50 to 120), three seeds each, with runes picked greedily per build. `rel` is clear speed against the average of all nine builds. The target was no build more than 25% ahead of another.

| Build | Stage 50 | Stage 100 | Stage 150 |
|---|---|---|---|
| Paladin Radiant | 0.99 | 0.99 | 0.95 |
| Berserker Bleed | 0.98 | 1.04 | 1.01 |
| Sharpshooter Mark | 1.09 | 0.95 | 1.01 |
| Warden Venom | 1.04 | 0.97 | 0.95 |
| Pyromancer Burn | 0.91 | 1.04 | 1.04 |
| Pyromancer Frost | 0.89 | 1.06 | 1.14 |
| Stormcaller Shock | 1.10 | 0.97 | 0.98 |
| Moonfang Feral | 1.05 | 1.02 | 1.01 |
| Grovecaller Sap | 0.95 | 0.96 | 0.93 |
| Best over worst | 1.23 | 1.12 | 1.23 |

Before tuning, Mark crit builds were about 3x everyone else, and fire and druid summons were well behind. The big changes: Hunter's Mark, Snipe and Volley damage down 55%, the Skyhunter line down 62%, fire skills up 35 to 55%, Seedburst and Overgrowth nearly doubled, and the Sharpshooter crit bonuses cut.

### Pacing

Keywords added a lot of damage, so monsters get extra HP through `K.kwHp` (1.45). It ramps in from stage 10 to 30 so the first zones play exactly as before. `tools/sim.js`, all four classes on both advanced paths, median of the eight runs:

| | Stage 50 | Stage 100 |
|---|---|---|
| main before this update | about 18h | about 39h |
| this branch, no HP change | about 8h | about 18h |
| this branch, kwHp 1.45 | about 16h | about 29h |
| this branch, kwHp 1.65 | about 31h | about 100h |

1.45 is a little quicker than before, and 1.65 jumps straight into a wall, so I kept 1.45. Single-seed sims vary a lot (one mage run took 42h to reach stage 50). Sims on both main and this branch stall at around stage 95 to 115 within 400 hours, so stage 150 is checked with the fixed-account bench above, not with the pacing sim.

### Visuals

Every skill now has its own effect (`fx_*.js`). One impact frame per skill: [skills-contact.jpg](img/skills-contact.jpg). Every Ultimate before and after: [ultimates-before-after.jpg](img/ultimates-before-after.jpg). Per class sheets with six frames each come from `tools/fxpreview.js` and `tools/fxsheet.py`.

Performance: with 4x CPU throttling and every Ultimate cast every 300ms, the effect code itself used under 1s of script time in a 6s window. Nearly all frame time went to software canvas rasterization, which headless Chromium does without a GPU, so this is not a real phone measurement. The particle cap (140, or 70 with reduce effects) still applies.

### Known issues

- Starfall meteors still use the old meteor art.
- Moonlit Moths and Bramble Ward only fire at low HP, so they are missing from the preview sheets.
- Some existing base icons win over the new SkillFx icons, because skills.js checks the base icon first.
- Arrow Rain and Needlestorm arrows land on random enemies, so the arrow you see can hit a different enemy than the one that took the damage.
- The pacing sim cannot reach stage 150 on either branch.

