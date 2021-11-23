// 494. Target Sum

// Example 1:

// Input: nums = [1,1,1,1,1], target = 3
// Output: 5
// Explanation: There are 5 ways to assign symbols to make the sum of nums be target 3.
// -1 + 1 + 1 + 1 + 1 = 3
// +1 - 1 + 1 + 1 + 1 = 3
// +1 + 1 - 1 + 1 + 1 = 3
// +1 + 1 + 1 - 1 + 1 = 3
// +1 + 1 + 1 + 1 - 1 = 3

// Using exclude and include
// DFS Recursively

// Time Complexity: O(2n)
// Space Complexity: O(n)
const findTargetSumWays = (nums, target) => {
  // global result
  let result = 0;

  const dfs = (i, nums, target, runningSum) => {
    // base case
    if (i === nums.length) {
      if (runningSum === target) {
        result++
      }

      return;
    }

    // dfs recursive helper
    // include positive
    runningSum += nums[i];
    dfs(i + 1, nums, target, runningSum);
    runningSum -= nums[i]

    // include negative
    runningSum -= nums[i];
    dfs(i + 1, nums, target, runningSum);
    runningSum += nums[i]
  }

  dfs(0, nums, target, 0);
  return result
}