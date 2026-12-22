class Solution {
    private static SEPARATOR = "#";
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs: string[]): string {
        let result = "";

        for (const str of strs) {
            result += `${str.length}${Solution.SEPARATOR}${str}`;
        }

        return result;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        let i = 0;

        const results: string[] = [];

        while (i < str.length) {
            const nextSeparatorIndex = str.indexOf(Solution.SEPARATOR, i);
            const substrLength = +str.slice(i, nextSeparatorIndex);
            const substr = str.slice(nextSeparatorIndex + 1, nextSeparatorIndex + 1 + substrLength);

            results.push(substr);

            i = nextSeparatorIndex + 1 + substrLength;
        }

        return results;
    }
}

