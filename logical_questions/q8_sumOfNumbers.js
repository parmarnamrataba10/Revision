

 // forEach //


// const num = [10,11,45,85,96,77,12];

// const findSum = (num) => {
//   let sum = 0;

//   num.forEach((i) => {
//     sum += i;
//   });

//   console.log("sum", sum);
// };

// findSum(num);

// while loop //


// const num = [10,11,45,85,96,77,12];

// const findSum = (num) => {
//   let sum = 0;
//   let i = 0;

//   while (i < num.length) {
//     sum += num[i];
//     i++;
//   }

//   console.log("sum", sum);
// };

// findSum(num);

// for loop //

const num = [10,11,45,85,96,77,12];

const findSum = (num) => {
  let sum = 0;

  for (let i of num) {
    sum += i;
  }

  console.log("sum", sum);
};

findSum(num);