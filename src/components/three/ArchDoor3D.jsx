import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import {
  DOOR_W,
  DOOR_DEPTH,
  createPlaqueTexture,
  createRadialFloorTexture,
} from './doorGeometry';
import { portalVertexShader, portalFragmentShader } from './PortalGlowShader';

export default function ArchDoor3D({
  door,
  positionX,
  sharedGeometries,
  isOpening,
  isReturningTarget,
  isTransitionLocked,
  onSelect,
  onHoverChange,
}) {
  const pivotRef = useRef(null);
  const handleLeverRef = useRef(null);
  const pointLightRef = useRef(null);
  const floorSpillRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  const plaqueTexture = useMemo(
    () => createPlaqueTexture(door.plaqueTitle),
    [door.plaqueTitle]
  );

  const floorSpillTexture = useMemo(() => createRadialFloorTexture(), []);

  // Ensure textures stay uploaded cleanly across React StrictMode remounts
  useEffect(() => {
    plaqueTexture.needsUpdate = true;
    floorSpillTexture.needsUpdate = true;
  }, [plaqueTexture, floorSpillTexture]);

  const portalMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uIntensity: { value: isReturningTarget ? 2.1 : 0 },
          uTime: { value: 0 },
        },
        vertexShader: portalVertexShader,
        fragmentShader: portalFragmentShader,
        transparent: true,
        depthWrite: false,
        toneMapped: false,
        side: THREE.DoubleSide,
      }),
    []
  );

  // Subtle breathing shimmer on portal shader
  useFrame((_, delta) => {
    portalMaterial.uniforms.uTime.value += delta;
  });

  // Hover micro-opening (6.5deg) + thin warm light leak
  useEffect(() => {
    if (isTransitionLocked || isOpening || isReturningTarget) return;
    const pivot = pivotRef.current;
    const lever = handleLeverRef.current;
    const light = pointLightRef.current;
    const spill = floorSpillRef.current;
    if (!pivot || !light || !spill) return;

    gsap.killTweensOf([pivot.rotation, portalMaterial.uniforms.uIntensity, light, spill.material]);
    if (lever) gsap.killTweensOf(lever.rotation);

    if (hovered) {
      gsap.to(pivot.rotation, {
        y: 0.115,
        duration: 0.38,
        ease: 'power2.out',
      });
      if (lever) {
        gsap.to(lever.rotation, {
          z: -0.14,
          duration: 0.25,
          ease: 'power2.out',
        });
      }
      gsap.to(portalMaterial.uniforms.uIntensity, {
        value: 0.55,
        duration: 0.35,
        ease: 'power2.out',
      });
      gsap.to(light, {
        intensity: 1.6,
        duration: 0.35,
        ease: 'power2.out',
      });
      gsap.to(spill.material, {
        opacity: 0.16,
        duration: 0.35,
      });
    } else {
      gsap.to(pivot.rotation, {
        y: 0,
        duration: 0.45,
        ease: 'power2.inOut',
      });
      if (lever) {
        gsap.to(lever.rotation, {
          z: 0,
          duration: 0.35,
          ease: 'power2.out',
        });
      }
      gsap.to(portalMaterial.uniforms.uIntensity, {
        value: 0,
        duration: 0.38,
        ease: 'power2.inOut',
      });
      gsap.to(light, {
        intensity: 0,
        duration: 0.38,
        ease: 'power2.inOut',
      });
      gsap.to(spill.material, {
        opacity: 0,
        duration: 0.38,
      });
    }
  }, [hovered, isTransitionLocked, isOpening, isReturningTarget, portalMaterial]);

  // Click opening sequence: Phase 1 (0.0 -> 0.65s) & Phase 2 (0.15 -> 0.75s)
  useEffect(() => {
    if (!isOpening) return;
    const pivot = pivotRef.current;
    const lever = handleLeverRef.current;
    const light = pointLightRef.current;
    const spill = floorSpillRef.current;
    if (!pivot || !light || !spill) return;

    const tl = gsap.timeline();

    // Phase 1: swing inward on left hinges
    tl.to(
      pivot.rotation,
      {
        y: Math.PI * 0.45,
        duration: 0.65,
        ease: 'power2.inOut',
      },
      0
    );

    if (lever) {
      tl.to(lever.rotation, { z: -0.22, duration: 0.18, ease: 'power2.out' }, 0).to(
        lever.rotation,
        { z: 0, duration: 0.25, ease: 'power2.inOut' },
        0.22
      );
    }

    // Phase 2: progressive warm golden-white light + halo buildup
    tl.to(
      portalMaterial.uniforms.uIntensity,
      {
        value: 2.15,
        duration: 0.6,
        ease: 'power2.out',
      },
      0.15
    );
    tl.to(
      light,
      {
        intensity: 7.5,
        duration: 0.6,
        ease: 'power2.out',
      },
      0.15
    );
    tl.to(
      spill.material,
      {
        opacity: 0.55,
        duration: 0.6,
        ease: 'power2.out',
      },
      0.15
    );

    return () => {
      tl.kill();
    };
  }, [isOpening, portalMaterial]);

  // Reverse close animation when returning from a project view
  useEffect(() => {
    if (!isReturningTarget) return;
    const pivot = pivotRef.current;
    const light = pointLightRef.current;
    const spill = floorSpillRef.current;
    if (!pivot || !light || !spill) return;

    // Start wide open & brightly lit
    pivot.rotation.y = Math.PI * 0.45;
    portalMaterial.uniforms.uIntensity.value = 2.15;
    light.intensity = 7.5;
    spill.material.opacity = 0.55;

    const tl = gsap.timeline();
    tl.to(
      portalMaterial.uniforms.uIntensity,
      {
        value: 0,
        duration: 0.62,
        ease: 'power2.inOut',
      },
      0.12
    );
    tl.to(
      light,
      {
        intensity: 0,
        duration: 0.62,
        ease: 'power2.inOut',
      },
      0.12
    );
    tl.to(
      spill.material,
      {
        opacity: 0,
        duration: 0.62,
        ease: 'power2.inOut',
      },
      0.12
    );
    tl.to(
      pivot.rotation,
      {
        y: 0,
        duration: 0.68,
        ease: 'power2.inOut',
      },
      0.18
    );

    return () => {
      tl.kill();
    };
  }, [isReturningTarget, portalMaterial]);

  const handlePointerOver = (e) => {
    e.stopPropagation();
    if (isTransitionLocked) return;
    setHovered(true);
    onHoverChange?.(door.id);
    document.body.style.cursor = 'pointer';
  };

  const handlePointerOut = (e) => {
    e.stopPropagation();
    setHovered(false);
    onHoverChange?.(null);
    document.body.style.cursor = 'auto';
  };

  const handleClick = (e) => {
    e.stopPropagation();
    if (isTransitionLocked) return;
    document.body.style.cursor = 'auto';
    onSelect(door, positionX);
  };

  return (
    <group position={[positionX, 0, 0]}>
      {/* Dark Matte Arched Wall Surround (#1E222B) */}
      <mesh
        geometry={sharedGeometries.frameGeo}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color="#1E222B"
          roughness={0.85}
          metalness={0.08}
        />
      </mesh>

      {/* Dark Recessed Interior Alcove strictly tucked behind the arched doorframe */}
      <mesh position={[0, 1.4, -0.68]} receiveShadow>
        <boxGeometry args={[DOOR_W + 0.06, 2.75, 1.15]} />
        <meshStandardMaterial color="#0A0C10" roughness={0.95} metalness={0.05} />
      </mesh>

      {/* Luminous GLSL Warm Portal Plane inside the embrasure */}
      <mesh
        geometry={sharedGeometries.portalGeo}
        material={portalMaterial}
        position={[0, 0, -0.13]}
      />

      {/* Real PointLight casting warm golden-white specular highlights on door edge & gold handle */}
      <pointLight
        ref={pointLightRef}
        position={[0.28, 1.38, -0.05]}
        color="#FFE28A"
        intensity={0}
        distance={5.2}
        decay={2}
      />

      {/* Warm floor spill light right in front of the threshold */}
      <mesh
        ref={floorSpillRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0.1, 0.004, 0.78]}
      >
        <planeGeometry args={[2.1, 2.0]} />
        <meshBasicMaterial
          map={floorSpillTexture}
          transparent
          opacity={0}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* LEFT-HINGE PIVOT GROUP (x = -DOOR_W / 2) */}
      <group ref={pivotRef} position={[-DOOR_W / 2, 0, 0.02]}>
        {/* Main Smooth Satin Arched Door Leaf */}
        <mesh
          geometry={sharedGeometries.doorGeo}
          castShadow
          receiveShadow
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
          onClick={handleClick}
        >
          <meshStandardMaterial
            color={door.color}
            roughness={0.45}
            metalness={0.1}
          />
        </mesh>

        {/* Top Golden Rectangular Plaque (#E5BE46) */}
        <group position={[DOOR_W / 2, 2.1, DOOR_DEPTH / 2 + 0.012]}>
          <mesh castShadow>
            <boxGeometry args={[0.84, 0.21, 0.016]} />
            <meshStandardMaterial
              color="#E5BE46"
              emissive="#E5BE46"
              emissiveIntensity={0.14}
              metalness={0.68}
              roughness={0.25}
            />
          </mesh>
          {/* Engraved text face */}
          <mesh position={[0, 0, 0.009]}>
            <planeGeometry args={[0.82, 0.2]} />
            <meshStandardMaterial
              map={plaqueTexture}
              emissive="#E5BE46"
              emissiveMap={plaqueTexture}
              emissiveIntensity={0.22}
              metalness={0.35}
              roughness={0.32}
            />
          </mesh>
        </group>

        {/* Minimalist Golden Lever Handle (#D4AF37) on the RIGHT edge at mid-height */}
        <group position={[DOOR_W - 0.14, 1.28, DOOR_DEPTH / 2 + 0.01]}>
          {/* Backplate / Platine */}
          <mesh castShadow>
            <boxGeometry args={[0.058, 0.18, 0.016]} />
            <meshStandardMaterial
              color="#D4AF37"
              emissive="#D4AF37"
              emissiveIntensity={0.15}
              metalness={0.78}
              roughness={0.22}
            />
          </mesh>
          {/* Spindle */}
          <mesh position={[0, 0.02, 0.026]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.016, 0.016, 0.05, 20]} />
            <meshStandardMaterial
              color="#D4AF37"
              emissive="#D4AF37"
              emissiveIntensity={0.12}
              metalness={0.82}
              roughness={0.22}
            />
          </mesh>
          {/* Pivoting Lever Arm */}
          <group ref={handleLeverRef} position={[0, 0.02, 0.05]}>
            <mesh position={[-0.08, 0, 0]} castShadow>
              <boxGeometry args={[0.175, 0.026, 0.024]} />
              <meshStandardMaterial
                color="#D4AF37"
                emissive="#D4AF37"
                emissiveIntensity={0.16}
                metalness={0.8}
                roughness={0.22}
              />
            </mesh>
            {/* Rounded cap tip */}
            <mesh position={[-0.168, 0, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
              <cylinderGeometry args={[0.013, 0.013, 0.024, 16]} />
              <meshStandardMaterial
                color="#D4AF37"
                emissive="#D4AF37"
                emissiveIntensity={0.16}
                metalness={0.8}
                roughness={0.22}
              />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
}
