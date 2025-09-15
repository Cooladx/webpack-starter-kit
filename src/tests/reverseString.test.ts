import { expect, test } from "vitest";
import { reverseString } from "../reverseString";

test("Reverse a string", () => {
  expect(reverseString("MetroPlusHealth")).toBe("htlaeHsulPorteM");
});
