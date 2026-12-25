import { merge } from "../src/merge";

it("merges three collections in ascending order", () => {
  expect(merge([0, 3, 6], [1, 3], [8, 5, 2, 0])).toEqual([0, 0, 1, 2, 3, 3, 5, 6, 8]);
});

it("returns an empty array when all are empty", () => {
  expect(merge([], [], [])).toEqual([]);
});