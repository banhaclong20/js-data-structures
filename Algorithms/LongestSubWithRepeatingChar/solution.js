// Sliding window solution

// https://leetcode.com/problems/longest-substring-without-repeating-characters/

/*
Given a string s, find the length of the longest substring without repeating characters.

Example 1:
Input: s = "abcabcbb"
Output: 3
Explanation: The answer is "abc", with the length of 3.

Example 2:

Input: s = "bbbbb"
Output: 1
Explanation: The answer is "b", with the length of 1.
*/

// Using map
const lengthOfLongestSubstring = (s) => {
 // keeps track of the most recent index of each letter.
 const seen = new Map();
 // keeps track of the starting index of the current substring.
 let start = 0;
 // keeps track of the maximum substring length.
 let maxLen = 0;
 
 for(let i = 0; i < s.length; i++) {
     // if the current char was seen, move the start to (1 + the last index of this char)
     // max prevents moving backward, 'start' can only move forward
     if(seen.has(s[i])) start = Math.max(seen.get(s[i]) + 1, start)
     seen.set(s[i], i);
     // maximum of the current substring length and maxLen
     maxLen = Math.max(i - start + 1, maxLen);
 } 
 
 return maxLen;  
}

// Sliding window approach - O(n2): T || O(n): S
const lengthOfLongestSubstring = (s) => {
  let max = 0;
  let windowStart = 0;
  const ht = {};

  for (let windowEnd = 0; windowEnd < s.length; windowEnd++) {
    let rightChar = s[windowEnd];
    ht[rightChar] = ht[rightChar] + 1 || 1;

    while (ht[rightChar] > 1) {
      let leftChar = s[windowStart];
      if (ht[leftChar] > 1) {
        ht[leftChar]--
      } else {
        delete ht[leftChar]
      }

      windowStart++
    }

    max = Math.max(max, (windowEnd - windowStart) + 1)
  }

  return max;
}