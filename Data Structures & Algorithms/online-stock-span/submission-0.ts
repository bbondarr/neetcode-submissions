class StockSpanner {
    private stocks = [];

    constructor() {}

    /**
     * @param {number} price
     * @return {number}
     */
    next(price: number): number {
        this.stocks.push(price);

        let stockSpan = 0;
        for (let i = this.stocks.length - 1; i >= 0; i--) {
            if (price < this.stocks[i]) {
                break;
            }

            stockSpan++;
        }

        return stockSpan;
    }
}

/**
 * Your StockSpanner object will be instantiated and called as such:
 * var obj = new StockSpanner()
 * var param_1 = obj.next(price)
 */
