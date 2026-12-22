class Solution {
    /**
     * @param {number} target
     * @param {number[]} nums
     * @return {number}
     */
    minSubArrayLen(target: number, nums: number[]): number {
        let left = 0;
        let right = 0;

        let sum = 0;

        let minLength = Infinity;

        while (right < nums.length) {
            sum += nums[right];

            while (sum >= target) {
                minLength = Math.min(right - left + 1, minLength);
                sum -= nums[left];
                left++;
            }

            right++;
        }

        return Number.isFinite(minLength) ? minLength : 0;
    }
}
