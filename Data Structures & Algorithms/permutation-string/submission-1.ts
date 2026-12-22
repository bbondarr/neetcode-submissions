class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1: string, s2: string): boolean {
        if (s1.length > s2.length) {
            return false;
        }

        const a = "a".charCodeAt(0);

        const s1Freq = new Array(26).fill(0);

        for (const char of s1) {
            s1Freq[char.charCodeAt(0) - a]++;
        }

        const s1FreqStr = s1Freq.toString();

        let i = 0;
        let j = 0;

        const s2SubstrFreq = new Array(26).fill(0);

        while (j < s2.length) {
            s2SubstrFreq[s2.charCodeAt(j) - a]++;

            console.log(i, s2[i], j, s2[j]);
            console.log(s2SubstrFreq);
            if (j - i + 1 === s1.length) {
                if (s2SubstrFreq.toString() === s1FreqStr) {
                    return true;
                }

                s2SubstrFreq[s2.charCodeAt(i) - a]--;
                i++;
            }

            j++;
        }

        return false;
    }
}
