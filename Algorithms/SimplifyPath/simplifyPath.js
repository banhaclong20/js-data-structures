// 71. Simplify Path

// Example 1:
// Input: path = "/home/"
// Output: "/home"
// Explanation: Note that there is no trailing slash after the last directory name.

// Example 2:
// Input: path = "/../"
// Output: "/"
// Explanation: Going one level up from the root directory is a no-op, as the root level is the highest 

// Using stack
// 
const simplifyPath = (path) => {
  let stack = [];
  path = path.split('/');
  
  for (let p of path) {
    if (p === '.' || p === '') continue;
    if (p === '..') stack.pop();
    else stack.push(p);
  }
  
  return '/' + stack.join('/');
};

// Filter data before loop through array
const simplifyPath = (path) => {
  const stack = [];
  let pathArr = path.split('/').filter(p => p !== '.').filter(p => p !== '');

  for (let p of pathArr) {
    if (p === '..') stack.pop()
    else stack.push(p)
  }

  return '/' + stack.join('/')
}