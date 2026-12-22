class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        let i = 0;
        let j = s.length - 1;

        while (i < j) {
            const charI = s[i].toLowerCase();
            const charJ = s[j].toLowerCase();

            if (!this.isAlphanumeric(charI)) {
                i++;
                continue;
            }

            if (!this.isAlphanumeric(charJ)) {
                j--;
                continue;
            }

            if (charI !== charJ) {
                return false;
            }

            i++;
            j--;
        }

        return true;
    }

    isAlphanumeric(char: string) {
        return (
            ("a" <= char && char <= "z") ||
            ("0" <= char && char <= "9")
        );
    }
}
