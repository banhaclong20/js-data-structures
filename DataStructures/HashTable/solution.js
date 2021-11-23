const hash = (key, size) => {
  let hashedKey = 0;

  for (let i = 0; i < key.length; i++) {
    hashedKey += key.charCodeAt(i);
  }

  return hashedKey % size;
};

class HashTable {
  constructor(size = 25) {
    this.size = size;
    this.buckets = Array(this.size);

    for (let i = 0; i < this.buckets.length; i++) {
      this.buckets[i] = new Map();
    }
  }

  put(key, value) {
    let idx = hash(key, this.size);
    this.buckets[idx].set(key, value);
  }

  delete(key) {
    let idx = hash(key, this.size);
    let deleted = this.buckets[idx].get(key);
    this.buckets[idx].delete(key);
    return deleted;
  }

  search(key) {
    let idx = hash(key, this.size);
    return this.buckets[idx].get(key);
  }
}

const hashTable = new HashTable();

hashTable.put('Tom', 36);
hashTable.put('Wilson', 1);
hashTable.put('Hue', 36);
hashTable.put('ToM', 26);
hashTable.delete('ToM');
console.log(hashTable.search('Hue'));

console.log(hashTable);
