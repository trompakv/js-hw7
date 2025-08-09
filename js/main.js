let arr = [1, 2, 3];
arr[1] = 10;
console.log(arr);

console.log("\n-------------------------------------\n");

let strings = ["яблуко", "груша", "слива"];
strings.push("вишня");

console.log(strings);

console.log("\n-------------------------------------\n");

let numbers = [5, 10, 15, 20];

let sum = 0;
for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
}

console.log(`Сума чисел: ${sum}`);

console.log("\n-------------------------------------\n");

let numbers2 = [5, 6, 9, 1, 8];

for (let i = 0; i < numbers2.length; i++) {
    console.log(numbers2[i]);
}

console.log("\n-------------------------------------\n");

let strings2 = ["javascript", "typescript", "java", "abc", "1234"];

for (let i = 0; i < strings2.length; i++) {
    if (strings2[i].length >= 5) console.log(strings2[i]);
}

console.log("\n-------------------------------------\n");

let numbers3 = [12, 45, 7, 89, 34, 56, 23, 91, 5, 38];

let max = numbers3[0];
for (let i = 1; i < numbers3.length; i++) {
    if (numbers3[i] > max) {
        max = numbers3[i];
    }
}

// через Math:
// let max = Math.max(...numbers3);

console.log("Максимальне значення:", max);

console.log("\n-------------------------------------\n");

let numbers4 = [14, 45, 7, 88, 34, 56, 23, 90, 5, 38];

for (let i = 0; i < numbers4.length; i++) {
    if (numbers4[i] % 2 === 0) {
        console.log(numbers4[i]);
    }
}
