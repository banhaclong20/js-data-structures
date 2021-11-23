// 189. Rotate Array -  Medium
// Given an array, rotate the array to the right by k steps, where k is non-negative.
// https://leetcode.com/problems/rotate-array/

// Input: nums = [1,2,3,4,5,6,7], k = 3
// Output: [5,6,7,1,2,3,4]
// Explanation:
// rotate 1 steps to the right: [7,1,2,3,4,5,6]
// rotate 2 steps to the right: [6,7,1,2,3,4,5]
// rotate 3 steps to the right: [5,6,7,1,2,3,4]

// this func is not working for largest data
// const rotate = (nums, k) => {
//   k = k % nums.length;
//   while (k > 0) {
//     nums.unshift(nums.pop());
//     k--;
//   }

//   return nums;
// };

// Reverse Method
const rotate = (nums, k) => {
  k = k % nums.length;

  swap(nums, 0, nums.length - 1);
  swap(nums, 0, k - 1);
  swap(nums, k, nums.length - 1);

  return nums;
};

const swap = (num, start, end) => {
  while (start < end) {
    let temp = num[start];
    num[start] = num[end];
    num[end] = temp;
    start++;
    end--;
  }
};

console.log('res', rotate([1, 2, 3, 4, 5, 6, 7], 2));
