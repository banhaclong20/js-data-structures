// 268. Missing Number
// Given an array nums containing n distinct numbers in the range [0, n], return the only number in the range that is missing from the array.

// Example 1:
// Input: nums = [3,0,1]
// Output: 2
// Explanation: n = 3 since there are 3 numbers, so all numbers are in the range [0,3]. 2 is the missing number in the range since it does not appear in nums.

// ====================================
// Solution 1, using this formula: nums[i] - i
// [1, 0, 3]
// -> 1 - 0 = 1
// -> 0 - 1 = -1
// -> 3 - 2 = 1
// -> 1 + -1 + 1 = 1

// Now, for the final step, subtract the length of the array from the deficit.

// -> 3 - 1 = 2

const missingNumber = nums => {
  let missing = 0
  
  for (let i = 0; i < nums.length; i++) {
    missing += nums[i] - i
  }
  
  return nums.length - missing
}

// ====================================

// Solution 2
const missingNumber = nums => {
   // edge case
   if (!nums || nums.length < 1) return null
    
   // main case
   
   let arraySum = 0, indexSum = 0
   
   for(let i = 0 ; i < nums.length; i++){
       arraySum += nums[i]
       indexSum += i + 1
   }
   return indexSum - arraySum
}