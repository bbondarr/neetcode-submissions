class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const targetMinusNums = new Map<number, number>();

        for (let i = 0; i < nums.length; i++) {
            targetMinusNums.set(target - nums[i], i);
        }


        for (let i = 0; i < nums.length; i++) {
            const diffIndex = targetMinusNums.get(nums[i]);
            if (diffIndex && diffIndex !== i) {
                return [i, diffIndex];
            }
        }

        throw new Error('unreachable');
    }
}
