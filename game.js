const Core = (() => {
const SD = typeof SkillData !== 'undefined' ? SkillData : require('./skilldata.js');
const SLOTS = ['weapon', 'helmet', 'armor', 'gloves', 'boots', 'belt', 'ring', 'amulet'];
const MAIN = { weapon: ['atk', 1], gloves: ['atk', .45], ring: ['atk', .55], amulet: ['atk', .4], helmet: ['hp', .6], armor: ['hp', 1], boots: ['hp', .45], belt: ['hp', .5] };
const RMULT = [1, 1.45, 2.1, 3, 4.3, 6.2, 8.4, 11.5];
const RNAME = ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary', 'Mythic'];
const SUBS = {
  crit: [2, 5, 'Crit chance'], critDmg: [10, 25, 'Crit damage'], aspd: [3, 7, 'Attack speed'], life: [2, 5, 'Lifesteal'],
  dodge: [2, 5, 'Dodge'], combo: [3, 7, 'Combo hit'], stun: [2, 4, 'Stun'], counter: [4, 9, 'Counterattack'],
  regen: [.3, .8, 'HP regen /s'], boss: [5, 12, 'Boss damage'], atkP: [3, 8, 'ATK'], hpP: [3, 8, 'HP']
};
const CAP = { crit: 75, dodge: 50, aspd: 150, combo: 60, stun: 35, counter: 60, life: 40, regen: 5, dr: 50, cdr: 40, costRed: 40 };
const PRE = [['Plain', 'Worn', 'Simple', 'Patched'], ['Sturdy', 'Brookside', 'Fine', 'Mossy'], ['Gilded', 'Keen', 'Tidewrought', 'Bright'], ['Duskforged', 'Starlit', 'Runed', 'Moonlit'], ['Sunwing', 'Kingsfall', 'Ember-crowned', 'Gloamking'], ['Lanternheart', 'Worldroot', 'Ninth Dawn', 'Everflame']];
const NOUN = { weapon: ['Shortsword', 'Blade', 'Saber'], helmet: ['Sallet', 'Helm', 'Cap'], armor: ['Cuirass', 'Mail', 'Plate'], gloves: ['Gauntlets', 'Grips', 'Gloves'], boots: ['Boots', 'Striders', 'Greaves'], belt: ['Belt', 'Girdle', 'Sash'], ring: ['Ring', 'Band', 'Seal'], amulet: ['Amulet', 'Pendant', 'Charm'] };
const ZONES = [
  { name: 'Bramblebottom Woods', bg: 'woods', mons: ['snapjaw', 'bogblob', 'boar', 'gobbin', 'duskwing'], boss: 'gnarlwood', bossName: 'Old Gnarlwood' },
  { name: 'Saltspray Shore', bg: 'shore', mons: ['pinchy', 'jellypuff', 'spikepuff', 'gull', 'tideturtle'], boss: 'clamjaw', bossName: 'Captain Clamjaw' },
  { name: 'Glowcap Caverns', bg: 'caves', mons: ['sporeling', 'glimmerbat', 'spitcap', 'rockmite', 'gloomslime'], boss: 'glowqueen', bossName: 'The Glowcap Queen' },
  { name: 'Frostfang Pass', bg: 'frost', mons: ['snowpup', 'flurry', 'frostimp', 'yetling', 'penguard'], boss: 'rimeclaw', bossName: 'Old Rimeclaw' },
  { name: 'Cinderpeak', bg: 'volcano', mons: ['cinderling', 'ashbat', 'lavaslug', 'basalt', 'pyreshaman'], boss: 'forgemaw', bossName: 'Forgemaw' },
  { name: 'Gloommire', bg: 'mire', mons: ['mirefrog', 'reedling', 'wisplet', 'mudhulk', 'bogwitch'], boss: 'mirelurk', bossName: 'Mother Mirelurk' },
  { name: 'Sunscour Dunes', bg: 'dunes', mons: ['sandimp', 'scorpling', 'dustdevil', 'dunebeetle', 'cactoid'], boss: 'colossus', bossName: 'The Dune Colossus' },
  { name: 'Skyreach Isles', bg: 'sky', mons: ['puffcloud', 'harpling', 'windsprite', 'stormram', 'skymonk'], boss: 'thunderwing', bossName: 'Thunderwing' },
  { name: 'Hollowgrave', bg: 'grave', mons: ['bonepup', 'wraithling', 'ectoslime', 'tombknight', 'candlewraith'], boss: 'hollowking', bossName: 'The Hollow King' },
  { name: 'The Starless Rift', bg: 'rift', mons: ['voidling', 'gazer', 'nebuslime', 'starmite', 'astralmage'], boss: 'unlit', bossName: 'The Unlit' },
  { name: 'Cogspire Ruins', bg: 'cogs', mons: ['cogling', 'boltbug', 'greasegob', 'brassback', 'tinkerbot'], boss: 'ironheart', bossName: 'Old Ironheart' },
  { name: 'The Coral Deep', bg: 'deep', mons: ['reefdart', 'inkling', 'bloomjelly', 'coralcrab', 'pearlsage'], boss: 'lanternjaw', bossName: 'Old Lanternjaw' },
  { name: 'Prismwood', bg: 'prism', mons: ['glintfox', 'prismoth', 'geodling', 'shardshell', 'lumidryad'], boss: 'prismhart', bossName: 'The Prism Hart' },
  { name: 'Gloamfair', bg: 'carnival', mons: ['windup', 'puffloon', 'taffyblob', 'carocolt', 'jester'], boss: 'ringmaster', bossName: 'The Stringmaster' },
  { name: 'The Dawnspire', bg: 'citadel', mons: ['halofox', 'bellwing', 'dawnjelly', 'sentinel', 'acolyte'], boss: 'sovereign', bossName: 'The Dawn Sovereign' },
  { name: 'The Fallen Spire', bg: 'fallen', mons: ['ashfox', 'tollwraith', 'impling', 'blacksentinel', 'cultist'], boss: 'fallensov', bossName: 'The Fallen Sovereign', hz: [['strike', 'Falling Halos']], c: '#ff7a2a' },
  { name: 'Brimstone Gate', bg: 'gate', mons: ['chainhound', 'hexjester', 'tarblob', 'gatefiend', 'brandpriest'], boss: 'gatewarden', bossName: 'The Gatewarden', hz: [['bind', 'Hell Chains']], c: '#ff5a1a' },
  { name: 'Shatterglass Hollow', bg: 'shatter', mons: ['bloodglint', 'cindermoth', 'shardimp', 'mirrorfiend', 'ashdryad'], boss: 'shatterhart', bossName: 'The Shattered Hart', hz: [['strike', 'Glass Rain']], c: '#ff3a6a' },
  { name: 'The Boiling Deep', bg: 'boil', mons: ['scaldfin', 'tarink', 'blisterjelly', 'kettlecrab', 'brinefiend'], boss: 'scaldjaw', bossName: 'Old Scaldjaw', hz: [['burn', 'Scalding Vents']], c: '#ff8a3a' },
  { name: 'The Hellforge', bg: 'furnace', mons: ['slagcog', 'brandbot', 'stokerimp', 'bellbrute', 'chainfiend'], boss: 'hellengine', bossName: 'The Hellforge Engine', hz: [['erupt', 'Slag Burst']], c: '#ffa21a' },
  { name: 'The Burning Void', bg: 'burnvoid', mons: ['cindervoid', 'hellgazer', 'cometfiend', 'voidhound', 'ruinseer'], boss: 'unmade', bossName: 'The Unmade', hz: [['strike', 'Falling Stars']], c: '#c84aff' },
  { name: 'The Ossuary of Flame', bg: 'ossuary', mons: ['hellpup', 'pyrewraith', 'skullimp', 'ashknight', 'bonefiend'], boss: 'charking', bossName: 'The Charred King', hz: [['burn', 'Pyre Vents']], c: '#ff6a2a' },
  { name: 'Stormfire Wastes', bg: 'stormfire', mons: ['hellharpy', 'emberdrake', 'smogcloud', 'brimram', 'thunderimp'], boss: 'ashwing', bossName: 'Ashwing', hz: [['strike', 'Brimstone Lightning']], c: '#ffd23a' },
  { name: 'The Glass Desert', bg: 'glass', mons: ['glassscorp', 'dustfiend', 'wyrmling', 'saltgolem', 'suneater'], boss: 'moltencol', bossName: 'The Molten Colossus', hz: [['ash', 'Ashstorm']], c: '#ffb24a' },
  { name: 'The Blood Mire', bg: 'bloodmire', mons: ['leechfrog', 'bloodwisp', 'gutfiend', 'rothulk', 'thornhag'], boss: 'bloodmother', bossName: 'The Blood Mother', hz: [['burn', 'Boiling Blood']], c: '#e0203a' },
  { name: 'The Molten Throat', bg: 'throat', mons: ['hellcinder', 'magmaslug', 'obsidimp', 'pitfiend', 'flamedjinn'], boss: 'pitmaw', bossName: 'Pitmaw', hz: [['erupt', 'Magma Geysers']], c: '#ff4a0a' },
  { name: 'The Frozen Ninth', bg: 'frozen', mons: ['gravepup', 'rimedevil', 'icewraith', 'boundgiant', 'frostfiend'], boss: 'tyrant', bossName: 'The Frozen Tyrant', hz: [['bind', 'Grasping Ice']], c: '#6ad8ff' },
  { name: 'The Writhing Dark', bg: 'writhe', mons: ['bloodbat', 'tendril', 'rotcap', 'broodspawn', 'watcher'], boss: 'broodqueen', bossName: 'The Brood Queen', hz: [['bind', 'Grasping Tendrils'], ['burn', 'Spore Rot']], c: '#b04aff' },
  { name: 'The Sea of Ash', bg: 'ashsea', mons: ['ashpinchy', 'cindergull', 'drownfiend', 'ashturtle', 'ferryghoul'], boss: 'ferryman', bossName: 'The Ferryman', hz: [['ash', 'Ash Tides'], ['strike', 'Cinder Squall']], c: '#ff8a4a' },
  { name: 'Burning Bramblebottom', bg: 'burnwoods', mons: ['charjaw', 'hellgobbin', 'doomimp', 'pyreboar', 'herald'], boss: 'malgrath', bossName: 'Malgrath, the Lord Below', hz: [['strike', 'Falling Embers'], ['erupt', 'Root Fire']], c: '#ff3a0a' }
];
const MAXSTAGE = ZONES.length * 10, CLIMB = 150, CZ = CLIMB / 10;
const MON = {
  cluckernaut: { n: 'Cluckernaut', hit: .4, hp: .8, atk: .5, spd: 1.4 }, fluffram: { n: 'Fluffram', hit: .45, hp: 1.2, atk: .6, spd: 1 }, plumpkin: { n: 'Plumpkin', hit: .5, hp: 1.5, atk: .4, spd: .8 },
  snapjaw: { n: 'Snapjaw', hit: .4, hp: 1, atk: 1, spd: 1 }, bogblob: { n: 'Bogblob', hit: .45, hp: 1.3, atk: .8, spd: .9 },
  boar: { n: 'Thornback', hit: .52, hp: 1.2, atk: 1.2, spd: .8 }, gobbin: { n: 'Pot Gobbin', hit: .38, hp: .9, atk: 1.1, spd: 1.15 },
  duskwing: { n: 'Duskwing', hit: .45, hp: .75, atk: .9, spd: 1.3 },
  pinchy: { n: 'Pinchy', hit: .4, hp: 1, atk: 1.1, spd: 1 }, jellypuff: { n: 'Jellypuff', hit: .45, hp: .8, atk: 1, spd: 1.2 },
  spikepuff: { n: 'Spikepuff', hit: .52, hp: 1.1, atk: 1, spd: .95 }, gull: { n: 'Gull Bandit', hit: .36, hp: .9, atk: 1.2, spd: 1.15 },
  tideturtle: { n: 'Tideturtle', hit: .55, hp: 1.6, atk: .8, spd: .8 },
  sporeling: { n: 'Sporeling', hit: .4, hp: 1, atk: 1, spd: 1 }, glimmerbat: { n: 'Glimmerbat', hit: .36, hp: .7, atk: .95, spd: 1.35 },
  spitcap: { n: 'Spitcap', hit: .5, hp: .8, atk: 1.1, spd: .9, b: 'ranged' }, rockmite: { n: 'Rockmite', hit: .5, hp: 1.2, atk: .9, spd: .85, b: 'armor' },
  gloomslime: { n: 'Gloomslime', hit: .45, hp: 1.1, atk: .9, spd: .9, b: 'split' },
  snowpup: { n: 'Snowpup', hit: .36, hp: .85, atk: 1.05, spd: 1.3 }, flurry: { n: 'Flurry', hit: .4, hp: .8, atk: 1, spd: 1.2 },
  frostimp: { n: 'Frost Imp', hit: .45, hp: .75, atk: 1.15, spd: 1, b: 'ranged' }, yetling: { n: 'Yetling', hit: .55, hp: 1.6, atk: .9, spd: .8 },
  penguard: { n: 'Penguard', hit: .45, hp: 1.1, atk: .8, spd: .9, b: 'shield' },
  cinderling: { n: 'Cinderling', hit: .36, hp: .85, atk: 1.1, spd: 1.3 }, ashbat: { n: 'Ashbat', hit: .38, hp: .75, atk: 1, spd: 1.3 },
  lavaslug: { n: 'Lavaslug', hit: .6, hp: 1.7, atk: .9, spd: .75 }, basalt: { n: 'Basalt Golem', hit: .55, hp: 1.3, atk: 1, spd: .8, b: 'armor' },
  pyreshaman: { n: 'Pyre Shaman', hit: .5, hp: .9, atk: .8, spd: .9, b: 'heal' },
  mirefrog: { n: 'Mirefrog', hit: .42, hp: 1.2, atk: .95, spd: .9 }, reedling: { n: 'Reedling', hit: .28, hp: .8, atk: 1.05, spd: 1.35 },
  wisplet: { n: 'Wisplet', hit: .45, hp: .75, atk: 1.1, spd: 1, b: 'ranged' }, mudhulk: { n: 'Mudhulk', hit: .55, hp: 1.4, atk: .95, spd: .8, b: 'armor' },
  bogwitch: { n: 'Bog Witch', hit: .42, hp: .9, atk: .8, spd: .9, b: 'heal' },
  sandimp: { n: 'Sand Imp', hit: .28, hp: .8, atk: 1.1, spd: 1.35 }, scorpling: { n: 'Scorpling', hit: .42, hp: 1, atk: 1.1, spd: 1 },
  dustdevil: { n: 'Dust Devil', hit: .42, hp: 1.1, atk: .9, spd: 1, b: 'split' }, dunebeetle: { n: 'Dune Beetle', hit: .55, hp: 1.4, atk: .95, spd: .8, b: 'armor' },
  cactoid: { n: 'Cactoid', hit: .42, hp: 1.1, atk: .8, spd: .9, b: 'shield' },
  puffcloud: { n: 'Puffcloud', hit: .38, hp: 1.1, atk: .95, spd: 1 }, harpling: { n: 'Harpling', hit: .3, hp: .8, atk: 1.1, spd: 1.35 },
  windsprite: { n: 'Windsprite', hit: .45, hp: .75, atk: 1.1, spd: 1, b: 'ranged' }, stormram: { n: 'Stormram', hit: .52, hp: 1.4, atk: 1, spd: .85, b: 'armor' },
  skymonk: { n: 'Sky Monk', hit: .42, hp: 1.1, atk: .8, spd: .9, b: 'shield' },
  bonepup: { n: 'Bonepup', hit: .3, hp: .85, atk: 1.1, spd: 1.35 }, wraithling: { n: 'Wraithling', hit: .45, hp: .75, atk: 1.15, spd: 1, b: 'ranged' },
  ectoslime: { n: 'Ectoslime', hit: .45, hp: 1.1, atk: .9, spd: .9, b: 'split' }, tombknight: { n: 'Tomb Knight', hit: .45, hp: 1.4, atk: 1, spd: .85, b: 'armor' },
  candlewraith: { n: 'Candlewraith', hit: .42, hp: .9, atk: .8, spd: .9, b: 'heal' },
  voidling: { n: 'Voidling', hit: .28, hp: .85, atk: 1.15, spd: 1.35 }, gazer: { n: 'Gazer', hit: .45, hp: .8, atk: 1.15, spd: 1, b: 'ranged' },
  nebuslime: { n: 'Nebuslime', hit: .45, hp: 1.15, atk: .9, spd: .9, b: 'split' }, starmite: { n: 'Starmite', hit: .5, hp: 1.4, atk: 1, spd: .85, b: 'armor' },
  astralmage: { n: 'Astral Mage', hit: .42, hp: 1, atk: .85, spd: .9, b: 'shield' },
  cogling: { n: 'Cogling', hit: .28, hp: .9, atk: 1.2, spd: 1.35 }, boltbug: { n: 'Boltbug', hit: .45, hp: .85, atk: 1.2, spd: 1, b: 'ranged' },
  greasegob: { n: 'Grease Gob', hit: .45, hp: 1.2, atk: .9, spd: .9, b: 'split' }, brassback: { n: 'Brassback', hit: .5, hp: 1.5, atk: 1, spd: .8, b: 'armor' },
  tinkerbot: { n: 'Tinkerbot', hit: .42, hp: 1, atk: .85, spd: .9, b: 'shield' },
  reefdart: { n: 'Reef Darter', hit: .28, hp: .85, atk: 1.15, spd: 1.35 }, inkling: { n: 'Inkling', hit: .45, hp: .8, atk: 1.15, spd: 1, b: 'ranged' },
  bloomjelly: { n: 'Bloom Jelly', hit: .45, hp: 1.15, atk: .9, spd: .9, b: 'split' }, coralcrab: { n: 'Coral Hermit', hit: .5, hp: 1.4, atk: 1, spd: .85, b: 'armor' },
  pearlsage: { n: 'Pearl Sage', hit: .42, hp: .9, atk: .8, spd: .9, b: 'heal' },
  glintfox: { n: 'Glintfox', hit: .28, hp: .85, atk: 1.15, spd: 1.35 }, prismoth: { n: 'Prismoth', hit: .45, hp: .8, atk: 1.15, spd: 1, b: 'ranged' },
  geodling: { n: 'Geodling', hit: .45, hp: 1.15, atk: .9, spd: .9, b: 'split' }, shardshell: { n: 'Shardshell', hit: .5, hp: 1.4, atk: 1, spd: .85, b: 'armor' },
  lumidryad: { n: 'Lumen Dryad', hit: .42, hp: 1, atk: .85, spd: .9, b: 'shield' },
  windup: { n: 'Wind-up Rascal', hit: .28, hp: .85, atk: 1.15, spd: 1.35 }, puffloon: { n: 'Puffloon', hit: .45, hp: .8, atk: 1.15, spd: 1, b: 'ranged' },
  taffyblob: { n: 'Taffy Blob', hit: .45, hp: 1.15, atk: .9, spd: .9, b: 'split' }, carocolt: { n: 'Carousel Colt', hit: .5, hp: 1.4, atk: 1, spd: .85, b: 'armor' },
  jester: { n: 'Jingle Jester', hit: .42, hp: .9, atk: .8, spd: .9, b: 'heal' },
  halofox: { n: 'Halo Fox', hit: .28, hp: .85, atk: 1.15, spd: 1.35 }, bellwing: { n: 'Chimebell', hit: .45, hp: .8, atk: 1.15, spd: 1, b: 'ranged' },
  dawnjelly: { n: 'Dawn Jelly', hit: .45, hp: 1.15, atk: .9, spd: .9, b: 'split' }, sentinel: { n: 'Marble Sentinel', hit: .5, hp: 1.4, atk: 1, spd: .85, b: 'armor' },
  acolyte: { n: 'Dawn Acolyte', hit: .42, hp: 1, atk: .85, spd: .9, b: 'shield' },
  hellimp: { n: 'Hell Imp', hit: .28, hp: .3, atk: .5, spd: 1.4 },
  ashfox: { n: 'Ash Fox', hit: .28, hp: .85, atk: 1.15, spd: 1.35, dm: 'brand' }, tollwraith: { n: 'Cracked Toll', hit: .45, hp: .8, atk: 1.15, spd: 1, b: 'ranged' },
  impling: { n: 'Impling', hit: .45, hp: 1.15, atk: .9, spd: .9, b: 'split' }, blacksentinel: { n: 'Blackened Sentinel', hit: .5, hp: 1.4, atk: 1, spd: .85, b: 'armor', dm: 'rise' },
  cultist: { n: 'Ember Cultist', hit: .42, hp: 1, atk: .85, spd: .9, b: 'shield', dm: 'ward' },
  chainhound: { n: 'Chainhound', hit: .28, hp: .85, atk: 1.15, spd: 1.35, dm: 'drain' }, hexjester: { n: 'Grim Jester', hit: .45, hp: .8, atk: 1.15, spd: 1, b: 'ranged' },
  tarblob: { n: 'Tar Taffy', hit: .45, hp: 1.15, atk: .9, spd: .9, b: 'split' }, gatefiend: { n: 'Gate Fiend', hit: .5, hp: 1.4, atk: 1, spd: .85, b: 'armor', dm: 'ward' },
  brandpriest: { n: 'Brand Priest', hit: .42, hp: .9, atk: .8, spd: .9, b: 'heal' },
  bloodglint: { n: 'Bloodglint Fox', hit: .28, hp: .85, atk: 1.15, spd: 1.35 }, cindermoth: { n: 'Cinder Moth', hit: .45, hp: .8, atk: 1.15, spd: 1, b: 'ranged', dm: 'brand' },
  shardimp: { n: 'Shard Imp', hit: .45, hp: 1.15, atk: .9, spd: .9, b: 'split' }, mirrorfiend: { n: 'Mirror Fiend', hit: .5, hp: 1.4, atk: 1, spd: .85, b: 'armor', dm: 'rise' },
  ashdryad: { n: 'Ashen Dryad', hit: .42, hp: .9, atk: .8, spd: .9, b: 'heal' },
  scaldfin: { n: 'Scaldfin', hit: .28, hp: .85, atk: 1.15, spd: 1.35, dm: 'brand' }, tarink: { n: 'Tar Inkling', hit: .45, hp: .8, atk: 1.15, spd: 1, b: 'ranged' },
  blisterjelly: { n: 'Blister Jelly', hit: .45, hp: 1.15, atk: .9, spd: .9, b: 'split' }, kettlecrab: { n: 'Kettle Crab', hit: .5, hp: 1.4, atk: 1, spd: .85, b: 'armor' },
  brinefiend: { n: 'Brine Fiend', hit: .42, hp: .9, atk: .8, spd: .9, b: 'heal', dm: 'drain' },
  slagcog: { n: 'Slag Cogling', hit: .28, hp: .85, atk: 1.15, spd: 1.35 }, brandbot: { n: 'Brand Bot', hit: .45, hp: .8, atk: 1.15, spd: 1, b: 'ranged', dm: 'brand' },
  stokerimp: { n: 'Stoker Imp', hit: .45, hp: 1.15, atk: .9, spd: .9, b: 'split' }, bellbrute: { n: 'Bellows Brute', hit: .5, hp: 1.4, atk: 1, spd: .85, b: 'armor', dm: 'ward' },
  chainfiend: { n: 'Chain Fiend', hit: .42, hp: 1, atk: .85, spd: .9, b: 'shield', dm: 'imps' },
  cindervoid: { n: 'Cinder Voidling', hit: .28, hp: .85, atk: 1.15, spd: 1.35 }, hellgazer: { n: 'Hellgazer', hit: .45, hp: .8, atk: 1.15, spd: 1, b: 'ranged', dm: 'drain' },
  cometfiend: { n: 'Comet Fiend', hit: .45, hp: 1.15, atk: .9, spd: .9, b: 'split' }, voidhound: { n: 'Void Hound', hit: .5, hp: 1.4, atk: 1, spd: .85, b: 'armor', dm: 'rise' },
  ruinseer: { n: 'Ruin Seer', hit: .42, hp: .9, atk: .8, spd: .9, b: 'heal' },
  hellpup: { n: 'Hellpup', hit: .28, hp: .85, atk: 1.15, spd: 1.35, dm: 'rise' }, pyrewraith: { n: 'Pyre Wraith', hit: .45, hp: .8, atk: 1.15, spd: 1, b: 'ranged', dm: 'brand' },
  skullimp: { n: 'Skull Imp', hit: .45, hp: 1.15, atk: .9, spd: .9, b: 'split' }, ashknight: { n: 'Ashen Knight', hit: .5, hp: 1.4, atk: 1, spd: .85, b: 'armor', dm: 'rise' },
  bonefiend: { n: 'Bone Fiend', hit: .42, hp: 1, atk: .85, spd: .9, b: 'shield', dm: 'ward' },
  hellharpy: { n: 'Hell Harpy', hit: .28, hp: .85, atk: 1.15, spd: 1.35, dm: 'drain' }, emberdrake: { n: 'Ember Drake', hit: .45, hp: .8, atk: 1.15, spd: 1, b: 'ranged', dm: 'brand' },
  smogcloud: { n: 'Smogcloud', hit: .45, hp: 1.15, atk: .9, spd: .9, b: 'split' }, brimram: { n: 'Brimstone Ram', hit: .5, hp: 1.4, atk: 1, spd: .85, b: 'armor' },
  thunderimp: { n: 'Thunder Imp', hit: .42, hp: 1, atk: .85, spd: .9, b: 'shield', dm: 'imps' },
  glassscorp: { n: 'Glass Scorpling', hit: .28, hp: .85, atk: 1.15, spd: 1.35, dm: 'brand' }, dustfiend: { n: 'Dust Fiend', hit: .45, hp: .8, atk: 1.15, spd: 1, b: 'ranged' },
  wyrmling: { n: 'Sand Wyrmling', hit: .45, hp: 1.15, atk: .9, spd: .9, b: 'split' }, saltgolem: { n: 'Salt Golem', hit: .5, hp: 1.4, atk: 1, spd: .85, b: 'armor', dm: 'ward' },
  suneater: { n: 'Sun Eater', hit: .42, hp: .9, atk: .8, spd: .9, b: 'heal', dm: 'drain' },
  leechfrog: { n: 'Leech Frog', hit: .28, hp: .85, atk: 1.15, spd: 1.35, dm: 'drain' }, bloodwisp: { n: 'Blood Wisp', hit: .45, hp: .8, atk: 1.15, spd: 1, b: 'ranged' },
  gutfiend: { n: 'Gutfiend', hit: .45, hp: 1.15, atk: .9, spd: .9, b: 'split' }, rothulk: { n: 'Rot Hulk', hit: .5, hp: 1.4, atk: 1, spd: .85, b: 'armor', dm: 'imps' },
  thornhag: { n: 'Hag of Thorns', hit: .42, hp: .9, atk: .8, spd: .9, b: 'heal', dm: 'rise' },
  hellcinder: { n: 'Hellcinder', hit: .28, hp: .85, atk: 1.15, spd: 1.35, dm: 'brand' }, magmaslug: { n: 'Magma Slug', hit: .45, hp: .8, atk: 1.15, spd: 1, b: 'ranged' },
  obsidimp: { n: 'Obsidian Imp', hit: .45, hp: 1.15, atk: .9, spd: .9, b: 'split' }, pitfiend: { n: 'Pit Fiend', hit: .5, hp: 1.4, atk: 1, spd: .85, b: 'armor', dm: 'rise' },
  flamedjinn: { n: 'Flame Djinn', hit: .42, hp: 1, atk: .85, spd: .9, b: 'shield', dm: 'ward' },
  gravepup: { n: 'Grave Pup', hit: .28, hp: .85, atk: 1.15, spd: 1.35, dm: 'rise' }, rimedevil: { n: 'Rime Devil', hit: .45, hp: .8, atk: 1.15, spd: 1, b: 'ranged' },
  icewraith: { n: 'Ice Wraith', hit: .45, hp: 1.15, atk: .9, spd: .9, b: 'split' }, boundgiant: { n: 'Bound Giant', hit: .5, hp: 1.4, atk: 1, spd: .85, b: 'armor', dm: 'ward' },
  frostfiend: { n: 'Frost Fiend', hit: .42, hp: .9, atk: .8, spd: .9, b: 'heal', dm: 'drain' },
  bloodbat: { n: 'Bloodbat', hit: .28, hp: .85, atk: 1.15, spd: 1.35, dm: 'drain' }, tendril: { n: 'Tendril Horror', hit: .45, hp: .8, atk: 1.15, spd: 1, b: 'ranged' },
  rotcap: { n: 'Rotcap', hit: .45, hp: 1.15, atk: .9, spd: .9, b: 'split' }, broodspawn: { n: 'Brood Spawn', hit: .5, hp: 1.4, atk: 1, spd: .85, b: 'armor', dm: 'imps' },
  watcher: { n: 'The Watcher', hit: .42, hp: 1, atk: .85, spd: .9, b: 'shield', dm: 'ward' },
  ashpinchy: { n: 'Ash Pinchy', hit: .28, hp: .85, atk: 1.15, spd: 1.35 }, cindergull: { n: 'Cinder Gull', hit: .45, hp: .8, atk: 1.15, spd: 1, b: 'ranged', dm: 'brand' },
  drownfiend: { n: 'Drowned Fiend', hit: .45, hp: 1.15, atk: .9, spd: .9, b: 'split', dm: 'rise' }, ashturtle: { n: 'Ashen Tideturtle', hit: .5, hp: 1.4, atk: 1, spd: .85, b: 'armor', dm: 'ward' },
  ferryghoul: { n: 'Ferry Ghoul', hit: .42, hp: .9, atk: .8, spd: .9, b: 'heal', dm: 'drain' },
  charjaw: { n: 'Charjaw', hit: .28, hp: .85, atk: 1.15, spd: 1.35, dm: 'brand' }, hellgobbin: { n: 'Hell Gobbin', hit: .45, hp: .8, atk: 1.15, spd: 1, b: 'ranged', dm: 'imps' },
  doomimp: { n: 'Doom Imp', hit: .45, hp: 1.15, atk: .9, spd: .9, b: 'split', dm: 'drain' }, pyreboar: { n: 'Pyre Thornback', hit: .5, hp: 1.4, atk: 1, spd: .85, b: 'armor', dm: 'rise' },
  herald: { n: 'Doom Herald', hit: .42, hp: 1, atk: .85, spd: .9, b: 'shield', dm: 'ward' }
};
const DMN = { rise: ['Undying', 'Rises once when slain'], drain: ['Bloodthirsty', 'Heals from the damage it deals'], imps: ['Brood', 'Bursts into imps when slain'], ward: ['Hellwarded', 'Starts behind a dark-fire shield'], brand: ['Branding', 'Its hits set you on fire'] };
const HZN = { strike: 'A telegraphed blast hits you hard', burn: 'Sets you burning for a few seconds', bind: 'Binds you in place for a moment', ash: 'Slows your attacks for a few seconds', erupt: 'Hits you and every foe on the field' };
const BOSS = {
  grindstone: { hpM: 1, basic: ['slam', .5, 2.4, 1], big: ['volley', .9, 9, 3, 1.8], enrageAnim: 'roar', enter: 2 },
  gnarlwood: { hpM: 15, basic: ['volley', .72, 2.4, 1], big: ['slam', .85, 9, 3.2, 1.8], shieldAt: .66, shieldPct: .2, shieldName: 'Bark Shield', shieldAnim: 'roar', addsAt: .5, adds: 'snapjaw', enrageAt: .3, enrageAnim: 'roar', enter: 2.6 },
  clamjaw: { hpM: 17, basic: ['snap', .55, 2.2, 1], big: ['crash', 1, 10, 3.4, 2], shell: [13, 3.5, .85], addsAt: .6, adds: 'pinchy', enrageAt: .25, enrageAnim: 'call', enter: 2.4 },
  glowqueen: { hpM: 18, basic: ['swat', .5, 2.3, 1], big: ['stomp', 1, 9, 3.3, 1.8], dot: [11, 'spores', .6, 5, 2.4], addsAt: .6, adds: 'sporeling', enrageAt: .3, enrageAnim: 'call', enter: 2.4 },
  rimeclaw: { hpM: 20, basic: ['swipe', .5, 2.2, 1], big: ['breath', 1.1, 10, 3, 2], freeze: 1.6, shieldAt: .6, shieldPct: .22, shieldName: 'Ice Armor', shieldAnim: 'roar', shieldFx: 'z_iceArmor', addsAt: .4, adds: 'snowpup', enrageAt: .25, enrageAnim: 'roar', enter: 2.4 },
  forgemaw: { hpM: 22, basic: ['claw', .5, 2.2, 1], big: ['slam', 1, 9, 3.4, 1.8], rain: [12, 'erupt', .7, 3, 1.4], addsAt: .5, adds: 'cinderling', enrageAt: .3, enrageAnim: 'call', enter: 2.4 },
  mirelurk: { hpM: 23, basic: ['lash', .5, 2.2, 1], big: ['slam', 1, 9, 3.3, 1.9], dot: [10, 'belch', .6, 5, 2.6], dotFx: 'z_bogCloud', addsAt: .55, adds: 'mirefrog', enrageAt: .3, enrageAnim: 'call', enter: 2.4 },
  colossus: { hpM: 24, basic: ['smash', .5, 2.3, 1], big: ['quake', 1, 10, 3.4, 2], shell: [14, 3.5, .85], rain: [12, 'hurl', .7, 3, 1.4], rainFx: ['z_boulder', 'z_sandPool'], addsAt: .5, adds: 'sandimp', enrageAt: .25, enrageAnim: 'roar', enter: 2.4 },
  thunderwing: { hpM: 25, basic: ['peck', .5, 2.1, 1], big: ['dive', 1, 9, 3.2, 1.9], rain: [11, 'storm', .7, 4, 1.2], rainFx: ['z_boltStrike', 'z_scorch', 1], shieldAt: .6, shieldPct: .22, shieldName: 'Storm Shield', shieldAnim: 'roar', shieldFx: 'z_stormShield', addsAt: .4, adds: 'puffcloud', enrageAt: .25, enrageAnim: 'roar', enter: 2.4 },
  hollowking: { hpM: 27, basic: ['slash', .5, 2.2, 1], big: ['dread', 1.1, 10, 3, 2], freeze: 1.8, freezeFx: ['z_dreadWave', 'z_chains'], shieldAt: .6, shieldPct: .24, shieldName: 'Soul Shield', shieldAnim: 'roar', shieldFx: 'z_soulShield', addsAt: .45, adds: 'bonepup', enrageAt: .25, enrageAnim: 'roar', enter: 2.4 },
  unlit: { hpM: 30, basic: ['grasp', .5, 2.2, 1], big: ['crush', 1, 9, 3.3, 2], dot: [13, 'gloom', .6, 5, 2.4], dotFx: 'z_gloomCloud', rain: [14, 'starfall', .7, 3, 1.4], rainFx: ['z_deadStar', 'z_voidPool'], shieldAt: .5, shieldPct: .2, shieldName: 'Void Shield', shieldAnim: 'roar', shieldFx: 'z_voidShield', addsAt: .35, adds: 'voidling', enrageAt: .2, enrageAnim: 'roar', enter: 2.4 },
  ironheart: { hpM: 32, basic: ['swipe', .5, 2.2, 1], big: ['pound', 1, 9, 3.3, 2], rain: [13, 'cogfall', .7, 3, 1.4], rainFx: ['z_fallCog', 'z_oilPool'], shieldAt: .55, shieldPct: .22, shieldName: 'Brass Plating', shieldAnim: 'roar', shieldFx: 'z_gearShield', addsAt: .35, adds: 'cogling', enrageAt: .2, enrageAnim: 'roar', enter: 2.4 },
  lanternjaw: { hpM: 34, basic: ['bite', .5, 2.2, 1], big: ['crash', 1, 9, 3.3, 2], dot: [12, 'ink', .6, 5, 2.4], dotFx: 'z_inkCloud', shieldAt: .55, shieldPct: .22, shieldName: 'Bubble Shield', shieldAnim: 'roar', shieldFx: 'z_bubbleShield', addsAt: .4, adds: 'reefdart', enrageAt: .25, enrageAnim: 'roar', enter: 2.4 },
  prismhart: { hpM: 36, basic: ['gore', .5, 2.2, 1], big: ['stampede', 1, 9, 3.3, 2], rain: [13, 'shardfall', .7, 3, 1.4], rainFx: ['z_shardFall', 'z_shardPool'], shieldAt: .55, shieldPct: .22, shieldName: 'Prism Shield', shieldAnim: 'roar', shieldFx: 'z_prismShield', addsAt: .4, adds: 'glintfox', enrageAt: .25, enrageAnim: 'roar', enter: 2.4 },
  ringmaster: { hpM: 38, basic: ['cane', .5, 2.2, 1], big: ['slam', 1, 9, 3.3, 2], rain: [13, 'juggle', .7, 3, 1.4], rainFx: ['z_pinDrop', 'z_confettiPool'], shieldAt: .55, shieldPct: .22, shieldName: 'Curtain Call', shieldAnim: 'roar', shieldFx: 'z_curtainShield', addsAt: .4, adds: 'windup', enrageAt: .22, enrageAnim: 'roar', enter: 2.4 },
  sovereign: { hpM: 40, basic: ['sweep', .5, 2.2, 1], big: ['verdict', 1.1, 10, 3.2, 2], freeze: 1.8, freezeFx: ['z_dawnWave', 'z_haloBind'], rain: [12, 'sunfall', .7, 4, 1.3], rainFx: ['z_sunLance', 'z_sunPool'], shieldAt: .55, shieldPct: .24, shieldName: 'Halo Shield', shieldAnim: 'roar', shieldFx: 'z_haloShield', addsAt: .4, adds: 'halofox', enrageAt: .2, enrageAnim: 'roar', enter: 2.6 },
  fallensov: { hpM: 41, basic: ['rend', .5, 2.2, 1], big: ['judgment', 1.1, 10, 3.2, 2], freeze: 1.8, freezeFx: ['z_ashWave', 'z_brandChains'], rain: [12, 'starfall', .7, 4, 1.3], rainFx: ['z_hellLance', 'z_firePool'], shieldAt: .55, shieldPct: .24, shieldName: 'Black Halo', shieldAnim: 'roar', shieldFx: 'z_blackHalo', addsAt: .4, adds: 'ashfox', enrageAt: .2, enrageAnim: 'roar', enter: 2.6 },
  gatewarden: { hpM: 42, basic: ['bash', .5, 2.2, 1], big: ['slam', 1, 9, 3.3, 2], freeze: 1.6, freezeFx: ['z_chainWave', 'z_gateChains'], shell: [14, 3.5, .85], shieldAt: .55, shieldPct: .22, shieldName: 'Iron Gate', shieldAnim: 'roar', shieldFx: 'z_gateShield', addsAt: .4, adds: 'chainhound', enrageAt: .22, enrageAnim: 'roar', enter: 2.6 },
  shatterhart: { hpM: 43, basic: ['gore', .5, 2.2, 1], big: ['stampede', 1, 9, 3.3, 2], rain: [12, 'shardfall', .7, 4, 1.3], rainFx: ['z_blackShard', 'z_glassPool'], shieldAt: .55, shieldPct: .22, shieldName: 'Mirror Shell', shieldAnim: 'roar', shieldFx: 'z_mirrorShield', addsAt: .4, adds: 'bloodglint', enrageAt: .22, enrageAnim: 'roar', enter: 2.4 },
  scaldjaw: { hpM: 44, basic: ['bite', .5, 2.2, 1], big: ['crash', 1, 9, 3.3, 2], dot: [11, 'steam', .6, 5, 2.4], dotFx: 'z_steamCloud', shieldAt: .55, shieldPct: .22, shieldName: 'Boiling Shell', shieldAnim: 'roar', shieldFx: 'z_boilShield', addsAt: .4, adds: 'scaldfin', enrageAt: .22, enrageAnim: 'roar', enter: 2.4 },
  hellengine: { hpM: 45, basic: ['piston', .5, 2.2, 1], big: ['press', 1, 9, 3.3, 2], rain: [12, 'slagfall', .7, 4, 1.3], rainFx: ['z_slagDrop', 'z_slagPool'], shell: [15, 3.5, .85], addsAt: .45, adds: 'slagcog', enrageAt: .2, enrageAnim: 'roar', enter: 2.4 },
  unmade: { hpM: 46, basic: ['grasp', .5, 2.2, 1], big: ['crush', 1, 9, 3.3, 2], dot: [13, 'unmake', .6, 5, 2.4], dotFx: 'z_unmakeCloud', rain: [14, 'cometfall', .7, 3, 1.4], rainFx: ['z_hellComet', 'z_voidFire'], shieldAt: .5, shieldPct: .22, shieldName: 'Unlight', shieldAnim: 'roar', shieldFx: 'z_unlightShield', addsAt: .35, adds: 'cindervoid', enrageAt: .2, enrageAnim: 'roar', enter: 2.6 },
  charking: { hpM: 47, basic: ['slash', .5, 2.2, 1], big: ['dread', 1.1, 10, 3, 2], freeze: 1.8, freezeFx: ['z_pyreWave', 'z_boneChains'], dot: [12, 'pyre', .6, 5, 2.4], dotFx: 'z_pyreCloud', shieldAt: .55, shieldPct: .24, shieldName: 'Crown of Cinders', shieldAnim: 'roar', shieldFx: 'z_cinderShield', addsAt: .45, adds: 'hellpup', enrageAt: .22, enrageAnim: 'roar', enter: 2.6 },
  ashwing: { hpM: 48, basic: ['peck', .5, 2.1, 1], big: ['dive', 1, 9, 3.2, 1.9], rain: [11, 'firestorm', .7, 4, 1.2], rainFx: ['z_fireBolt', 'z_brimScorch', 1], shieldAt: .55, shieldPct: .22, shieldName: 'Smoke Shroud', shieldAnim: 'roar', shieldFx: 'z_smokeShield', addsAt: .4, adds: 'hellharpy', enrageAt: .22, enrageAnim: 'roar', enter: 2.4 },
  moltencol: { hpM: 49, basic: ['smash', .5, 2.3, 1], big: ['quake', 1, 10, 3.4, 2], shell: [14, 3.5, .85], rain: [12, 'hurl', .7, 3, 1.4], rainFx: ['z_magmaRock', 'z_moltenPool'], addsAt: .45, adds: 'glassscorp', enrageAt: .22, enrageAnim: 'roar', enter: 2.6 },
  bloodmother: { hpM: 50, basic: ['lash', .5, 2.2, 1], big: ['slam', 1, 9, 3.3, 1.9], dot: [10, 'bloodrain', .6, 5, 2.6], dotFx: 'z_bloodCloud', shieldAt: .55, shieldPct: .22, shieldName: 'Blood Ward', shieldAnim: 'roar', shieldFx: 'z_bloodShield', addsAt: .45, adds: 'leechfrog', enrageAt: .22, enrageAnim: 'roar', enter: 2.6 },
  pitmaw: { hpM: 51, basic: ['claw', .5, 2.2, 1], big: ['slam', 1, 9, 3.4, 1.8], rain: [11, 'erupt', .7, 4, 1.3], rainFx: ['z_lavaBomb', 'z_lavaPool'], dot: [13, 'breath', .6, 5, 2.4], dotFx: 'z_hellBreath', addsAt: .45, adds: 'hellcinder', enrageAt: .22, enrageAnim: 'roar', enter: 2.6 },
  tyrant: { hpM: 52, basic: ['swipe', .5, 2.2, 1], big: ['breath', 1.1, 10, 3, 2], freeze: 2, freezeFx: ['z_frostWave', 'z_iceChains'], shieldAt: .55, shieldPct: .24, shieldName: 'Lake of Ice', shieldAnim: 'roar', shieldFx: 'z_lakeShield', addsAt: .4, adds: 'gravepup', enrageAt: .2, enrageAnim: 'roar', enter: 2.6 },
  broodqueen: { hpM: 53, basic: ['swat', .5, 2.2, 1], big: ['stomp', 1, 9, 3.3, 2], dot: [11, 'spawn', .6, 5, 2.4], dotFx: 'z_broodCloud', addsAt: .6, adds: 'bloodbat', shieldAt: .45, shieldPct: .22, shieldName: 'Chitin Wall', shieldAnim: 'roar', shieldFx: 'z_chitinShield', enrageAt: .22, enrageAnim: 'call', enter: 2.6 },
  ferryman: { hpM: 54, basic: ['oar', .5, 2.2, 1], big: ['toll', 1.1, 10, 3.2, 2], freeze: 1.8, freezeFx: ['z_tollWave', 'z_soulChains'], rain: [12, 'ashfall', .7, 4, 1.3], rainFx: ['z_ashBolt', 'z_ashPool'], shieldAt: .55, shieldPct: .24, shieldName: 'Coin of Passage', shieldAnim: 'roar', shieldFx: 'z_coinShield', addsAt: .4, adds: 'ashpinchy', enrageAt: .2, enrageAnim: 'roar', enter: 2.6 },
  thornshade: { hpM: 50, basic: ['gore', .5, 2.2, 1], big: ['impale', 1, 9, 3.3, 2], rain: [12, 'thornfall', .7, 4, 1.3], rainFx: ['z_hThorn', 'z_hBramble'], shieldAt: .55, shieldPct: .22, shieldName: 'Briar Shroud', shieldAnim: 'roar', shieldFx: 'z_hBriarShield', addsAt: .4, adds: 'glimmerbat', enrageAt: .25, enrageAnim: 'roar', enter: 2.6 },
  mournjaw: { hpM: 50, basic: ['bite', .5, 2.2, 1], big: ['toll', 1.1, 10, 3.2, 2], freeze: 1.8, freezeFx: ['z_hTollWave', 'z_hDrownBind'], dot: [12, 'murk', .6, 5, 2.4], dotFx: 'z_hMurk', shieldAt: .55, shieldPct: .22, shieldName: 'Drowned Bell', shieldAnim: 'roar', shieldFx: 'z_hBellShield', addsAt: .4, adds: 'reefdart', enrageAt: .25, enrageAnim: 'roar', enter: 2.6 },
  glasswidow: { hpM: 50, basic: ['stab', .5, 2.2, 1], big: ['shatter', 1, 9, 3.3, 2], shell: [14, 3.5, .85], rain: [12, 'shardrain', .7, 4, 1.3], rainFx: ['z_hShard', 'z_hGlassPool'], shieldAt: .55, shieldPct: .22, shieldName: 'Mirror Shell', shieldAnim: 'roar', shieldFx: 'z_hMirrorShield', addsAt: .4, adds: 'glintfox', enrageAt: .25, enrageAnim: 'roar', enter: 2.6 },
  cantor: { hpM: 50, basic: ['chant', .5, 2.2, 1], big: ['hush', 1.1, 10, 3, 2], freeze: 2, freezeFx: ['z_hHushWave', 'z_hSilence'], dot: [11, 'dirge', .6, 5, 2.4], dotFx: 'z_hDirge', shieldAt: .55, shieldPct: .24, shieldName: 'Choir Ward', shieldAnim: 'roar', shieldFx: 'z_hChoirShield', addsAt: .4, adds: 'wraithling', enrageAt: .25, enrageAnim: 'roar', enter: 2.8 },
  hollowmother: { hpM: 50, basic: ['grasp', .5, 2.2, 1], big: ['devour', 1.1, 10, 3.2, 2.1], freeze: 1.8, freezeFx: ['z_hVoidWave', 'z_hShadowBind'], rain: [12, 'eyefall', .7, 4, 1.3], rainFx: ['z_hEyeBolt', 'z_hShadowPool'], dot: [14, 'umbra', .6, 5, 2.4], dotFx: 'z_hUmbra', shieldAt: .6, shieldPct: .24, shieldName: 'Veil of the Hollow', shieldAnim: 'roar', shieldFx: 'z_hVeil', addsAt: .45, adds: 'voidling', enrageAt: .25, enrageAnim: 'roar', reborn: .5, enter: 3.2 },
  malgrath: { hpM: 50, basic: ['rake', .5, 2.2, 1], big: ['doom', 1.1, 10, 3.2, 2.1], freeze: 1.8, freezeFx: ['z_doomWave', 'z_rootChains'], rain: [11, 'hellfire', .7, 4, 1.3], rainFx: ['z_hellfireBolt', 'z_hellPool'], dot: [14, 'brimstone', .6, 5, 2.4], dotFx: 'z_brimCloud', shieldAt: .6, shieldPct: .24, shieldName: 'Crown of the Pit', shieldAnim: 'roar', shieldFx: 'z_pitShield', addsAt: .45, adds: 'charjaw', enrageAt: .25, enrageAnim: 'roar', reborn: .5, enter: 3.2 }
};
const ZPRE = {
  2: [['Damp', 'Mossy', 'Musty', 'Pale'], ['Glowcap', 'Lichen', 'Spore-touched', 'Cavern'], ['Luminous', 'Crystal', 'Deepstone', 'Mycelial'], ['Gloomspun', 'Shimmering', 'Hollowheart', 'Glimmering'], ["Queen's", 'Sporecrowned', 'Starless', 'Undercrown'], ['Everglow', 'Heartspore', 'Worldcap', 'Dreamlight']],
  3: [['Chilly', 'Frosted', 'Snowy', 'Thin-ice'], ['Frostbitten', 'Pinewood', 'Snowdrift', 'Icy'], ['Rimeforged', 'Glacial', 'Frostfang', 'Hoarfrost'], ['Winterborn', 'Avalanche', 'Blizzard', 'Shatterice'], ["Rimeclaw's", 'Northwind', 'Everwinter', 'Frostcrown'], ['Starfrost', 'Aurora', 'Glacierheart', 'Polar Dawn']],
  4: [['Sooty', 'Scorched', 'Smoky', 'Charred'], ['Ashen', 'Ember', 'Cinder', 'Sulfur'], ['Cinderforged', 'Magma', 'Obsidian', 'Searing'], ['Molten', 'Pyreborn', 'Flamewrought', 'Basalt'], ["Forgemaw's", 'Inferno', 'Volcanic', 'Sunfire'], ['Phoenixfire', 'Primordial', 'Worldforge', 'Coreflame']],
  5: [['Soggy', 'Mud-caked', 'Reedy', 'Dank'], ['Mirewoven', 'Bogwood', 'Toadskin', 'Murk'], ['Fenlight', 'Wisp-touched', 'Mangrove', 'Swampsilk'], ['Gloomwater', 'Hexbound', 'Deepmire', 'Lurkscale'], ["Mirelurk's", 'Witchlight', 'Mossking', 'Fogheart'], ['Elderfen', 'Primeval', 'Worldroot', 'Bogstar']],
  6: [['Sandy', 'Dusty', 'Sunbleached', 'Gritty'], ['Dunewalker', 'Scarab', 'Sandstone', 'Mirage'], ['Sunscoured', 'Duneforged', 'Oasis', 'Amberglass'], ['Sandstorm', 'Sunstone', 'Sphinxlike', 'Goldsand'], ["Colossus's", 'Highsun', 'Desertcrown', 'Sunheart'], ['Noonfire', 'Ancient', 'Sunwrought', 'Eternal Dune']],
  7: [['Breezy', 'Feathered', 'Misty', 'Cloudy'], ['Windborne', 'Skyhook', 'Gale', 'Featherlight'], ['Skyreach', 'Stormspun', 'Cloudforged', 'Aerie'], ['Thunderous', 'Tempest', 'Highwind', 'Skysteel'], ["Thunderwing's", 'Stormcrown', 'Zenith', 'Heavenward'], ['Skyfather', 'Celestial', 'Worldwind', 'Firmament']],
  8: [['Dusty', 'Creaky', 'Ghostly', 'Faded'], ['Gravewood', 'Bone', 'Candlelit', 'Haunted'], ['Hollowforged', 'Wraithbound', 'Spectral', 'Tombstone'], ['Soulbound', 'Moonlit', 'Dreadful', 'Cryptborn'], ["Hollow King's", 'Deathless', 'Nightcrown', 'Soulheart'], ['Undying', 'Eternal Night', 'Lichlight', 'Gravelord']],
  9: [['Dim', 'Shadowy', 'Starlit', 'Void-touched'], ['Riftborn', 'Nebula', 'Stardust', 'Eclipse'], ['Starforged', 'Voidwoven', 'Astral', 'Cosmic'], ['Starless', 'Riftsteel', 'Gravity', 'Darkstar'], ["Unlit's", 'Worldsend', 'Blackstar', 'Voidcrown'], ['Lanternlight', 'First Light', 'Starheart', 'Last Lantern']],
  10: [['Rusty', 'Creaky', 'Greasy', 'Loose-bolt'], ['Cogwork', 'Brassy', 'Copper', 'Ticking'], ['Clockwrought', 'Gearbound', 'Patina', 'Steamforged'], ['Mainspring', 'Ironheart', 'Pistoned', 'Verdigris'], ["Ironheart's", 'Cogspire', 'Escapement', 'Furnacecrown'], ['Perpetual', 'Grand Orrery', 'Worldclock', 'First Gear']],
  11: [['Damp', 'Briny', 'Kelpy', 'Barnacled'], ['Reefborn', 'Coralspun', 'Tidepool', 'Pearlbright'], ['Deepwater', 'Abyssal', 'Nacre', 'Coralforged'], ['Lanternfin', 'Leviathan', 'Trenchborn', 'Glowtide'], ["Lanternjaw's", 'Deepcrown', 'Pearlking', 'Riptide'], ['Oceanheart', 'Abyssking', 'Worldtide', 'Mother-of-Pearl']],
  12: [['Cloudy', 'Chipped', 'Glassy', 'Pebbled'], ['Quartzen', 'Facet-cut', 'Rosy', 'Glinting'], ['Prismwrought', 'Amethyst', 'Emerald', 'Gemheart'], ['Refracted', 'Crystalline', 'Spectral', 'Lumen'], ["Prism Hart's", 'Rainbowcrown', 'Starglass', 'Heartgem'], ['Everprism', 'First Facet', 'Worldgem', 'Dawnshard']],
  13: [['Faded', 'Ticket-torn', 'Creaky', 'Patchwork'], ['Painted', 'Striped', 'Tinwound', 'Spangled'], ['Carousel', 'Gilt-edged', 'Lanternstrung', 'Calliope'], ['Gloamfair', 'Clockwound', 'Puppetstring', 'Velvet'], ["Stringmaster's", 'Big Top', 'Midnight Show', 'Encore'], ['Final Act', 'Grand Finale', 'Showstopper', 'Everfair']],
  14: [['Pale', 'Dewy', 'Rosy', 'Morning'], ['Marble', 'Gilt', 'Haloed', 'Daybreak'], ['Dawnforged', 'Sunlit', 'Seraphic', 'Aurelian'], ['Radiant', 'Hallowed', 'Spireborn', 'Goldwing'], ["Sovereign's", 'Highdawn', 'Sunthrone', 'Haloking'], ['First Morning', 'Everdawn', 'Heavenspire', 'Sunborn']],
  15: [['Cracked', 'Sooty', 'Fallen', 'Dim'], ['Ashen', 'Blackened', 'Tarnished', 'Smoldering'], ['Hellgilt', 'Fallforged', 'Haloless', 'Cinderwing'], ['Brimstone', 'Duskfallen', 'Oathbroken', 'Searing'], ["Sovereign's", 'Godfallen', 'Night-crowned', 'Hellhalo'], ['Lastlight', 'Worldfallen', 'Ruinthrone', 'Eclipsed']],
  16: [['Rusty', 'Chained', 'Grim', 'Barbed'], ['Gatebound', 'Brimstone', 'Shackled', 'Ironfang'], ['Hellgate', 'Warden', 'Sulfuric', 'Bound'], ['Infernal', 'Sealbreaker', 'Doomgate', 'Pitchblack'], ["Gatewarden's", 'Abyssal', 'Hellsworn', 'Gravechain'], ['Endgate', 'Ninefold', 'Worldchain', 'Lockless']],
  17: [['Chipped', 'Smoky', 'Murky', 'Bloodied'], ['Shardglass', 'Crimson', 'Splintered', 'Blackglass'], ['Mirrorbound', 'Razorglass', 'Bloodshard', 'Fractured'], ['Shatterborn', 'Hellmirror', 'Cursed-glass', 'Bloodprism'], ["Hart's", 'Thousandshard', 'Hollowlight', 'Ruinprism'], ['Worldmirror', 'Shattersoul', 'Endless-glass', 'Glassgod']],
  18: [['Soggy', 'Steaming', 'Briny', 'Tarred'], ['Scalding', 'Tarstained', 'Kettle', 'Blistered'], ['Boilforged', 'Saltfire', 'Deepboil', 'Scaldborn'], ['Seethe', 'Abyssbrine', 'Tarheart', 'Leviathan'], ["Scaldjaw's", 'Maelstrom', 'Drowned', 'Steamking'], ['Worldboil', 'Deepest', 'Tidehell', 'Endless Brine']],
  19: [['Slagged', 'Dented', 'Greasy', 'Sooty'], ['Furnace', 'Slagforged', 'Brazen', 'Bellows'], ['Hellforged', 'Anvilborn', 'Ironblood', 'Molten'], ['Engineheart', 'Searsteel', 'Brandforged', 'Infernal'], ['Engine-made', 'Hellsmith', 'Furnacecrown', 'Crucible'], ['Worldforge', 'Godsteel', 'Starfurnace', 'Pitforged']],
  20: [['Faded', 'Hollow', 'Smoky', 'Starburnt'], ['Cindervoid', 'Ashstar', 'Gloomfire', 'Burntsky'], ['Voidflame', 'Cometborn', 'Unlit', 'Ruinstar'], ['Unmade', 'Hellstar', 'Nightburn', 'Starless'], ["Unmade's", 'Voidcrown', 'Blackfire', 'Riftburn'], ['Worldvoid', 'Endstar', 'Nothing', 'Last Star']],
  21: [['Brittle', 'Charred', 'Yellowed', 'Grim'], ['Pyrebone', 'Cinder', 'Ossuary', 'Smoldering'], ['Bonefire', 'Gravefire', 'Skullforged', 'Dreadflame'], ['Pyrewrought', 'Deathflame', 'Ashen-crowned', 'Wraithfire'], ["Charred King's", 'Gravecrown', 'Cinderthrone', 'Doomflame'], ['Worldpyre', 'Endbone', 'Eternal Pyre', 'Kingsash']],
  22: [['Gusty', 'Smoky', 'Singed', 'Ragged'], ['Stormfire', 'Brimstone', 'Thunderash', 'Scorchwind'], ['Firestorm', 'Harpyfeather', 'Boltforged', 'Sulfurwind'], ['Hellstorm', 'Skyburn', 'Ashtempest', 'Wingfire'], ["Ashwing's", 'Stormcrown', 'Thunderpit', 'Blazewing'], ['Worldstorm', 'Skyfire', 'Endless Gale', 'Godbolt']],
  23: [['Sandy', 'Glassy', 'Cracked', 'Sunbaked'], ['Glassfire', 'Saltcrust', 'Duneburn', 'Sunscorched'], ['Moltenglass', 'Ashdune', 'Wyrmscale', 'Salthell'], ['Colossal', 'Suneater', 'Searglass', 'Desertdoom'], ["Colossus's", 'Moltencrown', 'Sandhell', 'Glassking'], ['Worldglass', 'Sunless', 'Endless Dune', 'Godsand']],
  24: [['Clotted', 'Leechy', 'Rotten', 'Damp'], ['Bloodmire', 'Thornrot', 'Gutted', 'Crimson'], ['Bloodsworn', 'Hagborn', 'Rotforged', 'Veinwrought'], ['Bloodmoon', 'Hellmire', 'Thornheart', 'Sanguine'], ["Mother's", 'Bloodcrown', 'Gorethrone', 'Rotqueen'], ['Worldblood', 'Endless Vein', 'Heartrot', 'Bloodgod']],
  25: [['Scorched', 'Crusted', 'Smoking', 'Charred'], ['Magma', 'Obsidian', 'Pitfire', 'Throatburn'], ['Moltenheart', 'Pitforged', 'Djinnfire', 'Lavaborn'], ['Hellmaw', 'Obsidian-crowned', 'Firewell', 'Pyroclast'], ["Pitmaw's", 'Throatking', 'Molten Abyss', 'Coreburn'], ['Worldmaw', 'Endless Pit', 'Godmagma', 'Deepcore']],
  26: [['Frozen', 'Rimed', 'Brittle', 'Numb'], ['Ninthice', 'Gravefrost', 'Bound', 'Coldfire'], ['Tyrantice', 'Frostdevil', 'Lakebound', 'Wraithfrost'], ['Coldhell', 'Glacial-dread', 'Chainfrost', 'Deathwinter'], ["Tyrant's", 'Frozencrown', 'Lake-sealed', 'Endwinter'], ['Worldfrost', 'Last Winter', 'Godice', 'Ninefrozen']],
  27: [['Slimy', 'Twitching', 'Fleshy', 'Moldy'], ['Writhing', 'Broodborn', 'Tendriled', 'Rotcap'], ['Hiveforged', 'Eyeborn', 'Chitinous', 'Spawnwrought'], ['Broodheart', 'Watcher', 'Hivequeen', 'Squirming'], ["Queen's", 'Broodcrown', 'Many-eyed', 'Hivethrone'], ['Worldbrood', 'Endless Hive', 'Allseeing', 'Godspawn']],
  28: [['Ashy', 'Sodden', 'Greyed', 'Drifting'], ['Ashtide', 'Cindergull', 'Drowned', 'Ferry'], ['Ashwrought', 'Tollborn', 'Undertow', 'Soulsalt'], ['Ferryman', 'Deepash', 'Lastshore', 'Coinbound'], ["Ferryman's", 'Tollcrown', 'Ash-sea', 'Passage'], ['Worldash', 'Endless Tide', 'Farshore', 'Godtoll']],
  29: [['Burnt', 'Singed', 'Charcoal', 'Smoky'], ['Hellwood', 'Charbark', 'Pyrethorn', 'Ember'], ['Burningroot', 'Doomwood', 'Heraldic', 'Hellbramble'], ['Lordbelow', 'Doomforged', 'Rootfire', 'Infernal'], ["Malgrath's", 'Pitlord', 'Hellcrown', 'Worldroot'], ['Lastflame', 'Endless Hell', 'Godslayer', 'Bottomless']]
};
const FINALE = ['hskin:hellbound', 'aura:hellfire'];
const HX = 90, SLOTX = [200, 258, 316], BACKX = 330;
const K = {
  goldBase: 4, goldGrow: 1.21, xpBase: 5, xpGrow: 1.17, killGoldSpread: 20, chestDrop: 32,
  monHp: 20, monHpGrow: 1.3, monAtk: 2.2, monAtkGrow: 1.26, lateStage: 50, lateHpGrow: 1.24, lateAtkGrow: 1.21, lateWallKeep: .75, endStage: 100, endHpGrow: 1.31, endAtkGrow: 1.27, hellStage: 150, hellHpGrow: 1.25, hellAtkGrow: 1.24, earlyHp: 2.6, earlyAtk: 1.5, earlyStages: 10,
  wallStage: 12, wallGrow: 1.18, wallAtkExp: .5, wallFrom: 2, wallKeep: .92, monAtkEvery: 1.7, waves: 5, waveHeal: 30,
  dmRise: 40, dmDrain: 40, dmImps: 2, dmWard: 30, dmBrand: 30, dmBrandT: 3, hzEvery: 10, hzWarn: 1.3, hzStrike: 1.6, hzBurn: 1.4, hzBurnT: 4, hzBind: 1, hzAsh: 30, hzAshT: 4, hzErupt: 1, hzEruptM: 10, rebornTime: 20,
  armorDr: 40, splitHp: 35, healEvery: 4.5, healPct: 12, shieldEvery: 6, shieldPct: 25, shotTime: .35,
  heroAtk: 10, heroHp: 100, heroGrow: 1.07, heroCrit: 5, heroCritDmg: 150, heroReach: 190, xpNeedBase: 20, xpNeedGrow: 1.32,
  itemAtk: 2.6, itemHp: 26, itemGrow: 1.24, itemSpread: 10, subRarity: 22, ilvlDrop: 30,
  chestCost: 120, chestCostGrow: 1.85, chestMax: 15, startChests: 3, autoOpenEvery: .45,
  sellGold: 2.2, sellGoldRarity: 1.6, sellXp: 1.2, sellXpRarity: 1,
  eliteHp: 9, eliteAtk: 2.1, eliteTime: 30, bossAtk: 2.4, bossTime: 60, enrageTime: 15, enrageSpeed: 1.6, addsHp: .9, addsAtk: .9,
  bossGold: 40, eliteGold: 12, bossXp: 25, eliteXp: 8, bossChests: 6, eliteChests: 2, bossSChests: 5, eliteSChests: 1,
  stunProc: 1.2, bossStunMult: .5, counterDmg: 50, shieldBreakMult: 2,
  mana: 100, maxLv: 10, skBase: 4, skRarity: 3, skLevel: .8, cdStart: 30,
  sChestStart: 2, sChestCost: 60, sChestGrow: 1.045, sChestUp: 3000, sChestUpGrow: 4, sChestMax: 5, dupeGold: 8,
  sumEvery: 1.1, golemEvery: 1.6, golemBlock: 50, wardTime: 8, roarTime: 8, hawkTime: 7, mothsTime: 3, moonTime: 5,
  heroUnlock: 100, heroStage: 10, heroLv: 18, heroChests: 10, heroSChests: 5, heroGearR: 2, heroTrain: 25,
  classLv: 10, talPerLv: 1, flex1Lv: 3, flex3Stage: 20, advStage: 30, ascStage: 80, rascStage: 110, rsSyn: 8, rsFloor: 100, rsCopy: 1, rsCopyBoss: 4,
  runeDrop: 30,
  petStage: 10, pet2Stage: 25, petMaxLv: 10, eggCost: 90, eggGrow: 1.06, bossEggs: 1, eliteEggChance: 8, petEvery: 1.8, dunTries: 2, dunLvls: 20, dunStep: 7, dunGrow: 18, dunHp: 1.2, dunTime: 50, dunEmb: 30, dunDust: 25, dunSnack: 10, snackCost: 10, riftHp: .5, riftGrow: 1.07, riftAtkGrow: 1.05, riftElite: 1.5, riftBossHp: 1.6, riftTime: 45, riftBossTime: 60, riftKeep: 50, riftEmb: 40, riftEmbGrow: 8, riftCe: 30, riftTix: 3, enhMax: 15, enhStep: 8, enhGold: 6, enhGrow: 1.22, enhEmb: 12, rerollEmb: 15, lockCe: 40, craftEmb: 120, craftGold: 20, jourPts: 5, jourDays: 14, gameSpeed: 1.2, maxSpeed: 3, paid: 0, epoch: 1797206400000, evDays: 14, ssDays: 28, pity: 60, passNeed: 1000, spKill: 1, spBoss: 10, spChapter: 40, spDaily: 60, spTower: 20, tixChapter: 3, tixBoss: 10, tixDaily: 3, tixTower: 1, tixMulti: 9, grandCopies: 3, rareDupeCe: 60, supOffHours: 24, exDupeCe: 200, petRoot: 1.2, petShield: 3, petRadEvery: 5, petVuln: 30, holEgg: 20, hEggPity: 10, flockN: 3, flockT: 8, flockDmg: 45,
  holStage: 110, holMax: 200, holBase: 100, holStep: 1.5, holZoneLen: 40, holWaves: 5, holMobs: 3, holMobHp: 1, holMobAtk: 1, holTime: 75, holBossTime: 60, holBossHp: 40, holBossAtk: 1, holCapN: 280, holGrow: 1.05, holAtkGrow: 1.03, holKeys: 5, holKeyH: 3, holShard: 20, holShardF: .6, holAfxShard: 15, holTwo: 12, holBag: 40, holLuck: 100, holOwnSet: 35, holMainF: .5, holSubF: .25, holEnhMax: 10, holEnhP: 10, holEnh: 30, holEnhGrow: 1.35, holReroll: 40, holSalv: 8, holMileKey: 1, holMileShard: 100, holAfx2: 60, holAfx3: 140, holSwift: 30, holArmor: 25, holGiantHp: 1.5, holGiantAtk: 1.2, holRegen: 1, holVamp: 30, holWard: 25, holSumEvery: 15, holBlight: 50, holUndy: 40, holVoidEvery: 8, holVoid: 2.2,
  towerStage: 15, towerMax: 200, towerMid: 60, towerTop: 100, towerTopN: 146, towerGrow: 1.035, towerAtkGrow: 1.03, radFrom: 70, radEvery: 10, radEcho: 3, radEchoP: 350, radWard: 15, radWardT: 10, radHalo: 13, radThorns: 120, radThornP: 30, radThornT: 3, radExec: 35, radExecAt: 50, radHaste: 40, radHasteT: 5, radHasteEvery: 8, radUndy: 30, radHigh: 17, radHighAt: 50, radCore: 50, radNova: 160, radNovaT: 5, radNovaP: 25, radNovaMark: 3, radCp: 15, towerBase: 4, towerStep: 1.5, towerHp: 1, towerTime: 45, towerBossTime: 60, towerBonus: 1, towerGold: 60, towerSChests: 1, towerEggs: 2,
  curseStage: 10, ceBoss: 2, ceChapter: 20, cePerZone: 2, cursedChance: 1.2, cursedHp: 4, cursedAtk: 1.6, ceElite: 4, ceTower: 3, ceTowerBoss: 12, ceDaily: 6, ceDailyBonus: 20, ceAch: 15,
  cgCost: 250, cgGrow: 1.12, cgCurse: 1, auraCost: 300, outfitCost: 250, skinCost: 150, hskinCost: 500,
  evoCopies: 5, evoBonus: 2, evoAtk: 1.5, forgeCost: 15, dustDupe: 1, dustMax: 5, codexKills: 100, codexBoss: 10, codexBonus: .25, achBonus: .5, offSChestEvery: 600, offSChestCap: 30, offEggEvery: 3600, offEggCap: 12,
  offHours: 12, offRate: 80, offChestRate: 50, offChestCap: 150, offMin: 60,
  cpOff: 5, cpDef: .5,
  hearthBonus: 2, starFrom: 100, studyMin: 20, wbStage: 40, wbTries: 5, wbTime: 30, wbHp: 1e6, wbAtk: .5, ranchStage: 20, ranchTries: 4, ranchTime: 40, ranchBossHp: 10, ranchMax: 4, siegeStage: 30, siegeElite: 8, siegeGrow: 1.12, siegeTime: 45, siegeOpen: 4, studyGold: 1e4, mantThread: 2, libPer: .2, picksMax: 100, pickMin: 6, picksStart: 30, digW: 6, digH: 7, brewMin: 2, relCost: 10, relRefund: 5, relMax: 10, starCap: 50, goalEvery: 5, goalGold: 40, goalChests: 3,
  burnT: 4, bleedT: 4, poisonT: 6, burnCap: 5, bleedCap: 8, poisonCap: 10, bleedAmp: 3, poisonRamp: 6, shockCap: 5, shockT: 4, shockArc: 8, shockArcDmg: 40, overload: 120,
  chillCap: 5, chillSlow: 8, chillT: 4, freezeT: 1.5, freezeImm: 3, kwHp: 1.45, markAmp: 15, markMana: 4, markT: 6, rootDot: 25, rootImm: 2, shatter: 60, thaw: 30, wildfire: 2, plague: 50,
  sapMax: 50, sapRate: 200, bearDr: 20, bearDmg: 15, wraithDr: 20, wraithDmg: 15, wraithSum: 10, bloomHeal: 1, primal: 100,
  corrCap: 8, corrT: 6, corrAmp: 3, corrErupt: 38, corrSplash: 50, corrSpread: 3, raise: 30, thrallMax: 5, thrallT: 14, thrallDmg: 55, armyCap: 3
};
const SUMT = { squire: 15, fox: 14, golem: 16, treant: 15, eldertreant: 16, bonecolossus: 16 };
const PETS = {
  glowbug: { n: 'Pip the Glowbug', r: 1, atk: 50, atkG: 6, k: { atkP: 4 }, kG: { atkP: 1 }, f: 'Its lantern belly fires little light orbs.', en: 'Lumen Beetle' },
  mossnail: { n: 'Shellby', r: 1, atk: 45, atkG: 5, k: { hpP: 6 }, kG: { hpP: 1.5 }, fx: 'chill', f: 'Spits icy moss that Chills enemies.', en: 'Grovesnail' },
  emberpup: { n: 'Ember Pup', r: 2, atk: 55, atkG: 6, k: { crit: 2 }, kG: { crit: .4 }, fx: 'burn', f: 'Barks fireballs that leave a Burn.', en: 'Blazehound' },
  puffowl: { n: 'Puffowl', r: 2, atk: 50, atkG: 6, k: { gold: 10 }, kG: { gold: 3 }, f: 'Brings back extra gold from every fight.', en: 'Stormowl' },
  tidepup: { n: 'Tidepup', r: 3, atk: 55, atkG: 6, k: { regen: .2 }, kG: { regen: .05 }, fx: 'heal', f: 'Its bubbles heal you a little on every hit.', en: 'Tidecaller' },
  gemhopper: { n: 'Gemhopper', r: 3, atk: 60, atkG: 7, k: { xp: 10 }, kG: { xp: 3 }, fx: 'mark', f: 'Crystal shards that Mark their target. Extra XP too.', en: 'Prismhare' },
  stormferret: { n: 'Stormferret', r: 4, atk: 65, atkG: 8, k: { aspd: 5 }, kG: { aspd: 1 }, fx: 'chain', f: 'Zaps up to three enemies at once and Shocks them.', en: 'Thunderferret' },
  drake: { n: 'Lantern Drake', r: 5, atk: 80, atkG: 10, k: { atkP: 10, hpP: 10 }, kG: { atkP: 2.5, hpP: 2.5 }, fx: 'breath', f: 'A baby dragon whose fire breath hits every enemy.', en: 'Lantern Wyrm' },
  thornback: { n: 'Thornback', r: 3, atk: 60, atkG: 7, k: { critDmg: 8 }, kG: { critDmg: 2 }, fx: 'bleed', f: 'Rolls into a spiky ball that leaves a Bleed.', en: 'Bladeback' },
  bogtoad: { n: 'Bogtoad', r: 3, atk: 58, atkG: 7, k: { dotP: 6 }, kG: { dotP: 1.5 }, fx: 'poison', f: 'Spits a bog glob that leaves 2 Poison.', en: 'Mire Baron' },
  rootling: { n: 'Rootling', r: 4, atk: 62, atkG: 8, k: { hpP: 12 }, kG: { hpP: 2.5 }, fx: 'root', f: 'Sprouts vines under its target and Roots it.', en: 'Elderling' },
  shellguard: { n: 'Shellguard', r: 4, atk: 60, atkG: 7, k: { dr: 4 }, kG: { dr: .6 }, fx: 'shield', f: 'Headbutts enemies and wraps you in a small Shield.', en: 'Bastion Tortoise' },
  rimefox: { n: 'Rimefox', r: 5, atk: 80, atkG: 10, k: { critDmg: 15, crit: 3 }, kG: { critDmg: 3, crit: .5 }, fx: 'freeze', f: 'Whips icy tails that Chill twice, so Freezes come fast.', en: 'Aurora Fox' },
  lunacat: { n: 'Lunacat', r: 5, ex: 1, atk: 78, atkG: 10, k: { crit: 4, critDmg: 12 }, kG: { crit: .6, critDmg: 2.5 }, fx: 'mark', f: 'A moon-spotted cat whose crescent swipes Mark their target.', en: 'Eclipse Cat' },
  krakling: { n: 'Krakling', r: 5, ex: 1, atk: 70, atkG: 9, k: { hpP: 10, dotP: 8 }, kG: { hpP: 2.5, dotP: 2 }, fx: 'ink', f: 'A baby kraken that squirts ink over three enemies and Poisons them.', en: 'Abyss Kraken' },
  nimbus: { n: 'Nimbus', r: 5, atk: 70, atkG: 9, k: { atkP: 8, aspd: 6 }, kG: { atkP: 2, aspd: 1 }, fx: 'storm', f: 'A tiny sky whale that rains sparks on every enemy and Shocks them.', en: 'Thunderhead' },
  cinderwolf: { n: 'Cinderwolf', r: 6, atk: 95, atkG: 12, k: { burnP: 20, atkP: 5 }, kG: { burnP: 3, atkP: 1 }, fx: 'blaze', f: 'A wolf of living coals. Its bite Burns two enemies at once.', en: 'Ashfang' },
  rimewyrm: { n: 'Rimewyrm', r: 6, atk: 95, atkG: 12, k: { chillP: 20, critDmg: 10 }, kG: { chillP: 3, critDmg: 2 }, fx: 'frost', f: 'A little ice serpent whose breath Chills every enemy.', en: 'Glacier Wyrm' },
  voltcub: { n: 'Voltcub', r: 6, atk: 95, atkG: 12, k: { shockP: 20, aspd: 4 }, kG: { shockP: 3, aspd: .6 }, fx: 'spark', f: 'A crackling cub that pounces and stacks 2 Shock.', en: 'Voltmane' },
  razorwing: { n: 'Razorwing', r: 6, atk: 95, atkG: 12, k: { bleedP: 20, crit: 2 }, kG: { bleedP: 3, crit: .4 }, fx: 'rend', f: 'A blade-feathered hawk that cuts three enemies and leaves a Bleed.', en: 'Steelwing' },
  venomoth: { n: 'Venomoth', r: 6, atk: 95, atkG: 12, k: { poisonP: 20, dotP: 5 }, kG: { poisonP: 3, dotP: 1 }, fx: 'spores', f: 'Its wing dust leaves 2 Poison on three enemies.', en: 'Plague Moth' },
  oculynx: { n: 'Oculynx', r: 6, atk: 95, atkG: 12, k: { markAmp: 6, crit: 2 }, kG: { markAmp: 1, crit: .4 }, fx: 'gaze', f: 'A many-eyed lynx that stalks the toughest enemy and Marks it.', en: 'Argus Lynx' },
  pebblegard: { n: 'Pebblegard', r: 6, atk: 90, atkG: 11, k: { shieldP: 20, hpP: 8 }, kG: { shieldP: 3, hpP: 1.5 }, fx: 'bulwark', f: 'A pebble golem that slams enemies and wraps you in a strong Shield.', en: 'Bouldergard' },
  gloomhorn: { n: 'Gloomhorn', r: 6, atk: 95, atkG: 12, k: { corrP: 20, life: 1 }, kG: { corrP: 3, life: .2 }, fx: 'gloom', f: 'A shadow goat whose horns drive 2 Corruption into its target.', en: 'Dreadhorn' },
  ossling: { n: 'Ossling', r: 6, atk: 90, atkG: 11, k: { sumDmg: 20, hpP: 6 }, kG: { sumDmg: 3, hpP: 1.2 }, fx: 'rally', f: 'A bone pup that howls on every hit, keeping your summons around longer.', en: 'Bonehound' },
  solflare: { n: 'Solflare', r: 7, atk: 110, atkG: 14, k: { burnP: 30, atkP: 8 }, kG: { burnP: 4, atkP: 1.5 }, fx: 'blaze', rp: 'sunfall', f: 'A sun spirit. Its bite Burns two enemies.', en: 'Dawnflare' },
  polaris: { n: 'Polaris', r: 7, atk: 110, atkG: 14, k: { chillP: 30, critDmg: 15 }, kG: { chillP: 4, critDmg: 3 }, fx: 'frost', rp: 'polarnight', f: 'A star of the far north. Its breath Chills every enemy.', en: 'Polar Crown' },
  tempest: { n: 'Tempest Qilin', r: 7, atk: 110, atkG: 14, k: { shockP: 30, aspd: 6 }, kG: { shockP: 4, aspd: .8 }, fx: 'spark', rp: 'thunderhead', f: 'A storm qilin that pounces and stacks 2 Shock.', en: 'Sky Qilin' },
  crimsonreaper: { n: 'Crimson Reaper', r: 7, atk: 110, atkG: 14, k: { bleedP: 30, critDmg: 15 }, kG: { bleedP: 4, critDmg: 3 }, fx: 'rend', rp: 'cuts', f: 'A tiny reaper whose scythe cuts three enemies and leaves a Bleed.', en: 'Scarlet Reaper' },
  hydrabell: { n: 'Hydrabell', r: 7, atk: 110, atkG: 14, k: { poisonP: 30, dotP: 8 }, kG: { poisonP: 4, dotP: 1.5 }, fx: 'spores', rp: 'nova', f: 'A three-headed bloom that leaves 2 Poison on three enemies.', en: 'Hydra Queen' },
  starfall: { n: 'Starfall', r: 7, atk: 110, atkG: 14, k: { markAmp: 10, critDmg: 15 }, kG: { markAmp: 1.5, critDmg: 3 }, fx: 'gaze', rp: 'stars', f: 'A star-hunter that Marks the toughest enemy.', en: 'Starfall Sovereign' },
  aegisseraph: { n: 'Aegis Seraph', r: 7, atk: 105, atkG: 13, k: { shieldP: 30, dr: 4 }, kG: { shieldP: 4, dr: .5 }, fx: 'bulwark', rp: 'sanctuary', f: 'A little guardian angel that wraps you in a strong Shield.', en: 'Aegis Archon' },
  cerbie: { n: 'Cerbie', r: 7, atk: 110, atkG: 14, k: { corrP: 30, atkP: 8 }, kG: { corrP: 4, atkP: 1.5 }, fx: 'gloom', rp: 'hellgate', f: 'A three-headed hellpup whose bite drives 2 Corruption in.', en: 'Cerberus' },
  soulshepherd: { n: 'Soul Shepherd', r: 7, atk: 105, atkG: 13, k: { sumDmg: 30, atkP: 8 }, kG: { sumDmg: 4, atkP: 1.5 }, fx: 'rally', rp: 'flock', f: 'A lantern-bearing shepherd whose call keeps your summons around longer.', en: 'Soul Warden' }
};
const PETPOW = {
  sunfall: { n: 'Sunfall', d: 'Meteors fall on every enemy and leave heavy Burns' },
  polarnight: { n: 'Polar Night', d: 'Freezes every enemy, and frozen enemies take extra damage' },
  thunderhead: { n: 'Thunderhead', d: 'Shocks every enemy twice, then sets off an Overload' },
  cuts: { n: 'Thousand Cuts', d: 'Six fast slashes spread across enemies, each leaving a Bleed' },
  nova: { n: 'Venom Nova', d: 'Leaves 3 Poison on every enemy' },
  stars: { n: "Hunter's Constellation", d: 'Marks every enemy, then strikes each one with a guaranteed crit' },
  sanctuary: { n: 'Sanctuary', d: 'A huge Shield that throws back part of the damage you take' },
  hellgate: { n: 'Hellgate', d: 'Drives 3 Corruption into every enemy, then Erupts the worst' },
  flock: { n: 'Spirit Flock', d: 'Calls spirit sheep that fight beside you for a while' }
};
const PETFAM = { glowbug: 'bright', puffowl: 'bright', gemhopper: 'bright', mossnail: 'frost', rimefox: 'frost', emberpup: 'blaze', drake: 'blaze', stormferret: 'storm', nimbus: 'storm', thornback: 'wild', bogtoad: 'wild', krakling: 'wild', lunacat: 'bright', tidepup: 'guard', rootling: 'guard', shellguard: 'guard', cinderwolf: 'blaze', solflare: 'blaze', rimewyrm: 'frost', polaris: 'frost', voltcub: 'storm', tempest: 'storm', razorwing: 'wild', crimsonreaper: 'wild', venomoth: 'wild', hydrabell: 'wild', oculynx: 'bright', starfall: 'bright', pebblegard: 'guard', aegisseraph: 'guard', gloomhorn: 'dread', cerbie: 'dread', ossling: 'dread', soulshepherd: 'dread' };
const PETSET = {
  blaze: { n: 'Blaze', k: 'burnP', v: 25, k2: 'atkP', v2: 5 }, frost: { n: 'Frost', k: 'chillP', v: 25, k2: 'critDmg', v2: 15 }, storm: { n: 'Storm', k: 'shockP', v: 25, k2: 'aspd', v2: 5 },
  wild: { n: 'Wild', k: 'bleedP', v: 20, k2: 'poisonP', v2: 20 }, guard: { n: 'Guardian', k: 'hpP', v: 10, k2: 'shieldP', v2: 20 }, bright: { n: 'Bright', k: 'gold', v: 15, k2: 'xp', v2: 15 },
  dread: { n: 'Dread', k: 'corrP', v: 20, k2: 'sumDmg', v2: 20 }
};
const petSet = s => { const [a, b] = s.petEq || []; if (!a || !b || !(s.pets || {})[a] || !s.pets[b] || PETFAM[a] !== PETFAM[b]) return null; return PETFAM[a]; };
const EGGODDS = [0, 50, 30, 14, 5, 1];
const HEGGODDS = [0, 0, 0, 40, 32, 18, 8, 2];
const PETK = { atkP: 'ATK', hpP: 'HP', crit: 'crit chance', gold: 'gold', xp: 'XP', regen: 'max HP regen /s', aspd: 'attack speed', critDmg: 'crit damage', dotP: 'damage over time', dr: 'less damage taken', burnP: 'Burn damage', chillP: 'Freeze time', shockP: 'Shock damage', bleedP: 'Bleed damage', poisonP: 'Poison damage', shieldP: 'Shield strength', markAmp: 'damage to Marked enemies', corrP: 'Corruption damage', sumDmg: 'summon damage', life: 'lifesteal' };
const petSetDesc = f => { const S = PETSET[f]; return `${S.n} pair: +${S.v}% ${PETK[S.k]}${S.k2 ? `, +${S.v2}% ${PETK[S.k2]}` : ''}`; };
const petVal = (id, lv, evo) => { const P = PETS[id], o = {}; for (const k in P.k) o[k] = +((P.k[k] + (P.kG[k] || 0) * (lv - 1)) * (evo ? K.evoBonus : 1)).toFixed(2); return o; };
const petAtk = (id, lv, evo) => Math.round((PETS[id].atk + PETS[id].atkG * (lv - 1)) * (evo ? K.evoAtk : 1));
const petName = (id, evo) => evo ? PETS[id].en : PETS[id].n;
const petDesc = (id, lv = 1, evo) => `${PETS[id].f} Attacks for ${petAtk(id, lv, evo)}% ATK. ${Object.entries(petVal(id, lv, evo)).map(([k, v]) => `+${v}% ${PETK[k]}`).join(', ')} while it's with you.${PETS[id].rp ? ` Radiant power, ${PETPOW[PETS[id].rp].n}: every ${K.petRadEvery} attacks, ${PETPOW[PETS[id].rp].d[0].toLowerCase() + PETPOW[PETS[id].rp].d.slice(1)}.` : ''}`;
const petNeed = lv => SD.COPIES[Math.min(lv - 1, SD.COPIES.length - 1)];
const eggCost = s => Math.round(g(Math.max(1, s.best) + 1) * K.eggCost * Math.pow(K.eggGrow, (s.tot && s.tot.eggs) || 0));
const ZSET = [
  { n: 'Bramble', k: 'hpP', v: [8, 16, 30] }, { n: 'Tidewalker', k: 'regen', v: [.3, .6, 1.2] }, { n: 'Glowcap', k: 'crit', v: [3, 6, 10] },
  { n: 'Frostfang', k: 'dr', v: [4, 8, 14] }, { n: 'Cinder', k: 'atkP', v: [8, 16, 30], k2: 'burnP', v2: [10, 20, 40] }, { n: 'Mireborn', k: 'life', v: [2, 4, 7], k2: 'poisonP', v2: [10, 20, 40] },
  { n: 'Sunscour', k: 'critDmg', v: [20, 40, 75] }, { n: 'Skyreach', k: 'aspd', v: [5, 10, 18], k2: 'shockP', v2: [15, 30, 60] }, { n: 'Hollow', k: 'boss', v: [8, 16, 30], k2: 'bleedP', v2: [10, 20, 40] }, { n: 'Starless', k: 'cdr', v: [4, 8, 14] },
  { n: 'Cogwork', k: 'regen', v: [.5, 1, 1.8] }, { n: 'Deepcoral', k: 'dr', v: [5, 10, 16], k2: 'shieldP', v2: [10, 20, 40] }, { n: 'Prismatic', k: 'critDmg', v: [20, 40, 75] }, { n: 'Gloamfair', k: 'crit', v: [3, 6, 10] }, { n: 'Dawnspire', k: 'atkP', v: [10, 20, 36] },
  { n: 'Fallen', k: 'atkP', v: [10, 20, 36], k2: 'burnP', v2: [15, 30, 60] }, { n: 'Gatebound', k: 'dr', v: [5, 10, 16], k2: 'hpP', v2: [10, 20, 36] }, { n: 'Shatterglass', k: 'critDmg', v: [24, 48, 90], k2: 'bleedP', v2: [15, 30, 60] },
  { n: 'Scaldtide', k: 'regen', v: [.5, 1, 2], k2: 'shieldP', v2: [15, 30, 60] }, { n: 'Hellforged', k: 'atkP', v: [12, 24, 42] }, { n: 'Voidburnt', k: 'cdr', v: [5, 10, 16], k2: 'shockP', v2: [15, 30, 60] },
  { n: 'Pyrebone', k: 'boss', v: [10, 20, 36], k2: 'burnP', v2: [15, 30, 60] }, { n: 'Stormfire', k: 'aspd', v: [6, 12, 20], k2: 'shockP', v2: [15, 30, 60] }, { n: 'Glassborn', k: 'crit', v: [4, 7, 12] },
  { n: 'Bloodmire', k: 'life', v: [3, 5, 8], k2: 'poisonP', v2: [15, 30, 60] }, { n: 'Pitforged', k: 'atkP', v: [12, 24, 42], k2: 'burnP', v2: [15, 30, 60] }, { n: 'Ninthfrost', k: 'dr', v: [6, 12, 18] },
  { n: 'Broodborn', k: 'critDmg', v: [24, 48, 90], k2: 'poisonP', v2: [15, 30, 60] }, { n: 'Ashtide', k: 'boss', v: [10, 20, 36], k2: 'hpP', v2: [10, 20, 36] }, { n: 'Lord Below', k: 'atkP', v: [14, 28, 48], k2: 'boss', v2: [10, 20, 36] }
];
const SETK = { hpP: 'HP', regen: 'max HP regen /s', crit: 'crit chance', dr: 'less damage taken', atkP: 'ATK', life: 'lifesteal', critDmg: 'crit damage', aspd: 'attack speed', boss: 'boss damage', cdr: 'cooldowns', burnP: 'Burn damage', poisonP: 'Poison damage', shockP: 'Shock damage', bleedP: 'Bleed damage', shieldP: 'stronger Shields' };
const setCount = eq => { const n = {}; for (const sl in eq) { const it = eq[sl]; if (it && it.z != null) n[it.z] = (n[it.z] || 0) + 1; } return n; };
const setTier = c => c >= 6 ? 3 : c >= 4 ? 2 : c >= 2 ? 1 : 0;
const BOSSK = new Set(ZONES.map(z => z.boss));
const codexNeed = k => BOSSK.has(k) ? K.codexBoss : K.codexKills;
const codexDone = s => Object.entries(s.codex || {}).filter(([k, v]) => v >= codexNeed(k)).length;
const ACH = [
  { id: 'kills', n: 'Monster Hunter', d: 'Defeat monsters', t: [500, 5000, 50000], f: s => s.tot.kills },
  { id: 'stage', n: 'Pathfinder', d: 'Reach a new best stage', t: [10, 50, 100], f: s => s.best },
  { id: 'chap', n: 'Chapter Breaker', d: 'Beat chapter bosses', t: [1, 5, 10], f: s => s.tot.chapters || 0 },
  { id: 'chests', n: 'Treasure Seeker', d: 'Open gear chests', t: [100, 1000, 10000], f: s => s.tot.chests },
  { id: 'myth', n: 'Mythic Touch', d: 'Find mythic gear', t: [1, 3, 10], f: s => s.tot.myth || 0 },
  { id: 'skills', n: 'Spellbook', d: 'Collect different skills', t: [10, 25, 40], f: s => Object.keys(s.sk).length },
  { id: 'runes', n: 'Runecarver', d: 'Collect different runes', t: [5, 25, 60], f: s => Object.keys(s.runes || {}).length },
  { id: 'pets', n: 'Pet Pal', d: 'Hatch different pets', t: [2, 5, 8], f: s => Object.keys(s.pets || {}).length },
  { id: 'evo', n: 'All Grown Up', d: 'Evolve pets', t: [1, 3, 8], f: s => Object.values(s.pets || {}).filter(p => p.evo).length },
  { id: 'tower', n: 'Tower Climber', d: 'Clear tower floors', t: [10, 30, 60], f: s => s.tower || 0 },
  { id: 'lvl', n: 'Seasoned', d: 'Reach hero level', t: [25, 75, 150], f: s => s.lvl },
  { id: 'gold', n: 'Hoarder', d: 'Earn gold in total', t: [1e6, 1e12, 1e18], f: s => s.tot.gold || 0 },
  { id: 'train', n: 'Hard Worker', d: 'Buy training levels', t: [50, 300, 1000], f: s => s.train.atk + s.train.hp + s.train.crit },
  { id: 'daily', n: 'Regular', d: 'Complete daily goals', t: [3, 15, 50], f: s => s.tot.daily || 0 },
  { id: 'codex', n: 'Lorekeeper', d: 'Fill codex entries (100 of a monster, 10 of a boss)', t: [5, 25, 50], f: s => codexDone(s) }
];
const ACHR = [null, { sChests: 3, eggs: 0 }, { sChests: 10, eggs: 2 }, { sChests: 25, eggs: 5 }];
const achTier = (s, a) => { const v = a.f(s); let t = 0; while (t < 3 && v >= a.t[t]) t++; return t; };
const achScore = s => Object.values(s.ach || {}).reduce((a, b) => a + b, 0);
const DAILY = [
  { id: 'kills', d: n => `Defeat ${n} monsters`, n: 300 }, { id: 'chests', d: n => `Open ${n} gear chests`, n: 40 }, { id: 'bosses', d: n => `Beat ${n} bosses`, n: 4 },
  { id: 'schests', d: n => `Open ${n} skill chests`, n: 10 }, { id: 'train', d: n => `Buy ${n} training levels`, n: 15 },
  { id: 'tower', d: n => `Clear ${n} tower floor`, n: 1, need: s => s.best >= K.towerStage }, { id: 'hatch', d: n => `Hatch ${n} eggs`, n: 2, need: s => s.best >= K.petStage },
  { id: 'skills', d: n => `Cast ${n} skills`, n: 120 }, { id: 'elites', d: n => `Defeat ${n} cursed elites`, n: 5, need: s => s.best >= K.curseStage },
  { id: 'dun', d: n => `Clear ${n} dungeon run`, n: 1, need: s => s.best >= 15 }, { id: 'enh', d: n => `Enhance gear ${n} times`, n: 2, need: s => s.best >= 20 }
];
const DMILES = [20, 40, 60, 80, 100];
const WEEKLY = [
  { id: 'kills', d: n => `Defeat ${n} monsters`, n: 4000 }, { id: 'chests', d: n => `Open ${n} gear chests`, n: 300 }, { id: 'bosses', d: n => `Beat ${n} bosses`, n: 25 },
  { id: 'schests', d: n => `Open ${n} skill chests`, n: 70 }, { id: 'train', d: n => `Buy ${n} training levels`, n: 120 }, { id: 'daily', d: n => `Claim ${n} daily goals`, n: 15 },
  { id: 'skills', d: n => `Cast ${n} skills`, n: 1000 }
];
const dayKey = (d = new Date()) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
const CURSES = [
  { k: 'atkP', v: 40, dk: 'hpP', dv: -15 }, { k: 'critDmg', v: 90, dk: 'dr', dv: -12 }, { k: 'aspd', v: 25, dk: 'hpP', dv: -12 },
  { k: 'boss', v: 60, dk: 'hpP', dv: -10 }, { k: 'life', v: 6, dk: 'atkP', dv: -8 }, { k: 'hpP', v: 45, dk: 'aspd', dv: -10 },
  { k: 'cdr', v: 15, dk: 'atkP', dv: -10 }, { k: 'crit', v: 12, dk: 'dr', dv: -10 }
];
const DEALS = [
  { id: 'schest', n: '5 skill chests', c: 40, give: { sChests: 5 } }, { id: 'eggs', n: '3 eggs', c: 60, give: { eggs: 3 }, need: s => s.best >= K.petStage },
  { id: 'dust', n: '25 rune dust', c: 45, give: { dust: 25 } }, { id: 'gold', n: 'Bag of gold', c: 20, gold: 80 },
  { id: 'epic', n: 'Epic gear chest', c: 70, item: 3, d: 'Epic or better, for your stage' }, { id: 'legend', n: 'Legendary gear chest', c: 180, item: 4, d: 'Legendary or better, for your stage', need: s => s.best >= 30 },
  { id: 'chests', n: '25 gear chests', c: 35, give: { chests: 25 } }
];
const AURAS = [{ id: 'void', n: 'Void Wisp' }, { id: 'ember', n: 'Emberglow' }, { id: 'frost', n: 'Hoarfrost' }, { id: 'gilded', n: 'Gilded Halo' }, { id: 'verdant', n: 'Verdant Bloom' }, { id: 'petal', n: 'Petal Drift', ex: 'pass' }, { id: 'patron', n: "Patron's Lantern", ex: 'sup' }, { id: 'dawn', n: 'First Light', ex: 'journey' }, { id: 'hellfire', n: 'Crown of Hellfire', ex: 'hell' }];
const OUTFITS = [{ id: 'shadow', n: 'Shadowweave' }, { id: 'frost', n: 'Frostbound' }, { id: 'royal', n: 'Royal Crimson' }, { id: 'verdant', n: 'Wildwood' }, { id: 'ember', n: 'Ashen Ember' }, { id: 'carnival', n: 'Moonlit Motley', ex: 'wheel' }, { id: 'tidal', n: 'Tidecrest', ex: 'wheel' }, { id: 'sakura', n: 'Blossom Silk', ex: 'pass' }, { id: 'patron', n: 'Lantern Patron', ex: 'sup' }];
const SKINS = [{ id: 'shadow', n: 'Shadow' }, { id: 'golden', n: 'Golden' }, { id: 'starlit', n: 'Starlit', ex: 'pass' }];
const HSKINS = [{ id: 'bone', n: 'Bone Knight' }, { id: 'clock', n: 'Clockwork Automaton' }, { id: 'pumpkin', n: 'Pumpkin Hexer' }, { id: 'wraith', n: 'Void Wraith' }, { id: 'surf', n: 'Surfside' }, { id: 'bask', n: 'Sunbather' }, { id: 'jester', n: 'Moonlit Jester', ex: 'wheel' }, { id: 'corsair', n: 'Coral Corsair', ex: 'wheel' }, { id: 'blossom', n: 'Blossom Sentinel', ex: 'pass' }, { id: 'hellbound', n: 'Hellbound Conqueror', ex: 'hell' }];
const EVENTS = [
  { id: 'carnival', n: 'Moonlit Carnival', hskin: 'jester', pet: 'lunacat', outfit: 'carnival', c: ['#7a5aff', '#ffd24a'] },
  { id: 'sunken', n: 'Sunken Treasure', hskin: 'corsair', pet: 'krakling', outfit: 'tidal', c: ['#1fa8b8', '#ffcf4a'] }
];
const SEASONS = [{ id: 'blossom', n: 'Season of Blossoms', hskin: 'blossom', aura: 'petal', skin: 'starlit', outfit: 'sakura', c: ['#ff8ad0', '#fff0f8'] }];
const WHEEL = [
  { id: 'grand', w: 1 }, { id: 'rare', w: 3 }, { id: 'jackpot', w: 5, n: 150 }, { id: 'tix', w: 8, n: 2 }, { id: 'ce', w: 12, n: 40 },
  { id: 'eggs', w: 12, n: 2 }, { id: 'dust', w: 12, n: 20 }, { id: 'sChests', w: 15, n: 3 }, { id: 'chests', w: 15, n: 10 }, { id: 'gold', w: 17, n: 30 }
];
const STORE = {
  pass: { n: 'Premium pass', usd: 4.99, ce: 600 }, supporter: { n: 'Supporter pack', usd: 9.99, ce: 1500 },
  tix10: { n: '10 wheel tickets', usd: 1.99, ce: 220, tix: 10 }, tix50: { n: '50 wheel tickets', usd: 7.99, ce: 950, tix: 50 }
};
const PASSLV = 30;
const PASS = Array.from({ length: PASSLV }, (_, i) => {
  const l = i + 1, f = [{ gold: 20 }, { sChests: 3 }, { tix: 2 }, { eggs: 1 }, { dust: 15 }, { ce: 20 }][i % 6];
  const p = { 10: { cos: 'outfit' }, 20: { cos: 'skin' }, 25: { cos: 'aura' }, 30: { cos: 'hskin' } }[l] || [{ tix: 3 }, { ce: 40 }, { eggs: 2 }, { sChests: 6 }, { dust: 30 }][i % 5];
  return { f: l === 15 ? { tix: 5 } : l === 30 ? { eggs: 5 } : f, p };
});
const DAY = 864e5;
const evAt = (now = Date.now()) => {
  const w = LIVE.wheel, o = w && EVENTS.find(e => e.id === w.id) && Date.parse(w.from) <= now && now < Date.parse(w.to);
  if (o) return { ev: EVENTS.find(e => e.id === w.id), key: w.id + '@' + w.from, ends: Date.parse(w.to) };
  const len = K.evDays * DAY, i = Math.floor((now - K.epoch) / len);
  return { ev: EVENTS[((i % EVENTS.length) + EVENTS.length) % EVENTS.length], key: 'e' + i, ends: K.epoch + (i + 1) * len };
};
const seasonAt = (now = Date.now()) => { const len = K.ssDays * DAY, i = Math.floor((now - K.epoch) / len); return { ss: SEASONS[((i % SEASONS.length) + SEASONS.length) % SEASONS.length], key: 's' + i, num: i + 1, ends: K.epoch + (i + 1) * len }; };
const passLv = s => Math.min(PASSLV, Math.floor(((s.pass && s.pass.pts) || 0) / K.passNeed));

const DUNS = [
  { id: 'pet', n: 'Hatchery', d: 'Eggs and pet snacks. Feed snacks to any pet to level it.', stage: 15, boss: 'mirelurk', rw: 'snacks' },
  { id: 'forge', n: 'Ember Forge', d: 'Embers for enhancing, rerolling and crafting gear.', stage: 20, boss: 'forgemaw', rw: 'embers' },
  { id: 'rune', n: 'Rune Vault', d: 'Rune dust for forging and rerolling runes.', stage: 30, boss: 'prismhart', rw: 'dust' }
];
const dunN = (d, L) => d.stage + (L - 1) * K.dunStep;
const dunReward = (d, L) => { const m = 1 + (L - 1) * K.dunGrow / 100; return d.rw === 'embers' ? { embers: Math.round(K.dunEmb * m) } : d.rw === 'dust' ? { dust: Math.round(K.dunDust * m) } : { snacks: Math.round(K.dunSnack * m), eggs: 1 + Math.floor((L - 1) / 5) }; };
const RFOE = [
  { id: 'armored', n: 'Ironhide', d: 'Foes take 30% less damage' }, { id: 'swift', n: 'Quickened', d: 'Foes move and strike faster' },
  { id: 'regen', n: 'Undying', d: 'Foes regenerate 2% of their HP a second' }, { id: 'giant', n: 'Colossal', d: 'Foes have 60% more HP' }, { id: 'vicious', n: 'Vicious', d: 'Foes hit 40% harder' }
];
const RBOON = [
  { id: 'keen', n: 'Keen Eye', d: '+15% crit chance', k: { crit: 15 } }, { id: 'leech', n: 'Bloodthirst', d: '+8% lifesteal', k: { life: 8 } },
  { id: 'haste', n: 'Quickstep', d: '+25% attack speed', k: { aspd: 25 } }, { id: 'bulwark', n: 'Bulwark', d: '+25% HP', k: { hpP: 25 } }, { id: 'fury', n: 'Fury', d: '+25% ATK', k: { atkP: 25 } }
];
const wrap = (a, i) => a[((i % a.length) + a.length) % a.length];
const riftWeek = (now = Date.now()) => Math.floor((now - K.epoch) / (7 * DAY));
const siegeWk = (now = Date.now()) => Math.floor((now - K.epoch) / (7 * DAY));
const siegeOn = (now = Date.now()) => ((now - K.epoch) / DAY) % 7 >= 7 - K.siegeOpen;
const siegeEnds = (now = Date.now()) => K.epoch + (siegeWk(now) + 1) * 7 * DAY;
const siegeMile = f => ({ gold: 15 + f, rshard: 2 + Math.floor(f / 10), thread: 3 + Math.floor(f / 5), gem: { [Object.keys(GEMC)[Math.floor(f / 5) % 5] + Math.min(4, 1 + Math.floor(f / 20))]: 1 }, ...(f % 10 === 0 ? { tix: 2 } : {}) });
const wbTier = (dmg, n) => Math.min(10, Math.floor(Math.log2(1 + dmg / mhp(n))));
const wbReward = t => ({ gold: 20 + t * 10, rshard: 2 + t, thread: 2 + t, gem: { [Object.keys(GEMC)[Math.floor(Math.random() * 5)] + Math.min(4, 1 + Math.floor(t / 3))]: 1 } });
const riftEnds = (now = Date.now()) => K.epoch + (riftWeek(now) + 1) * 7 * DAY;
const riftMods = (w = riftWeek()) => ({ foe: wrap(RFOE, w * 3 + 1), boon: wrap(RBOON, w * 2 + 3) });
const riftHpM = f => K.riftHp * Math.pow(K.riftGrow, f - 1);
const riftAtkM = f => Math.pow(K.riftAtkGrow, f - 1);
const riftBoss = f => f % 5 === 0;
const riftFoe = f => { const z = ZONES[Math.floor((f - 1) / 5) % CZ]; if (riftBoss(f)) return { k: z.boss, name: z.bossName, bg: z.bg }; const k = z.mons[f % z.mons.length]; return { k, name: MON[k].n, bg: z.bg }; };
const riftMile = f => ({ embers: K.riftEmb + Math.floor(f / 5) * K.riftEmbGrow, ce: K.riftCe, tix: f % 25 === 0 ? K.riftTix : 0 });
const riftOpen = s => !!s.won;
const enhCost = (s, L) => ({ gold: Math.round(g(Math.max(1, s.best)) * K.enhGold * Math.pow(K.enhGrow, L) * (1 - stuLv(s, 'master_smith') * .05)), embers: Math.round(K.enhEmb * (L + 1)) });
const enhMul = (s, sl) => 1 + ((s.enh && s.enh[sl]) || 0) * K.enhStep / 100;
const rerollCost = (it, lock) => ({ embers: K.rerollEmb * Math.max(1, it.r), ce: lock ? K.lockCe : 0 });
const craftCost = s => ({ embers: K.craftEmb, gold: Math.round(g(Math.max(1, s.best)) * K.craftGold) });
const craftZones = s => Math.min(ZONES.length, Math.ceil(Math.max(1, s.best) / 10));
const dayNum = (t = Date.now()) => { const d = new Date(t); return Math.round(new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() / DAY); };
const JV = {
  kills: [s => s.tot.kills, 1], chests: [s => s.tot.chests, 1], skills: [s => s.tot.skills, 1], spins: [s => s.tot.spins || 0, 1], daily: [s => s.tot.daily || 0, 1],
  dun: [s => s.tot.dun || 0, 1], enh: [s => s.tot.enh || 0, 1], reroll: [s => s.tot.reroll || 0, 1], craft: [s => s.tot.craft || 0, 1], claims: [s => s.tot.claims || 0, 1], hatch: [s => s.tot.hatch || 0, 1],
  stage: [s => s.best, 0], chestLv: [s => s.chestLv, 0], tower: [s => s.tower || 0, 0], cls: [s => s.cls && s.cls !== 'novice' ? 1 : 0, 0]
};
const JT = (d, v, n, t) => ({ id: d + v, d, v, n, t });
const JTASKS = [
  JT(1, 'kills', 100, 'Defeat 100 monsters'), JT(1, 'chests', 20, 'Open 20 gear chests'), JT(1, 'stage', 5, 'Reach stage 5'), JT(1, 'skills', 3, 'Open 3 skill chests'),
  JT(2, 'kills', 400, 'Defeat 400 monsters'), JT(2, 'chests', 60, 'Open 60 gear chests'), JT(2, 'stage', 10, 'Reach stage 10'), JT(2, 'spins', 1, 'Spin the event wheel'),
  JT(3, 'chestLv', 3, 'Upgrade your chest to level 3'), JT(3, 'stage', 15, 'Reach stage 15'), JT(3, 'hatch', 1, 'Hatch an egg'), JT(3, 'daily', 1, 'Claim a daily goal'),
  JT(4, 'stage', 20, 'Reach stage 20'), JT(4, 'tower', 1, 'Clear tower floor 1'), JT(4, 'dun', 1, 'Win a dungeon'), JT(4, 'kills', 1500, 'Defeat 1,500 monsters'),
  JT(5, 'cls', 1, 'Choose a class'), JT(5, 'stage', 25, 'Reach stage 25'), JT(5, 'enh', 3, 'Enhance gear 3 times'), JT(5, 'chests', 200, 'Open 200 gear chests'),
  JT(6, 'stage', 30, 'Reach stage 30'), JT(6, 'dun', 4, 'Win 4 dungeons'), JT(6, 'reroll', 1, 'Reroll a piece of gear'), JT(6, 'claims', 3, 'Claim 3 season pass rewards'),
  JT(7, 'stage', 40, 'Reach stage 40'), JT(7, 'tower', 10, 'Clear tower floor 10'), JT(7, 'craft', 1, 'Craft a set piece'), JT(7, 'kills', 5000, 'Defeat 5,000 monsters')
];
const JMILES = [
  { p: 20, r: { tix: 3 } }, { p: 40, r: { eggs: 3 } }, { p: 60, r: { sChests: 10 } }, { p: 80, r: { embers: 150 } },
  { p: 100, r: { tix: 5, ce: 100 } }, { p: 120, r: { eggs: 5, snacks: 30 } }, { p: 140, r: { cos: ['aura', 'dawn'], item: 5 } }
];
const jbase = s => { const o = {}; for (const k in JV) if (JV[k][1]) o[k] = JV[k][0](s); return o; };
const jday = (s, now) => s.jour ? dayNum(now) - s.jour.day0 + 1 : 0;
const jprog = (s, t) => { const [f, rel] = JV[t.v]; return Math.max(0, f(s) - (rel ? (s.jour.base[t.v] || 0) : 0)); };
const jdone = (s, t, now) => !!s.jour && t.d <= jday(s, now) && jprog(s, t) >= t.n;
const jpts = (s, now) => JTASKS.filter(t => jdone(s, t, now)).length * K.jourPts;
const jourOpen = (s, now) => !!s.jour && s.jour.mi.length < JMILES.length && jday(s, now) <= K.jourDays;
const CALCYC = [{ gold: 30 }, { sChests: 4 }, { embers: 40 }, { eggs: 1 }, { dust: 20 }, { tix: 1 }];
const CAL = Array.from({ length: 28 }, (_, i) => ({ 6: { tix: 5, eggs: 3 }, 13: { ce: 150, embers: 150 }, 20: { tix: 8, sChests: 15 }, 27: { ce: 300, tix: 10, eggs: 5 } }[i] || CALCYC[i % 6]));
const cgCost = s => Math.round(K.cgCost * Math.pow(K.cgGrow, s.cgBought || 0));
const ceBossGain = (n, chapter) => Math.round((chapter ? K.ceChapter : K.ceBoss) + Math.floor((n - 1) / 10) * K.cePerZone * (chapter ? 2 : 1));
const ceEliteGain = n => Math.round(K.ceElite + Math.floor((n - 1) / 10) * K.cePerZone / 2);
const COST = { aura: () => K.auraCost, outfit: () => K.outfitCost, skin: () => K.skinCost, hskin: () => K.hskinCost };
const cosCost = (type, id) => sale(type + ':' + (type === 'skin' ? id.split('.')[1] : id), COST[type]());
const dealCost = d => sale('deal:' + d.id, d.c);
const TMODS = [
  { id: 'swift', n: 'Swift', d: 'Attacks 40% faster' },
  { id: 'armored', n: 'Armored', d: 'Blocks 30% of damage' },
  { id: 'giant', n: 'Giant', d: '60% more HP, hits 20% harder' },
  { id: 'regen', n: 'Regenerating', d: 'Heals 1.5% of its HP every second' }
];
const exOk = (s, type, id) => { const L = { aura: AURAS, outfit: OUTFITS, skin: SKINS, hskin: HSKINS }[type], o = L && L.find(x => x.id === (type === 'skin' ? id.split('.')[1] : id)); return !!o && !o.ex; };
const runeOn = (s, sk) => { const id = s.runeEq && s.runeEq[sk]; return id && SD.RUNES[id] && s.runes && s.runes[id] ? id : null; };
const loadIds = s => s.load ? [s.load.basic, s.load.core, ...s.load.flex].filter(Boolean) : [];
function resonance(s) {
  const n = {};
  for (const sk of loadIds(s)) { const id = runeOn(s, sk); if (id) n[SD.RUNES[id].el] = (n[SD.RUNES[id].el] || 0) + 1; }
  return n;
}
const resTier = c => c >= 4 ? 2 : c >= 2 ? 1 : 0;
const towerN = f => {
  const mid = K.towerBase + Math.round(Math.min(f, K.towerMid) * K.towerStep);
  if (f <= K.towerMid) return mid;
  if (f > K.towerTop) return CLIMB;
  return Math.round(mid + (f - K.towerMid) * (K.towerTopN - mid) / Math.max(1, K.towerTop - K.towerMid));
};
const towerCurve = (cv, g) => f => {
  if (f <= K.towerMid) return cv(towerN(f));
  const a = cv(towerN(K.towerMid)), b = cv(K.towerTopN), u = Math.min(1, (f - K.towerMid) / Math.max(1, K.towerTop - K.towerMid));
  return a * Math.pow(b / a, u) * Math.pow(g(), Math.max(0, f - K.towerTop));
};
const towerHpB = towerCurve(s => mhp(s), () => K.towerGrow), towerAtkB = towerCurve(s => matk(s), () => K.towerAtkGrow);
const towerHpM = f => towerHpB(f) / mhp(towerN(f)), towerAtkM = f => towerAtkB(f) / matk(towerN(f));
const radFloor = f => f >= K.radFrom && (f - K.radFrom) % K.radEvery === 0;
const RSLOT = ['weapon', 'armor', 'helmet', 'amulet', 'gloves', 'ring', 'boots', 'belt'];
const ord = n => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
const RPV = {
  paladin: { weapon: [860, 0], gloves: [160, 0], amulet: [2150, 0], ring: [25, 0], helmet: [18, 0], armor: [1340, 0], boots: [33, 0], belt: [23, 20] },
  berserker: { weapon: [55, 0], gloves: [810, 0], amulet: [55, 6], ring: [115, 0], helmet: [4, 0], armor: [290, 0], boots: [40, 0], belt: [16, 0] },
  sharpshooter: { weapon: [175, 0], gloves: [220, 0], amulet: [510, 4], ring: [18, 0], helmet: [100, 0], armor: [12, 0], boots: [100, 0], belt: [95, 0] },
  warden: { weapon: [590, 0], gloves: [590, 1.5], amulet: [195, 0], ring: [120, 0], helmet: [16, 0], armor: [1940, 0], boots: [70, 0], belt: [70, 0] },
  pyromancer: { weapon: [460, 0], gloves: [165, 0], amulet: [830, 0], ring: [65, 0], helmet: [920, 0], armor: [1100, 0], boots: [50, 0], belt: [33, 400] },
  stormcaller: { weapon: [900, 0], gloves: [50, 0], amulet: [65, 0], ring: [30, 0], helmet: [20, 0], armor: [3990, 0], boots: [36, 0], belt: [20, 0] },
  moonfang: { weapon: [130, 0], gloves: [540, 0], amulet: [39, 5], ring: [95, 0], helmet: [26, 0], armor: [540, 0], boots: [20, 0], belt: [19, 0] },
  grovecaller: { weapon: [1800, 2], gloves: [1200, 1.5], amulet: [75, 0], ring: [280, 0], helmet: [27, 5], armor: [3000, 0], boots: [33, 0], belt: [320, 0] },
  hellknight: { weapon: [900, 0], gloves: [260, 0], amulet: [6, 0], ring: [100, 0], helmet: [35, 0], armor: [2, 2500], boots: [45, 0], belt: [20, 0] },
  necromancer: { weapon: [1600, 15], gloves: [1600, 2], amulet: [100, 0], ring: [200, 0], helmet: [30, 0], armor: [3000, 15], boots: [12, 0], belt: [20, 3] }
};
const ward = () => `Every ${K.radWardT}s, gain a shield worth ${K.radWard}% of max HP`, live = `Once per fight, survive a killing blow and heal ${K.radUndy}% HP`;
const CPOW = {
  paladin: {
    weapon: { n: 'Sunsteel Edge', d: v => `Basic attacks leave a holy Burn (${v[0]}% ATK)` },
    gloves: { n: 'Aegis Oath', d: v => `Your Core skill raises a Shield worth ${v[0]}% of max HP` },
    amulet: { n: 'Dawnfall', d: v => `Casting a skill calls a pillar of sunlight on every foe for ${v[0]}% ATK` },
    ring: { n: 'Solar Brand', d: v => `+${v[0]}% damage to Burning foes` },
    helmet: { n: 'Sunhelm', d: v => `${ward()}. +${v[0]}% damage while Shielded` },
    armor: { n: 'Sunplate', d: v => `When hit while Shielded, Burn the attacker (${v[0]}% ATK)` },
    boots: { n: 'Pilgrim Steps', d: v => `+${v[0]}% attack speed while Shielded` },
    belt: { n: 'Undying Light', d: v => `+${v[0]}% damage above ${K.radHighAt}% HP. ${live}, and gain a Shield worth ${v[1]}% of max HP` }
  },
  berserker: {
    weapon: { n: 'Bloodletter', d: v => `Basic attacks open a Bleed (${v[0]}% ATK)` },
    gloves: { n: 'Skullbreaker', d: v => `Your Core skill Ruptures its target's Bleeds at ${v[0]}%` },
    amulet: { n: 'Red Mist', d: v => `Casting a skill gives +${v[0]}% ATK for ${v[1]}s` },
    ring: { n: 'Hemorrhage', d: v => `Bleeds deal +${v[0]}% damage` },
    helmet: { n: 'Battle Trance', d: v => `${ward()}. +${v[0]}% damage per Fury stack` },
    armor: { n: 'Spite', d: v => `When hit, gain a Fury stack and strike back for ${v[0]}% ATK` },
    boots: { n: 'Unchained', d: v => `+${v[0]}% attack speed at full Fury` },
    belt: { n: 'Deathwish', d: v => `+${v[0]}% damage, doubled below ${K.radHighAt}% HP. ${live}` }
  },
  sharpshooter: {
    weapon: { n: 'Twin Nock', d: v => `Basic attacks fire a second arrow for ${v[0]}% ATK, seeking Marked foes` },
    gloves: { n: 'Pinning Shot', d: v => `Your Core skill Marks its target and gets +${v[0]}% crit damage` },
    amulet: { n: 'Starfall', d: v => `Casting a skill fires ${v[1]} arrows for ${v[0]}% ATK that always crit, seeking Marked foes` },
    ring: { n: "Hunter's Focus", d: v => `Marked foes take +${v[0]}% damage` },
    helmet: { n: 'Eagle Eye', d: v => `${ward()}. +${v[0]}% crit damage` },
    armor: { n: 'Riposte', d: v => `When hit, your next ${v[0]} hits always crit` },
    boots: { n: 'Swiftstring', d: v => `Every ${K.radHasteEvery}s, +${v[0]}% attack speed for ${K.radHasteT}s` },
    belt: { n: 'Steady Hand', d: v => `+${v[0]}% crit damage above ${K.radHighAt}% HP. ${live}` }
  },
  warden: {
    weapon: { n: 'Venom Tip', d: v => `Basic attacks add a Poison (${v[0]}% ATK)` },
    gloves: { n: 'Snare', d: v => `Your Core skill Roots its target for ${v[1]}s and Poisons it (${v[0]}% ATK)` },
    amulet: { n: 'Pack Leader', d: v => `Summons deal +${v[0]}% damage` },
    ring: { n: 'Nightshade', d: v => `Poisons deal +${v[0]}% damage` },
    helmet: { n: 'Barkhelm', d: v => `${ward()}. +${v[0]}% damage while Shielded` },
    armor: { n: 'Thornhide', d: v => `When hit, Poison the attacker (${v[0]}% ATK)` },
    boots: { n: 'Trailblazer', d: v => `+${v[0]}% attack speed while a summon is out` },
    belt: { n: 'Deep Roots', d: v => `+${v[0]}% damage to Rooted foes. ${live}` }
  },
  pyromancer: {
    weapon: { n: 'Kindling', d: v => `Basic attacks add a Burn (${v[0]}% ATK)` },
    gloves: { n: 'Flashpoint', d: v => `Your Core skill Detonates its target's Burns at ${v[0]}%` },
    amulet: { n: 'Phoenix Heart', d: v => `Casting a skill puts 2 Burns (${v[0]}% ATK each) on every foe` },
    ring: { n: 'Inferno', d: v => `Burns deal +${v[0]}% damage` },
    helmet: { n: 'Heat Shield', d: v => `${ward()}. Each shield sends 2 Burns (${v[0]}% ATK each) into every foe` },
    armor: { n: 'Cinder Skin', d: v => `When hit, Burn the attacker (${v[0]}% ATK)` },
    boots: { n: 'Firewalk', d: v => `+${v[0]}% attack speed while a foe is Burning. Every 3s, Burns spread to a nearby foe` },
    belt: { n: 'Rebirth', d: v => `+${v[0]}% damage above ${K.radHighAt}% HP. ${live}, erupting for ${v[1]}% ATK on every foe` }
  },
  stormcaller: {
    weapon: { n: 'Static Edge', d: v => `Basic attacks add a Shock and arc for ${v[0]}% ATK` },
    gloves: { n: 'Conduit', d: v => `Your Core skill gives ${v[0]} mana back` },
    amulet: { n: 'Thunderhead', d: v => `Skills you cast deal +${v[0]}% damage` },
    ring: { n: 'Overcharge', d: v => `+${v[0]}% damage to Shocked foes` },
    helmet: { n: 'Storm Shield', d: v => `${ward()}. +${v[0]}% damage while Shielded, and attackers get Shocked` },
    armor: { n: 'Lightning Rod', d: v => `When hit, lightning strikes back for ${v[0]}% ATK and Shocks` },
    boots: { n: 'Tailwind', d: v => `Skill cooldowns are ${v[0]}% shorter, even past the cap` },
    belt: { n: 'Eye of Calm', d: v => `+${v[0]}% damage above ${K.radHighAt}% HP. ${live}, and Overload the field` }
  },
  moonfang: {
    weapon: { n: 'Moonclaws', d: v => `Basic attacks open a Bleed in Bear form, or a Poison in Bloom (${v[0]}% ATK)` },
    gloves: { n: 'Lunar Rupture', d: v => `Your Core skill Ruptures its target's Bleeds at ${v[0]}%` },
    amulet: { n: 'Wolfmoon', d: v => `Shifting form or casting a skill gives +${v[0]}% attack speed for ${v[1]}s` },
    ring: { n: 'Crimson Moon', d: v => `Bleeds deal +${v[0]}% damage` },
    helmet: { n: 'Thick Hide', d: v => `${ward()}. +${v[0]}% damage in Bear form` },
    armor: { n: 'Feral Retort', d: v => `When hit in Bear form, gain a Frenzy stack and claw back for ${v[0]}% ATK` },
    boots: { n: 'Moonrush', d: v => `+${v[0]}% attack speed per Frenzy stack` },
    belt: { n: 'Undying Beast', d: v => `+${v[0]}% damage above ${K.radHighAt}% HP. ${live}, and roar into Bear form` }
  },
  grovecaller: {
    weapon: { n: 'Seedling', d: v => `Basic attacks add a Poison (${v[0]}% ATK) and grow Sap worth ${v[1]}% of max HP` },
    gloves: { n: 'Rootsnap', d: v => `Your Core skill Roots its target for ${v[1]}s and adds 2 Poisons (${v[0]}% ATK each)` },
    amulet: { n: 'Ancient Call', d: v => `Summons deal +${v[0]}% damage` },
    ring: { n: 'Amber Heart', d: v => `Sap bursts deal +${v[0]}% damage` },
    helmet: { n: 'Barkward', d: v => `${ward()}. +${v[0]}% damage while Shielded, and each shield grows Sap worth ${v[1]}% of max HP` },
    armor: { n: 'Bramblehide', d: v => `When hit, Root the attacker and Poison it (${v[0]}% ATK)` },
    boots: { n: 'Overgrowth', d: v => `+${v[0]}% damage to Rooted foes` },
    belt: { n: 'Evergreen', d: v => `+${v[0]}% Sap gained. ${live}` }
  },
  hellknight: {
    weapon: { n: 'Hellbrand', d: v => `Basic attacks add 1 more Corruption and a Burn (${v[0]}% ATK)` },
    gloves: { n: 'Doomgrip', d: v => `Your Core skill Erupts its target's Corruption at ${v[0]}%` },
    amulet: { n: 'Gate Key', d: v => `Using an Ultimate gives every enemy ${v[0]} Corruption` },
    ring: { n: 'Black Ember', d: v => `Eruptions deal +${v[0]}% damage` },
    helmet: { n: 'Dread Visor', d: v => `${ward()}. +${v[0]}% damage to enemies with 5 or more Corruption` },
    armor: { n: 'Hellplate', d: v => `When hit, give the attacker ${v[0]} Corruption and burn it (${v[1]}% ATK)` },
    boots: { n: 'Ashen Stride', d: v => `+${v[0]}% attack speed while any enemy has 5 or more Corruption` },
    belt: { n: 'Unholy Will', d: v => `+${v[0]}% damage above ${K.radHighAt}% HP. ${live}, and every Corrupted enemy Erupts` }
  },
  necromancer: {
    weapon: { n: 'Gravetouch', d: v => `Basic attacks add a Poison (${v[0]}% ATK) and have a ${v[1]}% chance to raise a thrall` },
    gloves: { n: 'Bone Offering', d: v => `Your Core skill raises ${v[1]} thrall and adds 2 Poisons (${v[0]}% ATK each) to its target` },
    amulet: { n: 'Gravecaller', d: v => `Thralls and summons deal +${v[0]}% damage` },
    ring: { n: 'Soul Furnace', d: v => `Sacrificed thralls explode for +${v[0]}% damage` },
    helmet: { n: 'Deathmask', d: v => `${ward()}. +${v[0]}% damage while Shielded, and each shield raises a thrall` },
    armor: { n: 'Bonewall', d: v => `When hit, Poison the attacker (${v[0]}% ATK), with a ${v[1]}% chance to raise a thrall` },
    boots: { n: 'Death March', d: v => `+${v[0]}% attack speed for each thrall you have` },
    belt: { n: 'Undying Servant', d: v => `+${v[0]}% damage above ${K.radHighAt}% HP. ${live}, and ${v[1]} thralls rise to guard you` }
  }
};
const radCls = s => s && CPOW[s.adv] && ADV[s.adv] && ADV[s.adv].of === s.cls ? s.adv : null;
const powOf = (s, sl) => { const c = radCls(s); return c ? { n: CPOW[c][sl].n, d: () => CPOW[c][sl].d(RPV[c][sl]) } : RPOW[sl]; };
const RPOW = {
  weapon: { n: 'Echo', d: () => `Every ${ord(K.radEcho)} basic attack strikes again for ${K.radEchoP}% damage` },
  helmet: { n: 'Halo', d: () => `Every ${K.radWardT}s, gain a shield worth ${K.radWard}% of max HP. +${K.radHalo}% damage while it holds` },
  armor: { n: 'Thornlight', d: () => `When hit, strike back for ${K.radThorns}% ATK and deal +${K.radThornP}% damage for ${K.radThornT}s` },
  gloves: { n: 'Judgement', d: () => `+${K.radExec}% damage to foes under ${K.radExecAt}% HP` },
  boots: { n: 'Swiftlight', d: () => `Every ${K.radHasteEvery}s, +${K.radHaste}% attack speed for ${K.radHasteT}s` },
  belt: { n: 'Undying', d: () => `+${K.radHigh}% damage above ${K.radHighAt}% HP. Once per fight, survive a killing blow and heal ${K.radUndy}% HP` },
  ring: { n: 'Surge', d: () => `Core skills deal +${K.radCore}% damage` },
  amulet: { n: 'Nova', d: () => `Every ${K.radNovaT}s, a burst of light hits every foe for ${K.radNova}% ATK. Hit foes take +${K.radNovaP}% damage for ${K.radNovaMark}s` }
};
const towerBoss = f => f % 5 === 0;
const towerMod = f => towerBoss(f) ? null : TMODS[(f * 7 + 3) % TMODS.length];
const towerFoe = f => { const z = f > K.towerTop ? ZONES[Math.floor((f - K.towerTop - 1) / 5) % CZ] : ZONES[clamp(Math.floor((towerN(f) - 1) / 10), 0, CZ - 1)]; if (towerBoss(f)) return { k: z.boss, name: z.bossName }; const k = z.mons[(f * 3 + 1) % z.mons.length]; return { k, name: MON[k].n }; };
const towerReward = (f, best = 0) => ({ gold: Math.round(g(Math.max(towerN(f), best)) * K.towerGold * (towerBoss(f) ? 2 : 1)), sChests: K.towerSChests * (towerBoss(f) ? 2 : 1), eggs: towerBoss(f) ? K.towerEggs : 0 });
const HZONES = [
  { n: 'The Dimming Wood', bg: 'dimwood', mons: ['glimmerbat', 'frostimp', 'gloomslime', 'mudhulk', 'bogwitch'], boss: 'thornshade', bossName: 'The Thornshade', c: '#9d6bff' },
  { n: 'The Drowned Hollow', bg: 'drowned', mons: ['reefdart', 'inkling', 'bloomjelly', 'coralcrab', 'pearlsage'], boss: 'mournjaw', bossName: 'Mournjaw, the Drowned Bell', c: '#5ae0c8' },
  { n: 'The Mirror Vault', bg: 'mirror', mons: ['glintfox', 'prismoth', 'geodling', 'shardshell', 'lumidryad'], boss: 'glasswidow', bossName: 'The Glass Widow', c: '#c8a8ff' },
  { n: 'The Hushed Choir', bg: 'choir', mons: ['bonepup', 'wraithling', 'ectoslime', 'tombknight', 'candlewraith'], boss: 'cantor', bossName: 'The Hushed Cantor', c: '#eae0ff' },
  { n: 'The Hollow Heart', bg: 'heart', mons: ['voidling', 'gazer', 'nebuslime', 'starmite', 'astralmage'], boss: 'hollowmother', bossName: 'The Hollow Mother', c: '#d04aff' }
];
const HAFX = [
  { id: 'swift', n: 'Swift', d: () => `Acts ${K.holSwift}% faster` },
  { id: 'armored', n: 'Armored', d: () => `Takes ${K.holArmor}% less damage` },
  { id: 'giant', n: 'Giant', d: () => `${Math.round((K.holGiantHp - 1) * 100)}% more HP, hits ${Math.round((K.holGiantAtk - 1) * 100)}% harder` },
  { id: 'regen', n: 'Regenerating', d: () => `Heals ${K.holRegen}% of its HP every second` },
  { id: 'vamp', n: 'Vampiric', d: () => `Heals for ${K.holVamp}% of the damage it deals` },
  { id: 'brand', n: 'Burning', d: () => 'Its hits set you on fire' },
  { id: 'warded', n: 'Warded', d: () => `Starts behind a shield worth ${K.holWard}% of its HP` },
  { id: 'summoner', n: 'Summoner', d: () => `Calls two shades every ${K.holSumEvery}s` },
  { id: 'blight', n: 'Blighting', d: () => `Your healing is ${K.holBlight}% weaker` },
  { id: 'wrath', n: 'Wrathful', d: () => 'Enrages at half HP' },
  { id: 'undying', n: 'Undying', d: () => `Rises once with ${K.holUndy}% HP` },
  { id: 'void', n: 'Voidtouched', d: () => `Every ${K.holVoidEvery}s a void blast hits you hard` }
];
const HTIER = [
  { n: 'Dim', at: 1, m: 1, subs: 1, w: 50, c: '#9a9ab8' }, { n: 'Shaded', at: 6, m: 1.35, subs: 2, w: 30, c: '#6fb0ff' }, { n: 'Umbral', at: 20, m: 1.8, subs: 2, w: 20, c: '#9d6bff' },
  { n: 'Hollow Set', at: 40, m: 2.4, subs: 3, w: 12, c: '#d04aff' }, { n: 'Ancient Set', at: 80, m: 3.2, subs: 3, w: 8, c: '#ff5a9a' }, { n: 'Primal Set', at: 140, m: 4.2, subs: 4, w: 5, c: '#ffe066' }
];
const HMAIN = { weapon: ['atkP', 5], helmet: ['hpP', 5], armor: ['hpP', 7], gloves: ['critDmg', 8], boots: ['aspd', 2.5], belt: ['dr', 1.5], ring: ['crit', 1.5], amulet: ['boss', 5] };
const HSUBS = { atkP: [1.5, 3], hpP: [1.5, 3], crit: [.6, 1.4], critDmg: [3, 6], aspd: [1, 2], boss: [2, 4], cdr: [.4, 1], dr: [.4, 1], life: [.3, .7], dotP: [3, 6], sumDmg: [3, 6], burnP: [4, 8], bleedP: [4, 8], poisonP: [4, 8], shockP: [4, 8], corrP: [4, 8], shieldP: [4, 8] };
const HSETS = {
  ironshade: { n: 'Ironshade', cls: 'warrior', b2: { atkP: 8, hpP: 8 }, b4: { dr: 5, life: 2 } },
  nightquill: { n: 'Nightquill', cls: 'archer', b2: { crit: 4, critDmg: 15 }, b4: { aspd: 8, atkP: 8 } },
  duskweave: { n: 'Duskweave', cls: 'mage', b2: { atkP: 8, cdr: 3 }, b4: { dotP: 15, coreDmg: 20 } },
  gravebloom: { n: 'Gravebloom', cls: 'druid', b2: { hpP: 10, regen: .3 }, b4: { sumDmg: 20, dotP: 15 } },
  veil: { n: 'Veil of Dusk', b2: { hpP: 12 }, b4: { dr: 6, regen: .3 } },
  eclipse: { n: 'Eclipse', b2: { critDmg: 20 }, b4: { crit: 5, atkP: 6 } },
  gloom: { n: 'Gloomcrown', b2: { boss: 10 }, b4: { boss: 15, atkP: 6 } }
};
const HCLS = { warrior: 'ironshade', archer: 'nightquill', mage: 'duskweave', druid: 'gravebloom' };
const HPOW = {
  paladin: { t: 8, v: 12, k: { shieldP: 25 }, d: P => `gain a Shield worth ${P.v}% of max HP` },
  berserker: { t: 6, v: 6, v2: 150, k: { bleedP: 30 }, d: P => `gain 3 Fury stacks (+${P.v}% attack speed each) and Bleed every foe for ${P.v2}% ATK` },
  hellknight: { t: 6, v: 3, k: { corrP: 30 }, d: P => `put ${P.v} Corruption on every foe` },
  sharpshooter: { t: 6, v: 250, k: { critDmg: 30 }, d: P => `Mark every foe and hit each for ${P.v}% ATK` },
  warden: { t: 6, v: 200, k: { sumDmg: 25, poisonP: 25 }, d: P => `Poison every foe twice for ${P.v}% ATK` },
  pyromancer: { t: 6, v: 200, k: { burnP: 30 }, d: P => `Burn every foe twice for ${P.v}% ATK` },
  stormcaller: { t: 6, v: 2, k: { shockP: 30 }, d: P => `Shock every foe ${P.v} times` },
  moonfang: { t: 6, v: 200, k: { bleedP: 30, formP: 5 }, d: P => `Bleed every foe twice for ${P.v}% ATK` },
  grovecaller: { t: 8, v: 1.5, v2: 150, k: { sapP: 30 }, d: P => `Root every foe for ${P.v}s and Poison them for ${P.v2}% ATK` },
  necromancer: { t: 10, v: 2, k: { sumDmg: 30 }, d: P => `raise ${P.v} thralls` },
  veil: { t: 8, v: 15, k: { regen: .5 }, d: P => `gain a Shield worth ${P.v}% of max HP` },
  eclipse: { t: 6, v: 500, k: { critDmg: 25 }, d: P => `strike the front foe for ${P.v}% ATK, always a crit` },
  gloom: { t: 8, v: 800, k: { boss: 20 }, d: P => `strike the toughest foe for ${P.v}% ATK` }
};
const HPOWK = { shieldP: 'stronger Shields', bleedP: 'Bleed damage', corrP: 'Corruption damage', critDmg: 'crit damage', sumDmg: 'summon damage', poisonP: 'Poison damage', burnP: 'Burn damage', shockP: 'Shock damage', formP: 'form strength', sapP: 'Sap gained', regen: 'max HP regen /s', boss: 'boss damage' };
const hpowDesc = P => `Every ${P.t}s a Hollow Pulse will ${P.d(P)}. Also ${Object.entries(P.k).map(([k, v]) => `+${v}% ${HPOWK[k]}`).join(', ')}.`;
const holOpen = s => (s.best || 0) >= K.holStage;
const holRaw = f => Math.round(K.holBase + f * K.holStep), holN = f => Math.min(K.holCapN, holRaw(f));
const holOver = f => Math.max(0, f - Math.floor((K.holCapN - K.holBase) / K.holStep));
const holHpM = f => Math.pow(K.holGrow, holOver(f)), holAtkM = f => Math.pow(K.holAtkGrow, holOver(f));
const holZone = f => Math.min(HZONES.length - 1, Math.floor((f - 1) / K.holZoneLen));
const holCap = f => HTIER.reduce((c, T, i) => f >= T.at ? i : c, 0);
const holOdds = f => { const cap = holCap(f), w = HTIER.slice(0, cap + 1).map((T, i) => T.w * Math.pow(1 + f / K.holLuck, i)), t = w.reduce((a, b) => a + b); return w.map(x => x / t * 100); };
const holAfxN = f => 1 + (f >= K.holAfx2 ? 1 : 0) + (f >= K.holAfx3 ? 1 : 0);
const holShards = (f, n) => Math.round((K.holShard + f * K.holShardF) * (1 + n * K.holAfxShard / 100));
const holSalvVal = it => Math.round(K.holSalv * Math.pow(it.t + 1, 1.6) * (1 + it.f / 100)) + Math.floor((it.spent || 0) / 2);
const holEnhCost = it => Math.round(K.holEnh * Math.pow(K.holEnhGrow, it.enh) * (1 + it.t * .5));
const holRerollCost = it => K.holReroll * (it.t + 1);
const holMainV = it => +(it.main.v * (1 + it.enh * K.holEnhP / 100)).toFixed(1);
const holSub = (k, t, f) => +(rnd(...HSUBS[k]) * (1 + t * .2) * (1 + f * K.holSubF / 100)).toFixed(1);
function holSubs(t, f, n, skip) {
  const keys = Object.keys(HSUBS).filter(k => !skip.includes(k)), out = [];
  while (out.length < n) { const k = pick(keys); if (!out.some(x => x.k === k)) out.push({ k, v: holSub(k, t, f) }); }
  return out;
}
const HPRE = ['Dim', 'Shaded', 'Umbral'];
function rollHol(s, f, t, slot, set) {
  slot = slot || pick(SLOTS);
  const T = HTIER[t], [mk, mv] = HMAIN[slot];
  if (t >= 3 && !HSETS[set]) set = Math.random() * 100 < K.holOwnSet && HCLS[s.cls] ? HCLS[s.cls] : pick(Object.keys(HSETS));
  if (t < 3) set = null;
  const name = (set ? (t === 4 ? 'Ancient ' : t === 5 ? 'Primal ' : '') + HSETS[set].n : HPRE[t]) + ' ' + pick(NOUN[slot]);
  return { id: s.nid++, hol: 1, slot, t, f, set, name, enh: 0, main: { k: mk, v: +(mv * T.m * (1 + f * K.holMainF / 100) * rnd(.9, 1.1)).toFixed(1) }, subs: holSubs(t, f, T.subs, [mk]) };
}
const holSets = s => { const c = {}; if (s.hol) for (const sl of SLOTS) { const it = s.hol.eq[sl]; if (it && it.set) c[it.set] = (c[it.set] || 0) + 1; } return c; };
function holPow(s, cnt = holSets(s)) {
  const id = Object.keys(cnt).find(x => cnt[x] >= 6); if (!id) return null;
  const S = HSETS[id];
  if (!S.cls) return { id, ...HPOW[id] };
  return S.cls === s.cls && s.adv && ADV[s.adv] && ADV[s.adv].of === s.cls && HPOW[s.adv] ? { id: s.adv, set: id, ...HPOW[s.adv] } : null;
}
function holStats(s) {
  const o = {}, add = (k, v) => { o[k] = (o[k] || 0) + v; };
  if (!s.hol) return o;
  for (const sl of SLOTS) { const it = s.hol.eq[sl]; if (!it) continue; add(it.main.k, holMainV(it)); for (const x of it.subs) add(x.k, x.v); }
  const cnt = holSets(s);
  for (const id in cnt) { const S = HSETS[id]; if (!S) continue; if (cnt[id] >= 2) for (const k in S.b2) add(k, S.b2[k]); if (cnt[id] >= 4) for (const k in S.b4) add(k, S.b4[k]); }
  const p = holPow(s, cnt); if (p) for (const k in p.k) add(k, p.k[k]);
  return o;
}
const ODDS = { start: [72, 21, 5.8, 1.05, .14, .01], end: [24, 32, 25, 13, 5, 1] };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];
const g = s => K.goldBase * Math.pow(K.goldGrow, s - 1);
const xpk = s => K.xpBase * Math.pow(K.xpGrow, s - 1);
function wallExp(s) {
  const z = Math.floor((s - 1) / 10), i = (s - 1) % 10 + 1;
  if (z === 0) return Math.max(0, s - K.wallStage);
  if (z === 1) return Math.max(0, s - K.wallStage);
  return (z * 10 >= K.lateStage ? K.lateWallKeep : K.wallKeep) * wallExp(z * 10) + Math.max(0, i - K.wallFrom);
}
const ramp = s => Math.pow(K.wallGrow, wallExp(s));
const tu = (k, s) => 1 + (K[k] - 1) * Math.min(1, (s - 1) / Math.max(1, K.earlyStages));
const grow = (g, lg, eg, s, hg = eg) => Math.pow(g, Math.min(s, K.lateStage) - 1) * Math.pow(lg, Math.max(0, Math.min(s, K.endStage) - K.lateStage)) * Math.pow(eg, Math.max(0, Math.min(s, K.hellStage) - K.endStage)) * Math.pow(hg, Math.max(0, s - K.hellStage));
const mhp = s => tu('earlyHp', s) * K.monHp * grow(K.monHpGrow, K.lateHpGrow, K.endHpGrow, s, K.hellHpGrow) * ramp(s) * (1 + (K.kwHp - 1) * clamp((s - 10) / 20, 0, 1));
const matk = s => tu('earlyAtk', s) * K.monAtk * grow(K.monAtkGrow, K.lateAtkGrow, K.endAtkGrow, s, K.hellAtkGrow) * Math.pow(ramp(s), K.wallAtkExp);
const itemBase = (k, s) => (k === 'atk' ? K.itemAtk : K.itemHp) * Math.pow(K.itemGrow, s - 1);
const xpNeed = L => Math.round(K.xpNeedBase * Math.pow(K.xpNeedGrow, L - 1));
const chestCost = lv => Math.round(K.chestCost * Math.pow(K.chestCostGrow, lv - 1));
const LIVE = { gold: 1, xp: 1, curse: 1, luck: 1, off: {}, wheel: null };
function setLive(o = {}) { for (const k of ['gold', 'xp', 'curse', 'luck']) LIVE[k] = o[k] > 0 && isFinite(o[k]) ? o[k] : 1; LIVE.off = o.off || {}; LIVE.wheel = o.wheel || null; }
const ceB = v => Math.round(v * LIVE.curse);
const sale = (key, c) => { const o = LIVE.off[key]; return o > 0 ? Math.max(1, Math.round(c * (1 - Math.min(90, o) / 100))) : c; };
function chestOdds(lv) {
  const u = K.chestMax > 1 ? Math.min(1, (lv - 1) / (K.chestMax - 1)) : 1;
  const o = ODDS.start.map((v, i) => v + (ODDS.end[i] - v) * u);
  if (LIVE.luck === 1) return o;
  const tot = o.reduce((a, b) => a + b, 0), w = o.map((v, i) => i >= 2 ? v * LIVE.luck : v), wt = w.reduce((a, b) => a + b, 0);
  return w.map(v => v * tot / wt);
}
const TRAIN = {
  atk: { n: 'Strength', v: 6, base: 25, gr: 1.16, max: 999 },
  hp: { n: 'Toughness', v: 6, base: 25, gr: 1.16, max: 999 },
  crit: { n: 'Precision', v: .5, base: 60, gr: 1.24, max: 40 }
};
const trainDesc = k => `+${+TRAIN[k].v.toFixed(2)}% ${k === 'atk' ? 'ATK' : k === 'hp' ? 'HP' : 'crit chance'}`;
const trainCost = (k, lv) => Math.round(TRAIN[k].base * Math.pow(TRAIN[k].gr, lv));
const CLASS = {
  novice: { n: 'Novice', atk: 1, hp: 1, aspd: 0 },
  warrior: { n: 'Warrior', atk: 1.18, hp: 1.3, aspd: 0, basic: 'hack', core: 'cleave', f: 'A tough frontliner. Bleeds and cleaves, or Shields and stuns.' },
  archer: { n: 'Archer', atk: 1.05, hp: 1, aspd: 15, basic: 'shot', core: 'rain', f: 'Quick and precise. Marks for crits, or Poison that ramps.' },
  mage: { n: 'Mage', atk: 1.2, hp: .9, aspd: 0, basic: 'spark', core: 'chain', f: 'A glass cannon. Shock, Burn and Chill, with huge area damage.' },
  druid: { n: 'Druid', atk: 1.1, hp: 1.15, aspd: 5, basic: 'claw', core: 'shift', f: 'Protector of the Forests. Shifts between a Bear that Bleeds and tanks and a Bloom that poisons, Roots and heals.' }
};
const ADV = {
  paladin: { n: 'Paladin', of: 'warrior', atk: 1.03, hp: 1.12, aspd: 0, k: { dr: 4, regen: .25 }, f: 'A shining shield-bearer who shrugs off blows.' },
  berserker: { n: 'Berserker', of: 'warrior', atk: 1.1, hp: 1.02, aspd: 5, k: { life: 3 }, f: 'A wild axe-swinger who heals by hitting hard.' },
  sharpshooter: { n: 'Sharpshooter', of: 'archer', atk: 1.07, hp: 1, aspd: 5, k: { crit: 4, critDmg: 5 }, f: 'A deadeye who lands crit after crit.' },
  warden: { n: 'Warden', of: 'archer', atk: 1.03, hp: 1.08, aspd: 3, k: { sumDmg: 20, dotP: 15 }, f: 'A forest keeper with fierce animal friends and nasty poisons.' },
  pyromancer: { n: 'Pyromancer', of: 'mage', atk: 1.12, hp: 1, aspd: 0, k: { coreDmg: 25, dotP: 15, burnP: 20 }, f: 'A fire mage whose Core spells scorch everything.' },
  stormcaller: { n: 'Stormcaller', of: 'mage', atk: 1.07, hp: 1.03, aspd: 0, k: { cdr: 5, ultDmg: 20, mana: 8 }, f: 'A storm mage who casts big spells more often.' },
  moonfang: { n: 'Moonfang', of: 'druid', atk: 1.09, hp: 1.05, aspd: 5, k: { bleedP: 15, formP: 5 }, f: 'A moon-touched beast who lives in Bear form, Bleeding everything in reach.' },
  grovecaller: { n: 'Grovecaller', of: 'druid', atk: 1.04, hp: 1.1, aspd: 0, k: { sumDmg: 30, poisonP: 20, sapP: 30 }, f: 'A voice of the old woods. Treants, Roots, and healing that turns into Sap.' },
  hellknight: { n: 'Hell Knight', of: 'warrior', atk: 1.07, hp: 1.08, aspd: 0, k: { corrP: 25, life: 2 }, f: 'A knight who went down into the dark and came back wrong. Corruption builds on every foe until it Erupts in black fire.' },
  necromancer: { n: 'Necromancer', of: 'druid', atk: 1.06, hp: 1.04, aspd: 0, k: { sumDmg: 25, poisonP: 15, raise: 15 }, f: 'A druid who stopped protecting life and started using it. Slain foes rise as thralls, and thralls are made to be spent. Core skills draw him into Wraith form, where blows pass through him, and he and his thralls hit harder.' }
};
const ASC = {
  dawnguard: { n: 'Dawnguard', of: 'paladin', atk: 1.06, hp: 1.15, aspd: 0, k: { dr: 5, regen: .4 }, f: 'A sun-blessed guardian whose light burns foes and mends wounds.' },
  ravager: { n: 'Ravager', of: 'berserker', atk: 1.12, hp: 1.05, aspd: 6, k: { life: 3, critDmg: 15 }, f: 'An unstoppable axe-storm that grows stronger with every swing.' },
  skyhunter: { n: 'Skyhunter', of: 'sharpshooter', atk: 1.1, hp: 1.02, aspd: 8, k: { crit: 5, critDmg: 5 }, f: 'A sky-eyed hunter with a falcon companion and arrows that never miss.' },
  wildheart: { n: 'Wildheart', of: 'warden', atk: 1.06, hp: 1.1, aspd: 4, k: { sumDmg: 25, dotP: 20 }, f: 'One with the wild, leading a spirit pack through clouds of venom.' },
  emberlord: { n: 'Emberlord', of: 'pyromancer', atk: 1.14, hp: 1.02, aspd: 0, k: { coreDmg: 30, dotP: 25, burnP: 25 }, f: 'A master of living flame whose fires leap from foe to foe.' },
  skybreaker: { n: 'Skybreaker', of: 'stormcaller', atk: 1.1, hp: 1.05, aspd: 0, k: { cdr: 6, ultDmg: 25, mana: 10 }, f: 'A storm-crowned sorcerer who breaks the sky open with every spell.' },
  eclipsefang: { n: 'Eclipsefang', of: 'moonfang', atk: 1.12, hp: 1.06, aspd: 6, k: { bleedP: 20, critDmg: 15 }, f: 'A great wolf-bear of the dark moon whose Bleeds swallow the light.' },
  eldergrove: { n: 'Eldergrove', of: 'grovecaller', atk: 1.07, hp: 1.12, aspd: 0, k: { sumDmg: 35, poisonP: 25, sapP: 40 }, f: 'The forest walking. Its roots hold the world and its Sap breaks it.' },
  dreadknight: { n: 'Dreadknight', of: 'hellknight', atk: 1.1, hp: 1.1, aspd: 0, k: { corrP: 30, life: 2.5, dr: 3 }, f: 'Armour of black iron that drinks the light. Every soul it tears open feeds the fire.' },
  lich: { n: 'Lich', of: 'necromancer', atk: 1.09, hp: 1.06, aspd: 0, k: { sumDmg: 30, poisonP: 20, raise: 20 }, f: 'Death given a crown and a pulse of its own. Its life is just another thing to spend.' }
};
const RASC = {
  sunseraph: { n: 'Sunseraph', of: 'dawnguard', atk: 1.12, hp: 1.15, aspd: 0, k: { radDmg: 15, shieldP: 15, burnP: 20 }, f: 'A seraph of the rising sun, winged in light, whose Shield is a weapon.' },
  worldrender: { n: 'Worldrender', of: 'ravager', atk: 1.16, hp: 1.08, aspd: 10, k: { radDmg: 15, life: 3, bleedP: 25 }, f: 'A giant of red ruin. The ground breaks where it walks and every wound bleeds.' },
  astral: { n: 'Astral Hunter', of: 'skyhunter', atk: 1.15, hp: 1.06, aspd: 10, k: { radDmg: 15, critDmg: 25, markAmp: 5 }, f: 'A hunter among the stars, with a falcon of starlight and arrows that fall from heaven.' },
  primeval: { n: 'Primeval', of: 'wildheart', atk: 1.12, hp: 1.12, aspd: 6, k: { radDmg: 15, sumDmg: 30, poisonP: 25 }, f: 'The first spirit of the wild, leading a radiant pack and the Primeval Stag.' },
  phoenixking: { n: 'Phoenix King', of: 'emberlord', atk: 1.18, hp: 1.06, aspd: 0, k: { radDmg: 15, burnP: 30, dotP: 15 }, f: 'Crowned in sun-fire and reborn from its own ashes. Its Burns never go out.' },
  thunderking: { n: 'Thunder King', of: 'skybreaker', atk: 1.15, hp: 1.08, aspd: 0, k: { radDmg: 15, cdr: 6, shockP: 30 }, f: 'The storm given a throne. Lightning answers before it is called.' },
  devourer: { n: 'Moon Devourer', of: 'eclipsefang', atk: 1.16, hp: 1.1, aspd: 8, k: { radDmg: 15, bleedP: 25, formP: 10 }, f: 'A beast that swallowed the moon. Bear and Bloom at once, under a sky that bleeds.' },
  worldtree: { n: 'World Tree', of: 'eldergrove', atk: 1.12, hp: 1.18, aspd: 0, k: { radDmg: 15, sapP: 40, poisonP: 25 }, f: 'The tree at the centre of the world, awake. Its roots reach every enemy at once.' },
  sovereign: { n: 'Abyssal Sovereign', of: 'dreadknight', atk: 1.16, hp: 1.12, aspd: 4, k: { radDmg: 15, corrP: 35, life: 3 }, f: 'The ruler of the pit, crowned in black flame. Everything it touches burns from the inside.' },
  boneemperor: { n: 'Bone Emperor', of: 'lich', atk: 1.14, hp: 1.1, aspd: 0, k: { radDmg: 15, sumDmg: 30, raise: 25 }, f: 'An emperor on a throne of skulls, with a legion that never stays dead for long.' }
};
const ADVK = { radDmg: 'Radiant skill damage', dr: 'less damage taken', regen: 'HP regen /s', life: 'lifesteal', crit: 'crit chance', critDmg: 'crit damage', sumDmg: 'summon damage', dotP: 'damage over time', coreDmg: 'Core damage', cdr: 'faster cooldowns', ultDmg: 'Ultimate damage', mana: 'mana from Basics', bleedP: 'Bleed damage', poisonP: 'Poison damage', formP: 'form strength', sapP: 'Sap gained', shieldP: 'Shield strength', burnP: 'Burn damage', shockP: 'Shock and Overload damage', markAmp: 'damage to Marked enemies', corrP: 'Corruption damage', raise: 'chance for slain foes to rise' };
function advDesc(a) {
  const A = ADV[a], p = [];
  if (A.atk !== 1) p.push(pctTxt(A.atk, 'ATK'));
  if (A.hp !== 1) p.push(pctTxt(A.hp, 'HP'));
  if (A.aspd) p.push(`+${A.aspd}% attack speed`);
  for (const k in A.k) if (A.k[k]) p.push(`+${+A.k[k].toFixed(2)}% ${ADVK[k] || k}`);
  return `${A.f} ${p.join(', ')}.`;
}
const advOf = cls => Object.keys(ADV).filter(a => ADV[a].of === cls);
const ascOf = adv => Object.keys(ASC).find(a => ASC[a].of === adv);
const ascOn = s => s.asc && ASC[s.asc] && s.adv && ASC[s.asc].of === s.adv && ADV[s.adv].of === s.cls ? ASC[s.asc] : null;
const rascOf = asc => Object.keys(RASC).find(a => RASC[a].of === asc);
const rascOn = s => s.rasc && RASC[s.rasc] && ascOn(s) && RASC[s.rasc].of === s.asc ? RASC[s.rasc] : null;
const rascDesc = a => ascDesc(a, RASC);
function ascDesc(a, T = ASC) {
  const A = T[a], p = [];
  if (A.atk !== 1) p.push(pctTxt(A.atk, 'ATK'));
  if (A.hp !== 1) p.push(pctTxt(A.hp, 'HP'));
  if (A.aspd) p.push(`+${A.aspd}% attack speed`);
  for (const k in A.k) if (A.k[k]) p.push(`+${+A.k[k].toFixed(2)}% ${ADVK[k] || k}`);
  return `${A.f} ${p.join(', ')}.`;
}
const className = s => rascOn(s) ? rascOn(s).n : ascOn(s) ? ascOn(s).n : s.adv && ADV[s.adv] ? ADV[s.adv].n : CLASS[s.cls || 'novice'].n;
const pctTxt = (m, what) => { const v = Math.round((m - 1) * 100); return v >= 0 ? `+${v}% ${what}` : `${-v}% less ${what}`; };
function classDesc(c) {
  const C = CLASS[c], a = [];
  if (C.atk !== 1) a.push(pctTxt(C.atk, 'ATK'));
  if (C.hp !== 1) a.push(pctTxt(C.hp, 'HP'));
  if (C.aspd) a.push(`${C.aspd > 0 ? '+' : ''}${C.aspd}% attack speed`);
  return `${C.f}${a.length ? ' ' + a.join(', ') + '.' : ''}`;
}
const TAL = {
  warrior: [
    { id: 'brawn', n: 'Brawn', t: 0, max: 5, k: { atkP: 4 } }, { id: 'hide', n: 'Thick Hide', t: 0, max: 5, k: { hpP: 6 } },
    { id: 'blood', n: 'Bloodletter', t: 1, max: 5, k: { bleedP: 12 } }, { id: 'grit', n: 'Iron Grit', t: 1, max: 5, k: { shieldP: 10, dr: 1 } },
    { id: 'gash', n: 'Open Wounds', t: 2, max: 5, k: { reactP: 10, coreDmg: 4 } }, { id: 'bulw', n: 'Bulwark', t: 2, max: 5, k: { shieldAmp: 4, coreDmg: 4 } },
    { id: 'jugg', n: 'Juggernaut', t: 3, max: 1, k: { boss: 25, hpP: 10 } }],
  archer: [
    { id: 'keen', n: 'Keen Eye', t: 0, max: 5, k: { crit: 1.5 } }, { id: 'feet', n: 'Light Feet', t: 0, max: 5, k: { aspd: 3 } },
    { id: 'hunt', n: 'Hunter', t: 1, max: 5, k: { markAmp: 3, critDmg: 4 } }, { id: 'venom', n: 'Venom', t: 1, max: 5, k: { poisonP: 12 } },
    { id: 'sharp', n: 'Sharpshooter', t: 2, max: 5, k: { critDmg: 12 } }, { id: 'virul', n: 'Virulence', t: 2, max: 5, k: { poisonP: 6, reactP: 8 } },
    { id: 'deadeye', n: 'Deadeye', t: 3, max: 1, k: { crit: 8, ultDmg: 40 } }],
  mage: [
    { id: 'focus', n: 'Focus', t: 0, max: 5, k: { mana: 8 } }, { id: 'might', n: 'Arcane Might', t: 0, max: 5, k: { atkP: 4 } },
    { id: 'kindle', n: 'Kindling', t: 1, max: 5, k: { burnP: 12 } }, { id: 'static', n: 'Static', t: 1, max: 5, k: { shockP: 15 } },
    { id: 'rime', n: 'Deep Frost', t: 2, max: 5, k: { chillP: 12, critDmg: 6 } }, { id: 'quick', n: 'Quickcast', t: 2, max: 5, k: { cdr: 3 } },
    { id: 'arch', n: 'Archmage', t: 3, max: 1, k: { costRed: 20, reactP: 25 } }],
  druid: [
    { id: 'fur', n: 'Thick Fur', t: 0, max: 5, k: { hpP: 6 } }, { id: 'wildg', n: 'Wild Growth', t: 0, max: 5, k: { atkP: 4 } },
    { id: 'mauler', n: 'Mauler', t: 1, max: 5, k: { bleedP: 12 } }, { id: 'thornb', n: 'Thornblood', t: 1, max: 5, k: { poisonP: 12 } },
    { id: 'primal', n: 'Primal Heart', t: 2, max: 5, k: { formP: 5 } }, { id: 'droot', n: 'Deep Roots', t: 2, max: 5, k: { rootT: 10, reactP: 5 } },
    { id: 'heartg', n: 'Heart of the Grove', t: 3, max: 1, k: { formP: 10, hpP: 10 } }],
  paladin: [
    { id: 'radiant', n: 'Radiant Edge', t: 0, max: 3, k: { advDmg: 4, burnP: 6 } }, { id: 'bulwark', n: 'Sacred Shield', t: 0, max: 3, k: { shieldP: 8 } },
    { id: 'lightb', n: 'Lightbearer', t: 0, max: 3, k: { regen: .15, dr: 1 } }, { id: 'dawnw', n: 'Morning Glory', t: 0, max: 3, k: { ultDmg: 10 } }],
  berserker: [
    { id: 'bloodl', n: 'Bloodlust', t: 0, max: 3, k: { advDmg: 4, bleedP: 6 } }, { id: 'thirst', n: 'Thirst', t: 0, max: 3, k: { life: 1.5 } },
    { id: 'wild', n: 'Wild Swings', t: 0, max: 3, k: { aspd: 3, reactP: 5 } }, { id: 'redmist', n: 'Red Mist', t: 0, max: 3, k: { ultDmg: 10 } }],
  sharpshooter: [
    { id: 'steady', n: 'Steady Aim', t: 0, max: 3, k: { advDmg: 4, markAmp: 3 } }, { id: 'hair', n: 'Hair Trigger', t: 0, max: 3, k: { crit: 1.5 } },
    { id: 'pinpt', n: 'Pinpoint', t: 0, max: 3, k: { critDmg: 10 } }, { id: 'quivm', n: 'Quiver Master', t: 0, max: 3, k: { ultDmg: 10 } }],
  warden: [
    { id: 'oldgr', n: 'Old Growth', t: 0, max: 3, k: { advDmg: 4, rootT: 10 } }, { id: 'bark', n: 'Barkskin', t: 0, max: 3, k: { hpP: 4 } },
    { id: 'nettle2', n: 'Nettlebind', t: 0, max: 3, k: { poisonP: 8, reactP: 5 } }, { id: 'pack', n: 'Packleader', t: 0, max: 3, k: { sumDmg: 10, ultDmg: 5 } }],
  pyromancer: [
    { id: 'kindle2', n: 'Firebrand', t: 0, max: 3, k: { advDmg: 4, burnP: 6 } }, { id: 'fanned', n: 'Fanned Flames', t: 0, max: 3, k: { reactP: 10 } },
    { id: 'emberskin', n: 'Ember Skin', t: 0, max: 3, k: { hpP: 4 } }, { id: 'phxh', n: 'Phoenix Heart', t: 0, max: 3, k: { ultDmg: 10 } }],
  stormcaller: [
    { id: 'charged', n: 'Charged', t: 0, max: 3, k: { advDmg: 4, shockP: 8 } }, { id: 'static2', n: 'Overcharge', t: 0, max: 3, k: { reactP: 10 } },
    { id: 'quicken', n: 'Quickening', t: 0, max: 3, k: { cdr: 2 } }, { id: 'thund', n: 'Thunderhead', t: 0, max: 3, k: { ultDmg: 10 } }],
  moonfang: [
    { id: 'lunar', n: 'Lunar Fangs', t: 0, max: 3, k: { advDmg: 4, bleedP: 6 } }, { id: 'frenzy2', n: 'Moon Frenzy', t: 0, max: 3, k: { reactP: 8, aspd: 2 } },
    { id: 'hide2', n: 'Silver Hide', t: 0, max: 3, k: { formP: 4 } }, { id: 'howl', n: 'Red Howl', t: 0, max: 3, k: { ultDmg: 10 } }],
  grovecaller: [
    { id: 'sapw', n: 'Sapwood', t: 0, max: 3, k: { advDmg: 4, sapP: 10 } }, { id: 'thicket', n: 'Thicket', t: 0, max: 3, k: { rootT: 10, reactP: 5 } },
    { id: 'bloomr', n: 'Bloomrest', t: 0, max: 3, k: { hpP: 4, regen: .1 } }, { id: 'elderc', n: 'Elder Call', t: 0, max: 3, k: { ultDmg: 6, sumDmg: 8 } }],
  dawnguard: [
    { id: 'solar', n: 'Solar Flare', t: 0, max: 3, k: { advDmg: 4, burnP: 8 } }, { id: 'undying', n: 'Undying Light', t: 0, max: 3, k: { shieldP: 8, shieldAmp: 3 } },
    { id: 'sanct', n: 'Sanctuary', t: 0, max: 3, k: { dr: 2 } }, { id: 'zenith', n: 'Zenith', t: 0, max: 3, k: { ultDmg: 12 } }],
  ravager: [
    { id: 'carnage', n: 'Carnage', t: 0, max: 3, k: { advDmg: 4, bleedP: 8 } }, { id: 'frenzy', n: 'Butcher', t: 0, max: 3, k: { reactP: 12 } },
    { id: 'hunger', n: 'Endless Hunger', t: 0, max: 3, k: { life: 1.5 } }, { id: 'savage', n: 'Savagery', t: 0, max: 3, k: { ultDmg: 12 } }],
  skyhunter: [
    { id: 'talon', n: 'Talonstrike', t: 0, max: 3, k: { advDmg: 4, markAmp: 4 } }, { id: 'eagle', n: 'Eagle Eye', t: 0, max: 3, k: { critDmg: 12 } },
    { id: 'galew', n: 'Gale Wings', t: 0, max: 3, k: { hpP: 4, aspd: 2 } }, { id: 'starf', n: 'Starfall Aim', t: 0, max: 3, k: { ultDmg: 12 } }],
  wildheart: [
    { id: 'wildb', n: 'Wild Blood', t: 0, max: 3, k: { advDmg: 4, poisonP: 8 } }, { id: 'nettle', n: 'Plaguebloom', t: 0, max: 3, k: { reactP: 12 } },
    { id: 'heartw', n: 'Heartwood', t: 0, max: 3, k: { hpP: 4 } }, { id: 'alpha', n: 'Alpha', t: 0, max: 3, k: { ultDmg: 8, sumDmg: 8 } }],
  emberlord: [
    { id: 'magmah', n: 'Magma Heart', t: 0, max: 3, k: { advDmg: 4, burnP: 8 } }, { id: 'ignite', n: 'Ignition', t: 0, max: 3, k: { reactP: 12 } },
    { id: 'blaze', n: 'Ash Mantle', t: 0, max: 3, k: { hpP: 4 } }, { id: 'sunb', n: 'Sunborn', t: 0, max: 3, k: { ultDmg: 12 } }],
  skybreaker: [
    { id: 'overl', n: 'Overload', t: 0, max: 3, k: { advDmg: 4, shockP: 10 } }, { id: 'conduit', n: 'Conduit', t: 0, max: 3, k: { reactP: 12 } },
    { id: 'galef', n: 'Galeforce', t: 0, max: 3, k: { cdr: 2 } }, { id: 'crownt', n: 'Thunder Crown', t: 0, max: 3, k: { ultDmg: 12 } }],
  eclipsefang: [
    { id: 'umbral', n: 'Umbral Fangs', t: 0, max: 3, k: { advDmg: 4, bleedP: 8 } }, { id: 'devour', n: 'Devour', t: 0, max: 3, k: { reactP: 12 } },
    { id: 'nightp', n: 'Night Pelt', t: 0, max: 3, k: { formP: 4, dr: 1 } }, { id: 'blackm', n: 'Black Moon', t: 0, max: 3, k: { ultDmg: 12 } }],
  eldergrove: [
    { id: 'amber', n: 'Amber Veins', t: 0, max: 3, k: { advDmg: 4, sapP: 12 } }, { id: 'worldv', n: 'World Vines', t: 0, max: 3, k: { reactP: 8, rootT: 8 } },
    { id: 'ringb', n: 'Ringbark', t: 0, max: 3, k: { hpP: 4, shieldP: 6 } }, { id: 'eldst', n: 'Elder Storm', t: 0, max: 3, k: { ultDmg: 12 } }],
  sunseraph: [
    { id: 'rs_sun', n: 'Seraph Light', t: 0, max: 3, k: { radDmg: 8, burnP: 8 } }, { id: 'rs_aegis', n: 'Sunwrought Aegis', t: 0, max: 3, k: { shieldP: 10, shieldAmp: 4 } },
    { id: 'rs_wing', n: 'Wings of Dawn', t: 0, max: 3, k: { hpP: 5, dr: 1.5 } }, { id: 'rs_choir', n: 'Heavenly Choir', t: 0, max: 3, k: { ultDmg: 15 } }],
  worldrender: [
    { id: 'rw_ruin', n: 'Ruin', t: 0, max: 3, k: { radDmg: 8, bleedP: 8 } }, { id: 'rw_quake', n: 'Fault Line', t: 0, max: 3, k: { reactP: 15 } },
    { id: 'rw_titan', n: 'Titan Blood', t: 0, max: 3, k: { life: 1.5, hpP: 4 } }, { id: 'rw_god', n: 'Godslayer', t: 0, max: 3, k: { ultDmg: 15 } }],
  astral: [
    { id: 'ra_star', n: 'Starlit Aim', t: 0, max: 3, k: { radDmg: 8, markAmp: 4 } }, { id: 'ra_nova', n: 'Nova Tips', t: 0, max: 3, k: { critDmg: 15 } },
    { id: 'ra_drift', n: 'Stardrift', t: 0, max: 3, k: { hpP: 5, aspd: 3 } }, { id: 'ra_heaven', n: 'Heavenfall', t: 0, max: 3, k: { ultDmg: 15 } }],
  primeval: [
    { id: 'rp_first', n: 'First Blood', t: 0, max: 3, k: { radDmg: 8, poisonP: 8 } }, { id: 'rp_pack', n: 'The Pack', t: 0, max: 3, k: { sumDmg: 12, reactP: 6 } },
    { id: 'rp_oak', n: 'Old Oak Hide', t: 0, max: 3, k: { hpP: 6 } }, { id: 'rp_stag', n: 'Antler Crown', t: 0, max: 3, k: { ultDmg: 15 } }],
  phoenixking: [
    { id: 'rk_sun', n: 'Sunheart', t: 0, max: 3, k: { radDmg: 8, burnP: 8 } }, { id: 'rk_nova', n: 'Starfire', t: 0, max: 3, k: { reactP: 15 } },
    { id: 'rk_ash', n: 'From the Ashes', t: 0, max: 3, k: { hpP: 5, regen: .1 } }, { id: 'rk_wing', n: 'Phoenix Wings', t: 0, max: 3, k: { ultDmg: 15 } }],
  thunderking: [
    { id: 'rt_throne', n: 'Storm Throne', t: 0, max: 3, k: { radDmg: 8, shockP: 10 } }, { id: 'rt_static', n: 'Static Field', t: 0, max: 3, k: { reactP: 15 } },
    { id: 'rt_eye', n: 'Eye of Heaven', t: 0, max: 3, k: { cdr: 2.5 } }, { id: 'rt_wrath', n: 'Divine Wrath', t: 0, max: 3, k: { ultDmg: 15 } }],
  devourer: [
    { id: 'rd_maw', n: 'Moonmaw', t: 0, max: 3, k: { radDmg: 8, bleedP: 8 } }, { id: 'rd_hunger', n: 'Lunar Hunger', t: 0, max: 3, k: { reactP: 15 } },
    { id: 'rd_hide', n: 'Starless Hide', t: 0, max: 3, k: { formP: 5, dr: 1.5 } }, { id: 'rd_fall', n: 'Falling Moon', t: 0, max: 3, k: { ultDmg: 15 } }],
  worldtree: [
    { id: 'rg_root', n: 'Deepest Root', t: 0, max: 3, k: { radDmg: 8, sapP: 15 } }, { id: 'rg_bind', n: 'World Binding', t: 0, max: 3, k: { rootT: 12, reactP: 8 } },
    { id: 'rg_ring', n: 'Thousand Rings', t: 0, max: 3, k: { hpP: 5, shieldP: 8 } }, { id: 'rg_crown', n: 'Crown of Leaves', t: 0, max: 3, k: { ultDmg: 15 } }],
  hellknight: [
    { id: 'brimst', n: 'Brimstone', t: 0, max: 3, k: { advDmg: 4, corrP: 10 } }, { id: 'blackoath', n: 'Black Oath', t: 0, max: 3, k: { life: 1, hpP: 3 } },
    { id: 'rot', n: 'Spreading Rot', t: 0, max: 3, k: { reactP: 10 } }, { id: 'doomb', n: 'Doombringer', t: 0, max: 3, k: { ultDmg: 6, coreDmg: 4 } }],
  necromancer: [
    { id: 'gravec', n: 'Gravecall', t: 0, max: 3, k: { advDmg: 4, raise: 5 } }, { id: 'bones', n: 'Bone Servants', t: 0, max: 3, k: { sumDmg: 10 } },
    { id: 'blight', n: 'Blight', t: 0, max: 3, k: { poisonP: 10, reactP: 5 } }, { id: 'dpact', n: 'Dark Pact', t: 0, max: 3, k: { hpP: 4, regen: .1 } }],
  dreadknight: [
    { id: 'dread', n: 'Dread', t: 0, max: 3, k: { advDmg: 4, corrP: 12 } }, { id: 'harvest', n: 'Soul Harvest', t: 0, max: 3, k: { reactP: 12 } },
    { id: 'dplate', n: 'Dread Plate', t: 0, max: 3, k: { hpP: 4, dr: 1 } }, { id: 'enddays', n: 'End of Days', t: 0, max: 3, k: { ultDmg: 12 } }],
  lich: [
    { id: 'phyl', n: 'Phylactery', t: 0, max: 3, k: { advDmg: 4, raise: 6 } }, { id: 'host', n: 'The Host', t: 0, max: 3, k: { sumDmg: 12 } },
    { id: 'wither', n: 'Wither', t: 0, max: 3, k: { reactP: 12 } }, { id: 'ndoom', n: 'Necrotic Doom', t: 0, max: 3, k: { ultDmg: 12 } }],
  sovereign: [
    { id: 'rv_abyss', n: 'Abyssal Fire', t: 0, max: 3, k: { radDmg: 8, corrP: 15 } }, { id: 'rv_flame', n: 'Black Flame', t: 0, max: 3, k: { reactP: 15 } },
    { id: 'rv_crown', n: 'Iron Crown', t: 0, max: 3, k: { life: 1.5, hpP: 4 } }, { id: 'rv_throne', n: 'Endless Throne', t: 0, max: 3, k: { ultDmg: 15 } }],
  boneemperor: [
    { id: 'rb_crown', n: 'Bone Crown', t: 0, max: 3, k: { radDmg: 8, raise: 8 } }, { id: 'rb_legion', n: 'Legion', t: 0, max: 3, k: { sumDmg: 15 } },
    { id: 'rb_pact', n: 'Deathless Pact', t: 0, max: 3, k: { hpP: 5, regen: .1 } }, { id: 'rb_rites', n: 'Last Rites', t: 0, max: 3, k: { ultDmg: 15 } }]
};
const talsOf = s => [...(TAL[s.cls] || []), ...(s.adv && ADV[s.adv] && ADV[s.adv].of === s.cls ? TAL[s.adv] || [] : []), ...(ascOn(s) ? TAL[s.asc] || [] : []), ...(rascOn(s) ? TAL[s.rasc] || [] : [])];
const TIERNEED = [0, 5, 10, 15];
const TALK = {
  atkP: v => `+${v}% ATK`, hpP: v => `+${v}% HP`, crit: v => `+${v}% crit chance`, critDmg: v => `+${v}% crit damage`, aspd: v => `+${v}% attack speed`,
  mana: v => `+${v}% mana from Basics`, coreDmg: v => `+${v}% Core skill damage`, dr: v => `${v}% less damage taken`, dotP: v => `+${v}% bleed, burn and poison damage`,
  cdr: v => `${v}% faster cooldowns`, sumDmg: v => `+${v}% summon damage`, ultDmg: v => `+${v}% Ultimate damage`, boss: v => `+${v}% boss damage`, costRed: v => `Core skills cost ${v}% less mana`, regen: v => `+${v}% max HP regen per second`, life: v => `+${v}% lifesteal`, advDmg: v => `+${v}% advanced skill damage`,
  bleedP: v => `+${v}% Bleed damage`, burnP: v => `+${v}% Burn damage`, poisonP: v => `+${v}% Poison damage`, shockP: v => `+${v}% Shock arc and Overload damage`, chillP: v => `Freezes last ${v}% longer`,
  radDmg: v => `+${v}% Radiant skill damage`, markAmp: v => `Marked enemies take +${v}% more`, shieldP: v => `+${v}% Shield strength`, shieldAmp: v => `+${v}% damage while Shielded`, reactP: v => `+${v}% combo damage`, formP: v => `+${v}% form bonus`,
  sapP: v => `+${v}% Sap gained`, rootT: v => `Roots last ${v}% longer`,
  corrP: v => `+${v}% Corruption damage`, raise: v => `+${v}% chance for slain foes to rise`
};
const talDesc = t => Object.entries(t.k).filter(([, v]) => v).map(([k, v]) => TALK[k](+v.toFixed(2))).join(' and ');
const talPts = s => s.cls === 'novice' ? 0 : Math.max(0, Math.floor((s.lvl - K.classLv + 1) * K.talPerLv));
const talSpent = s => Object.values(s.tal || {}).reduce((a, b) => a + b, 0);
const flexOpen = s => [s.lvl >= K.flex1Lv, s.lvl >= K.classLv && s.cls !== 'novice', s.best >= K.flex3Stage];
const flexWhy = () => [`Opens at hero level ${K.flex1Lv}`, 'Opens when you pick a class', `Opens after the stage ${K.flex3Stage} boss`];
const sChestCost = s => Math.round(g(Math.max(1, s.best) + 1) * K.sChestCost * Math.pow(K.sChestGrow, s.tot.bought || 0));
const sChestUpCost = lv => Math.round(K.sChestUp * Math.pow(K.sChestUpGrow, lv - 1));
const copies = lv => SD.COPIES[Math.min(lv - 1, SD.COPIES.length - 1)];
const TUNABLE = { K, RPV, HTIER, HMAIN, HSUBS, HSETS, HPOW, PETS, PETSET, WHEEL, STORE, ZSET, RUNEFX: SD.RUNEFX, EGGODDS, HEGGODDS, ODDS, MAIN, RMULT, SUBS, CAP, MON, BOSS, TRAIN, CLASS, ADV, ASC, RASC, TAL, TIERNEED, SUMT, SKILLS: SD.byId, SCHEST: SD.CHEST, COPIES: SD.COPIES };
const leaves = (o, pre, out) => {
  for (const k in o) {
    const v = o[k], p = pre ? pre + '.' + k : k;
    if (typeof v === 'number') out[p] = v;
    else if (v && typeof v === 'object') leaves(v, p, out);
  }
  return out;
};
const DEFAULTS = leaves(TUNABLE, '', {});
function setPath(p, v) {
  const a = p.split('.');
  let o = TUNABLE;
  for (let i = 0; i < a.length - 1; i++) { o = o[a[i]]; if (!o) return; }
  const last = a[a.length - 1];
  if (typeof o[last] === 'number') o[last] = v;
}
let tuned = {};
function tune(over) {
  for (const p in DEFAULTS) setPath(p, DEFAULTS[p]);
  tuned = {};
  for (const p in over || {}) if (p in DEFAULTS && typeof over[p] === 'number' && isFinite(over[p])) { setPath(p, over[p]); tuned[p] = over[p]; }
  SD.MANA = K.mana; SD.MAXLV = Math.max(1, Math.round(K.maxLv));
}
const canUse = (s, sk) => (sk.cls === 'any' || sk.cls === s.cls) && (!sk.adv || sk.adv === s.adv) && (!sk.asc || sk.asc === s.asc) && (!sk.rasc || sk.rasc === s.rasc);
function fresh() {
  return {
    v: 2, gold: 0, xp: 0, lvl: 1, stage: 1, best: 0, farm: false, retry: true, chests: K.startChests, chestLv: 1,
    train: { atk: 0, hp: 0, crit: 0 }, eq: {}, auto: { on: false, below: 2, stop: true, equip: false, weak: false }, speed: 1, mute: false, nid: 1,
    cls: 'novice', adv: null, advAsk: false, asc: null, ascAsk: false, sk: { swing: { lv: 1, c: 0 }, ember: { lv: 1, c: 0 } }, load: { basic: 'swing', core: 'ember', flex: [null, null, null] },
    sChests: K.sChestStart, sChestLv: 1, tal: {}, classAsk: false, runes: {}, runeEq: {}, pets: {}, petEq: [null, null], eggs: 0, tower: 0,
    tot: { kills: 0, chests: 0, play: 0, skills: 0 }, saved: Date.now()
  };
}
const SHARE = ['pets', 'eggs', 'heggs', 'hpity', 'snacks', 'tix', 'ent', 'wheel', 'pass', 'jour', 'cal', 'hearth', 'picks', 'pickT', 'dig', 'thread', 'gems', 'herbs', 'pots', 'brew', 'study', 'res', 'relics', 'rshard', 'heir', 'wb', 'ranch', 'siege'];
const clone = o => o == null ? o : JSON.parse(JSON.stringify(o));
const newCid = () => 'h' + Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36);
function share(from, to) {
  for (const k of SHARE) if (from[k] !== undefined) to[k] = clone(from[k]);
  const c = from.cos || {};
  to.cos = Object.assign({}, to.cos, { own: clone(c.own || {}), pet: clone(c.pet || {}) });
  if (to.petEq) to.petEq = to.petEq.map(id => id && to.pets && to.pets[id] ? id : null);
  return to;
}
const heroSlots = all => Math.min(Object.keys(ADV).length, 1 + all.filter(s => (s.best || 0) >= K.heroUnlock).length);
const advTaken = (all, me) => all.filter(s => s !== me && s.cid !== me.cid && s.adv).map(s => s.adv);
const clsOpen = all => Object.keys(CLASS).filter(c => CLASS[c].basic && Object.keys(ADV).filter(a => ADV[a].of === c).length > all.filter(s => s.cls === c).length);
function newHero(cls, from) {
  const s = share(from, fresh());
  Object.assign(s, { cid: newCid(), lvl: K.heroLv, stage: K.heroStage, best: K.heroStage, chests: K.heroChests, sChests: K.heroSChests, hints: clone(from.hints || {}), speed: from.speed || 1, mute: !!from.mute });
  s.train = { atk: K.heroTrain, hp: K.heroTrain, crit: 0 };
  for (const sl of SLOTS) s.eq[sl] = rollItem(s, K.heroStage, sl, K.heroGearR);
  const g = create(s);
  g.pickClass(cls);
  return g.s;
}
function sChestOdds(lv) {
  const t = SD.CHEST, n = t.length;
  lv = Math.max(1, Math.round(lv) || 1);
  if (lv <= n) return t[lv - 1];
  const a = t[n - 1], b = t[Math.max(0, n - 2)], o = a.map((v, i) => Math.max(0, v + (v - b[i]) * (lv - n)));
  return o.some(v => v > 0) ? o : a;
}
function rollSkill(s) {
  const pool = SD.LIST.filter(x => canUse(s, x) && x.r < 7);
  const odds = sChestOdds(s.sChestLv);
  const rs = [...new Set(pool.map(x => x.r))];
  let x = Math.random() * rs.reduce((a, r) => a + odds[r], 0), r = rs[0];
  for (const q of rs) { x -= odds[q]; if (x <= 0) { r = q; break; } }
  return pick(pool.filter(y => y.r === r)).id;
}
function rollSubs(r, keep, at = 0) {
  const keys = Object.keys(SUBS), subs = [];
  while (subs.length < r - (keep ? 1 : 0)) {
    const key = pick(keys);
    if (subs.some(x => x.k === key) || (keep && keep.k === key)) continue;
    const [lo, hi] = SUBS[key];
    subs.push({ k: key, v: +(rnd(lo, hi) * (1 + r * K.subRarity / 100)).toFixed(1) });
  }
  if (keep) subs.splice(Math.min(at, subs.length), 0, keep);
  return subs;
}
function rollItem(s, stage, slot, forceR) {
  slot = slot || pick(SLOTS);
  const odds = chestOdds(s.chestLv);
  let r = 0, x = Math.random() * odds.reduce((a, b) => a + b);
  for (let i = 0; i < 6; i++) { x -= odds[i]; if (x <= 0) { r = i; break; } }
  if (forceR != null) r = forceR;
  const ilvl = Math.max(1, stage - (Math.random() * 100 < K.ilvlDrop ? 1 : 0));
  const [mk, mm] = MAIN[slot];
  const main = { k: mk, v: Math.round(itemBase(mk, ilvl) * mm * RMULT[r] * rnd(1 - K.itemSpread / 100, 1 + K.itemSpread / 100)) || 1 };
  const subs = rollSubs(r);
  const zp = ZPRE[Math.floor((Math.min(stage, MAXSTAGE) - 1) / 10)];
  return { id: s.nid++, slot, r, ilvl, main, subs, z: Math.min(ZONES.length - 1, Math.floor((Math.min(stage, MAXSTAGE) - 1) / 10)), name: pick((zp || PRE)[Math.min(r, 5)]) + ' ' + pick(NOUN[slot]) };
}
const HEARTH = [
  { id: 'tower', n: 'Lantern Tower', d: 'Climb the tower trials', at: () => K.towerStage, cost: 2.5e7 },
  { id: 'classhall', n: 'Class Hall', d: 'Talents and class paths', at: () => 5, cost: 1e6 },
  { id: 'post', n: 'Post Roost', d: 'Letters and rewards', at: () => 1, cost: 1e4 },
  { id: 'forge', n: 'Forge', d: 'Enhance, reroll and craft', at: () => DUNS.find(d => d.id === 'forge').stage, cost: 1e8 },
  { id: 'market', n: 'Market', d: 'Wheel, pass and deals', at: () => 3, cost: 2.5e5 },
  { id: 'workshop', n: 'Workshop', d: 'Brew potions and study upgrades', at: () => 25, cost: 5e8 },
  { id: 'petden', n: 'Pet Den', d: 'Hatch and raise pets', at: () => K.petStage, cost: 5e6 },
  { id: 'records', n: 'Hall of Records', d: 'Medals and the codex', at: () => 2, cost: 5e4 },
  { id: 'relics', n: 'Relic Hall', d: 'Relics and heirlooms', at: () => 35, cost: 2.5e9 },
  { id: 'dig', n: 'Dig Site', d: 'Dig for gems, Moonthread and treasure', at: () => 12, cost: 1e7 },
  { id: 'stable', n: 'Stable', soon: 1 },
  { id: 'hearthfire', n: 'Hearthfire', d: 'Daily and weekly quests', at: () => 1, free: 1 }
];
const hearthOpen = (s, b) => !b.soon && s.best >= b.at();
const hearthBuilt = (s, b) => !!b.free || !!(s.hearth || {})[b.id];
const hearthCost = (s, b) => b.cost || 0;
const hearthN = s => HEARTH.filter(b => !b.soon && hearthBuilt(s, b)).length;
const STAR = {
  atk: { n: 'Might', d: 'ATK', k: ['atkP'], v: 1 },
  hp: { n: 'Vigor', d: 'HP', k: ['hpP'], v: 1 },
  crit: { n: 'Keen Eye', d: 'crit chance', k: ['crit'], v: .2, cap: 1 },
  combo: { n: 'Flurry', d: 'combo chance', k: ['combo'], v: .2, cap: 1 },
  haste: { n: 'Haste', d: 'attack speed', k: ['aspd'], v: .4, cap: 1 },
  mana: { n: 'Wellspring', d: 'mana gain', k: ['mana'], v: .6, cap: 1 },
  kw: { n: 'Spellweave', d: 'keyword chance', k: ['bleedP', 'burnP', 'poisonP', 'shockP', 'chillP'], v: .2, cap: 1 }
};
const starPts = s => Math.max(0, s.lvl - K.starFrom);
const starSpent = s => Object.values(s.star || {}).reduce((a, b) => a + b, 0);
const starMax = id => STAR[id].cap ? K.starCap : Infinity;
const goalAt = s => (s.goal || 0) + K.goalEvery;
const goalRw = s => ({ gold: Math.round(g(goalAt(s)) * K.goalGold), chests: K.goalChests });
const KW5 = ['bleedP', 'burnP', 'poisonP', 'shockP', 'chillP'];
const GEMC = {
  ruby: { n: 'Ruby', d: 'ATK', k: ['atkP'], v: [2, 4, 7, 12] },
  sapphire: { n: 'Sapphire', d: 'HP', k: ['hpP'], v: [2, 4, 7, 12] },
  topaz: { n: 'Topaz', d: 'crit chance', k: ['crit'], v: [.5, 1, 1.75, 3] },
  emerald: { n: 'Emerald', d: 'attack speed', k: ['aspd'], v: [1, 2, 3.5, 6] },
  amethyst: { n: 'Amethyst', d: 'keyword chance', k: KW5, v: [1, 2, 3.5, 6] }
};
const GEMT = ['Chipped', 'Cut', 'Flawless', 'Brilliant'];
const gemOf = key => { const m = /^([a-z]+)(\d)$/.exec(key || ''); return m && GEMC[m[1]] ? { c: m[1], t: +m[2], G: GEMC[m[1]] } : null; };
const gemName = key => { const g = gemOf(key); return g ? `${GEMT[g.t - 1]} ${g.G.n}` : ''; };
const sockets = it => !it ? 0 : it.r <= 1 ? 1 : it.r <= 3 ? 2 : 3;
const HERBS = { sunpetal: 'Sunpetal', star_honey: 'Star Honey', ember_salt: 'Ember Salt', toadstool: 'Toadstool', swiftroot: 'Swiftroot', owl_down: 'Owl Down', gravemoss: 'Gravemoss', frost_lily: 'Frost Lily', clover_tea: 'Clover Tea' };
const POTS = {
  gilded: { n: 'Gilded Draught', art: 'gilded_draught', d: '+25% gold', k: { gold: 25 }, m: 30, need: { sunpetal: 2, clover_tea: 1 } },
  bossbane: { n: 'Bossbane Tonic', art: 'beesbane_tonic', d: '+15% boss damage', k: { boss: 15 }, m: 20, need: { ember_salt: 2, toadstool: 1 } },
  swift: { n: 'Swiftroot Brew', art: 'swiftroot_brew', d: '+10% attack speed', k: { aspd: 10 }, m: 30, need: { swiftroot: 2, owl_down: 1 } },
  iron: { n: 'Ironbark Elixir', art: 'ironbark_elixir', d: '+15% HP', k: { hpP: 15 }, m: 30, need: { gravemoss: 2, toadstool: 1 } },
  midnight: { n: 'Midnight Oil', art: 'midnight_oil', d: '+25% XP', k: { xp: 25 }, m: 30, need: { frost_lily: 2, star_honey: 1 } }
};
const STUDY = {
  sharp_picks: { n: 'Sharp Picks', d: 'Pickaxes refill 8% faster' },
  bigger_satchel: { n: 'Bigger Satchel', d: '+10 pickaxe capacity' },
  treasure_sense: { n: 'Treasure Sense', d: '+6% chance of double dig loot' },
  keen_eye: { n: 'Keen Eye', d: '+1% crit chance' },
  patient_hunter: { n: 'Patient Hunter', d: '+4% boss damage' },
  master_smith: { n: 'Master Smith', d: 'Forge enhancing costs 5% less gold' },
  deep_pockets: { n: 'Deep Pockets', d: '+1 hour offline cap' },
  quick_hinges: { n: 'Quick Hinges', d: 'Auto-open runs 5% faster' },
  rune_lore: { n: 'Rune Lore', d: '+10% Rune Library bonus' },
  scholars_focus: { n: "Scholar's Focus", d: 'Studies finish 6% faster' },
  snack_recipes: { n: 'Snack Recipes', d: '+10% pet snacks from Ranch Raids' },
  spare_brew: { n: 'Spare Brew', d: 'Potions last 10% longer' }
};
const stuLv = (s, id) => (s.study || {})[id] || 0;
const studyTime = (s, lv) => Math.round(K.studyMin * Math.pow(2, lv) * (1 - stuLv(s, 'scholars_focus') * .06) * 6e4);
const studyCost = lv => K.studyGold * Math.pow(10, lv);
const RELICS = {
  lantern: { n: 'Lantern of the First Night', set: 1, k: { burnP: 3 } }, moonstone: { n: 'Cracked Moonstone', set: 1, k: { bleedP: 3 } },
  bell: { n: "Tidewatcher's Bell", set: 1, k: { stun: 1 } }, acorn: { n: 'Gilded Acorn', set: 1, k: { sumDmg: 6 } },
  crown: { n: 'Hollow Crown', set: 1, k: { boss: 6 } }, locket: { n: 'Ember Locket', set: 1, k: { hpP: 3 } },
  charm: { n: 'Thornheart Charm', set: 1, k: { counter: 2 } }, compass: { n: 'Frostbound Compass', set: 1, k: { chillP: 3 } },
  flute: { n: 'Glade Flute', set: 1, k: { poisonP: 3 } }, hourglass: { n: 'Sandglass of Patience', set: 1, k: { cdr: 1 } },
  key: { n: "Gravewarden's Key", set: 1, k: { life: 1 } }, orb: { n: 'Stormglass Orb', set: 1, k: { shockP: 3 } },
  beetle: { n: 'Brass Scarab', set: 2, k: { dr: 1 } }, brooch: { n: 'Moth Brooch', set: 2, k: { dodge: 1 } },
  die: { n: "Gambler's Die", set: 2, k: { crit: 1 } }, fang: { n: 'Voidfang', set: 2, k: { critDmg: 6 } },
  frog: { n: 'Jade Frog', set: 2, k: { regen: .1 } }, horn: { n: 'War Horn', set: 2, k: { atkP: 3 } },
  mirror: { n: 'Night Mirror', set: 2, k: { markAmp: 2 } }, purse: { n: 'Bottomless Purse', set: 2, k: { gold: 6 } },
  quill: { n: "Scholar's Quill", set: 2, k: { xp: 6 } }, scale: { n: 'Prism Scale', set: 2, k: { shieldP: 3 } },
  seed: { n: 'Wild Seed', set: 2, k: { dotP: 3 } }, urn: { n: 'Cinder Urn', set: 2, k: { coreDmg: 5 } }
};
const relVal = (id, lv) => { const o = {}; for (const k in RELICS[id].k) o[k] = +(RELICS[id].k[k] * lv).toFixed(2); return o; };
const HEIR = {
  lamp: { n: "Wayfarer's Lamp", got: 'Clear tower floor 25', c: s => (s.tower || 0) >= 25, k: { xp: 10 } },
  map: { n: "Cartographer's Map", got: 'Reach stage 100', c: s => s.best >= 100, k: { gold: 10 } },
  medal: { n: 'Medal of the Climb', got: 'Clear tower floor 75', c: s => (s.tower || 0) >= 75, k: { boss: 5 } },
  whistle: { n: "Herder's Whistle", got: 'Finish 20 Ranch Raids', c: s => ((s.tot || {}).ranch || 0) >= 20, k: { sumDmg: 10 } },
  sigil: { n: 'Rift Sigil', got: 'Reach Rift floor 30', c: s => ((s.rift || {}).top || 0) >= 30, k: { bleedP: 3, burnP: 3, poisonP: 3, shockP: 3, chillP: 3 } },
  warden: { n: "Warden's Oath", got: 'Reach stage 150', c: s => s.best >= 150, k: { hpP: 5 }, x: 'Opens a fourth relic slot' },
  hearthstone: { n: 'Hearthstone', got: 'Rebuild every Hearth building', c: s => HEARTH.every(b => b.soon || hearthBuilt(s, b)), k: { atkP: 5, hpP: 5 }, x: '+1 hour offline cap' },
  crown: { n: 'Crown of the Last Light', got: 'Clear stage 300', c: s => s.best >= 300, k: { atkP: 10, hpP: 10 } }
};
const relSlots = s => (s.heir || {}).warden ? 4 : 3;
const MANT = 50;
const mantTier = lv => lv ? Math.min(10, Math.ceil(lv / 5)) : 0;
const mantCost = lv => K.mantThread + lv;
const mantVal = lv => lv + Math.floor(lv / 5) * 5;
const libVal = s => { let n = 0; for (const id in s.runes || {}) n += s.runes[id].lv || 1; return n * K.libPer * (1 + stuLv(s, 'rune_lore') * .1); };
const harmony = s => { const c = {}; for (const id in s.runes || {}) { const R = SD.RUNES[id]; if (R) c[R.el] = (c[R.el] || 0) + 1; } const o = {}; for (const el in c) { const t = c[el] >= 50 ? 3 : c[el] >= 25 ? 2 : c[el] >= 10 ? 1 : 0; if (t) o[el] = t; } return o; };
const harmVal = s => Object.values(harmony(s)).reduce((a, t) => a + [0, 2, 4, 8][t], 0);
const picksMax = s => K.picksMax + stuLv(s, 'bigger_satchel') * 10;
const pickEvery = s => K.pickMin * 6e4 * (1 - stuLv(s, 'sharp_picks') * .08);
function townStats(s, eq) {
  const o = {}, add = (k, v) => { o[k] = (o[k] || 0) + v; };
  for (const sl of SLOTS) { const it = eq[sl], so = (s.sock || {})[sl]; if (!it || !so) continue; so.slice(0, sockets(it)).forEach(key => { const g = gemOf(key); if (g) for (const k of g.G.k) add(k, g.G.v[g.t - 1]); }); }
  const mv = mantVal(s.mantle || 0); if (mv) { add('atkP', mv); add('hpP', mv); }
  const now = Date.now(); for (const id in s.buff || {}) if (s.buff[id] > now && POTS[id]) for (const k in POTS[id].k) add(k, POTS[id].k[k]);
  add('crit', stuLv(s, 'keen_eye')); add('boss', stuLv(s, 'patient_hunter') * 4);
  for (const id of s.relEq || []) if (id && (s.relics || {})[id]) { const v = relVal(id, s.relics[id]); for (const k in v) add(k, v[k]); }
  for (const id in s.heir || {}) if (HEIR[id]) for (const k in HEIR[id].k) add(k, HEIR[id].k[k]);
  const lb = libVal(s) + harmVal(s); if (lb) { add('atkP', lb); add('hpP', lb); }
  return o;
}
function newDig(depth) {
  const W = [['gold', 30], ['dust', 14], ['thread', 13], ['ore', 13], ['herb', 14], ['picks', 6], ['chest', 4], ['shard', 5], ['fossil', 2]], tot = W.reduce((a, x) => a + x[1], 0);
  const roll = () => { let r = Math.random() * tot; for (const [k, w] of W) if ((r -= w) < 0) return k; return 'gold'; };
  const t = Array.from({ length: K.digW * K.digH }, (_, i) => ({ h: Math.min(3, 1 + Math.floor(Math.random() * (1.6 + depth / 6)) + (i >= K.digW * 4 ? 1 : 0)), l: Math.random() < .55 ? roll() : null }));
  const st = K.digW * 3 + Math.floor(Math.random() * K.digW * (K.digH - 3)); t[st].l = 'stairs'; t[st].h = Math.max(2, t[st].h);
  for (const x of t) { if (x.l === 'ore') x.c = Object.keys(GEMC)[Math.floor(Math.random() * 5)]; if (x.l === 'herb') x.c = Object.keys(HERBS)[Math.floor(Math.random() * 9)]; }
  return { depth, t };
}
function stats(s, eq = s.eq, bonus) {
  const L = s.lvl, C = CLASS[s.cls || 'novice'], A = s.adv && ADV[s.adv] && ADV[s.adv].of === s.cls ? ADV[s.adv] : null, Z = ascOn(s), Q = rascOn(s);
  let atk = K.heroAtk * Math.pow(K.heroGrow, L - 1) * C.atk * (A ? A.atk : 1) * (Z ? Z.atk : 1) * (Q ? Q.atk : 1), hp = K.heroHp * Math.pow(K.heroGrow, L - 1) * C.hp * (A ? A.hp : 1) * (Z ? Z.hp : 1) * (Q ? Q.hp : 1);
  const o = { crit: K.heroCrit + s.train.crit * TRAIN.crit.v, critDmg: K.heroCritDmg, aspd: C.aspd + (A ? A.aspd : 0) + (Z ? Z.aspd : 0) + (Q ? Q.aspd : 0), life: 0, dodge: 0, combo: 0, stun: 0, counter: 0, regen: 0, boss: 0, atkP: 0, hpP: 0, mana: 0, coreDmg: 0, cdr: 0, sumDmg: 0, ultDmg: 0, dotP: 0, costRed: 0, dr: 0, advDmg: 0, gold: 0, xp: 0, bleedP: 0, burnP: 0, poisonP: 0, shockP: 0, chillP: 0, markAmp: 0, shieldP: 0, shieldAmp: 0, reactP: 0, formP: 0, sapP: 0, rootT: 0, radDmg: 0, corrP: 0, raise: 0 };
  for (const id of s.petEq || []) { if (!id || !PETS[id] || !(s.pets || {})[id]) continue; const v = petVal(id, s.pets[id].lv, s.pets[id].evo); for (const k in v) o[k] += v[k]; }
  const pf = petSet(s); if (pf) { const S = PETSET[pf]; o[S.k] += S.v; if (S.k2) o[S.k2] += S.v2; }
  if (s.tower) { o.atkP += s.tower * K.towerBonus; o.hpP += s.tower * K.towerBonus; }
  const hb = HEARTH.filter(b => !b.free && (s.hearth || {})[b.id]).length * K.hearthBonus; o.atkP += hb; o.hpP += hb;
  for (const id in s.star || {}) if (STAR[id]) for (const k of STAR[id].k) o[k] += STAR[id].v * s.star[id];
  const tw = townStats(s, eq); for (const k in tw) if (k in o) o[k] += tw[k];
  for (const sl in eq) { const c = eq[sl] && eq[sl].curse; if (c) { o[c.k] += c.v; o[c.dk] += c.dv; } }
  const sc = setCount(eq); for (const z in sc) { const t = setTier(sc[z]), S = ZSET[z]; if (t && S) { o[S.k] += S.v[t - 1]; if (S.k2) o[S.k2] += S.v2[t - 1]; } }
  const ab = achScore(s) * K.achBonus + codexDone(s) * K.codexBonus; o.atkP += ab; o.hpP += achScore(s) * K.achBonus;
  const rs = resonance(s); for (const el in rs) { const t = resTier(rs[el]); if (t) o[SD.ELEM[el].k] += SD.ELEM[el].v[t - 1]; }
  for (const t of talsOf(s)) { const r = (s.tal || {})[t.id]; if (r) for (const k in t.k) o[k] += t.k[k] * r; }
  if (A) for (const k in A.k) o[k] += A.k[k];
  if (Z) for (const k in Z.k) o[k] += Z.k[k];
  if (Q) for (const k in Q.k) o[k] += Q.k[k];
  if (bonus) for (const k in bonus) o[k] += bonus[k];
  const ho = holStats(s); for (const k in ho) if (k !== 'atkP' && k !== 'hpP' && k in o) o[k] += ho[k];
  for (const sl of SLOTS) {
    const it = eq[sl]; if (!it) continue;
    const em = enhMul(s, sl);
    if (it.main.k === 'atk') atk += it.main.v * em; else hp += it.main.v * em;
    for (const x of it.subs) o[x.k] += x.v;
  }
  atk *= (1 + o.atkP / 100) * (1 + s.train.atk * TRAIN.atk.v / 100);
  hp *= (1 + o.hpP / 100) * (1 + s.train.hp * TRAIN.hp.v / 100);
  atk *= 1 + (ho.atkP || 0) / 100; hp *= 1 + (ho.hpP || 0) / 100;
  const rc = radCls(s), rq = sl => rc && eq[sl] && eq[sl].r === 7;
  if (rq('belt') && rc === 'grovecaller') o.sapP += RPV[rc].belt[0];
  for (const k in CAP) o[k] = Math.min(CAP[k], o[k]);
  o.atk = Math.round(atk); o.hp = Math.round(hp);
  o.as = 1 + o.aspd / 100;
  let sf = 0;
  if (s.load) for (const id of [s.load.basic, s.load.core, ...s.load.flex]) { if (!id || !SD.byId[id]) continue; const sk = SD.byId[id]; sf += (K.skBase + sk.r * K.skRarity + ((s.sk[id] || {}).lv || 1) * K.skLevel) / 100; }
  o.sf = sf;
  const off = (1 + sf) * o.atk * o.as * (1 + o.crit / 100 * (o.critDmg / 100 - 1)) * (1 + o.combo / 100) * (1 + o.stun / 200) * (1 + o.boss / 400);
  const def = o.hp / (1 - o.dodge / 100) / (1 - o.dr / 100) * (1 + o.life / 70) * (1 + o.regen * .08) * (1 + o.counter / 400);
  const rp = Object.values(eq).filter(it => it && it.r === 7).length;
  o.cp = Math.round(off * Math.pow(1 + K.radCp / 100, rp) * K.cpOff + def * K.cpDef);
  return o;
}
function curseUp(s) {
  const b = Math.max(1, s.best); let ch = false;
  for (const sl in s.eq) { const it = s.eq[sl]; if (it && it.r >= 6 && it.ilvl < b) { it.main.v = Math.max(1, Math.round(it.main.v * itemBase(it.main.k, b) / itemBase(it.main.k, it.ilvl))); it.ilvl = b; ch = true; } }
  return ch;
}
function cpWith(s, it) { const eq = { ...s.eq, [it.slot]: it }; return stats(s, eq).cp; }
const sellVal = it => ({ gold: Math.round(g(it.ilvl) * K.sellGold * (1 + it.r * K.sellGoldRarity)), xp: Math.round(xpk(it.ilvl) * K.sellXp * (1 + it.r * K.sellXpRarity)) });

function migrate(s) {
  const out = { sChests: 0, dust: 0, tal: talSpent(s) > 0, sk: [] };
  for (const id in s.sk) if (!SD.byId[id]) { const o = s.sk[id]; let n = 1 + (o.c || 0); for (let l = 1; l < (o.lv || 1); l++) n += copies(l); out.sChests += n; out.sk.push(id); delete s.sk[id]; }
  for (const id in s.runes) if (!SD.RUNES[id]) { const o = s.runes[id]; let n = 1 + (o.c || 0); for (let l = 1; l < (o.lv || 1); l++) n += SD.RUNECOPIES[l - 1] || 0; out.dust += n * K.forgeCost; delete s.runes[id]; }
  for (const sk in s.runeEq) if (!SD.RUNES[s.runeEq[sk]] || !s.runes[s.runeEq[sk]]) delete s.runeEq[sk];
  if (s.load) {
    s.load.flex = (s.load.flex || [null, null, null]).map(x => x && SD.byId[x] ? x : null);
    const C = CLASS[s.cls] || CLASS.novice;
    if (!SD.byId[s.load.basic]) s.load.basic = C.basic || 'swing';
    if (!SD.byId[s.load.core]) s.load.core = C.core || 'ember';
  }
  s.tal = {}; s.sChests += out.sChests; s.dust += out.dust; s.kw = 1;
  if (out.sChests || out.dust || out.tal) s.kwNote = out;
  return out;
}
function create(save) {
  const old = !!save && !save.kw;
  const s = Object.assign(fresh(), save || {});
  s.v = 2; s.tot = Object.assign({ kills: 0, chests: 0, play: 0, skills: 0 }, s.tot);
  s.runes = s.runes || {}; s.runeEq = s.runeEq || {}; s.pets = s.pets || {}; s.petEq = s.petEq || [null, null]; s.eggs = s.eggs || 0; s.heggs = s.heggs || 0; s.hpity = s.hpity || 0; s.tower = s.tower || 0;
  s.curse = s.curse || 0; s.cos = Object.assign({ own: {}, aura: null, outfit: null, hskin: null, pet: {} }, s.cos); if (s.best >= K.curseStage) s.curseOn = 1;
  s.embers = s.embers || 0; s.snacks = s.snacks || 0; s.enh = s.enh || {}; s.won = s.won || (s.best >= CLIMB ? 1 : 0); s.radQ = s.radQ || []; s.radN = s.radN || 0;
  s.speed = Math.max(1, Math.min(K.maxSpeed, Math.round(s.speed) || 1));
  s.tix = s.tix || 0; s.ent = Object.assign({ sup: 0 }, s.ent); s.wheel = s.wheel || null; s.pass = s.pass || null;
  s.codex = s.codex || {}; s.ach = s.ach || {}; s.dust = s.dust || 0; s.lock = s.lock || {}; s.daily = s.daily || null; if (s.daily && !s.daily.miles) s.daily.miles = s.daily.bonus ? [0, 1, 2, 3, 4] : []; s.week = s.week || null; s.mail = s.mail || [];
  s.hearth = s.hearth || {}; s.star = s.star || {};
  if (s.picks == null) { s.picks = K.picksStart; s.pickT = Date.now(); } s.thread = s.thread || 0; s.gems = s.gems || {}; s.sock = s.sock || {}; s.mantle = s.mantle || 0; s.herbs = s.herbs || {}; s.pots = s.pots || {}; s.buff = s.buff || {}; s.study = s.study || {}; s.relics = s.relics || {}; s.relEq = s.relEq || [null, null, null, null]; s.rshard = s.rshard || 0; s.heir = s.heir || {}; if (s.goal == null) s.goal = Math.floor(s.best / K.goalEvery) * K.goalEvery;
  if (old) migrate(s); else s.kw = 1;
  s.cid = s.cid || newCid();
  curseUp(s);
  const ls = [];
  const emit = (t, d) => { for (const f of ls) f(t, d); };
  let st = stats(s);
  const B = { form: 'bloom', primal: 0, pets: [], prad: [], flock: [], phase: 'walk', t: 1, wave: 0, mons: [], hero: { hp: st.hp, atkT: .3, swing: -1, stun: 0, mana: 0, ward: 0, wardT: 0, hot: [], dots: [], healAcc: 0, sap: 0 }, boss: null, timer: 0, autoT: 0, fx: 0, cds: {}, sums: [], q: [], buf: {} };
  const H = B.hero;
  B.hpow = holPow(s);
  if (s.adv && ADV[s.adv] && ADV[s.adv].of === s.cls && !s.advSk) { grantAdv(s.adv); st = stats(s); H.hp = st.hp; }
  if (ascOn(s) && !s.ascSk) { grantAsc(s.asc); st = stats(s); H.hp = st.hp; }
  if (rascOn(s) && !s.rascSk) { grantRasc(s.rasc); st = stats(s); H.hp = st.hp; }
  const later = (t, f) => B.q.push({ t, f });
  const alive = m => !!m && !m.dead && m.hp > 0 && (m === B.boss || B.mons.includes(m));
  const foes = () => { const a = B.mons.filter(alive); if (B.boss && alive(B.boss)) a.push(B.boss); return a.sort((p, q) => p.x - q.x); };
  const inReach = m => m.x - (m.reach || 0) - HX <= K.heroReach;
  const buf = k => B.buf[k] ? B.buf[k].v : 0;
  const rad = sl => !!(s.eq[sl] && s.eq[sl].r === 7);
  const pw = sl => rad(sl) ? radCls(s) || 'u' : null, is = (sl, c) => pw(sl) === c, pv = (sl, i = 0) => RPV[s.adv][sl][i];
  const lvOf = id => (s.sk[id] || { lv: 1 }).lv;
  const V = id => SD.vals(SD.byId[id], lvOf(id));
  const rune = sk => { const id = runeOn(s, sk); return id ? { e: SD.RUNES[id].e, v: SD.runeVal(id, s.runes[id].lv), el: SD.RUNES[id].el } : null; };
  const rv = (sk, e) => { const r = rune(sk); return r && r.e === e ? r.v : 0; };
  const ext = sk => 1 + rv(sk, 'extend') / 100;
  const over = id => rv(id, 'power') ? 1.25 : 1;
  const CD = id => SD.byId[id].cd * (1 - st.cdr / 100) * (is('boots', 'stormcaller') ? 1 - pv('boots') / 100 : 1) * (1 - rv(id, 'swift') / 100) * over(id);
  const coreCost = () => s.load.core ? SD.byId[s.load.core].m * (1 - st.costRed / 100) * (1 - rv(s.load.core, 'swift') / 100) * over(s.load.core) : Infinity;
  const coreReady = () => !!s.load.core && H.mana >= coreCost();
  function gainMana(n) { H.mana = Math.min(K.mana, H.mana + n * (1 + st.mana / 100)); }
  const isDruid = () => s.cls === 'druid';
  const bear = () => isDruid() && (B.form === 'bear' || buf('eclipseF') > 0);
  const rsM = () => 1 + (st.radDmg + SLOTS.filter(rad).length * K.rsSyn) / 100;
  const sapOn = () => isDruid() && s.adv === 'grovecaller';
  const necro = () => isDruid() && s.adv === 'necromancer';
  const wraith = () => necro() && B.form === 'wraith';
  const thralls = () => B.sums.filter(x => x.id === 'thrall');
  const thrallM = () => (1 + (st.sumDmg + buf('huntSum') + buf('thrallP') + (wraith() ? K.wraithSum : 0)) / 100) * (is('amulet', 'necromancer') ? 1 + pv('amulet') / 100 : 1);
  const capOf = k => K[k + 'Cap'] + Math.floor(st[k + 'Cap'] || 0);
  const stacks = (m, k) => k === 'corrupt' ? m.corr || 0 : k === 'shock' ? m.shock || 0 : k === 'chill' ? m.chill || 0 : m.dots ? m.dots.reduce((a, d) => a + (d.kind === k), 0) : 0;
  const nearest = m => foes().filter(x => x !== m).sort((a, b) => Math.abs(a.x - m.x) - Math.abs(b.x - m.x))[0];
  const toughest = f => f.reduce((a, b) => b.hp > a.hp ? b : a);
  const markM = m => m.mark > 0 ? 1 + (K.markAmp + st.markAmp) / 100 : 1;
  const react = (id, m, d) => emit('react', { id, m, d });
  const radM = m => {
    let x = 1;
    const up = p => { x *= 1 + p / 100; }, hi = H.hp >= st.hp * K.radHighAt / 100, c = pw('helmet') || pw('belt') || pw('ring') || pw('boots');
    if (is('gloves', 'u') && m.hp / m.max < K.radExecAt / 100) up(K.radExec);
    if (is('helmet', 'u') && H.ward > 0) up(K.radHalo);
    if (is('belt', 'u') && hi) up(K.radHigh);
    if (is('armor', 'u') && B.thornT > 0) up(K.radThornP);
    if (m.radT > 0) up(K.radNovaP);
    if (!c || c === 'u') return x;
    const hc = pw('helmet');
    if (H.ward > 0 && (hc === 'paladin' || hc === 'warden' || hc === 'stormcaller' || hc === 'grovecaller' || hc === 'necromancer')) up(pv('helmet'));
    if (hc === 'hellknight' && m.corr >= 5) up(pv('helmet'));
    if (hc === 'berserker') up((B.fury ? B.fury.n : 0) * pv('helmet'));
    if (hc === 'moonfang' && bear()) up(pv('helmet'));
    const bc = pw('belt');
    if (bc === 'berserker') up(pv('belt') * (hi ? 1 : 2));
    else if (bc === 'warden' ? m.root > 0 : bc && bc !== 'sharpshooter' && bc !== 'grovecaller' && hi) up(pv('belt'));
    const rc = pw('ring');
    if ((rc === 'paladin' && stacks(m, 'burn')) || (rc === 'sharpshooter' && m.mark > 0) || (rc === 'stormcaller' && m.shock > 0)) up(pv('ring'));
    if (is('boots', 'grovecaller') && m.root > 0) up(pv('boots'));
    return x;
  };
  const radK = k => { const c = pw('ring'); return (k === 'bleed' && (c === 'berserker' || c === 'moonfang')) || (k === 'burn' && c === 'pyromancer') || (k === 'poison' && c === 'warden') ? 1 + pv('ring') / 100 : 1; };
  const radAs = () => {
    const c = radCls(s), f = B.fury ? B.fury.n : 0;
    let a = buf('radHaste');
    if (is('boots', 'paladin') && H.ward > 0) a += pv('boots');
    if (is('boots', 'berserker') && f >= 5) a += pv('boots');
    if (is('boots', 'warden') && B.sums.length) a += pv('boots');
    if (is('boots', 'pyromancer') && foes().some(m => stacks(m, 'burn'))) a += pv('boots');
    if (is('boots', 'moonfang')) a += f * pv('boots');
    if (is('boots', 'hellknight') && foes().some(m => m.corr >= 5)) a += pv('boots');
    if (is('boots', 'necromancer')) a += thralls().length * pv('boots');
    return c || is('boots', 'u') ? a : 0;
  };
  const gainSap = p => { if (sapOn()) H.sap = Math.min(st.hp * K.sapMax / 100, (H.sap || 0) + st.hp * p / 100 * (1 + st.sapP / 100)); };
  function strike(m, pct, o = {}) {
    if (!alive(m)) return 0;
    const ru = !o.noRune && o.src && rune(o.src);
    const held = m.mark > 0 || m.frz > 0 || m.root > 0;
    const sk = o.src && SD.byId[o.src], ss = radCls(s) === 'sharpshooter';
    let rcD = 0, rcF = false;
    if (ss) {
      if (is('belt', 'sharpshooter') && H.hp >= st.hp * K.radHighAt / 100) rcD += pv('belt');
      if (is('helmet', 'sharpshooter')) rcD += pv('helmet');
      if (sk && B.rcrit > 0) { B.rcrit--; rcF = true; }
    }
    const crit = o.alwaysCrit || rcF || (ru && ru.e === 'crit' && held) || (!o.noCrit && Math.random() * 100 < st.crit + buf('crit') + (o.critB || 0) + (ru && ru.e === 'crit' ? ru.v : 0));
    let d = st.atk * (1 + (buf('atk') + buf('rage') + buf('radAtk')) / 100) * pct / 100 * (o.mult || 1) * rnd(.92, 1.08);
    if (ru && ru.e === 'power') d *= 1 + ru.v / 100;
    if (ru && ru.e === 'execute' && m.hp / m.max < .35) d *= 1 + ru.v / 100;
    if (crit) d *= (st.critDmg + buf('critDmg') + (o.critD || 0) + rcD) / 100;
    if (o.src && SD.byId[o.src] && SD.byId[o.src].adv) d *= 1 + st.advDmg / 100;
    if (sk && sk.r === 7) d *= rsM();
    if (m.vulnT > 0) d *= 1 + m.vuln / 100;
    if (m.corr > 0) d *= 1 + m.corr * K.corrAmp * (buf('throne') ? 2 : 1) * (1 + st.corrP / 100) / 100;
    d *= markM(m);
    const bl = stacks(m, 'bleed'); if (bl) d *= 1 + bl * K.bleedAmp / 100;
    if (H.ward > 0 && st.shieldAmp) d *= 1 + st.shieldAmp / 100;
    if (bear()) d *= 1 + (K.bearDmg + st.formP) / 100;
    else if (wraith()) d *= 1 + (K.wraithDmg + st.formP) / 100;
    if (m === B.boss || m.elite) d *= 1 + st.boss / 100;
    d *= radM(m);
    if (o.shieldX && m.shield > 0) d *= K.shieldBreakMult;
    const shat = crit && m.frz > 0;
    if (shat) d *= 1 + (K.shatter + st.reactP) / 100;
    const dealt = dmgTo(m, d, o.pierce);
    const ls = (o.life ? st.life : 0) + buf('rageLife') + buf('avLife');
    if (ls > 0) H.hp = Math.min(st.hp, H.hp + dealt * ls / 100);
    let stunned = false;
    if (o.proc && st.stun && Math.random() * 100 < st.stun && !(m === B.boss && m.chapter)) { stunMon(m, K.stunProc); stunned = true; }
    if (shat) { m.frz = 0; m.stun = 0; react('shatter', m, dealt); }
    if (crit && m.mark > 0 && o.src && SD.byId[o.src] && !(B.mkT > 0)) { B.mkT = .2; H.mana = Math.min(K.mana, H.mana + K.markMana + (o.src === 'shot' ? V('shot')[1] : 0)); emit('markMana', { m }); }
    emit('heroHit', { m, d: dealt, crit, stunned, src: o.src, shielded: m.shield > 0 || (m.dr > 0 && !o.pierce), el: ru ? ru.el : null, big: o.big });
    if (ru) runeHit(m, pct, o, ru, dealt);
    if (!o.arc && m.shock > 0 && alive(m) && Math.random() * 100 < m.shock * K.shockArc) { const t = nearest(m); if (t) { emit('runeArc', { from: m, to: t, shock: 1 }); later(.08, () => strike(t, K.shockArcDmg * (1 + st.shockP / 100), { src: 'shock', arc: 1, noRune: 1, noCrit: 1 })); } }
    if (m.hp <= 0) {
      if (ru && ru.e === 'execute') { const c = SD.byId[o.src].cat; if (c === 'Basic' || c === 'Core') H.mana = Math.min(K.mana, H.mana + 6); else if (B.cds[o.src] > 0) B.cds[o.src] = Math.max(0, B.cds[o.src] - 1); }
      if (o.src === 'gravebolt' || o.src === 'soulreap') m.raiseSure = 1;
      kill(m);
    }
    return dealt;
  }
  function stunMon(m, t, skill) {
    if (!alive(m)) return;
    if (m === B.boss && m.chapter) { if (!skill) return; t *= K.bossStunMult; }
    m.stun = Math.max(m.stun || 0, t); m.swing = -1;
    if (m === B.boss && m.act === 'swing') m.act = null;
    emit('stun', { m, t });
  }
  function pushDot(m, kind, dps) {
    const ds = m.dots || (m.dots = []), cur = ds.filter(d => d.kind === kind);
    if (cur.length >= capOf(kind)) ds.splice(ds.indexOf(cur.reduce((a, b) => a.t < b.t ? a : b)), 1);
    ds.push({ dps, t: K[kind + 'T'], max: K[kind + 'T'], kind });
  }
  function dot(m, kind, pct, n = 1) {
    if (!alive(m) || !(pct > 0)) return;
    const boost = 1 + (st.dotP + st[kind + 'P'] + (kind === 'poison' && isDruid() && !bear() && !wraith() ? st.formP : 0)) / 100;
    for (let i = 0; i < n; i++) pushDot(m, kind, st.atk * pct / 100 / K[kind + 'T'] * boost);
    emit('kw', { m, k: kind });
    if (kind === 'burn' && m.chill > 0) thaw(m);
  }
  function thaw(m) {
    const n = m.chill; m.chill = 0;
    const d = dmgTo(m, st.atk * K.thaw * n / 100 * (1 + st.reactP / 100) * markM(m));
    react('thaw', m, d); emit('heroHit', { m, d, src: 'thaw', big: 1 });
    if (m.hp <= 0) kill(m);
  }
  function burst(m, kind, pct) {
    if (!alive(m) || !m.dots) return 0;
    const ds = m.dots.filter(d => d.kind === kind); if (!ds.length) return 0;
    const ramp = kind === 'poison' ? 1 + ds.length * K.poisonRamp / 100 : 1, rt = m.root > 0 ? 1 + K.rootDot / 100 : 1;
    const left = ds.reduce((a, d) => a + d.dps * Math.max(0, d.t), 0);
    m.dots = m.dots.filter(d => d.kind !== kind);
    const v = dmgTo(m, left * pct / 100 * ramp * rt * markM(m) * radK(kind) * (1 + st.reactP / 100));
    react({ bleed: 'rupture', burn: 'detonate', poison: 'bloom' }[kind], m, v);
    emit('heroHit', { m, d: v, src: kind, big: 1 });
    if (m.hp <= 0) kill(m);
    return v;
  }
  function shock(m, n = 1) {
    if (!alive(m)) return;
    m.shockT = K.shockT;
    if ((m.shock || 0) >= capOf('shock')) { overload(m); return; }
    m.shock = Math.min(capOf('shock'), (m.shock || 0) + n);
    emit('kw', { m, k: 'shock' });
  }
  function overload(m) {
    m.shock = 0; react('overload', m, 0);
    const p = K.overload * (1 + (st.shockP + st.reactP) / 100);
    emit('advFx', { id: 'overload', m, targets: foes() });
    later(.12, () => foes().forEach(x => strike(x, p, { src: 'overload', arc: 1, noRune: 1, big: 1 })));
  }
  function corrupt(m, n = 1) {
    if (!alive(m) || !(n > 0)) return;
    m.corrT = K.corrT;
    if ((m.corr || 0) >= capOf('corr')) { erupt(m); return; }
    m.corr = Math.min(capOf('corr'), (m.corr || 0) + n);
    emit('kw', { m, k: 'corrupt' });
  }
  function erupt(m, pct = 100) {
    const n = m.corr || 0; if (!alive(m) || !n) return;
    m.corr = 0;
    const p = K.corrErupt * n * pct / 100 * (1 + (st.corrP + st.reactP) / 100) * (is('ring', 'hellknight') ? 1 + pv('ring') / 100 : 1), a = foes().filter(x => x !== m);
    react('erupt', m, 0);
    emit('advFx', { id: 'erupt', m, targets: a, n });
    later(.1, () => {
      if (alive(m)) strike(m, p, { src: 'erupt', noRune: 1, big: 1 });
      a.forEach(x => { if (!alive(x)) return; strike(x, p * K.corrSplash / 100, { src: 'erupt', noRune: 1 }); if (alive(x)) { x.corr = Math.min(capOf('corr'), (x.corr || 0) + K.corrSpread); x.corrT = K.corrT; } });
    });
    if (buf('throne')) healHero(st.hp * V('abyssthrone')[2] / 100);
  }
  function raise(n = 1, at) {
    if (!necro()) return 0;
    const cap = K.thrallMax + (buf('army') ? K.armyCap : 0);
    let k = 0;
    for (; k < n && thralls().length < cap; k++) { const sm = { id: 'thrall', t: K.thrallT, atkT: rnd(.4, 1), uid: Math.random() }; B.sums.push(sm); emit('summon', sm); }
    if (k) emit('advFx', { id: 'raise', m: at, n: k });
    return k;
  }
  function sacrifice(n, pct, o, f) {
    const a = thralls().slice(0, n);
    B.sums = B.sums.filter(x => !a.includes(x));
    const mult = (o.mult || 1) * (1 + st.reactP / 100) * (is('ring', 'necromancer') ? 1 + pv('ring') / 100 : 1);
    a.forEach((x, i) => {
      emit('sumLeave', x); emit('advFx', { id: 'boom', uid: x.uid });
      later(.12 + i * .1, () => { const t = foes(); if (i === 0) react('sacrifice', null, 0); t.forEach(m => { strike(m, pct, { ...o, mult, noRune: 1 }); if (f) f(m); }); });
    });
    return a.length;
  }
  function chill(m, n = 1) {
    if (!alive(m) || m.frz > 0 || m.chillImm > 0) return;
    m.chill = (m.chill || 0) + n; m.chillT = K.chillT;
    if (m.chill >= capOf('chill')) { m.chill = 0; freeze(m); } else emit('kw', { m, k: 'chill' });
  }
  function freeze(m) {
    let t = K.freezeT * (1 + st.chillP / 100);
    if (m === B.boss && m.chapter) t *= K.bossStunMult;
    m.frz = t; m.chillImm = t + K.freezeImm; m.stun = Math.max(m.stun || 0, t); m.swing = -1;
    if (m === B.boss && m.act === 'swing') m.act = null;
    emit('freeze', { m, t });
  }
  function mark(m, t = K.markT) { if (!alive(m)) return; const was = m.mark > 0; m.mark = Math.max(m.mark || 0, t); if (!was) emit('kw', { m, k: 'mark' }); }
  function root(m, t) {
    if (!alive(m) || m.rootImm > 0) return;
    t *= 1 + st.rootT / 100;
    if (m === B.boss && m.chapter) t *= .5;
    m.root = Math.max(m.root || 0, t); m.swing = -1;
    if (m === B.boss && m.act === 'swing') m.act = null;
    emit('root', { m, t });
  }
  function shieldHero(pct, t = 6, ref = 0) {
    const v = st.hp * pct / 100 * (1 + st.shieldP / 100);
    if (v >= H.ward) { H.ward = v; H.wardRef = ref; H.wardBl = 0; }
    H.wardT = Math.max(H.wardT, t);
    emit('advFx', { id: 'aegisWard' });
  }
  function sapBurst(pct) {
    const v = H.sap || 0, a = foes(); if (v <= 0 || !a.length) return;
    H.sap = 0; react('sap', null, v);
    emit('advFx', { id: 'sapBurst', targets: a, v });
    later(.2, () => a.forEach(m => { if (!alive(m)) return; const d = dmgTo(m, v * pct / 100 * (1 + st.reactP / 100) * markM(m) * (is('ring', 'grovecaller') ? 1 + pv('ring') / 100 : 1)); emit('heroHit', { m, d, src: 'sap', big: 1 }); if (m.hp <= 0) kill(m); }));
  }
  function shiftForm() {
    const alt = necro() ? 'wraith' : 'bear', to = buf('bmoon') ? 'bear' : B.form === alt ? 'bloom' : alt;
    B.form = to; B.primal = 1; emit('form', { form: to });
    return to;
  }
  function resetForm() { if (!isDruid()) return; B.form = 'bloom'; B.primal = 0; emit('form', { form: 'bloom', quiet: 1 }); }
  function spreadDots(m) {
    const t = nearest(m); if (!t || !m.dots) return;
    const bu = m.dots.filter(d => d.kind === 'burn' && d.t > 0).sort((a, b) => b.dps - a.dps).slice(0, K.wildfire);
    const po = m.dots.filter(d => d.kind === 'poison' && d.t > 0).sort((a, b) => b.dps - a.dps), pn = Math.floor(po.length * K.plague / 100);
    if (bu.length) { for (const d of bu) pushDot(t, 'burn', d.dps); react('wildfire', t, 0); emit('spread', { from: m, m: t, k: 'burn' }); }
    if (pn) { for (const d of po.slice(0, pn)) pushDot(t, 'poison', d.dps); react('plague', t, 0); emit('spread', { from: m, m: t, k: 'poison' }); }
  }
  function runeHit(m, pct, o, ru, dealt) {
    const q = { ...o, noRune: 1, life: 0, proc: 0 };
    switch (ru.e) {
      case 'burn': case 'poison': case 'bleed': dot(m, ru.e, pct * ru.v / 100); break;
      case 'detonate': burst(m, 'burn', ru.v); break;
      case 'chill': if (Math.random() * 100 < ru.v) chill(m); break;
      case 'leech': healHero(dealt * ru.v / 100); break;
      case 'expose': mark(m, ru.v); break;
      case 'stun': if (Math.random() * 100 < ru.v) root(m, 1); break;
      case 'chain': { shock(m); const t = foes().find(x => x !== m); if (t) { emit('runeArc', { from: m, to: t }); later(.1, () => strike(t, pct * ru.v / 100, { ...q, arc: 1 })); } break; }
      case 'echo': if (Math.random() * 100 < ru.v) later(.15, () => { if (alive(m)) { emit('runeEcho', { m }); strike(m, pct * .5, q); } }); break;
    }
  }
  function runeCast(id) { const v = rv(id, 'ward'); if (v) shieldHero(v, 6); }
  function healHero(v) {
    if (v <= 0 || H.hp <= 0) return;
    if (B.boss && B.boss.blight) v *= 1 - K.holBlight / 100;
    const room = st.hp - H.hp;
    if (v > room && sapOn()) H.sap = Math.min(st.hp * K.sapMax / 100, (H.sap || 0) + (v - room) * K.sapRate / 100 * (1 + st.sapP / 100));
    H.hp = Math.min(st.hp, H.hp + v); H.healAcc += Math.max(0, Math.min(v, room));
  }
  function tickDots(dt) {
    const fast = buf('rage') || buf('bmoon') ? 2 : 1, lf = buf('rageLife');
    for (const m of foes()) {
      if (m.vulnT > 0) m.vulnT -= dt;
      if (m.radT > 0) m.radT -= dt;
      if (m.mark > 0) m.mark -= dt;
      if (m.root > 0) { m.root -= dt; if (m.root <= 0 && m === B.boss) m.rootImm = K.rootImm; }
      if (m.rootImm > 0) m.rootImm -= dt;
      if (m.frz > 0) m.frz -= dt;
      if (m.chillImm > 0) m.chillImm -= dt;
      if (m.chill > 0 && (m.chillT -= dt) <= 0) m.chill = 0;
      if (m.shock > 0 && (m.shockT -= dt) <= 0) m.shock = 0;
      if (m.corr > 0 && (m.corrT -= dt) <= 0) m.corr = 0;
      if (!m.dots || !m.dots.length) continue;
      const acc = m.dacc || (m.dacc = {}), rt = (m.root > 0 ? 1 + K.rootDot / 100 : 1) * markM(m) * radM(m), pr = 1 + stacks(m, 'poison') * K.poisonRamp / 100;
      for (const d of m.dots) {
        const sp = d.kind === 'bleed' ? fast : 1, u = Math.min(dt * sp, d.t);
        acc[d.kind] = (acc[d.kind] || 0) + d.dps * u * rt * (d.kind === 'poison' ? pr : 1); d.t -= dt * sp;
      }
      m.dots = m.dots.filter(d => d.t > 0);
      m.dtk = (m.dtk || 0) + dt;
      if (m.dtk >= .5 || !m.dots.length) {
        m.dtk = 0;
        for (const k in acc) {
          if (!(acc[k] > 0) || !alive(m)) continue;
          const v = dmgTo(m, acc[k] * radK(k)); acc[k] = 0;
          if (k === 'bleed' && lf) healHero(v * lf / 100);
          emit('heroHit', { m, d: v, src: k, dot: 1 });
          if (m.hp <= 0) { kill(m); break; }
        }
      }
    }
  }
  const coreKw = () => ({ cinder: 'burn', pyre: 'burn', firepillar: 'burn', ember: 'burn', glacier: 'chill' })[s.load.core] || 'shock';
  function kwHit(t, k, pct) { if (k === 'shock') shock(t); else if (k === 'chill') chill(t); else dot(t, k, pct); }
  function fury(per) { const n = Math.min(5, (B.fury ? B.fury.n : 0) + 1); B.fury = { n }; B.buf.fury = { v: n * per, t: 4 }; return n; }
  function doBasic(id, m) {
    const v = V(id), sk = SD.byId[id], bf = bear(), pm = B.primal ? 1 + K.primal / 100 : 1, mm = rv(id, 'power') ? .75 : 1;
    if (B.primal) { B.primal = 0; emit('advFx', { id: 'primal', m }); }
    const one = (t, x = {}) => { const d = strike(t, v[0], { src: id, life: 1, proc: 1, mult: pm, ...x }); gainMana(sk.m * mm); return d; };
    const follow = (f, dl = .14) => later(dl, () => { const t = alive(m) ? m : foes()[0]; if (t && inReach(t)) f(t); });
    switch (id) {
      case 'hack': one(m); dot(m, 'bleed', v[1]); break;
      case 'twin': one(m); follow(t => one(t, { critB: stacks(t, 'bleed') ? v[1] : 0 })); break;
      case 'rend': one(m); dot(m, 'bleed', v[1], 2); break;
      case 'nock': one(m); dot(m, 'poison', v[1]); follow(t => { one(t); dot(t, 'poison', v[1]); }); break;
      case 'thorn': one(m); dot(m, 'poison', v[1], 3); break;
      case 'spark': one(m); shock(m); break;
      case 'frost': one(m); chill(m); break;
      case 'wisp': { const k = coreKw(); one(m); kwHit(m, k, v[0] * .3); foes().filter(x => x !== m).slice(0, v[1]).forEach((x, i) => later(.2 * (i + 1), () => { strike(x, v[0], { src: 'wisp' }); kwHit(x, k, v[0] * .3); })); break; }
      case 'smite': one(m); healHero(st.hp * v[1] / 100); if (H.ward > 0) dot(m, 'burn', v[2]); break;
      case 'maul': one(m); if (fury(v[1]) >= 5) dot(m, 'bleed', v[2], 2); break;
      case 'snipe': one(m, { critB: v[1], critD: m.mark > 0 ? v[2] : 0 }); break;
      case 'vine': one(m); dot(m, 'poison', v[1]); if (Math.random() * 100 < v[2]) root(m, 1.5); break;
      case 'scorch': one(m); dot(m, 'burn', v[1], 2); break;
      case 'jolt': one(m); shock(m); if (Math.random() * 100 < v[1]) later(.15, () => { if (alive(m)) { emit('advFx', { id: 'jolt', m }); strike(m, 150, { src: 'jolt' }); shock(m); } }); break;
      case 'sunlance': { one(m); dot(m, 'burn', v[2]); const t = foes().filter(x => x !== m && x.x > m.x).sort((a, b) => a.x - b.x)[0]; if (t) later(.08, () => { emit('advFx', { id: 'sunlance', m: t }); strike(t, v[1], { src: id }); dot(t, 'burn', v[2]); }); break; }
      case 'cleaver': one(m); dot(m, 'bleed', v[1]); fury(3); break;
      case 'falcon': one(m); later(.22, () => { const t = alive(m) ? m : foes()[0]; if (!t) return; emit('advFx', { id: 'falcon', m: t }); later(.18, () => strike(t, v[1], { src: id, alwaysCrit: t.mark > 0 })); }); break;
      case 'thornvolley': { one(m); dot(m, 'poison', v[1]); const o = foes().filter(x => x !== m).slice(0, 2); while (o.length < 2) o.push(m); o.forEach((t, i) => later(.07 * (i + 1), () => { if (!alive(t)) return; emit('advFx', { id: 'thornvolley', m: t }); strike(t, v[0], { src: id }); dot(t, 'poison', v[1]); })); break; }
      case 'magma': { one(m); dot(m, 'burn', v[1]); const t = nearest(m); if (t) { emit('advFx', { id: 'magmaSpread', from: m, m: t }); dot(t, 'burn', v[1]); } break; }
      case 'arclance': one(m); shock(m); foes().filter(x => x !== m).slice(0, 2).forEach((t, i) => later(.12 * (i + 1), () => { if (!alive(t)) return; emit('advFx', { id: 'arclance', from: i ? null : m, m: t }); strike(t, v[1], { src: id }); shock(t); })); break;
      case 'claw': one(m); dot(m, bf ? 'bleed' : 'poison', v[1]); break;
      case 'rake': { const k = bf ? 'bleed' : 'poison', f = t => { one(t); dot(t, k, v[1]); if (!bf) healHero(st.hp * .005); }; f(m); follow(f); break; }
      case 'briar': one(m); if (bf) { if (Math.random() * 100 < v[1]) root(m, 1.5); } else dot(m, 'poison', v[2], 2); break;
      case 'moonclaw': one(m); if (bf) { dot(m, 'bleed', v[1], 2); fury(v[2]); } else dot(m, 'poison', v[1]); break;
      case 'seedburst': one(m); if (bf) { if (Math.random() * 100 < v[2]) root(m, 1.5); } else { dot(m, 'poison', v[1]); healHero(st.hp * .015); } break;
      case 'eclipseclaw': one(m); if (bf) dot(m, 'bleed', v[1], 2); else { dot(m, 'bleed', v[1]); dot(m, 'poison', v[1]); } break;
      case 'sapbolt': one(m); dot(m, 'poison', v[1], 2); healHero(st.hp * .015); break;
      case 'dawnblade': { const R = rsM(); one(m); dot(m, 'burn', v[1] * R, 2); if (H.ward > 0) shieldHero(v[3], 6); const t = foes().filter(x => x !== m && x.x > m.x); if (t.length) later(.1, () => { emit('advFx', { id: 'dawnblade', targets: t }); t.forEach(x => strike(x, v[2], { src: id })); }); break; }
      case 'ruincleave': { const R = rsM(), a = foes().filter(inReach); if (!a.includes(m)) a.unshift(m); a.forEach((x, i) => { if (i) strike(x, v[0], { src: id, life: 1 }); else one(x); dot(x, 'bleed', v[1] * R); }); fury(3); B.ruinN = (B.ruinN || 0) + 1; if (B.ruinN >= 4) { B.ruinN = 0; emit('advFx', { id: 'ruinRupture', m }); burst(m, 'bleed', v[2] * R); } break; }
      case 'starshot': { one(m, { alwaysCrit: m.mark > 0 }); const o2 = foes().filter(x => x !== m).slice(0, 3); while (o2.length && o2.length < 3) o2.push(o2[0]); o2.forEach((x, i) => later(.1 + i * .06, () => { if (!alive(x)) return; emit('advFx', { id: 'starshot', from: m, m: x }); strike(x, v[1], { src: id, alwaysCrit: x.mark > 0 }); mark(x); })); break; }
      case 'spiritfang': { const R = rsM(), a = foes().slice(0, 5); while (a.length && a.length < 5) a.push(a[a.length - 1]); const was = new Set(a.filter(x => stacks(x, 'poison'))); a.forEach((x, i) => later(.05 * i, () => { if (!alive(x)) return; emit('advFx', { id: 'spiritfang', m: x }); if (i) strike(x, v[0], { src: id }); else one(x); dot(x, 'poison', v[1] * R); })); [...was].forEach((x, i) => later(.3 + i * .08, () => { if (!alive(x)) return; emit('advFx', { id: 'spiritBite', m: x }); strike(x, v[2], { src: id }); })); break; }
      case 'solarflare': { const R = rsM(); one(m); dot(m, 'burn', v[1] * R, 2); foes().filter(x => x !== m).sort((a, b) => Math.abs(a.x - m.x) - Math.abs(b.x - m.x)).slice(0, 2).forEach(x => { emit('advFx', { id: 'magmaSpread', from: m, m: x }); dot(x, 'burn', v[1] * R, 2); }); break; }
      case 'heavensarc': { const a = [m, ...foes().filter(x => x !== m).slice(0, 4)]; a.forEach((x, i) => later(.07 * i, () => { if (!alive(x)) return; if (i) emit('advFx', { id: 'arclance', from: a[i - 1], m: x }); const mu = 1 + (x.shock || 0) * v[1] / 100; if (i) strike(x, v[0], { src: id, mult: mu }); else one(x, { mult: mu }); shock(x); })); break; }
      case 'moonrend': { const R = rsM(), both = buf('eclipseF') > 0; if (bf) { one(m); dot(m, 'bleed', v[1] * R, 3); } if (!bf || both) { const a = foes().slice(0, 3); a.forEach((x, i) => later(.06 * i, () => { if (!alive(x)) return; emit('advFx', { id: 'moonbeam', m: x }); if (!bf && !i) one(x); else strike(x, v[0], { src: id }); mark(x); dot(x, 'bleed', v[1] * R); dot(x, 'poison', v[1] * R); })); } break; }
      case 'amberlance': { const R = rsM(); emit('advFx', { id: 'amberlance', targets: foes() }); foes().forEach((x, i) => { if (x === m) one(x); else strike(x, v[0], { src: id, pierce: 1 }); dot(x, 'poison', v[1] * R, 2); }); healHero(st.hp * .02); break; }
      case 'hellslash': one(m); if (m.corr >= 4) dot(m, 'burn', v[1]); corrupt(m); break;
      case 'gravebolt': one(m); dot(m, 'poison', v[1]); break;
      case 'dreadblade': { const c = m.corr > 0, d = one(m); if (c) healHero(d * v[1] / 100); corrupt(m, 2); break; }
      case 'lichtouch': one(m); dot(m, 'poison', v[1], 2); healHero(st.hp * v[2] * thralls().length / 100); break;
      case 'abyssblade': { const a = foes().filter(inReach); if (!a.includes(m)) a.unshift(m); a.forEach((x, i) => { if (i) strike(x, v[0], { src: id, life: 1 }); else one(x); corrupt(x, v[1]); }); B.abyN = (B.abyN || 0) + 1; if (B.abyN >= 3 && alive(m)) { B.abyN = 0; erupt(m, v[2]); } break; }
      case 'soulreap': { const R = rsM(), a = foes().filter(inReach); if (!a.includes(m)) a.unshift(m); emit('advFx', { id: 'soulreap', targets: a }); a.forEach((x, i) => { if (i) strike(x, v[0], { src: id, life: 1 }); else one(x); dot(x, 'poison', v[1] * R, 2); }); break; }
      default: one(m);
    }
    if (isDruid() && !bf && !wraith()) healHero(st.hp * K.bloomHeal / 100 * (1 + st.formP / 100));
    switch (pw('weapon')) {
      case 'paladin': case 'pyromancer': dot(m, 'burn', pv('weapon')); break;
      case 'berserker': dot(m, 'bleed', pv('weapon')); break;
      case 'warden': dot(m, 'poison', pv('weapon')); break;
      case 'moonfang': dot(m, bf ? 'bleed' : 'poison', pv('weapon')); break;
      case 'grovecaller': dot(m, 'poison', pv('weapon')); gainSap(pv('weapon', 1)); break;
      case 'hellknight': corrupt(m); dot(m, 'burn', pv('weapon')); break;
      case 'necromancer': dot(m, 'poison', pv('weapon')); if (Math.random() * 100 < pv('weapon', 1)) raise(1, m); break;
      case 'sharpshooter': later(.12, () => { const a = foes(); const t = a.find(x => x.mark > 0) || (alive(m) ? m : a[0]); if (t) { emit('radiant', { k: 'arc', m: t }); strike(t, pv('weapon'), { src: 'radiant', noRune: 1 }); } }); break;
      case 'stormcaller': shock(m); later(.1, () => { if (alive(m)) { emit('radiant', { k: 'arc', m }); strike(m, pv('weapon'), { src: 'radiant', noRune: 1, arc: 1 }); } }); break;
    }
    if (is('weapon', 'u') && (B.echo = (B.echo || 0) + 1) >= K.radEcho) { B.echo = 0; later(.14, () => { const t = alive(m) ? m : foes()[0]; if (!t) return; emit('radiant', { k: 'echo', m: t }); strike(t, v[0] * K.radEchoP / 100, { src: 'radiant', noRune: 1, life: 1 }); }); }
    if (buf('ramp')) { const rb = V('rampage')[2]; foes().filter(x => x !== m).forEach(x => { strike(x, buf('ramp'), { src: 'rampage', life: 1 }); dot(x, 'bleed', rb); }); }
    if (buf('avatar')) { const rb = buf('avatar') * rsM(); foes().filter(x => x !== m).forEach(x => { strike(x, V('ruincleave')[0], { src: 'avatarwar', life: 1 }); burst(x, 'bleed', rb); }); }
    if (buf('bmoon')) { const bb = V('bloodmoon')[1]; foes().filter(x => x !== m).forEach(x => { strike(x, buf('bmoon'), { src: 'bloodmoon', life: 1 }); dot(x, 'bleed', bb); }); }
  }
  function doCore(id, m) {
    const v = V(id), o = { src: id, mult: (1 + st.coreDmg / 100) * (is('ring', 'u') ? 1 + K.radCore / 100 : 1) }, f = foes();
    if (is('gloves', 'sharpshooter')) { mark(m); o.critD = pv('gloves'); }
    const into = SD.byId[id].cls === 'druid' ? shiftForm() : null;
    emit('core', { id, m, targets: f, form: into }); runeCast(id);
    switch (id) {
      case 'ember': later(.3, () => { strike(m, v[0], o); foes().filter(x => x !== m).forEach(x => { strike(x, v[1], o); dot(x, 'burn', v[2]); }); dot(m, 'burn', v[2]); }); break;
      case 'cleave': f.forEach((x, i) => later(.05 + i * .07, () => strike(x, v[0] + v[1] * stacks(x, 'bleed'), o))); break;
      case 'bash': shieldHero(v[2], 6); later(.1, () => { strike(m, v[0], { ...o, shieldX: 1, mult: o.mult * (1 + 2 * H.ward / st.hp) }); stunMon(m, v[1], 1); }); break;
      case 'rain': for (let i = 0; i < v[0]; i++) later(.35 + i * .1, () => { const a = foes(); if (a.length) { const t = pick(a); emit('arrowDrop', { m: t }); strike(t, v[1], o); dot(t, 'poison', v[2]); } }); break;
      case 'split': mark(m); later(.2, () => { strike(m, v[0], o); const a = foes().filter(x => x !== m); emit('shards', { from: m, to: a.slice(0, 3) }); later(.2, () => { for (let i = 0; i < 3 && a.length; i++) strike(a[i % a.length], v[1], o); }); }); break;
      case 'chain': for (let i = 0; i < v[1]; i++) later(i * .12, () => { const a = foes(); if (!a.length) return; const t = a[i % a.length]; strike(t, v[0], o); shock(t); }); break;
      case 'cinder': f.forEach(x => later(Math.max(0, x.x - HX - 40) / 380, () => { strike(x, v[0], o); dot(x, 'burn', v[1], 2); })); break;
      case 'glacier': f.forEach((x, i) => later(.15 + i * .06, () => { strike(x, v[0], { ...o, mult: o.mult * (x.frz > 0 ? 1 + v[1] / 100 : 1) }); chill(x, 2); })); break;
      case 'aegis': later(.15, () => { strike(m, v[0] + H.ward / st.atk * v[2], { ...o, shieldX: 1 }); shieldHero(v[1], 6); }); break;
      case 'whirl': for (let i = 0; i < v[1]; i++) later(.1 + i * .22, () => foes().forEach(x => { strike(x, v[0], { ...o, life: 1 }); dot(x, 'bleed', v[2]); })); break;
      case 'mark': { const t = toughest(f); emit('advFx', { id: 'mark', m: t }); later(.35, () => { if (!alive(t)) return; mark(t); t.vuln = v[1]; t.vulnT = 6; strike(t, v[0], { ...o, alwaysCrit: 1 }); }); break; }
      case 'stag': f.forEach(x => later(Math.max(0, x.x - HX - 30) / 420, () => { strike(x, v[0], o); dot(x, 'poison', v[1]); root(x, v[2]); })); break;
      case 'pyre': later(.3, () => foes().forEach(x => { strike(x, v[0], o); burst(x, 'burn', v[1]); })); break;
      case 'verdict': later(.35, () => { emit('advFx', { id: 'verdict', targets: foes() }); foes().forEach(x => { strike(x, v[0], { ...o, mult: o.mult * (stacks(x, 'burn') ? 1 + v[3] / 100 : 1) }); stunMon(x, v[1], 1); }); shieldHero(v[2], 6); }); break;
      case 'skullsplit': { const t = toughest(f); emit('advFx', { id: 'skullsplit', m: t }); later(.4, () => { if (!alive(t)) return; strike(t, v[0], { ...o, life: 1 }); burst(t, 'bleed', v[1]); foes().filter(x => x !== t).forEach(x => strike(x, v[0] / 3, { ...o, life: 1 })); }); break; }
      case 'starpierce': f.forEach(x => later(.15 + Math.max(0, x.x - HX) / 900, () => { strike(x, v[0], { ...o, pierce: 1, critB: v[1] }); mark(x); })); break;
      case 'moonpack': for (let p = 0; p < 2; p++) f.forEach(x => later(.1 + p * .35 + Math.max(0, x.x - HX - 30) / 450, () => { strike(x, v[0], o); dot(x, 'poison', v[1]); })); break;
      case 'firepillar': for (let i = 0; i < v[1]; i++) later(.25 + i * .3, () => { const a = foes(); if (!a.length) return; emit('advFx', { id: 'firepillar', targets: a }); a.forEach(x => { strike(x, v[0], o); dot(x, 'burn', v[2]); }); }); break;
      case 'thunderclap': later(.25, () => { const a = foes(); let mana = 0; emit('advFx', { id: 'thunderclap', targets: a }); a.forEach(x => { const n = x.shock || 0; x.shock = 0; mana += n * v[1]; strike(x, v[0] * (1 + n * v[2] / 100), o); stunMon(x, .6, 1); }); H.mana = Math.min(K.mana, H.mana + Math.min(40, mana)); }); break;
      case 'tempest': for (let i = 0; i < v[1]; i++) later(.35 + i * .2, () => { const a = foes(); if (!a.length) return; const t = pick(a); emit('advFx', { id: 'tempest', m: t }); strike(t, v[0], o); shock(t, 2); stunMon(t, .3); }); break;
      case 'shift': later(.2, () => { const a = foes(); a.forEach(x => { strike(x, v[0], o); if (into === 'bloom') dot(x, 'poison', v[2]); }); if (into === 'bear') shieldHero(v[1], 8); else healHero(st.hp * v[3] / 100); }); break;
      case 'thornroot': later(.2, () => { const a = foes(); a.forEach(x => { root(x, v[1]); if (into === 'bloom') dot(x, 'poison', v[2], 2); }); if (into === 'bear' && alive(m)) strike(m, v[0], o); else if (into === 'bear' && a[0]) strike(a[0], v[0], o); }); break;
      case 'feralleap': if (into === 'bear') { const t = toughest(f); emit('advFx', { id: 'feralleap', m: t }); later(.35, () => { if (!alive(t)) return; strike(t, v[0], o); dot(t, 'bleed', v[1], 3); }); } else later(.2, () => { const a = foes(); const n = a.reduce((x, y) => x + stacks(y, 'bleed'), 0); a.forEach(x => strike(x, v[0] * .6, o)); healHero(st.hp * Math.min(30, n * v[2]) / 100); }); break;
      case 'judgment': later(.35, () => { const R = rsM(), a = foes(); emit('advFx', { id: 'judgment', targets: a }); a.forEach(x => { strike(x, v[0], { ...o, mult: o.mult * (1 + 2 * Math.min(.5, H.ward / st.hp)) }); stunMon(x, v[1], 1); dot(x, 'burn', v[2] * R, 3); }); later(.25, () => foes().forEach(x => burst(x, 'burn', v[3] * R))); shieldHero(v[4], 6); }); break;
      case 'bloodquake': { emit('advFx', { id: 'bloodquake', targets: f }); later(.45, () => { const R = rsM(), a = foes(); let n = 0; a.forEach(x => { n += stacks(x, 'bleed'); strike(x, v[0], { ...o, life: 1 }); burst(x, 'bleed', v[1] * R); dot(x, 'bleed', v[1] / 5 * R, 3); }); healHero(st.hp * Math.min(40, n * v[2]) / 100); }); break; }
      case 'constellation': { f.forEach(x => mark(x)); emit('advFx', { id: 'constellation', targets: f }); later(.45, () => { const a = foes(), n = a.filter(x => x.mark > 0).length; a.forEach(x => strike(x, v[0] + v[1] * Math.max(0, n - 1), { ...o, alwaysCrit: 1 })); }); break; }
      case 'greathunt': { const R = rsM(); for (let p = 0; p < 3; p++) later(.1 + p * .35, () => { const a = foes(); emit('advFx', { id: 'greathunt', p, targets: a }); a.forEach(x => later(Math.max(0, x.x - HX - 30) / 500, () => { strike(x, v[0], o); dot(x, 'poison', v[1] * R); })); }); B.buf.huntSum = { v: v[2], t: 8 }; break; }
      case 'supernova': later(.3, () => { const R = rsM(), a = foes(); emit('advFx', { id: 'supernova', targets: a }); a.forEach(x => burst(x, 'burn', v[0] * R)); later(.3, () => foes().forEach(x => { strike(x, v[2], o); dot(x, 'burn', v[1] * R, 3); })); }); break;
      case 'skyshatter': for (let i = 0; i < 3; i++) later(.25 + i * .3, () => { const a = foes(); if (!a.length) return; emit('advFx', { id: 'skyshatter', i, targets: a }); a.forEach(x => { strike(x, v[0], o); shock(x); if (i === 2 && alive(x) && x.shock > 0) overload(x); }); if (i === 2) H.mana = Math.min(K.mana, H.mana + v[1]); }); break;
      case 'twinmoons': { const t = toughest(f); emit('advFx', { id: 'twinmoons', m: t, targets: f }); later(.4, () => { const R = rsM(); if (alive(t)) { strike(t, v[0], o); burst(t, 'bleed', v[1] * R); } foes().forEach(x => { strike(x, v[2], o); mark(x); dot(x, 'bleed', v[1] / 6 * R, 2); }); }); break; }
      case 'rootquake': later(.3, () => { const R = rsM(), a = foes(); emit('advFx', { id: 'rootquake', targets: a }); a.forEach(x => { strike(x, v[0], o); root(x, v[1]); dot(x, 'poison', v[0] / 8 * R, 2); }); sapBurst(v[2] * R); later(.5, () => sapBurst(v[2] * R)); }); break;
      case 'overgrowth': later(.25, () => { foes().forEach(x => { strike(x, v[0], o); root(x, v[1]); }); sapBurst(v[2]); }); break;
      case 'lunarmaul': if (into === 'bear') later(.25, () => { if (!alive(m)) return; strike(m, v[0], o); burst(m, 'bleed', v[1]); }); else later(.25, () => foes().forEach(x => { strike(x, v[0] / 2, o); mark(x); })); break;
      case 'worldroot': later(.3, () => { foes().forEach(x => { strike(x, v[0], o); root(x, v[1]); }); sapBurst(v[2]); }); break;
      case 'doomcleave': f.forEach((x, i) => later(.05 + i * .07, () => { strike(x, v[0] + v[1] * (x.corr || 0), o); corrupt(x, 2); })); break;
      case 'soulrend': { const t = toughest(f); emit('advFx', { id: 'soulrend', m: t }); later(.35, () => { if (alive(t)) { strike(t, v[0], { ...o, life: 1 }); corrupt(t); erupt(t, v[1]); } foes().filter(x => x !== t).forEach(x => corrupt(x, 2)); }); break; }
      case 'abyssjudge': later(.35, () => { const R = rsM(), a = foes(); emit('advFx', { id: 'abyssjudge', targets: a }); a.forEach(x => { strike(x, v[0], o); corrupt(x, v[1]); }); later(.3, () => a.forEach(x => erupt(x, v[2] * R))); }); break;
      case 'corpseburst': later(.2, () => { if (!sacrifice(v[1], v[0], o, x => dot(x, 'poison', v[0] / 6))) { H.hp = Math.max(1, H.hp - st.hp * v[2] / 100); emit('advFx', { id: 'bloodprice' }); foes().forEach(x => { strike(x, v[0], o); dot(x, 'poison', v[0] / 6); }); } }); break;
      case 'deathpact': { const paid = H.hp * v[1] / 100; H.hp = Math.max(1, H.hp - paid); emit('advFx', { id: 'deathpact', targets: f }); later(.3, () => { foes().forEach(x => strike(x, v[0] + paid / st.atk * v[2], o)); raise(v[3], m); }); break; }
      case 'requiem': later(.25, () => { const R = rsM(), a = foes(); emit('advFx', { id: 'requiem', targets: a }); a.forEach(x => strike(x, v[0], o)); const n = sacrifice(99, v[1], o, x => dot(x, 'poison', v[1] / 8 * R, 2)); later(.2 + n * .1, () => raise(v[2], m)); }); break;
    }
    switch (pw('gloves')) {
      case 'paladin': shieldHero(pv('gloves'), 6); break;
      case 'berserker': case 'moonfang': later(.55, () => burst(m, 'bleed', pv('gloves'))); break;
      case 'pyromancer': later(.55, () => burst(m, 'burn', pv('gloves'))); break;
      case 'warden': root(m, pv('gloves', 1)); dot(m, 'poison', pv('gloves')); break;
      case 'grovecaller': root(m, pv('gloves', 1)); dot(m, 'poison', pv('gloves'), 2); break;
      case 'hellknight': later(.55, () => { if (alive(m) && m.corr > 0) erupt(m, pv('gloves')); }); break;
      case 'necromancer': raise(pv('gloves', 1), m); dot(m, 'poison', pv('gloves'), 2); break;
      case 'stormcaller': H.mana = Math.min(K.mana, H.mana + pv('gloves')); break;
    }
    if (is('amulet', 'moonfang')) B.buf.radHaste = { v: pv('amulet'), t: pv('amulet', 1) };
  }
  function tryCast(id) {
    const sk = SD.byId[id], f = foes(), near = f.filter(inReach), hp = H.hp / st.hp, tele = B.boss && B.boss.act === 'tele';
    let ok;
    if (id === 'moths') ok = hp < .6 || (sapOn() && near.length > 0);
    else if (id === 'moon') ok = hp < .6 || (tele && hp < .95) || H.mana < K.mana * .2 && near.length > 0;
    else if (id === 'ward' || id === 'barkskin') ok = near.length > 0 && (hp < .75 || tele || H.ward <= 0 && st.shieldAmp > 0);
    else ok = near.length > 0;
    if (!ok || (sk.cat === 'Summon' && B.sums.some(x => x.id === id))) return;
    const v = V(id), o = { src: id, mult: (1 + st.ultDmg / 100) * (is('amulet', 'stormcaller') ? 1 + pv('amulet') / 100 : 1), big: 1 }, bf = bear();
    B.cds[id] = CD(id);
    emit('cast', { id, targets: f, form: isDruid() ? B.form : null }); runeCast(id); dly('skills');
    switch (id) {
      case 'moths': H.hot.push({ hps: st.hp * v[0] / 100 / K.mothsTime, t: K.mothsTime }); break;
      case 'moon': H.hot.push({ hps: st.hp * v[0] / 100 / K.moonTime, t: K.moonTime * ext(id) }); H.mana = Math.min(K.mana, H.mana + v[1]); H.stun = 0; break;
      case 'ward': shieldHero(v[0], K.wardTime, v[1]); H.wardBl = 1; break;
      case 'roar': B.buf.atk = { v: v[0], t: K.roarTime * ext(id) }; B.buf.dr = { v: v[1], t: K.roarTime * ext(id) }; for (const x of f) for (const d of x.dots || []) if (d.kind === 'bleed') d.t = d.max; break;
      case 'hawk': B.buf.crit = { v: v[0], t: K.hawkTime * ext(id) }; B.buf.critDmg = { v: v[1], t: K.hawkTime * ext(id) }; mark(toughest(f), K.hawkTime * ext(id)); break;
      case 'star': { const m = toughest(f); emit('starFall', { m }); later(.55, () => { if (!alive(m)) return; strike(m, v[0], { ...o, mult: o.mult * (m.frz > 0 || m.root > 0 ? 1 + v[2] / 100 : 1) }); stunMon(m, v[1], 1); mark(m); }); break; }
      case 'quake': later(.45, () => { emit('quakeHit', {}); for (const m of foes()) { if (m.shield > 0) { m.shield = 0; emit('shieldBreak', m); } strike(m, v[0], o); stunMon(m, v[1], 1); } later(.25, () => foes().forEach(m => burst(m, 'bleed', v[2]))); }); break;
      case 'pierce': f.forEach(m => later(.15 + Math.max(0, m.x - HX) / 900, () => strike(m, v[0], { ...o, pierce: 1, mult: o.mult * (m.mark > 0 ? 1 + v[1] / 100 : 1) }))); break;
      case 'meteor': for (let i = 0; i < v[0]; i++) later(.3 + i * .18, () => { const a = foes(); if (!a.length) return; const m = pick(a); emit('meteor', { m }); later(.4, () => { if (!alive(m)) return; strike(m, v[1], { ...o, alwaysCrit: m.frz > 0 }); dot(m, 'burn', v[2]); }); }); break;
      case 'dawn': later(.5, () => { emit('advFx', { id: 'dawn' }); foes().forEach(m => strike(m, v[0], o)); const room = st.hp - H.hp, h = st.hp * v[1] / 100; healHero(h); if (h > room) shieldHero((h - room) / st.hp * 100, 8); }); break;
      case 'rage': B.buf.rage = { v: v[0], t: 8 * ext(id) }; B.buf.rageLife = { v: v[1], t: 8 * ext(id) }; break;
      case 'volley': for (let i = 0; i < v[0]; i++) later(.25 + i * 2 / v[0], () => { const a = foes(); if (!a.length) return; const mk = a.filter(x => x.mark > 0), m = pick(mk.length ? mk : a); emit('arrowDrop', { m, big: 1 }); strike(m, v[1], { ...o, critB: 50 }); }); break;
      case 'grove': later(.3, () => { emit('advFx', { id: 'grove', targets: foes() }); foes().forEach(m => { strike(m, v[0], o); root(m, v[1]); }); for (const x of B.sums) x.t += 4; }); break;
      case 'phoenix': later(.2, () => { emit('advFx', { id: 'phoenix' }); foes().forEach(m => later(Math.max(0, m.x - HX) / 500, () => { strike(m, v[0], o); dot(m, 'burn', v[1], 3); })); }); break;
      case 'sunhalo': later(.3, () => { emit('advFx', { id: 'sunhalo' }); foes().forEach(m => strike(m, v[0], o)); }); shieldHero(v[1], 8); B.buf.halo = { v: v[2], t: 8 * ext(id) }; B.haloT = 1; break;
      case 'rampage': B.buf.ramp = { v: v[0], t: 8 * ext(id) }; B.buf.aspd = { v: Math.max(buf('aspd'), v[1]), t: 8 * ext(id) }; break;
      case 'comet': { const m = toughest(f); emit('advFx', { id: 'comet', m }); later(.6, () => { if (alive(m)) { if (m.shield > 0) { m.shield = 0; emit('shieldBreak', m); } strike(m, v[0], { ...o, alwaysCrit: 1, mult: o.mult * (m.mark > 0 ? 1 + v[2] / 100 : 1) }); } foes().filter(x => x !== m).forEach(x => { strike(x, v[1], o); mark(x); }); }); break; }
      case 'bloom': later(.4, () => { emit('advFx', { id: 'bloom', targets: foes() }); foes().forEach(m => { strike(m, v[0], o); burst(m, 'poison', v[1]); }); }); break;
      case 'cataclysm': later(.6, () => { emit('advFx', { id: 'cataclysm', targets: foes() }); foes().forEach(m => { strike(m, v[0], o); burst(m, 'burn', v[1]); dot(m, 'burn', v[2], 3); }); }); break;
      case 'stormcrown': { const n = v[0], dur = 8 * ext(id); emit('advFx', { id: 'stormcrown', d: dur }); for (let i = 0; i < n; i++) later(.3 + i * dur / n, () => { const a = foes(); if (!a.length) return; const t = pick(a); emit('advFx', { id: 'crownBolt', m: t }); strike(t, v[1], o); shock(t); }); break; }
      case 'eye': later(.6, () => { const a = foes(); emit('advFx', { id: 'eye', targets: a }); a.forEach(m => strike(m, v[0], o)); a.filter(m => alive(m) && m.shock > 0).forEach(m => overload(m)); H.mana = Math.min(K.mana, H.mana + v[1]); }); break;
      case 'barkskin': shieldHero(v[0] * (bf ? 2 : 1), 8 * ext(id)); healHero(st.hp * v[1] / 100); break;
      case 'stampede': later(.35, () => { emit('advFx', { id: 'stampede', form: bf ? 'bear' : 'bloom', targets: foes() }); foes().forEach(m => later(Math.max(0, m.x - HX) / 600, () => { strike(m, v[0], o); dot(m, bf ? 'bleed' : 'poison', v[1], 3); })); if (!bf) healHero(st.hp * v[2] / 100); }); break;
      case 'bloodmoon': if (B.form !== 'bear') { B.form = 'bear'; emit('form', { form: 'bear' }); } B.buf.bmoon = { v: v[0], t: 8 * ext(id) }; break;
      case 'eclipse': later(.5, () => { const a = foes(); emit('advFx', { id: 'eclipse', targets: a }); a.forEach(m => { strike(m, v[0], o); dot(m, 'bleed', v[1], 4); }); healHero(st.hp * v[2] * a.filter(m => alive(m) && stacks(m, 'bleed')).length / 100); }); break;
      case 'verdant': later(.5, () => { const a = foes(); emit('advFx', { id: 'verdant', targets: a }); a.forEach(m => { strike(m, v[0], o); dot(m, 'poison', v[1], 4); }); healHero(st.hp * v[2] / 100); later(.3, () => sapBurst(100)); }); break;
      case 'seraphim': { const d = 10 * ext(id); shieldHero(v[1], d); B.buf.seraph = { v: v[0], t: d }; B.buf.deathless = { v: 1, t: d }; B.serT = 0; emit('advFx', { id: 'seraphim', d }); break; }
      case 'avatarwar': { const d = 10 * ext(id); B.buf.avatar = { v: v[1], t: d }; B.buf.aspd = { v: Math.max(buf('aspd'), v[0]), t: d }; B.buf.avLife = { v: v[2], t: d }; B.buf.deathless = { v: 1, t: d }; emit('advFx', { id: 'avatarwar', d }); break; }
      case 'heavensarrow': { emit('advFx', { id: 'heavensarrow', targets: f }); later(.7, () => foes().forEach(x => { if (x.shield > 0) { x.shield = 0; emit('shieldBreak', x); } strike(x, v[0], { ...o, alwaysCrit: 1, mult: o.mult * (x.mark > 0 ? 1 + v[1] / 100 : 1) }); mark(x); })); const d = 8 * ext(id); B.buf.starFalcon = { v: v[2], t: d + .7 }; B.sfT = 1.2; break; }
      case 'primalstag': { const d = 12 * ext(id); B.buf.stag = { v: v[0], t: d }; B.stagT = .6; emit('advFx', { id: 'primalstag', d }); break; }
      case 'rebirth': { emit('advFx', { id: 'rebirth' }); for (let p = 0; p < 3; p++) later(.4 + p * .55, () => { const R = rsM(), a = foes(); emit('advFx', { id: 'phoenixPass', p, targets: a }); a.forEach(x => { strike(x, v[0], o); burst(x, 'burn', v[1] * R); dot(x, 'burn', v[2] * R, 2); }); }); B.buf.rebirth = { v: 1, t: 12 * ext(id) }; break; }
      case 'godstorm': { const d = 10 * ext(id), n = v[0]; H.mana = K.mana; B.buf.godstorm = { v: 1, t: d }; emit('advFx', { id: 'godstorm', d }); for (let i = 0; i < n; i++) later(.2 + i * d / n, () => { const a = foes(); if (!a.length) return; const t = pick(a); emit('advFx', { id: 'godBolt', m: t }); strike(t, v[1], o); shock(t, 2); }); break; }
      case 'moonfall': { emit('advFx', { id: 'moonfall', targets: f }); later(.8, () => { const R = rsM(), a = foes(); a.forEach(x => { strike(x, v[0], o); dot(x, 'bleed', v[1] * R, 6); }); healHero(st.hp * v[2] * a.filter(x => alive(x) && stacks(x, 'bleed')).length / 100); }); B.buf.eclipseF = { v: 1, t: 10 * ext(id) }; emit('form', { form: 'bear' }); break; }
      case 'awaken': { const d = 12 * ext(id); B.buf.wtree = { v: v[0], t: d }; B.wtT = .8; emit('advFx', { id: 'awaken', d }); break; }
      case 'eldertreant': f.forEach(m => root(m, v[1])); B.sums.push({ id, t: SUMT[id] * ext(id), atkT: .9, uid: Math.random() }); emit('summon', B.sums[B.sums.length - 1]); break;
      case 'hellgate': { emit('advFx', { id: 'hellgate', targets: f }); later(.5, () => { const a = foes(); a.forEach(x => strike(x, v[0], o)); a.forEach(x => { if (alive(x)) { x.corr = capOf('corr'); x.corrT = K.corrT; erupt(x, v[1]); } }); }); break; }
      case 'dreadaura': { const d = 10 * ext(id); B.buf.dread = { v: v[0], t: d }; B.buf.dr = { v: Math.max(buf('dr'), v[1]), t: d }; B.drT = .5; emit('advFx', { id: 'dreadaura', d }); break; }
      case 'abyssthrone': { const d = 12 * ext(id); B.buf.throne = { v: v[0], t: d }; B.buf.deathless = { v: 1, t: d }; B.thT = .6; emit('advFx', { id: 'abyssthrone', d }); break; }
      case 'raisedead': { emit('advFx', { id: 'raisedead', targets: f }); later(.4, () => { foes().forEach(x => strike(x, v[2], o)); raise(v[0]); }); B.buf.thrallP = { v: v[1], t: 10 * ext(id) }; break; }
      case 'bonecolossus': { const n = thralls().length; B.sums = B.sums.filter(x => x.id !== 'thrall' || (emit('sumLeave', x), false)); const sm = { id, t: SUMT[id] * ext(id), atkT: .9, uid: Math.random(), eat: n }; B.sums.push(sm); emit('summon', sm); emit('advFx', { id: 'colossus', n }); break; }
      case 'deadarmy': { const d = 12 * ext(id); B.buf.army = { v: v[0], t: d }; B.buf.thrallP = { v: Math.max(buf('thrallP'), v[0]), t: d }; B.arT = .3; emit('advFx', { id: 'deadarmy', d }); break; }
      default: { const sm = { id, t: SUMT[id] * ext(id), atkT: .9, uid: Math.random() }; B.sums.push(sm); emit('summon', sm); }
    }
    switch (pw('amulet')) {
      case 'paladin': later(.4, () => { const a = foes(); emit('radiant', { k: 'nova', targets: a }); a.forEach(x => strike(x, pv('amulet'), { src: 'radiant', noRune: 1 })); }); break;
      case 'berserker': B.buf.radAtk = { v: pv('amulet'), t: pv('amulet', 1) }; break;
      case 'moonfang': B.buf.radHaste = { v: pv('amulet'), t: pv('amulet', 1) }; break;
      case 'pyromancer': later(.3, () => { const a = foes(); emit('radiant', { k: 'nova', targets: a }); a.forEach(x => dot(x, 'burn', pv('amulet'), 2)); }); break;
      case 'hellknight': foes().forEach(x => corrupt(x, pv('amulet'))); break;
      case 'sharpshooter': for (let i = 0; i < pv('amulet', 1); i++) later(.3 + i * .12, () => { const a = foes(); if (!a.length) return; const t = a.find(x => x.mark > 0) || toughest(a); emit('arrowDrop', { m: t }); strike(t, pv('amulet'), { src: 'radiant', noRune: 1, alwaysCrit: 1 }); }); break;
    }
  }
  function sumAI(dt) {
    for (const x of B.sums) {
      x.t -= dt; x.atkT -= dt;
      if (x.t > 0 && x.atkT <= 0) { const m = foes()[0]; if (m && inReach(m)) { x.atkT = x.id === 'golem' || x.id === 'treant' || x.id === 'eldertreant' || x.id === 'bonecolossus' ? K.golemEvery : K.sumEvery; emit('sumSwing', x); later(.3, () => sumHit(x, m)); } }
    }
    B.sums = B.sums.filter(x => { if (x.t > 0) return true; emit('sumLeave', x); return false; });
  }
  function sumHit(x, m) {
    if (!alive(m)) return;
    if (x.id === 'thrall') { strike(m, K.thrallDmg, { src: 'thrall', mult: thrallM() }); return; }
    const v = V(x.id), mult = (1 + (st.sumDmg + buf('huntSum')) / 100) * (is('amulet', 'warden') || is('amulet', 'grovecaller') ? 1 + pv('amulet') / 100 : 1);
    if (x.id === 'eldertreant') { foes().forEach(t => strike(t, v[0], { src: x.id, mult })); return; }
    if (x.id === 'bonecolossus') { const mu = mult * thrallM() / (1 + (st.sumDmg + buf('huntSum')) / 100) * (1 + (x.eat || 0) * v[1] / 100); foes().forEach(t => { strike(t, v[0], { src: x.id, mult: mu }); dot(t, 'poison', v[0] / 5); }); return; }
    strike(m, v[0], { src: x.id, mult });
    if ((x.id === 'golem' || x.id === 'treant') && Math.random() * 100 < v[1]) root(m, 1.5);
    if (x.id === 'fox') dot(m, 'poison', v[1] * mult);
    if (x.id === 'squire') dot(m, 'bleed', v[2] * mult);
  }
  function heroDots(dt) {
    if (!H.dots.length) return;
    let d = 0;
    for (const x of H.dots) { d += x.dps * Math.min(dt, x.t); x.t -= dt; }
    H.dots = H.dots.filter(x => x.t > 0);
    if (H.ward > 0) { const ab = Math.min(H.ward, d); H.ward -= ab; d -= ab; if (H.ward <= 0) { H.ward = 0; emit('wardBreak', {}); } }
    d *= 1 - st.dr / 100;
    H.hp -= d; H.dotAcc = (H.dotAcc || 0) + d; H.dotT = (H.dotT || 0) + dt;
    if (H.dotT >= .5) { emit('heroDot', { d: H.dotAcc }); H.dotAcc = 0; H.dotT = 0; }
    if (H.hp <= 0 && !cheat()) heroDie();
  }
  function heroTick(dt) {
    for (const k in B.buf) { B.buf[k].t -= dt; if (B.buf[k].t <= 0) { delete B.buf[k]; if (k === 'fury') B.fury = null; if (k === 'seraph') seraphEnd(); if (k === 'wtree') { emit('advFx', { id: 'awakenEnd' }); sapBurst(100); } if (k === 'army') { emit('advFx', { id: 'armyEnd' }); sacrifice(99, V('deadarmy')[1], { src: 'deadarmy', mult: rsM() }); } } }
    if (buf('seraph') && (B.serT -= dt) <= 0) { B.serT = 1; const a = foes(); if (a.length) { const R = rsM(); emit('advFx', { id: 'seraphBeam', targets: a }); a.forEach(x => { strike(x, buf('seraph'), { src: 'seraphim', noRune: 1 }); dot(x, 'burn', buf('seraph') / 4 * R); }); } }
    if (buf('starFalcon') && (B.sfT -= dt) <= 0) { B.sfT = .5; const a = foes(); if (a.length) { const t = a.find(x => x.mark > 0) || toughest(a); emit('advFx', { id: 'starFalcon', m: t }); later(.15, () => strike(t, buf('starFalcon'), { src: 'heavensarrow', alwaysCrit: 1, noRune: 1 })); } }
    if (buf('stag') && (B.stagT -= dt) <= 0) { B.stagT = 1.5; const a = foes(); if (a.length) { const R = rsM(), bl = V('primalstag')[1]; emit('advFx', { id: 'stagStomp', targets: a }); a.forEach(x => { strike(x, buf('stag'), { src: 'primalstag', mult: 1 + (st.sumDmg + buf('huntSum')) / 100, noRune: 1 }); dot(x, 'poison', buf('stag') / 5 * R, 2); burst(x, 'poison', bl * R); }); } }
    if (buf('wtree') && (B.wtT -= dt) <= 0) { B.wtT = 1.5; const a = foes(), w = V('awaken'); if (a.length) { const R = rsM(); emit('advFx', { id: 'treeRoots', targets: a }); a.forEach(x => { strike(x, buf('wtree'), { src: 'awaken', noRune: 1 }); root(x, 1); dot(x, 'poison', w[1] * R, 2); }); } healHero(st.hp * w[2] / 100); }
    if (buf('dread') && (B.drT -= dt) <= 0) { B.drT = 1; const a = foes(); if (a.length) { emit('advFx', { id: 'dreadPulse', targets: a }); a.forEach(x => { strike(x, buf('dread'), { src: 'dreadaura', noRune: 1 }); corrupt(x); }); } }
    if (buf('throne') && (B.thT -= dt) <= 0) { B.thT = 1.5; const a = foes(), w = V('abyssthrone'); if (a.length) { emit('advFx', { id: 'throneFire', targets: a }); a.forEach(x => { strike(x, buf('throne'), { src: 'abyssthrone', noRune: 1 }); corrupt(x, w[1]); }); } }
    if (B.hpow && foes().length && H.hp > 0 && (B.hpT = (B.hpT ?? 2) - dt) <= 0) { B.hpT = B.hpow.t; holPulse(); }
    if (B.boss && B.boss.hol && B.phase === 'boss') holAfxTick(dt);
    if (buf('army') && (B.arT -= dt) <= 0) { B.arT = 1; if (foes().length) raise(1); }
    if (H.ward > 0) { H.wardT -= dt; if (H.wardT <= 0) { H.ward = 0; emit('wardBreak', {}); } }
    if (B.mkT > 0) B.mkT -= dt;
    if (foes().length && H.hp > 0) {
      if (B.thornT > 0) B.thornT -= dt;
      if (rad('helmet') && (B.rwT = (B.rwT ?? 2) - dt) <= 0) { B.rwT = K.radWardT; shieldHero(K.radWard, K.radWardT); emit('radiant', { k: 'halo' }); if (is('helmet', 'grovecaller')) gainSap(pv('helmet', 1)); if (is('helmet', 'necromancer')) raise(1); if (is('helmet', 'pyromancer')) { const a = foes(); emit('radiant', { k: 'nova', targets: a }); a.forEach(x => dot(x, 'burn', pv('helmet'), 2)); } }
      if (is('boots', 'pyromancer') && (B.rsT = (B.rsT ?? 3) - dt) <= 0) { B.rsT = 3; foes().filter(x => stacks(x, 'burn')).forEach(spreadDots); }
      if (is('boots', 'sharpshooter') && (B.rhT = (B.rhT ?? 1) - dt) <= 0) { B.rhT = K.radHasteEvery; B.buf.radHaste = { v: pv('boots'), t: K.radHasteT }; emit('radiant', { k: 'haste' }); }
      if (is('boots', 'u') && (B.rhT = (B.rhT ?? 1) - dt) <= 0) { B.rhT = K.radHasteEvery; B.buf.radHaste = { v: K.radHaste, t: K.radHasteT }; emit('radiant', { k: 'haste' }); }
      if (is('amulet', 'u') && (B.rnT = (B.rnT ?? 3) - dt) <= 0) { B.rnT = K.radNovaT; const a = foes(); emit('radiant', { k: 'nova', targets: a }); a.forEach(x => { strike(x, K.radNova, { src: 'radiant', noRune: 1, noCrit: 1 }); x.radT = K.radNovaMark; }); }
    }
    if (buf('halo') && (B.haloT -= dt) <= 0) { B.haloT = 1; if (H.ward > 0) { const p = H.ward / st.atk * buf('halo'); emit('advFx', { id: 'haloPulse' }); foes().forEach(x => strike(x, p, { src: 'sunhalo', noCrit: 1, noRune: 1 })); } }
    let heal = 0;
    for (const x of H.hot) { const u = Math.min(dt, x.t); heal += x.hps * u; x.t -= dt; }
    H.hot = H.hot.filter(x => x.t > 0);
    if (heal > 0) healHero(heal);
    if (H.healAcc > 0 && (!H.hot.length || (H.healT = (H.healT || 0) + dt) > .6)) { emit('heal', { v: H.healAcc }); H.healAcc = 0; H.healT = 0; }
    for (let i = 0; i < 3; i++) {
      const id = s.load.flex[i]; if (!id) continue;
      if (B.cds[id] === undefined) B.cds[id] = CD(id) * K.cdStart / 100;
      B.cds[id] -= dt * (buf('godstorm') ? 3 : 1);
      if (B.cds[id] <= 0) { B.cds[id] = 0; tryCast(id); }
    }
  }
  function runQ(dt) {
    if (!B.q.length) return;
    const due = [];
    for (const x of B.q) { x.t -= dt; if (x.t <= 0) due.push(x); }
    B.q = B.q.filter(x => x.t > 0);
    for (const x of due) x.f();
  }
  const zoneOf = n => ZONES[Math.floor((n - 1) / 10)];
  const isChapter = n => n % 10 === 0;
  function recalc() { B.hpow = holPow(s); const hpPct = B.hero.hp / st.hp; st = stats(s, s.eq, B.boss && B.boss.trial && B.boss.trial.mode === 'rift' ? riftMods().boon.k : null); B.hero.hp = Math.min(st.hp, Math.max(1, hpPct * st.hp)); emit('stats', st); }
  function mkMon(k, n, mult = {}, x = 440, slot = 0) {
    const d = MON[k];
    const hp = mhp(n) * d.hp * (mult.hp || 1);
    const m = { id: Math.random(), k, x, tx: SLOTX[slot] ?? SLOTX[2] + 50 * (slot - 2), hp, max: hp, atk: matk(n) * d.atk * (mult.atk || 1), spd: d.spd, hit: d.hit, atkT: rnd(.3, 1.2), swing: -1, stun: 0, elite: !!mult.elite, sc: mult.sc || 1, arrived: false, b: d.b || null, castT: rnd(1.5, 3) };
    if (d.b === 'armor') m.dr = K.armorDr / 100;
    if (d.dm) { m.dm = d.dm; if (d.dm === 'ward') m.shield = m.max * K.dmWard / 100; }
    if (B.hol) m.shade = 1;
    return m;
  }
  function spawnWave() {
    const n = s.stage, z = zoneOf(n), inZ = (n - 1) % 10;
    const pool = z.mons.slice(0, Math.min(5, 2 + Math.floor(inZ / 2)));
    const cnt = n <= 2 ? 1 + (Math.random() < .5 ? 1 : 0) : n <= 5 ? 2 : 2 + (Math.random() < .5 ? 1 : 0);
    B.mons = Array.from({ length: cnt }, (_, i) => mkMon(pick(pool), n, {}, 430 + i * 60, i)); B.undy = 0;
    if (s.curseOn && !s.farm || s.curseOn && Math.random() < .5) for (const m of B.mons) if (Math.random() * 100 < K.cursedChance) { m.cursed = 1; m.hp = m.max = m.max * K.cursedHp; m.atk *= K.cursedAtk; m.sc = 1.12; break; }
    reslot();
    B.wave++;
    B.phase = 'fight';
    emit('wave', { wave: B.wave, mons: B.mons });
  }
  function petAI(dt) {
    if (B.flock && B.flock.length) flockAI(dt);
    for (let i = 0; i < 2; i++) {
      const id = s.petEq[i]; if (!id || !s.pets[id] || (i === 1 && s.best < K.pet2Stage)) continue;
      const P = PETS[id], lv = s.pets[id].lv;
      B.pets[i] = (B.pets[i] ?? (.6 + i * .7)) - dt;
      if (B.pets[i] > 0) continue;
      const f = foes(); if (!f.length || !f.some(inReach)) { B.pets[i] = .3; continue; }
      B.pets[i] = K.petEvery * (1 + i * .12);
      const m = f[0], pct = petAtk(id, lv, s.pets[id].evo), o = { src: 'pet', noCrit: 0 };
      const tg = P.fx === 'chain' || P.fx === 'ink' || P.fx === 'rend' || P.fx === 'spores' ? f.slice(0, 3) : P.fx === 'blaze' ? f.slice(0, 2) : P.fx === 'breath' || P.fx === 'storm' || P.fx === 'frost' ? f : P.fx === 'gaze' ? [toughest(f)] : [m];
      const pw = P.rp && (B.prad[i] = (B.prad[i] || 0) + 1) >= K.petRadEvery;
      if (pw) B.prad[i] = 0;
      emit('petSwing', { i, id, m, targets: tg });
      later(.35, () => {
        for (const t of tg) {
          if (!alive(t)) continue;
          strike(t, pct, o);
          switch (P.fx) {
            case 'chill': chill(t); break;
            case 'burn': dot(t, 'burn', pct * .6); break;
            case 'mark': mark(t, 4); break;
            case 'chain': case 'storm': shock(t); break;
            case 'bleed': dot(t, 'bleed', pct * .5); break;
            case 'poison': dot(t, 'poison', pct * .3, 2); break;
            case 'ink': dot(t, 'poison', pct * .25); break;
            case 'root': root(t, K.petRoot); break;
            case 'freeze': chill(t, 2); break;
            case 'blaze': dot(t, 'burn', pct * .7); break;
            case 'frost': chill(t); break;
            case 'spark': shock(t, 2); break;
            case 'rend': dot(t, 'bleed', pct * .5); break;
            case 'spores': dot(t, 'poison', pct * .25, 2); break;
            case 'gaze': mark(t, 6); break;
            case 'gloom': corrupt(t, 2); break;
          }
        }
        if (P.fx === 'heal') healHero(st.hp * .012);
        if (P.fx === 'shield') shieldHero(K.petShield, 4);
        if (P.fx === 'bulwark') shieldHero(K.petShield * 1.6, 5);
        if (P.fx === 'rally') for (const x of B.sums) x.t += 1;
      });
      if (pw) petPow(i, id, pct);
    }
  }
  function petPow(i, id, pct) {
    const k = PETS[id].rp, a = foes();
    emit('petPow', { i, id, k, targets: a });
    later(.5, () => {
      const f = foes(); if (!f.length && k !== 'sanctuary' && k !== 'flock') return;
      switch (k) {
        case 'sunfall': f.forEach(t => { strike(t, pct, { src: 'pet', noRune: 1, big: 1 }); dot(t, 'burn', pct, 2); }); break;
        case 'polarnight': f.forEach(t => { if (!alive(t)) return; strike(t, pct * .5, { src: 'pet', noRune: 1 }); if (alive(t)) { freeze(t); t.vuln = K.petVuln; t.vulnT = K.freezeT + 1; } }); break;
        case 'thunderhead': f.forEach(t => shock(t, 2)); if (alive(f[0])) overload(f[0]); break;
        case 'cuts': for (let j = 0; j < 6; j++) later(j * .08, () => { const g = foes(); if (!g.length) return; const t = g[j % g.length]; strike(t, pct * .5, { src: 'pet', noRune: 1 }); dot(t, 'bleed', pct * .4); }); break;
        case 'nova': f.forEach(t => dot(t, 'poison', pct * .25, 3)); break;
        case 'stars': f.forEach(t => { mark(t, 8); strike(t, pct, { src: 'pet', noRune: 1, alwaysCrit: 1, big: 1 }); }); break;
        case 'sanctuary': shieldHero(K.petShield * 5, 6, 60); break;
        case 'hellgate': f.forEach(t => corrupt(t, 3)); { const g = foes().filter(t => t.corr > 0); if (g.length) erupt(g.reduce((x, y) => y.corr > x.corr ? y : x)); } break;
        case 'flock': B.flock = B.flock || []; while (B.flock.length < K.flockN) { const x = { t: K.flockT, atkT: rnd(.2, .8), uid: Math.random() }; B.flock.push(x); emit('flock', x); } for (const x of B.flock) x.t = K.flockT; break;
      }
    });
  }
  function flockAI(dt) {
    for (const x of B.flock) {
      x.t -= dt; x.atkT -= dt;
      if (x.t > 0 && x.atkT <= 0) { const m = foes()[0]; if (m && inReach(m)) { x.atkT = K.sumEvery; emit('flockSwing', x); later(.25, () => { if (alive(m)) strike(m, K.flockDmg, { src: 'flock', mult: 1 + (st.sumDmg + buf('huntSum')) / 100 }); }); } }
    }
    B.flock = B.flock.filter(x => { if (x.t > 0) return true; emit('flockLeave', x); return false; });
  }
  function bossN() { return B.hol ? B.hol.n : B.boss && B.boss.trial ? B.boss.trial.n : B.boss && B.boss.towerF ? towerN(B.boss.towerF) : s.stage; }
  function giveRadiant() {
    const has = x => [s.eq[x], s.pending, ...s.radQ].some(i => i && i.r === 7 && i.slot === x);
    const sl = RSLOT.find(x => !has(x)) || RSLOT[(s.radN || 0) % RSLOT.length];
    const it = rollItem(s, Math.max(1, s.best), sl, 7);
    it.name = 'Radiant ' + it.name.split(' ').slice(1).join(' '); it.pow = sl;
    s.radN = (s.radN || 0) + 1;
    give(it); emit('radiant', { it }); return it;
  }
  function give(it) { if (s.pending) s.radQ.push(it); else s.pending = it; return it; }
  function startTower() {
    if (B.boss || B.hol || B.wantHol || s.best < K.towerStage || s.tower >= K.towerMax) return false;
    B.wantTower = true; B.wave = K.waves;
    if (B.phase === 'fight') { B.mons = []; B.q = []; B.phase = 'walk'; B.t = .3; }
    emit('challenge', {}); return true;
  }
  function spawnTower() {
    const f = s.tower + 1, n = towerN(f), foe = towerFoe(f), mod = towerMod(f);
    B.hero.hp = st.hp; B.hero.swing = -1; B.mons = [];
    if (towerBoss(f)) {
      const def = BOSS[foe.k], hp = mhp(n) * def.hpM * K.towerHp * towerHpM(f);
      B.boss = { id: 'boss', k: foe.k, chapter: 1, towerF: f, name: foe.name, x: 280, tx: 280, reach: 80, hp, max: hp, atk: matk(n) * K.bossAtk * towerAtkM(f), def, basicT: 2, bigT: 6, tele: 0, act: null, actT: 0, shield: 0, shieldMax: 0, dr: 0, shellT: def.shell ? 7 : 0, enraged: false, addsDone: false, shieldDone: false, stun: 0, arrived: true, sc: 1 };
      B.timer = K.towerBossTime; B.phase = 'bossIntro'; B.t = def.enter;
    } else {
      const m = mkMon(foe.k, n, { hp: K.eliteHp * K.towerHp * towerHpM(f) * (mod.id === 'giant' ? 1.6 : 1), atk: K.eliteAtk * towerAtkM(f) * (mod.id === 'giant' ? 1.2 : 1), elite: 1, sc: mod.id === 'giant' ? 1.85 : 1.5 }, 430, 0);
      m.tx = 250;
      if (mod.id === 'swift') m.spd *= 1.4;
      if (mod.id === 'armored') m.dr = .3;
      if (mod.id === 'regen') m.regen = .015;
      Object.assign(m, { name: mod.n + ' ' + foe.name, towerF: f, mod: mod.id, bigT: 6, tele: 0, act: null, actT: 0, basicT: 1.5, shield: 0 });
      B.boss = m; B.timer = K.towerTime; B.phase = 'bossIntro'; B.t = 1.4;
    }
    resetForm(); B.undy = 0; emit('bossStart', B.boss);
  }
  function endTower(win) {
    const f = B.boss.towerF;
    if (win) {
      const r = towerReward(f, s.best);
      r.gold = Math.round(r.gold * LIVE.gold); s.tower = Math.max(s.tower, f); s.gold += r.gold; s.sChests += r.sChests; s.eggs += r.eggs; dly('tower'); sp(K.spTower); tix(K.tixTower);
      r.ce = ceB(towerBoss(f) ? K.ceTowerBoss : K.ceTower); s.curse += r.ce; s.tot.curse = (s.tot.curse || 0) + r.ce;
      if (radFloor(f)) r.rad = giveRadiant();
      if (f > K.rsFloor) { const c = rsCatch(); if (c) r.rs = c; }
      if (s.towerAuto && s.tower < K.towerMax) B.wantTower = true;
      recalc();
      emit('towerWin', { f, ...r });
    } else { if (s.towerAuto) s.towerAuto = false; emit('towerFail', { f }); }
    B.boss = null; B.mons = []; B.wave = 0; B.q = [];
    B.phase = 'walk'; B.t = 2;
    B.hero.hp = st.hp; B.hero.stun = 0; B.hero.dots = [];
  }
  function startBoss() {
    const n = s.stage, z = zoneOf(n);
    B.hero.hp = st.hp; B.hero.swing = -1; B.mons = [];
    if (isChapter(n)) {
      const def = BOSS[z.boss];
      const hp = mhp(n) * def.hpM;
      B.boss = { id: 'boss', k: z.boss, chapter: 1, name: z.bossName, x: 280, tx: 280, reach: 80, hp, max: hp, atk: matk(n) * K.bossAtk, def, basicT: 2, bigT: 6, tele: 0, act: null, actT: 0, shield: 0, shieldMax: 0, dr: 0, shellT: def.shell ? 7 : 0, enraged: false, addsDone: false, shieldDone: false, stun: 0, arrived: true, sc: 1 };
      B.timer = K.bossTime;
      B.phase = 'bossIntro'; B.t = def.enter;
    } else {
      const k = z.mons[(n * 3) % z.mons.length];
      const m = mkMon(k, n, { hp: K.eliteHp, atk: K.eliteAtk, elite: 1, sc: 1.5 }, 430, 0);
      m.tx = 250;
      Object.assign(m, { name: 'Elite ' + MON[k].n, bigT: 6, tele: 0, act: null, actT: 0, basicT: 1.5, shield: 0, dr: 0 });
      B.boss = m;
      B.timer = K.eliteTime;
      B.phase = 'bossIntro'; B.t = 1.4;
    }
    resetForm(); B.undy = 0; emit('bossStart', B.boss);
  }
  function endBoss(win) {
    const b = B.boss;
    if (b && b.hol) { endHol(win); return; }
    if (b && b.towerF) { endTower(win); return; }
    if (b && b.trial) { endTrial(win); return; }
    if (win) {
      const n = s.stage;
      const ch = b.chapter ? K.bossChests : K.eliteChests, sch = b.chapter ? K.bossSChests : K.eliteSChests;
      s.chests += ch; s.sChests += sch;
      const eggs = s.best >= K.petStage || n >= K.petStage ? (b.chapter ? K.bossEggs : Math.random() * 100 < K.eliteEggChance ? 1 : 0) : 0; s.eggs += eggs;
      const gold = Math.round(g(n) * (b.chapter ? K.bossGold : K.eliteGold) * (1 + st.gold / 100) * LIVE.gold), xp = Math.round(xpk(n) * (b.chapter ? K.bossXp : K.eliteXp) * (1 + st.xp / 100));
      s.gold += gold; addXp(xp); dly('bosses'); sp(b.chapter ? K.spChapter : K.spBoss); if (b.chapter) tix(K.tixChapter); else if (Math.random() * 100 < K.tixBoss) tix(1); s.tot.bosses = (s.tot.bosses || 0) + 1; if (b.chapter) s.tot.chapters = (s.tot.chapters || 0) + 1;
      let ce = 0; const fresh = !s.curseOn && n >= K.curseStage && !!b.chapter;
      if (fresh) s.curseOn = 1;
      if (s.curseOn) { ce = ceB(ceBossGain(n, b.chapter)); s.curse += ce; s.tot.curse = (s.tot.curse || 0) + ce; }
      emit('bossWin', { gold, xp, chests: ch, sChests: sch, eggs, chapter: !!b.chapter, stage: n, ce });
      if (fresh) emit('curseReady', { ce });
      const was = s.best;
      s.best = Math.max(s.best, n);
      if (curseUp(s)) recalc();
      if (was < K.petStage && s.best >= K.petStage) emit('petsReady', {});
      if (was < K.towerStage && s.best >= K.towerStage) emit('towerReady', {});
      if (was < K.holStage && s.best >= K.holStage) emit('holReady', {});
      if (was < K.advStage && s.best >= K.advStage && s.cls !== 'novice' && !s.adv) emit('advReady', {});
      if (was < K.ascStage && s.best >= K.ascStage && s.adv && !s.asc) emit('ascReady', {});
      if (was < K.rascStage && s.best >= K.rascStage && ascOn(s) && !s.rasc) emit('rascReady', {});
      if (n >= CLIMB && b.chapter && !s.won) { s.won = 1; emit('riftReady', {}); }
      if (n >= MAXSTAGE && b.chapter && !s.hellWon) { s.hellWon = 1; for (const x of FINALE) s.cos.own[x] = 1; emit('finale', { got: FINALE }); }
      if (n < MAXSTAGE) { s.stage = n + 1; s.farm = false; emit('stage', { stage: s.stage, newZone: isChapter(n) }); }
      else { s.farm = true; emit('stage', { stage: s.stage, end: true }); }
    } else {
      s.farm = true;
      emit('bossFail', { stage: s.stage });
    }
    B.boss = null; B.mons = []; B.wave = 0; B.q = [];
    B.phase = 'walk'; B.t = win ? 2.2 : 2;
    B.hero.hp = st.hp; B.hero.stun = 0; B.hero.dots = [];
  }
  function addXp(x) {
    x = Math.round(x * LIVE.xp); s.xp += x;
    let up = 0;
    while (s.xp >= xpNeed(s.lvl)) { s.xp -= xpNeed(s.lvl); s.lvl++; up++; }
    if (up) { recalc(); B.hero.hp = st.hp; emit('levelUp', { lvl: s.lvl }); }
  }
  function front() {
    const all = B.boss ? [...B.mons.filter(m => !m.dead), B.boss] : B.mons.filter(m => !m.dead);
    return all.filter(m => m.hp > 0).sort((a, b) => a.x - b.x)[0];
  }
  function dmgTo(m, amt, pierce) {
    if (m.dr && !pierce) amt *= 1 - m.dr;
    if (m.adr) amt *= 1 - m.adr;
    if (m.shield > 0 && !pierce) { const ab = Math.min(m.shield, amt); m.shield -= ab; amt -= ab; if (m.shield <= 0) emit('shieldBreak', m); }
    m.hp -= amt;
    return amt;
  }
  function reslot() {
    const live = B.mons.filter(x => !x.dead && x.hp > 0), melee = live.filter(x => x.b !== 'ranged').sort((p, q) => p.x - q.x), far = live.filter(x => x.b === 'ranged');
    melee.forEach((x, i) => { x.tx = SLOTX[Math.min(i, 2)] + Math.max(0, i - 2) * 50; });
    far.forEach((x, i) => { x.tx = melee.length ? Math.max(BACKX, melee[melee.length - 1].tx + 60) + i * 46 : SLOTX[Math.min(i, 2)] + Math.max(0, i - 2) * 50; });
  }
  function kill(m) {
    if (m.dm === 'rise' && !m.rose && m !== B.boss) { m.rose = 1; m.hp = m.max * K.dmRise / 100; m.stun = Math.max(m.stun || 0, .8); m.dots = []; emit('monRise', { m }); return; }
    if (m === B.boss && m.def && m.def.reborn && !m.reborn) { m.reborn = 1; m.hp = m.max * m.def.reborn; m.shield = 0; m.dr = 0; m.enraged = true; m.dots = []; m.act = 'wait'; m.actT = 2.4; B.timer += K.rebornTime; emit('bossReborn', { b: m }); emit('bossAct', { b: m, anim: 'reborn' }); return; }
    if (m === B.boss && m.undying && !m.undid) { m.undid = 1; m.hp = m.max * K.holUndy / 100; m.shield = 0; m.enraged = true; m.dots = []; m.act = 'wait'; m.actT = 1.6; emit('holRise', { b: m }); emit('bossAct', { b: m, anim: 'roar' }); return; }
    m.dead = true;
    if (!m.mini && !(m === B.boss && m.hol)) s.codex[m.k] = (s.codex[m.k] || 0) + 1;
    if (m !== B.boss && m.dots && m.dots.length) spreadDots(m);
    if (m === B.boss) { emit('kill', { m, gold: 0, xp: 0 }); endBoss(true); return; }
    if (necro() && (m.raiseSure || Math.random() * 100 < K.raise + st.raise)) raise(1, m);
    if (m.b === 'split' && !m.mini) {
      const kids = [-22, 26].map((dx, i) => { const c = mkMon(m.k, s.stage, { hp: K.splitHp / 100, atk: .6, sc: .62 }, m.x + dx, i); c.mini = 1; c.b = null; c.arrived = true; c.atkT = rnd(.6, 1.2); c.hp = c.max = m.max * K.splitHp / 100; return c; });
      B.mons.push(...kids);
      emit('monSplit', { m, kids });
    }
    if (B.boss && B.boss.trial && B.boss.trial.mode === 'ranch') ranchDrop(m, B.boss.trial);
    if (m.dm === 'imps' && !m.mini) {
      const kids = Array.from({ length: K.dmImps }, (_, i) => { const c = mkMon('hellimp', s.stage, { sc: .9 }, m.x - 20 + i * 40, i); c.mini = 1; c.arrived = true; c.atkT = rnd(.6, 1.2); return c; });
      B.mons.push(...kids);
      emit('monSplit', { m, kids, imps: 1 });
    }
    reslot();
    const n = s.stage, cut = m.mini ? .5 : 1;
    const gold = Math.round(g(n) * cut * (1 + st.gold / 100) * LIVE.gold * rnd(1 - K.killGoldSpread / 100, 1 + K.killGoldSpread / 100)), xp = Math.round(xpk(n) * cut * (1 + st.xp / 100));
    s.gold += gold; addXp(xp); s.tot.kills++; dly('kills'); if (m.cursed) dly('elites'); sp(K.spKill);
    const chest = Math.random() * 100 < K.chestDrop;
    if (chest) s.chests++;
    let ce = 0; if (m.cursed) { ce = ceB(ceEliteGain(n)); s.curse += ce; s.tot.curse = (s.tot.curse || 0) + ce; }
    emit('kill', { m, gold, xp, chest, ce });
  }
  function resolveSwing() {
    const m = alive(H.tgt) ? H.tgt : front();
    if (!m || !inReach(m)) return;
    if (H.cur === s.load.core && coreReady()) { H.mana -= coreCost(); doCore(H.cur, m); }
    else doBasic(s.load.basic, m);
  }
  function monStrike(m, mult = 1, big = false) {
    if (B.hero.hp <= 0) return;
    const hw = H.ward > 0;
    if (!big && Math.random() * 100 < st.dodge) { emit('dodge', { m }); return; }
    const gol = B.sums.find(x => x.id === 'golem' || x.id === 'treant' || x.id === 'bonecolossus');
    if (gol && !big && Math.random() * 100 < K.golemBlock) { emit('block', { m, by: gol }); return; }
    let d = m.atk * mult * rnd(.9, 1.1) * (1 - st.dr / 100) * (1 - buf('dr') / 100) * (bear() ? 1 - K.bearDr / 100 : wraith() ? 1 - K.wraithDr / 100 : 1);
    if (B.sums.some(x => x.id === 'squire')) d *= 1 - V('squire')[1] / 100;
    if (H.ward > 0) {
      const ab = Math.min(H.ward, d); H.ward -= ab; d -= ab;
      emit('wardHit', { m, ab });
      const ref = H.wardRef, bl = H.wardBl; if (ref) later(.1, () => { strike(m, ref, { src: 'ward', noCrit: 1 }); if (bl) dot(m, 'bleed', ref); });
      if (H.ward <= 0) { H.ward = 0; emit('wardBreak', {}); }
    }
    B.hero.hp -= d;
    emit('heroHurt', { m, d, big });
    if ((m.dm === 'drain' || m.vamp) && alive(m)) { const v = d * (m.vamp ? K.holVamp : K.dmDrain) / 100; m.hp = Math.min(m.max, m.hp + v); emit('monDrain', { m, v }); }
    if ((m.dm === 'brand' || m.brand) && d > 0) { H.dots.push({ dps: d * K.dmBrand / 100 / K.dmBrandT, t: K.dmBrandT }); emit('heroBrand', { m }); }
    const back = (p, f) => later(.08, () => { if (!alive(m)) return; emit('radiant', { k: 'thorns', m }); if (p) strike(m, p, { src: 'radiant', noRune: 1 }); if (f) f(); });
    switch (pw('armor')) {
      case 'paladin': if (hw) back(0, () => dot(m, 'burn', pv('armor'))); break;
      case 'berserker': fury(3); back(pv('armor')); break;
      case 'sharpshooter': B.rcrit = Math.max(B.rcrit || 0, pv('armor')); break;
      case 'warden': back(0, () => dot(m, 'poison', pv('armor'))); break;
      case 'pyromancer': back(0, () => dot(m, 'burn', pv('armor'))); break;
      case 'stormcaller': back(pv('armor'), () => shock(m)); break;
      case 'moonfang': if (bear()) { fury(3); back(pv('armor')); } break;
      case 'grovecaller': back(0, () => { root(m, 1); dot(m, 'poison', pv('armor')); }); break;
      case 'hellknight': back(0, () => { corrupt(m, pv('armor')); dot(m, 'burn', pv('armor', 1)); }); break;
      case 'necromancer': back(0, () => { dot(m, 'poison', pv('armor')); if (Math.random() * 100 < pv('armor', 1)) raise(1); }); break;
    }
    if (is('helmet', 'stormcaller') && hw && alive(m)) shock(m);
    if (is('armor', 'u')) B.thornT = K.radThornT;
    if (is('armor', 'u') && alive(m)) later(.08, () => { if (alive(m)) { emit('radiant', { k: 'thorns', m }); strike(m, K.radThorns, { src: 'radiant', noRune: 1, noCrit: 1 }); } });
    if (B.hero.hp <= 0) cheat();
    if (B.hero.hp <= 0 && rad('belt') && !B.undy) {
      B.undy = 1; B.hero.hp = st.hp * K.radUndy / 100; emit('radiant', { k: 'undying' });
      switch (pw('belt')) {
        case 'paladin': shieldHero(pv('belt', 1), 6); break;
        case 'pyromancer': { const a = foes(); emit('radiant', { k: 'nova', targets: a }); a.forEach(x => { strike(x, pv('belt', 1), { src: 'radiant', noRune: 1 }); dot(x, 'burn', pv('belt', 1) / 4); }); break; }
        case 'stormcaller': { const a = foes(); if (a.length) overload(a[0]); break; }
        case 'moonfang': if (B.form !== 'bear') { B.form = 'bear'; emit('form', { form: 'bear' }); } break;
        case 'hellknight': foes().forEach(x => { if (x.corr > 0) erupt(x); }); break;
        case 'necromancer': raise(pv('belt', 1)); break;
      }
    }
    if (st.counter && Math.random() * 100 < st.counter && alive(m)) {
      const c = dmgTo(m, st.atk * K.counterDmg / 100);
      emit('counter', { m, d: c });
      if (m.hp <= 0) kill(m);
    }
    if (B.hero.hp <= 0) heroDie();
  }
  function seraphEnd() {
    const w = H.ward; if (!(w > 0)) return;
    const a = foes(), p = w / st.atk * V('seraphim')[2]; emit('advFx', { id: 'seraphEnd', targets: a });
    a.forEach(x => strike(x, p, { src: 'seraphim', noRune: 1, noCrit: 1 }));
  }
  function cheat() {
    if (buf('deathless')) { B.hero.hp = 1; return true; }
    if (buf('rebirth')) { delete B.buf.rebirth; B.hero.hp = st.hp / 2; const a = foes(), v = V('rebirth'); emit('advFx', { id: 'reborn', targets: a }); a.forEach(x => { strike(x, v[0], { src: 'rebirth', noRune: 1 }); dot(x, 'burn', v[2] * rsM(), 2); }); return true; }
    return false;
  }
  function hazard(dt) {
    if (B.ashT > 0) B.ashT -= dt;
    const z = zoneOf(s.stage);
    if (!z.hz || B.hol || B.boss && (B.boss.towerF || B.boss.trial)) { B.hz = null; return; }
    if (B.hz) { B.hz.t -= dt; if (B.hz.t <= 0) { const h = B.hz; B.hz = null; hazardHit(h); } return; }
    B.hzT = (B.hzT ?? K.hzEvery * .6) - dt;
    if (B.hzT > 0) return;
    B.hzT = K.hzEvery * rnd(.8, 1.2);
    const [k, name] = pick(z.hz);
    B.hz = { k, name, t: K.hzWarn };
    emit('hazardWarn', { k, name, t: K.hzWarn, c: z.c });
  }
  function hazardHit({ k, name }) {
    const a = matk(s.stage), hit = v => { const d = v * (1 - st.dr / 100); H.hp -= d; return d; };
    let d = 0;
    if (k === 'strike') { if (Math.random() * 100 < st.dodge) { emit('dodge', {}); return; } d = hit(a * K.hzStrike); }
    else if (k === 'burn') H.dots.push({ dps: a * K.hzBurn / K.hzBurnT, t: K.hzBurnT });
    else if (k === 'bind') { H.stun = Math.max(H.stun, K.hzBind); H.swing = -1; }
    else if (k === 'ash') B.ashT = K.hzAshT;
    else if (k === 'erupt') {
      d = hit(a * K.hzErupt);
      for (const m of B.mons) if (alive(m)) { m.hp -= m.max * K.hzEruptM / 100; if (m.hp <= 0) kill(m); }
    }
    emit('hazard', { k, name, d, c: zoneOf(s.stage).c });
    if (H.hp <= 0 && !cheat()) heroDie();
  }
  function heroDie() {
    B.hero.hp = 0;
    emit('heroDie', {});
    B.sums.forEach(x => emit('sumLeave', x)); B.sums = []; B.q = []; H.ward = 0; H.hot = []; H.dots = []; H.stun = 0; H.sap = 0;
    if (B.boss) { B.phase = 'dead'; B.t = 2; B.failBoss = true; }
    else { B.phase = 'dead'; B.t = 1.8; B.failBoss = false; }
  }
  function bossAI(b, dt) {
    if (b.haste) dt *= b.haste;
    if (b.regen && b.hp < b.max) b.hp = Math.min(b.max, b.hp + b.max * b.regen * dt);
    if (b.stun > 0) { b.stun -= dt; return; }
    if (b.root > 0) return;
    const sl = Math.max(b.slow > 0 ? b.slowP : 0, (b.chill || 0) * K.chillSlow); if (b.slow > 0) b.slow -= dt; if (sl) dt *= 1 - sl / 100;
    if (b.chapter) {
      const def = b.def, pct = b.hp / b.max;
      if (def.shieldAt && !b.shieldDone && pct <= def.shieldAt) { b.shieldDone = true; b.shield = b.shieldMax = b.max * def.shieldPct; emit('bossShield', { b, name: def.shieldName }); emit('bossAct', { b, anim: def.shieldAnim }); b.act = 'wait'; b.actT = 1.2; return; }
      if (def.addsAt && !b.addsDone && pct <= def.addsAt) { b.addsDone = true; B.mons.push(...[440, 480].map((x, i) => mkMon(def.adds, bossN(), { hp: K.addsHp * (B.hol ? holHpM(B.hol.f) : 1), atk: K.addsAtk * (B.hol ? holAtkM(B.hol.f) : 1) }, x, i))); emit('bossAdds', { b, mons: B.mons }); emit('bossAct', { b, anim: def.enrageAnim }); b.act = 'wait'; b.actT = 1.2; return; }
      if (!b.enraged && (pct <= (b.wrath ? .5 : def.enrageAt) || B.timer <= K.enrageTime)) { b.enraged = true; emit('bossEnrage', { b }); emit('bossAct', { b, anim: def.enrageAnim }); b.act = 'wait'; b.actT = 1.4; return; }
      if (def.dot) {
        b.dotT = (b.dotT ?? def.dot[0] * .5) - dt;
        if (b.act === 'dot') { b.actT -= dt; if (b.actT <= 0) { b.act = null; const [, , , dur, mult] = def.dot; H.dots.push({ dps: b.atk * mult / dur, t: dur }); emit('bossSpores', { b, dur }); } return; }
        if (b.dotT <= 0 && !b.act) { b.dotT = def.dot[0]; b.act = 'dot'; b.actT = def.dot[2]; emit('bossAct', { b, anim: def.dot[1] }); return; }
      }
      if (def.rain) {
        b.rainT = (b.rainT ?? def.rain[0] * .6) - dt;
        if (b.act === 'rain') { b.actT -= dt; if (b.actT <= 0) { b.act = null; const [, , , n, mult] = def.rain; emit('bossRain', { b, n, gap: .55, fall: .7 }); for (let i = 0; i < n; i++) later(.7 + i * .55, () => { if (B.boss === b && alive(b)) { emit('rainHit', { b }); monStrike(b, mult, true); } }); } return; }
        if (b.rainT <= 0 && !b.act) { b.rainT = def.rain[0]; b.act = 'rain'; b.actT = def.rain[2]; emit('bossAct', { b, anim: def.rain[1] }); return; }
      }
      if (def.shell) {
        b.shellT -= dt;
        if (b.act === 'shell') { b.actT -= dt; if (b.actT <= 0) { b.act = null; b.dr = 0; emit('bossAct', { b, anim: 'unshell' }); emit('bossShellEnd', { b }); } return; }
        if (b.shellT <= 0 && !b.act) { b.shellT = def.shell[0]; b.act = 'shell'; b.actT = def.shell[1]; b.dr = def.shell[2]; emit('bossAct', { b, anim: 'shell', hold: 1 }); emit('bossShell', { b }); return; }
      }
    }
    const sp = b.enraged ? K.enrageSpeed : 1;
    if (b.act === 'wait') { b.actT -= dt; if (b.actT <= 0) b.act = null; return; }
    if (b.act === 'tele') { b.actT -= dt; if (b.actT <= 0) { b.act = 'bigSwing'; b.actT = b.bigHit; emit('bossAct', { b, anim: b.bigAnim }); } return; }
    if (b.act === 'bigSwing') { b.actT -= dt; if (b.actT <= 0) { b.act = null; monStrike(b, b.bigMult, true); emit('bigImpact', { b }); if (b.chapter && b.def.freeze && H.hp > 0) { H.stun = Math.max(H.stun, b.def.freeze); H.swing = -1; emit('heroFreeze', { t: b.def.freeze }); } } return; }
    if (b.act === 'swing') { b.actT -= dt; if (b.actT <= 0) { b.act = null; monStrike(b, b.basicMult); } return; }
    b.bigT -= dt * sp; b.basicT -= dt * sp;
    if (b.bigT <= 0) {
      if (b.chapter) { const [an, hit, ev, mult, tele] = b.def.big; Object.assign(b, { bigAnim: an, bigHit: hit, bigMult: mult, bigT: ev }); b.act = 'tele'; b.actT = tele; }
      else { Object.assign(b, { bigAnim: 'attack', bigHit: b.hit, bigMult: 2.5, bigT: 7 }); b.act = 'tele'; b.actT = 1.3; }
      emit('telegraph', { b, d: b.actT });
      return;
    }
    if (b.basicT <= 0) {
      if (b.chapter) { const [an, hit, ev, mult] = b.def.basic; b.basicT = ev; b.basicMult = mult; b.act = 'swing'; b.actT = hit / sp; emit('bossAct', { b, anim: an, speed: sp }); }
      else { b.basicT = 1.6 / b.spd; b.basicMult = 1; b.act = 'swing'; b.actT = b.hit; emit('bossAct', { b, anim: 'attack' }); }
    }
  }
  function monAI(m, dt) {
    if (m.dead) return;
    if (m.x > m.tx) { m.x = Math.max(m.tx, m.x - 170 * dt); if (m.x - m.tx > 30 || m.swing < 0) return; }
    m.arrived = true;
    if (m.stun > 0) { m.stun -= dt; return; }
    if (m.root > 0) return;
    const sl = Math.max(m.slow > 0 ? m.slowP : 0, (m.chill || 0) * K.chillSlow); if (m.slow > 0) m.slow -= dt; if (sl) dt *= 1 - sl / 100;
    if (m.swing >= 0) { m.swing -= dt; if (m.swing < 0) { m.swing = -1; if (m.b === 'ranged') { emit('monShot', { m, t: K.shotTime }); later(K.shotTime, () => { if (alive(m)) monStrike(m); }); } else monStrike(m); } return; }
    if (m.b === 'heal' || m.b === 'shield') {
      m.castT -= dt;
      if (m.castT <= 0) {
        const allies = B.mons.filter(x => alive(x) && x !== m);
        if (m.b === 'heal') {
          const t = [m, ...allies].filter(x => x.hp < x.max).sort((p, q) => p.hp / p.max - q.hp / q.max)[0];
          if (t) { const v = Math.min(t.max - t.hp, t.max * K.healPct / 100); t.hp += v; m.castT = K.healEvery; emit('monCast', { m }); emit('monHeal', { m, t, v }); return; }
        } else {
          const t = allies.filter(x => !(x.shield > 0)).sort((p, q) => p.x - q.x)[0] || (m.shield > 0 ? null : m);
          if (t) { t.shield = t.max * K.shieldPct / 100; m.castT = K.shieldEvery; emit('monCast', { m }); emit('monShield', { m, t }); return; }
        }
        m.castT = 1;
      }
    }
    m.atkT -= dt;
    if (m.atkT <= 0) { m.atkT = K.monAtkEvery / m.spd; m.swing = m.hit; emit('monSwing', { m }); }
  }
  function step(dt) {
    s.tot.play += dt;
    if ((B.dayT = (B.dayT || 0) - dt) <= 0) { B.dayT = 30; dayCheck(); }
    if (!s.pending && s.radQ.length) s.pending = s.radQ.shift();
    if (s.gold > B.lastGold) s.tot.gold = (s.tot.gold || 0) + s.gold - B.lastGold; B.lastGold = s.gold;
    B.dayT = (B.dayT || 0) - dt; if (B.dayT <= 0) { B.dayT = 5; dayCheck(); }
    autoOpen(dt);
    if ((B.townT = (B.townT || 0) - dt) <= 0) { B.townT = 1; townTick(); }
    const h = B.hero;
    if (B.hol && !B.boss && B.phase !== 'dead' && (B.hol.t -= dt) <= 0) { emit('timeout', { hol: 1 }); endHol(false); return; }
    if (B.phase === 'walk') { B.t -= dt; if (B.t <= 0) { if (B.wantHol) { const f = B.wantHol; B.wantHol = 0; beginHol(f); } else if (B.hol) { if (B.hol.w >= K.holWaves) holBoss(); else holWave(); } else if (B.wantTower) { B.wantTower = false; spawnTower(); } else if (B.wantTrial) { const t = B.wantTrial; B.wantTrial = null; spawnTrial(t); } else if (B.wave >= K.waves && (!s.farm || s.retry || B.wantBoss)) { B.wantBoss = false; startBoss(); } else { if (B.wave >= K.waves) B.wave = 0; spawnWave(); } } return; }
    if (B.phase === 'bossIntro') { B.t -= dt; if (B.boss.x > B.boss.tx) B.boss.x = Math.max(B.boss.tx, B.boss.x - 200 * dt); if (B.t <= 0) B.phase = 'boss'; return; }
    if (B.phase === 'dead') { B.t -= dt; if (B.t <= 0) { if (B.failBoss) endBoss(false); else if (B.hol) endHol(false); else { h.hp = st.hp; B.wave = Math.max(0, B.wave - 1); B.mons = []; B.phase = 'walk'; B.t = .6; resetForm(); emit('respawn', {}); } } return; }
    runQ(dt);
    if (B.phase !== 'fight' && B.phase !== 'boss') return;
    tickDots(dt); if (B.phase !== 'fight' && B.phase !== 'boss') return;
    heroTick(dt); sumAI(dt); petAI(dt); if (B.phase !== 'fight' && B.phase !== 'boss') return;
    heroDots(dt); if (B.phase !== 'fight' && B.phase !== 'boss') return;
    hazard(dt); if (B.phase !== 'fight' && B.phase !== 'boss') return;
    if (st.regen) h.hp = Math.min(st.hp, h.hp + st.hp * st.regen / 100 * dt);
    if (B.phase === 'boss') {
      B.timer -= dt;
      if (B.timer <= 0) { emit('timeout', {}); B.phase = 'dead'; B.t = 1.2; B.failBoss = true; return; }
      if (B.boss.x > B.boss.tx) B.boss.x = Math.max(B.boss.tx, B.boss.x - 170 * dt);
      bossAI(B.boss, dt);
      if (!B.boss) return;
      if (B.boss.trial && B.boss.trial.mode === 'ranch') ranchSpawn(B.boss.trial, dt);
    }
    for (const m of B.mons) monAI(m, dt);
    if (B.phase !== 'fight' && B.phase !== 'boss') return;
    if (h.stun > 0) { h.stun -= dt; }
    else if (h.swing >= 0) { h.swing -= dt; if (h.swing < 0) { h.swing = -1; resolveSwing(); if (B.phase !== 'fight' && B.phase !== 'boss') return; } }
    else {
      h.atkT -= dt;
      const f = front();
      if (h.atkT <= 0 && f && inReach(f)) {
        const as = st.as * (1 + (buf('aspd') + buf('fury') + radAs() + rv(s.load.basic, 'swift')) / 100) * (B.ashT > 0 ? 1 - K.hzAsh / 100 : 1), core = coreReady();
        const combo = !core && Math.random() * 100 < st.combo && h.lastCombo !== true;
        h.lastCombo = combo;
        h.atkT = combo ? .05 : 1 / as;
        h.swing = (core ? .45 : .36) / Math.max(1, as);
        h.cur = core ? s.load.core : s.load.basic; h.tgt = f;
        emit('heroSwing', { speed: Math.max(1, as), combo, id: h.cur, core, m: f, dur: h.swing });
      }
    }
    if (B.phase === 'fight' && B.mons.every(m => m.dead || m.hp <= 0)) {
      B.mons = [];
      h.hp = Math.min(st.hp, h.hp + st.hp * K.waveHeal / 100);
      B.phase = 'walk'; B.t = .8;
      emit('waveClear', { wave: B.wave });
    }
  }
  function openChest() {
    if (s.chests <= 0 || s.pending) return null;
    s.chests--; s.tot.chests++;
    const it = rollItem(s, s.stage);
    if (it.r >= 5) s.tot.myth = (s.tot.myth || 0) + 1;
    dly('chests');
    s.pending = it;
    emit('chestOpen', { it, up: isUp(it) });
    return it;
  }
  const held = sl => s.eq[sl] && s.eq[sl].r >= 6 ? s.eq[sl].r : 0;
  const isUp = it => it.r >= held(it.slot) && cpWith(s, it) > st.cp;
  function equip() { const it = s.pending; if (!it) return; const old = s.eq[it.slot]; if (old) gain(sellVal(old)); s.eq[it.slot] = it; curseUp(s); s.pending = null; recalc(); emit('equip', { it, old }); }
  function sell() { const it = s.pending; if (!it) return; const v = sellVal(it); gain(v); s.pending = null; emit('sell', { it, v }); }
  function gain(v) { s.gold += v.gold; addXp(v.xp); }
  function autoOpen(dt) {
    if (!s.auto.on || s.pending) return;
    B.autoT -= dt;
    if (B.autoT > 0) return;
    B.autoT = K.autoOpenEvery * (1 - stuLv(s, 'quick_hinges') * .05);
    if (s.chests <= 0) return;
    const it = openChest();
    const up = isUp(it) && !s.lock[it.slot];
    if (up) { if (!s.auto.stop || s.auto.equip) { const cp = st.cp; equip(); emit('autoEquip', { it, gain: st.cp - cp }); } else { s.auto.on = false; emit('autoStop', { it, why: 'up' }); } }
    else if (it.r < s.auto.below || s.auto.weak) sell();
    else { s.auto.on = false; emit('autoStop', { it, why: 'rarity' }); }
  }
  function upChest() { if (s.chestLv >= K.chestMax) return; const c = chestCost(s.chestLv); if (s.gold < c) return; s.gold -= c; s.chestLv++; emit('chestUp', { lv: s.chestLv }); }
  function doTrain(k) { const lv = s.train[k]; if (lv >= TRAIN[k].max) return; const c = trainCost(k, lv); if (s.gold < c) return; s.gold -= c; s.train[k]++; dly('train'); recalc(); emit('train', { k }); }
  function challenge() { if (B.boss || B.hol) return; B.wantBoss = true; B.wave = K.waves; if (B.phase === 'fight') { B.mons = []; B.q = []; B.phase = 'walk'; B.t = .3; } emit('challenge', {}); }
  function addSkill(id) {
    const r = s.sk[id], sk = SD.byId[id];
    if (!r) {
      s.sk[id] = { lv: 1, c: 0 };
      let slot = -1;
      if (canUse(s, sk) && !['Basic', 'Core'].includes(sk.cat) && !s.load.flex.includes(id)) { const op = flexOpen(s); slot = s.load.flex.findIndex((x, i) => !x && op[i]); if (slot >= 0) { s.load.flex[slot] = id; B.cds[id] = CD(id) * K.cdStart / 100; } }
      recalc();
      return { id, isNew: true, lv: 1, c: 0, slot };
    }
    if (r.lv >= SD.MAXLV) { const gold = Math.round(g(s.best + 1) * K.dupeGold * (1 + sk.r)); s.gold += gold; return { id, max: true, lv: r.lv, gold }; }
    r.c++;
    let up = false;
    while (r.lv < SD.MAXLV && r.c >= copies(r.lv)) { r.c -= copies(r.lv); r.lv++; up = true; }
    if (r.lv >= SD.MAXLV) r.c = 0;
    if (up) recalc();
    return { id, lv: r.lv, c: r.c, up };
  }
  function openSkillChest() {
    if (s.sChests <= 0) return null;
    dly('schests');
    const id = rollSkill(s);
    if (!id) return null;
    s.sChests--; s.tot.skills++;
    const res = addSkill(id);
    if (Math.random() * 100 < K.runeDrop) res.rune = dropRune();
    emit('skillChest', res);
    return res;
  }
  const forgeable = () => Object.values(SD.RUNES).filter(r => { const sk = SD.byId[r.sk]; return canUse(s, sk) && s.sk[r.sk]; });
  function forgeRune(id) { const r = SD.RUNES[id]; if (!r || s.dust < K.forgeCost || !forgeable().includes(r) || (s.runes[id] && s.runes[id].lv >= SD.RUNEMAX)) return null; s.dust -= K.forgeCost; return dropRune(r); }
  function dropRune(force) {
    const pool = forgeable();
    if (!pool.length) return null;
    const r = force || pick(pool), o = s.runes[r.id];
    let res;
    if (!o) { s.runes[r.id] = { lv: 1, c: 0 }; res = { id: r.id, isNew: true, lv: 1 }; if (!s.runeEq[r.sk]) { s.runeEq[r.sk] = r.id; res.auto = true; } }
    else if (o.lv >= SD.RUNEMAX) { s.dust += K.dustMax; res = { id: r.id, max: true, lv: o.lv, dust: K.dustMax }; }
    else { o.c++; s.dust += K.dustDupe; let up = false; while (o.lv < SD.RUNEMAX && o.c >= SD.RUNECOPIES[o.lv - 1]) { o.c -= SD.RUNECOPIES[o.lv - 1]; o.lv++; up = true; } res = { id: r.id, up, lv: o.lv }; }
    recalc(); emit('rune', res);
    return res;
  }
  function equipRune(id) { const r = SD.RUNES[id]; if (!r || !s.runes[id]) return; s.runeEq[r.sk] = id; recalc(); emit('runes', {}); }
  function unequipRune(sk) { delete s.runeEq[sk]; recalc(); emit('runes', {}); }
  function buySkillChest() { const c = sChestCost(s); if (s.gold < c) return false; s.gold -= c; s.sChests++; s.tot.bought = (s.tot.bought || 0) + 1; emit('sChestBuy', {}); return true; }
  function upSkillChest() { if (s.sChestLv >= K.sChestMax) return; const c = sChestUpCost(s.sChestLv); if (s.gold < c) return; s.gold -= c; s.sChestLv++; emit('sChestUp', { lv: s.sChestLv }); }
  function equipSkill(id, slot) {
    const sk = SD.byId[id]; if (!sk || !s.sk[id] || !canUse(s, sk)) return false;
    if (sk.cat === 'Basic') s.load.basic = id;
    else if (sk.cat === 'Core') s.load.core = id;
    else {
      if (!flexOpen(s)[slot]) return false;
      const was = s.load.flex.indexOf(id);
      if (was >= 0) s.load.flex[was] = s.load.flex[slot];
      s.load.flex[slot] = id;
      if (was < 0) B.cds[id] = CD(id) * K.cdStart / 100;
    }
    recalc(); emit('loadout', {}); return true;
  }
  function unequipSkill(slot) { s.load.flex[slot] = null; recalc(); emit('loadout', {}); }
  function pickClass(cls) {
    if (s.cls !== 'novice' || !CLASS[cls] || !CLASS[cls].basic || s.lvl < K.classLv) return;
    s.cls = cls; s.tal = {};
    const c = CLASS[cls];
    for (const id of [c.basic, c.core]) if (!s.sk[id]) s.sk[id] = { lv: 1, c: 0 };
    s.load.basic = c.basic; s.load.core = c.core;
    H.mana = 0; recalc(); H.hp = st.hp;
    emit('class', { cls });
  }
  function grantAdv(a) { grantSk(SD.LIST.filter(x => x.adv === a && !x.asc)); s.advSk = true; }
  function grantAsc(a) { grantSk(SD.LIST.filter(x => x.asc === a && !x.rasc)); s.ascSk = true; }
  function grantRasc(a) { grantSk(SD.LIST.filter(x => x.rasc === a)); s.rascSk = true; rsCatch(); }
  function rsCopies(n) {
    const ids = SD.LIST.filter(x => x.rasc === s.rasc).map(x => x.id), got = {};
    const tot = id => { const o = s.sk[id] || { lv: 1, c: 0 }; let n = o.c; for (let l = 1; l < o.lv; l++) n += copies(l); return o.lv >= SD.MAXLV ? Infinity : n; };
    for (let i = 0; i < n; i++) { const id = ids.reduce((a, b) => tot(b) < tot(a) ? b : a); if (tot(id) === Infinity) break; addSkill(id); got[id] = (got[id] || 0) + 1; }
    return got;
  }
  function rsCatch() {
    if (!rascOn(s)) return null;
    let n = 0; const from = Math.max(K.rsFloor, s.rsF || 0);
    for (let f = from + 1; f <= s.tower; f++) n += towerBoss(f) ? K.rsCopyBoss : K.rsCopy;
    s.rsF = Math.max(from, s.tower);
    return n ? rsCopies(n) : null;
  }
  function grantSk(ids) {
    for (const x of ids) if (!s.sk[x.id]) s.sk[x.id] = { lv: 1, c: 0 };
    for (const x of ids) {
      if (x.cat === 'Basic') s.load.basic = x.id;
      else if (x.cat === 'Core') s.load.core = x.id;
      else if (!s.load.flex.includes(x.id)) {
        const op = flexOpen(s), old = s.load.flex.findIndex(y => y && SD.byId[y].cat === x.cat && SD.byId[y].cls === s.cls);
        const slot = old >= 0 ? old : s.load.flex.findIndex((y, i) => !y && op[i]);
        if (slot >= 0) { if (s.load.flex[slot]) delete B.cds[s.load.flex[slot]]; s.load.flex[slot] = x.id; }
      }
    }
  }
  function pickAsc(a) {
    if (!ASC[a] || ASC[a].of !== s.adv || !s.adv || ADV[s.adv].of !== s.cls || s.asc || s.best < K.ascStage) return;
    s.asc = a; grantAsc(a);
    recalc(); H.hp = st.hp;
    emit('asc', { asc: a });
  }
  function pickRasc(a) {
    if (!RASC[a] || !ascOn(s) || RASC[a].of !== s.asc || s.rasc || s.best < K.rascStage) return;
    s.rasc = a; grantRasc(a);
    recalc(); H.hp = st.hp;
    emit('rasc', { rasc: a });
  }
  function pickAdv(a, taken = []) {
    if (!ADV[a] || ADV[a].of !== s.cls || s.adv || s.best < K.advStage || taken.includes(a)) return;
    s.adv = a; grantAdv(a);
    recalc(); H.hp = st.hp;
    emit('adv', { adv: a });
  }
  function addTal(id) {
    const t = talsOf(s).find(x => x.id === id); if (!t) return;
    const r = s.tal[id] || 0;
    if (r >= t.max || talSpent(s) >= talPts(s) || talSpent(s) < TIERNEED[t.t]) return;
    s.tal[id] = r + 1; recalc(); emit('talent', { id });
  }
  function resetTal() { s.tal = {}; recalc(); emit('talent', {}); }
  function restore(id) {
    const b = HEARTH.find(x => x.id === id); if (!b || !hearthOpen(s, b) || hearthBuilt(s, b)) return false;
    const c = hearthCost(s, b); if (s.gold < c) return false;
    s.gold -= c; s.hearth[id] = 1; recalc(); emit('restore', { id }); return true;
  }
  function addStar(id, n = 1) {
    if (!STAR[id]) return 0;
    const k = Math.min(n, starPts(s) - starSpent(s), starMax(id) - (s.star[id] || 0)); if (k <= 0) return 0;
    s.star[id] = (s.star[id] || 0) + k; recalc(); return k;
  }
  function resetStar() { s.star = {}; recalc(); }
  function picksTick(now = Date.now()) {
    const per = pickEvery(s), mx = picksMax(s);
    if (s.picks >= mx) { s.pickT = now; return; }
    const n = Math.floor((now - (s.pickT || now)) / per); if (n <= 0) return;
    s.picks = Math.min(mx, s.picks + n); s.pickT = s.picks >= mx ? now : s.pickT + n * per;
  }
  const pickNext = (now = Date.now()) => s.picks >= picksMax(s) ? 0 : (s.pickT || now) + pickEvery(s) - now;
  function digState() { picksTick(); if (!s.dig) s.dig = newDig(1); return s.dig; }
  function digLoot(x, depth) {
    const dbl = Math.random() * 100 < stuLv(s, 'treasure_sense') * 6 ? 2 : 1, d = Math.floor((depth - 1) / 5);
    switch (x.l) {
      case 'gold': { const v = Math.round(g(Math.max(1, s.best)) * 12 * (1 + d * .2) * dbl); s.gold += v; return { k: 'gold', n: v }; }
      case 'dust': { const v = (1 + Math.floor(Math.random() * 3) + d) * dbl; s.dust += v; return { k: 'dust', n: v }; }
      case 'thread': { const v = (1 + Math.floor(Math.random() * 2) + Math.floor(d / 2)) * dbl; s.thread += v; return { k: 'thread', n: v }; }
      case 'ore': { const t = Math.min(4, 1 + (Math.random() < Math.min(.4, depth * .015) ? 1 : 0)), key = x.c + t; s.gems[key] = (s.gems[key] || 0) + dbl; return { k: 'gem', c: key, n: dbl }; }
      case 'herb': { const v = (1 + (Math.random() < .3 ? 1 : 0)) * dbl; s.herbs[x.c] = (s.herbs[x.c] || 0) + v; return { k: 'herb', c: x.c, n: v }; }
      case 'picks': { const v = 3 * dbl; s.picks += v; return { k: 'picks', n: v }; }
      case 'chest': { const v = 2 * dbl; s.chests += v; return { k: 'chest', n: v }; }
      case 'shard': { const v = 2 * dbl; s.rshard += v; return { k: 'shard', n: v }; }
      case 'fossil': { const v = 5 * dbl; s.rshard += v; return { k: 'fossil', n: v }; }
    }
    return null;
  }
  function digTap(i) {
    const D = digState(), x = D.t[i]; if (!x || x.h <= 0 || s.picks < 1) return null;
    s.picks--; x.h--; s.tot.digs = (s.tot.digs || 0) + 1;
    if (x.h > 0) return { i, hit: 1 };
    const o = x.l && x.l !== 'stairs' ? digLoot(x, D.depth) : null; x.got = o;
    emit('dig', { i, o, stairs: x.l === 'stairs' }); return { i, o, stairs: x.l === 'stairs' };
  }
  const digStairs = () => { const D = digState(); return D.t.some(x => x.l === 'stairs' && x.h <= 0); };
  function digDown() { if (!digStairs()) return false; s.dig = newDig(s.dig.depth + 1); s.tot.depth = Math.max(s.tot.depth || 0, s.dig.depth); emit('digDown', { depth: s.dig.depth }); return true; }
  function socket(sl, i, key) {
    const it = s.eq[sl], so = s.sock[sl] || (s.sock[sl] = []); if (!it || i >= sockets(it) || !gemOf(key) || !(s.gems[key] > 0)) return false;
    if (so[i]) s.gems[so[i]] = (s.gems[so[i]] || 0) + 1;
    s.gems[key]--; if (!s.gems[key]) delete s.gems[key]; so[i] = key; recalc(); emit('gem', {}); return true;
  }
  function unsocket(sl, i) { const so = s.sock[sl]; if (!so || !so[i]) return false; s.gems[so[i]] = (s.gems[so[i]] || 0) + 1; so[i] = null; recalc(); emit('gem', {}); return true; }
  function mergeGem(key) {
    const g = gemOf(key); if (!g || g.t >= 4 || (s.gems[key] || 0) < 3) return false;
    s.gems[key] -= 3; if (!s.gems[key]) delete s.gems[key]; const nk = g.c + (g.t + 1); s.gems[nk] = (s.gems[nk] || 0) + 1; emit('gem', {}); return nk;
  }
  function mergeAllGems() { let n = 0; for (let t = 1; t < 4; t++) for (const c in GEMC) while ((s.gems[c + t] || 0) >= 3) { mergeGem(c + t); n++; } return n; }
  function weave() { if (s.mantle >= MANT) return false; const c = mantCost(s.mantle); if (s.thread < c) return false; s.thread -= c; s.mantle++; recalc(); emit('mantle', { lv: s.mantle }); return true; }
  function brew(id) {
    const P = POTS[id]; if (!P || s.brew) return false;
    for (const h in P.need) if ((s.herbs[h] || 0) < P.need[h]) return false;
    for (const h in P.need) s.herbs[h] -= P.need[h];
    s.brew = { id, end: Date.now() + K.brewMin * 6e4 }; emit('brew', {}); return true;
  }
  function drink(id) {
    const P = POTS[id]; if (!P || !(s.pots[id] > 0)) return false;
    const now = Date.now(); s.pots[id]--; s.buff[id] = Math.max(now, s.buff[id] || 0) + P.m * 6e4 * (1 + stuLv(s, 'spare_brew') * .1);
    recalc(); emit('drink', { id }); return true;
  }
  function studyGo(id) {
    if (!STUDY[id] || s.res) return false; const lv = stuLv(s, id); if (lv >= 5) return false;
    const c = studyCost(lv); if (s.gold < c) return false; s.gold -= c;
    s.res = { id, end: Date.now() + studyTime(s, lv) }; emit('study', {}); return true;
  }
  function unearth() {
    if (s.rshard < K.relCost) return null; s.rshard -= K.relCost;
    const ids = Object.keys(RELICS), id = ids[Math.floor(Math.random() * ids.length)], lv = s.relics[id] || 0;
    if (lv >= K.relMax) { s.rshard += K.relRefund; emit('relic', { id, max: 1 }); return { id, max: 1 }; }
    s.relics[id] = lv + 1; recalc(); emit('relic', { id, lv: lv + 1 }); return { id, lv: lv + 1 };
  }
  function relEquip(id, i) {
    if (!s.relics[id] || i >= relSlots(s)) return false;
    const j = s.relEq.indexOf(id); if (j >= 0) s.relEq[j] = null;
    s.relEq[i] = id; recalc(); emit('relic', {}); return true;
  }
  function relUnequip(i) { if (!s.relEq[i]) return false; s.relEq[i] = null; recalc(); emit('relic', {}); return true; }
  function townTick() {
    const now = Date.now(); let re = false;
    picksTick(now);
    if (s.brew && s.brew.end <= now) { s.pots[s.brew.id] = (s.pots[s.brew.id] || 0) + 1; emit('brewed', { id: s.brew.id }); s.brew = null; }
    if (s.res && s.res.end <= now) { s.study[s.res.id] = stuLv(s, s.res.id) + 1; emit('studied', { id: s.res.id, lv: s.study[s.res.id] }); s.res = null; re = true; }
    for (const id in s.buff) if (s.buff[id] <= now) { delete s.buff[id]; re = true; }
    for (const id in HEIR) if (!s.heir[id] && HEIR[id].c(s)) { s.heir[id] = 1; re = true; emit('heir', { id }); }
    if (re) recalc();
  }
  function claimGoal() {
    if (s.best < goalAt(s)) return null;
    const r = goalRw(s); s.gold += r.gold; s.chests += r.chests; s.goal = goalAt(s); emit('goal', r); return r;
  }
  function offline(now = Date.now()) {
    const sec = Math.min(((s.ent && s.ent.sup ? K.supOffHours : K.offHours) + stuLv(s, 'deep_pockets') + (s.heir && s.heir.hearthstone ? 1 : 0)) * 3600, Math.max(0, (now - (s.saved || now)) / 1000));
    if (sec < K.offMin) return null;
    const n = s.stage, dps = st.atk * st.as * (1.5 + st.sf * 3);
    const ttk = Math.max(.9, mhp(n) * 1.1 / dps) + .4;
    const kills = Math.floor(sec / ttk * K.offRate / 100);
    return { sec, kills, gold: Math.round(kills * g(n) * LIVE.gold), xp: Math.round(kills * xpk(n)), chests: Math.min(K.offChestCap, Math.floor(kills * K.chestDrop / 100 * K.offChestRate / 100)), sChests: Math.min(K.offSChestCap, Math.floor(sec / K.offSChestEvery)), eggs: s.best >= K.petStage ? Math.min(K.offEggCap, Math.floor(sec / K.offEggEvery)) : 0 };
  }
  function buyEgg() { const c = eggCost(s); if (s.gold < c) return false; s.gold -= c; s.eggs++; s.tot.eggs = (s.tot.eggs || 0) + 1; emit('eggBuy', {}); return true; }
  function rollPet() {
    let x = Math.random() * EGGODDS.reduce((a, b) => a + b, 0), r = 1;
    for (let i = 1; i < EGGODDS.length; i++) { x -= EGGODDS[i]; if (x <= 0) { r = i; break; } }
    const pool = Object.keys(PETS).filter(id => PETS[id].r === r && !PETS[id].ex);
    return pick(pool.length ? pool : Object.keys(PETS).filter(id => !PETS[id].ex));
  }
  function rollHollow() {
    let x = Math.random() * HEGGODDS.reduce((a, b) => a + b, 0), r = 3;
    for (let i = 1; i < HEGGODDS.length; i++) { x -= HEGGODDS[i]; if (x <= 0) { r = i; break; } }
    if (r < 6 && s.hpity + 1 >= K.hEggPity) r = 6;
    s.hpity = r >= 6 ? 0 : s.hpity + 1;
    const pool = Object.keys(PETS).filter(id => PETS[id].r === r && !PETS[id].ex);
    return pick(pool);
  }
  function hatch(hol) {
    if (hol ? s.heggs <= 0 : s.eggs <= 0) return null;
    const id = hol ? rollHollow() : rollPet(); if (hol) s.heggs--; else s.eggs--; dly('hatch'); s.tot.hatch = (s.tot.hatch || 0) + 1;
    const res = givePet(id);
    recalc(); emit('hatch', res);
    return res;
  }
  function givePet(id) {
    const o = s.pets[id];
    let res;
    if (!o) { s.pets[id] = { lv: 1, c: 0 }; res = { id, isNew: true, lv: 1 }; const e = s.petEq.indexOf(null); if (e === 0 || (e === 1 && s.best >= K.pet2Stage)) s.petEq[e] = id; }
    else if (o.lv >= K.petMaxLv && (o.evo || o.c >= K.evoCopies)) { const gold = Math.round(g(s.best + 1) * K.dupeGold * (1 + PETS[id].r)); s.gold += gold; res = { id, max: true, lv: o.lv, gold }; }
    else if (o.lv >= K.petMaxLv) { o.c++; res = { id, lv: o.lv, evoC: o.c }; }
    else { o.c++; let up = false; while (o.lv < K.petMaxLv && o.c >= petNeed(o.lv)) { o.c -= petNeed(o.lv); o.lv++; up = true; } res = { id, up, lv: o.lv }; }
    return res;
  }
  function evolvePet(id) { const o = s.pets[id]; if (!o || o.evo || o.lv < K.petMaxLv || o.c < K.evoCopies) return false; o.c -= K.evoCopies; o.evo = 1; B.pets = []; recalc(); emit('evolve', { id }); return true; }
  function claimAch(id) {
    const a = ACH.find(x => x.id === id); if (!a) return null;
    const have = s.ach[id] || 0; if (achTier(s, a) <= have) return null;
    const t = have + 1, r = ACHR[t]; s.ach[id] = t; s.sChests += r.sChests; s.eggs += s.best >= K.petStage ? r.eggs : 0;
    const ce = ceB(K.ceAch * t); s.curse += ce;
    recalc(); emit('ach', { id, t, ...r, ce }); return { ...r, ce };
  }
  function dayCheck() {
    calState(); jourState();
    const k = dayKey(); if (s.daily && s.daily.day === k) return;
    let seed = [...k].reduce((a, c) => a * 31 + c.charCodeAt(0) >>> 0, 7);
    const pool = DAILY.filter(d => !d.need || d.need(s)), goals = [];
    while (goals.length < 5 && pool.length) { seed = seed * 1103515245 + 12345 >>> 0; const d = pool.splice(seed % pool.length, 1)[0]; goals.push({ id: d.id, need: d.n, have: 0, claimed: false }); }
    s.daily = { day: k, goals, bonus: false, miles: [] }; emit('daily', {});
  }
  function weekCheck() {
    const w = riftWeek(); if (s.week && s.week.wk === w) return s.week;
    let seed = (w * 2654435761 >>> 0) || 9;
    const pool = WEEKLY.slice(), goals = [];
    while (goals.length < 4 && pool.length) { seed = seed * 1103515245 + 12345 >>> 0; const d = pool.splice(seed % pool.length, 1)[0]; goals.push({ id: d.id, need: d.n, have: 0, claimed: false }); }
    s.week = { wk: w, goals }; emit('week', {}); return s.week;
  }
  function dly(id, n = 1) { if (s.week) for (const q of s.week.goals) if (q.id === id && q.have < q.need) q.have = Math.min(q.need, q.have + n); if (!s.daily) return; for (const q of s.daily.goals) if (q.id === id && q.have < q.need) { q.have = Math.min(q.need, q.have + n); if (q.have >= q.need) emit('dailyDone', { id }); } }
  const dailyGold = () => Math.round(g(Math.max(1, s.best)) * 20);
  function claimDaily(i) {
    if (i === 'bonus') { if (!s.daily || s.daily.bonus || !s.daily.goals.every(q => q.claimed)) return null; s.daily.bonus = true; const r = s.best >= K.petStage ? { eggs: 2, sChests: 0, ce: ceB(K.ceDailyBonus) } : { eggs: 0, sChests: 5, ce: ceB(K.ceDailyBonus) }; s.eggs += r.eggs; s.sChests += r.sChests; s.curse += r.ce; r.tix = tix(K.tixDaily); emit('dailyClaim', r); return r; }
    const q = s.daily && s.daily.goals[i]; if (!q || q.claimed || q.have < q.need) return null;
    q.claimed = true; s.tot.daily = (s.tot.daily || 0) + 1; dly('daily'); const r = { gold: dailyGold(), ce: ceB(K.ceDaily) }; s.gold += r.gold; s.curse += r.ce; sp(K.spDaily); emit('dailyClaim', r); return r;
  }
  const dPts = () => s.daily ? s.daily.goals.filter(q => q.claimed).length * 20 : 0;
  function mileRw(i) {
    const pet = s.best >= K.petStage;
    return [{ sChests: 3 }, { gold: 20, chests: 2 }, { sChests: 3, dust: 10 }, s.best >= 20 ? { embers: 20 } : { chests: 3 }, pet ? { eggs: 2, ce: ceB(K.ceDailyBonus), tix: K.tixDaily } : { sChests: 5, ce: ceB(K.ceDailyBonus), tix: K.tixDaily }][i];
  }
  function claimMile(i) {
    const d = s.daily; if (!d || !(i >= 0 && i < DMILES.length) || d.miles.includes(i) || dPts() < DMILES[i]) return null;
    d.miles.push(i); if (i === DMILES.length - 1) d.bonus = true;
    const o = grant(mileRw(i), 'daily'); emit('dailyClaim', o); return o;
  }
  const weekRw = () => ({ sChests: 5, gold: 40, ce: ceB(K.ceDaily * 2) });
  function claimWeek(i) {
    const q = weekCheck().goals[i]; if (!q || q.claimed || q.have < q.need) return null;
    q.claimed = true; const o = grant(weekRw(), 'week'); sp(K.spDaily); emit('dailyClaim', o); return o;
  }
  function addO(a, b) { for (const k in b || {}) { if (typeof b[k] === 'number') a[k] = (a[k] || 0) + b[k]; else if (!(k in a)) a[k] = b[k]; } return a; }
  function claimAll(tab) {
    const o = {}; let n = 0, r;
    const take = x => { if (x) { addO(o, x); n++; } };
    if (tab === 'daily' && s.daily) { s.daily.goals.forEach((q, i) => take(claimDaily(i))); DMILES.forEach((m, i) => take(claimMile(i))); }
    if (tab === 'week') weekCheck().goals.forEach((q, i) => take(claimWeek(i)));
    if (tab === 'ach') for (const a of ACH) while ((r = claimAch(a.id))) take(r);
    if (tab === 'mail') for (const m of s.mail) take(mailClaim(m.id));
    if (tab === 'mail') for (const m of s.mail) m.read = 1;
    return n ? Object.assign(o, { n }) : null;
  }
  const claimable = tab => tab === 'daily' ? (s.daily ? s.daily.goals.filter(q => !q.claimed && q.have >= q.need).length + DMILES.filter((m, i) => !s.daily.miles.includes(i) && dPts() >= m).length : 0)
    : tab === 'week' ? weekCheck().goals.filter(q => !q.claimed && q.have >= q.need).length
    : tab === 'ach' ? ACH.filter(a => achTier(s, a) > (s.ach[a.id] || 0)).length
    : tab === 'mail' ? s.mail.filter(m => !m.read || ((m.gifts || m.off) && !m.got)).length : 0;
  function mailAdd(m) {
    if (m.id && s.mail.some(x => x.id === m.id)) return null;
    const x = Object.assign({ id: 'm' + Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36), t: Date.now(), got: 0, read: 0 }, m);
    s.mail.unshift(x); if (s.mail.length > 40) s.mail = s.mail.filter((y, i) => i < 40 || ((y.gifts || y.off) && !y.got));
    emit('mail', x); return x;
  }
  function mailClaim(id) {
    const m = s.mail.find(x => x.id === id); if (!m || m.got || (!m.gifts && !m.off)) return null;
    m.got = 1; m.read = 1; const o = {};
    if (m.off) { claimOffline(m.off); addO(o, { gold: m.off.gold, chests: m.off.chests, sChests: m.off.sChests || 0, eggs: m.off.eggs || 0 }); }
    for (const [r, src] of m.gifts || []) addO(o, grant(r, src));
    emit('mailClaim', { id, o }); return o;
  }
  const mailRead = id => { const m = s.mail.find(x => x.id === id); if (m) m.read = 1; };
  const mailOffline = o => mailAdd({ k: 'OFF', title: 'While you were away', body: `Your hero fought on for ${Math.round(o.sec / 60)} minutes and defeated ${o.kills} monsters.`, off: o });
  function trainReady() { return Object.keys(TRAIN).filter(k => s.train[k] < TRAIN[k].max && s.gold >= trainCost(k, s.train[k])).length; }
  function trainAll() {
    let n = 0;
    for (let i = 0; i < 2000; i++) {
      let best = null, bc = Infinity;
      for (const k in TRAIN) { if (s.train[k] >= TRAIN[k].max) continue; const c = trainCost(k, s.train[k]); if (c <= s.gold && c < bc) { bc = c; best = k; } }
      if (!best) break; s.gold -= bc; s.train[best]++; n++; dly('train');
    }
    if (n) { recalc(); emit('train', { k: null, n }); }
    return n;
  }
  const enhReady = () => SLOTS.filter(sl => (s.enh[sl] || 0) < K.enhMax && s.eq[sl] && (c => s.gold >= c.gold && s.embers >= c.embers)(enhCost(s, s.enh[sl] || 0))).length;
  function enhanceAll() {
    let n = 0, go = true;
    while (go && n < 400) { go = false; for (const sl of SLOTS) if (s.eq[sl] && enhance(sl)) { n++; go = true; } }
    return n;
  }
  function shopCheck() {
    const k = dayKey(); if (s.shop && s.shop.day === k) return s.shop;
    let seed = [...k].reduce((a, c) => a * 37 + c.charCodeAt(0) >>> 0, 11);
    const pool = DEALS.filter(d => !d.need || d.need(s)), deals = [];
    while (deals.length < 4 && pool.length) { seed = seed * 1103515245 + 12345 >>> 0; deals.push({ id: pool.splice(seed % pool.length, 1)[0].id, bought: false }); }
    return s.shop = { day: k, deals };
  }
  function buyDeal(i) {
    const sh = shopCheck(), q = sh.deals[i]; if (!q || q.bought || s.pending) return null;
    const d = DEALS.find(x => x.id === q.id); const c = dealCost(d); if (s.curse < c) return null;
    s.curse -= c; q.bought = true;
    let res = { id: d.id };
    if (d.give) for (const k in d.give) { s[k] += d.give[k]; res[k] = d.give[k]; }
    if (d.gold) { res.gold = Math.round(g(Math.max(1, s.best)) * d.gold); s.gold += res.gold; }
    if (d.item != null) { let r = d.item; while (r < 5 && Math.random() < .2) r++; res.it = s.pending = rollItem(s, Math.max(1, s.best), null, r); if (r >= 5) s.tot.myth = (s.tot.myth || 0) + 1; }
    emit('shop', res); return res;
  }
  function buyCursed(slot) {
    const c = cgCost(s); if (s.curse < c || s.pending || !SLOTS.includes(slot)) return null;
    s.curse -= c; s.cgBought = (s.cgBought || 0) + 1;
    const it = rollItem(s, Math.max(1, s.best), slot, 6), C = pick(CURSES);
    it.curse = { k: C.k, v: +(C.v * K.cgCurse).toFixed(1), dk: C.dk, dv: C.dv };
    it.name = 'Cursed ' + it.name.split(' ').slice(1).join(' ');
    s.pending = it; emit('shop', { it }); return it;
  }
  function buyCos(type, id) {
    const key = type + ':' + id, c = cosCost(type, id); if (s.cos.own[key] || s.curse < c || !exOk(s, type, id)) return false;
    s.curse -= c; s.cos.own[key] = 1; wearCos(type, id); return true;
  }
  function wearCos(type, id) {
    if (id && !s.cos.own[type + ':' + id] && !(type === 'skin' && s.cos.own['skin:*.' + id.split('.')[1]])) return false;
    if (type === 'skin') { const [pet, sk] = (id || '').split('.'); if (!pet) return false; s.cos.pet[pet] = s.cos.pet[pet] === sk ? null : sk; }
    else s.cos[type] = s.cos[type] === id ? null : id;
    emit('cos', { type, id }); return true;
  }
  function tix(n, buy) { if (n <= 0 || (K.paid && !buy)) return 0; s.tix += n; return n; }
  function sp(n) { const P = passState(); if (P.pts < PASSLV * K.passNeed) P.pts = Math.min(PASSLV * K.passNeed, P.pts + n); }
  function own(type, id) { const key = type + ':' + id; if (s.cos.own[key]) return false; s.cos.own[key] = 1; return true; }
  function grant(r, src) {
    const o = {};
    if (r.gold) { o.gold = Math.round(g(Math.max(1, s.best) + 1) * r.gold); s.gold += o.gold; }
    for (const k of ['sChests', 'eggs', 'chests', 'dust']) if (r[k]) { s[k] += r[k]; o[k] = r[k]; }
    if (r.tix) o.tix = tix(r.tix, src === 'pass');
    if (r.ce) { s.curse += r.ce; o.ce = r.ce; }
    if (r.cos) { const [type, id] = r.cos; if (own(type, id)) o.cos = [type, id]; else { s.curse += K.exDupeCe; o.ce = (o.ce || 0) + K.exDupeCe; } }
    if (r.pet) { const p = givePet(r.pet); o.pet = p; for (let i = 1; i < (r.copies || 1); i++) givePet(r.pet); }
    for (const k of ['embers', 'snacks', 'thread', 'rshard', 'picks']) if (r[k]) { s[k] += r[k]; o[k] = r[k]; }
    if (r.gem) { for (const g in r.gem) s.gems[g] = (s.gems[g] || 0) + r.gem[g]; o.gem = r.gem; }
    if (r.herb) { for (const h in r.herb) s.herbs[h] = (s.herbs[h] || 0) + r.herb[h]; o.herb = r.herb; }
    if (r.item != null) o.it = give(rollItem(s, Math.max(1, s.best), 'weapon', r.item));
    return o;
  }
  function wheelState(now = Date.now()) {
    const E = evAt(now);
    if (!s.wheel || s.wheel.key !== E.key) s.wheel = { key: E.key, ev: E.ev.id, spins: 0, pity: 0, grand: 0 };
    return { ...E, w: s.wheel };
  }
  function rollWheel() { let x = Math.random() * WHEEL.reduce((a, b) => a + b.w, 0); for (const o of WHEEL) { x -= o.w; if (x <= 0) return o; } return WHEEL[WHEEL.length - 1]; }
  function spin(n = 1) {
    const { ev, w } = wheelState(), cost = n >= 10 ? K.tixMulti : n;
    if (n !== 1 && n !== 10 || s.tix < cost) return null;
    s.tix -= cost;
    const out = [];
    for (let i = 0; i < n; i++) {
      w.spins++; w.pity++; s.tot.spins = (s.tot.spins || 0) + 1;
      const z = !w.grand && w.pity >= K.pity ? WHEEL[0] : rollWheel();
      let r;
      if (z.id === 'grand') { w.pity = 0; const nw = !w.grand && own('hskin', ev.hskin); w.grand = 1; r = nw ? { pet: ev.pet, hs: ev.hskin } : { pet: ev.pet, copies: K.grandCopies }; }
      else if (z.id === 'rare') r = s.cos.own['outfit:' + ev.outfit] ? { ce: K.rareDupeCe } : { cos: ['outfit', ev.outfit] };
      else if (z.id === 'jackpot' || z.id === 'ce') r = { ce: z.n };
      else r = { [z.id]: z.n };
      const got = grant(r, 'wheel'); if (r.hs) got.hs = r.hs;
      out.push({ slot: WHEEL.indexOf(z), id: z.id, got });
    }
    recalc(); emit('spin', { out, ev: ev.id }); return out;
  }
  function passState(now = Date.now()) {
    const S = seasonAt(now);
    if (!s.pass || s.pass.key !== S.key) {
      const old = s.pass; s.pass = { key: S.key, ss: S.ss.id, pts: 0, prem: 0, got: { f: [], p: [] } };
      if (old) { const lv = Math.min(PASSLV, Math.floor(old.pts / K.passNeed)), was = SEASONS.find(x => x.id === old.ss) || S.ss, gifts = []; for (let l = 1; l <= lv; l++) { if (!old.got.f.includes(l)) gifts.push([passRw(PASS[l - 1].f, was), 'pass']); if (old.prem && !old.got.p.includes(l)) gifts.push([passRw(PASS[l - 1].p, was), 'pass']); } if (gifts.length) mailAdd({ id: 'pass:' + old.key, k: 'PS', title: 'Season pass rewards', body: `The season ended with ${gifts.length} rewards unclaimed. Here they are.`, gifts }); }
    }
    return s.pass;
  }
  const passRw = (r, ss) => r.cos ? { cos: [r.cos, r.cos === 'skin' ? '*.' + ss.skin : ss[r.cos]] } : r;
  function claimPass(track, lv) {
    const P = passState(), S = seasonAt().ss;
    if (lv < 1 || lv > passLv(s) || P.got[track].includes(lv) || (track === 'p' && !P.prem)) return null;
    P.got[track].push(lv);
    const o = grant(passRw(PASS[lv - 1][track], S), 'pass'); s.tot.claims = (s.tot.claims || 0) + 1; emit('passClaim', { track, lv, o }); return o;
  }
  function claimAllPass() { const o = []; for (let l = 1; l <= passLv(s); l++) for (const t of ['f', 'p']) { const r = claimPass(t, l); if (r) o.push(r); } return o; }
  function buyStore(id) {
    const it = STORE[id]; if (!it) return false;
    if (K.paid) { emit('pay', { id, usd: it.usd }); return false; }
    if (id === 'pass' && passState().prem) return false;
    if (id === 'supporter' && s.ent.sup) return false;
    if (s.curse < it.ce) return false;
    s.curse -= it.ce;
    if (id === 'pass') passState().prem = 1;
    else if (id === 'supporter') { s.ent.sup = 1; own('outfit', 'patron'); own('aura', 'patron'); }
    else if (it.tix) tix(it.tix, true);
    emit('store', { id }); return true;
  }

  function dunState() { const k = dayKey(); if (!s.dun || s.dun.day !== k) s.dun = { day: k, used: {}, best: (s.dun && s.dun.best) || {} }; return s.dun; }
  const dunLeft = id => K.dunTries - (dunState().used[id] || 0);
  function trialGo(t) {
    if (B.boss || B.hol || B.wantHol || B.wantTower || B.wantTrial) return false;
    B.wantTrial = t; B.wave = K.waves;
    if (B.phase === 'fight') { B.mons = []; B.q = []; B.phase = 'walk'; B.t = .3; }
    emit('challenge', {}); return true;
  }
  function startDun(id, L) {
    const d = DUNS.find(x => x.id === id), D = dunState();
    if (!d || s.best < d.stage || !(L >= 1 && L <= Math.min(K.dunLvls, (D.best[id] || 0) + 1)) || dunLeft(id) <= 0) return false;
    return trialGo({ mode: 'dun', id, L });
  }
  function sweepDun(id) {
    const d = DUNS.find(x => x.id === id), D = dunState(), L = D.best[id] || 0;
    if (!d || !L || dunLeft(id) <= 0) return null;
    D.used[id] = (D.used[id] || 0) + 1; s.tot.dun = (s.tot.dun || 0) + 1; dly('dun');
    const o = grant(dunReward(d, L), 'dun'); emit('dunWin', { id, L, o, sweep: true }); return o;
  }
  function riftState(now = Date.now()) {
    const w = riftWeek(now);
    if (!s.rift) s.rift = { wk: w, best: 0, from: 0, top: 0, got: 0 };
    if (s.rift.wk !== w) { const b = s.rift.best, ow = s.rift.wk; Object.assign(s.rift, { wk: w, best: 0, from: Math.floor(s.rift.top * K.riftKeep / 100) }); if (b > 0) mailAdd({ id: 'rift:' + ow, k: 'RK', title: 'Rift week rewards', body: `Last week you reached Rift floor ${b}.`, gifts: [[{ tix: Math.min(5, 1 + Math.floor(b / 20)), embers: Math.round(K.riftEmb * (1 + b / 25)) }, 'rift']] }); }
    return s.rift;
  }
  const riftNext = () => { const R = riftState(); return Math.max(R.best, R.from) + 1; };
  function startRift() { return riftOpen(s) ? trialGo({ mode: 'rift' }) : false; }
  function setRiftAuto(v) { s.riftAuto = !!v; if (v && !B.boss) startRift(); emit('riftAuto', {}); }
  function wbState() { const k = dayKey(); if (!s.wb || s.wb.day !== k) s.wb = { day: k, left: K.wbTries, today: 0, best: (s.wb && s.wb.best) || 0 }; return s.wb; }
  function startWb() { return s.best >= K.wbStage && wbState().left > 0 ? trialGo({ mode: 'wb' }) : false; }
  function ranchState() { const k = dayKey(); if (!s.ranch || s.ranch.day !== k) s.ranch = { day: k, left: K.ranchTries }; return s.ranch; }
  function startRanch() { return s.best >= K.ranchStage && ranchState().left > 0 ? trialGo({ mode: 'ranch' }) : false; }
  function siegeState(now = Date.now()) { const w = siegeWk(now); if (!s.siege || s.siege.wk !== w) s.siege = { wk: w, best: 0, got: 0 }; return s.siege; }
  function startSiege() { return s.best >= K.siegeStage && siegeOn() ? trialGo({ mode: 'siege' }) : false; }
  function setSiegeAuto(v) { s.siegeAuto = !!v; if (v && !B.boss) startSiege(); emit('siegeAuto', {}); }
  function ranchSpawn(t, dt) {
    if ((t.spT -= dt) > 0 || B.mons.filter(m => !m.dead && m.hp > 0).length >= K.ranchMax) return;
    t.spT = rnd(.9, 1.6);
    const k = ['cluckernaut', 'fluffram', 'plumpkin'][Math.floor(Math.random() * 3)], m = mkMon(k, t.n, { hp: .7, atk: .3 }, 440, B.mons.length);
    m.mini = 1; B.mons.push(m); reslot(); emit('ranchSpawn', { m });
  }
  function ranchDrop(m, t) {
    const b = t.bag; b.n++;
    if (m.k === 'cluckernaut') b.snacks += 2; else if (m.k === 'fluffram') { const h = Object.keys(HERBS)[Math.floor(Math.random() * 9)]; b.herb[h] = (b.herb[h] || 0) + 1; } else b.snacks += 1;
    if (Math.random() < .08) b.eggs++;
  }
  function trialBoss(k, name, n, hpM, atkM) {
    const def = BOSS[k], hp = mhp(n) * def.hpM * hpM;
    return { id: 'boss', k, chapter: 1, name, x: 280, tx: 280, reach: 80, hp, max: hp, atk: matk(n) * K.bossAtk * atkM, def, basicT: 2, bigT: 6, tele: 0, act: null, actT: 0, shield: 0, shieldMax: 0, dr: 0, shellT: def.shell ? 7 : 0, enraged: false, addsDone: false, shieldDone: false, stun: 0, arrived: true, sc: 1 };
  }
  function spawnTrial(t) {
    B.hero.swing = -1; B.mons = [];
    if (t.mode === 'wb') {
      Object.assign(t, { n: Math.max(1, s.best), bg: 'quarry' });
      B.boss = trialBoss('grindstone', 'Grindstone Colossus', t.n, K.wbHp, K.wbAtk); B.boss.wb = 1; B.timer = K.wbTime;
    } else if (t.mode === 'ranch') {
      Object.assign(t, { n: Math.max(1, s.best), bg: 'meadow', spT: 1, bag: { n: 0, snacks: 0, eggs: 0, herb: {} } });
      const e = mkMon('plumpkin', t.n, { hp: K.ranchBossHp, atk: .5, elite: 1, sc: 1.1 }, 430, 0);
      e.tx = 300; Object.assign(e, { name: 'Prize Plumpkin', bigT: 6, tele: 0, act: null, actT: 0, basicT: 1.6, shield: 0 });
      B.boss = e; B.timer = K.ranchTime;
    } else if (t.mode === 'siege') {
      const S = siegeState(), f = S.best + 1, z = ZONES[Math.min(ZONES.length - 1, Math.floor((Math.max(1, Math.min(s.best, MAXSTAGE)) - 1) / 10))], hpM = Math.pow(K.siegeGrow, f - 1), n = Math.max(10, Math.floor(s.best * .9));
      Object.assign(t, { f, n, bg: 'siege' });
      const k = z.mons[f % z.mons.length], e = mkMon(k, n, { hp: K.siegeElite * hpM, atk: K.eliteAtk * Math.pow(1.05, f - 1), elite: 1, sc: 1.5 }, 430, 0);
      e.tx = 250; Object.assign(e, { name: 'Siege Captain', bigT: 6, tele: 0, act: null, actT: 0, basicT: 1.5, shield: 0 });
      B.boss = e; B.timer = K.siegeTime;
      const es = [0, 1].map(i => { const m = mkMon(z.mons[(f + i + 1) % z.mons.length], n, { hp: hpM, atk: Math.pow(1.05, f - 1) }, 470 + i * 40, i); m.mini = 1; return m; });
      B.mons = es; reslot();
    } else if (t.mode === 'dun') {
      const d = DUNS.find(x => x.id === t.id), z = ZONES.find(x => x.boss === d.boss);
      t.n = dunN(d, t.L); t.bg = z.bg;
      B.boss = trialBoss(d.boss, z.bossName, t.n, K.dunHp, 1); B.timer = K.dunTime;
    } else {
      const f = riftNext(), foe = riftFoe(f), m = riftMods().foe.id, hpM = riftHpM(f) * (m === 'giant' ? 1.6 : 1), atkM = riftAtkM(f) * (m === 'vicious' ? 1.4 : 1);
      Object.assign(t, { f, n: CLIMB, bg: foe.bg, mod: m });
      if (riftBoss(f)) { B.boss = trialBoss(foe.k, foe.name, t.n, hpM * K.riftBossHp / BOSS[foe.k].hpM, atkM); B.timer = K.riftBossTime; }
      else {
        const e = mkMon(foe.k, t.n, { hp: K.riftElite * hpM, atk: K.eliteAtk * atkM, elite: 1, sc: 1.5 }, 430, 0);
        e.tx = 250; Object.assign(e, { name: foe.name, bigT: 6, tele: 0, act: null, actT: 0, basicT: 1.5, shield: 0 });
        B.boss = e; B.timer = K.riftTime;
      }
      if (m === 'armored') B.boss.dr = .3;
      if (m === 'swift') B.boss.spd = (B.boss.spd || 1) * 1.4;
      if (m === 'regen') B.boss.regen = .02;
    }
    B.boss.trial = t; B.phase = 'bossIntro'; B.t = B.boss.chapter ? (B.boss.def.enter || 1.4) : 1.4;
    recalc(); B.hero.hp = st.hp;
    resetForm(); B.undy = 0; emit('bossStart', B.boss);
  }
  function endTrial(win) {
    const t = B.boss.trial, bs = B.boss;
    B.boss = null; B.mons = []; B.wave = 0; B.q = [];
    B.phase = 'walk'; B.t = 2; B.hero.stun = 0; B.hero.dots = [];
    recalc(); B.hero.hp = st.hp;
    if (t.mode === 'wb') {
      const W = wbState(), dmg = Math.max(0, bs.max - Math.max(0, bs.hp)), tr = wbTier(dmg, t.n);
      W.left--; W.today = Math.max(W.today, dmg); W.best = Math.max(W.best, dmg); s.tot.wb = (s.tot.wb || 0) + 1;
      emit('wbEnd', { dmg, tier: tr, o: grant(wbReward(tr), 'wb') }); return;
    }
    if (t.mode === 'ranch') {
      const R = ranchState(), b = t.bag; R.left--; s.tot.ranch = (s.tot.ranch || 0) + 1;
      const sn = Math.round((b.snacks + (win ? 10 : 0)) * (1 + stuLv(s, 'snack_recipes') * .1));
      emit('ranchEnd', { win, n: b.n, o: grant({ snacks: sn, eggs: b.eggs + (win ? 1 : 0), herb: win ? Object.assign({ star_honey: 1 }, b.herb) : b.herb, gold: 10 + b.n }, 'ranch') }); return;
    }
    if (t.mode === 'siege') {
      const S = siegeState();
      if (win) {
        S.best = Math.max(S.best, t.f); const ms = []; while (S.got + 5 <= S.best) { S.got += 5; ms.push({ f: S.got, o: grant(siegeMile(S.got), 'siege') }); }
        emit('siegeWin', { f: t.f, ms });
        if (s.siegeAuto && siegeOn()) B.wantTrial = { mode: 'siege' };
      } else { s.siegeAuto = false; emit('siegeFail', { f: t.f }); }
      return;
    }
    if (t.mode === 'dun') {
      if (win) {
        const d = DUNS.find(x => x.id === t.id), D = dunState();
        D.used[t.id] = (D.used[t.id] || 0) + 1; D.best[t.id] = Math.max(D.best[t.id] || 0, t.L); s.tot.dun = (s.tot.dun || 0) + 1;
        dly('dun'); emit('dunWin', { id: t.id, L: t.L, o: grant(dunReward(d, t.L), 'dun') });
      } else emit('dunFail', { id: t.id, L: t.L });
      return;
    }
    const R = riftState();
    if (win) {
      R.best = Math.max(R.best, t.f); R.top = Math.max(R.top, t.f);
      const ms = []; while (R.got + 5 <= R.top) { R.got += 5; ms.push({ f: R.got, o: grant(riftMile(R.got), 'rift') }); }
      emit('riftWin', { f: t.f, ms });
      if (s.riftAuto) B.wantTrial = { mode: 'rift' };
    } else { s.riftAuto = false; emit('riftFail', { f: t.f }); }
  }
  function holState(now = Date.now()) {
    const Q = s.hol || (s.hol = { best: 0, keys: K.holKeys, keyT: now, eq: {}, bag: [], shards: 0, sel: 1, salv: -1, auto: false, mi: 0 });
    const per = K.holKeyH * 36e5;
    if (Q.keys >= K.holKeys) Q.keyT = now;
    else { const n = Math.floor((now - Q.keyT) / per); if (n > 0) { Q.keys = Math.min(K.holKeys, Q.keys + n); Q.keyT = Q.keys >= K.holKeys ? now : Q.keyT + n * per; } }
    return Q;
  }
  const holNextKey = (now = Date.now()) => { const Q = holState(now); return Q.keys >= K.holKeys ? 0 : Q.keyT + K.holKeyH * 36e5 - now; };
  function startHol(f) {
    const Q = holState(); f = f || Q.sel;
    if (!holOpen(s) || B.boss || B.hol || B.wantHol || B.wantTower || B.wantTrial || !(f >= 1 && f <= Math.min(K.holMax, Q.best + 1)) || Q.keys < 1) return false;
    Q.sel = f; B.wantHol = f; B.wave = K.waves;
    if (B.phase === 'fight') { B.mons = []; B.q = []; B.phase = 'walk'; B.t = .3; }
    emit('challenge', {}); return true;
  }
  function leaveHol() { if (!B.hol && !B.wantHol) return false; B.wantHol = 0; if (s.hol) s.hol.auto = false; if (B.hol) endHol(false, true); return true; }
  function setHolAuto(v) { holState().auto = !!v; if (v && !B.hol && !B.wantHol) startHol(); emit('holAuto', {}); }
  function holSel(f) { const Q = holState(); if (f >= 1 && f <= Math.min(K.holMax, Q.best + 1)) Q.sel = f; emit('hol', {}); }
  function beginHol(f) {
    const z = holZone(f);
    B.hol = { f, n: holN(f), z, w: 0, t: K.holTime };
    B.mons = []; B.hero.hp = st.hp; B.hero.swing = -1; B.undy = 0; resetForm();
    emit('holStart', { f, z, zone: HZONES[z] });
    holWave();
  }
  function holWave() {
    const R = B.hol, z = HZONES[R.z];
    B.mons = Array.from({ length: K.holMobs }, (_, i) => mkMon(pick(z.mons), R.n, { hp: K.holMobHp * holHpM(R.f), atk: K.holMobAtk * holAtkM(R.f) }, 430 + i * 60, i));
    R.w++; B.wave = R.w; reslot(); B.phase = 'fight';
    emit('wave', { wave: R.w, mons: B.mons, hol: 1 });
  }
  function holBoss() {
    const R = B.hol, z = HZONES[R.z], ids = Object.keys(HAFX), afx = [];
    while (afx.length < holAfxN(R.f)) { const a = pick(HAFX).id; if (!afx.includes(a)) afx.push(a); }
    const on = a => afx.includes(a), b = trialBoss(z.boss, z.bossName, R.n, K.holBossHp / BOSS[z.boss].hpM * holHpM(R.f) * (on('giant') ? K.holGiantHp : 1), K.holBossAtk * holAtkM(R.f) * (on('giant') ? K.holGiantAtk : 1));
    Object.assign(b, { hol: 1, afx });
    if (on('swift')) b.haste = 1 + K.holSwift / 100;
    if (on('armored')) b.adr = K.holArmor / 100;
    if (on('regen')) b.regen = K.holRegen / 100;
    if (on('vamp')) b.vamp = 1;
    if (on('brand')) b.brand = 1;
    if (on('warded')) b.shield = b.shieldMax = b.max * K.holWard / 100;
    if (on('summoner')) b.sumT = K.holSumEvery;
    if (on('blight')) b.blight = 1;
    if (on('wrath')) b.wrath = 1;
    if (on('undying')) b.undying = 1;
    if (on('void')) b.voidT = K.holVoidEvery;
    if (on('giant')) b.sc = 1.15;
    B.boss = b; B.mons = []; B.hero.hp = st.hp; B.hero.swing = -1;
    B.timer = K.holBossTime; B.phase = 'bossIntro'; B.t = b.def.enter || 1.4;
    resetForm(); B.undy = 0; emit('bossStart', b); emit('holBoss', { b, afx });
  }
  function holAfxTick(dt) {
    const b = B.boss, z = HZONES[B.hol.z];
    if (b.sumT && (b.sumT -= dt) <= 0) { b.sumT = K.holSumEvery; const kids = [0, 1].map(i => mkMon(z.mons[0], B.hol.n, { hp: K.addsHp * holHpM(B.hol.f), atk: K.addsAtk * holAtkM(B.hol.f) }, 440 + i * 40, i)); B.mons.push(...kids); reslot(); emit('bossAdds', { b, mons: B.mons }); }
    if (b.voidT && (b.voidT -= dt) <= 0) { b.voidT = K.holVoidEvery; emit('holVoid', { b, t: .9 }); later(.9, () => { if (B.boss === b && alive(b)) monStrike(b, K.holVoid, true); }); }
  }
  function holPulse() {
    const P = B.hpow, a = foes(); if (!a.length) return;
    emit('holPulse', { id: P.id, targets: a });
    const o = { src: 'hollow', noRune: 1 };
    switch (P.id) {
      case 'paladin': case 'veil': shieldHero(P.v, 6); break;
      case 'berserker': for (let i = 0; i < 3; i++) fury(P.v); a.forEach(x => dot(x, 'bleed', P.v2)); break;
      case 'hellknight': a.forEach(x => corrupt(x, P.v)); break;
      case 'sharpshooter': a.forEach(x => { mark(x); strike(x, P.v, o); }); break;
      case 'warden': a.forEach(x => dot(x, 'poison', P.v, 2)); break;
      case 'pyromancer': a.forEach(x => dot(x, 'burn', P.v, 2)); break;
      case 'stormcaller': a.forEach(x => shock(x, P.v)); break;
      case 'moonfang': a.forEach(x => dot(x, 'bleed', P.v, 2)); break;
      case 'grovecaller': a.forEach(x => { root(x, P.v); dot(x, 'poison', P.v2); }); break;
      case 'necromancer': raise(P.v); break;
      case 'eclipse': strike(a[0], P.v, { ...o, alwaysCrit: 1 }); break;
      case 'gloom': strike(toughest(a), P.v, o); break;
    }
  }
  function holKeep(it) {
    const Q = holState();
    if (it.t <= Q.salv || Q.bag.length >= K.holBag) { const v = holSalvVal(it); Q.shards += v; return { it, salv: v }; }
    Q.bag.push(it); return { it };
  }
  function holDrop(f) {
    const o = holOdds(f); let x = Math.random() * 100, t = 0;
    for (let i = 0; i < o.length; i++) { x -= o[i]; if (x <= 0) { t = i; break; } t = i; }
    return holKeep(rollHol(s, f, t));
  }
  function endHol(win, quit) {
    const R = B.hol, b = B.boss, Q = holState();
    B.hol = null; B.boss = null; B.mons = []; B.wave = 0; B.q = [];
    B.phase = 'walk'; B.t = 2; B.hero.stun = 0; B.hero.dots = []; B.hero.hp = st.hp;
    if (!R) return;
    if (!win) { if (!quit) Q.auto = false; emit('holFail', { f: R.f, quit: !!quit }); return; }
    Q.keys--;
    const first = R.f > Q.best; Q.best = Math.max(Q.best, R.f);
    const shards = Math.round(holShards(R.f, (b && b.afx || []).length) * LIVE.curse); Q.shards += shards;
    const drops = [holDrop(R.f)]; if (Math.random() * 100 < K.holTwo) drops.push(holDrop(R.f));
    const ms = []; while (Q.mi + 10 <= Q.best) { Q.mi += 10; const sh = K.holMileShard * Q.mi / 10; Q.keys += K.holMileKey; Q.shards += sh; ms.push({ f: Q.mi, keys: K.holMileKey, shards: sh }); }
    s.tot.hol = (s.tot.hol || 0) + 1;
    const hegg = (Math.random() * 100 < K.holEgg ? 1 : 0) + ms.length; s.heggs += hegg;
    emit('holWin', { f: R.f, shards, drops, ms, first, hegg });
    if (Q.auto && Q.keys > 0) B.wantHol = R.f; else if (Q.auto) { Q.auto = false; emit('holAuto', { out: 1 }); }
  }
  const holFind = id => { const Q = holState(), i = Q.bag.findIndex(x => x.id === id); return i >= 0 ? [Q, i] : [Q, -1]; };
  function holEquip(id) {
    const [Q, i] = holFind(id); if (i < 0) return false;
    const it = Q.bag[i], old = Q.eq[it.slot];
    Q.bag.splice(i, 1); if (old) Q.bag.push(old); Q.eq[it.slot] = it;
    recalc(); emit('holGear', { it, old }); return true;
  }
  function holUnequip(sl) { const Q = holState(), it = Q.eq[sl]; if (!it || Q.bag.length >= K.holBag) return false; delete Q.eq[sl]; Q.bag.push(it); recalc(); emit('holGear', {}); return true; }
  function holSalvage(ids) {
    const Q = holState(); let v = 0, n = 0;
    for (const id of [].concat(ids)) { const i = Q.bag.findIndex(x => x.id === id); if (i < 0) continue; v += holSalvVal(Q.bag[i]); Q.bag.splice(i, 1); n++; }
    Q.shards += v; if (n) emit('holSalv', { n, v }); return v;
  }
  function holSalvBelow(t) { return holSalvage(holState().bag.filter(x => x.t <= t).map(x => x.id)); }
  function holSetSalv(t) { holState().salv = clamp(t, -1, HTIER.length - 1); emit('hol', {}); }
  const holItem = ref => { const Q = holState(); return typeof ref === 'string' ? Q.eq[ref] : Q.bag.find(x => x.id === ref); };
  function holEnhance(ref) {
    const Q = holState(), it = holItem(ref); if (!it || it.enh >= K.holEnhMax) return false;
    const c = holEnhCost(it); if (Q.shards < c) return false;
    Q.shards -= c; it.spent = (it.spent || 0) + c; it.enh++; recalc(); emit('holForge', { it }); return true;
  }
  function holReroll(ref, i) {
    const Q = holState(), it = holItem(ref); if (!it || !it.subs[i]) return null;
    const c = holRerollCost(it); if (Q.shards < c) return null;
    Q.shards -= c; it.spent = (it.spent || 0) + Math.floor(c / 2);
    const [x] = holSubs(it.t, it.f, 1, [it.main.k, ...it.subs.map(y => y.k)]); it.subs[i] = x;
    recalc(); emit('holForge', { it, reroll: i }); return it;
  }
  function enhance(sl) {
    const L = s.enh[sl] || 0; if (!SLOTS.includes(sl) || L >= K.enhMax) return false;
    const c = enhCost(s, L); if (s.gold < c.gold || s.embers < c.embers) return false;
    s.gold -= c.gold; s.embers -= c.embers; s.enh[sl] = L + 1; s.tot.enh = (s.tot.enh || 0) + 1; dly('enh');
    recalc(); emit('forge', { sl, L: L + 1 }); return true;
  }
  function reroll(sl, lock) {
    const it = s.eq[sl]; if (!it || !it.subs.length) return null;
    if (!(Number.isInteger(lock) && lock >= 0 && lock < it.subs.length) || it.subs.length < 2) lock = null;
    const c = rerollCost(it, lock != null); if (s.embers < c.embers || s.curse < c.ce) return null;
    s.embers -= c.embers; s.curse -= c.ce; s.tot.reroll = (s.tot.reroll || 0) + 1;
    it.subs = rollSubs(it.subs.length, lock != null ? it.subs[lock] : null, lock || 0);
    recalc(); emit('forge', { sl, reroll: 1 }); return it;
  }
  function craft(z, sl) {
    const c = craftCost(s);
    if (s.pending || !SLOTS.includes(sl) || !(z >= 0 && z < craftZones(s)) || s.embers < c.embers || s.gold < c.gold) return null;
    s.embers -= c.embers; s.gold -= c.gold; s.tot.craft = (s.tot.craft || 0) + 1;
    let it = rollItem(s, Math.max(1, s.best), sl); if (it.r < 3) it = rollItem(s, Math.max(1, s.best), sl, 3);
    it.z = z; it.name = pick((ZPRE[z] || PRE)[Math.min(it.r, 5)]) + ' ' + pick(NOUN[sl]);
    s.pending = it; emit('craft', { it }); return it;
  }
  function feedPet(id) {
    if (!s.pets[id] || s.snacks < K.snackCost) return null;
    s.snacks -= K.snackCost; const r = givePet(id); recalc(); emit('feed', r); return r;
  }
  function jourState(now = Date.now()) { if (!s.jour) s.jour = { day0: dayNum(now), base: jbase(s), mi: [] }; return s.jour; }
  function claimJour(i) {
    const J = jourState(), M = JMILES[i];
    if (!M || J.mi.includes(i) || jpts(s) < M.p || (M.r.item != null && s.pending)) return null;
    J.mi.push(i); const o = grant(M.r, 'jour'); emit('jour', { i, o }); return o;
  }
  function calState(now = Date.now()) {
    const d = dayNum(now);
    if (!s.cal) s.cal = { last: d, n: 1, got: 0 };
    else if (s.cal.last !== d) { s.cal.last = d; s.cal.n++; }
    return s.cal;
  }
  function claimCal() { const C = calState(); if (C.got >= C.n) return null; const o = grant(CAL[C.got % CAL.length], 'cal'); C.got++; emit('cal', { o }); return o; }
  function toggleLock(slot) { s.lock[slot] = !s.lock[slot]; emit('lock', { slot }); }
  function setTowerAuto(v) { s.towerAuto = !!v; if (v && !B.boss && s.tower < K.towerMax) startTower(); emit('towerAuto', {}); }
  function equipPet(id, slot) {
    if (!s.pets[id] || (slot === 1 && s.best < K.pet2Stage)) return;
    const j = s.petEq.indexOf(id); if (j >= 0) s.petEq[j] = s.petEq[slot];
    s.petEq[slot] = id; B.pets = []; recalc(); emit('pets', {});
  }
  function unequipPet(slot) { s.petEq[slot] = null; B.pets = []; recalc(); emit('pets', {}); }
  function claimOffline(o) { s.gold += o.gold; s.chests += o.chests; s.sChests += o.sChests || 0; s.eggs += o.eggs || 0; s.tot.kills += o.kills; addXp(o.xp); s.saved = Date.now(); emit('offline', o); }
  if (!s.radFix) {
    s.radFix = 1;
    const want = Array.from({ length: Math.max(0, s.tower - K.radFrom + 1) }, (_, i) => K.radFrom + i).filter(radFloor).length;
    const have = [...Object.values(s.eq), s.pending, ...s.radQ].filter(i => i && i.r === 7).length;
    for (let i = have; i < want; i++) giveRadiant();
  }
  return {
    s, B, get st() { return st; }, stacks, T: { strike, dot, burst, shock, chill, mark, root, healHero, shiftForm, doBasic, doCore, tryCast, mkMon, sapBurst, corrupt, erupt, raise, sacrifice, kill }, on: f => ls.push(f), step, openChest, equip, sell, upChest, train: doTrain, challenge, isUp, cpWith: it => cpWith(s, it), recalc,
    pickRasc, rsCatch, equipRune, unequipRune, rune, forgeRune, evolvePet, claimAch, claimDaily, dayCheck, dailyGold, weekCheck, claimMile, mileRw, dPts, claimWeek, weekRw, claimAll, claimable, mailAdd, mailClaim, mailRead, mailOffline, trainReady, trainAll, enhReady, enhanceAll, toggleLock, setTowerAuto, shopCheck, buyDeal, buyCursed, buyCos, wearCos, spin, wheelState, passState, claimPass, claimAllPass, buyStore, dunState, dunLeft, startDun, sweepDun, riftState, riftNext, startRift, setRiftAuto, wbState, startWb, ranchState, startRanch, siegeState, startSiege, setSiegeAuto, holState, holNextKey, startHol, leaveHol, setHolAuto, holSel, holEquip, holUnequip, holSalvage, holSalvBelow, holSetSalv, holEnhance, holReroll, enhance, reroll, craft, feedPet, restore, addStar, resetStar, claimGoal, picksTick, pickNext, digState, digTap, digStairs, digDown, socket, unsocket, mergeGem, mergeAllGems, weave, brew, drink, studyGo, unearth, relEquip, relUnequip, townTick, jourState, claimJour, calState, claimCal, buyEgg, hatch, equipPet, unequipPet, startTower, openSkillChest, buySkillChest, upSkillChest, equipSkill, unequipSkill, pickClass, pickAdv, pickAsc, addTal, resetTal, offline, claimOffline, coreCost, buf, CD,
    zone: () => zoneOf(s.stage), isChapter, get WAVES() { return K.waves; }
  };
}
const FMTU = ['K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx', 'Sp', 'Oc', 'No', 'Dc', 'Ud', 'Dd', 'Td', 'Qd', 'Qid', 'Sxd', 'Spd', 'Ocd', 'Nod', 'Vg', 'UVg', 'DVg', 'TVg', 'QaVg', 'QiVg', 'SxVg', 'SpVg', 'OcVg', 'NoVg', 'Tg'];
const fmt = n => { n = Math.floor(n); if (n < 1000) return '' + n; if (n >= 1e96) return n.toExponential(2).replace('e+', 'e'); const u = FMTU; let i = -1; while (n >= 1000 && i < u.length - 1) { n /= 1000; i++; } return (n < 10 ? n.toFixed(2) : n < 100 ? n.toFixed(1) : Math.floor(n)) .toString().replace(/\.?0+$/, m => m.includes('.') ? '' : m) + u[i]; };
function exportSave(s) { const j = JSON.stringify(s); return 'LK1:' + btoa(unescape(encodeURIComponent(j))); }
function importSave(code) { code = code.trim(); if (!code.startsWith('LK1:')) throw new Error('That is not a Legend of Clooby save code'); const o = JSON.parse(decodeURIComponent(escape(atob(code.slice(4))))); if (!o || (o.v !== 1 && o.v !== 2)) throw new Error('Save code is damaged'); return o; }
return { HZONES, HAFX, HTIER, HMAIN, HSUBS, HSETS, HCLS, HPOW, hpowDesc, holOpen, holN, holRaw, holOver, holHpM, holAtkM, holZone, holCap, holOdds, holAfxN, holShards, holSalvVal, holEnhCost, holRerollCost, holMainV, rollHol, holSets, holPow, holStats, K, TUNABLE, DEFAULTS, tune, get tuned() { return tuned; }, SD, CLASS, classDesc, ADV, advDesc, advOf, ASC, ascDesc, ascOf, ascOn, RASC, rascDesc, rascOf, rascOn, className, wallExp, TAL, talsOf, talDesc, runeOn, resonance, resTier, PETS, PETFAM, PETSET, EVENTS, SEASONS, WHEEL, STORE, PASS, PASSLV, evAt, seasonAt, passLv, exOk, DUNS, dunN, dunReward, RFOE, RBOON, riftWeek, riftEnds, siegeWk, siegeOn, siegeEnds, siegeMile, wbTier, wbReward, riftMods, riftHpM, riftAtkM, riftBoss, riftFoe, riftMile, riftOpen, enhCost, enhMul, rerollCost, craftCost, craftZones, dayNum, JTASKS, JMILES, jday, jprog, jdone, jpts, jourOpen, CAL, MAXSTAGE, CLIMB, DMN, HZN, FINALE, petSet, petSetDesc, EGGODDS, HEGGODDS, PETPOW, petName, ZSET, SETK, HEARTH, KW5, GEMC, GEMT, gemOf, gemName, sockets, HERBS, POTS, STUDY, stuLv, studyTime, studyCost, RELICS, relVal, HEIR, relSlots, MANT, mantTier, mantCost, mantVal, libVal, harmony, harmVal, picksMax, pickEvery, townStats, hearthOpen, hearthBuilt, hearthCost, hearthN, STAR, starPts, starSpent, starMax, goalAt, goalRw, setCount, setTier, ACH, ACHR, achTier, achScore, DAILY, DMILES, WEEKLY, codexDone, codexNeed, CURSES, DEALS, AURAS, OUTFITS, SKINS, HSKINS, LIVE, setLive, dealCost, cosCost, cgCost, ceBossGain, petVal, petAtk, petDesc, petNeed, eggCost, TMODS, towerN, towerHpM, towerAtkM, radFloor, RPOW, RSLOT, CPOW, RPV, powOf, towerBoss, towerMod, towerFoe, towerReward, TIERNEED, talPts, talSpent, flexOpen, get FLEXWHY() { return flexWhy(); }, sChestCost, get SCHEST_MAX() { return K.sChestMax; }, sChestUpCost, copies, canUse, SLOTS, SUBS, RNAME, ZONES, MON, MAXSTAGE, TRAIN, trainDesc, get CHEST_MAX() { return K.chestMax; }, HX, chestOdds, sChestOdds, chestCost, trainCost, xpNeed, sellVal, stats, create, rollItem, curves: { mhp, matk, gold: g, xp: xpk, itemBase }, fresh, fmt, exportSave, importSave, SHARE, share, heroSlots, advTaken, clsOpen, newHero };
})();
if (typeof module !== 'undefined') module.exports = Core;
