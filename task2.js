/*
    Завдання 2
    Counter через closure
*/

function createCounter(initial = 0) {

    // Приватна змінна
    let count = initial;

    return {

        // Збільшення значення
        increment() {

            count++;

            return count;
        },

        // Зменшення значення
        decrement() {

            count--;

            return count;
        },

        // Отримання значення
        getValue() {

            return count;
        },

        // Скидання значення
        reset() {

            count = initial;

            return count;
        }
    };
}

// Створення counter
const counter =
    createCounter(10);

// Перевірка роботи
console.log(
    counter.increment()
);

console.log(
    counter.increment()
);

console.log(
    counter.decrement()
);

console.log(
    counter.getValue()
);

console.log(
    counter.reset()
);