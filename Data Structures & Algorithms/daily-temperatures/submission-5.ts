class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures: number[]): number[] {
        const result = new Array<number>(temperatures.length);
        result[temperatures.length - 1] = 0;
        let localMax = temperatures[temperatures.length - 1];

        for (let i = temperatures.length - 2; i >= 0; i--) {
            result[i] = 0;

            if (localMax <= temperatures[i]) {
                localMax = Math.max(localMax, temperatures[i]);
                continue;
            }

            for (let j = i + 1; j < temperatures.length; j++) {
                if (temperatures[j] > temperatures[i]) {
                    result[i] = j - i;
                    break;
                }
            }
        }

        return result;
    }
}
