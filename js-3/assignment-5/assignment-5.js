const numbers = [];

let unique = true;

while (unique) {
    let input = prompt("Enter a number:");
    
    if (input === null) {
        break;
    }

    const num = Number(input);

    if (numbers.includes(num)) {
        alert("The number has already been given!");
        unique = false;
    } else {
        numbers.push(num);
    }
}

numbers.sort((a, b) => a - b);

console.log("Given numbers in ascending order:");
for (const num of numbers) {
    console.log(num);
}