class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        let maxProfit = 0;

        // for (let i = 0; i < prices.length - 1; i++) {
        //     for (let j = i + 1; j < prices.length; j++) {
        //         if (prices[j] - prices[i] > maxProfit) {
        //             maxProfit = prices[j] - prices[i];
        //         }
        //     }
        // }

        let buyingPrice = Infinity;
        for (let i = 0; i < prices.length; i++) {
                        console.log(`buyingPrice`, buyingPrice, `prices[i]`, prices[i], `maxProfit`, maxProfit)

            if (buyingPrice > prices[i]) {
                buyingPrice = prices[i];
                continue;
            }

            if (prices[i] - buyingPrice > maxProfit) {
                maxProfit = prices[i] - buyingPrice;
            }
        }

        return maxProfit;
    }
}
