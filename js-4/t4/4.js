'use strict';
const students = [
  {
    name: 'John',
    id: '2345768',
  },
  {
    name: 'Paul',
    id: '2134657',
  },
  {
    name: 'Jones',
    id: '5423679',
  },
];

const someElement = document.getElementById('target');

for (let i = 0; i < students.length; i++) {
    const student = students[i];

    const optionElement = document.createElement('option');

    optionElement.value = student.id;
    optionElement.innerText = student.name;

    someElement.appendChild(optionElement);
}
