import React from 'react';
import { Canvas } from '@react-three/fiber';
import { Sphere, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function Globe() {
  return (
    <group>
      {/* Main Wireframe Sphere */}
      <Sphere args={[2.2, 32, 32]}>
        <meshBasicMaterial color="#333333" wireframe transparent opacity={0.6} />
      </Sphere>
      {/* Inner Sphere for depth */}
      <Sphere args={[2.15, 16, 16]}>
        <meshBasicMaterial color="#1A1A1A" wireframe transparent opacity={0.3} />
      </Sphere>
      
      {/* Target Nodes on Globe */}
      {/* Node 1 (USA approx) */}
      <mesh position={[-1.4, 1.2, 1.2]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshBasicMaterial color="#FF3B30" />
      </mesh>
      {/* Node 2 (Africa approx) */}
      <mesh position={[1.6, -0.2, 1.4]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshBasicMaterial color="#FF3B30" />
      </mesh>
    </group>
  );
}

export default function GlobeVisualizer() {
  return (
    // CRITICAL: Removed "pointer-events-none" so the canvas can detect your mouse
    <div className="absolute inset-0 z-0 flex items-center justify-center">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
        <Globe />
        
        {/* Adds interactivity: click to drag, scroll to zoom */}
        <OrbitControls 
          enableZoom={true} 
          enablePan={false} 
          autoRotate={true} 
          autoRotateSpeed={0.5} // Adjust this to make the idle spin faster/slower
        />
      </Canvas>
    </div>
  );
}