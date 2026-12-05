// https://adventofcode.com/2026/day/4

const solver = (input) => {
  let counter = 0;
  for (const b of input) {
    let m = new Set(b.split(""));
    m.delete("?");
    // Check for single color, or no color at all
    if (m.size < 2) {
      counter++;
      continue;
    }
    let initial = b.split("").findIndex((e) => e !== "?");
    outer: for (let s = m.size; s <= b.length; s++) {
      let instructions = b.slice(initial, initial + s).split("");
      let offset = initial + s;
      if (s == b.length || offset == b.length) {
        counter += s;
        break;
      }
      for (let i = 0; i < b.length - offset; i++) {
        let instr_i = i % s;
        let final = b[offset + i];
        // update instruction with final decision
        if (final !== "?" && instructions[instr_i] == "?") {
          instructions[instr_i] = final;
        }
        // check for conflicting values
        else if (final !== "?" && final !== instructions[instr_i]) {
          break;
        }
        if (i == b.length - offset - 1) {
          counter += s;
          break outer;
        }
      }
    }
  }
  return counter;
};

execute(async () => {
  const i = await fetch("https://adventofcode.com/2026/day/4/input")
    .then((r) => r.text())
    .then((raw) => raw.replace(/\n$/, "").split("\n"));

  const part_1 = solver(i);
  const part_2 = solver([i.join("")]);

  console.log("Part 1: ", part_1);
  console.log("Part 2: ", part_2);
});
