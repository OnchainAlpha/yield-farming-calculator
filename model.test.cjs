const test = require("node:test");
const assert = require("node:assert/strict");
const { harvestSchedules } = require("./model.js");

test("all four schedules pay a fee for every harvest", () => {
  const rows = harvestSchedules(10000, 12, 1);
  assert.deepEqual(
    rows.map((row) => row.fees),
    [1, 12, 52, 365],
  );
  assert.equal(rows[0].net.toFixed(2), "1199.00");
  assert.equal(rows[1].net.toFixed(2), "1256.25");
});
test("zero rates can leave a loss when costs are paid externally", () => {
  assert.equal(harvestSchedules(100, 0, 1)[3].net, -365);
});
test("positive rewards compound more often without fees", () => {
  const rows = harvestSchedules(1000, 10, 0);
  assert.ok(rows.every((row, i) => i === 0 || row.net > rows[i - 1].net));
});
test("bad costs, deposits and rates fail", () => {
  for (const args of [
    [0, 2, 1],
    [1, -1, 1],
    [1, 1, -1],
    [1, Infinity, 0],
  ])
    assert.throws(() => harvestSchedules(...args));
});
