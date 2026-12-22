class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens: string[]): number {
        const operations = ["+", "-", "*", "/"];

        let operands: number[] = [];

        for (const token of tokens) {
            if (!operations.includes(token)) {
                operands.push(Number(token));
                continue;
            }

            let calculated;
            let operand1 = operands.pop();
            let operand2 = operands.pop();

            switch (token) {
                case "*": {
                    calculated = operand2 * operand1;
                    break;
                }
                case "/": {
                    calculated = Math.trunc(operand2 / operand1);
                    break;
                }
                case "-": {
                    calculated = operand2 - operand1;
                    break;
                }
                default: {
                    calculated = operand2 + operand1;
                    break;
                }
            }

            operands.push(calculated);
        }

        return operands[0];
    }
}
