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

        const sCharCountMap = new Map<string, number>();
        const tCharCountMap = new Map<string, number>();

        for (const char of s) {
            const count = sCharCountMap.get(char) ?? 0;
            sCharCountMap.set(char, count + 1);
        }

        for (const char of t) {
            const count = tCharCountMap.get(char) ?? 0;
            tCharCountMap.set(char, count + 1);
        }

        for (const [char, count] of sCharCountMap.entries()) {
            if (tCharCountMap.get(char) !== count) {
                return false;
            }
        }

        return true;
    }
}