// 442. Find All Duplicates in an Array

// Example 1:
// Input: nums = [4,3,2,7,8,2,3,1]
// Output: [2,3]

// Example 2:
// Input: nums = [1,1,2]
// Output: [1]

// Using object hash
const findDuplicates = nums => {
  const obj = {};
  const duplicates = [];
  for(let num of nums) {
    obj[num] = obj[num] + 1 || 1;

    if (obj[num] === 2) {
      duplicates.push(num);
    }
  }
    
  return duplicates;
}

// Better solution
// O(1) space, actually O(n) but we don't create extra space beside the the input
const findDuplicates = nums => {
  let dups = [];
  for (let i = 0; i < nums.length; i++) {
      let index = Math.abs(nums[i]) - 1;
      if (nums[index] < 0) {
          dups.push(Math.abs(nums[i]));
      }
      nums[index] *= -1;
  }
  return dups;
}