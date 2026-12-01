/*
You are given two strings word1 and word2. Merge the strings by adding letters in alternating order, starting with word1. If a string is longer than the other, append the additional letters onto the end of the merged string.

Return the merged string.

 

Example 1:

Input:const word1: string = "abc";
const word2: string = "pqr";
Output: "apbqcr"
Explanation: The merged string will be merged as so:
word1:  a   b   c
word2:    p   q   r
merged: a p b q c r

Example 2:

Input:const word1: string = "ab";
const word2: string = "pqrs";
Output: "apbqrs"
Explanation: Notice that as word2 is longer, "rs" is appended to the end.
word1:  a   b 
word2:    p   q   r   s
merged: a p b q   r   s

Example 3:

Input:const word1: string = "abcd";
const word2: string = "pq";
Output: "apbqcd"
Explanation: Notice that as word1 is longer, "cd" is appended to the end.
word1:  a   b   c   d
word2:    p   q 
merged: a p b q c   d

*/

const mergeAlternately = (w1: string, w2: string): string => {
    const arr = [];

    const lengthMax = Math.max(w1.length, w2.length);

    for (let i = 0; i < lengthMax; i++) {
        if (w1[i] !== undefined) {
            arr.push(w1[i]);
        }

        if (w2[i] !== undefined) {
            arr.push(w2[i]);
        }
    }

    return arr.join("");
};

console.log(mergeAlternately("ab", "pqrs"));
