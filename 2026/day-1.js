// https://adventofcode.com/2026/day/1

const solver = (input) => {
  // generate a map with a counter for each container
  const map = input.reduce((acc, curr) => ((acc[curr] = (acc[curr] || 0) + 1), acc), {});

  // sort containers by counter
  const sorted = Object.entries(map).sort((a, b) => b[1] - a[1]);

  const result = (start, end) =>
    sorted
      .slice(start, end)
      .map((e) => parseInt(e[0]))
      .reduce((acc, curr) => acc * curr, 1);

  return {
    part_1: result(0, 3),
    part_2: result(-3),
  };
};

execute(async () => {
  const i = await fetch("https://adventofcode.com/2026/day/1/input")
    .then((r) => r.text())
    .then((raw) => raw.replace(/\n$/, "").split("\n"));

  const { part_1, part_2 } = solver(i);

  console.log("Part 1: ", part_1);
  console.log("Part 2: ", part_2);
});
