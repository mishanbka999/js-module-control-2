/*
    Завдання 1
    Аналіз оцінок студентів
*/

function analyzeScores(students) {

    // Перевірка чи це масив
    if (!Array.isArray(students)) {

        return {
            passed: [],
            failed: [],
            average: 0,
            best: null
        };
    }

    // Студенти які склали
    const passed = students
        .filter(student => student.score >= 60)
        .map(student => student.name);

    // Студенти які не склали
    const failed = students
        .filter(student => student.score < 60)
        .map(student => student.name);

    // Обчислення середнього балу
    const average =
        students.length > 0
            ? students.reduce(
                (sum, student) =>
                    sum + student.score,
                0
            ) / students.length
            : 0;

    // Пошук найкращого студента
    const bestStudent =
        students.reduce(
            (best, current) =>
                current.score > best.score
                    ? current
                    : best,
            students[0]
        );

    // Повернення результату
    return {
        passed,
        failed,
        average,
        best: bestStudent.name
    };
}

// Тестові дані
const students = [
    { name: "Іван", score: 85 },
    { name: "Марія", score: 42 },
    { name: "Олег", score: 93 },
    { name: "Анна", score: 55 }
];

// Виведення результату
console.log(
    analyzeScores(students)
);