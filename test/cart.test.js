import test from "node:test";
import assert from "node:assert/strict";
import reducer, {
  restore,
  summary,
  add,
  subtract,
  remove,
  clear,
} from "../src/features/cartSlice.js";
test("combines repeated adds and calculates totals from current prices", () => {
  const cart = [add(1), add(1), add(4)].reduce(reducer, {});
  assert.equal(summary({ cart }).count, 3);
  assert.equal(summary({ cart }).total, 1800);
  assert.deepEqual(reducer(cart, remove(1)), { 4: 1 });
  assert.deepEqual(reducer(cart, clear()), {});
});
test("bounds quantities and rejects unrecognised items", () => {
  assert.deepEqual(reducer({ 1: 1 }, subtract(1)), { 1: 1 });
  assert.deepEqual(reducer({ 1: 99 }, add(1)), { 1: 99 });
  assert.deepEqual(reducer({}, add(89)), {});
});
test("discards invalid persisted values", () => {
  assert.deepEqual(restore({ 1: 2, 2: -3, 3: 0, 4: "5", 5: 5.5, 66: 1 }), {
    1: 2,
  });
  assert.deepEqual(restore(null), {});
});
