
 
   // while loop //


const num1 = [1, 2, 3, 4, 5, 6];
const num2 = [3, 2, 4, 5, 7, 8, 9];

// const unionArray = (a, b) => {
//   let result = [];
//   let i = 0;

//   while (i < a.length) {
//     if (!result.includes(a[i])) {
//       result.push(a[i]);
//     }

//     i++;
//   }

//   let j = 0;

//   while (j < b.length) {
//     if (!result.includes(b[j])) {
//       result.push(b[j]);
//     }

//     j++;
//   }

//   console.log(result);
// };

// unionArray(num1, num2);


 // foreach //

 const unionArray = (a, b) => {
  let result = [];

  a.forEach((num) => {
    if (!result.includes(num)) {
      result.push(num);
    }
  });

  b.forEach((num) => {
    if (!result.includes(num)) {
      result.push(num);
    }
  });

  console.log(result);
};

unionArray(num1, num2);