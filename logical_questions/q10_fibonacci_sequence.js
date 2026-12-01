
// while loop //

const printFibonacci = (num) => {
  let num1 = 0;
  let num2 = 1;
  let nextTerm;
  let i = 1;

  while (i <= num) {
    console.log(num1);

    nextTerm = num1 + num2;
    num1 = num2;
    num2 = nextTerm;

    i++;
  }
};

printFibonacci(9);


