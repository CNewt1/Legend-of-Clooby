const HUB = { set: null, chest: 'chest', gear: 'hero', train: 'hero', tal: 'hero', skill: 'skill', pet: 'hearth', hearth: 'hearth', star: 'hero', quest: 'adv', tow: 'adv', shop: 'adv', rank: 'adv', dig: 'hearth', work: 'hearth', relic: 'hearth', gems: 'hero', lib: 'skill' };
module.exports = async (p, t) => {
  if (t === 'set') { await p.locator('#gearb').click(); return; }
  await p.locator(`.tabs [data-h="${HUB[t]}"]`).click();
  const sub = p.locator(`#hubsub [data-t="${t}"]`);
  if (await sub.isVisible()) await sub.click();
};
