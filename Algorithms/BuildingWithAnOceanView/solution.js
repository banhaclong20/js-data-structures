// https://leetcode.com/problems/buildings-with-an-ocean-view/
/*
There are n buildings in a line. You are given an integer array heights of size n that represents the heights of the buildings in the line.
The ocean is to the right of the buildings. A building has an ocean view if the building can see the ocean without obstructions. 
Formally, a building has an ocean view if all the buildings to its right have a smaller height.
Return a list of indices (0-indexed) of buildings that have an ocean view, sorted in increasing order.

Example 1:
Input: heights = [4,2,3,1]
Output: [0,2,3]
Explanation: Building 1 (0-indexed) does not have an ocean view because building 2 is taller.
*/

// Using stack
// 1. iterate over numbers in array
// 2. for each number, while the stack is not empty and the value of the index at the top of 
// the stack is less than or equal to the current number, pop items off the stack
// 3. add index for current number to stack
// with this approach the indices will be in sorted order and we can just return the stack as the answer after the loop

const findBuildings = (heights) => {
  const stack = []
  for (let i = 0; i < heights.length; i++) {
      while (stack.length && heights[i] >= heights[stack[stack.length - 1]]) {
          stack.pop()
      }
      stack.push(i)
  }
  return stack
}

// Iterate
const findBuildings = (heights) => {
  const result = [];
  let max = 0;

  for (let i = heights.length - 1; i >= 0; i--) {
    if (max < heights[i]) {
      result.unshift(i);
      max = heights[i];
    }
  }

  return result;
};
