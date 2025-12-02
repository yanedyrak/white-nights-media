import React, { useEffect, useState } from "react";
import { observer } from "mobx-react-lite";
import "../../styles/RouteWidget.css";
import { useGeolocationStore } from "../../stores";
import ContentAPI from "../../api/content/content.api";
import { apiStore } from "../../api/ApiStore/store";

const RouteWidget = observer(() => {
  const store = useGeolocationStore();
  const { contextData, isLoading, error, selectedLanguage } = store;
  const { routeStations, routeStationsEn, routeStationsZh, context } = apiStore;
  const [startStation, setStartStation] = useState(null);
  const [startStationEn, setStartStationEn] = useState(null);
  const [endStation, setEndStation] = useState(null);
  const [endStationEn, setEndStationEn] = useState(null);
  const [startStationZh, setStartStationZh] = useState(null);
  const [endStationZh, setEndStationZh] = useState(null);

  useEffect(() => {
    async function fetchStartStation() {
      try {
        const data = routeStations.find(
          (station) => station.id == context?.startStopId
        );

        const dataEn = routeStationsEn.find(
          (station) => station.id == context?.startStopId
        );
        const dataZh = routeStationsZh.find(
          (station) => station.id == context?.startStopId
        );
        setStartStation(data);
        setStartStationEn(dataEn);
        setStartStationZh(dataZh);
      } catch (err) {
        console.error("Ошибка при загрузке начальной станции", err);
      }
    }

    fetchStartStation();
  }, [context?.startStopId, isLoading, selectedLanguage]);

  useEffect(() => {
    async function fetchEndStation() {
      try {
        const data = routeStations.find(
          (station) => station.id == context?.endStopId
        );
        const dataEn = routeStationsEn.find(
          (station) => station.id == context?.endStopId
        );
        const dataZh = routeStationsZh.find(
          (station) => station.id == context?.endStopId
        );
        setEndStation(data);
        setEndStationEn(dataEn);
        setEndStationZh(dataZh);
      } catch (err) {
        console.error("Ошибка при загрузке конечной станции", err);
      }
    }

    fetchEndStation();
  }, [context?.endStopId, isLoading, selectedLanguage]);

  const shouldAnimate = (text, maxLength) => text?.length > maxLength;
  const routeEnSubtitle = `${startStationEn?.name} - ${endStationEn?.name}`;
  const routeZhSubtitle = `${startStationZh?.name} - ${endStationZh?.name}`;
  return (
    <div className="route-widget">
      <div className="route-widget-number">
        {context?.routeNumber || "No number"}
      </div>
      <div className="route-widget-content">
        <div
          className={`route-widget-label ${
            shouldAnimate(startStation?.name, 18) ? "marquee" : ""
          }`}
          title={startStation?.name}
        >
          {startStation?.name}
        </div>
        <div
          className={`route-widget-label ${
            shouldAnimate(endStation?.name, 18) ? "marquee" : ""
          }`}
          title={endStation?.name}
        >
          {endStation?.name}
        </div>
        {(selectedLanguage === "en" || selectedLanguage === "ru") && (
          <div
            className={`route-widget-subtitle ${
              shouldAnimate(routeEnSubtitle, 50) ? "marquee" : ""
            }`}
            title={routeEnSubtitle}
          >
            {routeEnSubtitle}
          </div>
        )}
        {selectedLanguage === "zh" && (
          <div
            className={`route-widget-subtitle ${
              shouldAnimate(routeZhSubtitle, 50) ? "marquee" : ""
            }`}
            title={routeZhSubtitle}
          >
            {routeZhSubtitle}
          </div>
        )}
      </div>
    </div>
  );
});

export default RouteWidget;
