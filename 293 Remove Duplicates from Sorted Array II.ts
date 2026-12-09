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
    if (nums.length === 1) {
        return 1;
    }

    let prev;
    let reps = 0;
    let maxLength = nums.length;

    for (let i = 0; i < nums.length; i++) {
        if (i === maxLength) {
            break;
        }
        if (i == 0) {
            prev = nums[i];
            reps = 1;
        } else {
            if (nums[i] === prev) {
                // if the same as previous
                if (reps === 2) {
                    // search for next no repetitive
                    let k = i;
                    while (nums[k] === nums[i]) {
                        k++;
                    }

                    // move all starting from k to the i
                    let n = i;
                    while (k < nums.length) {
                        const temp = nums[n];
                        nums[n] = nums[k];
                        nums[k] = temp;
                        k++;
                        n++;
                    }

                    i--;
                    maxLength--;
                } else {
                    reps++;
                }
            } else {
                prev = nums[i];
                reps = 1;
            }
        }
    }

    // calculate effective length
    let repValue = nums[0];
    let repets = 1;
    let length = 1;
    for (let i = 1; i < nums.length; i++) {
        length++;
        if (nums[i] !== repValue) {
            repValue = nums[i];
            repets = 1;
        } else {
            repets++;
            // if 3 reps
            if (repets === 3) {
                length = i;
                break;
            }
        }
        // if down
        if (nums[i] > nums[i + 1]) {
            length = i + 1;
            break;
        }
    }

    return length;
};

console.log(removeDuplicates([1, 1, 1, 1, 1, 1, 2, 2, 3]));
console.log(removeDuplicates([0, 0, 1, 1, 1, 1, 2, 3, 3]));
console.log(removeDuplicates([1, 1]));
console.log(removeDuplicates([1, 1, 1]));

console.log(removeDuplicates([1, 1, 1, 2, 2, 2, 3, 3]));

// [1, 1, 2, 2, 3, 1, 1, 1, 1]
// [0, 0, 1, 1, 2, 3, 3, 1, 1]
