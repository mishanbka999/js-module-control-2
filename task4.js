/*
    Завдання 4
    Класи та ООП
*/

// Клас Book
class Book {

    constructor(
        title,
        author,
        year
    ) {

        this.title = title;

        this.author = author;

        this.year = year;
    }

    // Інформація про книгу
    info() {

        return `${this.title} — ${this.author} (${this.year})`;
    }
}

// Клас EBook наслідує Book
class EBook extends Book {

    constructor(
        title,
        author,
        year,
        fileSize
    ) {

        // Виклик конструктора Book
        super(
            title,
            author,
            year
        );

        this.fileSize =
            fileSize;
    }

    // Перевизначений метод
    info() {

        return `${super.info()}, ${this.fileSize} MB`;
    }
}

// Клас Library
class Library {

    constructor() {

        // Масив книг
        this.books = [];
    }

    // Додавання книги
    addBook(book) {

        this.books.push(book);
    }

    // Пошук за автором
    findByAuthor(author) {

        return this.books.filter(
            book =>
                book.author === author
        );
    }

    // Отримання найновішої книги
    getNewest() {

        return this.books.reduce(
            (newest, current) =>
                current.year > newest.year
                    ? current
                    : newest
        );
    }
}

// Створення бібліотеки
const lib =
    new Library();

// Додавання книг
lib.addBook(
    new Book(
        "Кобзар",
        "Шевченко",
        1840
    )
);

lib.addBook(
    new EBook(
        "JS Guide",
        "MDN",
        2024,
        15
    )
);

lib.addBook(
    new Book(
        "Тіні забутих предків",
        "Коцюбинський",
        1911
    )
);

// Перевірка роботи
console.log(
    lib.findByAuthor(
        "Шевченко"
    )
);

console.log(
    lib.getNewest().info()
);