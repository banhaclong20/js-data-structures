// Add up the last number
// If num is greater than 10
// carrying flag will become true and convert 1
// Otherwise carrying should be 0
// Concat the string from the result with the total of the last number

const sum = (a, b) => {
  let result = '';
  let carrying = false; // 0 || 1

  while (a.length || b.length) {
    const num =
      parseInt(a.substring(a.length - 1) || 0) +
      parseInt(b.substring(b.length - 1) || 0) +
      +carrying;
    carrying = num >= 10;
    result = `${num.toString().split('')[1] || num}${result}`; //concatenate
    a = a.slice(0, -1);
    b = b.slice(0, -1);
  }

  return result;
};

console.log(sum('2321113232323232323232323232', '1'));

// Alternative way, we could use the bigInt if they allow to do
