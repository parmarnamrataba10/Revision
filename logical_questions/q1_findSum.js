

//  using while loop //

// const num = [1, 2, 3, 4, 5, 8, 9, 10];

// const findSum = (num) => {
//   let sum = 0;
//   let i = 0;

//   while (i < num.length) {
//     sum = sum + num[i];
//     i++;
//   }

//   console.log("sum", sum);
// };

// findSum(num);



// using foreach // 

// const num = [1, 2, 3, 4, 5, 8, 9, 10];

// const findSum = (num) => {
//   let sum = 0;

//   num.forEach((i) => {
//     sum = sum + i;
//   });

//   console.log("sum", sum);
// };

// findSum(num);


// using for loop //

const num = [1, 2, 3, 4, 5, 8, 9, 10];

const findSum = (num) => {
  let sum = 0;

  for (let i = 0; i < num.length; i++) {
    sum = num[i] + sum;
  }
  console.log(sum);
};

findSum(num);