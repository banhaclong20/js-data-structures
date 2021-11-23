// Given a DOM tree, please return all the tag names it has.
// Your function should return a unique array of tags names in lowercase, order doesn't matter.

// Get DOM tags
// Iterate tree should be from tree.child
// Data that needed to return is tree.tagName.toLowerCase();

// Using BFS & recursively
const getTags = (tree, res = new Set()) => {
  res.add(tree.tagName.toLowerCase());

  for (let node of tree.children) {
    getTags(node, res);
  }

  return [...res];
};

// Using Stack

const getTags = (tree) => {
  const res = new Set();
  const stack = [tree];

  while (stack.length > 0) {
    const top = stack.pop();
    res.add(top.tagName.toLowerCase());
    stack.push(...top.children);
  }

  return [...res];
};
