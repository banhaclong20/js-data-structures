function reverseInt(n) {
  if (n === 0) return n;
  const num = parseInt(n.toString().split('').reverse().join(''));
  return Math.sign(n) === 1 ? num : -num;
}

console.log(reverseInt(-1489));
