/*
You are given a 1-indexed array of integers numbers that is already sorted in non-decreasing order.

Find two numbers such that they add up to a specific target number. Let these two numbers be numbers[index1] and numbers[index2] where 1 <= index1 < index2 <= numbers.length.

Return the indices of the two numbers index1 and index2 as an integer array [index1, index2] of length 2.

The tests are generated such that there is exactly one solution. You may not use the same element twice.

Your solution must use only constant extra space.

 

Example 1:

Input: numbers = [2,7,11,15], target = 9
Output: [1,2]
Explanation: The sum of 2 and 7 is 9. Therefore, index1 = 1, index2 = 2. We return [1, 2].

Example 2:

Input: numbers = [2,3,4], target = 6
Output: [1,3]
Explanation: The sum of 2 and 4 is 6. Therefore index1 = 1, index2 = 3. We return [1, 3].

Example 3:

Input: numbers = [-1,0], target = -1
Output: [1,2]
Explanation: The sum of -1 and 0 is -1. Therefore index1 = 1, index2 = 2. We return [1, 2].

 

Constraints:

    2 <= numbers.length <= 3 * 104
    -1000 <= numbers[i] <= 1000
    numbers is sorted in non-decreasing order.
    -1000 <= target <= 1000
    The tests are generated such that there is exactly one solution.

*/

const twoSum = (arr: number[], target: number): number[] => {
    /*
    Some theoretical thoughts: the array is sorted, so, whenever we move right pointer the sum will increase
    when we move the left pointer, the sum will decrease. We have a target sum which is definitely in this array.
    Let's start both pointers from the left side. An move our right pointer to the right until the sum will get bigger.
    When the sum get bigger it means we already pass our target, so it's pointless to move our right pointer further to
    the right. Let's try to move our left pointer which will make sum less. When we get the sum less then our target
    it means we have already pass our target. Now it's pointless to move further the left pointer, let's move the right
    one to make it bigger

    Nope, we should start from the center and move in two directions: p1 to the left and p2 to the right. MOving p1 to the left we make
    the sum less and moving p2 to the right we make the sum bigger

    Nope, let's move it from both ends. To make it smaller move the right to the left and to make it biger move left to the righn

    */

    let p1 = 0;
    let p2 = arr.length - 1;

    let sum = arr[p1] + arr[p2];

    while (sum !== target && p1 < p2) {
        sum = arr[p1] + arr[p2];

        if (sum > target) {
            p2--;
        }

        if (sum < target) {
            p1++;
        }
    }

    return [p1 + 1, p2 + 1];
};

console.log(twoSum([2, 7, 11, 15], 9));
console.log(twoSum([2, 3, 4], 6));
console.log(twoSum([-1, 0], -1));
console.log(twoSum([5, 25, 75], 100));

console.log(twoSum([3, 24, 50, 79, 88, 150, 345], 200));
