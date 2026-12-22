class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const buckets = new Map<string, string[]>();

        for (const str of strs) {
            let frequencies = Array(26).fill(0);
            const aCharCode = "a".charCodeAt(0);

            for (const char of str) {
                const charCode = char.charCodeAt(0);
                frequencies[charCode - aCharCode] = frequencies[charCode - aCharCode] + 1;
            }

            const bucketKey = frequencies.toString();

            if (buckets.has(bucketKey)) {
                buckets.set(bucketKey, [...buckets.get(bucketKey), str]);
            } else {
                buckets.set(bucketKey, [str]);
            }
        }

        return [...buckets.values()];
    }
}
