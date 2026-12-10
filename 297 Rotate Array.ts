/*

Given an integer array nums, rotate the array to the right by k steps, where k is non-negative.

 

Example 1:

Input:const nums: number[] = [1, 2, 3, 4, 5, 6, 7];
const k: number = 3;
Output: [5,6,7,1,2,3,4]
Explanation:
rotate 1 steps to the right: [7,1,2,3,4,5,6]
rotate 2 steps to the right: [6,7,1,2,3,4,5]
rotate 3 steps to the right: [5,6,7,1,2,3,4]

Example 2:

Input:const nums: number[] = [-1, -100, 3, 99];
const k: number = 2;
Output: [3,99,-1,-100]
Explanation: 
rotate 1 steps to the right: [99,-1,-100,3]
rotate 2 steps to the right: [3,99,-1,-100]

 

Constraints:

    1 <= nums.length <= 105
    -231 <= nums[i] <= 231 - 1
    0 <= k <= 105

 

Follow up:

    Try to come up with as many solutions as you can. There are at least three different ways to solve this problem.
    Could you do it in-place with O(1) extra space?


*/

const rotate = (arr: number[], k: number): void => {
    // calculate the real k
    let kReal = k;

    if (k >= arr.length) {
        kReal = k % arr.length;
    }
    // console.log("🚀 ~ kReal:", kReal);
    const pos = arr.length - kReal;
    // console.log("🚀 ~ pos:", pos);
    const arr1 = arr.slice(pos);
    // console.log("🚀 ~ arr1:", arr1);
    const arr2 = arr.slice(0, pos);
    // console.log("🚀 ~ arr2:", arr2);

    for (let i = 0; i < arr1.length; i++) {
        arr[i] = arr1[i];
    }
    // console.log("🚀 ~ first arr:", arr);

    const pos2 = arr.length - arr2.length;
    for (let i = 0; i < arr2.length; i++) {
        arr[i + pos2] = arr2[i];
    }
    // console.log("🚀 ~ final arr:", arr);

    /*
    There is an interesting case. We can "rotate" our array more times then it has length
    So if we rotate the array of length 3, 3 times we get the same array
    initial [1, 2, 3]
    step 1  [3, 1, 2]
    step 2  [2, 3, 1]
    step 3  [1, 2, 3]

    Let's try the same with array of length 4
    initial [1, 2, 3, 4]
    step 1  [4, 1, 2, 3]
    step 2  [3, 4, 1, 2]
    step 3  [2, 3, 4, 1]
    step 4  [1, 2, 3, 4]

    Yes, it works the same. We needed 4 rotations steps to return to the same array.
    So to fully rotate the array we need k = arr.length  steps

    It means we can rotate array x * arr.length steps and get the same array
    For example for array with length 4, when we rotate it 26 times it means in reality
    we rotated it only 2 time

    So, to get the real number of rotations we need to get the remainder of dividing 
    arr.length % k

    We need to do it only if we k >= arr.length

    [1, 2]
    [2, 1]
    [1, 2]


    */
};

rotate([1, 2, 3, 4, 5, 6, 7], 3);
console.log("------------------------");
rotate([-1, -100, 3, 99], 2);
console.log("------------------------");
rotate([1, 2], 3);
console.log("------------------------");
rotate([-2147483648, 0, 2147483647], 100000);

/*
rotate 1 steps to the right: [7,1,2,3,4,5,6]
rotate 2 steps to the right: [6,7,1,2,3,4,5]
rotate 3 steps to the right: [5,6,7,1,2,3,4]

*/
