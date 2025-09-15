export function capitalize(word: string): string {
  let upperFirstChar = word.charAt(0).toUpperCase();
  return upperFirstChar;
}

console.log(capitalize("hello"));
