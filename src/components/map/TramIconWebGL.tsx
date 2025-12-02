import React, { useEffect, useState, useRef } from "react";
import { lerp, lerpAngle } from "../../utils/animationUtils";
import tramBase from "../../assets/tramPosition/Tram Base.svg";
import tramSvg from "../../assets/tramPosition/Tram.svg";

// Константы анимации (как в TramIcon.tsx)
const LERP_SPEED = 0.1; // Скорость интерполяции (10% каждый кадр)

interface TramIconWebGLProps {
  x: number;
  y: number;
  optimalAngle: number;
  scale: number;
}

export const TramIconWebGL: React.FC<TramIconWebGLProps> = ({
  x,
  y,
  optimalAngle,
  scale,
}) => {
  // Состояние для плавной анимации только угла (позиция обновляется мгновенно для движения вместе с картой)
  const [smoothOptimalAngle, setSmoothOptimalAngle] = useState(optimalAngle);
  const animationRef = useRef<number | undefined>(undefined);

  // Плавная анимация только угла (позиция синхронизируется напрямую с картой)
  useEffect(() => {
    const animate = () => {
      // Анимируем оптимальный угол
      setSmoothOptimalAngle((prev) => {
        const newAngle = lerpAngle(prev, optimalAngle, LERP_SPEED);
        return Math.abs(newAngle - optimalAngle) < 0.01
          ? optimalAngle
          : newAngle;
      });

      // Продолжаем анимацию, если угол еще не достиг цели
      if (Math.abs(smoothOptimalAngle - optimalAngle) > 0.01) {
        animationRef.current = requestAnimationFrame(animate);
      }
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current !== undefined) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [optimalAngle, smoothOptimalAngle]);

  // Размеры зависят от scale (как в TramIcon.tsx)
  const backgroundWidth = 111 / (scale * 12);
  const backgroundHeight = 82 / (scale * 12);
  const tramWidth = 31 / (scale * 12);
  const tramHeight = 52 / (scale * 12);

  const outerRotation = ((smoothOptimalAngle + Math.PI) * 180) / Math.PI;
  const innerRotation = ((-smoothOptimalAngle - Math.PI) * 180) / Math.PI;

  // Минимальные размеры для фона
  const bgWidth = Math.max(backgroundWidth, 100);
  const bgHeight = Math.max(backgroundHeight, 100);

  // Минимальные размеры для иконки трамвая
  const minTramWidth = Math.max(tramWidth, 31);
  const minTramHeight = Math.max(tramHeight, 52);

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        zIndex: 10000,
        pointerEvents: "none",
        width: 0,
        height: 0,
      }}
    >
      {/* Вращающийся контейнер с плавным оптимальным углом */}
      <div
        style={{
          position: "absolute",
          transform: `rotate(${outerRotation}deg)`,
          transformOrigin: "0 0", // Вращение вокруг точки (0, 0) - где будет правый центр базового img
        }}
      >
        {/* Базовый фон - позиционируем так, чтобы его правый центр был в точке (0, 0) */}
        <img
          src={tramBase}
          alt="Tram Base"
          style={{
            width: bgWidth,
            height: bgHeight,
            display: "block",
            position: "absolute",
            left: -bgWidth, // Сдвигаем влево на всю ширину
            top: -bgHeight / 2, // Сдвигаем вверх на половину высоты
          }}
        />

        {/* Контейнер иконки трамвая с плавным поворотом направления движения */}
        <div
          style={{
            position: "absolute",
            left: bgWidth > 53.7 ? -bgWidth / 1.42 : -bgWidth / 0.98,
            top: 0,
            transform: `translate(-50%, -50%) rotate(${innerRotation}deg)`,
            width: minTramWidth,
            height: minTramHeight,
          }}
        >
          <img
            src={tramSvg}
            alt="Tram"
            style={{
              width: "100%",
              height: "100%",
            }}
          />
        </div>
      </div>
    </div>
  );
};
