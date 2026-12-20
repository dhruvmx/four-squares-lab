function calc(a, b, n) {
  let cells = [...a].flatMap((x) => [...b].map((y) => [x, y].sort().join(""))),
    p = cells.filter((g) => g === "aa").length / 4,
    d = [1];
  for (let i = 0; i < n; i++)
    d = Array.from(
      { length: i + 2 },
      (_, k) => (d[k] || 0) * (1 - p) + (d[k - 1] || 0) * p,
    );
  return { cells, p, d };
}
if (typeof document === "undefined") module.exports = calc;
else {
  const $ = (x) => document.getElementById(x),
    fmt = (v) =>
      v > 0 && v < 0.00005
        ? "<0.005%"
        : v < 1 && v > 0.99995
          ? ">99.995%"
          : +(v * 100).toFixed(2) + "%";
  function draw() {
    let n = +$("n").value;
    $("k").max = n;
    let k = +$("k").value,
      { cells, p, d } = calc($("a").value, $("b").value, n),
      w = 400 / d.length;
    $("grid").innerHTML = cells
      .map(
        (g) => '<b class="' + (g === "aa" ? "match" : "") + '">' + g + "</b>",
      )
      .join("");
    $("chance").textContent = fmt(p) + " chance of aa per seed";
    $("size").textContent = n;
    $("chosen").textContent = $("kval").textContent = k;
    $("pct").textContent = fmt(d[k]);
    $("plot").innerHTML = d
      .map((v, i) => {
        let h = (v * 119) / Math.max(...d);
        return (
          '<rect x="' +
          (i * w + 1) +
          '" y="' +
          (121 - h) +
          '" width="' +
          (w - 2) +
          '" height="' +
          h +
          '" rx="3" fill="' +
          (i === k ? "#9951be" : "#9bb497") +
          '"><title>' +
          i +
          " aa = " +
          fmt(v) +
          "</title></rect>" +
          (n <= 12 || i === k || (i % 10 === 0 && Math.abs(i - k) > 2)
            ? '<text text-anchor="middle" x="' +
              (i + 0.5) * w +
              '" y="139" font-size="12">' +
              i +
              "</text>"
            : "")
        );
      })
      .join("");
    $("note").textContent =
      "Average count over many trays: " +
      n * p +
      ". Chance of a tray with no aa seeds: " +
      fmt(d[0]) +
      ". Bars scale to the most likely count.";
  }
  for (let e of document.querySelectorAll("select,input")) e.oninput = draw;
  function preset(n) {
    $("a").value = $("b").value = "Aa";
    $("n").value = n;
    $("k").max = n;
    $("k").value = n / 4;
    draw();
  }
  $("big").onclick = () => preset(20);
  $("reset").onclick = () => preset(4);
  draw();
}
