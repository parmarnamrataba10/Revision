
// for each //

const num = [1, 2, 3, 4, 5, 5, 7, 6, 7, 8, 9, 9, 10];

// const countFrequency = (num) => {
//   let count = {};

//   num.forEach((n) => {
//     if (count[n]) {
//       count[n]++;
//     } else {
//       count[n] = 1;
//     }
//   });

//   console.log(count);
// };

// countFrequency(num);


// for loop //

const countFrequency = (num) => {
  let count = {};

  for (let i = 0; i < num.length; i++) {
    let val = num[i];
    if (count[val]) {
      count[val] += 1;
    } else {
      count[val] = 1;
    }
  }
  console.log("count using for loop", count);
};

countFrequency(num);