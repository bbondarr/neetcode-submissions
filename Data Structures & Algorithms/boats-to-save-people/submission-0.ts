class Solution {
    /**
     * @param {number[]} people
     * @param {number} limit
     * @return {number}
     */
    numRescueBoats(people: number[], limit: number): number {
        people.sort((a, b) => a - b);
        console.log(people);
        let i = 0;
        let j = people.length - 1;

        let count = 0;

        while (i < j) {
            console.log(i, j);
            const sumWeight = people[i] + people[j];

            if (sumWeight <= limit) {
                count++;
                i++;
                j--;
            } else if (sumWeight > limit) {
                count++;
                j--;
            }
        }

        if (i === j) {
            count++;
        }

        return count;
    }
}
