// 1. Function to count number of words in a sentence
function countWords(sentence) {
    let words = sentence.trim().split(" ");
    return words.length;
}

let sentence = "JavaScript is very powerful";
console.log("Word Count:", countWords(sentence));

console.log("__________________________________________________________________")
// 2. Program to find the longest word in a string
function longestWord(str) {
    let words = str.split(" ");
    let longest = "";

    for (let word of words) {
        if (word.length > longest.length) {
            longest = word;
        }
    }

    return longest;
}

console.log("Longest Word:", longestWord("JavaScript programming language"));
console.log("__________________________________________________________________")

// 3. Function to remove falsy values from an array
function removeFalsy(arr) {
    let result = [];

    for (let value of arr) {
        if (value) {
            result.push(value);
        }
    }

    return result;
}

let arr1 = [0, 1, false, 2, "", 3, null, undefined, NaN];
console.log("Array without falsy values:", removeFalsy(arr1));
console.log("__________________________________________________________________")

// 4. Program to find second largest number in array
function secondLargest(arr) {
    let largest = -Infinity;
    let second = -Infinity;

    for (let num of arr) {
        if (num > largest) {
            second = largest;
            largest = num;
        } else if (num > second && num < largest) {
            second = num;
        }
    }

    return second;
}

let arr2 = [10, 25, 8, 40, 30];
console.log("Second Largest:", secondLargest(arr2));
console.log("__________________________________________________________________")

// 5. Sort array without using sort() method (Bubble Sort)
function sortArray(arr) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
    return arr;
}

let arr3 = [5, 2, 9, 1, 7];
console.log("Sorted Array:", sortArray(arr3));