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

        const sMap = new Map<string, number>();
        const tMap = new Map<string, number>();

        for (const char of s) {
            const count = sMap.get(char) ?? 0;
            sMap.set(char, count + 1);
        }
        for (const char of t) {
            const count = tMap.get(char) ?? 0;
            tMap.set(char, count + 1);
        }

        for (let i = 0; i < s.length; i++) {
            const sChar = s[i];

            if (sMap.get(sChar) !== tMap.get(sChar)) {
                return false;
            }
        }

        return true;
    }
}
