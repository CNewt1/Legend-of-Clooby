const SkillData = (() => {
const LIST = [
  { id: 'swing', n: 'Lantern Swing', cls: 'novice', cat: 'Basic', r: 0, m: 12, v: [100], g: [6], d: v => `Bonk the nearest enemy with your weapon for ${v[0]}% ATK.` },
  { id: 'ember', n: 'Ember Toss', cls: 'novice', cat: 'Core', r: 0, m: 40, v: [180, 50], g: [18, 4], d: v => `Lob a lantern ember at the nearest enemy for ${v[0]}% ATK. The blast splashes ${v[1]}% ATK onto everything nearby.` },
  { id: 'hack', n: 'Hack', cls: 'warrior', cat: 'Basic', r: 0, m: 10, v: [110], g: [7], d: v => `A solid overhead chop for ${v[0]}% ATK.` },
  { id: 'twin', n: 'Twin Slash', cls: 'warrior', cat: 'Basic', r: 2, m: 7, v: [65], g: [4], d: v => `Two quick cuts, each for ${v[0]}% ATK. Each cut builds mana, so this fills the bar fastest.` },
  { id: 'rend', n: 'Rending Blow', cls: 'warrior', cat: 'Basic', r: 4, m: 12, v: [120, 45], g: [7, 4], d: v => `A jagged swing for ${v[0]}% ATK that leaves the target bleeding for ${v[1]}% ATK over 3s. Bleeds stack.` },
  { id: 'cleave', n: 'Cleaving Arc', cls: 'warrior', cat: 'Core', r: 0, m: 50, v: [200], g: [22], d: v => `A huge sweeping slash that hits every enemy on screen for ${v[0]}% ATK.` },
  { id: 'bash', n: 'Ironbreaker', cls: 'warrior', cat: 'Core', r: 3, m: 70, v: [420, 1.2], g: [45, .05], d: v => `Slam the front enemy with your whole weight for ${v[0]}% ATK and a ${v[1]}s stun. Deals double damage to boss shields.` },
  { id: 'shot', n: 'Quick Shot', cls: 'archer', cat: 'Basic', r: 0, m: 10, v: [100], g: [6], d: v => `Fire an arrow at the nearest enemy for ${v[0]}% ATK.` },
  { id: 'nock', n: 'Double Nock', cls: 'archer', cat: 'Basic', r: 2, m: 7, v: [60], g: [4], d: v => `Two arrows on one string, each for ${v[0]}% ATK. Each arrow builds mana.` },
  { id: 'thorn', n: 'Thornshot', cls: 'archer', cat: 'Basic', r: 4, m: 12, v: [110, 40], g: [7, 4], d: v => `A bramble-tipped arrow for ${v[0]}% ATK that poisons the target for ${v[1]}% ATK over 4s. Poison stacks.` },
  { id: 'rain', n: 'Arrow Rain', cls: 'archer', cat: 'Core', r: 0, m: 45, v: [6, 60], g: [0, 8], d: v => `Loose a volley into the sky: ${v[0]} arrows rain down on random enemies for ${v[1]}% ATK each.` },
  { id: 'split', n: 'Splitbolt', cls: 'archer', cat: 'Core', r: 3, m: 60, v: [300, 90], g: [32, 10], d: v => `A heavy bolt hits the front enemy for ${v[0]}% ATK, then bursts into three shards that hit the enemies behind for ${v[1]}% ATK each.` },
  { id: 'spark', n: 'Spark Bolt', cls: 'mage', cat: 'Basic', r: 0, m: 12, v: [95], g: [6], d: v => `Flick a crackling bolt at the nearest enemy for ${v[0]}% ATK.` },
  { id: 'frost', n: 'Frost Mote', cls: 'mage', cat: 'Basic', r: 2, m: 12, v: [100, 15], g: [6, 1.5], d: v => `A spinning ice crystal for ${v[0]}% ATK. The target attacks ${v[1]}% slower for 2s.` },
  { id: 'wisp', n: 'Wisp Orb', cls: 'mage', cat: 'Basic', r: 4, m: 15, v: [80, 2], g: [5, 0], d: v => `A little wisp hits for ${v[0]}% ATK, then bounces to ${v[1]} more enemies. It builds extra mana.` },
  { id: 'chain', n: 'Chain Spark', cls: 'mage', cat: 'Core', r: 0, m: 50, v: [150, 4], g: [16, 0], d: v => `Lightning leaps from enemy to enemy, ${v[1]} jumps, each for ${v[0]}% ATK.` },
  { id: 'cinder', n: 'Cinder Wave', cls: 'mage', cat: 'Core', r: 3, m: 65, v: [230, 60], g: [25, 6], d: v => `Roll a wall of fire across the field: ${v[0]}% ATK to every enemy, then ${v[1]}% ATK burn over 3s.` },
  { id: 'hound', n: 'Lantern Hound', cls: 'any', cat: 'Summon', r: 3, cd: 25, v: [70, 15], g: [10, 1], d: v => `Call a lantern hound for 12s. Its bites deal ${v[0]}% ATK with a ${v[1]}% chance to stun for 1s.` },
  { id: 'squire', n: 'Tin Squire', cls: 'warrior', cat: 'Summon', r: 3, cd: 28, v: [80, 30], g: [11, 2], d: v => `A small squire marches in for 15s, swinging for ${v[0]}% ATK and taking ${v[1]}% of the hits meant for you.` },
  { id: 'fox', n: 'Briar Fox', cls: 'archer', cat: 'Summon', r: 3, cd: 25, v: [75, 30], g: [10, 4], d: v => `A bramble fox joins you for 14s. Bites deal ${v[0]}% ATK and make the target bleed for ${v[1]}% ATK over 3s.` },
  { id: 'golem', n: 'Pebble Golem', cls: 'mage', cat: 'Summon', r: 3, cd: 28, v: [60, 20], g: [9, 3], d: v => `Raise a mossy golem for 16s. It draws enemy attacks and slams for ${v[0]}% ATK, and its slams have a ${v[1]}% stun chance.` },
  { id: 'star', n: 'Falling Star', cls: 'any', cat: 'Ultimate', r: 4, cd: 30, v: [650, 2], g: [80, .1], d: v => `Pull a grumpy star out of the sky onto the strongest enemy: ${v[0]}% ATK and a ${v[1]}s stun.` },
  { id: 'quake', n: 'Earthsplitter', cls: 'warrior', cat: 'Ultimate', r: 5, cd: 40, v: [1000, 2.5], g: [120, .1], d: v => `Leap and drive your sword into the ground: ${v[0]}% ATK to all enemies, a ${v[1]}s stun, and it shatters boss shields.` },
  { id: 'pierce', n: 'Skypierce Arrow', cls: 'archer', cat: 'Ultimate', r: 4, cd: 32, v: [800], g: [95], d: v => `A shining arrow that passes through every enemy in the line for ${v[0]}% ATK, ignoring shields.` },
  { id: 'meteor', n: 'Starfall', cls: 'mage', cat: 'Ultimate', r: 5, cd: 40, v: [10, 180], g: [0, 22], d: v => `Call down ${v[0]} burning meteors over 2 seconds, each for ${v[1]}% ATK to whatever it lands on.` },
  { id: 'moths', n: 'Glowmoth Swarm', cls: 'any', cat: 'Utility', r: 1, cd: 15, v: [15], g: [1.5], d: v => `A swarm of glowmoths restores ${v[0]}% of your max HP over 3 seconds.` },
  { id: 'tonic', n: 'Quickstep Tonic', cls: 'any', cat: 'Utility', r: 1, cd: 18, v: [40, 6], g: [4, .3], d: v => `Gulp a fizzy tonic: +${v[0]}% attack speed for ${v[1]}s. Faster basics mean faster mana.` },
  { id: 'ward', n: 'Bramble Ward', cls: 'any', cat: 'Utility', r: 2, cd: 20, v: [25, 30], g: [2.5, 6], d: v => `A thorny vine shield absorbs ${v[0]}% of your max HP for 8s. Anything that hits it takes ${v[1]}% ATK back.` },
  { id: 'roar', n: 'Iron Roar', cls: 'warrior', cat: 'Utility', r: 2, cd: 22, v: [35, 20], g: [4, 1.5], d: v => `Bellow from behind the visor: +${v[0]}% ATK and ${v[1]}% less damage taken for 8s.` },
  { id: 'hawk', n: 'Hawkeye Focus', cls: 'archer', cat: 'Utility', r: 2, cd: 20, v: [25, 60], g: [2, 6], d: v => `Narrow your eyes: +${v[0]}% crit chance and +${v[1]}% crit damage for 7s.` },
  { id: 'smite', n: 'Sunsteel Strike', cls: 'warrior', adv: 'paladin', cat: 'Basic', r: 4, m: 11, v: [125, 1], g: [8, .1], d: v => `A blazing sword strike for ${v[0]}% ATK that restores ${v[1]}% of your max HP.` },
  { id: 'aegis', n: 'Aegis Slam', cls: 'warrior', adv: 'paladin', cat: 'Core', r: 5, m: 60, v: [430, 20], g: [45, 2], d: v => `Slam the front enemy with your shield for ${v[0]}% ATK, then raise a holy barrier that absorbs ${v[1]}% of your max HP for 6s.` },
  { id: 'dawn', n: 'Dawnbreak', cls: 'warrior', adv: 'paladin', cat: 'Ultimate', r: 5, cd: 38, v: [900, 25], g: [110, 2], d: v => `Raise your sword and bring down a pillar of sunlight: ${v[0]}% ATK to every enemy, and you heal ${v[1]}% of your max HP.` },
  { id: 'maul', n: 'Frenzy Chop', cls: 'warrior', adv: 'berserker', cat: 'Basic', r: 4, m: 10, v: [110, 3], g: [7, .2], d: v => `A wild chop for ${v[0]}% ATK. Each hit adds a Fury stack: +${v[1]}% attack speed for 4s, up to 5 stacks.` },
  { id: 'whirl', n: 'Whirlwind', cls: 'warrior', adv: 'berserker', cat: 'Core', r: 5, m: 55, v: [95, 3], g: [10, 0], d: v => `Spin through the crowd ${v[1]} times, hitting every enemy for ${v[0]}% ATK each spin. Lifesteal works on every hit.` },
  { id: 'rage', n: 'Bloodrage', cls: 'warrior', adv: 'berserker', cat: 'Ultimate', r: 5, cd: 35, v: [45, 15], g: [4, 1], d: v => `Let the red mist in for 8s: +${v[0]}% ATK and +${v[1]}% lifesteal on every hit, skills included.` },
  { id: 'snipe', n: 'Deadeye Shot', cls: 'archer', adv: 'sharpshooter', cat: 'Basic', r: 4, m: 11, v: [120, 15], g: [7, 1], d: v => `A slow, careful shot for ${v[0]}% ATK with +${v[1]}% crit chance.` },
  { id: 'mark', n: "Hunter's Mark", cls: 'archer', adv: 'sharpshooter', cat: 'Core', r: 5, m: 60, v: [270, 15], g: [29, 1], d: v => `Mark the toughest enemy and put an arrow through it for ${v[0]}% ATK. This shot always crits, and the target takes ${v[1]}% more damage for 6s.` },
  { id: 'volley', n: 'Needlestorm', cls: 'archer', adv: 'sharpshooter', cat: 'Ultimate', r: 5, cd: 34, v: [12, 110], g: [0, 12], d: v => `Empty the quiver: ${v[0]} arrows over 2 seconds at random enemies, each for ${v[1]}% ATK with +50% crit chance.` },
  { id: 'vine', n: 'Bramble Lash', cls: 'archer', adv: 'warden', cat: 'Basic', r: 4, m: 12, v: [105, 50], g: [6, 5], d: v => `A thorny vine arrow for ${v[0]}% ATK that slows the target by 30% and poisons it for ${v[1]}% ATK over 4s.` },
  { id: 'stag', n: 'Spirit Stag', cls: 'archer', adv: 'warden', cat: 'Core', r: 5, m: 60, v: [240, 80], g: [26, 8], d: v => `A glowing stag charges through every enemy for ${v[0]}% ATK and leaves each one poisoned for ${v[1]}% ATK over 4s.` },
  { id: 'grove', n: 'Wildgrove', cls: 'archer', adv: 'warden', cat: 'Ultimate', r: 5, cd: 36, v: [700, 1.5], g: [85, .05], d: v => `Roots burst up under every enemy: ${v[0]}% ATK and they're held in place for ${v[1]}s. Your summons stay 4s longer.` },
  { id: 'scorch', n: 'Scorch Bolt', cls: 'mage', adv: 'pyromancer', cat: 'Basic', r: 4, m: 12, v: [100, 65], g: [6, 6], d: v => `A spitting firebolt for ${v[0]}% ATK that burns the target for ${v[1]}% ATK over 3s. Burns stack.` },
  { id: 'pyre', n: 'Pyre Burst', cls: 'mage', adv: 'pyromancer', cat: 'Core', r: 5, m: 65, v: [280, 130], g: [30, 13], d: v => `Ignite the air around the front enemy: ${v[0]}% ATK to every enemy, plus ${v[1]}% ATK more to anything already burning.` },
  { id: 'phoenix', n: 'Phoenix Dive', cls: 'mage', adv: 'pyromancer', cat: 'Ultimate', r: 5, cd: 38, v: [850, 300], g: [100, 30], d: v => `A firebird swoops across the field: ${v[0]}% ATK to every enemy, then a ${v[1]}% ATK burn over 4s.` },
  { id: 'jolt', n: 'Thunder Jolt', cls: 'mage', adv: 'stormcaller', cat: 'Basic', r: 4, m: 13, v: [100, 35], g: [6, 1.5], d: v => `A snapping bolt for ${v[0]}% ATK, with a ${v[1]}% chance that lightning strikes the target again for 150% ATK.` },
  { id: 'tempest', n: 'Tempest', cls: 'mage', adv: 'stormcaller', cat: 'Core', r: 5, m: 60, v: [145, 6], g: [15, 0], d: v => `Call a storm cloud that throws ${v[1]} lightning bolts at random enemies, each for ${v[0]}% ATK with a short stun.` },
  { id: 'eye', n: 'Eye of the Storm', cls: 'mage', adv: 'stormcaller', cat: 'Ultimate', r: 5, cd: 34, v: [900, 40], g: [105, 2], d: v => `The sky splits open and a huge bolt hits every enemy for ${v[0]}% ATK. You get ${v[1]} mana back.` },
  { id: 'sunlance', n: 'Sunlance', cls: 'warrior', adv: 'paladin', asc: 'dawnguard', cat: 'Basic', r: 5, m: 11, v: [130, 60], g: [8, 5], d: v => `Thrust a spear of sunlight for ${v[0]}% ATK. It pierces through to the enemy behind for ${v[1]}% ATK.` },
  { id: 'verdict', n: 'Solar Verdict', cls: 'warrior', adv: 'paladin', asc: 'dawnguard', cat: 'Core', r: 5, m: 60, v: [320, 1, 15], g: [34, .05, 1.5], d: v => `A hammer of sunlight falls on every enemy for ${v[0]}% ATK and a ${v[1]}s stun. You gain a barrier worth ${v[2]}% of your max HP for 6s.` },
  { id: 'sunhalo', n: 'Sunhalo', cls: 'warrior', adv: 'paladin', asc: 'dawnguard', cat: 'Ultimate', r: 5, cd: 40, v: [800, 30], g: [95, 2], d: v => `Crown yourself in a blazing halo: ${v[0]}% ATK to every enemy, and you take ${v[1]}% less damage for 8s.` },
  { id: 'cleaver', n: 'Cleaver Rush', cls: 'warrior', adv: 'berserker', asc: 'ravager', cat: 'Basic', r: 5, m: 10, v: [115, 50], g: [7, 5], d: v => `A brutal chop for ${v[0]}% ATK that bleeds the target for ${v[1]}% ATK over 3s. Each hit adds a Fury stack: +3% attack speed for 4s, up to 5 stacks.` },
  { id: 'skullsplit', n: 'Skullsplitter', cls: 'warrior', adv: 'berserker', asc: 'ravager', cat: 'Core', r: 5, m: 60, v: [380, 60], g: [40, 6], d: v => `Leap onto the toughest enemy for ${v[0]}% ATK, ${v[1]}% more if it's under half HP. The impact hits everything else for a third of that.` },
  { id: 'rampage', n: 'Rampage', cls: 'warrior', adv: 'berserker', asc: 'ravager', cat: 'Ultimate', r: 5, cd: 36, v: [60, 30], g: [5, 2], d: v => `Go on a rampage for 8s: every Basic also hits all other enemies for ${v[0]}% ATK, and you get +${v[1]}% attack speed.` },
  { id: 'falcon', n: 'Falcon Shot', cls: 'archer', adv: 'sharpshooter', asc: 'skyhunter', cat: 'Basic', r: 5, m: 11, v: [110, 45], g: [7, 4], d: v => `An arrow for ${v[0]}% ATK, then your falcon dives the same target for ${v[1]}% ATK.` },
  { id: 'starpierce', n: 'Starpiercer', cls: 'archer', adv: 'sharpshooter', asc: 'skyhunter', cat: 'Core', r: 5, m: 60, v: [260, 30], g: [28, 0], d: v => `A star-tipped arrow passes through every enemy in the line for ${v[0]}% ATK with +${v[1]}% crit chance, ignoring shields.` },
  { id: 'comet', n: 'Comet Arrow', cls: 'archer', adv: 'sharpshooter', asc: 'skyhunter', cat: 'Ultimate', r: 5, cd: 36, v: [1400, 300], g: [160, 30], d: v => `Draw a comet down onto the strongest enemy: ${v[0]}% ATK that always crits and shatters shields, then it bursts for ${v[1]}% ATK on everything else.` },
  { id: 'thornvolley', n: 'Thorn Volley', cls: 'archer', adv: 'warden', asc: 'wildheart', cat: 'Basic', r: 5, m: 12, v: [45, 25], g: [3, 3], d: v => `Fire three thorns at the nearest enemies, each for ${v[0]}% ATK and a ${v[1]}% ATK poison over 4s.` },
  { id: 'moonpack', n: 'Moonwolf Pack', cls: 'archer', adv: 'warden', asc: 'wildheart', cat: 'Core', r: 5, m: 60, v: [140, 40], g: [15, 4], d: v => `Two spirit wolves race through every enemy, each biting for ${v[0]}% ATK and leaving a ${v[1]}% ATK poison over 4s.` },
  { id: 'bloom', n: 'Elder Bloom', cls: 'archer', adv: 'warden', asc: 'wildheart', cat: 'Ultimate', r: 5, cd: 38, v: [600, 150], g: [70, 10], d: v => `A giant elder flower bursts open: ${v[0]}% ATK to every enemy, and every poison on them pops at once for ${v[1]}% of its remaining damage.` },
  { id: 'magma', n: 'Magma Shard', cls: 'mage', adv: 'pyromancer', asc: 'emberlord', cat: 'Basic', r: 5, m: 12, v: [105, 70], g: [6, 6], d: v => `A molten shard for ${v[0]}% ATK that burns the target for ${v[1]}% ATK over 3s. The burn also catches the nearest other enemy.` },
  { id: 'firepillar', n: 'Fire Pillars', cls: 'mage', adv: 'pyromancer', asc: 'emberlord', cat: 'Core', r: 5, m: 65, v: [120, 3], g: [13, 0], d: v => `Fire pillars erupt under every enemy ${v[1]} times, each for ${v[0]}% ATK plus a short burn.` },
  { id: 'cataclysm', n: 'Cataclysm', cls: 'mage', adv: 'pyromancer', asc: 'emberlord', cat: 'Ultimate', r: 5, cd: 40, v: [900, 400], g: [105, 40], d: v => `A tiny sun crashes into the field: ${v[0]}% ATK to every enemy, then the scorched ground burns them for ${v[1]}% ATK over 4s.` },
  { id: 'arclance', n: 'Arc Lance', cls: 'mage', adv: 'stormcaller', asc: 'skybreaker', cat: 'Basic', r: 5, m: 14, v: [100, 50], g: [6, 4], d: v => `A lance of lightning for ${v[0]}% ATK that arcs to 2 more enemies for ${v[1]}% ATK each.` },
  { id: 'thunderclap', n: 'Thunderclap', cls: 'mage', adv: 'stormcaller', asc: 'skybreaker', cat: 'Core', r: 5, m: 55, v: [240, 8], g: [26, 0], d: v => `A thunderclap hits every enemy for ${v[0]}% ATK with a short stun. You get ${v[1]} mana back for each enemy hit, up to 30.` },
  { id: 'stormcrown', n: 'Storm Crown', cls: 'mage', adv: 'stormcaller', asc: 'skybreaker', cat: 'Ultimate', r: 5, cd: 36, v: [16, 150], g: [0, 17], d: v => `Wear a crown of storms for 8s: ${v[0]} bolts strike random enemies, each for ${v[1]}% ATK.` },
  { id: 'moon', n: 'Moonwell', cls: 'mage', cat: 'Utility', r: 2, cd: 22, v: [30, 30], g: [2.5, 2], d: v => `Open a moonlit pool under your feet that restores ${v[0]}% of your max HP over 5s, clears stuns and refills ${v[1]} mana.` }
];const MAXLV = 10;
const COPIES = [1, 2, 3, 4, 5, 6, 8, 10, 12];
const vals = (s, lv) => s.v.map((b, i) => { const x = b + s.g[i] * (lv - 1); return Number.isInteger(x) ? x : +x.toFixed(1); });
const desc = (s, lv = 1) => s.d(vals(s, lv));
const CHEST = [[55, 28, 12, 4.2, .7, .1], [48, 30, 15, 5.5, 1.3, .2], [40, 31, 18, 8, 2.6, .4], [33, 31, 21, 10.5, 3.8, .7], [26, 30, 24, 14, 5, 1]];

const CATS = ['Basic', 'Core', 'Summon', 'Ultimate', 'Utility'];
const TYPEC = { Basic: '#d8dfea', Core: '#ff7a4a', Summon: '#4aa3ff', Ultimate: '#c27aff', Utility: '#5fd068' };
const MANA = 100;
const cost = s => s.cat === 'Basic' ? `+${s.m} mana` : s.cat === 'Core' ? `${s.m} mana` : `${s.cd}s cooldown`;
const byId = Object.fromEntries(LIST.map(x => [x.id, x]));

const ELEM = {
  flame: { n: 'Flame', c: '#ff7a2e', k: 'dotP', v: [15, 40], d: 'burn, bleed and poison damage' },
  venom: { n: 'Venom', c: '#8ae04a', k: 'boss', v: [10, 25], d: 'boss damage' },
  frost: { n: 'Frost', c: '#7fd8ff', k: 'dr', v: [5, 12], d: 'less damage taken' },
  storm: { n: 'Storm', c: '#ffe23a', k: 'aspd', v: [8, 20], d: 'attack speed' },
  blood: { n: 'Blood', c: '#ff4a5a', k: 'life', v: [3, 8], d: 'lifesteal' },
  shadow: { n: 'Shadow', c: '#b07aff', k: 'critDmg', v: [20, 50], d: 'crit damage' },
  earth: { n: 'Earth', c: '#c99a5a', k: 'hpP', v: [10, 25], d: 'HP' },
  arcane: { n: 'Arcane', c: '#ff7ae0', k: 'cdr', v: [5, 12], d: 'faster cooldowns' }
};
const RUNEFX = {
  burn: { n: 'Searing', el: 'flame', v: 40, d: v => `Hits also burn for ${v}% of the hit over 3s.` },
  poison: { n: 'Venomous', el: 'venom', v: 50, d: v => `Hits also poison for ${v}% of the hit over 4s.` },
  chill: { n: 'Frozen', el: 'frost', v: 30, d: v => `Hits slow the target by ${v}% for 2s.` },
  chain: { n: 'Arcing', el: 'storm', v: 45, d: v => `Each hit arcs to another enemy for ${v}% of the damage.` },
  swift: { n: 'Hastened', el: 'storm', v: 15, d: (v, c) => c === 'Basic' ? `+${v}% attack speed while this is your Basic.` : c === 'Core' ? `Costs ${v}% less mana.` : `Cooldown ${v}% shorter.` },
  leech: { n: 'Vampiric', el: 'blood', v: 8, d: v => `Heals you for ${v}% of the damage it deals.` },
  execute: { n: 'Reaping', el: 'blood', v: 60, d: v => `+${v}% damage to enemies under 35% HP.` },
  expose: { n: 'Sundering', el: 'shadow', v: 12, d: v => `Targets take ${v}% more damage from everything for 4s.` },
  crit: { n: 'Keen', el: 'shadow', v: 20, d: v => `+${v}% crit chance on this skill.` },
  stun: { n: 'Quaking', el: 'earth', v: 15, d: v => `Hits have a ${v}% chance to stun for 1s.` },
  ward: { n: 'Warding', el: 'earth', v: 8, d: v => `Using it shields you for ${v}% of your max HP for 6s.` },
  echo: { n: 'Echoing', el: 'arcane', v: 25, d: v => `Each hit has a ${v}% chance to strike again for half damage.` },
  power: { n: 'Empowered', el: 'arcane', v: 25, d: v => `+${v}% damage.` },
  extend: { n: 'Lasting', el: 'arcane', v: 35, d: v => `Lasts ${v}% longer.` }
};
const RUNESET = {
  hack: ['burn', 'leech', 'stun'], twin: ['chain', 'crit', 'poison'], rend: ['execute', 'leech', 'echo'], shot: ['chill', 'crit', 'swift'], nock: ['poison', 'chain', 'echo'],
  thorn: ['expose', 'swift', 'execute'], spark: ['chain', 'chill', 'swift'], frost: ['expose', 'echo', 'burn'], wisp: ['power', 'swift', 'leech'],
  smite: ['burn', 'leech', 'echo'], maul: ['leech', 'execute', 'swift'], snipe: ['crit', 'execute', 'expose'], vine: ['poison', 'chill', 'stun'], scorch: ['burn', 'echo', 'swift'], jolt: ['chain', 'stun', 'power'],
  cleave: ['burn', 'leech', 'swift'], bash: ['stun', 'expose', 'ward'], rain: ['poison', 'chill', 'echo'], split: ['chain', 'crit', 'power'], chain: ['stun', 'power', 'swift'], cinder: ['burn', 'chill', 'execute'],
  aegis: ['ward', 'stun', 'leech'], whirl: ['leech', 'burn', 'swift'], mark: ['expose', 'execute', 'crit'], stag: ['poison', 'stun', 'power'], pyre: ['burn', 'execute', 'echo'], tempest: ['chain', 'stun', 'swift'],
  squire: ['power', 'stun', 'extend'], fox: ['poison', 'leech', 'extend'], golem: ['stun', 'chill', 'extend'],
  quake: ['stun', 'ward', 'swift'], pierce: ['expose', 'crit', 'swift'], meteor: ['burn', 'stun', 'power'], dawn: ['ward', 'power', 'swift'], rage: ['extend', 'ward', 'swift'],
  volley: ['poison', 'chain', 'crit'], grove: ['poison', 'chill', 'swift'], phoenix: ['burn', 'execute', 'swift'], eye: ['chain', 'expose', 'power'],
  roar: ['extend', 'ward', 'swift'], hawk: ['extend', 'swift', 'ward'], moon: ['extend', 'swift', 'ward'],
  sunlance: ['burn', 'leech', 'echo'], cleaver: ['leech', 'execute', 'swift'], falcon: ['crit', 'expose', 'echo'], thornvolley: ['poison', 'chill', 'swift'], magma: ['burn', 'chain', 'swift'], arclance: ['chain', 'stun', 'power'],
  verdict: ['ward', 'stun', 'power'], skullsplit: ['execute', 'leech', 'expose'], starpierce: ['crit', 'expose', 'power'], moonpack: ['poison', 'stun', 'echo'], firepillar: ['burn', 'execute', 'echo'], thunderclap: ['stun', 'chain', 'swift'],
  sunhalo: ['ward', 'power', 'swift'], rampage: ['extend', 'leech', 'swift'], comet: ['expose', 'crit', 'power'], bloom: ['poison', 'power', 'swift'], cataclysm: ['burn', 'execute', 'swift'], stormcrown: ['chain', 'extend', 'power']
};
const RUNEMAX = 5, RUNECOPIES = [1, 2, 3, 4];
const RUNES = {};
for (const sk in RUNESET) for (const e of RUNESET[sk]) RUNES[sk + ':' + e] = { id: sk + ':' + e, sk, e, el: RUNEFX[e].el, n: RUNEFX[e].n };
const runeVal = (id, lv = 1) => { const r = RUNES[id]; return +(RUNEFX[r.e].v * (1 + .25 * (lv - 1))).toFixed(1); };
const runeDesc = (id, lv = 1) => { const r = RUNES[id]; return RUNEFX[r.e].d(runeVal(id, lv), byId[r.sk].cat); };
return { LIST, byId, CATS, MANA, cost, MAXLV, COPIES, CHEST, TYPEC, vals, desc, ELEM, RUNEFX, RUNESET, RUNES, RUNEMAX, RUNECOPIES, runeVal, runeDesc };
})();
if (typeof module !== 'undefined') module.exports = SkillData;
