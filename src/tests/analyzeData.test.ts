import { expect, test } from "vitest";
import analyzeArray from "../analyzeData";

const numbers: number[] = [1, 8, 3, 4, 2, 6]

test("calculator to perform operation add", () => {
expect(analyzeArray(numbers).average).toBe(4);
});

test("calculator to perform operation subtract", () => {
  expect(analyzeArray(numbers).min).toBe(1);
});

test("calculator to perform operation divide", () => {
  expect(analyzeArray(numbers).max).toBe(8);
});

test("calculator to perform operation multiply", () => {
  expect(analyzeArray(numbers).length).toBe(6);
});
