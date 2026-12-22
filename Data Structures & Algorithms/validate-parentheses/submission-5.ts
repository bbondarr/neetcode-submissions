class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s: string): boolean {
        if (s.length % 2 !== 0) {
            return false;
        }

        const stack = [];

        const openValues = ['(', '{', '['];
        const openToCloseValues = {
            ['(']: ')',
            ['{']: '}',
            ['[']: ']',
        };

        for (const char of s) {
            if (openValues.includes(char)) {
                stack.push(char);
                continue;
            }

            const lastOpenValue = stack.pop();

            if (openToCloseValues[lastOpenValue] !== char) {
                return false;
            }
        }

        return stack.length === 0;
    }
}
