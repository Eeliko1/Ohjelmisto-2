const numbers = [];

let input;
while (input !== 0) {
    input = Number(prompt("Give a number (0 stops):"));
    if (input !== 0) {
        numbers.push(input);
    }
}

numbers.sort((a, b) => a - b);

numbers.reverse();

console.log("Numbers from largest to smallest:");
for (const num of numbers) {
    console.log(num);
}