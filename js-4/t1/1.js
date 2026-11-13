const someElement = document.querySelector('#target');

someElement.innerHTML = `
    <li>First item</li>
    <li>Second item</li>
    <li>Third item</li>
`;

someElement.classList.add('my-list');