import axios from "axios";
import {
  GetContextResponse,
  GetRouteSightsResponse,
  GetRouteStationsResponse,
  GetMediaResponse,
  GetWeatherResponse,
  GetRouteResponse,
  GetCarrierResponse,
  GetCityResponse,
  GetSightArticleResponse,
  GetArticleResponse,
  GetContextStationsResponse,
} from "./types";
import { getApiConfig, getGeoConfig, getWeatherConfig } from "../apiConfig";

export const getContext = async (): Promise<GetContextResponse> => {
  const config = getGeoConfig();
  const response = await axios.get(
    `${config.baseURL}/v1/geolocation/context`
  );

  return response.data;
};

export const getContextStations =
  async (): Promise<GetContextStationsResponse> => {
    const config = getGeoConfig();
    const response = await axios.get(
      `${config.baseURL}/v1/geolocation/stations`
    );

    return response.data;
  };

export const getWeather = async (
  lat: number,
  lng: number
): Promise<GetWeatherResponse> => {
  const config = getWeatherConfig();
  const response = await axios.post(
    `${config.baseURL}/v1/weather`,
    {
      coordinates: { latitude: lat, longitude: lng },
    }
  );

  return response.data;
};

export const getRoute = async (routeId: string): Promise<GetRouteResponse> => {
  const config = getApiConfig();
  const response = await axios.get(
    `${config.baseURL}/route/${routeId}`
  );

  return response.data;
};

export const getCarrier = async (
  carrierId: number
): Promise<GetCarrierResponse> => {
  const config = getApiConfig();
  const response = await axios.get(
    `${config.baseURL}/carrier/${carrierId}`
  );

  return response.data;
};

export const getCity = async (cityId: number): Promise<GetCityResponse> => {
  const config = getApiConfig();
  const response = await axios.get(
    `${config.baseURL}/city/${cityId}`
  );

  return response.data;
};

export const getRouteSights = async (
  routeId: string,
  lang: string = "ru"
): Promise<GetRouteSightsResponse> => {
  const config = getApiConfig();
  const response = await axios.get(
    `${config.baseURL}/route/${routeId}/sight?lang=${lang}`
  );

  return response.data;
};

export const getRouteStations = async (
  routeId: string,
  lang: string = "ru"
): Promise<GetRouteStationsResponse> => {
  const config = getApiConfig();
  const response = await axios.get(
    `${config.baseURL}/route/${routeId}/station?lang=${lang}`
  );

  return response.data;
};

export const getArticleMedia = async (
  articleId: number
): Promise<GetMediaResponse> => {
  const config = getApiConfig();
  const response = await axios.get(
    `${config.baseURL}/article/${articleId}/media`
  );

  return response.data;
};

export const getMedia = async (): Promise<GetMediaResponse[]> => {
  const config = getApiConfig();
  const response = await axios.get(`${config.baseURL}/media`);

  return response.data;
};

export const getArticle = async (
  articleId: number,
  lang: string = "ru"
): Promise<GetArticleResponse> => {
  const config = getApiConfig();
  const response = await axios.get(
    `${config.baseURL}/article/${articleId}?lang=${lang}`
  );

  return response.data;
};
export const getSightArticlesIds = async (
  sightId: number
): Promise<number[]> => {
  const config = getApiConfig();
  const response = await axios.get(
    `${config.baseURL}/sight/${sightId}/article`
  );

  const articles = response.data;
  const articlesIds = articles.map(
    (article: GetSightArticleResponse) => article.id
  );

  return articlesIds;
};
