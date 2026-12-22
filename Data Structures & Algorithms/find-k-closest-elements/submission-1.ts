class Solution {
    /**
     * @param {number[]} arr
     * @param {number} k
     * @param {number} x
     * @return {number[]}
     */
    findClosestElements(arr: number[], k: number, x: number): number[] {
        let i = 0;
        let j = arr.length - 1;

        while (j - i + 1 > k) {
            if (this.isCloser(x, arr[i], arr[j])) {
                j--;
            } else {
                i++;
            }
        }

        return arr.slice(i, j + 1);
    }

    isCloser(x: number, a: number, b: number): boolean {
        return Math.abs(a - x) < Math.abs(b - x) || (Math.abs(a - x) === Math.abs(b - x) && a < b);
    }
}
