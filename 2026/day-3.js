// https://adventofcode.com/2026/day/3

const solver = (input, debug) => {
  const m = input.map((row) => row.split(""));
  // Given [x,y] and y', validate if the form a square containing "#" in the corners
  const check_point = (p, right) => {
    let d = right - p[1];
    return p[0] + d < m.length && m[p[0] + d][p[1]] === "#" && m[p[0] + d][right] == "#";
  };
  let counter = 0;
  for (let i = 0; i < m.length - 1; i++) {
    for (let j = 0; j < m[i].length - 1; j++) {
      if (m[i][j] !== "#") continue;
      for (let jj = j + 1; jj < m[i].length; jj++) {
        if (m[i][jj] !== "#") continue;
        let valid = check_point([i, j], jj);
        debug && valid && console.log("[valid-square]", { point: [i, j].toString(), right: jj });
        if (valid) counter++;
      }
    }
  }
  return counter;
};

execute(async () => {
  const i = await fetch("https://adventofcode.com/2026/day/3/input")
    .then((r) => r.text())
    .then((raw) => raw.replace(/\n$/, "").split("\n"));

  const r = solver(i);

  console.log("Part 1: ", r);
});
