class Solution {
    /**
     * @param {number} x
     * @return {number}
     */
    mySqrt(x: number): number {
        const half = Math.floor(x / 2);

        let left = 0;
        let right = x;

        let result = 0;

        while (left <= right) {
            const middle = Math.floor(left + (right - left) / 2);
            const square = middle * middle;
            // console.log(left, right, middle, square)

            if (square === x) {
                return middle;
            }

            if (square > x) {
                right = middle - 1;
            } else {
                left = middle + 1;
                result = middle;
            }
        }

        return result;
    }
}
