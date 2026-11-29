
// using while loop //

// const fruits = ["pineapple","greenapple", "watermelone"];

// const removeFirstElement = (fruits) => {
//   const newArr = [];
//   let i = 1;

//   while (i < fruits.length) {
//     newArr.push(fruits[i]);
//     i++;
//   }

//   console.log("new array", newArr);
// };

// removeFirstElement(fruits);


// for of //

const fruits = ["pineapple","greenapple", "watermelone"];

const removeFirstElement = (fruits) => {
  const newArr = [];
  let skipFirst = true;

  for (let i of fruits) {
    if (skipFirst) {
      skipFirst = false;
      continue;
    }

    newArr.push(i);
  }

  console.log("new array", newArr);
};

removeFirstElement(fruits);