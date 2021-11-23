// 70. Climbing Stairs
// You are climbing a staircase. It takes n steps to reach the top.
// Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?

// Example 1:
// Input: n = 2
// Output: 2
// Explanation: There are two ways to climb to the top.
// 1. 1 step + 1 step
// 2. 2 steps

// Loop
const climbStairs = n => {
  let first = 1;
  let second = 2;
  while (--n) {
    second = first + second;
    first = second - first;
  }
  return first;
}

//  recursion with memo.
//  Fibonacci sequence: f(n) = f(n - 1) + f(n - 2).

const fib = { 1: 1, 2: 2 };

const climbStairs = n => {
  return fib[n] || ((fib[n] = climbStairs(n - 1) + climbStairs(n - 2)), fib[n]);
}