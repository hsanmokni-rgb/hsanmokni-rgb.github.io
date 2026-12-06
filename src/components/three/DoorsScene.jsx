import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';
import gsap from 'gsap';
import ArchDoor3D from './ArchDoor3D';
import {
  createArchedDoorGeometry,
  createArchedFrameGeometry,
  createArchedPortalGeometry,
} from './doorGeometry';

const DOOR_POSITIONS_X = [-3.15, -1.05, 1.05, 3.15];

function CameraRig({ openingDoor, returningDoor, doors, onTransitionFade }) {
  const { camera, size, pointer } = useThree();
  const lookTarget = useRef(new THREE.Vector3(0, 1.4, 0));
  const isAnimating = useRef(false);

  // Compute responsive base Z distance so the 4 enlarged, well-spaced doors fill the view cleanly
  const baseZ = useMemo(() => {
    const aspect = size.width / Math.max(size.height, 1);
    return Math.max(5.05, 8.75 / (2 * 0.4142 * Math.max(aspect, 0.68)));
  }, [size.width, size.height]);

  const basePos = useMemo(() => new THREE.Vector3(0.1, 1.44, baseZ), [baseZ]);

  // Keep default framing updated when idle & resize occurs
  useEffect(() => {
    if (!openingDoor && !returningDoor && !isAnimating.current) {
      camera.position.copy(basePos);
      lookTarget.current.set(0, 1.38, 0);
      camera.lookAt(lookTarget.current);
    }
  }, [basePos, camera, openingDoor, returningDoor]);

  // Subtle ambient parallax when idle
  useFrame(() => {
    if (isAnimating.current || openingDoor || returningDoor) return;
    const targetX = basePos.x + pointer.x * 0.16;
    const targetY = basePos.y + pointer.y * 0.07;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.06);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.06);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, basePos.z, 0.06);
    camera.lookAt(lookTarget.current);
  });

  // Phase 3 (0.55s -> 0.92s): smooth forward travelling into the luminous doorway
  useEffect(() => {
    if (!openingDoor) return;
    const idx = doors.findIndex((d) => d.id === openingDoor.id);
    if (idx === -1) return;
    const targetX = DOOR_POSITIONS_X[idx];

    isAnimating.current = true;
    const tl = gsap.timeline({
      onUpdate: () => {
        camera.lookAt(lookTarget.current);
      },
    });

    tl.to(
      camera.position,
      {
        x: targetX,
        y: 1.42,
        z: 0.72,
        duration: 0.42,
        ease: 'power2.inOut',
      },
      0.52
    );
    tl.to(
      lookTarget.current,
      {
        x: targetX,
        y: 1.42,
        z: -1.8,
        duration: 0.42,
        ease: 'power2.inOut',
      },
      0.52
    );
    tl.call(() => onTransitionFade?.(true), [], 0.72);

    return () => {
      tl.kill();
    };
  }, [openingDoor, doors, camera, onTransitionFade]);

  // Reverse animation on Return: pull back from doorway to gallery overview
  useEffect(() => {
    if (!returningDoor) return;
    const idx = doors.findIndex((d) => d.id === returningDoor);
    if (idx === -1) return;
    const startX = DOOR_POSITIONS_X[idx];

    isAnimating.current = true;
    camera.position.set(startX, 1.42, 0.72);
    lookTarget.current.set(startX, 1.42, -1.8);
    camera.lookAt(lookTarget.current);

    const tl = gsap.timeline({
      onUpdate: () => {
        camera.lookAt(lookTarget.current);
      },
      onComplete: () => {
        isAnimating.current = false;
      },
    });

    tl.to(
      camera.position,
      {
        x: basePos.x,
        y: basePos.y,
        z: basePos.z,
        duration: 0.72,
        ease: 'power2.inOut',
      },
      0
    );
    tl.to(
      lookTarget.current,
      {
        x: 0,
        y: 1.38,
        z: 0,
        duration: 0.72,
        ease: 'power2.inOut',
      },
      0
    );

    return () => {
      tl.kill();
      isAnimating.current = false;
    };
  }, [returningDoor, doors, basePos, camera]);

  return null;
}

function SceneContent({
  doors,
  openingDoor,
  returningDoorId,
  onSelectDoor,
  onHoverDoor,
  onTransitionFade,
}) {
  const sharedGeometries = useMemo(() => {
    return {
      doorGeo: createArchedDoorGeometry(),
      frameGeo: createArchedFrameGeometry(),
      portalGeo: createArchedPortalGeometry(),
    };
  }, []);

  return (
    <>
      <color attach="background" args={['#16191F']} />
      <fog attach="fog" args={['#16191F', 11, 26]} />

      {/* Dimmed studio ambient + directional key, front fill & cool rim lighting */}
      <ambientLight intensity={0.7} color="#E2E8F0" />
      <directionalLight
        position={[3.8, 7.2, 5.5]}
        intensity={1.2}
        color="#F8FAFC"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={20}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={5}
        shadow-camera-bottom={-1}
      />
      <directionalLight
        position={[0, 2.8, 7.5]}
        intensity={0.75}
        color="#F1F5F9"
      />
      <directionalLight
        position={[-4.5, 4.5, 3.5]}
        intensity={0.5}
        color="#94A3B8"
      />

      {/* Matte dark floor plane catching shadows & warm doorway spill */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[40, 30]} />
        <meshStandardMaterial
          color="#16191F"
          roughness={0.82}
          metalness={0.14}
        />
      </mesh>

      {/* 4 Aligned Arched Swing Doors */}
      <group position={[0, 0, 0]}>
        {doors.map((door, index) => (
          <ArchDoor3D
            key={door.id}
            door={door}
            positionX={DOOR_POSITIONS_X[index]}
            sharedGeometries={sharedGeometries}
            isOpening={openingDoor?.id === door.id}
            isReturningTarget={returningDoorId === door.id}
            isTransitionLocked={Boolean(openingDoor)}
            onSelect={onSelectDoor}
            onHoverChange={onHoverDoor}
          />
        ))}
      </group>

      <CameraRig
        openingDoor={openingDoor}
        returningDoor={returningDoorId}
        doors={doors}
        onTransitionFade={onTransitionFade}
      />

      {/* Subtle Bloom for the warm golden doorway light (#FFF3C4 -> #FFE28A -> #F6D365) */}
      <EffectComposer multisampling={4}>
        <Bloom
          mipmapBlur
          luminanceThreshold={0.92}
          luminanceSmoothing={0.25}
          intensity={0.75}
        />
      </EffectComposer>
    </>
  );
}

export default function DoorsScene({
  doors,
  openingDoor,
  returningDoorId,
  onSelectDoor,
  onHoverDoor,
}) {
  const [fadeWarm, setFadeWarm] = useState(false);

  useEffect(() => {
    if (!openingDoor) {
      setFadeWarm(false);
    }
  }, [openingDoor]);

  return (
    <div className="relative w-full h-[520px] sm:h-[600px] lg:h-[650px]">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ fov: 45, near: 0.1, far: 50, position: [0.1, 1.44, 5.1] }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <SceneContent
          doors={doors}
          openingDoor={openingDoor}
          returningDoorId={returningDoorId}
          onSelectDoor={onSelectDoor}
          onHoverDoor={onHoverDoor}
          onTransitionFade={setFadeWarm}
        />
      </Canvas>

      {/* Warm golden-dark portal crossfade at end of Phase 3 */}
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
          fadeWarm ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'radial-gradient(circle at center, rgba(255,243,196,0.28) 0%, rgba(22,25,31,0.96) 75%)',
        }}
      />
    </div>
  );
}
