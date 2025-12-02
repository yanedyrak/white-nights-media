import React, { useState, useRef, useEffect } from "react";
import { observer } from "mobx-react-lite";
import { ReactPhotoSphereViewer } from "react-photo-sphere-viewer";
import { ThreeView } from "../widgets/ThreeView";
import { ThreeViewErrorBoundary } from "../ThreeViewErrorBoundary";

const Watermark = ({ path }) => {
  if (!path) return null;
  return <img className="watermark" src={path} alt="watermark" />;
};

// Функция для определения типа медиа по расширению файла
const getMediaTypeFromFile = (fileName) => {
  if (!fileName) return "unknown";

  const fileNameLower = fileName.toLowerCase();
  const extension = fileNameLower.split(".").pop();

  // Панорамы - проверяем ПЕРВЫМ, чтобы не определить как обычное изображение
  if (["jpg", "jpeg", "png"].includes(extension)) {
    if (
      fileNameLower.includes("panorama") ||
      fileNameLower.includes("360") ||
      fileNameLower.includes("sphere") ||
      fileNameLower.includes("panoramic")
    ) {
      return "panorama";
    }
  }

  // Видео
  if (["mp4", "webm", "ogg", "mov", "avi"].includes(extension)) {
    return "video";
  }

  // Изображения
  if (["jpg", "jpeg", "png", "gif", "webp", "svg"].includes(extension)) {
    return "image";
  }

  // 3D модели
  if (["glb", "gltf", "obj", "fbx", "dae"].includes(extension)) {
    return "3d";
  }

  return "unknown";
};

// Захардкоженные данные статей
const HARDCODED_SECTIONS = [
  {
    id: "intro-title",
    heading: "Пример достопримечательности",
    body: "",
  },
  {
    id: "article-1",
    heading: "История",
    body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur. Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur. At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est, omnis dolor repellendus. Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae. Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus maiores alias consequatur aut perferendis doloribus asperiores repellat. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur. Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur. At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est, omnis dolor repellendus. Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae. Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus maiores alias consequatur aut perferendis doloribus asperiores repellat. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur. Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur. At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est, omnis dolor repellendus. Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae. Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus maiores alias consequatur aut perferendis doloribus asperiores repellat. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur. Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur. At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est, omnis dolor repellendus. Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae. Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus maiores alias consequatur aut perferendis doloribus asperiores repellat.",
  },
  {
    id: "article-2",
    heading: "Архитектура",
    body: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  },
];

const SightFrame = observer(() => {
  const [selectedSection, setSelectedSection] = useState(0);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [fileUrl, setFileUrl] = useState(null);
  const [fileName, setFileName] = useState(null);
  const [mediaType, setMediaType] = useState(null);
  const [modelAspectRatio, setModelAspectRatio] = useState(null);
  const [isFullscreen3D, setIsFullscreen3D] = useState(false);
  const [threeViewResetKey, setThreeViewResetKey] = useState(0);

  const fileInputRef = useRef(null);
  const textWrapperRef = useRef(null);

  useEffect(() => {
    const scrollContainer = textWrapperRef.current;
    if (!scrollContainer) return;

    let startY = 0;
    let isScrolling = false;

    const handleTouchStart = (e) => {
      startY = e.touches[0].clientY;
      isScrolling = true;
    };

    const handleTouchMove = (e) => {
      if (!isScrolling) return;

      const currentY = e.touches[0].clientY;
      const deltaY = startY - currentY;

      scrollContainer.scrollTop += deltaY;
      startY = currentY;
    };

    const handleTouchEnd = () => {
      isScrolling = false;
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
  }, [selectedSection]);

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    const mediaType = getMediaTypeFromFile(file.name);

    setUploadedFile(file);
    setFileUrl(url);
    setFileName(file.name);
    setMediaType(mediaType);
  };

  const handleFileRemove = () => {
    if (fileUrl) {
      URL.revokeObjectURL(fileUrl);
    }

    setUploadedFile(null);
    setFileUrl(null);
    setFileName(null);
    setMediaType(null);
    setIsFullscreen3D(false); // Сбрасываем полноэкранный режим при удалении медиа

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const renderMedia = () => {
    if (!fileUrl || !mediaType) return null;

    try {
      switch (mediaType) {
        case "image":
          return (
            <img
              src={fileUrl}
              alt={fileName}
              className="sight-frame-media-item visible"
              onError={(e) => {
                console.warn(`Failed to load image: ${fileUrl}`);
                e.target.style.display = "none";
              }}
            />
          );
        case "video":
          return (
            <video
              muted
              autoPlay
              loop
              playsInline
              className="sight-frame-media-item visible"
              onError={(e) => {
                console.warn(`Failed to load video: ${fileUrl}`);
                e.target.style.display = "none";
              }}
            >
              <source
                src={fileUrl}
                type={`video/${fileName.split(".").pop()}`}
              />
            </video>
          );
        case "panorama":
          return (
            <div
              key="panorama"
              className="sight-frame-media-item visible panorama-container"
              style={{ isolation: "isolate", width: "100%", height: "100%" }}
            >
              <ReactPhotoSphereViewer
                src={fileUrl}
                width={"100%"}
                height={"100%"}
                containerClass="panorama-viewer-container"
                showFullscreenButton={false}
                showZoomButton={false}
                showPhotoDome={false}
                navbar={false}
                onError={(error) => {
                  console.error("Panorama loading error:", error);
                }}
              />
            </div>
          );
        case "3d":
          return (
            <div
              className="sight-frame-media-item visible"
              style={{ position: "relative" }}
            >
              <ThreeViewErrorBoundary
                resetKey={`${fileUrl}-${threeViewResetKey}`}
                onReset={() => {
                  setThreeViewResetKey((prev) => prev + 1);
                }}
              >
                <ThreeView
                  key={`widget-${fileUrl}-${isFullscreen3D}-${threeViewResetKey}`}
                  fileUrl={fileUrl}
                  width={"100%"}
                  height={"100%"}
                  onAspectRatioCalculated={setModelAspectRatio}
                />
              </ThreeViewErrorBoundary>
              <button
                className={
                  isFullscreen3D
                    ? "fullscreen-3d-close"
                    : "fullscreen-3d-button"
                }
                onPointerUp={() => {
                  setIsFullscreen3D(!isFullscreen3D);
                }}
                title={
                  isFullscreen3D
                    ? "Закрыть полноэкранный режим"
                    : "Открыть в полноэкранном режиме"
                }
              >
                {isFullscreen3D ? (
                  <svg
                    width="44"
                    height="48"
                    viewBox="0 0 44 48"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M42.69 11.3375L22.79 0.2475C22.2 -0.0825 21.48 -0.0825 20.89 0.2475L1 11.3475C0.38 11.6875 0 12.3475 0 13.0475V34.9875C0 35.6975 0.38 36.3475 1 36.6875L20.9 47.7475C21.49 48.0775 22.2 48.0775 22.79 47.7475L42.69 36.6775C43.31 36.3375 43.69 35.6775 43.69 34.9775V13.0375C43.69 12.3375 43.31 11.6775 42.69 11.3375ZM19.64 40.5975C19.64 41.2375 18.96 41.6375 18.4 41.3275L5.41 34.1075C4.78 33.7575 4.4 33.0975 4.4 32.3875V18.3675C4.4 17.7275 5.08 17.3275 5.64 17.6375L18.63 24.8575C19.26 25.2075 19.64 25.8675 19.64 26.5775V40.5975ZM20.88 21.0675L8.03 13.9275C7.46 13.6075 7.46 12.7875 8.03 12.4675L20.88 5.2975C21.47 4.9675 22.2 4.9675 22.8 5.2975L35.65 12.4575C36.22 12.7775 36.22 13.5975 35.65 13.9175L22.8 21.0675C22.21 21.3975 21.48 21.3975 20.89 21.0675H20.88ZM39.29 32.3875C39.29 33.1075 38.9 33.7575 38.28 34.1075L25.29 41.3275C24.73 41.6375 24.05 41.2375 24.05 40.5975V26.5775C24.05 25.8575 24.44 25.2075 25.06 24.8575L38.05 17.6375C38.61 17.3275 39.29 17.7275 39.29 18.3675V32.3875Z"
                      fill="white"
                    />
                  </svg>
                ) : (
                  <svg
                    width="44"
                    height="48"
                    viewBox="0 0 44 48"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M42.69 11.3375L22.79 0.2475C22.2 -0.0825 21.48 -0.0825 20.89 0.2475L1 11.3475C0.38 11.6875 0 12.3475 0 13.0475V34.9875C0 35.6975 0.38 36.3475 1 36.6875L20.9 47.7475C21.49 48.0775 22.2 48.0775 22.79 47.7475L42.69 36.6775C43.31 36.3375 43.69 35.6775 43.69 34.9775V13.0375C43.69 12.3375 43.31 11.6775 42.69 11.3375ZM19.64 40.5975C19.64 41.2375 18.96 41.6375 18.4 41.3275L5.41 34.1075C4.78 33.7575 4.4 33.0975 4.4 32.3875V18.3675C4.4 17.7275 5.08 17.3275 5.64 17.6375L18.63 24.8575C19.26 25.2075 19.64 25.8675 19.64 26.5775V40.5975ZM20.88 21.0675L8.03 13.9275C7.46 13.6075 7.46 12.7875 8.03 12.4675L20.88 5.2975C21.47 4.9675 22.2 4.9675 22.8 5.2975L35.65 12.4575C36.22 12.7775 36.22 13.5975 35.65 13.9175L22.8 21.0675C22.21 21.3975 21.48 21.3975 20.89 21.0675H20.88ZM39.29 32.3875C39.29 33.1075 38.9 33.7575 38.28 34.1075L25.29 41.3275C24.73 41.6375 24.05 41.2375 24.05 40.5975V26.5775C24.05 25.8575 24.44 25.2075 25.06 24.8575L38.05 17.6375C38.61 17.3275 39.29 17.7275 39.29 18.3675V32.3875Z"
                      fill="white"
                    />
                  </svg>
                )}
              </button>
            </div>
          );
        default:
          return (
            <div className="sight-frame-media-item visible">
              <div className="sight-frame-image-placeholder">
                Неподдерживаемый тип медиа: {mediaType}
              </div>
            </div>
          );
      }
    } catch (error) {
      console.error(`Error rendering media:`, error);
      return (
        <div className="sight-frame-media-item visible">
          <div className="sight-frame-image-placeholder error-message">
            Ошибка отображения медиа
          </div>
        </div>
      );
    }
  };

  const currentSection = HARDCODED_SECTIONS[selectedSection];
  const isCurrentMedia3D = mediaType === "3d";

  const getMediaStackStyle = () => {
    if (isCurrentMedia3D && isFullscreen3D) {
      const fullHeight = window.innerHeight * 0.8;
      const width = modelAspectRatio
        ? fullHeight * modelAspectRatio
        : fullHeight;
      const finalWidth = Math.max(width, 550);
      const containerWidth = 550;
      const extraWidth = Math.max(0, finalWidth - containerWidth);

      return {
        height: `${fullHeight}px`,
        width: `${finalWidth}px`,
        maxWidth: "100vw",
        overflow: "visible",
        marginLeft: `-${extraWidth}px`,
      };
    }
    if (isCurrentMedia3D) {
      if (modelAspectRatio) {
        const width = 400;
        const height = Math.min(
          width / modelAspectRatio,
          window.innerHeight * 0.7
        );
        return { height: `${height}px` };
      }
      return { height: "500px" };
    }
    return {};
  };

  return (
    <div
      className={`sight-frame is-visible ${
        isFullscreen3D && isCurrentMedia3D ? "three-d-fullscreen" : ""
      }`}
    >
      <div
        className={`sight-frame-media-stack ${
          isCurrentMedia3D ? "three-d-view" : ""
        }`}
        style={getMediaStackStyle()}
      >
        {!fileUrl ? (
          <div className="sight-frame-image-placeholder">
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "20px",
                padding: "40px",
              }}
            >
              <label
                htmlFor="media-upload"
                style={{
                  display: "inline-block",
                  padding: "12px 24px",
                  backgroundColor: "#806c59",
                  color: "white",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontSize: "16px",
                  fontWeight: "600",
                  transition: "background-color 0.2s",
                }}
                onMouseEnter={(e) =>
                  (e.target.style.backgroundColor = "#9c8e7e")
                }
                onMouseLeave={(e) =>
                  (e.target.style.backgroundColor = "#806c59")
                }
              >
                Загрузить медиа
              </label>
              <input
                id="media-upload"
                ref={fileInputRef}
                type="file"
                accept="image/*,video/*,.glb,.gltf,.obj,.fbx,.dae"
                onChange={handleFileChange}
                style={{ display: "none" }}
              />
              <p
                style={{
                  color: "rgba(255, 255, 255, 0.7)",
                  fontSize: "14px",
                  textAlign: "center",
                }}
              >
                Поддерживаемые форматы:
                <br />
                Изображения: JPG, PNG, GIF, WEBP
                <br />
                Видео: MP4, WEBM, OGG, MOV
                <br />
                3D модели: GLB, GLTF, OBJ, FBX
                <br />
                Панорамы: JPG, PNG (с названием содержащим "panorama", "360" или
                "sphere")
              </p>
            </div>
          </div>
        ) : (
          <>
            {renderMedia()}
            {/* Превью с названием файла */}
            {fileName && (
              <div
                style={{
                  position: "absolute",
                  bottom: "10px",
                  left: "10px",
                  right: "10px",
                  backgroundColor: "rgba(0, 0, 0, 0.7)",
                  padding: "8px 12px",
                  borderRadius: "4px",
                  color: "white",
                  fontSize: "12px",
                  zIndex: 1000,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span>{fileName}</span>
                <button
                  onClick={handleFileRemove}
                  style={{
                    padding: "4px 8px",
                    backgroundColor: "rgba(255, 255, 255, 0.2)",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontSize: "11px",
                  }}
                >
                  Удалить
                </button>
              </div>
            )}
          </>
        )}
      </div>
      <div className="sight-frame-content">
        {!currentSection ? (
          <p>Информация отсутствует.</p>
        ) : (
          <>
            {!isFullscreen3D && (
              <div
                className={`sight-frame-title ${
                  selectedSection === 0 ? "intro-title" : ""
                }`}
              >
                <p>{currentSection.heading}</p>
              </div>
            )}
            {selectedSection !== 0 && (
              <div className="sight-frame-text-wrapper" ref={textWrapperRef}>
                <p className="sight-frame-text">{currentSection.body}</p>
              </div>
            )}
          </>
        )}
      </div>
      <div className="sight-frame-menu">
        {selectedSection !== 0 && (
          <svg
            style={{ position: "absolute", left: "25px" }}
            onPointerUp={() => setSelectedSection(0)}
            width="20"
            height="25"
            viewBox="0 0 20 25"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g clipPath="url(#clip0_662_97446)">
              <path
                d="M4.03158 11.0738C4.21879 11.2087 4.34702 11.2766 4.44531 11.3747C6.93048 13.8687 9.41098 16.3665 11.8962 18.8605C12.3408 19.3067 12.5186 19.8207 12.3361 20.4339C12.0281 21.4658 10.7776 21.8393 9.95295 21.1498C9.86309 21.0743 9.78165 20.9894 9.69928 20.9064C6.85279 18.0446 4.00537 15.1817 1.15982 12.3189C0.280876 11.4341 0.281813 10.6456 1.16169 9.75982C4.04 6.86305 6.91457 3.96155 9.80786 1.07986C10.0597 0.828952 10.4144 0.619547 10.7561 0.537482C11.4019 0.382786 12.015 0.72142 12.3193 1.28644C12.6263 1.85334 12.5392 2.56079 12.0806 3.05129C11.7286 3.4286 11.3561 3.78704 10.991 4.15209C8.79601 6.35557 6.60194 8.55904 4.40599 10.7606C4.32362 10.8436 4.22721 10.9106 4.03158 11.0729L4.03158 11.0738Z"
                fill="white"
              />
            </g>
            <defs>
              <clipPath id="clip0_662_97446">
                <rect
                  width="20"
                  height="25"
                  fill="white"
                  transform="translate(12.5 0.5) rotate(90)"
                />
              </clipPath>
            </defs>
          </svg>
        )}
        {HARDCODED_SECTIONS.length > 1 &&
          HARDCODED_SECTIONS.slice(1).map((section, index) => (
            <div
              onPointerUp={() => setSelectedSection(index + 1)}
              key={section.id || section.heading || index}
              className={`sight-frame-menu-point ${
                index + 1 === selectedSection ? "active" : ""
              }`}
              role="button"
              tabIndex="0"
            >
              {section.heading}
            </div>
          ))}
      </div>
    </div>
  );
});

export default SightFrame;
