const SkillFx = { ICON: {}, FX: {}, RANGED: {}, HIT: {}, CORE: {}, CAST: {}, ADV: {}, CASTANIM: {}, WIND: {} };
const fxAdd = o => { for (const k in o) Object.assign(SkillFx[k], o[k]); };
