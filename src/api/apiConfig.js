// Base URL for all services
const baseURL = `http://${import.meta.env.VITE_API_URL || "localhost"}`;

const config = {
  api: {
    baseURL: baseURL + ":8080",
    endpoints: {
      allData: "/routes",
    },
    timeout: 15000,
  },

  geo: {
    baseURL: baseURL + ":6001",
    endpoints: {
      allData: "/geocode",
    },
    timeout: 10000,
  },

  weather: {
    baseURL: baseURL + ":6002",
    endpoints: {
      allData: "/v1/weather",
    },
    timeout: 10000,
  },

  common: {
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    withCredentials: true,
  },
};

export const getApiConfig = () => ({ ...config.api, ...config.common });
export const getGeoConfig = () => ({ ...config.geo, ...config.common });
export const getWeatherConfig = () => ({ ...config.weather, ...config.common });

export default config;
