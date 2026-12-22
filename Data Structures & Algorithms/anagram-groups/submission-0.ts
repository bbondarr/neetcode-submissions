class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const map = new Map<string, string[]>();

        for (let i = 0; i < strs.length; i++) {
            const frequencies = new Array<number>(26).fill(0);
            const aIndex = "a".charCodeAt(0);

            for (let j = 0; j < strs[i].length; j++) {
                const charIndex = strs[i].charCodeAt(j) - aIndex;
                frequencies[charIndex] = frequencies[charIndex] + 1;
            }

            const key = frequencies.toString();
            if (map.has(key)) {
                map.set(frequencies.toString(), [...map.get(key), strs[i]]);
            } else {
                map.set(frequencies.toString(), [strs[i]]);
            }
        }

        return [...map.values()]
    }
}
