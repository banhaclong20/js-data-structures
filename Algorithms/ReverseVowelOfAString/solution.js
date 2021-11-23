// Reverse Vowels of a String
// Given a string s, reverse only all the vowels in the string and return it.
// The vowels are 'a', 'e', 'i', 'o', and 'u', and they can appear in both cases.
// Input: s = "hello"
// Output: "holle"

const swap = (arr, i, j) => {
  let temp = arr[i];
  arr[i] = arr[j];
  arr[j] = temp;
};

const isVowel = (char) => {
  const vowelStr = 'aeiouAEIOU';
  return vowelStr.includes(char) === true;
};

const reverseVowelOfAString = (s) => {
  let strArray = s.split('');
  let left = 0;
  let right = strArray.length - 1;

  while (left < right) {
    while (left < right && !isVowel(strArray[left])) {
      left++;
    }

    while (left < right && !isVowel(strArray[right])) {
      right--;
    }

    swap(strArray, left, right);

    left++;
    right--;
  }

  return strArray.join('');
};

let str = 'hello';
const result = reverseVowelOfAString(str);
console.log('result', result);
