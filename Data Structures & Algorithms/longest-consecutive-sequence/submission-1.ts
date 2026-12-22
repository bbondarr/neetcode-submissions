class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        if (nums.length === 0) {
            return 0;
        }

        nums.sort((a, b) => a - b);

        let maxSeqLength = 1;
        let seqLength = 1;

        for (let i = 1; i < nums.length; i++) {
            if (nums[i] === nums[i - 1]) {
                continue;
            }

            if (nums[i] - nums[i - 1] === 1) {
                seqLength++;
            } else {
                seqLength = 1;
            }

            if (maxSeqLength < seqLength) {
                maxSeqLength = seqLength;
            }
        }

        return maxSeqLength;
    }
}
