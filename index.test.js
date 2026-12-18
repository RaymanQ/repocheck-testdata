import assert from "node:assert/strict";
import { test } from "node:test";
import { countWords } from "./index.js";

test("counts words separated by any whitespace", () => {
  assert.equal(countWords("  one two\nthree\t"), 3);
  assert.equal(countWords(""), 0);
});
