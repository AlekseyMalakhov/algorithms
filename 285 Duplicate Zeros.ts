/*
Given a fixed-length integer array arr, duplicate each occurrence of zero, shifting the remaining elements to the right.

Note that elements beyond the length of the original array are not written. Do the above modifications to the input array in place and do not return anything.

 

Example 1:

Input:const arr: number[] = [1, 0, 2, 3, 0, 4, 5, 0];
Output: [1,0,0,2,3,0,0,4]
Explanation: After calling your function, the input array is modified to: [1,0,0,2,3,0,0,4]

Example 2:

Input:const arr: number[] = [1, 2, 3];
Output: [1,2,3]
Explanation: After calling your function, the input array is modified to: [1,2,3]

 

Constraints:

    1 <= arr.length <= 104
    0 <= arr[i] <= 9

*/

const duplicateZeros = (arr: number[]): number[] => {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === 0) {
            let p = arr.length - 1;

            while (i < p) {
                arr[p] = arr[p - 1];
                p--;
            }

            i++;
        }
    }

    return arr;
};
console.log(duplicateZeros([1, 0, 2, 3, 0, 4, 5, 0]));
