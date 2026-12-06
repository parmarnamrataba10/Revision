
// while loop //

const num1 = [1, 2, 3, 4, 5, 6];

const num2 = [2, 7, 8, 3, 4, 9];

// const interSection = (a, b) => {
//   let matched = [];
//   let i = 0;

//   while (i < a.length) {
//     if (b.includes(a[i])) {
//       matched.push(a[i]);
//     }

//     i++;
//   }

//   console.log(matched);
// };

// interSection(num1, num2);



// foreach //


const interSection = (a, b) => {
  let matched = [];

  a.forEach((num) => {
    if (b.includes(num)) {
      matched.push(num);
    }
  });

  console.log(matched);
};

interSection(num1, num2);