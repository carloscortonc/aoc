// https://adventofcode.com/2026/day/2

const WAYPOINTS = "roygbv";

const solver = (p, debug) => {
  let count = 0;
  const wo = WAYPOINTS.split("").reduce((acc, curr, i) => ((acc[curr] = i), acc), {});

  const dst = (from, to) => {
    let p1 = wo[from];
    let p2 = wo[to];
    return ((WAYPOINTS.length + (p2 - p1 - 1)) % WAYPOINTS.length) + 1;
  };
  for (let i = 0; i < p.length - 1; i++) {
    const d = dst(p[i], p[i + 1]);
    debug && console.log(`distance ${p[i]}-${p[i + 1]}`, d);
    count += d;
  }
  return count;
};

execute(async () => {
  const i = await fetch("https://adventofcode.com/2026/day/2/input")
    .then((r) => r.text())
    .then((raw) => raw.replace(/\n$/, "").split("\n"));

  const program = i[0];

  const part_1 = solver("r".concat(program));

  console.log("Part 1: ", part_1);
  // console.log("Part 2: ", part_2);
});
