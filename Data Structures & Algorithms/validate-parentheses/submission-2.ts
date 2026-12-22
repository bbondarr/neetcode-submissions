class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s: string): boolean {
        const bracketPairs = {
            ["("]: ")",
            ["{"]: "}",
            ["["]: "]",
        };

        const openStack = [];

        for (let i = 0; i < s.length; i++) {
            if (Object.keys(bracketPairs).includes(s[i])) {
                openStack.push(s[i]);
                continue;
            }

            const lastOpen = openStack.pop();

            if (s[i] !== bracketPairs[lastOpen]) {
                return false;
            }
        }

        return openStack.length === 0;
    }
}
