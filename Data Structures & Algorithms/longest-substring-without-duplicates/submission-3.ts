class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s: string): number {
        if (s.length === 0) {
            return 0;
        }

        let start = 0;
        let end = 1;
        let count = 1;
        const substrChars = new Set(s[start]);

        while (start < s.length - 1) {
            while (start < end && substrChars.has(s[end])) {
                substrChars.delete(s[start]);
                start++;
            }

            substrChars.add(s[end]);
            count = Math.max(count, substrChars.size);
            end = Math.min(end + 1, s.length - 1);
        }

        return count;
    }
}
