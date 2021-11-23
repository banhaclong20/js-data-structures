class Queue {
  constructor() {
    this.top = 0;
    this.bottom = 0;
    this.storage = {};
  }

  enqueue(val) {
    this.storage[this.top] = val;
    this.top++;
  }

  dequeue() {
    if (!isEmpty()) {
      const removedEle = this.storage[this.bottom];
      delete this.storage[removedEle];
      this.bottom++;
      return removedEle;
    }
  }

  peek() {
    return this.storage[this.bottom];
  }

  size() {
    return this.top - this.bottom;
  }

  isEmpty() {
    return this.size() === 0;
  }
}

let queue = new Queue();
queue.enqueue('a');
queue.enqueue('b');
console.log('size', queue.size());
