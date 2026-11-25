
// using for loop //

// const word = "madam";

// const checkPalindrome = (str) => {
//   let cleanedWord = str.toLowerCase();
//   let isPalindrome = true;

//   for (let i = 0; i < cleanedWord.length / 2; i++) {
//     if (cleanedWord[i] !== cleanedWord[cleanedWord.length - 1 - i]) {
//       isPalindrome = false;
//       break;
//     }
//   }

//   if (isPalindrome) {
//     console.log("given string is palindrome", str);
//   } else {
//     console.log("given string is not palindrome", str);
//   }
// };

// checkPalindrome(word);    


// using while loop //

const word = "madam";

const checkPalindrome = (str) => {
  let cleanedWord = str.toLowerCase();
  let i = 0;
  let isPalindrome = true;

  while (i < cleanedWord.length / 2) {
    if (cleanedWord[i] !== cleanedWord[cleanedWord.length - 1 - i]) {
      isPalindrome = false;
      break;
    }
    i++;
  }

  if (isPalindrome) {
    console.log("given string is palindrome", str);
  } else {
    console.log("given string is not palindrome", str);
  }
};

checkPalindrome(word);