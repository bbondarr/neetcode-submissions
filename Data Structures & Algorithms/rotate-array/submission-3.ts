class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {void} Do not return anything, modify nums in-place instead.
     */
    rotate(nums: number[], k: number): void {
        const numsCopy = new Array(nums.length);

        for (let i = 0; i < nums.length; i++) {
            numsCopy[(i + k) % nums.length] = nums[i];
        }

        for (let i = 0; i < nums.length; i++) {
            nums[i] = numsCopy[i];
        }

        // for (let i = 0; i < k; i++) {
        //     const last = nums.pop();
        //     nums.unshift(last);
        // }
    }
}
