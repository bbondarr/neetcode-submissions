class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens: string[]): number {
        const operations = ["+", "-", "*", "/"];

        let operands: number[] = [];

        const operationFns = {
            ["+"]: (a, b) => a + b, 
            ["-"]: (a, b) => a - b, 
            ["*"]: (a, b) => a * b, 
            ["/"]: (a, b) => Math.trunc(a / b), 
        }
        for (const token of tokens) {
            if (!operations.includes(token)) {
                operands.push(Number(token));
                continue;
            }

            let operand1 = operands.pop();
            let operand2 = operands.pop();
            const fn = operationFns[token];

            operands.push(fn(operand2, operand1));
        }

        return operands[0];
    }
}
