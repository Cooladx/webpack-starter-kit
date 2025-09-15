import { expect, test } from "vitest";
import { capitalize } from "../capitalize";

test("adds 1 + 2 to equal 3", () => {
  expect(capitalize("hello")).toBe("H");
});
