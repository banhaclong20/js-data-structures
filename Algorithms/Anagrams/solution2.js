const anagrams = (str1, str2) => {
  return formatStr(str1) === formatStr(str2);
};

const formatStr = (str) => {
  return str.replace(/[^\w]/g, '').toLowerCase().split('').sort().join();
};

// const compare2Arr = (arr1, arr2) => {
//   return arr1.length === arr2.length && arr1.every((v, i) => v === arr2[i]);
// };

// console.log('compare array', compare2Arr(['a', 'c', 'e'], ['a', 'c', 'e']));

console.log(anagrams('hello #(*&^%', 'heolls^%$$'));
