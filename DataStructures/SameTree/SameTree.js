// 100. Same Tree
// Given the roots of two binary trees p and q, write a function to check if they are the same or not.
// Two binary trees are considered the same if they are structurally identical, and the nodes have the same value.

// Example 1:
// Input: p = [1,2,3], q = [1,2,3]
// Output: true

// Example 2:
// Input: p = [1,2], q = [1,null,2]
// Output: false

/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */

//  Time Complexity: O(N)
//  Space Complexity: O(H)

// Recursive
const isSameTree = (p, q) => {
  if (!p && !q) return true;
  if (!p || !q || p.val !== q.val) return false;
  
  return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
}

// stack
const isSameTree = (p, q) => {
  const stack1 = [], stack2 = [];
  while (p || q || stack1.length || stack2.length) {
    while (p) {
        stack1.push(p);
        p = p.left
    }
    while (q) {
        stack2.push(q);
        q = q.left;
    }
    p = stack1.pop();
    q = stack2.pop();
    if (!p && !q) {
        continue;
    }
    if (!p || !q || p.val !== q.val) {
        return false;
    }
    stack1.push(null);
    stack2.push(null);
    p = p.right;
    q = q.right;
  }
  return true;
};