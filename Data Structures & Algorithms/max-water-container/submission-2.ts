class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights: number[]): number {
        let max = 0;

        // for (let i = 0; i < heights.length - 1; i++) {
        //     for (let j = i + 1; j < heights.length; j++) {
        //         const area = Math.min(heights[i], heights[j]) * (j - i);

        //         if (area > max) {
        //             max = area;
        //         }
        //     }
        // }

        // let maxHeight = heights[0];
        // let maxHeightIndex = 0;
        // for (let i = 1; i < heights.length; i++) {
        //     const height = Math.min(heights[i], maxHeight);

        //     console.log(`height`, height, `i`, i, `maxHeight`, maxHeight);
        //     const area = height * (i - maxHeightIndex);

        //     if (area > max) {
        //         max = area;
        //     }

        //     if (heights[i] > maxHeight) {
        //         maxHeight = heights[i];
        //         maxHeightIndex = i;
        //     }

        let i = 0;
        let j = heights.length - 1;

        while (i < j) {
            const height = Math.min(heights[i], heights[j]);
            max = Math.max(height * (j - i), max);

            if (heights[i] < heights[j]) {
                i++;
            } else if (heights[i] > heights[j]) {
                j--;
            } else {
                i++;
                j--;
            }
        }

        return max;
    }
}
