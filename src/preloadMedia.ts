import { getApiConfig } from "./api/apiConfig";

/**
 * Упрощенная функция предзагрузки медиа
 * Просто выполняет GET запрос для каждого медиа, чтобы браузер закешировал ресурс
 * @param mediaArray Массив объектов медиа с полями id и media_type
 * @returns Promise с результатами загрузки
 */
export default async function preloadMedia(mediaArray) {
  // Создаем массив промисов для параллельной загрузки
  const preloadPromises = mediaArray.map((mediaItem) => {
    const { id } = mediaItem;
    const config = getApiConfig();
    const url = `${config.baseURL}/media/${id}/download`;
    // Просто выполняем GET запрос, чтобы браузер закешировал ресурс
    return fetch(url, { method: "GET" })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        // Возвращаем базовую информацию о медиа
        return {
          id,
          url,
          loaded: true,
        };
      })
      .catch((error) => {
        console.error(`Ошибка загрузки медиа с id ${id}:`, error);
        return {
          id,
          url,
          loaded: false,
          error: error.message,
        };
      });
  });

  // Ждем завершения всех запросов
  return Promise.all(preloadPromises);
}
