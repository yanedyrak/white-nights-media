import React from "react";
import { observer } from "mobx-react-lite";
import { useGeolocationStore } from "../stores";

const StoreDebugInfo = observer(() => {
  const store = useGeolocationStore();

  const debugStyle = {
    position: "fixed",
    top: "10px",
    right: "10px",
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    color: "white",
    padding: "10px",
    borderRadius: "5px",
    fontSize: "12px",
    fontFamily: "monospace",
    zIndex: 9999,
    maxWidth: "300px",
    maxHeight: "400px",
    overflow: "auto",
    whiteSpace: "pre-wrap",
    wordBreak: "break-word",
  };

  const debugData = {
    contextData: store.contextData ? "Загружены" : "Не загружены",
    nearestSightId: store.nearestSightId || "null",
    selectedSightId: store.selectedSightId || "null",
    selectedLanguage: store.selectedLanguage,
    selectedLanguageRight: store.selectedLanguageRight,
    nearestStationId: store.nearestStationId || "null",
    isLoading: store.isLoading,
    error: store.error || "Нет ошибок",
  };


  return (
    <div style={debugStyle}>
      <div style={{ fontWeight: "bold", marginBottom: "5px" }}>
        Store Debug Info:
      </div>
      {Object.entries(debugData).map(([key, value]) => (
        <div key={key} style={{ marginBottom: "2px" }}>
          <span style={{ color: "#00ff00" }}>{key}:</span> {String(value)}
        </div>
      ))}
    </div>
  );
});

export default StoreDebugInfo;
