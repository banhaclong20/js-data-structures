/**
 * @param {string} str
 * @return {string | null}
 */

function firstDuplicate(str) {
  let set = new Set();
  for (let char of str) {
    if (set.has(char)) {
      return char;
    } else {
      set.add(char);
    }
  }
  return null;
}
