class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix: number[][], target: number): boolean {
        const array = matrix.flat();

        return this.searchArray(array, target);
    }

    searchPartMatrix(array: number[], target: number, ): boolean {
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
