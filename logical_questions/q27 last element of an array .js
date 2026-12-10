

// for loop //

const num = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const lastElement = (num) => {
  let last;

  for (let i = 0; i < num.length; i++) {
    last = num[i];
  }

  console.log("Last element =", last);
};

lastElement(num);

