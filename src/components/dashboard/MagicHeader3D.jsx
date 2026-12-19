import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles, Environment, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

const Butterfly = ({ 
  position = [0, 0, 0], 
  scale = 1, 
  baseColor = "#f472b6", 
  tailColor = "#c084fc",
  speedMult = 1,
  rangeX = 3.5,
  rangeY = 1.0,
  phaseOffset = 0
}) => {
  const group = useRef();
  const leftWing = useRef();
  const rightWing = useRef();
  const body = useRef();

  useFrame((state) => {
    const time = state.clock.elapsedTime + phaseOffset;
    
    // Flapping animation (fast)
    const flap = Math.sin(time * 20) * 0.8;
    leftWing.current.rotation.y = -Math.PI / 8 + flap;
    rightWing.current.rotation.y = Math.PI / 8 - flap;
    
    // Flying path (much freer figure-8 / wandering)
    group.current.position.y = position[1] + Math.sin(time * 0.8 * speedMult) * rangeY;
    group.current.position.x = position[0] + Math.sin(time * 0.6 * speedMult) * rangeX;
    group.current.position.z = position[2] + Math.cos(time * 0.5 * speedMult) * (rangeX * 0.5);
    
    // Rotation tilts (leaning into turns)
    group.current.rotation.x = Math.sin(time * 0.8) * 0.3;
    group.current.rotation.z = Math.sin(time * 0.6) * 0.4 + (flap * 0.1);
    group.current.rotation.y = Math.sin(time * 0.4) * 0.8;
  });

  return (
    <group ref={group} position={position} scale={scale}>
      {/* Body */}
      <mesh ref={body} rotation={[Math.PI / 2, 0, 0]} scale={[0.1, 0.6, 0.1]}>
        <capsuleGeometry args={[1, 2, 16, 16]} />
        <meshStandardMaterial color="#1e1b4b" roughness={0.3} metalness={0.8} />
      </mesh>
      
      {/* Antennae */}
      <group position={[0, 0.6, 0]}>
        <mesh position={[-0.1, 0.2, 0.1]} rotation={[0, 0, Math.PI / 6]}>
          <cylinderGeometry args={[0.01, 0.01, 0.4]} />
          <meshBasicMaterial color="#1e1b4b" />
        </mesh>
        <mesh position={[0.1, 0.2, 0.1]} rotation={[0, 0, -Math.PI / 6]}>
          <cylinderGeometry args={[0.01, 0.01, 0.4]} />
          <meshBasicMaterial color="#1e1b4b" />
        </mesh>
      </group>

      {/* Wings remain the same premium design */}
      <group ref={leftWing} position={[-0.05, 0.1, 0]}>
         <mesh position={[-0.7, 0.3, 0]} rotation={[0, 0, -Math.PI / 6]} scale={[0.8, 1, 0.05]}>
           <sphereGeometry args={[1, 32, 16]} />
           <meshStandardMaterial color={baseColor} emissive={baseColor} emissiveIntensity={0.2} roughness={0.1} transparent opacity={0.85} />
         </mesh>
         <mesh position={[-0.5, -0.6, 0]} rotation={[0, 0, Math.PI / 8]} scale={[0.5, 0.7, 0.05]}>
           <sphereGeometry args={[1, 32, 16]} />
           <meshStandardMaterial color={tailColor} emissive={tailColor} emissiveIntensity={0.2} roughness={0.1} transparent opacity={0.85} />
         </mesh>
      </group>

      <group ref={rightWing} position={[0.05, 0.1, 0]}>
         <mesh position={[0.7, 0.3, 0]} rotation={[0, 0, Math.PI / 6]} scale={[0.8, 1, 0.05]}>
           <sphereGeometry args={[1, 32, 16]} />
           <meshStandardMaterial color={baseColor} emissive={baseColor} emissiveIntensity={0.2} roughness={0.1} transparent opacity={0.85} />
         </mesh>
         <mesh position={[0.5, -0.6, 0]} rotation={[0, 0, -Math.PI / 8]} scale={[0.5, 0.7, 0.05]}>
           <sphereGeometry args={[1, 32, 16]} />
           <meshStandardMaterial color={tailColor} emissive={tailColor} emissiveIntensity={0.2} roughness={0.1} transparent opacity={0.85} />
         </mesh>
      </group>
    </group>
  );
};

const Rabbit = ({ 
  position = [0, 0, 0], 
  scale = 1, 
  baseColor = "#ffffff", 
  accentColor = "#f472b6",
  speedMult = 1,
  rangeX = 8,
  rangeY = 1.5,
  phaseOffset = 0
}) => {
  const group = useRef();
  const ears = useRef();
  
  useFrame((state) => {
    const time = state.clock.elapsedTime + phaseOffset;
    
    // Hop animation (Math.abs sine makes it bounce up without going down into the ground)
    const hop = Math.abs(Math.sin(time * 3 * speedMult)) * 1.5;
    
    // Hopping path
    group.current.position.y = position[1] + hop + Math.sin(time * 0.8 * speedMult) * rangeY;
    group.current.position.x = position[0] + Math.sin(time * 0.6 * speedMult) * rangeX;
    group.current.position.z = position[2] + Math.cos(time * 0.5 * speedMult) * (rangeX * 0.5);
    
    // Ear wiggle
    ears.current.rotation.x = Math.sin(time * 8) * 0.1;
    
    // Rotation mapping (leaning into turns and hops)
    group.current.rotation.y = Math.sin(time * 0.4) * 0.5;
    group.current.rotation.x = -hop * 0.15 + 0.1; // Dip forward slightly at top of hop
    group.current.rotation.z = Math.sin(time * 0.6) * 0.2;
  });

  return (
    <group ref={group} position={position} scale={scale}>
      {/* Body */}
      <mesh renderOrder={1} position={[0, 0, -0.2]}>
        <sphereGeometry args={[0.5, 32, 16]} />
        <meshStandardMaterial color={baseColor} roughness={0.8} />
      </mesh>
      
      {/* Head */}
      <mesh position={[0, 0.4, 0.3]} scale={[0.8, 0.8, 0.8]}>
        <sphereGeometry args={[0.4, 32, 16]} />
        <meshStandardMaterial color={baseColor} roughness={0.8} />
      </mesh>
      
      {/* Nose */}
      <mesh position={[0, 0.4, 0.65]} scale={[1, 0.7, 0.5]}>
         <sphereGeometry args={[0.08, 16, 16]} />
         <meshStandardMaterial color={accentColor} roughness={0.6} />
      </mesh>

      {/* Ears Group */}
      <group ref={ears} position={[0, 0.6, 0.2]}>
        {/* Left Ear */}
        <mesh position={[-0.15, 0.4, -0.1]} rotation={[-0.2, 0, -0.1]}>
          <capsuleGeometry args={[0.1, 0.6, 8, 8]} />
          <meshStandardMaterial color={baseColor} roughness={0.8} />
        </mesh>
        <mesh position={[-0.15, 0.4, -0.05]} rotation={[-0.2, 0, -0.1]} scale={[0.5, 0.8, 1]}>
          <capsuleGeometry args={[0.08, 0.6, 8, 8]} />
          <meshStandardMaterial color={accentColor} roughness={0.8} />
        </mesh>
        
        {/* Right Ear */}
        <mesh position={[0.15, 0.4, -0.1]} rotation={[-0.2, 0, 0.1]}>
          <capsuleGeometry args={[0.1, 0.6, 8, 8]} />
          <meshStandardMaterial color={baseColor} roughness={0.8} />
        </mesh>
        <mesh position={[0.15, 0.4, -0.05]} rotation={[-0.2, 0, 0.1]} scale={[0.5, 0.8, 1]}>
          <capsuleGeometry args={[0.08, 0.6, 8, 8]} />
          <meshStandardMaterial color={accentColor} roughness={0.8} />
        </mesh>
      </group>

      {/* Tail */}
      <mesh position={[0, -0.1, -0.6]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color={baseColor} roughness={0.9} />
      </mesh>
      
      {/* Front Paws */}
      <mesh position={[-0.2, -0.2, 0.3]} rotation={[0.4, 0, 0]}>
         <capsuleGeometry args={[0.08, 0.2, 8, 8]} />
         <meshStandardMaterial color={baseColor} roughness={0.8} />
      </mesh>
      <mesh position={[0.2, -0.2, 0.3]} rotation={[0.4, 0, 0]}>
         <capsuleGeometry args={[0.08, 0.2, 8, 8]} />
         <meshStandardMaterial color={baseColor} roughness={0.8} />
      </mesh>
      
      {/* Back Feet */}
      <mesh position={[-0.3, -0.4, -0.2]} rotation={[0, 0, 0]} scale={[1, 0.5, 1.5]}>
         <sphereGeometry args={[0.15, 16, 16]} />
         <meshStandardMaterial color={baseColor} roughness={0.8} />
      </mesh>
      <mesh position={[0.3, -0.4, -0.2]} rotation={[0, 0, 0]} scale={[1, 0.5, 1.5]}>
         <sphereGeometry args={[0.15, 16, 16]} />
         <meshStandardMaterial color={baseColor} roughness={0.8} />
      </mesh>

    </group>
  );
};
const MagicHeader3D = () => {
  return (
    <Canvas camera={{ position: [0, 0, 15], fov: 45 }} alpha={true} style={{ width: '100%', height: '100%' }}>
      <ambientLight intensity={1.2} />
      <directionalLight position={[10, 10, 5]} intensity={2.5} color="#ffffff" />
      <directionalLight position={[-10, -10, -5]} intensity={1.5} color="#a855f7" />
      
      {/* Three Magical Creatures with randomized paths and wider ranges */}
      {/* Orange/Yellow Butterfly */}
      <Butterfly 
        position={[2, 2, 0]} 
        scale={0.8} 
        baseColor="#fb923c" 
        tailColor="#fcd34d"
        rangeX={8}
        rangeY={3}
        phaseOffset={0}
      />
      
      {/* Blue/Purple Butterfly */}
      <Butterfly 
        position={[-3, -1, -2]} 
        scale={0.5} 
        baseColor="#60a5fa" 
        tailColor="#a78bfa"
        speedMult={0.7}
        rangeX={10}
        rangeY={4}
        phaseOffset={Math.PI / 2}
      />

      {/* Magical Hopping Rabbit - Deep background wandering like the butterflies but hopping! */}
      <Rabbit 
        position={[0, -2, -3]} 
        scale={0.9} 
        baseColor="#f8fafc" 
        accentColor="#f472b6"
        speedMult={0.8}
        rangeX={12}
        rangeY={2}
        phaseOffset={Math.PI}
      />
      
      {/* Magical sparkles everywhere */}
      <Sparkles count={120} scale={25} size={3} speed={0.3} opacity={0.4} color="#fcd34d" />
      
      <Environment preset="night" />
      <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
    </Canvas>
  );
};

export default MagicHeader3D;
