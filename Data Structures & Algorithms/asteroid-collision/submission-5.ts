class Solution {
    /**
     * @param {number[]} asteroids
     * @return {number[]}
     */
    asteroidCollision(asteroids: number[]): number[] {
        const stack = [asteroids[0]];

        for (let i = 1; i < asteroids.length; i++) {
            let current = asteroids[i];

            let anihilateCurrent = false;

            while (stack.length && current < 0 && stack[stack.length - 1] > 0) {
                const previous = stack[stack.length - 1];
                // console.log(stack, previous, current);

                if (Math.abs(current) === Math.abs(previous)) {
                    anihilateCurrent = true;
                    stack.pop();
                    break;
                }

                if (Math.abs(current) < Math.abs(previous)) {
                    anihilateCurrent = true;
                    break;
                }

                stack.pop();
            }

            if (!anihilateCurrent) {
                stack.push(current);
            }
        }

        return stack;
    }

    // sameSign(a: number, b: number): boolean {
    //     return (a > 0 && b > 0) || (a < 0 && b < 0);
    // }
}
