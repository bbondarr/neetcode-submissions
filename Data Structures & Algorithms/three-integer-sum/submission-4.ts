class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums: number[]): number[][] {
        nums.sort((a, b) => a - b);
        console.log(nums)
        const results = [];

        for (let i = 0; i < nums.length - 1; i++) {
            if (i !== 0 && nums[i] === nums[i - 1]) {
                continue;
            }

            let j = i + 1;
            let k = nums.length - 1;

            while (j < k) {
                const sum = nums[i] + nums[j] + nums[k];

                if (sum === 0) {
                    console.log(i, j , k)
                    results.push([nums[i], nums[j], nums[k]]);
                }
                
                if (sum > 0) {
                    k--;
                    while (k > 0 && nums[k] === nums[k + 1]) {
                        k--;
                    }
                } else {
                    j++;
                    while (j < nums.length - 1 && nums[j] === nums[j - 1]) {
                        j++;
                    }
                }
            }
        }

        return results;
    }
}
