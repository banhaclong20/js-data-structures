// Merge Sorted Array
// You are given two integer arrays nums1 and nums2,
// sorted in non-decreasing order, and two integers m and n,
// representing the number of elements in nums1 and nums2 respectively.
// Input: nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3
// Output: [1,2,2,3,5,6]
// IMPORTANT: Do not return anything, modify nums1 in-place instead.

// nums1 = [1,2,3,3,5,6]
// nums2 = [2,5,6]
const mergeSortedArray = (nums1, m, nums2, n) => {
  let first = m - 1; // 2
  let second = n - 1; // 2

  for (let i = m + n - 1; i >= 0; i--) {
    if (second < 0) {
      break;
    }

    if (nums1[first] > nums2[second]) {
      nums1[i] = nums1[first];
      first--;
    } else {
      nums1[i] = nums2[second];
      second--;
    }
  }
};

const nums1 = [1, 2, 3, 0, 0, 0];
const nums2 = [2, 5, 6];
const m = 3;
const n = 3;

const result = mergeSortedArray(nums1, 3, nums2, 3);

console.log('result', result);
