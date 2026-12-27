// Review-only tuning for 028. Values are in world units, degrees and game-time milliseconds.
function stroke(name, duration, contact, reach, arc, damage, poise, cost, inner = 0) {
  return Object.freeze({name, duration, contact, reach, arc, damage, poise, cost, inner});
}
function weapon(name, light, heavy, stronger, weaker) {
  return Object.freeze({name, light: Object.freeze(light), heavy, stronger, weaker});
}
export const weapons = Object.freeze({
  cutlass: weapon('Cutlass', [
    stroke('Rising cross', 380, 209, 8.3, 92, 1, 18, 5),
    stroke('Returning sweep', 400, 200, 8.1, 111, 1.15, 20, 6),
    stroke('Anchor cut', 540, 378, 9.2, 66, 1.55, 30, 8)
  ], stroke('Low deck sweep', 780, 490, 9.4, 124, 1.9, 38, 20),
  'Quick, forgiving arc', 'Average reach and guard pressure'),
  twins: weapon('Twin blades', [
    stroke('Left opening', 300, 150, 6.9, 72, .77, 11, 5),
    stroke('Right return', 270, 138, 6.9, 72, .82, 13, 5),
    stroke('Cross and part', 360, 220, 7.2, 100, 1.16, 17, 8)
  ], stroke('Cross cutter', 630, 425, 7.6, 87, 1.95, 25, 18),
  'Fastest three-cut chain', 'Short reach and weak against planted guards'),
  greatblade: weapon('Greatblade', [
    stroke('Draw the weight', 620, 370, 10.5, 95, 1.55, 30, 9),
    stroke('Broad return', 640, 400, 10.9, 130, 1.7, 36, 12),
    stroke('Low timber', 780, 520, 10.5, 111, 2.1, 42, 14)
  ], stroke('Keel split', 1090, 710, 11.2, 74, 2.75, 68, 36),
  'Strongest blow against balance', 'Longest windup and a costly miss'),
  boathook: weapon('Boathook', [
    stroke('Far point', 450, 224, 13.6, 28, 1.12, 16, 6, 3.1),
    stroke('Side haft', 430, 240, 8.8, 69, 1.08, 22, 7),
    stroke('Hook the step', 520, 262, 13.4, 34, 1.38, 29, 11, 3.1)
  ], stroke('Haul and turn', 810, 480, 14.6, 37, 1.92, 43, 26, 3.5),
  'Longest straight reach', 'Point misses anyone inside the shaft'),
  chain: weapon('Weighted chain', [
    stroke('Outside coil', 520, 294, 11.2, 129, 1.12, 21, 9, 4.3),
    stroke('Return curl', 540, 321, 10.9, 140, 1.25, 26, 10, 4.3),
    stroke('Slack snap', 610, 400, 12.1, 113, 1.46, 35, 12, 4.4)
  ], stroke('Breakwater coil', 930, 577, 13.1, 163, 2.13, 48, 32, 4.7),
  'Largest outside sweep', 'Dead zone up close and poor fit for tight rooms'),
  fists: weapon('Bare hands', [
    stroke('Lead knuckle', 260, 123, 4.7, 56, .68, 14, 4),
    stroke('Rib hook', 310, 157, 4.9, 82, .85, 18, 5),
    stroke('Two-palm push', 390, 213, 5.1, 65, 1.03, 28, 6)
  ], stroke('Shoulder tide', 620, 368, 5.9, 78, 1.8, 44, 15),
  'Fast first contact and efficient close-range balance damage', 'Shortest reach')
});

export const input = Object.freeze({
  heavyAt: 290, guardAt: 175, parryFor: 145,
  guardArc: 120, parryArc: 72, rollCost: 18, parryCost: 8
});

// Angle is relative to the player's facing. The retargeted blade/hand sweep
// supersedes this envelope in live 027/028 combat. Use the envelope for comparison.
export function studyContact(strike, distance, angle, obstructed = false) {
  if (!strike || obstructed || !Number.isFinite(distance) || !Number.isFinite(angle)) return false;
  return distance >= strike.inner && distance <= strike.reach && Math.abs(angle) <= strike.arc / 2;
}

export function guardStudy(heldMs, angle, balance, pressure = 1) {
  if (![heldMs, angle, balance, pressure].every(Number.isFinite) || balance < 0 || pressure <= 0) return 'hit';
  if (heldMs < input.guardAt || Math.abs(angle) > input.guardArc / 2) return 'hit';
  if (heldMs < input.guardAt + input.parryFor && Math.abs(angle) <= input.parryArc / 2 && balance >= input.parryCost) {
    return 'parry';
  }
  return balance >= guardCost(pressure) ? 'guard' : 'break';
}

export function guardCost(pressure) {
  return Math.ceil(16 * pressure);
}

export function released(action, heldMs, cancelled = false) {
  if (cancelled || !Number.isFinite(heldMs) || heldMs < 0) return null;
  if (action === 'strike') return heldMs < input.heavyAt ? 'quick' : 'heavy';
  if (action === 'defend') return heldMs < input.guardAt ? 'roll' : null;
  return null;
}
