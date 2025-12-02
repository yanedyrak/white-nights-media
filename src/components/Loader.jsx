import React, { useState, useEffect } from "react";
import "../styles/Loader.css";

const Loader = ({
  isOffline = false,
  loadingStatus = null,
  loadingProgress = null,
}) => {
  const [showLoadingInfo, setShowLoadingInfo] = useState(false);

  useEffect(() => {
    window.addEventListener("keydown", (event) => {
      if (event.key === "F3") {
        event.preventDefault();

        setShowLoadingInfo((prev) => !prev);
      }
    });

    return () => {
      window.removeEventListener("keydown", (event) => {
        if (event.key === "F3") {
          event.preventDefault();
          setShowLoadingInfo((prev) => !prev);
        }
      });
    };
  }, []);

  const getStatusText = () => {
    if (!loadingStatus) return null;

    if (loadingProgress) {
      const percentage = Math.round(
        (loadingProgress.current / loadingProgress.total) * 100
      );
      return `${loadingStatus} [${loadingProgress.current}/${loadingProgress.total}] ${percentage}%`;
    }

    return loadingStatus;
  };

  return (
    <div className="loading-gif" style={{ zIndex: 999999999999 }}>
      {showLoadingInfo && loadingStatus && (
        <div className="loading-info">{getStatusText()}</div>
      )}

      {!isOffline && (
        <img src="/loader.gif" alt="Loading" className="error-gif" />
      )}
      {isOffline && (
        <div className="offline-message">
          <p>Нет подключения к интернету</p>
          <p className="offline-subtitle">
            Проверьте подключение и попробуйте снова
          </p>
        </div>
      )}
    </div>
  );
};

export default Loader;
