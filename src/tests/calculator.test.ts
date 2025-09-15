import { expect, test } from "vitest";
import { calculator } from "../calculator";

test("calculator to perform operation add", () => {
  expect(calculator.add(1, 2)).toBe(3);
});

test("calculator to perform operation subtract", () => {
  expect(calculator.subtract(10, 2)).toBe(8);
});

test("calculator to perform operation divide", () => {
  expect(calculator.divide(50, 10)).toBe(5);
});

test("calculator to perform operation multiply", () => {
  expect(calculator.multiply(7, 7)).toBe(49);
});
