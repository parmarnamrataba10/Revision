
// sort an array in Ascending Order

const num = [5, 1, 78, 8, 9, 2, 4, 98, 5, 1, 52, 5, 6, 2];

const arraySortAscending = (num) => {
  const sortedArray = num.sort((a, b) => a - b);

  console.log("sortedArray", sortedArray);
};

arraySortAscending(num);

         // while loop //

         const sortArray = (arr) => {
  let i = 0;

  while (i < arr.length) {
    let j = i + 1;

    while (j < arr.length) {
      if (arr[i] > arr[j]) {
        let temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
      }

      j++;
    }

    i++;
  }

  console.log(arr);
};

sortArray([5, 3, 8, 1]);