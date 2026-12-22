class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        let buyingPrice = Infinity;
        let maxProfit = 0;

        for (let i = 0; i < prices.length; i++) {
            const price = prices[i];

            buyingPrice = Math.min(price, buyingPrice);
            maxProfit = Math.max(price - buyingPrice, maxProfit);
        }

        return maxProfit;
    }
}
