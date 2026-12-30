class StockSpanner {
    private stocks = [];

    constructor() {}

    /**
     * @param {number} price
     * @return {number}
     */
    next(price: number): number {
        // this.stocks.push(price);

        // let stockSpan = 0;
        // for (let i = this.stocks.length - 1; i >= 0; i--) {
        //     if (price < this.stocks[i]) {
        //         break;
        //     }

        //     stockSpan++;
        // }

        // return stockSpan;

        let stockSpan = 1;

        // console.log("before", this.stocks);
        while (this.stocks.length && this.stocks[this.stocks.length - 1][0] <= price) {
            stockSpan += this.stocks.pop()[1];
        }

        this.stocks.push([price, stockSpan]);
        // console.log("after", this.stocks);

        return stockSpan;
    }
}

/**
 * Your StockSpanner object will be instantiated and called as such:
 * var obj = new StockSpanner()
 * var param_1 = obj.next(price)
 */
