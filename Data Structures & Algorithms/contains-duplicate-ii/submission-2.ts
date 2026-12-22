class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {boolean}
     */
    containsNearbyDuplicate(nums: number[], k: number): boolean {
        let i = 0;
        let j = 0;

        const set = new Set();

        while (j < nums.length) {
            set.add(nums[j]);

            if (j - i + 1 > k + 1) {
                set.delete(nums[i]);
                i++;
                set.add(nums[j]);
            }

            if (j !== i && j - i + 1 > set.size) {
                return true;
            }

            j++;
        }

        return false;
    }
}
