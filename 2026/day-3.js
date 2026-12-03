// https://adventofcode.com/2026/day/3

const solver = (input, { debug, rotation } = {}) => {
  const m = input.map((row) => row.split(""));
  // Given a point p_o and the right-square-corner p_r, validate if they form a square containing "#" in remaining corners
  const check_point = (p_o, p_r) => {
    const diff = [p_r[0] - p_o[0], p_r[1] - p_o[1]];
    return m[p_o[0] + diff[1]]?.[p_o[1] - diff[0]] === "#" && m[p_r[0] + diff[1]]?.[p_r[1] - diff[0]] === "#";
  };
  let counter = 0;
  for (let i = 0; i < m.length - 1; i++) {
    for (let j = 0; j < m[i].length - 1; j++) {
      if (m[i][j] !== "#") continue;
      for (let d = 1; d < m[i].length; d++) {
        const max_r = rotation ? Math.min(d - 1, m[i].length - i) : 0;
        for (let r = 0; r <= max_r; r++) {
          let p = [i + r, j + d - r];
          if (m[p[0]]?.[p[1]] !== "#") continue;
          let valid = check_point([i, j], p);
          debug && valid && console.log("[valid-square]", { point: [i, j].toString(), right: d });
          if (valid) counter++;
        }
      }
    }
  }
  return counter;
};

execute(async () => {
  const i = await fetch("https://adventofcode.com/2026/day/3/input")
    .then((r) => r.text())
    .then((raw) => raw.replace(/\n$/, "").split("\n"));

  const part_1 = solver(i, { rotation: false });
  const part_2 = solver(i, { rotation: true });

  console.log("Part 1: ", part_1);
  console.log("Part 2: ", part_2);
});
