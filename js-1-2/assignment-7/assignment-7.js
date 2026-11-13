const dice = Number(prompt('Enter the number of dice rolls:'));

let sum = 0;

for (let i = 0; i < dice; i++) {
    const roll = Math.floor(Math.random() * 6) + 1;
    sum += roll;
}

console.log(`Sum of the dice rolls: ${sum}`);

const someElement = document.getElementById('target');
if (someElement) {
    someElement.innerText = `Sum of ${dice} dice rolls: ${sum}`;
}