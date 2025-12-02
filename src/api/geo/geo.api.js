import axios from "axios";
import { getGeoConfig } from "../apiConfig";

const config = getGeoConfig();

export default {
  async GetContext() {
    try {
      const response = await axios.get(`${config.baseURL}/v1/geolocation/context`);
      return response.data;
    } catch (error) {
      console.error("Geoposition API error:", error);
      throw new Error("Не удалось получить данные о маршруте");
    }
  },
};
