class LinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
  }

  appendNode(value) {
    let newNode = {
      value,
      next: value,
    };

    if (this.tail) {
      this.tail.next = newNode;
    }

    this.tail = newNode;

    if (!this.head) this.head = newNode;
  }

  prependNode(value) {}

  toArray() {
    let nodeArr = [];
    let curNode = this.head;

    while (curNode) {
      nodeArr.push(curNode);
      console.log('curNode', curNode);
      curNode = curNode.next;
    }

    return nodeArr;
  }
}

const newLinkedList = new LinkedList();
newLinkedList.appendNode('1');
newLinkedList.appendNode('Testing LinkedList');
newLinkedList.appendNode(999);
newLinkedList.appendNode({ 1: 'Test' });

const ArrayLinkedList = newLinkedList.toArray();
console.log(ArrayLinkedList);
