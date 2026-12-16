const Music = (() => {
const SC = {
  major: [0, 2, 4, 5, 7, 9, 11], minor: [0, 2, 3, 5, 7, 8, 10], harm: [0, 2, 3, 5, 7, 8, 11],
  dorian: [0, 2, 3, 5, 7, 9, 10], hijaz: [0, 1, 4, 5, 7, 8, 10], lydian: [0, 2, 4, 6, 7, 9, 11],
  phryg: [0, 1, 3, 5, 7, 8, 10], loc: [0, 1, 3, 5, 6, 8, 10]
};
const bell = (g, dec = .6, x = {}) => ({ w: 'bell', g, a: .003, dec, s: 0, r: .2, ...x });
const TR = {
  woods: { bpm: 112, sc: 'major', root: 60, seed: 11, prog: [0, 4, 5, 3, 0, 4, 3, 4], dens: 'mid', rest: .1,
    lead: { w: 'square', g: .05, a: .004, dec: .15, s: .3, r: .06, lp: 3000 },
    bass: { st: 'rf', w: 'triangle', g: .13, a: .005, dec: .2, s: .6, r: .05 },
    drums: { k: 'x.......x.......', h: '..x...x...x...x.', kg: .14, hg: .02 }, delay: .2 },
  shore: { bpm: 100, sc: 'major', root: 65, seed: 23, prog: [0, 3, 4, 0, 5, 3, 1, 4], dens: 'mid', rest: .12,
    lead: { w: 'triangle', g: .08, a: .01, dec: .3, s: .5, r: .1, vib: [5, 12] },
    bass: { st: 'walk', w: 'triangle', g: .12, a: .005, dec: .2, s: .5, r: .05 },
    arp: { st: 'up8', w: 'square', g: .018, a: .003, dec: .1, s: .2, r: .04, lp: 1800, o: -1 },
    drums: { k: 'x.....x...x.....', h: '..x...x...x.x.x.', kg: .1, hg: .014, hf: 9000 }, delay: .15 },
  caves: { bpm: 84, sc: 'minor', root: 57, lo: 1, seed: 37, prog: [0, 5, 3, 4, 0, 5, 6, 4], dens: 'low', rest: .2,
    lead: bell(.06, .7),
    bass: { st: 'drone', w: 'triangle', g: .1, a: .3, dec: 1, s: .7, r: .4, lp: 600 },
    arp: { st: 'q', w: 'sine', g: .028, a: .005, dec: .3, s: 0, r: .1, o: 0 },
    drums: { h: '........x.......', hg: .012, hf: 5000 }, delay: .4 },
  frost: { bpm: 92, sc: 'major', root: 64, lo: 1, seed: 41, prog: [0, 3, 5, 4, 0, 3, 1, 4], dens: 'mid', rest: .15,
    lead: bell(.045, .6),
    bass: { st: 'half', w: 'sine', g: .13, a: .01, dec: .4, s: .6, r: .1 },
    arp: bell(.014, .25, { st: 'up16', o: 1 }),
    pad: { w: 'triangle', g: .022, a: .4, dec: 1, s: .8, r: .4 },
    drums: { h: 'x.xxx.xxx.xxx.xx', hg: .007, hf: 10000 }, delay: .3 },
  volcano: { bpm: 128, sc: 'harm', root: 52, lo: 1, seed: 53, prog: [0, 5, 6, 4, 0, 5, 3, 4], dens: 'mid', rest: .1, fill: 1,
    lead: { w: 'square', g: .045, a: .004, dec: .12, s: .4, r: .05, lp: 2200 },
    bass: { st: 'pulse', w: 'sawtooth', g: .09, a: .004, dec: .08, s: .5, r: .03, lp: 700 },
    drums: { k: 'x...x...x...x...', s: '....x.......x...', h: '..x...x...x...x.', kg: .18, sg: .06, hg: .018 } },
  mire: { bpm: 76, sc: 'dorian', root: 50, lo: 1, seed: 61, prog: [0, 3, 0, 4, 5, 3, 6, 4], dens: 'low', rest: .15,
    lead: { w: 'triangle', g: .08, a: .02, dec: .4, s: .6, r: .15, vib: [4.5, 35] },
    bass: { st: 'rf', w: 'square', g: .08, a: .005, dec: .25, s: .5, r: .08, lp: 500 },
    drums: { k: 'x.....x.........', h: '....x.......x...', kg: .12, hg: .02, hf: 3000 }, delay: .25 },
  dunes: { bpm: 104, sc: 'hijaz', root: 52, lo: 1, seed: 71, prog: [0, 1, 0, 6, 0, 1, 3, 0], dens: 'mid', rest: .1,
    lead: { w: 'sawtooth', g: .04, a: .01, dec: .2, s: .6, r: .08, lp: 1500, vib: [5.5, 10] },
    bass: { st: 'drone', w: 'triangle', g: .1, a: .05, dec: .8, s: .7, r: .2 },
    drums: { k: 'x.....x...x.....', s: '....x.......x.x.', h: '..x...x.....x...', kg: .15, sg: .035, hg: .022, hf: 4000 }, delay: .2 },
  sky: { bpm: 96, sc: 'lydian', root: 62, lo: 1, seed: 83, prog: [0, 1, 0, 1, 3, 4, 0, 1], dens: 'low', rest: .12,
    lead: { w: 'sine', g: .075, a: .03, dec: .4, s: .7, r: .15, vib: [5, 8] },
    bass: { st: 'half', w: 'sine', g: .11, a: .02, dec: .4, s: .6, r: .1 },
    pad: { w: 'triangle', g: .028, a: .5, dec: 1, s: .8, r: .5 },
    drums: { h: '....x.......x...', hg: .01 }, delay: .35 },
  grave: { bpm: 150, m: 3, sc: 'harm', root: 57, lo: 1, seed: 97, prog: [0, 0, 3, 4, 0, 5, 3, 4], dens: 'mid', rest: .1,
    lead: { w: 'square', g: .042, a: .004, dec: .15, s: .35, r: .06, lp: 1800 },
    bass: { st: 'waltz', w: 'triangle', g: .12, a: .005, dec: .2, s: .5, r: .05 },
    comp: { w: 'square', g: .014, a: .003, dec: .1, s: .2, r: .04, lp: 1200 },
    drums: { h: '....x...x...', hg: .01 }, delay: .15 },
  rift: { bpm: 70, sc: 'minor', root: 50, lo: 1, seed: 101, prog: [0, 5, 2, 6, 0, 5, 3, 4], dens: 'low', rest: .3,
    lead: bell(.05, .9),
    bass: { st: 'drone', w: 'sine', g: .11, a: .4, dec: 1, s: .8, r: .5 },
    pad: { w: 'sawtooth', g: .016, a: .8, dec: 1.5, s: .8, r: .8, lp: 900 },
    arp: { st: 'q', w: 'sine', g: .022, a: .01, dec: .4, s: 0, r: .1, o: 1 }, delay: .45 },
  tower: { bpm: 90, sc: 'harm', root: 55, lo: 1, seed: 113, prog: [0, 4, 5, 4, 0, 3, 4, 4], dens: 'mid', rest: .2,
    lead: { w: 'triangle', g: .07, a: .008, dec: .3, s: .5, r: .1 },
    bass: { st: 'drone', w: 'triangle', g: .09, a: .1, dec: .8, s: .7, r: .3 },
    arp: { st: 'up8', w: 'square', g: .016, a: .003, dec: .1, s: .2, r: .04, lp: 900, o: 0 },
    drums: { k: 'x...............', h: '........x.......', kg: .1, hg: .015 }, delay: .3 },
  boss: { bpm: 140, sc: 'minor', root: 50, lo: 1, seed: 127, prog: [0, 0, 5, 4, 0, 0, 6, 4], dens: 'high', rest: .08, fill: 1,
    lead: { w: 'square', g: .042, a: .003, dec: .1, s: .4, r: .04, lp: 2600 },
    bass: { st: 'pulse', w: 'sawtooth', g: .09, a: .004, dec: .08, s: .5, r: .03, lp: 600 },
    drums: { k: 'x.....x.x...x...', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.', kg: .19, sg: .07, hg: .016 } },
  chapter: { bpm: 156, sc: 'harm', root: 52, lo: 1, seed: 131, prog: [0, 5, 1, 4, 0, 5, 3, 4], dens: 'high', rest: .05, fill: 1,
    lead: { w: 'sawtooth', g: .035, a: .003, dec: .1, s: .5, r: .04, lp: 2200 },
    bass: { st: 'pulse', w: 'sawtooth', g: .09, a: .004, dec: .07, s: .5, r: .03, lp: 700 },
    arp: { st: 'up8', w: 'square', g: .016, a: .002, dec: .06, s: .2, r: .03, lp: 1200, o: 0 },
    drums: { k: 'x...x...x...x.x.', s: '....x.......x...', h: 'x.xxx.xxx.xxx.xx', kg: .2, sg: .07, hg: .011 } },
  cogs: { bpm: 112, sc: 'dorian', root: 57, lo: 1, seed: 113, prog: [0, 3, 4, 0, 5, 3, 4, 4], dens: 'mid', rest: .1,
    lead: { w: 'square', g: .04, a: .004, dec: .12, s: .3, r: .05, lp: 2200 },
    bass: { st: 'half', w: 'triangle', g: .12, a: .005, dec: .2, s: .5, r: .05 },
    comp: { w: 'square', g: .014, a: .003, dec: .08, s: .2, r: .04, lp: 1400 },
    drums: { k: 'x.......x.......', h: 'x.x.x.x.x.x.x.x.', kg: .1, hg: .012, hf: 8000 }, delay: .2 },
  deep: { bpm: 76, sc: 'dorian', root: 55, lo: 1, seed: 117, prog: [0, 3, 5, 4, 0, 3, 6, 4], dens: 'low', rest: .22,
    lead: bell(.05, .8),
    bass: { st: 'drone', w: 'sine', g: .11, a: .4, dec: 1, s: .8, r: .5 },
    arp: { st: 'q', w: 'sine', g: .026, a: .005, dec: .3, s: 0, r: .1, o: 0 },
    pad: { w: 'triangle', g: .024, a: .6, dec: 1, s: .8, r: .6 },
    drums: { h: '........x.......', hg: .01, hf: 4000 }, delay: .45 },
  prism: { bpm: 104, sc: 'lydian', root: 64, seed: 131, prog: [0, 3, 1, 4, 0, 5, 3, 4], dens: 'mid', rest: .14,
    lead: bell(.055, .7),
    bass: { st: 'half', w: 'sine', g: .11, a: .02, dec: .4, s: .6, r: .1 },
    pad: { w: 'triangle', g: .024, a: .5, dec: 1, s: .8, r: .5 },
    arp: { st: 'q', w: 'sine', g: .026, a: .005, dec: .25, s: 0, r: .08, o: 1 },
    drums: { h: '..x...x...x...x.', hg: .01 }, delay: .35 },
  carnival: { bpm: 138, m: 3, sc: 'minor', root: 55, lo: 1, seed: 137, prog: [0, 4, 0, 4, 3, 0, 4, 0], dens: 'mid', rest: .08,
    lead: { w: 'square', g: .04, a: .004, dec: .12, s: .4, r: .05, lp: 2400, vib: [6, 10] },
    bass: { st: 'waltz', w: 'triangle', g: .12, a: .005, dec: .2, s: .5, r: .05 },
    comp: { w: 'triangle', g: .016, a: .003, dec: .1, s: .2, r: .04, lp: 1600 },
    drums: { h: '..x.x...x.x.', hg: .01 }, delay: .18 },
  citadel: { bpm: 92, sc: 'lydian', root: 62, seed: 151, prog: [0, 3, 4, 5, 0, 3, 1, 4], dens: 'mid', rest: .12,
    lead: bell(.06, .8),
    bass: { st: 'half', w: 'triangle', g: .11, a: .02, dec: .4, s: .6, r: .1 },
    pad: { w: 'triangle', g: .03, a: .6, dec: 1.2, s: .85, r: .6 },
    arp: { st: 'up8', w: 'sine', g: .022, a: .005, dec: .3, s: .2, r: .08, o: 1 },
    drums: { k: 'x.......x.......', h: '....x.......x...', kg: .08, hg: .012 }, delay: .35 },
  fallen: { bpm: 96, sc: 'phryg', root: 50, lo: 1, seed: 211, prog: [0, 1, 5, 4, 0, 1, 3, 4], dens: 'mid', rest: .14,
    lead: bell(.05, .9),
    bass: { st: 'half', w: 'sawtooth', g: .08, a: .02, dec: .4, s: .6, r: .1, lp: 500 },
    pad: { w: 'sawtooth', g: .02, a: .8, dec: 1.4, s: .85, r: .8, lp: 800 },
    drums: { k: 'x.......x..x....', s: '........x.......', h: '....x.......x...', kg: .16, sg: .05, hg: .012 }, delay: .4 },
  gate: { bpm: 118, sc: 'harm', root: 45, lo: 1, seed: 223, prog: [0, 5, 1, 4, 0, 5, 6, 4], dens: 'mid', rest: .1, fill: 1,
    lead: { w: 'square', g: .04, a: .004, dec: .14, s: .4, r: .05, lp: 1800 },
    bass: { st: 'pulse', w: 'sawtooth', g: .1, a: .004, dec: .08, s: .5, r: .03, lp: 500 },
    comp: { w: 'square', g: .014, a: .003, dec: .08, s: .2, r: .04, lp: 1100 },
    drums: { k: 'x..x..x...x..x..', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.', kg: .2, sg: .06, hg: .012 } },
  shatter: { bpm: 88, sc: 'loc', root: 52, lo: 1, seed: 227, prog: [0, 1, 4, 3, 0, 1, 6, 4], dens: 'low', rest: .2,
    lead: bell(.055, .6),
    bass: { st: 'drone', w: 'sawtooth', g: .08, a: .3, dec: 1, s: .7, r: .4, lp: 500 },
    arp: bell(.014, .3, { st: 'up16', o: 1 }),
    drums: { k: 'x.........x.....', h: '..x.....x.x.....', kg: .14, hg: .01, hf: 9000 }, delay: .45 },
  boil: { bpm: 72, sc: 'phryg', root: 45, lo: 1, seed: 229, prog: [0, 1, 0, 6, 5, 1, 3, 4], dens: 'low', rest: .22,
    lead: { w: 'triangle', g: .07, a: .02, dec: .4, s: .5, r: .2, vib: [4, 18] },
    bass: { st: 'drone', w: 'sawtooth', g: .09, a: .5, dec: 1, s: .8, r: .6, lp: 400 },
    pad: { w: 'sawtooth', g: .018, a: 1, dec: 1.5, s: .8, r: .8, lp: 700 },
    drums: { k: 'x.......x.......', h: '......x.......x.', kg: .15, hg: .01, hf: 4000 }, delay: .5 },
  furnace: { bpm: 132, sc: 'harm', root: 43, lo: 1, seed: 233, prog: [0, 0, 5, 1, 0, 0, 6, 4], dens: 'high', rest: .08, fill: 1,
    lead: { w: 'square', g: .038, a: .003, dec: .1, s: .4, r: .04, lp: 2000 },
    bass: { st: 'pulse', w: 'sawtooth', g: .1, a: .004, dec: .07, s: .5, r: .03, lp: 600 },
    comp: { w: 'square', g: .016, a: .003, dec: .06, s: .2, r: .03, lp: 1000 },
    drums: { k: 'x...x...x...x...', s: '..x...x...x...x.', h: 'xxxxxxxxxxxxxxxx', kg: .2, sg: .05, hg: .008, hf: 7000 } },
  burnvoid: { bpm: 66, sc: 'loc', root: 48, lo: 1, seed: 239, prog: [0, 4, 1, 6, 0, 4, 3, 1], dens: 'low', rest: .3,
    lead: bell(.05, 1),
    bass: { st: 'drone', w: 'sine', g: .12, a: .5, dec: 1, s: .8, r: .6 },
    pad: { w: 'sawtooth', g: .02, a: 1, dec: 1.6, s: .85, r: 1, lp: 1000 },
    arp: { st: 'q', w: 'sine', g: .022, a: .01, dec: .4, s: 0, r: .1, o: 1 },
    drums: { k: 'x...............', h: '........x.......', kg: .12, hg: .008 }, delay: .55 },
  ossuary: { bpm: 152, m: 3, sc: 'harm', root: 47, lo: 1, seed: 241, prog: [0, 5, 1, 4, 0, 5, 3, 4], dens: 'mid', rest: .08,
    lead: { w: 'square', g: .038, a: .003, dec: .1, s: .4, r: .04, lp: 2000 },
    bass: { st: 'waltz', w: 'sawtooth', g: .09, a: .005, dec: .12, s: .5, r: .04, lp: 600 },
    comp: { w: 'square', g: .014, a: .003, dec: .08, s: .2, r: .04, lp: 1200 },
    drums: { k: 'x.....x.....', s: '...x.....x..', h: 'x.x.x.x.x.x.', kg: .17, sg: .05, hg: .01 } },
  stormfire: { bpm: 140, sc: 'phryg', root: 45, lo: 1, seed: 251, prog: [0, 1, 5, 4, 0, 1, 6, 4], dens: 'high', rest: .06, fill: 1,
    lead: { w: 'sawtooth', g: .032, a: .003, dec: .1, s: .5, r: .04, lp: 2400 },
    bass: { st: 'pulse', w: 'sawtooth', g: .09, a: .004, dec: .07, s: .5, r: .03, lp: 650 },
    arp: { st: 'up16', w: 'square', g: .012, a: .002, dec: .05, s: .2, r: .03, lp: 1500, o: 1 },
    drums: { k: 'x..x..x.x..x..x.', s: '....x.......x...', h: 'x.xxx.xxx.xxx.xx', kg: .2, sg: .07, hg: .01 } },
  glass: { bpm: 100, sc: 'hijaz', root: 47, lo: 1, seed: 257, prog: [0, 1, 0, 4, 5, 1, 0, 4], dens: 'mid', rest: .14,
    lead: { w: 'triangle', g: .07, a: .01, dec: .3, s: .5, r: .1, vib: [5, 14] },
    bass: { st: 'half', w: 'sawtooth', g: .08, a: .02, dec: .3, s: .6, r: .1, lp: 500 },
    pad: { w: 'sawtooth', g: .018, a: .8, dec: 1.2, s: .8, r: .6, lp: 800 },
    drums: { k: 'x.....x...x.....', s: '....x.......x...', h: '..x...x...x...x.', kg: .17, sg: .05, hg: .012 }, delay: .25 },
  bloodmire: { bpm: 70, sc: 'phryg', root: 43, lo: 1, seed: 263, prog: [0, 1, 3, 1, 0, 6, 5, 1], dens: 'low', rest: .2,
    lead: { w: 'triangle', g: .07, a: .02, dec: .4, s: .5, r: .15, vib: [3, 20] },
    bass: { st: 'drone', w: 'sawtooth', g: .1, a: .4, dec: 1, s: .8, r: .5, lp: 380 },
    pad: { w: 'sawtooth', g: .02, a: 1, dec: 1.5, s: .8, r: .8, lp: 600 },
    drums: { k: 'x.......x...x...', h: '....x.......x...', kg: .17, hg: .01, hf: 5000 }, delay: .4 },
  throat: { bpm: 144, sc: 'harm', root: 40, lo: 1, seed: 269, prog: [0, 1, 0, 5, 0, 1, 6, 4], dens: 'high', rest: .06, fill: 1,
    lead: { w: 'sawtooth', g: .034, a: .003, dec: .1, s: .5, r: .04, lp: 2000 },
    bass: { st: 'pulse', w: 'sawtooth', g: .11, a: .004, dec: .07, s: .5, r: .03, lp: 550 },
    comp: { w: 'square', g: .015, a: .003, dec: .06, s: .2, r: .03, lp: 900 },
    drums: { k: 'x.x.x...x.x.x...', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.', kg: .21, sg: .07, hg: .012 } },
  frozen: { bpm: 60, sc: 'loc', root: 52, lo: 1, seed: 271, prog: [0, 1, 4, 6, 0, 1, 3, 4], dens: 'low', rest: .3,
    lead: bell(.05, 1.1),
    bass: { st: 'drone', w: 'sine', g: .12, a: .6, dec: 1, s: .8, r: .8 },
    pad: { w: 'triangle', g: .03, a: 1.2, dec: 1.5, s: .85, r: 1 },
    arp: bell(.012, .4, { st: 'q', o: 1 }),
    drums: { h: '........x.......', hg: .008, hf: 10000 }, delay: .6 },
  writhe: { bpm: 80, sc: 'loc', root: 45, lo: 1, seed: 277, prog: [0, 1, 0, 4, 0, 1, 6, 4], dens: 'low', rest: .18,
    lead: { w: 'square', g: .03, a: .02, dec: .3, s: .4, r: .1, lp: 1200, vib: [7, 22] },
    bass: { st: 'drone', w: 'sawtooth', g: .1, a: .3, dec: 1, s: .8, r: .4, lp: 420 },
    arp: { st: 'q', w: 'sine', g: .024, a: .005, dec: .3, s: 0, r: .1, o: 0 },
    drums: { k: 'x..x....x..x....', h: '......x.......x.', kg: .15, hg: .01, hf: 4500 }, delay: .4 },
  ashsea: { bpm: 84, sc: 'phryg', root: 48, lo: 1, seed: 281, prog: [0, 3, 1, 4, 0, 5, 1, 4], dens: 'low', rest: .18,
    lead: { w: 'triangle', g: .07, a: .02, dec: .4, s: .5, r: .2, vib: [4, 10] },
    bass: { st: 'walk', w: 'sawtooth', g: .08, a: .01, dec: .3, s: .6, r: .1, lp: 450 },
    pad: { w: 'sawtooth', g: .02, a: 1, dec: 1.5, s: .8, r: .8, lp: 750 },
    drums: { k: 'x.....x.........', h: '....x.......x...', kg: .14, hg: .01 }, delay: .45 },
  burnwoods: { bpm: 124, sc: 'harm', root: 48, lo: 1, seed: 11, prog: [0, 5, 3, 4, 0, 5, 1, 4], dens: 'mid', rest: .1, fill: 1,
    lead: { w: 'square', g: .042, a: .004, dec: .15, s: .3, r: .06, lp: 2200 },
    bass: { st: 'pulse', w: 'sawtooth', g: .1, a: .004, dec: .08, s: .5, r: .03, lp: 600 },
    pad: { w: 'sawtooth', g: .016, a: .8, dec: 1.2, s: .8, r: .6, lp: 800 },
    drums: { k: 'x...x...x...x.x.', s: '....x.......x...', h: '..x...x...x...x.', kg: .2, sg: .07, hg: .016 }, delay: .2 },
  hellchapter: { bpm: 164, sc: 'phryg', root: 45, lo: 1, seed: 307, prog: [0, 1, 5, 4, 0, 1, 6, 4], dens: 'high', rest: .05, fill: 1,
    lead: { w: 'sawtooth', g: .034, a: .003, dec: .09, s: .5, r: .04, lp: 2400 },
    bass: { st: 'pulse', w: 'sawtooth', g: .11, a: .004, dec: .06, s: .5, r: .03, lp: 650 },
    arp: { st: 'up16', w: 'square', g: .014, a: .002, dec: .05, s: .2, r: .03, lp: 1300, o: 0 },
    drums: { k: 'x.x.x.x.x.x.x.xx', s: '....x.......x...', h: 'x.xxx.xxx.xxx.xx', kg: .21, sg: .08, hg: .011 } },
  lordbelow: { bpm: 172, sc: 'harm', root: 41, lo: 1, seed: 313, prog: [0, 1, 0, 5, 6, 1, 4, 4], dens: 'high', rest: .04, fill: 1,
    lead: { w: 'sawtooth', g: .036, a: .003, dec: .09, s: .55, r: .04, lp: 2600, vib: [6, 8] },
    bass: { st: 'pulse', w: 'sawtooth', g: .12, a: .004, dec: .06, s: .5, r: .03, lp: 700 },
    pad: { w: 'sawtooth', g: .02, a: .4, dec: 1, s: .85, r: .5, lp: 1100 },
    arp: { st: 'up16', w: 'square', g: .013, a: .002, dec: .05, s: .2, r: .03, lp: 1400, o: 1 },
    drums: { k: 'xxx.x.x.xxx.x.x.', s: '....x.......x..x', h: 'x.xxx.xxx.xxx.xx', kg: .22, sg: .08, hg: .011 } },
  victory: { bpm: 96, sc: 'major', root: 60, seed: 331, prog: [0, 4, 5, 3, 0, 4, 1, 4], dens: 'mid', rest: .12,
    lead: bell(.06, .8),
    bass: { st: 'half', w: 'triangle', g: .12, a: .02, dec: .4, s: .6, r: .1 },
    pad: { w: 'triangle', g: .03, a: .6, dec: 1.2, s: .85, r: .6 },
    arp: { st: 'up8', w: 'sine', g: .022, a: .005, dec: .3, s: .2, r: .08, o: 1 },
    drums: { k: 'x.......x.......', h: '....x.......x...', kg: .1, hg: .012 }, delay: .35 }
};
const RH = {
  4: { low: [[4, 4], [6, 2], [8], [2, 6], [4, 2, 2]], mid: [[2, 2, 2, 2], [3, 1, 2, 2], [2, 1, 1, 4], [4, 2, 2], [2, 2, 4], [3, 3, 2], [1, 1, 2, 2, 2]], high: [[1, 1, 1, 1, 2, 2], [2, 1, 1, 2, 1, 1], [1, 1, 2, 1, 1, 2], [2, 2, 1, 1, 1, 1], [1, 1, 1, 1, 1, 1, 2]] },
  3: { low: [[6], [4, 2], [2, 4]], mid: [[2, 2, 2], [4, 2], [3, 1, 2], [2, 1, 1, 2]], high: [[1, 1, 2, 2], [2, 1, 1, 1, 1], [1, 1, 1, 1, 2]] }
};
const FORM = [0, 1, 0, 2, 3, 1, 0, 4];
const STEPS = [-1, 1, -1, 1, -2, 2, 0, -3, 3, 1, -1];
const rngOf = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const pick = (r, a) => a[Math.floor(r() * a.length)];
const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
const pitch = (tr, deg, base) => { const s = SC[tr.sc], n = s.length; return base + s[((deg % n) + n) % n] + 12 * Math.floor(deg / n); };
const isChord = (d, c) => { const x = (((d - c) % 7) + 7) % 7; return x === 0 || x === 2 || x === 4; };
const nearChord = (d, c) => { for (let o = 0; o < 7; o++) { if (isChord(d + o, c)) return d + o; if (isChord(d - o, c)) return d - o; } return d; };
const noiseOf = new WeakMap();
function noise(c) {
  let b = noiseOf.get(c);
  if (!b) { b = c.createBuffer(1, c.sampleRate, c.sampleRate); const d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; noiseOf.set(c, b); }
  return b;
}
function note(c, outs, t, f, d, ins) {
  const g = c.createGain(), pk = ins.g, a = ins.a ?? .005, dec = ins.dec ?? .2, s = ins.s ?? .5, r = ins.r ?? .08;
  const end = t + Math.max(d, a + .01);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(pk, t + a);
  g.gain.setTargetAtTime(pk * s, t + a, dec / 3);
  g.gain.setTargetAtTime(0, end, r / 3);
  const stop = s ? end + r * 1.5 + .02 : Math.min(end + r * 1.5, t + a + dec * 2) + .02;
  let inp = g;
  if (ins.lp) { const fl = c.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = ins.lp; fl.connect(g); inp = fl; }
  const o = c.createOscillator();
  if (ins.w === 'bell') {
    o.type = 'sine';
    const m = c.createOscillator(), mg = c.createGain();
    m.frequency.value = f * 3.5;
    mg.gain.setValueAtTime(f * 2.5, t); mg.gain.setTargetAtTime(0, t, .08);
    m.connect(mg); mg.connect(o.frequency); m.start(t); m.stop(stop);
  } else o.type = ins.w;
  o.frequency.value = f;
  if (ins.vib) {
    const l = c.createOscillator(), lg = c.createGain();
    l.frequency.value = ins.vib[0]; lg.gain.value = f * (Math.pow(2, ins.vib[1] / 1200) - 1);
    l.connect(lg); lg.connect(o.frequency); l.start(t); l.stop(stop);
  }
  o.connect(inp); o.start(t); o.stop(stop);
  for (const x of outs) g.connect(x);
}
function kick(c, out, t, v) {
  const o = c.createOscillator(), g = c.createGain();
  o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(45, t + .12);
  g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + .25);
  o.connect(g); g.connect(out); o.start(t); o.stop(t + .27);
  const k2 = c.createOscillator(), g2 = c.createGain();
  k2.type = 'triangle'; k2.frequency.setValueAtTime(320, t); k2.frequency.exponentialRampToValueAtTime(140, t + .05);
  g2.gain.setValueAtTime(v * .7, t); g2.gain.exponentialRampToValueAtTime(.001, t + .07);
  k2.connect(g2); g2.connect(out); k2.start(t); k2.stop(t + .09);
}
function hat(c, out, t, v, hf = 7000, len = .04) {
  const n = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain();
  n.buffer = noise(c); fl.type = 'highpass'; fl.frequency.value = hf;
  g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + len);
  n.connect(fl); fl.connect(g); g.connect(out); n.start(t, Math.random() * .5); n.stop(t + len + .02);
}
function snare(c, out, t, v) {
  const n = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain();
  n.buffer = noise(c); fl.type = 'bandpass'; fl.frequency.value = 1800; fl.Q.value = .7;
  g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + .15);
  n.connect(fl); fl.connect(g); g.connect(out); n.start(t, Math.random() * .5); n.stop(t + .17);
  const o = c.createOscillator(), og = c.createGain();
  o.type = 'triangle'; o.frequency.value = 190;
  og.gain.setValueAtTime(v * .6, t); og.gain.exponentialRampToValueAtTime(.001, t + .08);
  o.connect(og); og.connect(out); o.start(t); o.stop(t + .1);
}
function player(c, out, key, t0) {
  const tr = TR[key], g = c.createGain(), p = { key, tr, g, c, bar: 0, next: t0, motifs: {}, prev: 4, sends: [g] };
  g.connect(out);
  if (tr.delay) {
    const d = c.createDelay(1), fb = c.createGain(), wet = c.createGain();
    d.delayTime.value = 45 / tr.bpm; fb.gain.value = .3; wet.gain.value = tr.delay;
    d.connect(fb); fb.connect(d); d.connect(wet); wet.connect(g);
    p.sends = [g, d];
  }
  return p;
}
function motif(p, id) {
  if (p.motifs[id]) return p.motifs[id];
  const tr = p.tr, r = rngOf(tr.seed * 1000 + id * 7919), rh = pick(r, RH[tr.m || 4][tr.dens]);
  return p.motifs[id] = rh.map((d, i) => ({ d, st: i ? pick(r, STEPS) : 0, rest: i > 0 && r() < tr.rest, snap: r() < .5 }));
}
function bar(p, t) {
  const { c, tr, g } = p, m = tr.m || 4, n8 = m * 2, e = 30 / tr.bpm, s16 = e / 2, loop = Math.floor(p.bar / 8), bi = p.bar % 8;
  const ch = tr.prog[bi], nx = tr.prog[(bi + 1) % 8], vr = rngOf(tr.seed * 31 + p.bar * 977);
  const lb = tr.root + 12 * (tr.lo || 0);
  let id = FORM[bi];
  if (loop > 0 && vr() < .25) id += 10 * loop + bi;
  let deg = null, pos = 0;
  for (const nt of motif(p, id)) {
    if (deg === null) deg = nearChord(p.prev, ch);
    else { deg += nt.st; if (nt.d >= 2 && nt.snap) deg = nearChord(deg, ch); }
    if (deg < 0) deg = -deg; if (deg > 12) deg = 24 - deg;
    if (!nt.rest) note(c, p.sends, t + pos * e, mtof(pitch(tr, deg, lb)), nt.d * e * .9, tr.lead);
    pos += nt.d;
  }
  p.prev = deg ?? p.prev;
  const B = tr.bass, bb = tr.root - 24, BH = { ...B, w: 'square', g: B.g * .3, lp: 1500, a: Math.max(B.a ?? .005, .005) }, bn = (d, at, len, ins = B) => { const f = mtof(pitch(tr, d, bb)); note(c, [g], t + at * e, f, len * e, ins); note(c, [g], t + at * e, f * 2, len * e, BH); };
  if (B.st === 'rf') { bn(ch, 0, 3); bn(ch + 4, 4, 3); }
  else if (B.st === 'r8') for (let i = 0; i < n8; i++) bn(ch + (i % 2 ? 7 : 0), i, .9);
  else if (B.st === 'pulse') for (let i = 0; i < n8 * 2; i++) bn(i === n8 * 2 - 2 ? ch + 4 : ch, i / 2, .45);
  else if (B.st === 'walk') { bn(ch, 0, 1.8); bn(ch + 2, 2, 1.8); bn(ch + 4, 4, 1.8); bn(nx + (nx > ch ? -1 : 1), 6, 1.8); }
  else if (B.st === 'drone') bn(ch, 0, n8);
  else if (B.st === 'half') { bn(ch, 0, m); bn(ch + 4, m, m); }
  else if (B.st === 'waltz') { bn(ch, 0, 1.8); for (const at of [2, 4]) for (const d of [ch + 2, ch + 4]) note(c, [g], t + at * e, mtof(pitch(tr, d, tr.root - 12)), e * 1.2, tr.comp); }
  if (tr.arp) {
    const A = tr.arp, ab = tr.root + 12 * (A.o || 0), tones = [ch, ch + 2, ch + 4, ch + 7];
    if (A.st === 'up8') for (let i = 0; i < n8; i++) note(c, p.sends, t + i * e, mtof(pitch(tr, tones[i % 4], ab)), e * .8, A);
    else if (A.st === 'up16') for (let i = 0; i < n8 * 2; i++) note(c, p.sends, t + i * s16, mtof(pitch(tr, tones[[0, 1, 2, 3, 2, 1][i % 6]], ab)), s16 * .8, A);
    else if (A.st === 'q') for (let i = 0; i < m; i++) note(c, p.sends, t + i * 2 * e, mtof(pitch(tr, [ch, ch + 4, ch + 2, ch + 7][i % 4], ab)), e * 1.6, A);
  }
  if (tr.pad) for (const d of [ch, ch + 2, ch + 4]) note(c, [g], t, mtof(pitch(tr, d, tr.root)), n8 * e * .95, tr.pad);
  const D = tr.drums;
  if (D) {
    const n16 = m * 4;
    for (let i = 0; i < n16; i++) {
      const at = t + i * s16;
      if (D.k && D.k[i] === 'x') kick(c, g, at, D.kg);
      if (D.s && D.s[i] === 'x') snare(c, g, at, D.sg);
      if (D.h && D.h[i] === 'x') hat(c, g, at, D.hg * (i % 4 ? .7 : 1), D.hf);
    }
    if (tr.fill && bi === 7) for (let i = n16 - 4; i < n16; i++) snare(c, g, t + i * s16, D.sg * (.6 + .1 * (i - n16 + 4)));
  }
  p.next = t + n8 * e;
  p.bar++;
}
const outLevel = v => .4 * v * v;
function chain(c, v) {
  const mg = c.createGain(), cp = c.createDynamicsCompressor();
  cp.threshold.value = -16; cp.knee.value = 10; cp.ratio.value = 10; cp.attack.value = .005; cp.release.value = .2;
  mg.gain.value = outLevel(v);
  mg.connect(cp); cp.connect(c.destination);
  return mg;
}
let ctx = null, master = null, vol = .6, want = null, cur = null, players = [], timer = null;
function start(key) {
  if (cur && cur.key === key) return;
  const now = ctx.currentTime;
  if (cur) { cur.g.gain.cancelScheduledValues(now); cur.g.gain.setValueAtTime(cur.g.gain.value, now); cur.g.gain.linearRampToValueAtTime(0, now + 1.5); cur.dying = now + 1.6; }
  const p = player(ctx, master, key, now + .05);
  p.g.gain.setValueAtTime(0, now); p.g.gain.linearRampToValueAtTime(1, now + (cur ? 1.5 : .6));
  players.push(p); cur = p;
}
function fadeOut() {
  if (!cur || !ctx) { cur = null; return; }
  const now = ctx.currentTime;
  cur.g.gain.cancelScheduledValues(now); cur.g.gain.setValueAtTime(cur.g.gain.value, now); cur.g.gain.linearRampToValueAtTime(0, now + 1.5); cur.dying = now + 1.6; cur = null;
}
function tick() {
  timer = setTimeout(tick, 25);
  if (!ctx || ctx.state !== 'running') return;
  const now = ctx.currentTime;
  for (let i = players.length - 1; i >= 0; i--) {
    const p = players[i];
    if (p.dying && now > p.dying) { p.g.disconnect(); players.splice(i, 1); continue; }
    if (vol <= 0 || p.dying) continue;
    if (p.next < now - .05) p.next = now + .05;
    while (p.next < now + .1) bar(p, p.next);
  }
}
return {
  keys: Object.keys(TR),
  unlock() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      ctx = new AC(); master = chain(ctx, vol);
    }
    if (ctx.state !== 'running') ctx.resume().catch(() => { });
    if (!timer) tick();
    if (want && !cur) start(want);
  },
  play(key) {
    if (!TR[key]) return;
    want = key;
    if (ctx) start(key);
  },
  stop() { want = null; fadeOut(); },
  setVolume(v) {
    vol = Math.max(0, Math.min(1, +v || 0));
    if (ctx) master.gain.setTargetAtTime(outLevel(vol), ctx.currentTime, .05);
  },
  get key() { return want; },
  get volume() { return vol; },
  render(c, key, secs, v = vol) {
    const p = player(c, chain(c, v), key, 0);
    while (p.next < secs) bar(p, p.next);
    return c.startRendering();
  }
};
})();
