/**
 * @param {string[][]} message
 * @return {string}
 */

function decode(message) {
  let i = 0;
  let j = 0;
  let cols = message[0]?.length;
  let decoded = '';
  let step = 1;

  while (j < cols) {
    decoded += message[i][j];
    if (!message[i + step]) {
      step *= -1;
    }
    i += step;
    j++;
  }

  return decoded;
}
