

  // while loop //
//   const num = [1, 2, 3, 4, 5, 6, 7, 8, 9];

// const reverseArray = (num) => {
//   let reverse = [];
//   let i = num.length - 1;

//   while (i >= 0) {
//     reverse.push(num[i]);
//     i--;
//   }

//   console.log(reverse);
// };

// reverseArray(num);

  // for each //

  const num = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const reverseArray = (num) => {
  let reverse = [];

  num.forEach((n) => {
    reverse.unshift(n);
  });

  console.log(reverse);
};

reverseArray(num);