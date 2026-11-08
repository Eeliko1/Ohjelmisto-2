let participantCount = prompt("How many participants?");
participantCount = Number(participantCount);

const participants = [];

for (let i = 0; i < participantCount; i++) {
    let name = prompt(`Give participant's ${i + 1} name:`);
    participants.push(name);
}

participants.sort();

const olElement = document.getElementById("target");

for (const participant of participants) {
    const li = document.createElement("li");
    li.textContent = participant;
    olElement.appendChild(li);
}