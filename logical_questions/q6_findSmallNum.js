
 // using while loop //

//  const num = [25,55,87,12,45,62,10,85,95,44];

// const findSmallestNum = (num) => {
//   if (num.length === 0) {
//     console.log("array is empty");
//     return;
//   }

//   let smallest = num[0];
//   let i = 1;

//   while (i < num.length) {
//     if (num[i] < smallest) {
//       smallest = num[i];
//     }
//     i++;
//   }

//   console.log("smallest Num", smallest);
// };

// findSmallestNum(num);


// for..of //

const num = [25,55,87,12,45,62,10,85,95,44];

const findSmallestNum = (num) => {
  let smallest = num[0];

  for (let i of num) {
    if (i < smallest) {
      smallest = i;
    }
  }

  console.log("smallest Num", smallest);
};

findSmallestNum(num);