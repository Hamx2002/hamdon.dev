import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Wireframe } from "@react-three/drei";

const Geometries = () => {
  const meshRef = useRef();

  useFrame((state) => {
    meshRef.current.rotation.x += 0.005;
    meshRef.current.rotation.y += 0.005;
  });

  return (
    <mesh ref={meshRef} scale={2}>
      <icosahedronGeometry args={[1, 1]} />
      <meshBasicMaterial color="gray" wireframe transparent opacity={0.3} />
    </mesh>
  );
};

const GeometryCanvas = () => {
  return (
    <div className="absolute inset-0 -z-10 opacity-50 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <Geometries />
      </Canvas>
    </div>
  );
};

export default GeometryCanvas;
