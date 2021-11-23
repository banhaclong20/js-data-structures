// Flatten Nested Object by using recursion
// flattenNestedObj({a: 2, b: { c: 3 }});
// Should convert to { a: 2, c: 3}

const flattenNestedObj = (obj) => {
  let res = {};

  for (const [key, value] of Object.entries(obj)) {
    if (typeof value === 'object') {
      res = { ...res, ...flattenNestedObj(value) };
    } else {
      res[key] = value;
    }
  }

  return res;
};

console.log(flattenNestedObj({ a: 2, b: { c: 3 } }));
