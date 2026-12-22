class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s: string): boolean {
        const open = ['(', '{', '['];
        const openPerClose = {
            [')']: '(',
            ['}']: '{',
            [']']: '[',
        };

        const stack: string[] = [];

        for (const char of s) {
            if (open.includes(char)) {
                stack.push(char);
            } else {
                const last = stack.pop();

                if (openPerClose[char] !== last) {
                    return false;
                }
            }
        }

        return stack.length === 0;
    }
}
