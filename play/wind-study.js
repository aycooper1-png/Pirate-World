// Isolated helm study. Coordinates and speeds use the trial's world units.
// A wind bearing points where the air is travelling. Course 0 is east.
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const approach = (from, to, rate, dt) => to + (from - to) * Math.exp(-rate * dt);
const finite = (v, fallback = 0) => Number.isFinite(v) ? v : fallback;
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));

export const sails = Object.freeze(['Furled', 'Half', 'Full']);

export function sailingDrive(course, wind) {
  const a = wrap(course - wind);
  return .53 + .29 * Math.cos(a) + .59 * Math.sin(a) ** 2;
}

export function makeHelm() {
  return Object.seal({
    x: 0, y: 0, course: 0, speed: 0, heel: 0, load: 0, sail: 1,
    set: 1, luffing: false, catches: 0, catchCool: 0, boost: 0,
    pivot: 0, anchored: false, fast: false
  });
}

export function setSail(helm, position) {
  if (!Number.isInteger(position) || position < 0 || position >= sails.length) return false;
  helm.set = helm.sail = position;
  return true;
}

// This deliberately retains the old voyage drive formula for the accessible
// Fast Sail path. Its boost remains disabled in danger and in coastal water.
export function fastSailTarget(offshore, danger, power = 1, gear = 1) {
  const boost = danger ? 0 : clamp((offshore - 180) / 680, 0, 1);
  return 202 * (1 + 4 * boost) * clamp(power, 0, 1) * Math.max(0, gear);
}

export function stepHelm(h, dt, input, weather) {
  if (!Number.isFinite(dt) || dt <= 0) return [];
  const events = [];
  const seconds = Math.min(dt, 1);
  let remaining = seconds;
  const sail = Number.isInteger(input.sail) ? clamp(input.sail, 0, 2) : h.set;
  const rudder = clamp(finite(input.rudder), -1, 1);
  const power = clamp(finite(input.power, 1), 0, 1);
  const gear = Math.max(0, finite(input.gear, 1));
  const wind = finite(weather.bearing);
  const strength = clamp(finite(weather.strength, .65), 0, 1.5);
  const storm = clamp(finite(weather.storm), 0, 1);
  const anchoring = !!input.anchor;
  // A held Full order after an overload cannot repeatedly re-break the mast
  // every frame. The player must select a new trim before trying again.
  if (sail !== h.set) setSail(h, sail);
  h.fast = !!input.fast && !weather.danger;
  if (anchoring && !h.anchored && h.speed >= 85 && Math.abs(rudder) >= .55) {
    h.pivot = .52;
    events.push('pivot');
  }
  h.anchored = anchoring;
  while (remaining > 1e-9) {
    const slice = Math.min(1 / 60, remaining);
    remaining -= slice;
    const pivoting = h.pivot > 0 && anchoring;
    const steering = anchoring ? pivoting ? 2.85 : 0 : h.fast ? 2.5 : .64 + .86 * clamp(h.speed / 145, 0, 1);
    h.course = wrap(h.course + rudder * steering * slice);
    const windAngle = wrap(h.course - wind);
    const flank = Math.sin(windAngle);
    const drive = sailingDrive(h.course, wind);
    const exposed = h.sail === 2 && storm > .32 && !h.fast && power > .3;
    const targetLoad = exposed ? storm * strength * (.64 + .55 * Math.abs(flank)) : 0;
    h.load = Math.max(0, h.load + slice * (targetLoad > .82 ? (targetLoad - .82) * .66 : -.48));
    if (h.load >= 1) {
      h.load = .48;
      h.sail = 1;
      events.push('reefed after overload');
    }
    const luffing = h.sail > 0 && strength > .20 && drive < .44 && !anchoring && !h.fast;
    if (h.luffing && drive > .52 && h.catchCool <= 0 && Math.abs(rudder) > .10 && !anchoring && !h.fast) {
      h.catches++;
      h.catchCool = 1.7;
      h.boost = .72;
      events.push(h.catches % 3 === 0 ? 'third catch' : 'caught wind');
    }
    // Hysteresis prevents a tiny course change at the edge from farming catches.
    h.luffing = luffing || (h.luffing && drive <= .52 && strength > .20 && !anchoring && !h.fast && h.sail > 0);
    h.catchCool = Math.max(0, h.catchCool - slice);
    h.boost = Math.max(0, h.boost - slice);
    const canvas = [0, .65, 1][h.sail];
    const moving = anchoring ? 0 : h.fast
      ? fastSailTarget(finite(weather.offshore), false, power, gear)
      : 202 * gear * power * (.27 + canvas * (.18 + strength * .92 * drive)) * (h.boost ? 1.12 : 1);
    h.speed = approach(h.speed, moving, anchoring ? 5.2 : power ? 2.8 : 2.35, slice);
    if (!moving && h.speed < .6) h.speed = 0;
    const steeringHeel = rudder * Math.min(.32, h.speed * .0024);
    const canvasHeel = h.fast || anchoring ? 0 : flank * canvas * strength * (.095 + .21 * storm);
    h.heel = approach(h.heel, clamp(steeringHeel + canvasHeel, -.65, .65), 5, slice);
    const slip = !h.fast && Math.abs(rudder) > .72 && h.speed > 105 ? rudder * -.21 : 0;
    h.x += Math.cos(h.course + slip) * h.speed * slice;
    h.y += Math.sin(h.course + slip) * h.speed * slice;
    h.pivot = anchoring ? Math.max(0, h.pivot - slice) : 0;
  }
  return events;
}
