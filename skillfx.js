const SkillFx = { ICON: {}, FX: {}, RANGED: {}, HIT: {}, CORE: {}, CAST: {}, ADV: {}, CASTANIM: {}, WIND: {}, SUM: {}, SUMANIM: {}, CRIT: {}, PET: {} };
const fxAdd = o => { for (const k in o) Object.assign(SkillFx[k], o[k]); };
