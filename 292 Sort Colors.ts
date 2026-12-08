/*
You are given an array nums with n objects colored red, white, or blue, sort them in-place so that objects of the same color are adjacent, with the colors in the order red, white, and blue.

We will use the integers 0, 1, and 2 to represent the color red, white, and blue, respectively.

You must solve this problem without using the library's sort function.

 

Example 1:

Input: const nums: number[] = [2, 0, 2, 1, 1, 0];

Output: [0,0,1,1,2,2]

Explanation:

The array has two 0s, two 1s, and two 2s. Sorting them in-place places all 0s first, then all 1s, then all 2s.

Example 2:

Input: const nums: number[] = [2, 0, 1];

Output: [0,1,2]

Explanation:

The array has one each of 0, 1, and 2, arranged in-place in the order 0, 1, 2.

 

Constraints:

    n == nums.length
    1 <= n <= 300
    nums[i] is either 0, 1, or 2.

 

Follow up: Could you come up with a one-pass algorithm using only constant extra space?
*/

const sortColors = (nums: number[]): void => {
    if (nums.length !== 1) {
        let p0 = -1;
        for (let i = 0; i < nums.length; i++) {
            if (nums[i] === 0) {
                // move it to the left
                const temp = nums[p0 + 1];
                nums[p0 + 1] = 0;
                nums[i] = temp;
                p0++;
            }
        }

        let p2 = nums.length;
        for (let i = nums.length - 1; i >= 0; i--) {
            if (nums[i] === 2) {
                // move it to the right
                const temp = nums[p2 - 1];
                nums[p2 - 1] = 2;
                nums[i] = temp;
                p2--;
            }
        }
    }

    console.log(nums);
};

sortColors([2, 1]);
