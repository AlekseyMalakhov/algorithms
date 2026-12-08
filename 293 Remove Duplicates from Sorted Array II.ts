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

const removeDuplicates = (nums: number[]) => {
    if (nums.length !== 1) {
        let prev;
        let reps = 0;

        for (let i = 0; i < nums.length; i++) {
            // console.log("i = " + i);
            if (i == 0) {
                prev = nums[i];
                reps = 1;
            } else {
                if (nums[i] === prev) {
                    // console.log("nums[i] === prev");
                    // if the same as previous
                    if (reps === 2) {
                        // console.log("reps = 2");
                        // search for next no repetitive

                        let k = i;
                        while (nums[k] === nums[i]) {
                            k++;
                        }

                        // console.log("k " + k);
                        // console.log("nums[k] = " + nums[k]);

                        // move all starting from k to the i

                        let n = i;
                        while (k < nums.length) {
                            const temp = nums[n];
                            nums[n] = nums[k];
                            nums[k] = temp;
                            k++;
                            n++;
                        }

                        // console.log("after while");
                        // console.log(JSON.stringify(nums));
                    } else {
                        reps++;
                        // console.log("🚀 ~ prev end:", prev);
                        // console.log("🚀 ~ reps end:", reps);
                    }
                } else {
                    prev = nums[i];
                    reps = 1;
                    // console.log("🚀 ~ prev end:", prev);
                    // console.log("🚀 ~ reps end:", reps);
                }
            }
        }

        // console.log(JSON.stringify(nums));

        // calculate effective length
        // calculate first down
        let firstDown = 0;

        for (let i = 0; i < nums.length; i++) {
            if (nums[i] > nums[i + 1]) {
                firstDown = i;
                break;
            }
        }

        let firstThree = 0;

        let previous;
        let repetition = 0;
        for (let i = 0; i < nums.length; i++) {
            if (i === 0) {
                previous = nums[i];
                repetition = 1;
            } else {
                if (repetition > 2) {
                    firstThree = i - 1;
                    break;
                }
                if (nums[i] === previous) {
                    repetition++;
                } else {
                    previous = nums[i];
                    repetition = 1;
                }
            }
        }

        console.log("🚀 ~ firstDown:", firstDown + 1);

        console.log("🚀 ~ firstThree:", firstThree);

        if (firstDown !== 0 && firstThree !== 0) {
            return Math.min(firstDown + 1, firstThree);
        }

        if (firstThree === 0 && firstDown === 0) {
            return 2;
        }

        if (firstThree === 0) {
            return firstDown + 1;
        }

        if (firstDown === 0) {
            return firstThree;
        }
    }

    return 1;
};

console.log(removeDuplicates([1, 2, 2]));
