// 57. Insert Interval

// Example 1:
// Input: intervals = [[1,3],[6,9]], newInterval = [2,5]
// Output: [[1,5],[6,9]]

// Example 2:
// Input: intervals = [[1,2],[3,5],[6,7],[8,10],[12,16]], newInterval = [4,8]
// Output: [[1,2],[3,10],[12,16]]
// Explanation: Because the new interval [4,8] overlaps with [3,5],[6,7],[8,10].

// Example 3:
// Input: intervals = [], newInterval = [5,7]
// Output: [[5,7]]

const insert = (intervals, newInterval) => {
  const [start, end] = newInterval;
    const left = [];
    const right = [];
    let min = start;
    let max = end;
    
    for(const interval of intervals) {
        const [first, last] = interval;
        if(last < start) {
            left.push(interval);
        } else if(first > end) {
            right.push(interval);
        } else {
            min = Math.min(min, first);
            max = Math.max(max, last);
        }
    }
    
    return [...left, [min, max], ...right];
}