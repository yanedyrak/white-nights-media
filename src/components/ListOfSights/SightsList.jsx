import React from "react";
import SightComponent from "./SightComponent";

const SightsList = function SightsList({
  isOpen,
  isLoading,
  error,
  sightData,
  onSightClick,
  sightRefs,
  sightsListRef,
  highlightedSights,
}) {
  return (
    <div
      className={`list-of-sights-content ${isOpen ? "is-open" : ""}`}
      ref={sightsListRef}
    >
      {isLoading ? (
        <p>Загрузка достопримечательностей...</p>
      ) : error ? (
        <p className="error-message">{error}</p>
      ) : !sightData || sightData.length === 0 ? (
        <p>Достопримечательности не найдены.</p>
      ) : (
        sightData.map((sight) => (
          <SightComponent
            key={sight.id || sight.name}
            title={sight.name}
            media={{
              id: sight.thumbnail,
              type: sight.thumbnail_type,
            }}
            sightId={sight.id}
            onPointerUp={onSightClick}
            componentRef={(el) => (sightRefs.current[sight.id] = el)}
            isHighlighted={highlightedSights && highlightedSights.has(sight.id)}
          />
        ))
      )}
    </div>
  );
};

export default SightsList;
