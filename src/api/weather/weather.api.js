import axios from "axios";
import { getWeatherConfig } from "../apiConfig";

const config = getWeatherConfig();

const WEATHER_STATUS_MAP = {
  Rain: "дождливо",
  Clouds: "облачно",
  Clear: "солнечно",
  Thunderstorm: "гроза",
  Snow: "снег",
  Drizzle: "мелкий дождь",
  Fog: "туман",
};

export default {
  async getFormattedWeather(lat = 59.938784, lng = 30.314997) {
    try {
      const response = await axios.post(`${config.baseURL}/v1/weather`, {
        coordinates: { latitude: lat, longitude: lng },
      });

      return this._formatWeatherData(response.data);
    } catch (error) {
      console.error("Weather API error:", error);
      throw new Error("Не удалось получить данные о погоде");
    }
  },

  _formatWeatherData(data) {
    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1);
    const dayAfterTomorrow = new Date();
    dayAfterTomorrow.setDate(today.getDate() + 2);

    const dayAfterAfterTomorrow = new Date();
    dayAfterAfterTomorrow.setDate(today.getDate() + 3);

    const filteredForecast = data.forecast.filter((item) => {
      const date = new Date(item.date);
      return date.getHours() === 12;
    });

    const todayForecast = data.currentWeather || filteredForecast[0];
    const tomorrowForecast = filteredForecast.find(
      (item) => new Date(item.date).toDateString() === tomorrow.toDateString()
    );
    const dayAfterTomorrowForecast = filteredForecast.find(
      (item) =>
        new Date(item.date).toDateString() === dayAfterTomorrow.toDateString()
    );
    const dayAfterAfterTomorrowForecast = filteredForecast.find(
      (item) =>
        new Date(item.date).toDateString() ===
        dayAfterAfterTomorrow.toDateString()
    );

    return {
      today: {
        temperature: Math.round(todayForecast.temperatureCelsius),
        status:
          WEATHER_STATUS_MAP[todayForecast.description] ||
          todayForecast.description,
        precipitation: dayAfterTomorrowForecast.humidity,
        windSpeed: todayForecast.windSpeed,
      },
      tomorrow: {
        temperature: tomorrowForecast
          ? Math.round(
              (tomorrowForecast.minTemperatureCelsius +
                tomorrowForecast.maxTemperatureCelsius) /
                2
            )
          : "N/A",
        status: tomorrowForecast
          ? WEATHER_STATUS_MAP[tomorrowForecast.description] ||
            tomorrowForecast.description
          : "данные отсутствуют",
        precipitation: dayAfterTomorrowForecast.humidity,
        windSpeed: tomorrowForecast ? tomorrowForecast.windSpeed : "N/A",
      },
      dayAfterTomorrow: {
        temperature: dayAfterTomorrowForecast
          ? Math.round(
              (dayAfterTomorrowForecast.minTemperatureCelsius +
                dayAfterTomorrowForecast.maxTemperatureCelsius) /
                2
            )
          : "N/A",
        status: dayAfterTomorrowForecast
          ? WEATHER_STATUS_MAP[dayAfterTomorrowForecast.description] ||
            dayAfterTomorrowForecast.description
          : "данные отсутствуют",
        precipitation: dayAfterTomorrowForecast.humidity,
        windSpeed: dayAfterTomorrowForecast
          ? dayAfterTomorrowForecast.windSpeed
          : "N/A",
      },
      dayAfterAfterTomorrow: {
        temperature: dayAfterAfterTomorrowForecast
          ? Math.round(
              (dayAfterAfterTomorrowForecast.minTemperatureCelsius +
                dayAfterAfterTomorrowForecast.maxTemperatureCelsius) /
                2
            )
          : "N/A",
        status: dayAfterAfterTomorrowForecast
          ? WEATHER_STATUS_MAP[dayAfterAfterTomorrowForecast.description] ||
            dayAfterAfterTomorrowForecast.description
          : "данные отсутствуют",
        precipitation: dayAfterAfterTomorrowForecast.humidity,
        windSpeed: dayAfterAfterTomorrowForecast
          ? dayAfterAfterTomorrowForecast.windSpeed
          : "N/A",
      },
    };
  },
};
