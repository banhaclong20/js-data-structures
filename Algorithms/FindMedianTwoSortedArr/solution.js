// Given two sorted array of integers, please return the median.

// median([1,2],[3,4,5])
// // 3
// If there are even numbers, return the average.

// median([1,2],[3,4])
// // 2.5

const median = (arr1, arr2) => {
  const mergedArr = [...arr1, ...arr2].sort((a, b) => a - b);
  const middle = Math.floor(mergedArr.length / 2);

  if (mergedArr.length % 2 === 0) {
    return (mergedArr[middle] + mergedArr[middle - 1]) / 2;
  } else {
    return mergedArr[middle];
  }
};

const res = median([1, 2], [3, 4, 5]);
console.log('res', res);
