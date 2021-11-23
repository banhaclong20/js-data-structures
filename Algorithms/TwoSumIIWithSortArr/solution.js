// 167. Two Sum II - Input array is sorted
// Given a 1-indexed array of integers numbers that is already sorted in
// non-decreasing order, find two numbers such that they add up to a specific target number.
// Let these two numbers be numbers[index1] and numbers[index2] where 1 <= first < second <= numbers.length.
// https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/

// Input: numbers = [2,7,11,15], target = 9
// Output: [1,2]
// Explanation: The sum of 2 and 7 is 9. Therefore index1 = 1, index2 = 2.

// Hash table
// ht = {
//   2: 0,
//   7: 1,
//   11: 2,
//   15: 3
// }

const twoSum = (numbers, target) => {
  if (numbers.length === 0) return [];

  let ht = {};

  for (let i = 0; i < numbers.length; i++) {
    const num = numbers[i];

    if (ht[target - num] !== undefined) {
      return [ht[target - num] + 1, i + 1];
    }

    ht[num] = i;
  }
};

const res = twoSum([2, 3, 4], 6);
console.log('res', res);
