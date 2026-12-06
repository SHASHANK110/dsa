class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let profit = 0;
        let minimumPrice = Infinity;

        for(let i =0;i<prices.length;i++){
            minimumPrice = Math.min(minimumPrice,prices[i])
            profit = Math.max(profit,prices[i]-minimumPrice)
        }
        return profit
    }
}
