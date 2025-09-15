import { expect, test } from "vitest";

import { processStringIntoShiftedCharacters } from "../caesarCipher";

test("Case 1: takes a string of alphabets and a shift number which transfers to shifted letters in the string", () => {
  expect(processStringIntoShiftedCharacters("abc", 3)).toBe("def");
});

test("Case 2: letters are not incremented the same", () => {
  expect(processStringIntoShiftedCharacters("adp", 3)).toBe("dgs");
});

test("Case 3: Test case preservation.", () => {
  expect(processStringIntoShiftedCharacters("HeLLo", 3)).toBe("KhOOr");
});

test("Case 4: Punctuation, spaces, and non other alphabetical chars should NOT BE AFFECTED.", () => {
  expect(processStringIntoShiftedCharacters("Hello, World!", 3)).toBe(
    "Khoor, Zruog!",
  );
});


test("Case 5: Extreme CASE with Punctuation", () => {
  expect(processStringIntoShiftedCharacters("10ab|op!@#$%^az&*()   _+12ZA", 3)).toBe(
    "10de|rs!@#$%^dz&*()   _+12ZA",
  );
});