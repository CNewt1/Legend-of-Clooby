const RadArt = { ICON: {}, FX: {}, RANGED: {}, CASTANIM: {}, HIT: {}, CORE: {}, CAST: {}, ADV: {} };
const RadLook = (() => {
  const DEF = {};
  const rig = (id, cls, t) => HeroSkin.build('rasc_' + id, DEF[id](), cls, t);
  const anims = (id, cls) => HeroSkin.animsFor('rasc_' + id + cls, DEF[id](), cls);
  return { DEF, has: id => !!DEF[id], rig, anims };
})();
