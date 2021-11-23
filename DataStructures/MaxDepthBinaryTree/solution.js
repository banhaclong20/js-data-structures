// Maximum Depth of Binary Tree
// Given the root of a binary tree, return its maximum depth.
// A binary tree's maximum depth is the number of nodes along the longest path from the root node down to the farthest leaf node.
// https://leetcode.com/problems/maximum-depth-of-binary-tree/

// Input: root = [3,9,20,null,null,15,7]
// Output: 3

// const maxDepth = (root) => {
//   let maxNodes = (node, sum) => {
//     if (node === null) return sum;
//     return Math.max(maxNodes(node.left, sum + 1), maxNodes(node.right, sum + 1))
//   }

//   return maxNodes(root, 0)
// }

// Using Recursion
const maxDepth = (root) => {
  if (root === null) return 0;
  let maxRight = maxDepth(root.right);
  let maxLeft = maxDepth(root.left);

  return Math.max(maxRight, maxLeft) + 1;
};
