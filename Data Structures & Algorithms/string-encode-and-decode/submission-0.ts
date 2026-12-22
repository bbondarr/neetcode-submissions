class Solution {
    private static readonly SEPARATOR = "#";
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs: string[]): string {
        return strs.reduce((endStr, str) => {
            return endStr + `${str.length}${Solution.SEPARATOR}${str}`;
        }, "");
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        const decoded: string[] = [];

        let i = 0;

        while (i < str.length) {
            const currentSeparator = str.indexOf("#", i);
            const currentLength = +str.slice(i, currentSeparator);

            decoded.push(str.slice(currentSeparator + 1, currentSeparator + 1 + currentLength));

            i = currentSeparator + currentLength + 1;
        }

        return decoded;
    }
}
