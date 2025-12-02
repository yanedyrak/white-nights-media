import React from "react";
import "../../styles/TransferWidget.css";

import busIcon from "../../assets/transport-icons/bus.svg";
import metroBlueIcon from "../../assets/transport-icons/metroBlue.svg";
import metroGreenIcon from "../../assets/transport-icons/metroGreen.svg";
import metroOrangeIcon from "../../assets/transport-icons/metroOrange.svg";
import metroPurpleIcon from "../../assets/transport-icons/metroPurple.svg";
import metroRedIcon from "../../assets/transport-icons/metroRed.svg";
import trainIcon from "../../assets/transport-icons/train.svg";
import tramIcon from "../../assets/transport-icons/tram.svg";
import trolleyIcon from "../../assets/transport-icons/trolley.svg";

const TransferWidget = function TransferWidget({
  isOpen,
  transferData,
  selectedLanguageRight,
}) {
  const getTransferLabel = () => {
    return selectedLanguageRight === "ru"
      ? "Доступные пересадки"
      : selectedLanguageRight === "en"
      ? "Available transfers"
      : "可用转账";
  };

  const getNoTransfersMessage = () => {
    return selectedLanguageRight === "ru"
      ? "На ближайшей станции нет доступных пересадок."
      : selectedLanguageRight === "en"
      ? "No transfers available"
      : "没有可用的中转";
  };

  return (
    <div
      style={{
        transition: "0.5s ease-in-out",
        transform: isOpen ? "translateY(-100%)" : "translateY(100%)",
      }}
      className="transfer-widget"
    >
      <div className="transferLabel">
        {getTransferLabel()}
        {transferData}
        {transferData != null &&
        !Object.values(transferData).every((value) => value === "") ? (
          <>
            <div>
              {transferData?.metro_red?.length > 0 ? (
                <div className="transfer-line">
                  <img
                    style={{
                      width: "24px",
                      height: "24px",
                      marginRight: "8px",
                    }}
                    src={metroRedIcon}
                    alt="Metro Red Icon"
                  />
                  {transferData.metro_red}
                </div>
              ) : (
                ""
              )}
            </div>
            <div>
              {transferData?.metro_green?.length > 0 ? (
                <div className="transfer-line">
                  <img
                    style={{
                      width: "24px",
                      height: "24px",
                      marginRight: "8px",
                    }}
                    src={metroGreenIcon}
                    alt="Metro Green Icon"
                  />
                  {transferData.metro_green}
                </div>
              ) : (
                ""
              )}
            </div>
            <div>
              {transferData?.metro_blue?.length > 0 ? (
                <div className="transfer-line">
                  <img
                    style={{
                      width: "24px",
                      height: "24px",
                      marginRight: "8px",
                    }}
                    src={metroBlueIcon}
                    alt="Metro Blue Icon"
                  />
                  {transferData.metro_blue}
                </div>
              ) : (
                ""
              )}
            </div>
            <div>
              {transferData?.metro_orange?.length > 0 ? (
                <div className="transfer-line">
                  <img
                    style={{
                      width: "24px",
                      height: "24px",
                      marginRight: "8px",
                    }}
                    src={metroOrangeIcon}
                    alt="Metro Orange Icon"
                  />
                  {transferData.metro_orange}
                </div>
              ) : (
                ""
              )}
            </div>
            <div>
              {transferData?.metro_purple?.length > 0 ? (
                <div className="transfer-line">
                  <img
                    style={{
                      width: "24px",
                      height: "24px",
                      marginRight: "8px",
                    }}
                    src={metroPurpleIcon}
                    alt="Metro Purple Icon"
                  />
                  {transferData.metro_purple}
                </div>
              ) : (
                ""
              )}
            </div>
            <div>
              {transferData?.tram?.length > 0 ? (
                <div className="transfer-line">
                  <img
                    style={{
                      width: "24px",
                      height: "24px",
                      marginRight: "8px",
                    }}
                    src={tramIcon}
                    alt="Tram Icon"
                  />
                  {transferData.tram}
                </div>
              ) : (
                ""
              )}
            </div>
            <div>
              {transferData?.trolleybus?.length > 0 ? (
                <div className="transfer-line">
                  <img
                    style={{
                      width: "24px",
                      height: "24px",
                      marginRight: "8px",
                    }}
                    src={trolleyIcon}
                    alt="Trolleybus Icon"
                  />
                  {transferData.trolleybus}
                </div>
              ) : (
                ""
              )}
            </div>
            <div>
              {transferData?.bus?.length > 0 ? (
                <div className="transfer-line">
                  <img
                    style={{
                      width: "24px",
                      height: "24px",
                      marginRight: "8px",
                    }}
                    src={busIcon}
                    alt="Bus Icon"
                  />
                  {transferData.bus}
                </div>
              ) : (
                ""
              )}
            </div>
            <div>
              {transferData?.train?.length > 0 ? (
                <div className="transfer-line">
                  <img
                    style={{
                      width: "24px",
                      height: "24px",
                      marginRight: "8px",
                    }}
                    src={trainIcon}
                    alt="Train Icon"
                  />
                  {transferData.train}
                </div>
              ) : (
                ""
              )}
            </div>
          </>
        ) : (
          <div className="transfers-body">{getNoTransfersMessage()}</div>
        )}
      </div>
    </div>
  );
};

export default TransferWidget;
