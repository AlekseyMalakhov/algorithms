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
    /*
    try to find all possible permutations which consists

    let's say we have 1 2 3 4 digits. Which permutations we can make
    out of this digits such so no digit is used more then ones

    It looks like every digit should once be on every position at least once
    And when we put this digit on this position we can't use it already
    It looks like on every next position we get less and less digits.

    So it's something like the reversed for loop
    On the top loop we have only one digit
    on the second loop we have 2
    on the third 3 ets


    
    1234
    1243
    1324
    1342
    1423
    1432

    2134
    2143
    2341
    2314
    2413
    2431

    3124
    3142
    3214
    3241
    3421
    3412

    4132
    4123
    4231
    4213
    4312
    4321

    It looks like a tree-like structure! Let's create a tree and work with it!
    In every position every digit stays 6 times ((4-1) * 2)


    */
    /*
    const example = {
        "1": {
            "2": {
                "3": {
                    "4": null,
                },
                "4": {
                    "3": null,
                },
            },
            "3": {
                "2": {
                    "4": null,
                },
                "4": {
                    "2": null,
                },
            },
            "4": {
                "2": {
                    "3": null,
                },
                "3": {
                    "2": null,
                },
            },
        },
        "2": {
            "1": {
                "3": {
                    "4": null,
                },
                "4": {
                    "3": null,
                },
            },
            "3": {
                "1": {
                    "4": null,
                },
                "4": {
                    "1": null,
                },
            },
            "4": {
                "1": {
                    "3": null,
                },
                "3": {
                    "1": null,
                },
            },
        },
        "3": {
            "1": {
                "2": {
                    "4": null,
                },
                "4": {
                    "2": null,
                },
            },
            "2": {
                "1": {
                    "4": null,
                },
                "4": {
                    "1": null,
                },
            },
            "4": {
                "1": {
                    "2": null,
                },
                "2": {
                    "1": null,
                },
            },
        },
        "4": {
            "1": {
                "2": {
                    "3": null,
                },
                "3": {
                    "2": null,
                },
            },
            "2": {
                "1": {
                    "3": null,
                },
                "3": {
                    "1": null,
                },
            },
            "3": {
                "1": {
                    "2": null,
                },
                "2": {
                    "1": null,
                },
            },
        },
    };
    // console.log("🚀 ~ nextPermutation ~ obj:", JSON.stringify(example, null, 2));

    const makeList = (arr: any[], route: number[], routes: number[]): number[] => {
        for (let i = 0; i < arr.length; i++) {
            const n = arr[i];
            if (n !== null) {
                const newArr = [...arr];
                // remove used digit from array
                newArr[i] = null;
                const newRoute = [...route];
                // add removed digit to the route array
                newRoute.push(arr[i]);
                routes = makeList(newArr, newRoute, [...routes]);
            }
        }

        if (arr.every((item) => item === null)) {
            // if all digits has been used - create a number
            routes.push(Number(route.join("")));
        }

        return routes;
    };

    const r = makeList(nums, [], []);
    const set = new Set(r);
    const routes = Array.from(set);

    // remove dublicates if any
    routes.sort((a, b) => a - b);

    const index = routes.indexOf(Number(nums.join("")));
    console.log("🚀 ~ nextPermutation ~ index:", index);

    console.log(routes[index + 1] ?? routes[0]);

    console.log("-------------------------------------------");
    console.log("🚀 ~ nextPermutation ~ routes:", routes);
    */
    // [ 123, 132, 213, 231, 312, 321 ]
    // [ 1234, 1243, 1324, 1342, 1423, 1432, 2134, 2143, 2314, 2341, 2413, 2431, 3124, 3142, 3214, 3241, 3412, 3421, 4123, 4132, 4213, 4231, 4312, 4321]

    // 1243 -> 1324

    for (let i = nums.length - 1; i >= 0; i--) {
        //console.log(nums[i]);
        const next = i - 1;

        if (next >= 0) {
            // console.log("🚀 ~ nextPermutation ~ next:", next);
            if (nums[next] < nums[i]) {
                // console.log("next digit is " + nums[next] + " we need to make it larger");
                // console.log("now i is " + i);
                // i is the end of the tail - we need to make the next digit larger
                // for this we will use the smallest from the available in the tail
                // console.log("the smallest index is " + smallestIndex);
                // now we know the smallest index to use
                let smallestIndex = i;
                for (let j = i; j < nums.length; j++) {
                    //console.log("check " + nums[j]);
                    //console.log("🚀 ~ smallest number:", nums[smallestIndex]);

                    if (nums[j] < nums[smallestIndex] && nums[j] > nums[next]) {
                        // console.log("update the smallest number to " + nums[j]);
                        smallestIndex = j;
                    }
                }

                const temp = nums[next];
                // console.log("🚀 ~ nextPermutation ~ temp:", temp);
                nums[next] = nums[smallestIndex];
                nums[smallestIndex] = temp;

                // console.log(nums);

                // next we need to flip array in tail in different direction to make it ascending
                // check if it is already ascending ind if it is not - flip it
                let k = i + 1;

                while (k < nums.length && nums[k] === nums[i]) {
                    // skip repeating values
                    k++;
                }

                if (k < nums.length && nums[i] > nums[k]) {
                    // if descending - reverse
                    let left = i;
                    let right = nums.length - 1;

                    // console.log("now i is " + i);

                    while (left < right) {
                        const temp = nums[left];
                        nums[left] = nums[right];
                        nums[right] = temp;
                        left++;
                        right--;
                    }
                }

                break;
            }
        } else {
            nums.sort((a, b) => a - b);
        }
    }

    console.log(nums);

    /*
    Scan from the right. How long is the tail that is already the largest arrangement of its own values (each element is less than or equal to the one before it)?
    The element just left of that tail is the one that has to grow. Which value inside the tail is the smallest one that is still strictly larger than it?
    After that increase, the tail must become the smallest arrangement of whatever remains. The tail is already sorted one way. What one operation flips it the other way?
    */
};

nextPermutation([2, 1, 2, 2, 2, 2, 2, 1]);

// 2, 3, 3, 3, 1
