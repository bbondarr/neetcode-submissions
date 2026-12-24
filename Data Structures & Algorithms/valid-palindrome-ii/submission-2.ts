class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    validPalindrome(s: string): boolean {
        let i = 0;
        let j = s.length - 1;

        let alreadyDeletedOne = false;

        while (i < j) {
            if (s[i] === s[j]) {
                i++;
                j--;
                continue;
            }

            const exceptI = s.slice(0, i) + s.slice(i + 1);
            const exceptJ = s.slice(0, j) + s.slice(j + 1);

            return this.isPalindrome(exceptI) || this.isPalindrome(exceptJ)
        }

        return true;
    }

    isPalindrome(s: string): boolean {
        let i = 0;
        let j = s.length - 1;

        while (i < j) {
            if (s[i] !== s[j]) {
                return false;
            }

            i++;
            j--;
        }

        return true;
    }
}
