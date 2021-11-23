const shuffle = (arr) => {
  for (let i = arr.length - 1; i > 0; i--) {
    const randomIdx = Math.floor(Math.random() * (i + 1));
    const temp = arr[i];
    arr[i] = arr[randomIdx];
    arr[randomIdx] = temp;
  }

  return arr;
};
