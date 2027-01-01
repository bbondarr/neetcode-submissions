class Solution {
    /**
     * @param {string} path
     * @return {string}
     */
    simplifyPath(path: string): string {
        const pathSeparated = path.split('/');

        const resultPath = [];

        for (let i = 1; i < pathSeparated.length; i++) {
            if (pathSeparated[i] === '' || pathSeparated[i] === '.') {
                continue;
            }

            if (pathSeparated[i] === '..') {
                resultPath.pop();
            } else {
                resultPath.push(pathSeparated[i]);
            }
        }

        return `/${resultPath.join('/')}`;
    }
}
