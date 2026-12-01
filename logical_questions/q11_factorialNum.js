

// while loop// 

// const factorial = (num) => {
//   let result = 1;
//   let i = 1;

//   while (i <= num) {
//     result *= i;
//     i++;
//   }

//   console.log(result);
// };

// factorial(6);

// for loop //

const factorial = (num) => {
  let result = 1;

  for (let i = 2; i <= num; i++) {
    result *= i;
  }
  console.log(result);
};

factorial(6);