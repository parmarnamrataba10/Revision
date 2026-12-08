

// for loop //

// const word = "hi there how are you ?";

// const findTheLongestWord = (word) => {
//   const arr = word.toLowerCase().split(" ");

//   let longestWord = "";

//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i].length > longestWord.length) {
//       longestWord = arr[i];
//     }
//   }

//   console.log("Longest word is =", longestWord);
// };

// findTheLongestWord(word);


// foreach //

const word = "hi there how are you ?";

const findTheLongestWord = (word) => {
  const arr = word.toLowerCase().split(" ");

  let longestWord = "";

  arr.forEach((word) => {
    if (word.length > longestWord.length) {
      longestWord = word;
    }
  });

  console.log("Longest word is =", longestWord);
};

findTheLongestWord(word);