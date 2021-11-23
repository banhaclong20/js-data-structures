/*

1. Stack:

- visualize a stack as a stack of plates, remove/add from the top of the stack, so Last in First out
  - push
  - pop
  - peek
- Real time example of stack: text editor, so every time you do something, the actions will push to the stack, and when you 
hit undo, the action will pop from the stack

*/

class Stack {
  constructor() {
    this.storage = {};
    this.size = 0;
  }

  push(item) {
    this.size++;
    this.storage[this.size] = item;
  }

  pop() {
    const deleteItem = this.storage[this.size];
    delete this.storage[this.size];
    this.size--;
    return deleteItem;
  }

  peak() {
    return this.storage[this.size];
  }
}

// Testing

const stack = new Stack();
stack.push('cat');
stack.push('dog');
stack.push('snake');
stack.push('mouse');

stack.pop();

console.log(stack.peak());

/*

2. Queue:

- visualize a queus as a line of people in front of threater - First in first out
  - enqueue
  - dequeue
=> adding from the back and remove from the head
*/

class Queue {
  constructor() {
    this.storage = {};
    this.head = 0;
    this.tail = 0;
  }

  enqueue(item) {
    this.storage[this.tail] = item;
    this.tail++;
  }

  enqueue() {
    let deletedItem = this.storage[this.head];
    delete this.storage[this.head];
    this.head++;
    return deletedItem;
  }
}
