// https://bigfrontend.dev/problem/improve-a-function

// Given an input of array,
// which is made of items with >= 3 properties

/*
let items = [
  {color: 'red', type: 'tv', age: 18}, 
  {color: 'silver', type: 'phone', age: 20},
  {color: 'blue', type: 'book', age: 17}
] 

// an exclude array made of key value pair
const excludes = [ 
  {k: 'color', v: 'silver'}, 
  {k: 'type', v: 'tv'}, 
  ...
] 

function excludeItems(items, excludes) { 
  excludes.forEach( pair => { 
    items = items.filter(item => item[pair.k] === item[pair.v])
  })
 
  return items
} 

*/

// Using es5 every

const excludeItems = (items, excludes) => {
  return items.filter((item) => excludes.every(({ k, v }) => item[k] !== v));
};

// Using map

const excludeItems = (items, excludes) => {
  // m k n
  // n * m

  // change exclude to Map<key, Set<value>>
  // m * k * 1

  // preprocess excludes array
  // avoid multiple for loop on items

  const excludeMap = new Map();
  for (let { k, v } of excludes) {
    if (!excludeMap.has(k)) {
      excludeMap.set(k, new Set());
    }
    excludeMap.get(k).add(v);
  }

  return items.filter((item) => {
    return Object.keys(item).every(
      (key) => !excludeMap.has(key) || !excludeMap.get(key).has(item[key])
    );
  });
};
