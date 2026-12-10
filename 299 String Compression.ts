/*
Given an array of characters chars, compress it using the following algorithm:

Begin with an empty string s. For each group of consecutive repeating characters in chars:

    If the group's length is 1, append the character to s.
    Otherwise, append the character followed by the group's length.

The compressed string s should not be returned separately, but instead, be stored in the input character array chars. Note that group lengths that are 10 or longer will be split into multiple characters in chars.

After you are done modifying the input array, return the new length of the array.

You must write an algorithm that uses only constant extra space.

Note: The characters in the array beyond the returned length do not matter and should be ignored.

 

Example 1:

Input: chars = ["a","a","b","b","c","c","c"]
Output: 6
Explanation: The groups are "aa", "bb", and "ccc". This compresses to "a2b2c3".
After modifying the input array in-place, the first 6 characters of chars should be ["a","2","b","2","c","3"].

Example 2:

Input: chars = ["a"]
Output: 1
Explanation: The only group is "a", which remains uncompressed since it is a single character.
After modifying the input array in-place, the first character of chars should be ["a"].

Example 3:

Input: chars = ["a","b","b","b","b","b","b","b","b","b","b","b","b"]
Output: 4
Explanation: The groups are "a" and "bbbbbbbbbbbb". This compresses to "ab12".
After modifying the input array in-place, the first 4 characters of chars should be ["a","b","1","2"].

 

Constraints:

    1 <= chars.length <= 2000
    chars[i] is a lowercase English letter, uppercase English letter, digit, or symbol.

*/

function compress(chars: string[]): number {
    /*
    Let's write the algorithm
    Pointer should hold the position of where to write the number of letters. The letter is specified in the p - 1 position.
    If we have only one letter we should just skip it and go to the next letter - may be it will have some pairs.   
    */

    if (chars.length === 1) {
        return 1;
    }

    let p = 0;
    let p2 = 0;
    for (let i = 1; i < chars.length; i++) {
        if (chars[i] === chars[p]) {
            // if we have the same letter in the position as we have the letter which holds the position
            // then leave p as is.
        } else {
            // if the letter is different than we have 2 option:
            if (i - p === 1) {
                // if we managed to walk only one step from the p, then we should not write the number in
                // this position. Just leave it as is.
                p = i;
                p2 = i;
            } else {
                // if we managed to walk more then one step from the p position, then we need to write the
                // number of duplicated letters. First let's calculate it
                const n = i - p2;
                // now we need to correctly write it into the current array. To do this we need to
                // represent the number as an array of digits.
                if (n > 1) {
                    const nArr = n.toString().split("");
                    // let's  write it in the array
                    for (let j = 0; j < nArr.length; j++) {
                        p++;
                        chars[p] = nArr[j];
                    }
                }
                // when we put the numbers of the previous letter, we need to
                // write the new letter after the numbers
                p++;
                chars[p] = chars[i];
                // save the position where the new letter starts
                p2 = i;
            }
        }
    }

    // end the array
    const n = chars.length - p2;
    if (n > 1) {
        const nArr = n.toString().split("");
        for (let j = 0; j < nArr.length; j++) {
            p++;
            chars[p] = nArr[j];
        }
    }

    return p + 1;
}

// compress(["a", "a", "a", "a", "a", "b", "b", "b", "b", "b", "b", "b", "b", "c", "c"]);
// compress(["a", "a", "b", "b", "c", "c", "c"]);
// compress(["a"]);
// compress(["a", "b", "b", "b", "b", "b", "b", "b", "b", "b", "b", "b", "b"]);
// compress(["a", "a", "a", "a", "b", "a"]);
