
const num1 = [1, 2, 3, 4, 5, 6, 7];

const num2 = [8, 9, 10];

// const mergeArray = (a, b) => {
//   console.log("merge Array", a.concat(b));
// };

// mergeArray(num1, num2);
 
  // while loop //

//   const mergeArray = (a, b) => {
//   let merged = [];
//   let i = 0;

//   while (i < a.length) {
//     merged.push(a[i]);
//     i++;
//   }

//   let j = 0;

//   while (j < b.length) {
//     merged.push(b[j]);
//     j++;
//   }

//   console.log(merged);
// };

// mergeArray(num1, num2);

// for each //

const mergeArray = (a, b) => {
  let merged = [];

  a.forEach((num) => {
    merged.push(num);
  });

  b.forEach((num) => {
    merged.push(num);
  });

  console.log(merged);
};

mergeArray(num1, num2);