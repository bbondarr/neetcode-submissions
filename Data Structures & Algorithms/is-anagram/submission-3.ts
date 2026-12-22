class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if (s.length !== t.length) {
            return false;
        }

        const freq = new Array(26).fill(0);
        const charCodeA = "a".charCodeAt(0);

        for (let i = 0; i < s.length; i++) {
            const charCodeSChar = s[i].charCodeAt(0);
            const charCodeTChar = t[i].charCodeAt(0);

            freq[charCodeSChar - charCodeA]++;
            freq[charCodeTChar - charCodeA]--;
        }

        return freq.every(f => f === 0);
    }
}
