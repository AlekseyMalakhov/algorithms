/*
A permutation of an array of integers is an arrangement of its members into a sequence or linear order.

    For example, for arr = [1, 2, 3], the following are all the permutations of arr: [1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1].

The next permutation of an array of integers is the next lexicographically greater permutation of its integer. More formally, if all the permutations of the array are sorted in one container according to their lexicographical order, then the next permutation of that array is the permutation that follows it in the sorted container. If such arrangement is not possible, the array must be rearranged as the lowest possible order (i.e., sorted in ascending order).

Examples:

    The next permutation of arr = [1, 2, 3] is [1, 3, 2].
    The next permutation of arr = [2, 3, 1] is [3, 1, 2].
    The next permutation of arr = [3, 2, 1] is [1, 2, 3] because [3, 2, 1] does not have a lexicographical larger rearrangement.

Given an array of integers nums, find the next permutation of nums.

The replacement must be in place and use only constant extra memory.

 

Example 1:

Input:const nums: number[] = [1, 2, 3];
Output: [1,3,2]

Example 2:

Input:const nums: number[] = [3, 2, 1];
Output: [1,2,3]

Example 3:

Input:const nums: number[] = [1, 1, 5];
Output: [1,5,1]

 

Constraints:

    1 <= nums.length <= 100
    0 <= nums[i] <= 100

*/

const nextPermutation = (nums: number[]): void => {
    for (let i = nums.length - 1; i >= 0; i--) {
        const next = i - 1;

        if (next >= 0) {
            if (nums[next] < nums[i]) {
                // i is the end of the tail - we need to make the next digit larger
                // for this we will use the smallest from the available in the tail
                // now we know the smallest index to use
                let smallestIndex = i;

                for (let j = i; j < nums.length; j++) {
                    if (nums[j] < nums[smallestIndex] && nums[j] > nums[next]) {
                        smallestIndex = j;
                    }
                }

                const temp = nums[next];
                nums[next] = nums[smallestIndex];
                nums[smallestIndex] = temp;

                // sort the tail in ascending order
                for (let j = i; j < nums.length; j++) {
                    for (let k = j + 1; k < nums.length; k++) {
                        if (nums[j] > nums[k]) {
                            const temp = nums[j];
                            nums[j] = nums[k];
                            nums[k] = temp;
                        }
                    }
                }

                break;
            }
        } else {
            nums.sort((a, b) => a - b);
        }
    }

    /*
    Scan from the right. How long is the tail that is already the largest arrangement of its own values (each element is less than or equal to the one before it)?
    The element just left of that tail is the one that has to grow. Which value inside the tail is the smallest one that is still strictly larger than it?
    After that increase, the tail must become the smallest arrangement of whatever remains. The tail is already sorted one way. What one operation flips it the other way?
    */
};

nextPermutation([2, 1, 2, 2, 2, 2, 2, 1]);

// 2, _1, 2, 2, 2, 2, 2, 1
// 2, _2, 1, 2, 2, 2, 2, 1
