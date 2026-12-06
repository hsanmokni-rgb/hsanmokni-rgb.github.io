import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { DOORS } from '../data/portfolioData';
import DoorsScene from './three/DoorsScene';

export default function DoorsSection({
  onEnterDoor,
  returningDoorId,
  onReturnComplete,
  externalTriggerDoorId,
  onExternalTriggerHandled,
}) {
  const [openingDoor, setOpeningDoor] = useState(null);
  const [hoveredDoorId, setHoveredDoorId] = useState(null);

  const handleSelectDoor = useCallback(
    (door) => {
      if (openingDoor) return;
      setOpeningDoor(door);

      // Wait for Phase 1 (0->0.65s), Phase 2 (0.15->0.75s) and Phase 3 camera travelling (0.52->0.94s)
      setTimeout(() => {
        onEnterDoor(door);
        setOpeningDoor(null);
      }, 940);
    },
    [openingDoor, onEnterDoor]
  );

  // Handle navbar clicks on a specific door while on main landing page
  useEffect(() => {
    if (!externalTriggerDoorId) return;
    const targetDoor = DOORS.find((d) => d.id === externalTriggerDoorId);
    if (targetDoor) {
      const timer = setTimeout(() => {
        handleSelectDoor(targetDoor);
        onExternalTriggerHandled?.();
      }, 420);
      return () => clearTimeout(timer);
    }
  }, [externalTriggerDoorId, handleSelectDoor, onExternalTriggerHandled]);

  // Clear returning state once reverse GSAP camera + closing animation completes
  useEffect(() => {
    if (!returningDoorId) return;
    const timer = setTimeout(() => {
      onReturnComplete?.();
    }, 880);
    return () => clearTimeout(timer);
  }, [returningDoorId, onReturnComplete]);

  return (
    <section
      id="doors"
      className="relative bg-[#16191F] text-[#F8FAFC] pt-28 sm:pt-32 pb-16 sm:pb-24 overflow-hidden"
    >
      {/* Top & bottom subtle gradient blend with #0E1015 sections */}
      <div className="pointer-events-none absolute top-0 inset-x-0 h-16 bg-gradient-to-b from-[#0E1015] to-transparent z-10" />
      <div className="pointer-events-none absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-[#0E1015] to-transparent z-10" />

      {/* Centered Scene Title */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="relative z-20 text-center px-6 max-w-4xl mx-auto mb-2"
      >
        <span className="inline-block text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#E5BE46] mb-3">
          Domaines d’expertise
        </span>
        <h2 className="text-3xl sm:text-5xl md:text-[3.25rem] font-extrabold tracking-[-0.03em] text-[#F8FAFC] leading-tight">
          La magie opère derrière les portes
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[#9CA3AF] max-w-xl mx-auto">
          Survolez une porte pour l’entr’ouvrir, puis cliquez pour explorer mes projets.
        </p>
      </motion.div>

      {/* Interactive WebGL Three.js / R3F / GSAP 3D Arched Doors Scene */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto -mt-4">
        <DoorsScene
          doors={DOORS}
          openingDoor={openingDoor}
          returningDoorId={returningDoorId}
          onSelectDoor={handleSelectDoor}
          onHoverDoor={setHoveredDoorId}
        />
      </div>

      {/* Subtle quick-select pills below the 3D floor (accessible & responsive helper) */}
      <div className="relative z-20 max-w-4xl mx-auto px-6 mt-2 flex flex-wrap items-center justify-center gap-2.5">
        {DOORS.map((door) => {
          const isHighlighted = hoveredDoorId === door.id || openingDoor?.id === door.id;
          return (
            <button
              key={door.id}
              type="button"
              onClick={() => handleSelectDoor(door)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold border transition-all duration-200 cursor-pointer ${
                isHighlighted
                  ? 'bg-[#1E222B] border-[#E5BE46] text-[#F8FAFC] shadow-[0_0_18px_rgba(229,190,70,0.22)]'
                  : 'bg-[#181B22]/90 border-[#2A2E39] text-[#9CA3AF] hover:text-[#F8FAFC] hover:border-[#3D4353]'
              }`}
            >
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: door.color }}
              />
              <span>{door.title}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
