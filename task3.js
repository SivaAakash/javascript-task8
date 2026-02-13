// Program to find largest and smallest number in an array

let numbers = [10, 25, 5, 40, 15];

let largest = numbers[0];
let smallest = numbers[0];

for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > largest) {
        largest = numbers[i];
    }
    if (numbers[i] < smallest) {
        smallest = numbers[i];
    }
}

console.log("Largest number:", largest);
console.log("Smallest number:", smallest);
