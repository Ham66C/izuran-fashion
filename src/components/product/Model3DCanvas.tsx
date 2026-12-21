import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Center, ContactShadows, Environment, OrbitControls, useGLTF } from '@react-three/drei';

interface ModelProps {
  url: string;
}

const LoadedGLTFModel: React.FC<ModelProps> = ({ url }) => {
  const { scene } = useGLTF(url);
  return (
    <Center>
      <primitive object={scene} />
    </Center>
  );
};

interface Model3DCanvasProps {
  url: string;
  zoom: number;
}

export const Model3DCanvas: React.FC<Model3DCanvasProps> = ({ url, zoom }) => {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [0, 0.2, 3.2 / zoom], fov: 38 }}
      className="w-full h-full cursor-grab active:cursor-grabbing"
    >
      <ambientLight intensity={0.65} />
      <directionalLight position={[4, 6, 4]} intensity={1.2} castShadow />
      <directionalLight position={[-4, 2, -4]} intensity={0.45} color="#F7F3EB" />
      <Suspense fallback={null}>
        <LoadedGLTFModel url={url} />
        <Environment preset="studio" />
        <ContactShadows position={[0, -1.2, 0]} opacity={0.35} scale={6} blur={2.4} />
      </Suspense>
      <OrbitControls
        enablePan={false}
        minDistance={1.4}
        maxDistance={5.5}
        autoRotate={false}
        makeDefault
      />
    </Canvas>
  );
};

export default Model3DCanvas;
