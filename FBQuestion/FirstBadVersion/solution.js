// 10. first bad version
// https://bigfrontend.dev/problem/first-bad-version

// Say you have multiple versions of a program, write a program that will find and return the first bad revision given a isBad(version) function.
// Versions after first bad version are supposed to be all bad versions.
// notes
// Inputs are all non-negative integers
// if none found, return -1

/*
 type TypIsBad = (version: number) => boolean
 */

/**
 * @param {TypIsBad} isBad
 */

/*

0  1  2  3  4  5  6
        firstbad
        mid
    left    right
*/

const firstBadVersion = (isBad) => {
  // firstBadVersion receive a check function isBad
  // and should return a closure which accepts a version number(integer)
  return (version) => {
    // write your code to return the first bad version
    // if none found, return -1

    let left = 0;
    let right = version;

    while (left <= right) {
      const mid = Math.floor((left + right) / 2);
      if (isBad(mid)) {
        right = mid - 1;
      } else {
        left = mid + 1;
      }
    }

    return isBad(left) ? left : -1;
  };
};
