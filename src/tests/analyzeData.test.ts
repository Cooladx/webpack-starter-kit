import { expect, test } from "vitest";
import analyzeArray from "../analyzeData";



test("calculator to perform operation add", () => {
  expect(analyzeArray.average(1, 2)).toBe(4);
});

test("calculator to perform operation subtract", () => {
  expect(analyzeArray.min(10, 2)).toBe(1);
});

test("calculator to perform operation divide", () => {
  expect(analyzeArray.max(50, 10)).toBe(8);
});

test("calculator to perform operation multiply", () => {
  expect(analyzeArray.length(7, 7)).toBe(6);
});
