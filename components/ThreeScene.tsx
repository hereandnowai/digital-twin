
import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage } from '@react-three/drei';
import { MotorModel } from './MotorModel';
import { SystemStatus } from '../types';

interface ThreeSceneProps {
  status: SystemStatus;
}

const Loader: React.FC = () => (
    <mesh>
        <boxGeometry args={[2, 0.2, 0.2]} />
        <meshBasicMaterial color="white" />
    </mesh>
);

export const ThreeScene: React.FC<ThreeSceneProps> = ({ status }) => {
  return (
    <div className="w-full h-full min-h-[300px] lg:min-h-[400px] rounded-lg overflow-hidden border border-slate-700 bg-slate-900/50">
      <Canvas camera={{ position: [0, 2, 4], fov: 50 }}>
        <Suspense fallback={<Loader />}>
          <Stage environment="city" intensity={0.6}>
            <MotorModel status={status} />
          </Stage>
        </Suspense>
        <OrbitControls makeDefault autoRotate autoRotateSpeed={0.5} minPolarAngle={Math.PI / 4} maxPolarAngle={Math.PI / 2} enableZoom={false} />
      </Canvas>
    </div>
  );
};
