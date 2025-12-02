import { useEffect, useState, useMemo, useCallback, useRef } from "react";
import { observer } from "mobx-react-lite";
import "../../styles/VideoPreview.css";
import { apiStore } from "../../api/ApiStore/store";
import config from "../../api/apiConfig";

const VideoPreviewWidget = observer(() => {
  const { context, isLoading, routeSights } = apiStore;
  const [showVideo, setShowVideo] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const inactivityTimer = useRef(null);
  const videoRef = useRef(null);

  const videoTimer = Number(import.meta.env.VITE_VIDEO_PREVIEW_TIMER || 60000);

  const apiBaseUrl = config.api.baseURL;
  const mediaPath = "/media";

  const nearestSightId = context?.nearestSightId;

  const videoToShow = useMemo(() => {
    return routeSights?.find((sight) => sight.id === Number(nearestSightId))
      ?.video_preview;
  }, [routeSights, nearestSightId]);

  const [currentVideoId, setCurrentVideoId] = useState(null);
  const [isVideoFinished, setIsVideoFinished] = useState(false);

  const handleHideVideo = useCallback(() => {
    setIsExiting(true);
    setTimeout(() => {
      setShowVideo(false);
      setIsExiting(false);
      setIsVideoFinished(true);
    }, 500);
  }, []);

  const handleVideoEnded = useCallback(() => {
    setIsVideoFinished(true);
    setShowVideo(false);
  }, []);

  const resetInactivityTimer = useCallback(() => {
    if (inactivityTimer.current) {
      clearTimeout(inactivityTimer.current);
    }

    inactivityTimer.current = setTimeout(() => {
      if (!showVideo && videoToShow) {
        // Проверяем, не изменилось ли видео
        if (currentVideoId !== videoToShow) {
          setCurrentVideoId(videoToShow);
          setIsVideoFinished(false);
        }

        // Показываем видео только если предыдущее закончилось или это новое видео
        if (isVideoFinished || currentVideoId !== videoToShow) {
          setShowVideo(true);
          setVideoError(false);
        }
      }
    }, videoTimer);
  }, [videoTimer, showVideo, videoToShow, currentVideoId, isVideoFinished]);

  const handleUserActivity = useCallback(() => {
    resetInactivityTimer();
    if (showVideo) {
      handleHideVideo();
    }
  }, [showVideo, resetInactivityTimer, handleHideVideo]);

  // Сброс состояния при изменении видео
  useEffect(() => {
    if (videoToShow && videoToShow !== currentVideoId) {
      setCurrentVideoId(videoToShow);
      setIsVideoFinished(false);
      setShowVideo(false);
      setVideoError(false);
    }
  }, [videoToShow, currentVideoId]);

  useEffect(() => {
    const events = ["mousemove", "keydown", "scroll", "touchstart"];

    events.forEach((event) =>
      window.addEventListener(event, handleUserActivity)
    );
    resetInactivityTimer();

    return () => {
      events.forEach((event) =>
        window.removeEventListener(event, handleUserActivity)
      );
      if (inactivityTimer.current) {
        clearTimeout(inactivityTimer.current);
      }
    };
  }, [handleUserActivity, resetInactivityTimer]);

  if (isLoading) {
    return <div className="loading-message">Загрузка геоданных...</div>;
  }

  if (!nearestSightId) {
    return (
      <div className="error-message">Нет данных о достопримечательностях</div>
    );
  }

  return (
    <div className="video-preview-wrapper">
      {videoToShow && showVideo && (
        <div
          className={`video-container ${
            isExiting ? "video-exit" : "video-enter"
          }`}
          onPointerUp={handleHideVideo}
        >
          <video
            ref={videoRef}
            className="video-fullscreen"
            src={`${apiBaseUrl}${mediaPath}/${videoToShow}/download`}
            autoPlay
            loop
            muted
            playsInline
            onError={(e) => {
              setVideoError(true);
            }}
            onEnded={handleVideoEnded}
          />
          {videoError && (
            <div className="video-error-message">
              Не удалось загрузить видео - {videoError}
            </div>
          )}
        </div>
      )}

      {!videoToShow && !videoError && (
        <div className="loading-message">Загрузка видео...</div>
      )}
    </div>
  );
});

export default VideoPreviewWidget;
