class Solution {
    /**
     * @param {string[]} operations
     * @return {number}
     */
    calPoints(operations: string[]): number {
        const record = [];

        for (let i = 0; i < operations.length; i++) {
            const value = operations[i];

            switch (value) {
                case "+":
                    record.push(record[record.length - 1] + record[record.length - 2]);
                    break;
                case "D":
                    record.push(record[record.length - 1] * 2);
                    break;
                case "C":
                    record.pop();
                    break;
                default:
                    record.push(Number(value));
                    break;
            }
        }

        return record.reduce((prev, curr) => prev + curr, 0);
    }
}
