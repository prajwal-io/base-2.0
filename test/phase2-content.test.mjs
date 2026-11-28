import assert from "node:assert/strict";
import test from "node:test";
import { TESTIMONIAL_EDITIONS } from "../src/data/phase2-content.ts";

test("edition references match those stated in published stories", () => {
  assert.deepEqual(TESTIMONIAL_EDITIONS["lohith-sai"], ["04"]);
  assert.deepEqual(TESTIMONIAL_EDITIONS.vennela, ["06"]);
  assert.deepEqual(TESTIMONIAL_EDITIONS.karan, ["08"]);
});
