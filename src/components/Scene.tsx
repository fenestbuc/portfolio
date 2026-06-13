"use client";

import React, { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Network() {
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const mouseRef = useRef(new THREE.Vector3(0, 0, 0));
  const targetMouse = useRef(new THREE.Vector3(0, 0, 0));

  const count = 150;
  const maxDistance = 2.0;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 15;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 15;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return arr;
  }, []);

  const velocities = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 0.02;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 0.02;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 0.02;
    }
    return arr;
  }, []);

  // Max lines = count * (count - 1) / 2
  const maxLines = (count * (count - 1)) / 2;
  const linePositions = useMemo(() => new Float32Array(maxLines * 6), [maxLines]);
  const lineColors = useMemo(() => new Float32Array(maxLines * 6), [maxLines]);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      targetMouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", onMouseMove);
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, []);

  useFrame((state) => {
    if (!pointsRef.current || !linesRef.current) return;

    // Smooth mouse follow
    mouseRef.current.lerp(targetMouse.current, 0.1);
    
    // Project mouse to 3D space loosely
    const mouse3D = new THREE.Vector3(mouseRef.current.x * 10, mouseRef.current.y * 10, 0);

    const pos = pointsRef.current.geometry.attributes.position.array as Float32Array;
    let lineIdx = 0;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      
      // Basic movement
      pos[i3] += velocities[i3];
      pos[i3 + 1] += velocities[i3 + 1];
      pos[i3 + 2] += velocities[i3 + 2];

      // Mouse repulsion
      const dx = pos[i3] - mouse3D.x;
      const dy = pos[i3 + 1] - mouse3D.y;
      const distToMouse = Math.sqrt(dx * dx + dy * dy);
      
      if (distToMouse < 3.0) {
        const force = (3.0 - distToMouse) * 0.01;
        pos[i3] += (dx / distToMouse) * force;
        pos[i3 + 1] += (dy / distToMouse) * force;
      }

      // Bounds check
      if (Math.abs(pos[i3]) > 7.5) velocities[i3] *= -1;
      if (Math.abs(pos[i3 + 1]) > 7.5) velocities[i3 + 1] *= -1;
      if (Math.abs(pos[i3 + 2]) > 5) velocities[i3 + 2] *= -1;

      // Connections
      for (let j = i + 1; j < count; j++) {
        const j3 = j * 3;
        const distSq = 
          Math.pow(pos[i3] - pos[j3], 2) + 
          Math.pow(pos[i3 + 1] - pos[j3 + 1], 2) + 
          Math.pow(pos[i3 + 2] - pos[j3 + 2], 2);

        if (distSq < maxDistance * maxDistance) {
          const dist = Math.sqrt(distSq);
          const alpha = 1.0 - dist / maxDistance;
          
          linePositions[lineIdx * 6] = pos[i3];
          linePositions[lineIdx * 6 + 1] = pos[i3 + 1];
          linePositions[lineIdx * 6 + 2] = pos[i3 + 2];
          linePositions[lineIdx * 6 + 3] = pos[j3];
          linePositions[lineIdx * 6 + 4] = pos[j3 + 1];
          linePositions[lineIdx * 6 + 5] = pos[j3 + 2];

          // Color fade based on distance
          const colorVal = 0.3 * alpha;
          for(let k=0; k<6; k++) lineColors[lineIdx * 6 + k] = colorVal;
          
          lineIdx++;
        }
      }
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true;
    
    linesRef.current.geometry.setDrawRange(0, lineIdx * 2);
    linesRef.current.geometry.attributes.position.needsUpdate = true;
    linesRef.current.geometry.attributes.color.needsUpdate = true;
    
    const time = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = time * 0.02;
    linesRef.current.rotation.y = time * 0.02;
  });

  return (
    <group>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
            count={count}
          />
        </bufferGeometry>
        <pointsMaterial size={0.03} color="#ffffff" transparent opacity={0.6} sizeAttenuation />
      </points>
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[lineColors, 3]} />
        </bufferGeometry>
        <lineBasicMaterial vertexColors transparent opacity={1} depthWrite={false} blending={THREE.AdditiveBlending} />
      </lineSegments>
    </group>
  );
}

export default function Scene() {
  return (
    <div className="absolute inset-0 z-0 opacity-40">
      <Canvas camera={{ position: [0, 0, 8], fov: 60 }} gl={{ antialias: true, alpha: true }}>
        <Network />
      </Canvas>
    </div>
  );
}