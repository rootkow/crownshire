// Run with node --test crownshire.test.cjs
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const html = fs.readFileSync(path.join(__dirname,"Crownshire.html"), "utf8");
const engine = html.match(/<script id="engine">([\s\S]+?)<\/script>/)[1];
const {generate, attacks} = vm.compileFunction(engine + "\nreturn {generate, attacks};")();

// Independent of the region-first generator, search row by row.
function solutions(regions, n) {
  const results = [], chosen = [], colors = new Set(), columns = new Set();
  function visit(row) {
    if (row === n) return results.push([...chosen]);
    for (let c = 0; c < n && results.length < 2; c++) {
      const i = row*n + c;
      const color = regions[i];
      if (columns.has(c) || colors.has(color) || Math.abs(c - chosen[row-1]%n) === 1) continue;
      chosen.push(i);
      colors.add(color);
      columns.add(c);
      visit(row+1);
      columns.delete(c);
      colors.delete(color);
      chosen.pop();
    }
  }
  visit(0);
  return results;
}

test("every supported size has a menu option and a distinct color per region", () => {
  const sizes = Array.from(html.matchAll(/<option value="(\d+)"/g), m => Number(m[1]));
  assert.deepEqual(sizes, [6,7,8,9,10,11,12]);
  const colors = JSON.parse(html.match(/const palette = (\["#[^;]+\]);/)[1]);
  assert.equal(new Set(colors.slice(0,12)).size, 12);
});

for (let n=6; n<=12; n++) {
  test(n+"×"+n+" boards have connected regions and exactly one solution", () => {
    for (let level=1; level<=100; level++) {
      const {regions, solution} = generate(n, level);
      assert.equal(regions.length, n*n);
      assert.equal(new Set(regions).size, n);
      for (let id=0; id<n; id++) {
        const cells = regions.flatMap((r,i) => r===id ? [i] : []);
        assert.ok(cells.length >= 2);
        const seen = new Set([cells[0]]);
        for (const i of seen) {
          for (const j of cells) {
            const d = Math.abs(i%n-j%n)+Math.abs(Math.floor(i/n)-Math.floor(j/n));
            if (d === 1) seen.add(j);
          }
        }
        assert.equal(seen.size, cells.length);
      }
      assert.deepEqual(solutions(regions,n), [Array.from(solution)], "Level "+level);
    }
    assert.deepEqual(generate(n, 23), generate(n, 23));
  });
}
test("queens can share a long diagonal, but cannot touch or share a row, column or region", () => {
  const cells = Array.from({length:36}, (_,i)=>i);
  cells[34]=cells[0];
  for (const i of [3, 12, 7, 34]) assert.equal(attacks(0, i, cells, 6), true);
  assert.equal(attacks(0, 14, cells, 6), false);
});
