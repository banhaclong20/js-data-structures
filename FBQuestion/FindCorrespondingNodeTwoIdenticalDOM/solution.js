// Given two same DOM tree A, B, and an Element a in A, find the corresponding Element b in B.
// By corresponding, we mean a and b have the same relative position to their DOM tree root.

// This could a problem on general Tree structure with only children.
// Could you solve it recursively and iteratively?
// Could you solve this problem with special DOM api for better performance?
// What are the time cost for each solution?
// https://bigfrontend.dev/problem/find-corresponding-node-in-two-identical-DOM-tree

// rootA
//     div
//     / \
//   p    span
//        / \
//       p    a

// rootB
//     div
//     / \
//   p    span
//        / \
//       p    a

// Test case:
// const A = document.createElement('div')
// setAttribute('id', '#rootA')
// innerHTML = `
// iv>
// <div>
//   <div>
//     <div id="node1"></div>
//   </div>
//   <div>
//   </div>
//   <div>
//     <div>
//       <p id="node2"></p>
//     </div>
//   </div>
// <div>
// div>

// nst B = A.cloneNode(true)
// nst node1 = A.querySelector('#node1')
// nst node2 = A.querySelector('#node2')
// nst node1Target = B.querySelector('#node1')
// nst node2Target = B.querySelector('#node2')
// pect(findCorrespondingNode(A, B, node1)).toBe(node1Target)
// pect(findCorrespondingNode(A, B, node2)).toBe(node2Target)

// const findCorrespondingNode = (rootA, rootB, target) => {
//   if (rootA === target) return rootB;
//   // 1. get the path Array<number>
//   const path = [];
//   let node = target;
//   while (node !== rootA) {
//     const parent = node.parentElement;
//     const children = Array.from(parent.children);
//     const index = children.indexOf(node);
//     path.push(index);
//     node = parent;
//   }

//   return path.reduceRight((result, index) => result.children[index], rootB)
// }

// Recursive
const findCorrespondingNode = (rootA, rootB, target) => {
  if (rootA === target) return rootB;

  for (let i = 0; i < rootA.children.length; i++) {
    const foundNode = findCorrespondingNode(
      rootA.children[i],
      rootB.children[i],
      target
    );
    if (foundNode) return foundNode;
  }
};

// Iterative BFS

const findCorrespondingNode = (rootA, rootB, target) => {
  if (rootA === target) return rootB;

  const queueA = [rootA];
  const queueB = [rootB];

  while (queueA.length) {
    const currentElementA = queueA.shift();
    const currentElementB = queueB.shift();

    if (currentElementA === target) {
      return currentElementB;
    }

    queueA.push(...currentElementA.children);
    queueB.push(...currentElementB.children);
  }

  return null;
};
