import "../styles/WeatherWidget.css";
import { useState, useEffect } from "react";
import { observer } from "mobx-react-lite";

import getWeatherIcon from "../utils/getWeatherIcon";
import windIcon from "../assets/weather-icons/wind.png";
import humidityIcon from "../assets/weather-icons/humidity.png";
import { useGeolocationStore } from "../stores";
import { translateWeatherStatus } from "../utils/translateWeatherStatus";

function WeatherDataLine({ icon, value, unit }) {
  return (
    <div className="weather-widget-data-line">
      <img src={icon} className="weather-small-icon" alt="Weather icon" />
      <div className="weather-widget-data-value">
        {unit ? (
          <>
            <span className="weather-bold-text">{value}</span>
            {unit}
          </>
        ) : (
          value
        )}
      </div>
    </div>
  );
}

const WeatherWidget = observer(() => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const store = useGeolocationStore();
  const { selectedLanguage, setError: setErrorStore } = store;

  // Убраны все запросы к API
  useEffect(() => {
    setLoading(false);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formattedTime = currentTime.toLocaleTimeString(
    selectedLanguage === "ru"
      ? "ru-RU"
      : selectedLanguage === "zh"
      ? "zh-ZH"
      : "en-GB",
    { hour: "2-digit", minute: "2-digit" }
  );
  const day = currentTime.getDate().toString().padStart(2, "0");
  const month = (currentTime.getMonth() + 1).toString().padStart(2, "0");
  const weekday = currentTime.toLocaleDateString(
    selectedLanguage === "ru"
      ? "ru-RU"
      : selectedLanguage === "zh"
      ? "zh-ZH"
      : "en-GB",
    { weekday: "long" }
  );
  const formattedDate = `${day}.${month}, ${weekday}`;

  const formatDayOfWeek = (daysToAdd) => {
    const date = new Date();
    date.setDate(date.getDate() + daysToAdd);
    const dayName = date.toLocaleDateString(
      selectedLanguage === "ru"
        ? "ru-RU"
        : selectedLanguage === "zh"
        ? "zh-ZH"
        : "en-US",
      { weekday: "short" }
    );
    // Capitalize first letter
    return dayName.charAt(0).toUpperCase() + dayName.slice(1);
  };

  if (loading) {
    return (
      <div className="weather-widget">
        {selectedLanguage === "ru"
          ? "Загрузка погоды..."
          : selectedLanguage === "zh"
          ? "正在加载天气..."
          : "Loading weather..."}
      </div>
    );
  }
  if (error) {
    return (
      <div className="weather-widget">
        {selectedLanguage === "ru"
          ? `Ошибка: ${error}`
          : selectedLanguage === "zh"
          ? `错误: ${error}`
          : `Error: ${error}`}
      </div>
    );
  }

  return (
    <div className="weather-widget">
      <div className="weather-widget-time">{formattedTime}</div>
      <div className="weather-widget-date">{formattedDate}</div>
      <div className="weather-widget-line"></div>
      <div className="weather-widget-content">
        <div className="weather-widget-visual">
          <img
            className="weather-icon"
            src={getWeatherIcon(weather.today.status)}
            alt="Weather condition"
          />
          <div className="weather-widget-temp">
            {weather.today.temperature}°
          </div>
          <div className="weather-widget-temp-state">
            {translateWeatherStatus(weather.today.status, selectedLanguage)}
          </div>
        </div>
        <div className="weather-widget-data">
          <WeatherDataLine
            icon={getWeatherIcon(weather.tomorrow.status)}
            value={`${formatDayOfWeek(1)} ${weather.tomorrow.temperature}°`}
          />
          <WeatherDataLine
            icon={getWeatherIcon(weather.dayAfterTomorrow.status)}
            value={`${formatDayOfWeek(2)} ${
              weather.dayAfterTomorrow.temperature
            }°`}
          />
          <WeatherDataLine
            icon={getWeatherIcon(weather.dayAfterAfterTomorrow.status)}
            value={`${formatDayOfWeek(3)} ${
              weather.dayAfterAfterTomorrow.temperature
            }°`}
          />
          <div className="weather-widget-line"></div>
          <WeatherDataLine
            icon={humidityIcon}
            value={weather.today.precipitation}
            unit="%"
          />
          <WeatherDataLine
            icon={windIcon}
            value={
              selectedLanguage === "en"
                ? (weather.today.windSpeed * 2.23694).toFixed(1)
                : weather.today.windSpeed
            }
            unit={
              selectedLanguage === "en"
                ? " mph"
                : selectedLanguage === "zh"
                ? " 米/秒"
                : " м/с"
            }
          />
        </div>
      </div>
    </div>
  );
});

export default WeatherWidget;
