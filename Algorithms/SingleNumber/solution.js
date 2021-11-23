// Single Number
// Given a non-empty array of integers nums, every element appears twice except for one. Find that single one.
// Input: nums = [2,2,1]
// Output: 1

const singleNumber = (nums) => {
  let ht = {};

  for (const num of nums) {
    ht[num] = ht[num] + 1 || 1;
  }

  for (const key in ht) {
    if (ht[key] === 1) {
      return key;
    }
  }
};

const nums = [2, 2, 9, 3, 3, 3, 7, 7];
const result = singleNumber(nums);
console.log(result);
