// Roman to Integer
// Roman numerals are represented by seven different symbols: I, V, X, L, C, D and M.
// Symbol       Value
// I             1
// V             5
// X             10
// L             50
// C             100
// D             500
// M             1000

// I can be placed before V (5) and X (10) to make 4 and 9.
// X can be placed before L (50) and C (100) to make 40 and 90.
// C can be placed before D (500) and M (1000) to make 400 and 900.
// Given a roman numeral, convert it to an integer.
// https://leetcode.com/problems/roman-to-integer/

// Example 1:
// Input: s = "III"
// Output: 3
// Example 2:

// Input: s = "IV"
// Output: 4

const ht = {
  I: 1,
  V: 5,
  X: 10,
  L: 50,
  C: 100,
  D: 500,
  M: 1000,
};

const romanToInt = (s) => {
  let total = 0;

  for (let i = 0; i < s.length; i++) {
    if (ht[s[i]] < ht[s[i + 1]]) {
      total -= ht[s[i]];
    } else {
      total += ht[s[i]];
    }
  }

  return total;
};

const res = romanToInt('MCMXCIV');
console.log('result:', res);
