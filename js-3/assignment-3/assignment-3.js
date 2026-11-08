const dogs = [];

for (let i = 0; i < 6; i++) {
    let dogName = prompt(`Give the dog's ${i + 1} name (6):`);
    dogs.push(dogName);
}

dogs.sort();

dogs.reverse();

const ulElement = document.getElementById("target");

for (const dog of dogs) {
    const li = document.createElement("li");
    li.textContent = dog;
    ulElement.appendChild(li);
}