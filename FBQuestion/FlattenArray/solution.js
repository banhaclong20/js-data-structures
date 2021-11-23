// Flatten array using recursion

// Recursively
const flattenArray = (arr, depth = 1) => {
  if (depth === 0) return arr;
  return arr.reduce((acc, cur) => {
    if (Array.isArray(cur)) {
      acc = acc.concat(flattenArray(cur, depth - 1));
    } else {
      acc.push(cur);
    }
    return acc;
  }, []);
};

console.log(flattenArray([1, [2, [3], 4, [5, 6, [12]]]]));

// Intelatively

const flattenArray = (arr, depth = 1) => {
  // [[1,1] [[2],1], [[3, [4]],1]]
  // [[[2],1], [[3, [4]],1]]
  // [[2,0], [[3, [4]],1]]
  // [[[3, [4]],1]]
  // [[3, 0], [[4], 0]]

  const result = [];
  const stack = [...arr.map((item) => [item, depth])];

  while (stack.length > 0) {
    const [top, depth] = stack.pop();
    if (Array.isArray(top) && depth > 0) {
      stack.push(...top.map((item) => [item, depth - 1]));
    } else {
      result.push(top);
    }
  }

  return result.reverse();
};
