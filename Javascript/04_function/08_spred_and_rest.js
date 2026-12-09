

// spread and rest are short-hand porperty for array//

// spread //

// spread is use to make the copy of array //


let numArray = [1, 2, 3, 4, 5];
console.log(...numArray);


const fruits = ["apple", "banana", "cherry", "mango", "watermelon", "litchi"];

const shopItems = [...fruits];

shopItems.push("strawberry");

console.log("fruits", fruits);

console.log("shopItems", shopItems);

const person = [
  {
    name: "adane",
    city: "bvn",
  },
  {
    name: "priya",
    city: "bvn",
  },
];

const personList = [...person];

console.log("person list", personList);