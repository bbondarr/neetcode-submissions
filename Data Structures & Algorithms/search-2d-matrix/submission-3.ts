class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix: number[][], target: number): boolean {
        let rowIndex = matrix.length - 1;

        for (let i = 0; i < matrix.length - 1; i++) {
            if (target === matrix[i][0] || target === matrix[i + 1][0]) {
                return true;
            }

            if (matrix[i][0] < target && target < matrix[i + 1][0]) {
                rowIndex = i;
                break
            }
        }

        return this.searchArray(matrix[rowIndex], target)
        // const array = matrix.flat();

        // return this.searchArray(array, target);
    }

    searchArray(array: number[], target: number): boolean {
        let low = 0;
        let high = array.length - 1;

        while (high >= low) {
            const mid = low + Math.floor((high - low) / 2);

            if (array[mid] == target) {
                return true;
            }

            if (array[mid] > target) {
                high = mid - 1;
            } else {
                low = mid + 1;
            }
        }

        return false;
    }
}
