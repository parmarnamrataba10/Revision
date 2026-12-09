

    // for each //

//     const arrOfStr = ["a", "b", "c", "d"];

// const upperCaseStr = (arrOfStr) => {
//   const capital = [];

//   arrOfStr.forEach((char) => {
//     capital.push(char.toUpperCase());
//   });

//   console.log(capital);
// };

// upperCaseStr(arrOfStr);


// while //

const arrOfStr = ["a", "b", "c", "d"];

const upperCaseStr = (arrOfStr) => {
  const capital = [];

  let i = 0;

  while (i < arrOfStr.length) {
    capital.push(arrOfStr[i].toUpperCase());
    i++;
  }

  console.log(capital);
};

upperCaseStr(arrOfStr);