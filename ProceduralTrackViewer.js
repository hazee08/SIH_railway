// src/components/ProceduralTrackViewer.js
"use client";

import React, { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

// Constants translated from the original script
const SEGMENT_LENGTH = 200;
const GENERATION_THRESHOLD = 300;
const CLEANUP_THRESHOLD = 400;

// Colors translated from the original script
const RED_COLOR = new THREE.Color(0xff0000);
const GRAY_COLOR = new THREE.Color(0xaaaaaa);

/**
 * This is the core logic component. It uses the useFrame hook to run code on every single frame,
 * which is how we create the animation and procedural generation.
 */
function SceneController({ isMoving, anomalyActive, onSetAnomalySegment }) {
  const { scene, camera } = useThree(); // Hook to get access to the scene and camera
  const trackSegments = useRef([]);
  const lastGeneratedZ = useRef(0);

  // useMemo is used to create complex objects once, preventing recalculation on every render
  const sleeperGeo = useMemo(() => new THREE.BoxGeometry(12, 0.5, 2), []);
  const sleeperMat = useMemo(() => new THREE.MeshLambertMaterial({ color: 0x8d6e63 }), []);
  const groundMat = useMemo(() => new THREE.MeshLambertMaterial({ color: 0x4CAF50 }), []);

  // This is the addTrackSegment function, adapted for our component
  const addTrackSegment = (startZ) => {
    const points = [];
    for (let i = 0; i <= 100; i++) {
        const z = startZ - (i / 100) * SEGMENT_LENGTH;
        const x = Math.sin(z / 50) * 5;
        points.push(new THREE.Vector3(x, 2, z));
    }
    
    const path = new THREE.CatmullRomCurve3(points);
    const pathPoints = path.getPoints(100);

    // Ground
    const groundGeo = new THREE.PlaneGeometry(100, SEGMENT_LENGTH);
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.z = startZ - (SEGMENT_LENGTH / 2);
    scene.add(ground);

    // Sleepers
    const sleepers = new THREE.Group();
    for (let i = 0; i < pathPoints.length; i += 5) {
        const sleeper = new THREE.Mesh(sleeperGeo, sleeperMat);
        const point = pathPoints[i];
        const tangent = path.getTangent(i / pathPoints.length);
        sleeper.position.copy(point);
        sleeper.position.y -= 0.25;
        sleeper.lookAt(point.clone().add(tangent));
        sleepers.add(sleeper);
    }
    scene.add(sleepers);

    // Rails
    const railShape = new THREE.Shape();
    railShape.moveTo(-0.2, 0); railShape.lineTo(0.2, 0);
    railShape.lineTo(0.2, 0.5); railShape.lineTo(-0.2, 0.5); railShape.lineTo(-0.2, 0);
    const extrudeSettings = { steps: 100, bevelEnabled: false, extrudePath: path };
    const railGeo = new THREE.ExtrudeGeometry(railShape, extrudeSettings);
    const railMat = new THREE.MeshLambertMaterial({ vertexColors: true });
    
    const colors = [];
    for (let i = 0; i < railGeo.attributes.position.count; i++) {
        colors.push(GRAY_COLOR.r, GRAY_COLOR.g, GRAY_COLOR.b);
    }
    railGeo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

    const railLeft = new THREE.Mesh(railGeo, railMat);
    const railRight = new THREE.Mesh(railGeo.clone(), railMat);
    railLeft.position.x = -5;
    railRight.position.x = 5;
    scene.add(railLeft, railRight);

    const segment = { ground, sleepers, railLeft, railRight, endZ: startZ - SEGMENT_LENGTH };
    trackSegments.current.push(segment);
    lastGeneratedZ.current = segment.endZ;
  };

  // Initial setup using useEffect, which runs once when the component mounts
  // This replaces the first part of the original init() function
  useState(() => {
    addTrackSegment(0);
    addTrackSegment(-SEGMENT_LENGTH);
  });
  
  // The main animation loop, translated into useFrame
  useFrame(() => {
    if (isMoving) {
      const speed = 0.5;
      camera.position.z -= speed;
      camera.position.x = Math.sin(camera.position.z / 50) * 5;

      // Generate new segments when camera gets close to the end
      if (camera.position.z < lastGeneratedZ.current + GENERATION_THRESHOLD) {
          addTrackSegment(lastGeneratedZ.current);
      }

      // Clean up old segments that are far behind the camera
      while (trackSegments.current.length > 0 && trackSegments.current[0].endZ > camera.position.z + CLEANUP_THRESHOLD) {
          const segment = trackSegments.current.shift();
          scene.remove(segment.ground, segment.sleepers, segment.railLeft, segment.railRight);
          // Dispose geometry and materials to free up memory
          segment.ground.geometry.dispose();
          segment.sleepers.children.forEach(s => s.geometry.dispose());
          segment.railLeft.geometry.dispose();
          segment.railRight.geometry.dispose();
      }
    }

    // When an anomaly is triggered, find the current segment
    if (anomalyActive) {
      const currentSegment = trackSegments.current.find(seg => seg.endZ < camera.position.z && seg.endZ + SEGMENT_LENGTH > camera.position.z);
      onSetAnomalySegment(currentSegment);
    }
  });

  return null; // This component doesn't render any visible JSX, it just manipulates the scene
}

/**
 * This component handles the blinking effect for the anomaly.
 */
function AnomalyController({ anomalySegment }) {
    const blinkClock = useRef(new THREE.Clock());

    useFrame(() => {
        if (anomalySegment) {
            const time = blinkClock.current.getElapsedTime();
            const isRed = Math.floor(time * 2) % 2 === 0;
            const color = isRed ? RED_COLOR : GRAY_COLOR;

            const geometries = [anomalySegment.railLeft.geometry, anomalySegment.railRight.geometry];
            geometries.forEach(geometry => {
                const colors = geometry.attributes.color;
                for (let i = 0; i < colors.count; i++) {
                    colors.setXYZ(i, color.r, color.g, color.b);
                }
                colors.needsUpdate = true;
            });
        }
    });
    return null;
}


/**
 * This is the main component you will import into your page.
 * It sets up the canvas, state, and UI button.
 */
export default function ProceduralTrackViewer() {
  const [isMoving, setIsMoving] = useState(true);
  const [anomalyActive, setAnomalyActive] = useState(false);
  const [anomalySegment, setAnomalySegment] = useState(null);

  const handleTriggerAnomaly = () => {
    setIsMoving(false);
    setAnomalyActive(true);
  };

  return (
    <div className="relative w-full h-[600px] rounded-lg overflow-hidden">
      <Canvas
        camera={{ position: [0, 5, 50], fov: 75 }}
        onCreated={({ scene }) => {
          scene.background = new THREE.Color(0x87CEEB);
          scene.fog = new THREE.Fog(0x87CEEB, 100, 400);
        }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[50, 50, -50]} intensity={0.8} />
        
        <SceneController 
          isMoving={isMoving} 
          anomalyActive={anomalyActive} 
          onSetAnomalySegment={setAnomalySegment}
        />

        {anomalyActive && <AnomalyController anomalySegment={anomalySegment} />}
      </Canvas>
      <div className="absolute top-4 w-full text-center text-gray-800 font-mono text-lg">
        RAIL-GUARD: Infinite Digital Twin
      </div>
      <button
        onClick={handleTriggerAnomaly}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 px-5 py-2.5 bg-red-600 text-white font-semibold rounded-md shadow-lg hover:bg-red-700 transition-colors"
      >
        TRIGGER ANOMALY
      </button>
    </div>
  );
}