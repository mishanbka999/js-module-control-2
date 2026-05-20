/*
    Завдання 3
    Async/Await та Fetch API
*/

async function fetchUserPosts(userId) {

    try {

        // Запит користувача
        const userResponse =
            await fetch(
                `https://jsonplaceholder.typicode.com/users/${userId}`
            );

        // Перевірка відповіді
        if (!userResponse.ok) {

            throw new Error(
                "User error"
            );
        }

        // Перетворення у JSON
        const user =
            await userResponse.json();

        // Запит постів користувача
        const postsResponse =
            await fetch(
                `https://jsonplaceholder.typicode.com/posts?userId=${userId}`
            );

        // Перевірка відповіді
        if (!postsResponse.ok) {

            throw new Error(
                "Posts error"
            );
        }

        // Перетворення у JSON
        const posts =
            await postsResponse.json();

        // Повернення результату
        return {

            name: user.name,

            email: user.email,

            postsCount: posts.length
        };

    } catch (error) {

        // Обробка помилки
        return {

            error:
                "Не вдалося завантажити дані"
        };
    }
}

// Виклик функції
fetchUserPosts(1)
    .then(result => {

        console.log(result);
    });