//22. Generate Parentheses
// Given n pairs of parentheses, write a function to generate all combinations of well-formed parentheses.

// Example 1:
// Input: n = 3
// Output: ["((()))","(()())","(())()","()(())","()()()"]

// Example 2:
// Input: n = 1
// Output: ["()"]

// Recursion dfs with backtracking
// O(2 n*2 * n) : T
// O(2 n * n) : S
const generateParenthesis = (n) => {
  const result = [];

  // dfs recursive helper
  const dfs = (i, n, slate, oCount, cCount) => {
    // bacltracking case
    if (oCount > n) return;
    if (cCount > oCount) return;

    // base case
    if (i === n * 2) {
      result.push(slate.join(''))
      return;
    }

    // dfs recursive case

    // add open paren
    slate.push('(');
    dfs(i + 1, n, slate, oCount + 1, cCount)
    slate.pop();

    // add close paren
    slate.push(')');
    dfs(i + 1, n, slate, oCount, cCount + 1);
    slate.pop();
  }

  dfs(0, n, [], 0, 0);
  return result;
}