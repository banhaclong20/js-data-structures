// 125. Valid Palindrome 

// Example 1:
// Input: s = "A man, a plan, a canal: Panama"
// Output: true
// Explanation: "amanaplanacanalpanama" is a palindrome.

// Example 2:
// Input: s = "race a car"
// Output: false
// Explanation: "raceacar" is not a palindrome.

const isPalindrome = s => {
  let str = s.replace(/[^A-Za-z0-9]/g, '').toLowerCase();
  if (str == str.split("").reverse().join("")) {
      return true;
  } else {
      return false;
  }
}

// Simple Two Pointer Iteration in JavaScript

const isPalindrome = s => {
  s = s.replaceAll(/[^A-Za-z0-9]/g,"").toLowerCase();
    
  let j = s.length - 1;
  let i = 0;
  
  while(i < j){
      if(s[i] !== s[j]){
          return false;
      }
      i++;
      j--;
  }
  
  return true;
}