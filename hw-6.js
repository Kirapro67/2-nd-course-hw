function startGuessGame() {
    const randomNumber = Math.floor(Math.random() * 100) + 1;
    let userGuess;

    while (userGuess !== randomNumber) {
        const input = prompt("Угадай число от 1 до 100");

        if (input === null) {
            alert("Игра прервана");
            return;
        }

        const trimmed = input.trim();

        if (trimmed === '' || isNaN(Number(trimmed))) {
            alert("Пожалуйста, введите число от 1 до 100");
            continue;
        }

        userGuess = Number(trimmed);

        if (userGuess < 1 || userGuess > 100) {
            alert("Число должно быть от 1 до 100");
            continue;
        }

        if (userGuess === randomNumber) {
            alert("Вы угадали!");
        } else if (userGuess > randomNumber) {
            alert("Вы не угадали, загаданное число меньше");
        } else {
            alert("Вы не угадали, загаданное число больше");
        }
    }
}

function startMathGame() {
    const a = Math.floor(Math.random() * 10) + 1;
    const b = Math.floor(Math.random() * 10) + 1;
    const operationType = Math.floor(Math.random() * 4);

    let result;
    let question;

    if (operationType === 0) {
        question = `${a} + ${b}`;
        result = a + b;
    } else if (operationType === 1) {
        question = `${a} - ${b}`;
        result = a - b;
    } else if (operationType === 2) {
        question = `${a} * ${b}`;
        result = a * b;
    } else {
        question = `${a * b} / ${b}`;
        result = a;
    }

    const input = prompt(`Решите задачу: ${question}`);

    if (input === null) {
        alert("Игра прервана");
        return;
    }

    const trimmed = input.trim();

    if (trimmed === '' || isNaN(Number(trimmed))) {
        alert("Пожалуйста, введите число");
        return;
    }

    const userAnswer = Number(trimmed);

    if (userAnswer === result) {
        alert("Правильно! Молодец!");
    } else {
        alert("Ошибка! Правильный ответ: " + result);
    }
}

function startReverseGame() {
    const text = prompt("Введите текст, который нужно перевернуть");

    if (text === null) {
        alert("Игра прервана");
        return;
    }

    if (text.trim() === '') {
        alert("Пожалуйста, введите текст");
        return;
    }

    const reversedText = text.split('').reverse().join('');
    alert(reversedText);
}

console.log('js'.toUpperCase());

function filterStrings(arr, startStr) {
    return arr.filter(item => item.toLowerCase().startsWith(startStr.toLowerCase()));
}
console.log(filterStrings(['Москва', 'Магадан', 'Питер', 'малина'], 'ма')); 

const num = 32.58884;
console.log(Math.floor(num)); 
console.log(Math.ceil(num));  
console.log(Math.round(num)); 

console.log(Math.min(52, 53, 49, 77, 21, 32)); 
console.log(Math.max(52, 53, 49, 77, 21, 32)); 

function printRandomNum() {
    console.log(Math.floor(Math.random() * 10) + 1);
}
printRandomNum();

function getRandomArray(n) {
    const arr = [];
    const length = Math.floor(n / 2);
    for (let i = 0; i < length; i++) {
        arr.push(Math.floor(Math.random() * (n + 1)));
    }
    return arr;
}
console.log(getRandomArray(10));

function getRandomInRange(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
console.log(getRandomInRange(5, 15));

console.log(new Date());

const currentDate = new Date();
currentDate.setDate(currentDate.getDate() + 73);
console.log(currentDate);

function formatDate(date) {
    const days = ["Воскресенье", "Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота"];
    const months = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];

    const d = date.getDate();
    const m = months[date.getMonth()];
    const y = date.getFullYear();
    const w = days[date.getDay()];
    
    const hh = String(date.getHours()).padStart(2, '0');
    const mm = String(date.getMinutes()).padStart(2, '0');
    const ss = String(date.getSeconds()).padStart(2, '0');

    return `Дата: ${d} ${m} ${y} — это ${w}.\nВремя: ${hh}:${mm}:${ss}`;
}
console.log(formatDate(new Date()));
function startRPSGame() {
    const choices = ["камень", "ножницы", "бумага"];
    const aliases = {
        "камень": "камень",
        "ножницы": "ножницы",
        "бумага": "бумага",
        "rock": "камень",
        "scissors": "ножницы",
        "paper": "бумага"
    };

    const input = prompt("Выберите: камень, ножницы или бумага");

    if (input === null) {
        alert("Игра прервана");
        return;
    }

    const userChoice = aliases[input.trim().toLowerCase()];

    if (!userChoice) {
        alert("Некорректный выбор. Введите: камень, ножницы или бумага.");
        return;
    }

    const computerChoice = choices[Math.floor(Math.random() * choices.length)];

    let result;
    if (userChoice === computerChoice) {
        result = "Ничья!";
    } else if (
        (userChoice === "камень" && computerChoice === "ножницы") ||
        (userChoice === "ножницы" && computerChoice === "бумага") ||
        (userChoice === "бумага" && computerChoice === "камень")
    ) {
        result = "Вы победили!";
    } else {
        result = "Компьютер победил!";
    }

    alert(
        `Ваш выбор: ${userChoice}\n` +
        `Выбор компьютера: ${computerChoice}\n` +
        `Результат: ${result}`
    );
}

function startQuiz() {
    const quiz = [
        {
            question: "Какой цвет небо?",
            options: ["1. Красный", "2. Синий", "3. Зеленый"],
            correctAnswer: 2
        },
        {
            question: "Сколько дней в неделе?",
            options: ["1. Шесть", "2. Семь", "3. Восемь"],
            correctAnswer: 2
        },
        {
            question: "Сколько у человека пальцев на одной руке?",
            options: ["1. Четыре", "2. Пять", "3. Шесть"],
            correctAnswer: 2
        }
    ];

    let correctCount = 0;

    for (let i = 0; i < quiz.length; i++) {
        const questionText = quiz[i].question + '\n' + quiz[i].options.join('\n');
        const userAnswer = Number(prompt(questionText));

        if (userAnswer === quiz[i].correctAnswer) {
            correctCount++;
        }
    }

    alert(`Количество правильных ответов: ${correctCount}`);
}

function startColorGame() {
    const randomColor = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');

    document.body.style.backgroundColor = randomColor;
    document.documentElement.style.backgroundColor = randomColor;

    document.querySelectorAll('.welcom, .games, .mini-games, .footer').forEach(section => {
        section.style.backgroundColor = randomColor;
    });

    const card = document.querySelector('#game-6 .mini-games__card-content');
    if (card) {
        card.style.backgroundColor = randomColor;
    }

    alert('Новый цвет фона: ' + randomColor);
}