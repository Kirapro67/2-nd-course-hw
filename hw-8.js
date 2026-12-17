const title1 = document.querySelector('#title1');
const btn1 = document.querySelector('#btn1');

btn1.addEventListener('click', () => {
    if (title1.style.display === 'none') {
        title1.style.display = '';
        btn1.textContent = 'Скрыть';
    } else {
        title1.style.display = 'none';
        btn1.textContent = 'Показать';
    }
});

const text2 = document.querySelector('#text2');
const btn2 = document.querySelector('#btn2');

btn2.addEventListener('click', () => {
    text2.style.color = 'blue';
});

const title3 = document.querySelector('#title3');
const btn3 = document.querySelector('#btn3');

btn3.addEventListener('click', () => {
    title3.textContent = 'Привет, мир!';
});

const descriptions = document.querySelectorAll('.description');
descriptions.forEach(item => {
    item.textContent = 'Измененный текст';
});

const descriptionsFive = document.querySelectorAll('.description-five');
descriptionsFive.forEach(item => {
    item.textContent = 'Новый текст';
});

const btn6 = document.querySelector('#btn6');

btn6.addEventListener('click', () => {
    const newP = document.createElement('p');
    newP.textContent = 'Новый абзац';
    document.body.appendChild(newP);
});

const btn7 = document.querySelector('#btn7');

btn7.addEventListener('click', () => {
    const first = document.querySelector('.description-seven');
    if (first) {
        first.remove();
    }
});