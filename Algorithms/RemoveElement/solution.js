// Remove Element
// Given an integer array nums and an integer val,
// remove all occurrences of val in nums in-place.
// The relative order of the elements may be changed.
// Input: nums = [3,2,2,3], val = 3
// Output: 2, nums = [2,2,_,_]
// IMPORTANT: Return the length of the new array

const removeElement = (nums, val) => {
  let pointer1 = 0;

  for (let pointer2 = 0; pointer2 < nums.length; pointer2++) {
    if (nums[pointer2] !== val) {
      nums[pointer1] = nums[pointer2];
      pointer1++;
    }
  }

  return pointer1;
};

const nums = [3, 2, 2, 3];
const val = 3;

const result = removeElement(nums, val);

console.log(result);
