// Function to process string passed through user and shift them into new characters with a ciphershift.
export function processStringIntoShiftedCharacters(
  word: string,
  ciphershift: number,
) {
  let caesarCipher: string = "";

  let charArray: string[] = word.split("");

  for (let i = 0; i < charArray.length; i++) {
    //console.log(charArray[i]!.charCodeAt(0) + 3);
    let asciicode = charArray[i]!.charCodeAt(0);
    if (
      (asciicode >= 65 && asciicode <= 90) || // from all uppercase A-Z
      (asciicode >= 97 && asciicode <= 122) // from all lowercase a-z
    ) {
      // Logic to change the ascii character's code with ciphershift.
      charArray[i]!.charCodeAt(0) + ciphershift;
      caesarCipher += String.fromCharCode(
        charArray[i]!.charCodeAt(0) + ciphershift,
      );
    } else {
      // in the case for punctuation, spaces, and other non-alphabetical characters should remain unchanged. Therefore, they get appended without change to their asciiCode.
      caesarCipher += String.fromCharCode(charArray[i]!.charCodeAt(0));
    }
  }

  return caesarCipher;
}

// console.log(processStringIntoShiftedCharacters("abc", 3));
