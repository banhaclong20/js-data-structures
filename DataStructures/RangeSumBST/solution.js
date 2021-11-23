// Range Sum of BST with low and high range
// Given the root node of a binary search tree and two integers low and high,
// return the sum of values of all nodes with a value in the inclusive range [low, high].

// Example 1:
// Input: root = [10,5,15,3,7,null,18], low = 7, high = 15
// Output: 32
// Explanation: Nodes 7, 10, and 15 are in the range [7, 15]. 7 + 10 + 15 = 32.

// Leetcode Link: https://leetcode.com/problems/range-sum-of-bst/

const rangeSumBST = (root, low, high) => {
  let totalSum = 0;

  // Using recursion with deep first search
  const dfs = (node) => {
    if (!node) return;

    if (node.val >= low && node.val <= high) {
      totalSum += node.val;
    }

    if (node.val > low) {
      dfs(node.left);
    }

    if (node.val < high) {
      dfs(node.right);
    }
  };

  dfs(root);
  return totalSum;
};

const root = [10, 5, 15, 3, 7, null, 18];
const low = 7;
const high = 15;
const result = rangeSumBST(root, low, high);
console.log('result rangeSumBST', result);
