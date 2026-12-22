/**
 * Forward declaration of guess API.
 * @param {number} num   your guess
 * @return 	     -1 if num is higher than the picked number
 *			      1 if num is lower than the picked number
 *               otherwise return 0
 * function guess(num) {}
 */

class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    guessNumber(n: number): number {
        let low = 1;
        let high = n;

        while (high >= low) {
            const mid = Math.floor((high + low) / 2);

            const guessResult = guess(mid);

            if (guessResult === 0) {
                return mid;
            }

            if (guessResult > 0) {
                low = mid + 1;
                continue;
            } else {
                high = mid - 1;
                continue;
            }
        }

        throw new Error('not found'); 
    }
}
