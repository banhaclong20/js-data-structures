// The arrays might have duplicate numbers.
// The order of returning result doesn't matter.
// What is the time & space cost of your approach? Could you improve it?

// intersect(
//   [1,2,2,3,4,4],
//   [2,2,4,5,5,6,2000]
// )
// [2,2,4]

const intersect = (arr1, arr2) => {
  let result = [];
  let p1 = 0;
  let p2 = 0;

  while (p1 < arr1.length && p2 < arr2.length) {
    if (arr1[p1] === arr2[p2]) {
      result.push(arr1[p1]);
      p1 += 1;
      p2 += 1;
    } else {
      if (arr1[p1] < arr2[p2]) {
        p1 += 1;
      } else {
        p2 += 1;
      }
    }
  }

  return result;
};

const res = intersect([1, 2, 2, 3, 4, 4], [2, 2, 4, 5, 5, 6, 2000]);

console.log('res', res);
