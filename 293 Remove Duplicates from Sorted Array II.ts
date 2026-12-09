/*
You are given an integer array nums sorted in non-decreasing order, remove some duplicates in-place such that each unique element appears at most twice. The relative order of the elements should be kept the same.

Since it is impossible to change the length of the array in some languages, you must instead have the result be placed in the first part of the array nums. More formally, if there are k elements after removing the duplicates, then the first k elements of nums should hold the final result. It does not matter what you leave beyond the first k elements.

Return k after placing the final result in the first k slots of nums.

Do not allocate extra space for another array. You must do this by modifying the input array in-place with O(1) extra memory.

Custom Judge:

The judge will test your solution with the following code:

int[] nums = [...]; // Input array
int[] expectedNums = [...]; // The expected answer with correct length

int k = removeDuplicates(nums); // Calls your implementation

assert k == expectedNums.length;
for (int i = 0; i < k; i++) {
    assert nums[i] == expectedNums[i];
}

If all assertions pass, then your solution will be accepted.

 

Example 1:

Input:const nums: number[] = [1, 1, 1, 2, 2, 3];
Output: 5, nums = [1,1,2,2,3,_]
Explanation: Your function should return k = 5, with the first five elements of nums being 1, 1, 2, 2 and 3 respectively.
It does not matter what you leave beyond the returned k (hence they are underscores).

Example 2:

Input:const nums: number[] = [0, 0, 1, 1, 1, 1, 2, 3, 3];
Output: 7, nums = [0,0,1,1,2,3,3,_,_]
Explanation: Your function should return k = 7, with the first seven elements of nums being 0, 0, 1, 1, 2, 3 and 3 respectively.
It does not matter what you leave beyond the returned k (hence they are underscores).

 

Constraints:

    1 <= nums.length <= 3 * 104
    -104 <= nums[i] <= 104
    nums is sorted in non-decreasing order.

*/

function removeDuplicates(nums: number[]): number {
    // k - length of valid array which we create
    // k - 2 - position of the valid integer, which tell us which integer we can't add
    // e. g. k - 2 = 1. Then the next value can be either 1 or another number, e.g. 11 or 13
    // but the num[i] cant't be 1? because, if we have 11, if we add the next 1 we will get 111 which
    // is invalid. If we have 13, num[i] can't be 1 at all because our array is sorted in ascending order.
    // In this situation, (k - 2) expression check if we have the same value at he - 1 position from the end
    // of the valid array. If we have the same value (nums[i]) we can't add it othervise we will get 3 in a row
    // 222, 777 etc.
    // So if nums[i] == nums[k - 2] we pass this value and never add it to the valid array
    // at the same time we keep the position of the end of the valid array and ready to
    // overwrite the next item as soon as we find a new value (nums[i])
    // So this algorithm uses quite clever approach which may not be seen at first
    // it keeps pointer on the end of the valid array and constract it step by step
    let k = 0;

    for (let i = 0; i < nums.length; i++) {
        console.log("----------------new i-----------------------");
        console.log("i = " + i);
        console.log("nums[i] = " + nums[i]);
        console.log("nums[k - 2] = ", nums[k - 2]);
        console.log("k = " + k);
        console.log(JSON.stringify(nums));
        if (k == 0 || nums[i] != nums[k - 2]) {
            nums[k] = nums[i];
            k++;
            console.log("dink!");
            console.log("new k = " + k);
            console.log(JSON.stringify(nums));
        }
    }
    return k;
}

// console.log(removeDuplicates([1, 1, 1, 1, 1, 1, 2, 2, 3]));
console.log(removeDuplicates([0, 0, 1, 1, 1, 1, 2, 3, 3]));
// console.log(removeDuplicates([1, 1]));
// console.log(removeDuplicates([1, 1, 1]));

// console.log(removeDuplicates([1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 3, 3]));

// [1, 1, 2, 2, 3, 1, 1, 1, 1]
// [0, 0, 1, 1, 2, 3, 3, 1, 1]
