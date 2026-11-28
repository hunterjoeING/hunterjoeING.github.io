import { LENGTH, POD_RADIUS, JUMP, halfWidth, racingLine, islandRadius, islandCenter, random01, sectionAt } from './pod-course.js?v=0.2.0';
export function makeLayout(lap, seed) {
  const rocks = [], pickups = [], pads = [];
  const difficulty = Math.min(7, (lap - 1) * 3.5);
  const count = 26 + difficulty * 4;
  function rock(s, salt, branch, kind) {
    const width = halfWidth(s);
    const size = random01(seed + salt * 37);
    const radius = branch ? 1.2 + size * .35 : kind === 'pillar' ? 1.35 : 1.25 + size * 1.1;
    const margin = radius + POD_RADIUS + 1.45;
    const left = racingLine(s, -1), right = racingLine(s, 1);
    const edge = width - radius;
    const options = [];
    // Explicitly reserve BOTH paths, even while the island is only emerging.
    for (let u = -edge; u <= edge; u += 0.5) {
      if (Math.abs(u - left) < margin || Math.abs(u - right) < margin)
        continue;
      if (islandRadius(s) && Math.abs(u - islandCenter(s)) < islandRadius(s) + radius)
        continue;
      if (branch && Math.sign(u - islandCenter(s)) !== branch)
        continue;
      options.push(u);
    }
    if (!options.length)
      return;
    const u = options[Math.floor(random01(seed + salt * 67) * options.length)];
    rocks.push({ s, u, radius, kind, height: kind === 'pillar' ? 6 : radius * 1.5, clearance: Infinity, used: false });
  }
  for (let i = 0; i < count; i++) {
    const s = 120 + (i + random01(seed + i * 83) * 0.35) * (LENGTH - 220) / count;
    if (s > JUMP.lip - 80 && s < JUMP.end + 60)
      continue;
    const type = sectionAt(s).type;
    const kind = type === 'slot' && i % 2 ? 'pillar'
      : i % Math.max(4, 10 - Math.floor(difficulty)) === 2 ? 'fall' : 'rock';
    rock(s, i + 1, 0, kind);
  }
  rock(JUMP.lip - 12, 199, 0, 'rock');
  for (let i = 0; i < 4; i++)
    rock(3200 + i * 72, 210 + i, 1, 'rock');
  for (const s of [200, 645, 1170, 1580, 2090, 2635, 3216, 3410, 3790]) {
    pads.push({ s, u: racingLine(s, 1), used: false });
  }
  for (const start of [290, 900, 1480, 2180, 2560, 3360, 3740]) {
    for (let i = 0; i < 4; i++) {
      const s = start + i * 15;
      pickups.push({ s, u: racingLine(s, -1), used: false });
    }
  }
  return { lap, rocks, pads, pickups };
}
// The warning starts 125 m upstream. The stone settles before the driver reaches it.
export function fallHeight(distanceAhead) {
  if (distanceAhead >= 125)
    return 27;
  const t = Math.max(0, Math.min(1, (105 - distanceAhead) / 80));
  return 27 * (1 - t * t);
}
