/*
Given an array arr of integers, check if there exist two indices i and j such that :

    i != j
    0 <= i, j < arr.length
    arr[i] == 2 * arr[j]

 

Example 1:

Input:const arr: number[] = [10, 2, 5, 3];
Output: true
Explanation: For i = 0 and j = 2, arr[i] == 10 == 2 * 5 == 2 * arr[j]

Example 2:

Input:const arr: number[] = [3, 1, 7, 11];
Output: false
Explanation: There is no i and j that satisfy the conditions.

 

Constraints:

    2 <= arr.length <= 500
    -103 <= arr[i] <= 103

*/

const checkIfExist = (arr: number[]): boolean => {
    const check = () => {
        for (let i = 0; i < arr.length; i++) {
            for (let j = i + 1; j < arr.length; j++) {
                if (2 * arr[i] === arr[j]) {
                    return true;
                }
            }
        }
    };

    // check positive integers
    arr.sort((a, b) => a - b);
    if (check()) {
        return true;
    }

    // check negative integers
    arr.reverse();
    if (check()) {
        return true;
    }

    return false;
};
