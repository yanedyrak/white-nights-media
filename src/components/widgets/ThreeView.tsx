import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls, Stage, useGLTF } from "@react-three/drei";
import React, { useEffect, useRef } from "react";
import { BACKGROUND_COLOR } from "../../assets/Constants";
import * as THREE from "three";

interface ThreeViewProps {
  fileUrl: string;
  width?: string;
  height?: string;
  scale?: number; // от 0.1 до 1 - коэффициент приближения камеры
  onLoad?: () => void;
  onError?: (error: string) => void;
}

// Компонент для автоматического изменения размера
const AutoResize = () => {
  const { gl, camera } = useThree();

  useEffect(() => {
    const handleResize = () => {
      const parent = gl.domElement.parentElement;
      if (!parent) return;

      const width = parent.clientWidth;
      const height = parent.clientHeight;

      gl.setSize(width, height);

      if (camera instanceof THREE.PerspectiveCamera) {
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, [gl, camera]);

  return null;
};

// Компонент для загрузки и отображения 3D модели
const Model = ({
  fileUrl,
  scale = 0.1,
  onLoad,
  onError,
}: {
  fileUrl: string;
  scale: number;
  onLoad?: () => void;
  onError?: (error: string) => void;
}) => {
  const { scene } = useGLTF(fileUrl);
  const { camera } = useThree();
  const modelRef = useRef<THREE.Group>(null);

  useEffect(() => {
    if (scene && modelRef.current) {
      // Центрируем модель только при первой загрузке
      if (!modelRef.current.userData.centered) {
        const box = new THREE.Box3().setFromObject(scene);
        const center = box.getCenter(new THREE.Vector3());
        scene.position.sub(center);
        modelRef.current.userData.centered = true;
      }

      onLoad?.();
    }
  }, [scene, onLoad]);

  // Обновляем позицию камеры при изменении масштаба
  useEffect(() => {
    if (camera) {
      const cameraDistance = 5 / scale;

      camera.position.set(0, 0, cameraDistance);
      camera.updateMatrixWorld();
    }
  }, [camera, scale]);

  useEffect(() => {
    const handleError = (error: any) => {
      onError?.(error.message || "Ошибка загрузки модели");
    };

    // Обработка ошибок загрузки
    window.addEventListener("error", handleError);

    return () => {
      window.removeEventListener("error", handleError);
    };
  }, [onError]);

  return (
    <group ref={modelRef}>
      <primitive object={scene} />
    </group>
  );
};

export const ThreeView: React.FC<ThreeViewProps> = ({
  fileUrl,
  width = "100%",
  height = "100%",
  scale = 0.1,
  onLoad,
  onError,
}) => {
  return (
    <div style={{ width, height }}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        style={{ width: "100%", height: "100%" }}
      >
        <AutoResize />

        {/* Фон */}
        <color attach="background" args={[BACKGROUND_COLOR]} />

        {/* Освещение */}
        <ambientLight intensity={0.4} />
        <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
        <pointLight position={[-10, -10, -5]} intensity={0.5} />

        {/* Сцена с моделью */}
        <Stage environment="city" intensity={0.6}>
          <Model
            fileUrl={fileUrl}
            scale={scale}
            onLoad={onLoad}
            onError={onError}
          />
        </Stage>

        {/* Управление камерой */}
        <OrbitControls
          enableZoom={false}
          enablePan={true}
          enableRotate={true}
          maxPolarAngle={Math.PI}
          minPolarAngle={0}
          autoRotate={false}
        />
      </Canvas>
    </div>
  );
};
