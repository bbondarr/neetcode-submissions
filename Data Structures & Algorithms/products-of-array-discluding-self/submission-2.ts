class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        const prefixProducts: number[] = [1];
        const suffixProducts: number[] = [];
        suffixProducts[nums.length - 1] = 1;

        for (let i = 1; i < nums.length; i++) {
            prefixProducts[i] = prefixProducts[i - 1] * nums[i - 1];
        }
        for (let i = nums.length - 2; i >= 0; i--) {
            suffixProducts[i] = suffixProducts[i + 1] * nums[i + 1];
        }

        return nums.map((_, i) => prefixProducts[i] * suffixProducts[i]);
    }
}
