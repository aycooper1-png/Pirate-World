const mix = (a, b, t) => a + (b - a) * t;
const smooth = x => x * x * (3 - 2 * x);

// Visitor decks have a single, symmetric, unobstructed span in every
// longitudinal row. Fixtures remain separate from the hull boundary.
export function visitorDeckOutline(rows, cell) {
  const spans = [];
  const center = (rows[0].length - 1) * cell / 2;
  for (const [rowIndex, row] of rows.entries()) {
    const left = row.indexOf('.');
    if (left < 0) continue;
    const right = row.lastIndexOf('.');
    if (row.slice(left, right + 1).includes('#') || (left + right) * cell / 2 !== center) return null;
    spans.push({z: rowIndex * cell, half: (right - left + 1) * cell / 2});
  }
  if (spans.length < 2 || spans.some((span, i) => i > 0 && span.z - spans[i - 1].z !== cell)) return null;
  const first = spans[0], last = spans.at(-1);
  const stern = first.z - cell / 2, bow = last.z + cell / 2;

  function width(z) {
    if (z < stern || z > bow) return -1;
    if (z < first.z) return first.half * mix(.82, 1, smooth((z - stern) / (cell / 2)));
    if (z > last.z) return last.half * Math.sqrt(Math.max(0, 1 - ((z - last.z) / (cell / 2)) ** 2));
    const index = Math.min(spans.length - 2, Math.floor((z - first.z) / cell));
    const left = spans[index], right = spans[index + 1];
    return mix(left.half, right.half, smooth((z - left.z) / cell));
  }

  return {center, stern, bow, width, contains(x, z, radius = 0) {
    // Sample the player circumference against the same curve the rails use.
    for (let i = 0; i < 12; i++) {
      const angle = i * Math.PI / 6;
      if (Math.abs(x + radius * Math.cos(angle) - center) > width(z + radius * Math.sin(angle))) return false;
    }
    return true;
  }};
}

export function drawVisitorDeck(batch, outline, plan, shade) {
  const {center, stern, bow, width} = outline;
  const hull = plan.hullTint || '#394d60';
  const band = plan.bandTint || '#b29a68';
  const plank = plan.deckTint || '#a97c53';
  const rail = plan.railTint || '#a97f54';
  const intervals = Math.ceil((bow - stern) / 1.12);
  const point = (z, side, y, scale = 1) => [center + side * width(z) * scale, y, z];
  const quad = (a, b, c, d, color) => {
    batch.tri(a, b, c, color);
    batch.tri(c, d, a, color);
  };
  for (let index = 0; index < intervals; index++) {
    const a = mix(stern, bow, index / intervals), b = mix(stern, bow, (index + 1) / intervals);
    const wa = width(a), wb = width(b);
    const left = Math.floor((center - Math.max(wa, wb)) / .89);
    const right = Math.ceil((center + Math.max(wa, wb)) / .89);
    const clamp = (x, w) => Math.max(center - w, Math.min(center + w, x));
    for (let j = left; j < right; j++) {
      const x = j * .89, x2 = x + .89;
      // The narrow seam never extends outside the rail on tapered rows.
      const A = clamp(x + .018, wa), B = clamp(x2 - .018, wa);
      const C = clamp(x2 - .018, wb), D = clamp(x + .018, wb);
      if (A === B && C === D) continue;
      const tone = shade(plank, 1.18 + .14 * Math.sin(j * 1.71 + Math.floor((index + j * 2) / 6) * .52));
      quad([A, 0, a], [B, 0, a], [C, 0, b], [D, 0, b], tone);
    }
    quad(point(a, -1, -.045), point(a, 1, -.045), point(b, 1, -.045), point(b, -1, -.045), shade(plank, .68));
    for (const side of [-1, 1]) {
      quad(point(a, side, .0), point(b, side, .0), point(b, side, -1.85, .94), point(a, side, -1.85, .94), hull);
      batch.bar(band, point(a, side, -.63, .984), point(b, side, -.63, .984), .10);
      const gate=plan.boardingGate,opening=gate?.side===side&&Math.abs((a+b)/2-gate.z)<gate.half;
      // A visitor deck needs to read as a ship, not a floating floor. Keep the
      // boarding gap open, but give the rest of the outline a visible
      // waist-high bulwark, cap rail and regularly spaced posts.
      if(!opening){
        // Deck coordinates are 0.4 m per unit: the rail must be visibly waist-high.
        quad(point(a, side, .04), point(b, side, .04), point(b, side, 2.2, .97), point(a, side, 2.2, .97), shade(rail, .78));
        batch.bar(rail, point(a, side, 2.5, .97), point(b, side, 2.5, .97), .30);
      }
      if (!opening&&index % 2 === 0) batch.bar(rail, point(a, side, .06), point(a, side, 2.5), .30);
    }
  }
  quad(point(stern, -1, 0), point(stern, 1, 0), point(stern, 1, -1.85, .94), point(stern, -1, -1.85, .94), hull);
  quad(point(stern, -1, .04), point(stern, 1, .04), point(stern, 1, 2.2, .97), point(stern, -1, 2.2, .97), shade(rail, .78));
  batch.bar(rail, point(stern, -1, 2.5, .97), point(stern, 1, 2.5, .97), .30);
  batch.bar(rail, point(stern, -1, .06), point(stern, -1, 2.5), .30);
  batch.bar(rail, point(stern, 1, .06), point(stern, 1, 2.5), .30);
}
