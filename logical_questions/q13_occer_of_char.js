
// for loop //


// const countChar = (str, char) => {
//   let count = 0;

//   for (let i = 0; i < str.length; i++) {
//     if (str[i] === char) {
//       count++;
//     }
//   }

//   console.log(count);
// };

// countChar("namrataba", "a");


// while loop //

const countChar = (str, char) => {
  let count = 0;
  let i = 0;

  while (i < str.length) {
    if (str[i] === char) {
      count++;
    }

    i++;
  }

  console.log(count);
};

countChar("namrataba", "a");