// 21. Merge Two Sorted Lists

//Input: l1 = [1,2,4], l2 = [1,3,4]
// l1: 1 => 2 => 4
// l2: 1 => 3 => 4

//Output: [1,1,2,3,4,4]

// Definition for single-linked list
// List node is object with value and next
class ListNode {
  constructor(val = null, next = null) {
    this.val = val;
    this.next = next;
  }
}

const mergeKSortedList = (l1, l2) => {
  let dummy = new ListNode(-1);
  let head = dummy;

  while (l1 !== null && l2 !== null) {
    if (l1.val <= l2.val) {
      dummy.next = l1; // dummy node will point to l1
      l1 = l1.next; // should initial the next for l1
    } else {
      dummy.next = l2;
      l2 = l2.next;
    }

    dummy = dummy.next;
  }

  if (l1 !== null) {
    dummy.next = l1;
  } else {
    dummy.next = l2;
  }

  return head.next;
};


// Using recursive

const mergeKSortedList = (l1, l2) => {
  if(!l1 || !l2) return l1 || l2
  if(l1.val < l2.val){
      l1.next = mergeTwoLists(l1.next, l2)
      return l1
  }
  l2.next = mergeTwoLists(l1, l2.next)
  return l2
}