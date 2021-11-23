// Height of a tree is the maximum depth from root node. Empty root node have a height of 0.
// If given DOM tree, can you create a function to get the height of it?
// For the DOM tree below, we have a height of 4.

{
  /* <div>
  <div>
    <p>
      <button>Hello</button>
    </p>
  </div>
  <p>
    <span>World!</span>
  </p>
</div>

Can you solve this both recursively and iteratively? */
}

const getHeight = (tree) => {
  if (!tree) return 0;
  let height = 0;

  for (let node of tree.children) {
    height = Math.max(height, getHeight(node));
  }

  return height + 1; // Add 1 for the root
};
