import { useEffect, useState, useRef } from "react";
import { observer } from "mobx-react-lite";
import ContentAPI from "../../api/content/content.api";
import { useGeolocationStore } from "../../stores";
import "../../styles/LeftWidget.css";
import { apiStore } from "../../api/ApiStore/store";

const LeftWidget = observer(({ selectedSightId, onClose, isVisible }) => {
  const [selectedSightData, setSelectedSightData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [shouldAnimateIn, setShouldAnimateIn] = useState(false);
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  const textRef = useRef(null); // Ref для скролл-контейнера
  const activeTouch = useRef(null); // Ref для активного касания

  const store = useGeolocationStore();
  const { selectedLanguage, isLeftWidgetOpen } = store;
  const {
    sightArticles,
    sightArticlesEn,
    sightArticlesZh,
    routeSights,
    routeSightsEn,
    routeSightsZh,
  } = apiStore;

  useEffect(() => {
    const scrollContainer = textRef.current;
    if (!scrollContainer) return;

    const handleTouchStart = (e) => {
      e.stopPropagation();
      if (e.touches.length === 1) {
        activeTouch.current = {
          identifier: e.touches[0].identifier,
          lastY: e.touches[0].clientY,
        };
      }
    };

    const handleTouchMove = (e) => {
      e.preventDefault();
      if (activeTouch.current) {
        for (const touch of e.changedTouches) {
          if (touch.identifier === activeTouch.current.identifier) {
            const deltaY = touch.clientY - activeTouch.current.lastY;
            scrollContainer.scrollTop -= deltaY;
            activeTouch.current.lastY = touch.clientY;
            break;
          }
        }
      }
    };

    const handleTouchEnd = (e) => {
      for (const touch of e.changedTouches) {
        if (
          activeTouch.current &&
          touch.identifier === activeTouch.current.identifier
        ) {
          activeTouch.current = null;
          break;
        }
      }
    };

    scrollContainer.addEventListener("touchstart", handleTouchStart, {
      passive: true,
    });
    scrollContainer.addEventListener("touchmove", handleTouchMove, {
      passive: false,
    });
    scrollContainer.addEventListener("touchend", handleTouchEnd, {
      passive: true,
    });
    scrollContainer.addEventListener("touchcancel", handleTouchEnd, {
      passive: true,
    });

    return () => {
      scrollContainer.removeEventListener("touchstart", handleTouchStart);
      scrollContainer.removeEventListener("touchmove", handleTouchMove);
      scrollContainer.removeEventListener("touchend", handleTouchEnd);
      scrollContainer.removeEventListener("touchcancel", handleTouchEnd);
    };
  }, [selectedSightData]);

  useEffect(() => {
    if (!selectedSightId) {
      setSelectedSightData(null);
      setError(null);
      setIsLoading(false);
      setShouldAnimateIn(false);
      setIsImageLoaded(false);
      return;
    }

    async function fetchData() {
      if (!isLeftWidgetOpen) {
        setIsLoading(true);
        setError(null);
        setIsImageLoaded(false);
        setShouldAnimateIn(false);
      }

      try {
        const sight =
          selectedLanguage === "ru"
            ? routeSights.find((sight) => sight.id === selectedSightId)
            : selectedLanguage === "en"
            ? routeSightsEn.find((sight) => sight.id === selectedSightId)
            : routeSightsZh.find((sight) => sight.id === selectedSightId);

        const leftArticle = sight.left_article;

        const leftArticleData =
          selectedLanguage === "ru"
            ? sightArticles.get(leftArticle + "_" + selectedLanguage)
            : selectedLanguage === "en"
            ? sightArticlesEn.get(leftArticle + "_" + selectedLanguage)
            : sightArticlesZh.get(leftArticle + "_" + selectedLanguage);

        const apiBaseUrl = `http://${import.meta.env.VITE_API_URL}:8080`;

        const response = {
          mediaPath: `${apiBaseUrl}/media/${leftArticleData.media[0].id}/download`,
          mediaType: leftArticleData.media[0].media_type,
          title: leftArticleData.heading,
          text: leftArticleData.body,
          address: sight.address,
        };

        setSelectedSightData(response);
      } catch (err) {
        console.error("Ошибка отображения левого виджета:", err);
        setError("Не удалось загрузить информацию о достопримечательности.");
        setSelectedSightData(null);
        setShouldAnimateIn(false);
      } finally {
        if (!isLeftWidgetOpen) {
          setIsLoading(false);
        }
      }
    }

    if (isLeftWidgetOpen && isVisible) {
      fetchData();
    } else if (!isLeftWidgetOpen) {
      // Очищаем данные только когда виджет полностью закрыт
      setShouldAnimateIn(false);
    }
  }, [selectedSightId, isLeftWidgetOpen, selectedLanguage, isVisible]);

  const handleImageLoad = () => {
    setIsImageLoaded(true);
    if (isVisible) {
      setTimeout(() => {
        setShouldAnimateIn(true);
      }, 50);
    }
  };

  const handleImageError = () => {
    setIsImageLoaded(false);
    console.error(
      "Ошибка загрузки изображения для достопримечательности:",
      selectedSightId
    );
    if (isVisible) {
      setTimeout(() => {
        setShouldAnimateIn(true);
      }, 50);
    }
  };

  const widgetTransformStyle = {
    position: "relative",
    left: "auto",
    top: "-70px",
  };

  return (
    <div style={widgetTransformStyle} className="left-widget">
      {isLoading ? (
        <div>Загрузка информации...</div>
      ) : error ? (
        <div className="error-message">{error}</div>
      ) : selectedSightData ? (
        <>
          {selectedSightData.mediaType == 1 ||
          selectedSightData.mediaType == 3 ? (
            <img
              key={selectedSightId}
              className="left-widget-image"
              src={`${selectedSightData.mediaPath}?v=${selectedSightId}`}
              alt="Sight image"
              onLoad={handleImageLoad}
              onError={handleImageError}
              style={{ display: isImageLoaded ? "block" : "none" }}
            />
          ) : (
            <></>
          )}
          <div className="left-widget-content">
            <div className="left-widget-title">{selectedSightData.title}</div>
            <div className="left-widget-address">
              {selectedSightData.address}
            </div>
            <div ref={textRef} className="left-widget-text">
              {selectedSightData.text}
            </div>
          </div>
        </>
      ) : (isVisible || selectedSightData) && !isLoading ? (
        <div>
          {selectedLanguage === "ru"
            ? "Выберите достопримечательность для просмотра деталей."
            : selectedLanguage === "zh"
            ? "选择一个地标来查看详细信息。"
            : "Select a landmark to view details."}
        </div>
      ) : null}
    </div>
  );
});

export default LeftWidget;
