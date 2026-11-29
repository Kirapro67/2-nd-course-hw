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

const people = [
    { name: 'Глеб', age: 29 },
    { name: 'Анна', age: 17 },
    { name: 'Олег', age: 7 },
    { name: 'Оксана', age: 47 }
];

console.log(people.sort((a, b) => a.age - b.age));

function isPositive(number) {
    return number > 0;
}

function isMale(person) {
    return person.gender === 'male';
}

function filter(arr, ruleFunction) {
    const output = [];
    for (let i = 0; i < arr.length; i++) {
        if (ruleFunction(arr[i])) {
            output.push(arr[i]);
        }
    }
    return output;
}

console.log(filter([3, -4, 1, 9], isPositive));

const peopleGender = [
    { name: 'Глеб', gender: 'male' },
    { name: 'Анна', gender: 'female' },
    { name: 'Олег', gender: 'male' },
    { name: 'Оксана', gender: 'female' }
];

console.log(filter(peopleGender, isMale));

let elapsed = 0;
const dateTimerId = setInterval(() => {
    elapsed += 3;
    console.log(new Date().toLocaleString('ru-RU'));

    if (elapsed >= 30) {
        clearInterval(dateTimerId);
        console.log('30 секунд прошло');
    }
}, 3000);

function delayForSecond(callback) {
    setTimeout(callback, 1000);
}

delayForSecond(function () {
    console.log('Привет, Глеб!');
});

(() => {
    function delayForSecond(cb) {
        setTimeout(() => {
            console.log('Прошла одна секунда');
            if (cb) cb();
        }, 1000);
    }

    function sayHi(name) {
        console.log(`Привет, ${name}!`);
    }

    delayForSecond(() => sayHi('Глеб'));
})();