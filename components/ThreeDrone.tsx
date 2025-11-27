import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, Sparkles, Float, Instance, Instances } from '@react-three/drei';
import * as THREE from 'three';

const DroneArm = ({ position, rotation }: { position: [number, number, number], rotation: [number, number, number] }) => {
  return (
    <group position={position} rotation={rotation}>
      {/* Arm Structure */}
      <mesh position={[0.8, 0, 0]}>
        <boxGeometry args={[1.6, 0.08, 0.08]} />
        <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Motor Housing */}
      <group position={[1.6, 0.05, 0]}>
         <mesh>
            <cylinderGeometry args={[0.2, 0.25, 0.15, 32]} />
            <meshStandardMaterial color="#0f172a" />
         </mesh>
         <mesh position={[0, 0.1, 0]}>
            <cylinderGeometry args={[0.22, 0.22, 0.1, 32]} />
            <meshStandardMaterial color="#334155" metalness={0.9} />
         </mesh>
         
         {/* Propeller */}
         <Propeller />
      </group>

      {/* Landing Gear Leg */}
      <mesh position={[1.4, -0.5, 0]} rotation={[0, 0, -0.2]}>
         <cylinderGeometry args={[0.04, 0.02, 1, 8]} />
         <meshStandardMaterial color="#0f172a" />
      </mesh>
      <mesh position={[1.4, -1, 0]}>
         <sphereGeometry args={[0.08]} />
         <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
};

const Propeller = () => {
  const meshRef = useRef<THREE.Group>(null);
  
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 30; // High speed rotation
    }
  });

  return (
    <group ref={meshRef} position={[0, 0.2, 0]}>
      <mesh>
         <boxGeometry args={[2.2, 0.01, 0.15]} />
         <meshStandardMaterial color="#10b981" transparent opacity={0.3} />
      </mesh>
      <mesh rotation={[0, Math.PI/2, 0]}>
         <boxGeometry args={[2.2, 0.01, 0.15]} />
         <meshStandardMaterial color="#10b981" transparent opacity={0.3} />
      </mesh>
    </group>
  );
};

const CameraModule = () => {
  const beamRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (beamRef.current) {
      beamRef.current.scale.y = 1 + Math.sin(state.clock.elapsedTime * 4) * 0.1;
      beamRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 2) * 0.1;
    }
  });

  return (
    <group position={[0, -0.25, 0.5]} rotation={[0.2, 0, 0]}>
      {/* Gimbal */}
      <mesh>
        <boxGeometry args={[0.3, 0.3, 0.2]} />
        <meshStandardMaterial color="#334155" />
      </mesh>
      {/* Lens */}
      <mesh position={[0, 0, 0.1]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.12, 0.12, 0.2, 32]} />
        <meshStandardMaterial color="#000" metalness={1} roughness={0} />
      </mesh>
      <mesh position={[0, 0, 0.21]}>
        <circleGeometry args={[0.1, 32]} />
        <meshStandardMaterial color="#0ea5e9" emissive="#0ea5e9" emissiveIntensity={0.5} />
      </mesh>
      
      {/* AI Scan Beam */}
      <group ref={beamRef} position={[0, 0, 0.2]} rotation={[-Math.PI/2 - 0.2, 0, 0]}>
          <mesh position={[0, -2, 0]}>
             <coneGeometry args={[1.5, 5, 32, 1, true]} />
             <meshBasicMaterial color="#0ea5e9" transparent opacity={0.15} side={THREE.DoubleSide} depthWrite={false} />
          </mesh>
          <mesh position={[0, -4.5, 0]} rotation={[Math.PI/2, 0, 0]}>
            <ringGeometry args={[0, 1.5, 32]} />
            <meshBasicMaterial color="#0ea5e9" transparent opacity={0.3} side={THREE.DoubleSide} />
          </mesh>
      </group>
    </group>
  );
};

const SpraySystem = () => {
   return (
      <group position={[0, -0.4, 0]}>
         {/* Tank */}
         <mesh position={[0, 0.3, 0]}>
            <boxGeometry args={[0.7, 0.5, 0.9]} />
            <meshPhysicalMaterial 
               color="#f8fafc" 
               transmission={0.5} 
               thickness={0.5} 
               roughness={0.1} 
               transparent 
               opacity={0.8} 
            />
         </mesh>
         
         {/* Liquid inside */}
         <mesh position={[0, 0.25, 0]}>
            <boxGeometry args={[0.6, 0.4, 0.8]} />
            <meshStandardMaterial color="#34d399" transparent opacity={0.6} />
         </mesh>

         {/* Nozzles and Spray */}
         <group position={[0, -0.5, 0]}>
            <Sparkles 
               count={200} 
               scale={[2, 4, 2]} 
               size={3} 
               speed={2} 
               opacity={0.5} 
               color="#a7f3d0" 
               position={[0, -2, 0]}
               noise={0.2}
            />
         </group>
      </group>
   )
}

const DroneModel = () => {
  return (
    <group>
      {/* Central Hub */}
      <mesh>
        <cylinderGeometry args={[0.5, 0.5, 0.3, 6]} />
        <meshStandardMaterial color="#1e293b" metalness={0.8} />
      </mesh>
      
      {/* Top Cover */}
      <mesh position={[0, 0.2, 0]}>
         <sphereGeometry args={[0.4, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
         <meshStandardMaterial color="#0f172a" metalness={0.6} roughness={0.3} />
      </mesh>

      <SpraySystem />

      {/* Arms X Configuration */}
      <DroneArm position={[0, 0, 0]} rotation={[0, Math.PI / 4, 0]} />
      <DroneArm position={[0, 0, 0]} rotation={[0, -Math.PI / 4, 0]} />
      <DroneArm position={[0, 0, 0]} rotation={[0, 3 * Math.PI / 4, 0]} />
      <DroneArm position={[0, 0, 0]} rotation={[0, -3 * Math.PI / 4, 0]} />

      <CameraModule />
    </group>
  );
};

const CornField = () => {
  // Create crop rows
  const positions = useMemo(() => {
    const pos = [];
    for (let x = -8; x < 8; x += 0.8) {
      for (let z = -8; z < 8; z += 0.8) {
        // Add some randomness
        const offsetX = (Math.random() - 0.5) * 0.2;
        const offsetZ = (Math.random() - 0.5) * 0.2;
        pos.push([x + offsetX, 0, z + offsetZ]);
      }
    }
    return pos;
  }, []);

  return (
    <group position={[0, -4, 0]}>
       {/* Ground Soil */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]}>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#3f2e18" roughness={1} />
      </mesh>

      {/* Plants */}
      <Instances range={positions.length}>
        <cylinderGeometry args={[0.05, 0.1, 0.6, 5]} />
        <meshStandardMaterial color="#65a30d" />
        {positions.map((pos, i) => (
          <group key={i} position={[pos[0], 0.3, pos[2]]}>
             {/* Main Stem */}
            <Instance />
             {/* Leaves */}
            <mesh position={[0, 0.2, 0]} rotation={[0.5, 0, 0]}>
               <coneGeometry args={[0.15, 0.4, 4]} />
               <meshStandardMaterial color="#4d7c0f" />
            </mesh>
            <mesh position={[0, 0.1, 0]} rotation={[-0.5, 1, 0]}>
               <coneGeometry args={[0.15, 0.3, 4]} />
               <meshStandardMaterial color="#4d7c0f" />
            </mesh>
          </group>
        ))}
      </Instances>
    </group>
  );
};

export const ThreeDrone = () => {
  return (
    <div className="w-full h-full min-h-[400px]">
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[5, 4, 6]} fov={45} />
        <OrbitControls 
          enableZoom={false} 
          autoRotate 
          autoRotateSpeed={0.5} 
          maxPolarAngle={Math.PI / 2.1} // Prevent going below ground
          minPolarAngle={Math.PI / 4}
        />
        
        <ambientLight intensity={0.6} />
        <spotLight position={[10, 20, 10]} angle={0.5} penumbra={1} intensity={1.5} castShadow />
        <pointLight position={[-5, 5, -5]} intensity={1} color="#10b981" />
        
        <Float speed={2} rotationIntensity={0.1} floatIntensity={0.5}>
           <DroneModel />
        </Float>
        
        <CornField />
        
        <Environment preset="park" />
      </Canvas>
    </div>
  );
};