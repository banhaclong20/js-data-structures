// 1249. Minimum Remove to Make Valid Parentheses
// It is the empty string, contains only lowercase characters, or
// It can be written as AB (A concatenated with B), where A and B are valid strings, or
// It can be written as (A), where A is a valid string.
 
// Example 1:
// Input: s = "lee(t(c)o)de)"
// Output: "lee(t(c)o)de"
// Explanation: "lee(t(co)de)" , "lee(t(c)ode)" would also be accepted.

// Example 2:
// Input: s = "a)b(c)d"
// Output: "ab(c)d"

// Using Stack
const minRemoveToMakeValid = (str) => {
  str = s.split("");
  let stack = [];
  for (let i = 0; i < str.length; i++){
    if (str[i]=== "(") {
      stack.push(i);
    } else if (str[i] === ")"){
      if (stack.length) stack.pop();
      else str[i] = "";
    }
  }
  
  for(let i of stack) str[i] = "";
  
  return str.join("");
}