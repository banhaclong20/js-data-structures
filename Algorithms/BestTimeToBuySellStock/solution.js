// Stacks/Queues
// 121. Best Time to Buy and Sell Stock
// Input: prices = [7,1,5,3,6,4]
// Output: 5
// Explanation: Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5.
// Note that buying on day 2 and selling on day 1 is not allowed because you must buy before you sell.

const maxProfit = (prices) => {
  let profit = 0;
  let cur = prices[0]; // buy

  for (let price of prices) {
    //sell
    if (cur < price) profit = Math.max(profit, price - cur);
    else cur = price;
  }

  return profit;
};
