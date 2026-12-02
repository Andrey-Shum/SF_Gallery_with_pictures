
const galleryForm = document.querySelector(".gallery__form");
const galleryButton = document.querySelector(".gallery__button");
const galleryImages = document.querySelector(".gallery__images");
const galleryLoader = document.querySelector(".gallery__loader");
const galleryError = document.querySelector(".gallery__error");

// Функция загрузки фотографий
async function loadImages() {
    try {
        galleryLoader.hidden = false;
        galleryError.textContent = "";
        galleryImages.innerHTML = "";
        galleryButton.disabled = true;

        // Отправка запроса к API
        const response = await fetch(
            "https://dog.ceo/api/breeds/image/random/20"
        );

        // Проверка успешности ответа
        if (!response.ok) {
            throw new Error("Не удалось получить фотографии");
        }

        // Получаем данные в формате JSON
        const data = await response.json();

        // Проверка полученныех данных
        if (data.status !== "success") {
            throw new Error("Сервер не смог загрузить фотографии");
        }

        // Добавление фотографий на страницу
        data.message.forEach((imageUrl) => {
            const image = document.createElement("img");

            image.src = imageUrl;
            image.alt = "Фотография собаки";
            image.classList.add("gallery__image");

            galleryImages.append(image);
        });

    } catch (error) {
        galleryError.textContent =
            "Ошибка загрузки фотографий: " + error.message;

        console.error(error);

    } finally {
        // Скрыть загрузку
        galleryLoader.hidden = true;
        galleryButton.disabled = false;
    }
}

// Отправка формы
galleryForm.addEventListener("submit", (event) => {
    event.preventDefault();

    loadImages();
});
