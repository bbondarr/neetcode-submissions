class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const map = new Map<string, string[]>();

        const charCodeA = "a".charCodeAt(0);

        for (const str of strs) {
            const freq = new Array(26).fill(0);

            for (let i = 0; i < str.length; i++) {
                const charCode = str[i].charCodeAt(0);
                freq[charCode - charCodeA]++;
            }

            const key = freq.toString();
            map.set(key, [...(map.get(key) ?? []), str]);
        }

        return [...map.values()]
    }
}
