// 17. Letter Combinations of a Phone Number
// Given a string containing digits from 2-9 inclusive, return all possible letter combinations that the number could represent. Return the answer in any order.
// A mapping of digit to letters (just like on the telephone buttons) is given below. Note that 1 does not map to any letters.

// Example 1:
// Input: digits = "23"
// Output: ["ad","ae","af","bd","be","bf","cd","ce","cf"]

// Example 2:
// Input: digits = ""
// Output: []

// Example 3:
// Input: digits = "2"
// Output: ["a","b","c"]

// O(4 to the n * n): T
// O(4 to the n * n): S
const letterCombinations = (digits) => {
  if (digits.length === 0) return [];

  const result = [];
  const letterMap = {
      2: 'abc',
      3: 'def',
      4: 'ghi',
      5: 'jkl',
      6: 'mno',
      7: 'pqrs',
      8: 'tuv',
      9: 'wxyz'
  }

  // dfs recursive helper
  const dfs = (i, digits, slate) => {
    // base case
    if (i === digits.length) {
      result.push(slate.join(''))
      return;
    }
      
    // dfs recursive case
    let chars = letterMap[digits[i]];

    for (let char of chars) {
      slate.push(char);
      dfs(i + 1, digits, slate)
      slate.pop()
    }
  }

  dfs(0, digits, [])
  return result;
}

