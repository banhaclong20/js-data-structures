// Intersection of Two Linked Lists
//Given the heads of two singly linked-lists headA and headB,
// return the node at which the two lists intersect.
// If the two linked lists have no intersection at all, return null.
// https://leetcode.com/problems/intersection-of-two-linked-lists/

class ListNode {
  constructor(val, next) {
    this.val = val;
    this.next = next;
  }
}

const getIntersectionNode = (headA, headB) => {
  if (headA === null || headB === null) {
    return null;
  }

  let pointer1 = headA;
  let pointer2 = headB;

  while (pointer1 !== pointer2) {
    pointer1 = pointer1.next;
    pointer2 = pointer2.next;

    if (pointer1 === pointer2) {
      return pointer1;
    }

    if (pointer1 === null) {
      pointer1 = headB;
    }

    if (pointer2 === null) {
      pointer2 = headA;
    }
  }

  return pointer1;
};
