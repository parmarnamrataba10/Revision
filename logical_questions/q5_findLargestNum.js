 

  // using Foreach //


// const num = [1,5,8,9,55,31,90,88];

// const findMax = (num) => {
//   let largest = num[0];

//   num.forEach((i) => {
//     if (i > largest) {
//       largest = i;
//     }
//   });

//   console.log("largest num", largest);
// };

// findMax(num);


// using while loop //

// const num = [1,5,8,9,55,31,90,88];

// const findMax = (num) => {
//   let largest = num[0];
//   let i = 0;

//   while (i < num.length) {
//     if (num[i] > largest) {
//       largest = num[i];
//     }
//     i++;
//   }

//   console.log("largest num", largest);
// };

// findMax(num);

 // using methods //

const num = [1,5,8,9,55,31,90,88];

 
const findMax = (num) => {
  const max = Math.max(...num);

  console.log("max num", max);
};

findMax(num);