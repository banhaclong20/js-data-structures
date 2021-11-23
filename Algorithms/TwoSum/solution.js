// 1. Two Sum
// Given an array of integers nums and an integer target,
// return indices of the two numbers such that they add up to target.

// Input: nums = [2,7,11,15], target = 9
// Output: [0,1]
// Output: Because nums[0] + nums[1] == 9, we return [0, 1].

// Using hashmap
// const twoSum = (nums, target) => {
//   const map = new Map();

//   for (let i = 0; i < nums.length; i++) {
//     const num = nums[i];
//     const diff = target - num;

//     console.log(diff, map);

//     if (map.has(diff)) {
//       return [map.get(diff), i];
//     }

//     map.set(num, i);
//   }
// };

const twoSum = (nums, target) => {
  if (nums.length === 0) return [];
  let ht = {};
  for (let i = 0; i < nums.length; i++) {
    const n = nums[i];
    if (ht[target - n] !== undefined) {
      return [ht[target - n], i];
    }
    ht[n] = i;
  }
};

const nums = [2, 8, 7, 15];
const target = 9;
const res = twoSum(nums, target);
console.log('res', res);
