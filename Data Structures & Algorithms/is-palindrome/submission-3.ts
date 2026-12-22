class Solution {
    private charCode0 = "0".charCodeAt(0);
    private charCode9 = "9".charCodeAt(0);
    private charCodeA = "a".charCodeAt(0);
    private charCodeZ = "z".charCodeAt(0);

    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        let i = 0;
        let j = s.length - 1;

        while (i < j) {
            const sI = s[i].toLowerCase();
            if (!this.isNumberOrLowerCaseCharacter(sI)) {
                i++;
                continue;
            }

            const sJ = s[j].toLowerCase();
            if (!this.isNumberOrLowerCaseCharacter(sJ)) {
                j--;
                continue;
            }

            if (sI !== sJ) {
                return false;
            }

            i++;
            j--;
        }

        // for (let i = 0; i < s.length / 2; i++) {
        //     if (s[i] !== s[s.length - 1 - i]) {
        //         return false;
        //     }
        // }

        return true;
    }

    isNumberOrLowerCaseCharacter(char: string): boolean {
        const charCode = char.charCodeAt(0);

        if (this.charCode0 <= charCode && charCode <= this.charCode9) {
            return true;
        }

        if (this.charCodeA <= charCode && charCode <= this.charCodeZ) {
            return true;
        }

        return false;
    }
}
