export interface RouteData {
  center_longitude: any;
  center_latitude: any;
  path: [number, number][];
  scale_min: number;
  scale_max: number;
  rotate?: number; // degrees, optional in some payloads
}

export interface StationData {
  id: number;
  latitude: number;
  longitude: number;
  offset_x: number;
  offset_y: number;
  name: string;
}

export interface StationDataEn extends StationData {
  name: string; // Имя на английском
}

export interface SightData {
  // НОВЫЙ ИНТЕРФЕЙС
  id: number;
  latitude: number;
  longitude: number;
  name: string;
  // Добавьте другие свойства, которые есть у ваших достопримечательностей
}
