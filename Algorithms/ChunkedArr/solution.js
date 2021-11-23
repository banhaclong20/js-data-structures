// Pseudo code
/*
1. Loop throught arr
2. Get the last subarray
3. check if last subArray is empty or subArray length equals to the size, then push [item] to res
4. push item to last subArray
*/

// --- Directions
// Write a function that splits an array (first argument)
// into groups the length of size (second argument) and
// returns them as a two-dimensional array.
// --- Examples
// chunk(["a", "b", "c", "d"], 2) --> [[ "a", "b"], ["c", "d"]]
// chunk([0, 1, 2, 3, 4, 5], 4) -->  [[0, 1, 2, 3], [4, 5]]

const chunk = (array, size) => {
  let res = [];

  for (const item of array) {
    let lastSubArr = res[res.length - 1];

    if (!lastSubArr || lastSubArr.length === size) {
      res.push([item])
    } else {
      lastSubArr.push(item)
    }
  }

  return res;
}