const cursor = document.createElement('div');
cursor.classList.add('custom-cursor');
document.body.appendChild(cursor);

let cursorX = 0;
let cursorY = 0;
let targetX = 0;
let targetY = 0;

document.addEventListener('mousemove', (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
});

const updateCursor = () => {
    const deltaX = targetX - cursorX;
    const deltaY = targetY - cursorY;

    cursorX += deltaX * 0.2;
    cursorY += deltaY * 0.2;

    cursor.style.left = `${cursorX}px`;
    cursor.style.top = `${cursorY}px`;

    requestAnimationFrame(updateCursor);
};

updateCursor();

document.addEventListener('mouseover', (e) => {
    if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON') {
        cursor.classList.add('hovered');
        cursor.style.backgroundColor = '#' + Math.floor(Math.random()*16777215).toString(16);
        cursor.style.transform = 'scale(1.5)';
    }
});

document.addEventListener('mouseout', (e) => {
    if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON') {
        cursor.classList.remove('hovered');
        cursor.style.backgroundColor = '';
        cursor.style.transform = 'scale(1)';
    }
});

document.addEventListener('mousedown', () => {
    cursor.classList.add('clicked');
});

document.addEventListener('mouseup', () => {
    cursor.classList.remove('clicked');
});