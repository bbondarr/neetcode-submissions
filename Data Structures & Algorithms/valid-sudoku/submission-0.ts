class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board: string[][]): boolean {
        let indexByElem = new Map<string, [number, number][]>();

        for (let i = 0; i < board.length; i++) {
            for (let j = 0; j < board[i].length; j++) {
                const elem = board[i][j];

                if (elem === ".") {
                    continue;
                }

                const existingElemIndexes = indexByElem.get(elem) ?? [];

                console.log(
                    `elem, existingElemIndexes`,
                    `${elem}[${i}, ${j}]`,
                    existingElemIndexes,
                );
                for (const [ii, jj] of existingElemIndexes) {
                    if (
                        i === ii ||
                        j === jj ||
                        (Math.floor(i / 3) === Math.floor(ii / 3) &&
                        Math.floor(j / 3) === Math.floor(jj / 3))
                    ) {
                        return false;
                    }
                }

                indexByElem.set(elem, [...existingElemIndexes, [i, j]]);
            }
        }

        return true;
    }
}
