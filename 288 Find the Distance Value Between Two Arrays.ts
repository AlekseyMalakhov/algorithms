/*
You are given two integer arrays arr1 and arr2, and an integer d.

An element arr1[i] is called far when every element arr2[j] satisfies |arr1[i] - arr2[j]| > d. In other words, no element of arr2 lies within distance d of it.

Return the distance value, which is the number of far elements in arr1.

 

Example 1:

Input: const arr1: number[] = [4, 5, 8];const arr2: number[] = [10, 9, 1, 8];const d: number = 2;

Output: 2

Explanation:

    4 is far. Its nearest value in arr2 is 1, and |4 - 1| = 3, which is greater than d = 2.
    5 is far. Its nearest value in arr2 is 8, and |5 - 8| = 3, which is greater than d = 2.
    8 is not far, because |8 - 8| = 0 is at most d = 2.
    Two elements are far, so the distance value is 2.

Example 2:

Input: const arr1: number[] = [1, 4, 2, 3];const arr2: number[] = [-4, -3, 6, 10, 20, 30];const d: number = 3;

Output: 2

Explanation:

    1 is far. Its nearest value in arr2 is -3, and |1 - (-3)| = 4, which is greater than d = 3.
    2 is far. Its nearest value in arr2 is 6, and |2 - 6| = 4, which is greater than d = 3.
    4 is not far, because |4 - 6| = 2 is at most d = 3.
    3 is not far, because |3 - 6| = 3 is at most d = 3.
    Two elements are far, so the distance value is 2.

Example 3:

Input: const arr1: number[] = [2, 1, 100, 3];const arr2: number[] = [-5, -2, 10, -3, 7];const d: number = 6;

Output: 1

Explanation:

    100 is far. Its nearest value in arr2 is 10, and |100 - 10| = 90, which is greater than d = 6.
    2 is not far, because |2 - (-2)| = 4 is at most d = 6.
    1 is not far, because |1 - (-2)| = 3 is at most d = 6.
    3 is not far, because |3 - 7| = 4 is at most d = 6.
    One element is far, so the distance value is 1.

 

Constraints:

    1 <= arr1.length, arr2.length <= 500
    -1000 <= arr1[i], arr2[j] <= 1000
    0 <= d <= 100

*/

const findTheDistanceValue = (arr1: number[], arr2: number[], d: number): number => {
    // 1, 3, 5 ,7, 10
    // -5, -2, _2, _3, 9, 12, 14
    // d = 3

    /*
    3 - -5 = |8| --good
    3 - -2 = |5| --good
    3 - 2 = |1| --bad (2) - the smallest element less then x
    3 - 3 = |0| --bad (3)- the largest element which equal ot great then x
    3 - 9 = |-6| --good
    3 - 12 = |-9| --good

    5 - -5 = |10| --good
    5 - -2 = |7| --good
    5 - 1 = |4| -- good
    5 - 2 = |3| --bad(2)
    5 - 3 = |2| --bad(3)
    5 - 4 = |1| --bad(4)
    5 - 5 = |0| --bad(5)
    5 - 6 = |-1| --bad(6)
    5 - 7 = |-2| --bad(7)
    5 - 8 = |-3| --bad(8)
    5 - 9 = |4| --good
    5 - 12 = |-7| --good

                       5
    ---------------|xxxxxxxx|------------------->
      -5   -2      2        8   9   12   14


    7 - -5 = |12| --good
    7 - -2 = |9| --good
    7 - 2 = |5| --good
    7 - 3 = |4| --good
    7 - 10 = |-3| --bad(10)
    7 - 9 = |-2| --bad(9)
    7 - 8 = |-1| --bad(8)
    7 - 7 = |0| --bad(7)
    7 - 6 = |1| --bad(6)
    7 - 5 = |2| --bad(5)
    7 - 4 = |3| --bad(4)
    7 - 3 = |4| --good
    7 - 12 = |-5| --good

                               7
    -----------------------|xxxxxxxx|-------------->
      -5   -2      2   3   4        10   12   14


    5 is bad from 2 to 8 inclusive
    7 is bad from 4 to 10 inclusive

    so the bad zone is from (i - d) to (i + d)

    Now we need to check if the second array contains the numbers which
    fall into the bad zone.
    If none such numbers found - increase the counter by 1

    So we need to find if there are any numbers inside the bad zone.
    How can we make it?

    Yes, probably the only possible solution without O(m) is a binary search
    First let's find the left element:


    */

    arr2.sort((a, b) => a - b);
    let far = 0;

    for (let i = 0; i < arr1.length; i++) {
        let min = arr1[i] - d;
        let max = arr1[i] + d;

        // search for min using binary search
        const binarySearch = (target: number): number => {
            let left = 0;
            let right = arr2.length - 1;
            let index: number | undefined;
            while (left <= right && index === undefined) {
                const middle = Math.floor((left + right) / 2);

                if (arr2[middle] === target) {
                    // we found position of target value
                    index = middle;
                }

                if (arr2[middle] < target) {
                    // current middle value is too small. It means the real value will be to the right
                    left = middle + 1;
                }

                if (arr2[middle] > target) {
                    // current middle value is too big. It means the real value will be to the left
                    right = middle - 1;
                }
            }

            // if we did not found min - let's take the closest possible, which is left
            if (index === undefined) {
                index = left;
            }

            return index;
        };

        const minIndex = binarySearch(min);
        const maxIndex = binarySearch(max);

        // next check between the minIndex and maxIndex. If there are any bad numbers between them
        // then we can't update the counter

        let hasBadZoneNumber = false;
        for (let j = minIndex; j <= maxIndex; j++) {
            if (Math.abs(arr1[i] - arr2[j]) <= d) {
                hasBadZoneNumber = true;
                break;
            }
        }

        if (!hasBadZoneNumber) {
            far++;
        }
    }

    return far;
};

console.log(findTheDistanceValue([4, 5, 8], [10, 9, 1, 8], 2));
