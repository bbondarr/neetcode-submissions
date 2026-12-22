class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums: number[]): number[][] {
        const result: number[][] = [];

        nums.sort((a, b) => a - b);

        for (let i = 0; i < nums.length; i++) {
            const numI = nums[i];

            if (numI > 0) {
                break;
            }

            if (i > 0 && numI === nums[i - 1]) {
                continue;
            }

            let j = i + 1;
            let k = nums.length - 1;

            while (j < k) {
                const sum = numI + nums[j] + nums[k];

                if (sum > 0) {
                    k--; continue;
                }

                if (sum < 0) {
                    j++; continue;
                }

                if (sum === 0) {
                    result.push([numI, nums[j], nums[k]]);

                    k--;
                    j++;
                    while(j < k && nums[k] === nums[k + 1]) {
                        k--;
                    }
                    while(j < k && nums[j] === nums[j - 1]) {
                        j++;
                    }
                }
            }
        }

        return result;
    }
}
