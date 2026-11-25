
// using while loop //

// const str = "nam";

// const reverseString = (str) => {
//   let reversed = "";
//   let i = str.length - 1;

//   while (i >= 0) {
//     reversed = reversed + str[i];
//     i--;
//   }

//   console.log("reversed", reversed);
// };

// reverseString(str);


// using foreach //

// const str = "nam";

// const reverseString = (str) => {
//   let reversed = "";

//   str.split("").forEach((i) => {
//     reversed = i + reversed;
//   });

//   console.log("reversed", reversed);
// };

// reverseString(str);


// using for loop //


const reverseString = (str) => {
  let reversed = "";

  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }

  console.log("reversed", reversed);
};

reverseString(str);