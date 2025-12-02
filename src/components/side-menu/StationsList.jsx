import { useEffect, useState, forwardRef } from "react";
import { observer } from "mobx-react-lite";
import BackButtonSVG from "./BackButtonSVG";
import "../../styles/LeftWidget.css";
import ContentAPI from "../../api/content/content.api";
import { useGeolocationStore } from "../../stores";
import { apiStore } from "../../api/ApiStore/store";
import { useClickDetection } from "../../hooks/useClickDetection";
import busIcon from "../../assets/transport-icons/bus.svg";
import metroBlueIcon from "../../assets/transport-icons/metroBlue.svg";
import metroGreenIcon from "../../assets/transport-icons/metroGreen.svg";
import metroOrangeIcon from "../../assets/transport-icons/metroOrange.svg";
import metroPurpleIcon from "../../assets/transport-icons/metroPurple.svg";
import metroRedIcon from "../../assets/transport-icons/metroRed.svg";
import trainIcon from "../../assets/transport-icons/train.svg";
import tramIcon from "../../assets/transport-icons/tram.svg";
import trolleyIcon from "../../assets/transport-icons/trolley.svg";

const StationsList = observer(
  forwardRef(({ style, onCloseStation }, ref) => {
    const store = useGeolocationStore();
    const {
      contextData,
      isLoading: isGeolocationLoading,
      selectedLanguage,
    } = store;
    const [stationList, setStationList] = useState([]);
    const [error, setError] = useState(null);
    const [isStationListLoading, setIsStationListLoading] = useState(true);
    const [selectedStationId, setSelectedStationId] = useState(null);
    const { routeStations, routeStationsEn, routeStationsZh, stationIds } =
      apiStore;

    // Используем общий хук для различения клика и скролла
    const { handlePointerDown, handlePointerUp, handleScroll } =
      useClickDetection();

    const getNoTransfersMessage = () => {
      if (selectedLanguage === "ru") return "Нет пересадок";
      if (selectedLanguage === "zh") return "没有转移";
      return "No transfers";
    };

    const transferIcons = {
      metro_red: metroRedIcon,
      metro_green: metroGreenIcon,
      metro_blue: metroBlueIcon,
      metro_orange: metroOrangeIcon,
      metro_purple: metroPurpleIcon,
      tram: tramIcon,
      trolleybus: trolleyIcon,
      bus: busIcon,
      train: trainIcon,
    };

    useEffect(() => {
      async function fetchStationList() {
        setIsStationListLoading(true);
        setError(null);
        try {
          const response =
            selectedLanguage === "ru"
              ? routeStations
              : selectedLanguage === "en"
              ? routeStationsEn
              : routeStationsZh;

          const sortedResponse = response.sort((a, b) => {
            const aIndex = stationIds.indexOf(String(a.id));
            const bIndex = stationIds.indexOf(String(b.id));
            return aIndex - bIndex;
          });
          setStationList(sortedResponse);
        } catch (err) {
          console.error("Ошибка в получении списка остановок:", err);
          setError(
            "Не удалось получить станции. Пожалуйста, попробуйте позже."
          );
          setStationList([]);
        } finally {
          setIsStationListLoading(false);
        }
      }

      fetchStationList();
    }, [
      contextData?.routeId,
      isGeolocationLoading,
      selectedLanguage,
      stationIds,
    ]);

    const handleStationClick = (stationId) => {
      setSelectedStationId((prevId) =>
        prevId === stationId ? null : stationId
      );
    };

    return (
      <div style={style} className="side-menu-sights">
        <div
          className="side-menu-sights-title"
          onPointerUp={() => {
            onCloseStation();
          }}
        >
          {selectedLanguage === "ru"
            ? "Остановки"
            : selectedLanguage === "zh"
            ? "车站"
            : "Stations"}
        </div>
        <div
          className="side-menu-sights-block"
          ref={ref}
          onScroll={handleScroll}
        >
          {isStationListLoading ? (
            <div>
              {selectedLanguage === "ru"
                ? "Загрузка остановок..."
                : selectedLanguage === "zh"
                ? "加载停止..."
                : "Loading stops..."}
            </div>
          ) : error ? (
            <div className="error-message">{error}</div>
          ) : stationList.length === 0 ? (
            <div>
              {selectedLanguage === "ru"
                ? "Остановки не найдены"
                : selectedLanguage === "zh"
                ? "没有找到停靠站"
                : "No stops found"}
            </div>
          ) : (
            stationList.map((station) => (
              <div key={station.id}>
                <div
                  className="side-menu-sight"
                  onPointerDown={(e) => handlePointerDown(e, station.id)}
                  onPointerUp={(e) =>
                    handlePointerUp(e, station.id, handleStationClick)
                  }
                >
                  {station.name}
                </div>
                {/* Применяем класс 'open', если станция выбрана */}
                <div
                  className={`side-menu-sight-transfer-list ${
                    selectedStationId === station.id ? "open" : ""
                  }`}
                >
                  {station.transfers != null &&
                  !Object.values(station.transfers).every(
                    (value) => value === ""
                  ) ? (
                    Object.entries(station.transfers).map(
                      ([transferType, transferValue]) => {
                        const IconComponent = transferIcons[transferType];

                        if (transferValue && transferValue.length > 0) {
                          return (
                            <div
                              key={transferType}
                              className="side-menu-sight-transfer"
                            >
                              {IconComponent && (
                                <img
                                  style={{
                                    width: "24px",
                                    height: "24px",
                                    marginRight: "8px",
                                  }}
                                  src={IconComponent}
                                  alt={`${transferType} Icon`}
                                />
                              )}
                              {transferValue}
                            </div>
                          );
                        }
                        return null;
                      }
                    )
                  ) : (
                    <div className="side-menu-sight-transfer-empty">
                      {getNoTransfersMessage()}
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    );
  })
);

export default StationsList;
