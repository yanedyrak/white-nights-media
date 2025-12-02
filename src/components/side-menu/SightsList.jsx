import { useEffect, useState, forwardRef } from "react";
import { observer } from "mobx-react-lite";
import ContentAPI from "../../api/content/content.api";
import { useGeolocationStore } from "../../stores";
import BackButtonSVG from "./BackButtonSVG";
import { apiStore } from "../../api/ApiStore/store";
import { useClickDetection } from "../../hooks/useClickDetection";

const SightsList = observer(
  forwardRef(
    (
      {
        style,
        onCloseSights,
        setWeatherVisible,
        setLocalSelectedSightId,
        localSelectedSightId,
      },
      ref
    ) => {
      const store = useGeolocationStore();
      const {
        contextData,
        isLoading: isGeolocationLoading,
        selectedLanguage,
        isLeftWidgetOpen,
        setIsLeftWidgetOpen,
      } = store;
      const { routeSights, routeSightsEn, routeSightsZh } = apiStore;
      const [sightList, setSightList] = useState([]);
      const [error, setError] = useState(null);
      const [isSightListLoading, setIsSightListLoading] = useState(true);

      const animationRestartDelay = 400;

      // Используем общий хук для различения клика и скролла
      const { handlePointerDown, handlePointerUp, handleScroll } =
        useClickDetection();

      useEffect(() => {
        async function fetchSightList() {
          setIsSightListLoading(true);
          setError(null);
          try {
            const sights =
              selectedLanguage === "ru"
                ? routeSights
                : selectedLanguage === "en"
                ? routeSightsEn
                : routeSightsZh;
            setSightList(sights);

            if (sights && sights.length > 0) {
              setLocalSelectedSightId(sights[0].id);
            } else {
              setLocalSelectedSightId(null);
              setIsLeftWidgetOpen(false);
            }
          } catch (err) {
            console.error(
              "Ошибка в получении списка достопримечательностей:",
              err
            );
            setError(
              "Не удалось получить достопримечательности. Пожалуйста, попробуйте позже."
            );
            setSightList([]);
            setIsLeftWidgetOpen(false);
          } finally {
            setIsSightListLoading(false);
          }
        }

        fetchSightList();
      }, [
        contextData?.routeId,
        isGeolocationLoading,
        selectedLanguage,
        setIsLeftWidgetOpen,
        setLocalSelectedSightId,
      ]);

      const handleSightClick = (sightId) => {
        // Не скрываем погоду при открытии левого виджета
        if (isLeftWidgetOpen && localSelectedSightId !== sightId) {
          setTimeout(() => {
            setLocalSelectedSightId(sightId);
            setIsLeftWidgetOpen(true);
          }, 0);
        } else if (!isLeftWidgetOpen) {
          setLocalSelectedSightId(sightId);
          setIsLeftWidgetOpen(true);
        }
      };

      const handleClose = () => {
        // Сначала закрываем левый виджет с анимацией
        setIsLeftWidgetOpen(false);
        setWeatherVisible(true);
        onCloseSights();
      };

      const handleWidgetClose = () => {
        setIsLeftWidgetOpen(false);
      };

      return (
        <div style={style} className="side-menu-sights">
          <div
            className="side-menu-sights-title"
            onPointerDown={() => {
              handleClose();
            }}
          >
            {selectedLanguage === "ru"
              ? "Достопримечательности"
              : selectedLanguage === "zh"
              ? "景点"
              : "Attractions"}
          </div>
          <div
            className="side-menu-sights-block"
            ref={ref}
            onScroll={handleScroll}
          >
            {isSightListLoading ? (
              <div>
                {selectedLanguage === "ru"
                  ? "Загрузка..."
                  : selectedLanguage === "zh"
                  ? "正在加载..."
                  : "Loading..."}
              </div>
            ) : error ? (
              <div className="error-message">{error}</div>
            ) : sightList.length === 0 ? (
              <div>
                {selectedLanguage === "ru"
                  ? "Ничего не найдено"
                  : selectedLanguage === "zh"
                  ? "没有找到"
                  : "Nothing found"}
              </div>
            ) : (
              sightList.map((sight) => (
                <div
                  onPointerDown={(e) => handlePointerDown(e, sight.id)}
                  onPointerUp={(e) =>
                    handlePointerUp(e, sight.id, handleSightClick)
                  }
                  className={`side-menu-sight pointer ${
                    localSelectedSightId === sight.id ? "selected" : ""
                  }`}
                  key={sight.id}
                >
                  {sight.name}
                </div>
              ))
            )}
          </div>
        </div>
      );
    }
  )
);

export default SightsList;
