// 9 - Palindrome Number -Easy
// Given an integer x, return true if x is palindrome integer.
// An integer is a palindrome when it reads the same backward as forward. For example, 121 is palindrome while 123 is not.
// https://leetcode.com/problems/palindrome-number/

// Input: x = 121
// Output: true

// Input: x = -121
// Output: false
// Explanation: From left to right, it reads -121. From right to left, it becomes 121-. Therefore it is not a palindrome.

const isPalindrome = (x) => {
  if (x < 0) return false;
  const strFromNum = x.toString().split('').reverse().join('');
  // let str = '';

  // for (let i = strFromNum.length - 1; i >= 0; i--) {
  //   str += strFromNum[i];
  // }

  return x === Number(strFromNum);
};

console.log(isPalindrome(121));
