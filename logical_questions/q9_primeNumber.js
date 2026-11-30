

// for loop//

// const isPrimeNum = (num) => {
//   if (num <= 1) {
//     console.log(num, "is not prime number");
//     return;
//   }

//   let isPrime = true;

//   for (let i = 2; i < num; i++) {
//     if (num % i === 0) {
//       isPrime = false;
//       break;
//     }
//   }

//   if (isPrime) {
//     console.log(num, "is prime number");
//   } else {
//     console.log(num, "is not prime number");
//   }
// };

// isPrimeNum(7);


// while loop //

const isPrimeNum = (num) => {
  if (num <= 1) {
    console.log(num, "is not prime number");
    return;
  }

  let i = 2;

  while (i < num) {
    if (num % i === 0) {
      console.log(num, "is not prime number");
      return;
    }
    i++;
  }

  console.log(num, "is prime number");
};

isPrimeNum(7);