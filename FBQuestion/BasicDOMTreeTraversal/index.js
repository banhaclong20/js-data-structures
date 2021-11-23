//https://medium.com/@kenny.hom27/breadth-first-vs-depth-first-tree-traversal-in-javascript-48df2ebfc6d1

/* The node class willl have 2 properties:
1. Data property to hold the value of the node
2. Children property to hold the an array of child nodes.
*/

// Basicly, DFS is using Stack => [root] => unshift(...node.children)
// BFS using queue => [root] => push(...node.chilren)

// Let implement the class node
class Node {
  constructor(data) {
    (this.data = data), (this.children = []);
  }

  add(data) {
    this.children.push(new Node(data));
  }

  remove(data) {
    this.children = this.children.filter((child) => child.data !== data);
  }
}

// Class Tree
class Tree {
  constructor() {
    this.root = null;
  }
}

/*

Depth-First Search, check to see a tree contains a certain value, using Stack

The DFS uses a Stack to traverse down the tree of nodes. We will declare the current 
node by shifting off the first value of the array. With this node, we will check to see 
if its data is equal to the value we are searching for. If its equal, we will return True 
and exit out of the function. If the node’s value does not match, we will push the children
of that node to the front of the array if they exists. We unshift the children to the front
because the DFS approach wants us to go all the way to the bottom of the tree before checking 
any sibling element. If no value matches after searching the whole tree, we return false at the end of our function.

*/

const traverseDFS = (root, value) => {
  let collection = [root];

  if (collection.length) {
    let node = collection.shift();

    if (node.data === value) {
      return true;
    } else {
      collection.unshift(...node.children);
    }
  }

  return false;
};

/*

Breadth-First Search

Using queue => 

*/

const traverseBF = (root, value) => {
  let collection = [root];

  while (collection.length) {
    const node = collection.shift();

    if (node.data === value) {
      return true;
    } else {
      collection.push(...node.children);
    }
  }

  return false;
};
