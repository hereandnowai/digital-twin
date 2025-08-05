import * as React from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { SystemStatus } from '../types';
import { STATUS_COLORS } from '../constants';

interface MotorModelProps {
  status: SystemStatus;
}

export const MotorModel: React.FC<MotorModelProps> = ({ status }) => {
  const groupRef = React.useRef<THREE.Group>(null!);
  const targetColor = React.useMemo(() => new THREE.Color(STATUS_COLORS[status]), [status]);
  const material = React.useMemo(() => new THREE.MeshStandardMaterial({
      color: targetColor,
      metalness: 0.7,
      roughness: 0.4,
      side: THREE.DoubleSide
  }), [targetColor]);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.2;
    }
    // Lerp color for smooth transition
    if (material.color.getHexString() !== targetColor.getHexString()) {
        material.color.lerp(targetColor, delta * 5);
    }
  });

  return (
    <group ref={groupRef} dispose={null}>
      {/* Main Body */}
      <mesh material={material} position={[0, 0, 0]}>
        <cylinderGeometry args={[0.5, 0.5, 1.5, 32]} />
      </mesh>
      
      {/* Fins */}
      {[...Array(8)].map((_, i) => (
        <mesh key={i} material={material} rotation={[0, (Math.PI / 4) * i, 0]}>
          <boxGeometry args={[1.2, 0.1, 1.2]} />
        </mesh>
      ))}

      {/* Shaft */}
      <mesh position={[0, 0, 1.1]}>
        <cylinderGeometry args={[0.2, 0.2, 0.8, 16]} />
        <meshStandardMaterial color="silver" metalness={0.9} roughness={0.2} />
      </mesh>
      
      {/* Front/Back Caps */}
      <mesh position={[0, 0, 0.75]}>
        <cylinderGeometry args={[0.52, 0.52, 0.05, 32]} />
        <meshStandardMaterial color="#4a5568" metalness={0.8} roughness={0.3} />
      </mesh>
       <mesh position={[0, 0, -0.75]}>
        <cylinderGeometry args={[0.52, 0.52, 0.05, 32]} />
        <meshStandardMaterial color="#4a5568" metalness={0.8} roughness={0.3} />
      </mesh>
    </group>
  );
};