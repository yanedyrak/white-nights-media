import { makeAutoObservable, runInAction } from "mobx";
import {
  getContext,
  getWeather,
  getRouteSights,
  getRouteStations,
  getMedia,
  getRoute,
  getCarrier,
  getCity,
  getSightArticlesIds,
  getArticle,
  getArticleMedia,
  getContextStations,
} from "./api";
import {
  GetContextResponse,
  GetWeatherResponse,
  GetRouteSightsResponse,
  GetRouteStationsResponse,
  GetMediaResponse,
  GetRouteResponse,
  GetCarrierResponse,
  GetCityResponse,
  GetSightArticleResponse,
} from "./types";
import preloadMedia from "../../preloadMedia";

class ApiStore {
  isLoading = true;
  loadingStatus: string | null = null;
  loadingProgress: { current: number; total: number } | null = null;

  constructor() {
    makeAutoObservable(this);
  }

  stationIds: string[] | null = null;
  context: GetContextResponse | null = null;
  weather: GetWeatherResponse | null = null;

  routeSights: GetRouteSightsResponse | null = null;
  routeSightsEn: GetRouteSightsResponse | null = null;
  routeSightsZh: GetRouteSightsResponse | null = null;

  routeStations: GetRouteStationsResponse | null = null;
  routeStationsEn: GetRouteStationsResponse | null = null;
  routeStationsZh: GetRouteStationsResponse | null = null;

  sightArticles: Map<string, GetSightArticleResponse> = new Map();
  sightArticlesEn: Map<string, GetSightArticleResponse> = new Map();
  sightArticlesZh: Map<string, GetSightArticleResponse> = new Map();

  sightArticlesIds: Map<number, number[]> = new Map();

  media: GetMediaResponse[] | null = null;
  route: GetRouteResponse | null = null;
  carrier: GetCarrierResponse | null = null;
  city: GetCityResponse | null = null;

  getContext = async () => {
    const context = await getContext();

    runInAction(() => {
      this.context = context;
    });
  };

  getStationIds = async () => {
    const stationIds = await getContextStations();

    runInAction(() => {
      this.stationIds = stationIds.stationId;
    });
  };

  getWeather = async () => {
    this.weather = await getWeather(
      this.context!.currentCoordinates.latitude,
      this.context!.currentCoordinates.longitude
    );
  };

  getRoute = async () => {
    this.route = await getRoute(this.context!.routeId!);
  };

  getCarrier = async () => {
    this.carrier = await getCarrier(this.route!.carrier_id!);
  };

  getCity = async () => {
    this.city = await getCity(this.carrier!.city_id!);
  };

  getRouteSights = async () => {
    this.routeSights = await getRouteSights(this.context!.routeId!);
    this.routeSightsEn = await getRouteSights(this.context!.routeId!, "en");
    this.routeSightsZh = await getRouteSights(this.context!.routeId!, "zh");
  };

  getRouteStations = async () => {
    this.routeStations = await getRouteStations(this.context!.routeId!);
    this.routeStationsEn = await getRouteStations(this.context!.routeId!, "en");
    this.routeStationsZh = await getRouteStations(this.context!.routeId!, "zh");
  };

  private getArticle = async (articleId: number, lang: string) => {
    const article = await getArticle(articleId, lang);

    const isArticleExists = this.sightArticles.has(
      articleId.toString() + "_" + "ru"
    );

    let media: GetMediaResponse;
    if (isArticleExists) {
      const ruArticle = this.sightArticles.get(
        articleId.toString() + "_" + "ru"
      );
      media = ruArticle?.media!;
    } else {
      media = await getArticleMedia(articleId);
    }

    runInAction(() => {
      if (lang === "ru") {
        this.sightArticles.set(articleId.toString() + "_" + "ru", {
          id: articleId,
          heading: article.heading,
          body: article.body,
          media: media,
        });
      } else if (lang === "en") {
        this.sightArticlesEn.set(articleId.toString() + "_" + "en", {
          id: articleId,
          heading: article.heading,
          body: article.body,
          media: media,
        });
      } else if (lang === "zh") {
        this.sightArticlesZh.set(articleId.toString() + "_" + "zh", {
          id: articleId,
          heading: article.heading,
          body: article.body,
          media: media,
        });
      }
    });
  };

  private getSightArticles = async (sightId: number) => {
    const leftArticle = this.routeSights?.find(
      (sight) => sight.id === sightId
    )?.left_article;

    const rightArticles = await getSightArticlesIds(sightId);

    runInAction(() => {
      this.sightArticlesIds.set(sightId, rightArticles);
    });

    if (leftArticle) {
      this.setLoadingStatus(`Загрузка статьи ${leftArticle} (ru)...`);
      await this.getArticle(leftArticle, "ru");

      this.setLoadingStatus(`Загрузка статьи ${leftArticle} (en)...`);
      await this.getArticle(leftArticle, "en");

      this.setLoadingStatus(`Загрузка статьи ${leftArticle} (zh)...`);
      await this.getArticle(leftArticle, "zh");
    }

    for (const article of rightArticles) {
      this.setLoadingStatus(`Загрузка статьи ${article} (ru)...`);
      await this.getArticle(article, "ru");

      this.setLoadingStatus(`Загрузка статьи ${article} (en)...`);
      await this.getArticle(article, "en");

      this.setLoadingStatus(`Загрузка статьи ${article} (zh)...`);
      await this.getArticle(article, "zh");
    }
  };

  getMedia = async () => {
    const media = await getMedia();
    const totalMedia = media.length;
    let currentMedia = 0;

    for (const item of media) {
      currentMedia++;
      this.setLoadingStatus(`Загрузка медиа ID: ${item.id}...`);
      this.setLoadingProgress(currentMedia, totalMedia);
      try {
        await preloadMedia([{ id: item.id }]);
      } catch (error) {
        console.warn(`Failed to preload media for item ${item.id}:`, error);
      }
    }

    runInAction(() => {
      this.media = media;
    });
  };

  getAllSightArticles = async () => {
    const totalSights = this.routeSights!.length;
    let currentSight = 0;

    for (const sight of this.routeSights!) {
      currentSight++;
      this.setLoadingStatus(
        `Загрузка статей для достопримечательности ${currentSight}/${totalSights}...`
      );
      this.setLoadingProgress(currentSight, totalSights);
      await this.getSightArticles(sight.id);
    }
  };

  setIsLoading = (isLoading: boolean) => {
    this.isLoading = isLoading;
    if (!isLoading) {
      this.loadingStatus = null;
      this.loadingProgress = null;
    }
  };

  setLoadingStatus = (status: string | null) => {
    this.loadingStatus = status;
  };

  setLoadingProgress = (current: number, total: number) => {
    this.loadingProgress = { current, total };
  };
}

export const apiStore = new ApiStore();
