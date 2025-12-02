import axios from "axios";
import { getApiConfig } from "../apiConfig";

const config = getApiConfig();

const ContentAPI = {
  async getStartStation(startStopId, lang = "ru") {
    if (!startStopId) {
      console.warn("startStopId не указан.");
      return null;
    }

    try {
      const response = await axios.get(
        `${config.baseURL}/station/${startStopId}?lang=${lang}`
      );
      return response.data;
    } catch (error) {
      console.error("Ошибка при запросе:", error.message);
      throw error;
    }
  },

  async getEndStation(endStopId, lang = "ru") {
    if (!endStopId) {
      console.warn("endStopId не указан.");
      return null;
    }

    try {
      const response = await axios.get(
        `${config.baseURL}/station/${endStopId}?lang=${lang}`
      );
      return response.data;
    } catch (error) {
      console.error("Ошибка при запросе:", error.message);
      throw error;
    }
  },

  async getListOfStations(id, lang = "ru") {
    try {
      const responce = await axios.get(
        `${config.baseURL}/route/${id}/station?lang=${lang}`
      );

      return responce.data;
    } catch (error) {
      console.error("Ошибка при запросе:", error.message);
      throw error;
    }
  },

  async getRoutePath(id, lang = "ru") {
    try {
      const responce = await axios.get(`${config.baseURL}/route/${id}?lang=${lang}`);
      return responce.data;
    } catch (error) {
      console.error("Ошибка при запросе:", error.message);
      throw error;
    }
  },

  async getRouteSights(id, lang = "ru") {
    try {
      const responce = await axios.get(
        `${config.baseURL}/route/${id}/sight?lang=${lang}`
      );
      return responce.data;
    } catch (error) {
      console.error("Ошибка при запросе:", error.message);
      throw error;
    }
  },

  async getSightData(id, lang = "ru") {
    try {
      const responce = await axios.get(`${config.baseURL}/sight/${id}?lang=${lang}`);
      return responce.data;
    } catch (error) {
      console.error("Ошибка при запросе:", error.message);
      throw error;
    }
  },

  async getSightArticle(id, lang = "ru") {
    try {
      const responce = await axios.get(
        `${config.baseURL}/sight/${id}/article?lang=${lang}`
      );
      return responce.data;
    } catch (error) {
      console.error("Ошибка при запросе:", error.message);
      throw error;
    }
  },

  async getMedia(id, lang = "ru") {
    try {
      const responce = await axios.get(
        `${config.baseURL}/article/${id}/media?lang=${lang}`
      );
      return {
        path: `${config.baseURL}/media/${responce.data[0].id}/download`,
        type: responce.data[0].media_type,
      };
    } catch (error) {
      console.error("Ошибка в получении медиа:", error.message);
      throw error;
    }
  },

  async getMediaPreview(id, lang = "ru") {
    try {
      const responce = await axios.get(
        `${config.baseURL}/media/${id}?lang=${lang}`
      );
      return {
        path: `${config.baseURL}/media/${id}/download`,
        type: responce.data.media_type,
      };
    } catch (error) {
      console.error("Ошибка в получении медиа-превью:", error.message);
      throw error;
    }
  },

  async getCarrierAndCrestByRoute(id, lang = "ru") {
    try {
      const responce = await axios.get(`${config.baseURL}/route/${id}?lang=${lang}`);
      const carrier = await axios.get(
        `${config.baseURL}/carrier/${responce.data.carrier_id}?lang=${lang}`
      );
      const creast = await axios.get(
        `${config.baseURL}/city/${carrier.data.city_id}?lang=${lang}`
      );
      return {
        carrierPath: `${config.baseURL}/media/${carrier.data.logo}/download`,
        creastPath: `${config.baseURL}/media/${creast.data.arms}/download`,
      };
    } catch (error) {
      console.error("Ошибка в получении герба:", error.message);
      throw error;
    }
  },

  async getLeftArticle(id, lang = "ru") {
    try {
      const responce = await axios.get(`${config.baseURL}/sight/${id}?lang=${lang}`);
      const leftArticle = await axios.get(
        `${config.baseURL}/article/${responce.data.left_article}?lang=${lang}`
      );
      const leftArticleMedia = await axios.get(
        `${config.baseURL}/article/${leftArticle.data.id}/media?lang=${lang}`
      );
      if (leftArticleMedia.data.length == 0) {
        return {
          mediaPath: null,
          mediaType: null,
          title: leftArticle.data.heading,
          text: leftArticle.data.body,
          address: responce.data.address,
        };
      }
      return {
        mediaPath: `${config.baseURL}/media/${leftArticleMedia.data[0].id}/download`,
        mediaType: leftArticleMedia.data[0].media_type,
        title: leftArticle.data.heading,
        text: leftArticle.data.body,
        address: responce.data.address,
      };
    } catch (error) {
      console.error(
        "Ошибка в получении информации для левого виджета:",
        error.message
      );
      throw error;
    }
  },

  async getListOfTransfer(routeId, stationId, lang = "ru") {
    try {
      const response = await axios.get(
        `${config.baseURL}/route/${routeId}/station?lang=${lang}`
      );
      const stationData = response.data.find((s) => s.id == stationId);
      if (!stationData || !stationData.transfers) {
        return "no data";
      }

      const result = {
        tram: [],
        trolleybus: [],
        bus: [],
        train: [],
        metro_red: [],
        metro_green: [],
        metro_blue: [],
        metro_purple: [],
        metro_orange: [],
      };
      for (const type in stationData.transfers) {
        if (
          Object.hasOwnProperty.call(stationData.transfers, type) &&
          result[type] !== undefined
        ) {
          result[type] = stationData.transfers[type];
        }
      }
      return result;
    } catch (error) {
      console.error(
        "Ошибка в получении информации о пересадках:",
        error.message
      );
      throw error;
    }
  },

  getMediaPath(path) {
    return `${config.baseURL}/media/${path}/download`;
  },
};

export default ContentAPI;
