
// for loop //

// const checkWord = (word) => {
//   let str = word.toLowerCase();

//   for (let i = 0; i < str.length; i++) {
//     let count = 0;

//     for (let j = 0; j < str.length; j++) {
//       if (str[i] === str[j]) {
//         count++;
//       }
//     }

//     if (count === 1) {
//       console.log("First non-repeated character:", str[i]);
//       return;
//     }
//   }

//   console.log("No non-repeated character found");
// };

// checkWord("geeksforgeeks");



// find //

const checkWord = (word) => {
  let str = word.toLowerCase();

  let result = [...str].find((char) => {
    return str.indexOf(char) === str.lastIndexOf(char);
  });

  console.log(result ?? null);
};

checkWord("geeksforgeeks");

