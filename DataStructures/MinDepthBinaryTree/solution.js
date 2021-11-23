// Minimum Depth of Binary Tree
// Given a binary tree, find its minimum depth.
// The minimum depth is the number of nodes along the shortest path from the root node down to the nearest leaf node.
// Note: A leaf is a node with no children.
// https://leetcode.com/problems/minimum-depth-of-binary-tree/

// Input: root = [3,9,20,null,null,15,7]
// Output: 2

const minDepth = (root) => {
  if (root === null) return 0;

  let maxRight = minDepth(root.right);
  let maxLeft = minDepth(root.left);

  if (maxRight === 0 || maxLeft === 0) {
    return Math.max(maxRight, maxLeft) + 1;
  } else {
    return Math.min(maxRight, maxLeft) + 1;
  }
};
