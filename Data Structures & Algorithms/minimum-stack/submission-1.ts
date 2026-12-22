class MinStack {
    private values = [];
    private lastMins = [];

    constructor() {}

    /**
     * @param {number} val
     * @return {void}
     */
    push(val: number): void {
        this.values.push(val);

        const prevLastMin = this.lastMins.length ? this.lastMins[this.lastMins.length - 1] : Infinity;
        const lastMin = Math.min(val, prevLastMin);
        this.lastMins.push(lastMin);
    }

    /**
     * @return {void}
     */
    pop(): void {
        this.values.pop();
        this.lastMins.pop();
    }

    /**
     * @return {number}
     */
    top(): number {
        return this.values[this.values.length - 1];
    }

    /**
     * @return {number}
     */
    getMin(): number {
        return this.lastMins[this.lastMins.length - 1];
    }
}
