// Jewels and Stones
// You're given strings jewels representing the types of stones that are jewels,
// and stones representing the stones you have. Each character in stones is a type of stone you have.
// You want to know how many of the stones you have are also jewels.
// Letters are case sensitive, so "a" is considered a different type of stone from "A".

// Leetcode Link: https://leetcode.com/problems/jewels-and-stones/

// const numJewelsInStones = (jewels, stones) => {
//   let count = 0;
//   let ht = {};

//   for (const jewel of jewels) {
//     ht[jewel] = true;
//   }

//   for (const stone of stones) {
//     if (stone in ht) {
//       count += 1;
//     }
//   }
//   return count;
// };

const numJewelsInStones = (jewels, stones) => {
  let count = 0;

  for (const stone of stones) {
    if (jewels.includes(stone)) {
      count += 1;
    }
  }

  return count;
};

const jewels = 'aA';
const stones = 'aAAbbbb';

const result = numJewelsInStones(jewels, stones);

console.log(result);
