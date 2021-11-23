const anagrams = (str1, str2) => {
  const mapCharStr1 = mapCharFromStr(str1);
  const mapCharStr2 = mapCharFromStr(str2);

  if (Object.keys(mapCharStr1).length !== Object.keys(mapCharStr2).length) {
    return false;
  }

  for (let char in mapCharStr1) {
    if (mapCharStr1[char] !== mapCharStr2[char]) {
      return false;
    }
  }

  return true;
};

const mapCharFromStr = (str) => {
  let mappingChar = {};
  for (let char of str.replace(/[^\w]/g, '').toLowerCase()) {
    mappingChar[char] = mappingChar[char] + 1 || 1;
  }

  return mappingChar;
};

console.log(anagrams('Hi there', 'Bye there'));

// {h: 1, e: 1, l: 2, o: 1}

// {h: 1, e: 1, l: 2, o: 1, s: 2}
