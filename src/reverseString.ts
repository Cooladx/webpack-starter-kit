export function reverseString(word: string): string {
  let reverseword: string[] = word.split("");
  let newString: string = "";
  for (let i = reverseword.length - 1; i >= 0; i--) {
    newString += reverseword[i];
  }
  return newString;
}

console.log(reverseString("METROPLUSHEALTH"));
