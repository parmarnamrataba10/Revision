

// for each //

// const str = "hi goodMorning";

// const Capitalize = (str) => {
//   const word = str.split(" ");

//   word.forEach((w, i) => {
//     word[i] = w.charAt(0).toUpperCase() + w.slice(1);
//   });

//   console.log(word.join(" "));
// };

// Capitalize(str);


// while //

const str = "hi goodMorning";

const Capitalize = (str) => {
  const word = str.split(" ");

  let i = 0;

  while (i < word.length) {
    word[i] = word[i].charAt(0).toUpperCase() + word[i].slice(1);
    i++;
  }

  console.log(word.join(" "));
};

Capitalize(str);