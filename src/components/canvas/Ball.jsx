import React, { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Decal,
  Float,
  OrbitControls,
  Preload,
  useTexture,
} from "@react-three/drei";

import CanvasLoader from "../Loader";

const Ball = ({ imgUrl, mouseVelocity }) => {
  const [decal] = useTexture([imgUrl]);
  const meshRef = useRef();

  useFrame(() => {
    if (meshRef.current && mouseVelocity) {
      // Rotate the mesh in the direction of the arrow/cursor movement
      meshRef.current.rotation.y += mouseVelocity.current.x * 0.05;
      meshRef.current.rotation.x += mouseVelocity.current.y * 0.05;

      // Dampen the velocity so it smoothly slows down
      mouseVelocity.current.x *= 0.92;
      mouseVelocity.current.y *= 0.92;
    }
  });

  return (
    <Float speed={1.75} rotationIntensity={1} floatIntensity={2}>
      <ambientLight intensity={0.25} />
      <directionalLight position={[0, 0, 0.05]} />
      <mesh ref={meshRef} castShadow receiveShadow scale={2.75}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color='#fff8eb'
          polygonOffset
          polygonOffsetFactor={-5}
          flatShading
        />
        <Decal
          position={[0, 0, 1]}
          rotation={[2 * Math.PI, 0, 6.25]}
          scale={1}
          map={decal}
          flatShading
        />
      </mesh>
    </Float>
  );
};

const BallCanvas = ({ icon }) => {
  // Use a ref to store the velocity of movement without causing re-renders
  const mouseVelocity = useRef({ x: 0, y: 0 });

  const handlePointerMove = (e) => {
    // Determine movement direction. movementX/Y is supported in most browsers.
    if (e.movementX !== undefined) {
      mouseVelocity.current.x = e.movementX * 0.01;
      mouseVelocity.current.y = e.movementY * 0.01;
    }
  };

  return (
    <div 
      className="w-full h-full cursor-pointer"
      onPointerMove={handlePointerMove}
    >
      <Canvas
        frameloop='always'
        dpr={[1, 2]}
        gl={{ preserveDrawingBuffer: true }}
      >
        <Suspense fallback={<CanvasLoader />}>
          <OrbitControls enableZoom={false} enablePan={false} />
          <Ball imgUrl={icon} mouseVelocity={mouseVelocity} />
        </Suspense>

        <Preload all />
      </Canvas>
    </div>
  );
};

export default BallCanvas;
