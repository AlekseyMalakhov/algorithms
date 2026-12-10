/*
Given an array of integers nums containing n + 1 integers where each integer is in the range [1, n] inclusive.

There is only one repeated number in nums, return this repeated number.

You must solve the problem without modifying the array nums and using only constant extra space.

 

Example 1:

Input:const nums: number[] = [1, 3, 4, 2, 2];
Output: 2

Example 2:

Input:const nums: number[] = [3, 1, 3, 4, 2];
Output: 3

Example 3:

Input:const nums: number[] = [3, 3, 3, 3, 3];
Output: 3

 

Constraints:

    1 <= n <= 105
    nums.length == n + 1
    1 <= nums[i] <= n
    All the integers in nums appear only once except for precisely one integer which appears two or more times.

 

Follow up:

    How can we prove that at least one duplicate number must exist in nums?
    Can you solve the problem in linear runtime complexity?


*/

function findDuplicate(nums: number[]): number {
    // not mine solution
    let start = 0;

    let bunny = start;
    let turtle = start;

    while (true) {
        bunny = nums[bunny];
        bunny = nums[bunny];
        turtle = nums[turtle];
        if (bunny === turtle) {
            turtle = start;
            break;
        }
    }

    while (true) {
        bunny = nums[bunny];
        turtle = nums[turtle];
        if (bunny === turtle) {
            return bunny;
        }
    }
}

console.log(findDuplicate([7, 9, 7, 4, 2, 8, 7, 7, 1, 5]));
