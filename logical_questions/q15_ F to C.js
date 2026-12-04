
// return method //

// const FtoC = (f) => {
//   return ((f - 32) * 5) / 9;
// };

// console.log(FtoC(68));

// normal way //

const FtoC = (f) => {
  const fahrenheit = f - (32 * 5) / 9;

  console.log("fahrenheit", fahrenheit);
};

FtoC(20);