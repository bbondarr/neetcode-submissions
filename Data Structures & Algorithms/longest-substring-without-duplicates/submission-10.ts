class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s: string): number {
        let left = 0;
        let right = 0;

        let maxLength = 0;
        const uniqChars = new Set();

        while (right < s.length) {
            uniqChars.add(s[right]);

            while (uniqChars.size < right - left + 1) {
                uniqChars.delete(s[left]);
                left++;
                uniqChars.add(s[right]);
            }

            maxLength = Math.max(maxLength, right - left + 1);
            right++;
        }

        return maxLength;
    }
}
