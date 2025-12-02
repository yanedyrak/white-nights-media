import { makeAutoObservable, runInAction } from "mobx";
import axios from "axios";
import { getGeoConfig } from "../api/apiConfig";

interface ContextData {
  routeId?: string;
  routeNumber?: string;
  startStopId?: string;
  endStopId?: string;
  nearestSightId?: string;
  nearestStationId?: string;
  currentCoordinates?: {
    latitude: number;
    longitude: number;
  };
}

interface GeolocationStore {
  contextData: ContextData | null;
  nearestSightId: string | null;
  selectedSightId: string | null;
  selectedLanguage: string;
  selectedLanguageRight: string;
  nearestStationId: string | null;
  isLoading: boolean;
  error: string | null;
  isLeftWidgetOpen: boolean;
  isManualSelection: boolean;
  isRightWidgetSelectorOpen: boolean;
  isGovernorWidgetOpen: boolean;
  setIsManualSelection: (val: boolean) => void;
  setIsRightWidgetSelectorOpen: (isOpen: boolean) => void;
  setIsGovernorWidgetOpen: (isOpen: boolean) => void;
}

class GeolocationStore implements GeolocationStore {
  contextData: ContextData | null = null;
  nearestSightId: string | null = null;
  selectedSightId: string | null = null;
  selectedLanguage: string = "ru";
  selectedLanguageRight: string = "ru";
  nearestStationId: string | null = null;
  isLoading: boolean = true;
  error: string | null = null;
  isLeftWidgetOpen: boolean = false;
  isManualSelection: boolean = false;
  isRightWidgetSelectorOpen: boolean = false;
  isGovernorWidgetOpen: boolean = false;

  constructor() {
    makeAutoObservable(this);
  }

  setContextData = (data: ContextData) => {
    this.contextData = data;
  };

  setNearestSightId = (id: string | null) => {
    this.nearestSightId = id;
  };

  setSelectedSightId = (id: string | null) => {
    this.selectedSightId = id;
  };

  setSelectedLanguage = (language: string) => {
    this.selectedLanguage = language;
  };

  setSelectedLanguageRight = (language: string) => {
    this.selectedLanguageRight = language;
  };

  setNearestStationId = (id: string | null) => {
    this.nearestStationId = id;
  };

  setIsLoading = (loading: boolean) => {
    this.isLoading = loading;
  };

  setError = (error: string | null) => {
    this.error = error;
  };

  setIsLeftWidgetOpen = (isOpen: boolean) => {
    this.isLeftWidgetOpen = isOpen;
  };

  setIsManualSelection = (val: boolean) => {
    this.isManualSelection = val;
  };

  setIsRightWidgetSelectorOpen = (isOpen: boolean) => {
    this.isRightWidgetSelectorOpen = isOpen;
  };

  setIsGovernorWidgetOpen = (isOpen: boolean) => {
    this.isGovernorWidgetOpen = isOpen;
  };

  closeGovernorModal = () => {
    this.isGovernorWidgetOpen = false;
  };

  fetchContextData = async () => {
    // Убраны все запросы к API
    runInAction(() => {
      this.isLoading = false;
      this.error = null;
    });
  };
}

export const geolocationStore = new GeolocationStore();
export { GeolocationStore };
