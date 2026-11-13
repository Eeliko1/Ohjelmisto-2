const someElement = document.querySelector('#target');

const li1 = document.createElement('li');
li1.innerText = 'First item';
someElement.appendChild(li1);

const li2 = document.createElement('li');
li2.innerText = 'Second item';
li2.classList.add('my-item');
someElement.appendChild(li2);

const li3 = document.createElement('li');
li3.innerText = 'Third item';
someElement.appendChild(li3);