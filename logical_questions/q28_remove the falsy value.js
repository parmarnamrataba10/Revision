

// while loop //

//   const num = [1, 2, 4, 54, 8, 5, "", 0, NaN, 1, 2];

// const TruthyVal = (num) => {
//   let answer = [];
//   let i = 0;

//   while (i < num.length) {
//     if (num[i]) {
//       answer.push(num[i]);
//     }

//     i++;
//   }

//   console.log(answer);
// };

// TruthyVal(num);

   // for each //

   const num = [1, 2, 4, 54, 8, 5, "", 0, NaN, 1, 2];

const TruthyVal = (num) => {
  let answer = [];

  num.forEach((value) => {
    if (value) {
      answer.push(value);
    }
  });

  console.log(answer);
};

TruthyVal(num);