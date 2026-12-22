class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s: string, k: number): number {
        let left = 0;
        let right = 0;

        let maxLength = 0;
        const count: Record<string, number> = {};

        while (right < s.length) {
            const rightVal = s[right];

            count[rightVal] = (count[rightVal] ?? 0) + 1;
            // console.log(left, right, count)
            while (
                (right - left + 1) - Math.max(...Object.values(count)) > k
            ) {
                count[s[left]]--;
                left++;
            }

            maxLength = Math.max(
                maxLength,
                right - left + 1,
            );

            right++;
        }

        return maxLength;
    }
}
