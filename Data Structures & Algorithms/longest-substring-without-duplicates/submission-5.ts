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

        while (s[right]) {
            const char = s[right];

            while (uniqChars.has(char)) {
                uniqChars.delete(s[left]);
                left++;
            }

            uniqChars.add(char);
            maxLength = Math.max(maxLength, uniqChars.size);
            right++;
        }

        return maxLength;
    }
}
