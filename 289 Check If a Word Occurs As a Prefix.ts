/*
Given a sentence that consists of some words separated by a single space, and a searchWord, check if searchWord is a prefix of any word in sentence.

Return the index of the word in sentence (1-indexed) where searchWord is a prefix of this word. If searchWord is a prefix of more than one word, return the index of the first word (minimum index). If there is no such word return -1.

A prefix of a string s is any leading contiguous substring of s.

 

Example 1:

Input:const sentence: string = "i love eating burger";
const searchWord: string = "burg";
Output: 4
Explanation: "burg" is prefix of "burger" which is the 4th word in the sentence.

Example 2:

Input:const sentence: string = "this problem is an easy problem";
const searchWord: string = "pro";
Output: 2
Explanation: "pro" is prefix of "problem" which is the 2nd and the 6th word in the sentence, but we return 2 as it's the minimal index.

Example 3:

Input:const sentence: string = "i am tired";
const searchWord: string = "you";
Output: -1
Explanation: "you" is not a prefix of any word in the sentence.

 

Constraints:

    1 <= sentence.length <= 100
    1 <= searchWord.length <= 10
    sentence consists of lowercase English letters and spaces.
    searchWord consists of lowercase English letters.

*/

const isPrefixOfWord = (s: string, word: string): number => {
    const arr = s.split(" ");
    let index = -1;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i].startsWith(word)) {
            index = i + 1;
            break;
        }
    }

    return index;
};

console.log(isPrefixOfWord("i love eating eburger", "burg"));
