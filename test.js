let f = require("./app"),
  a = require("node:assert"),
  s = ["AA", "Aa", "aa"];
for (let x of s)
  for (let y of s)
    for (let n = 1; n <= 40; n++) {
      let { p, d } = f(x, y, n);
      a(Math.abs(d.reduce((x, y) => x + y) - 1) < 1e-10);
      a(Math.abs(d.reduce((x, y, i) => x + y * i, 0) - p * n) < 1e-10);
      a(Math.abs(d[0] - (1 - p) ** n) < 1e-10);
    }
a.equal(f("Aa", "Aa", 4).d[1], 0.421875);
console.log(f("Aa", "Aa", 20).d[5]);
