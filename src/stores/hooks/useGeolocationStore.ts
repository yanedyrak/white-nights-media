import { geolocationStore } from "../GeolocationStore";

// Хук для использования стора
export const useGeolocationStore = () => {
  return geolocationStore;
};
