// https://adventofcode.com/2026/day/2

const WAYPOINTS = "roygbv";

const part_1 = (p_raw, debug) => {
  let count = 0;
  const wo = WAYPOINTS.split("").reduce((acc, curr, i) => ((acc[curr] = i), acc), {});

  // Include initial position at the beggining of the program
  const p = WAYPOINTS[0].concat(p_raw);

  const dst = (from, to) => {
    let p1 = wo[from];
    let p2 = wo[to];
    // -1/+1 is a trick for same-color distance to compute `WAYPOINTS.length` instead of 0
    return ((WAYPOINTS.length + (p2 - p1 - 1)) % WAYPOINTS.length) + 1;
  };
  for (let i = 0; i < p.length - 1; i++) {
    const d = dst(p[i], p[i + 1]);
    debug && console.log(`distance ${p[i]}-${p[i + 1]}`, d);
    count += d;
  }
  return count;
};

const part_2 = (p, debug) => {
  // Count how many times each color appears
  const countMap = p.split("").reduce((acc, curr) => ((acc[curr] = (acc[curr] || 0) + 1), acc), {});
  const p_simplified = [];
  let part_count = 0;
  // If a color appears more than once, the max distance is `WAYPOINTS.length` (by placing them consecutive)
  // Avoid this compute by just multiplying
  for (const [wp, c] of Object.entries(countMap)) {
    p_simplified.push(wp);
    c > 1 && (part_count += WAYPOINTS.length * (c - 1));
  }
  // sort the colors:
  // - WAYPOINTS[0] at the beggining, to force the max initial distance
  // - then follow WAYPOINTS reverse-order
  const sorted_p = p_simplified
    .sort((a, b) => {
      let v = WAYPOINTS.indexOf(b) - WAYPOINTS.indexOf(a);
      if (a == WAYPOINTS[0] || b == WAYPOINTS[0]) return v * -1;
      return v;
    })
    .join("");
  return part_count + part_1(sorted_p, debug);
};

execute(async () => {
  const i = await fetch("https://adventofcode.com/2026/day/2/input")
    .then((r) => r.text())
    .then((raw) => raw.replace(/\n$/, "").split("\n"));

  const program = i[0];

  const p1 = part_1(program);
  const p2 = part_2(program);

  console.log("Part 1: ", p1);
  console.log("Part 2: ", p2);
});
