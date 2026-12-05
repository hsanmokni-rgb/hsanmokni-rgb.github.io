import React, { useRef, useState, useEffect, useLayoutEffect } from 'react';
import { motion } from 'framer-motion';
import { DOORS } from '../data/portfolioData';
import DoorCard3D from './DoorCard3D';

export default function DoorsSection({
  onEnterDoor,
  returningDoorId,
  onReturnComplete,
  externalTriggerDoorId,
  onExternalTriggerHandled,
}) {
  const stageRef = useRef(null);
  const doorRefs = useRef({});
  const [openingDoorId, setOpeningDoorId] = useState(null);
  const [zoomOrigin, setZoomOrigin] = useState('50% 50%');

  const computeOriginForDoor = (doorId) => {
    const stageEl = stageRef.current;
    const doorEl = doorRefs.current[doorId];
    if (!stageEl || !doorEl) return '50% 50%';

    const stageRect = stageEl.getBoundingClientRect();
    const doorRect = doorEl.getBoundingClientRect();

    const relX =
      ((doorRect.left + doorRect.width / 2 - stageRect.left) / stageRect.width) * 100;
    const relY =
      ((doorRect.top + doorRect.height * 0.45 - stageRect.top) / stageRect.height) * 100;

    return `${relX.toFixed(2)}% ${relY.toFixed(2)}%`;
  };

  const handleSelectDoor = (door) => {
    if (openingDoorId) return;
    setZoomOrigin(computeOriginForDoor(door.id));
    setOpeningDoorId(door.id);

    setTimeout(() => {
      onEnterDoor(door);
      setOpeningDoorId(null);
    }, 700);
  };

  // Handle navbar clicks on a specific door while in the main page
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
  }, [externalTriggerDoorId]);

  // Compute transformOrigin before paint when returning from a door
  useLayoutEffect(() => {
    if (!returningDoorId) return;
    setZoomOrigin(computeOriginForDoor(returningDoorId));
  }, [returningDoorId]);

  useEffect(() => {
    if (!returningDoorId) return;
    const timer = setTimeout(() => {
      onReturnComplete?.();
    }, 620);
    return () => clearTimeout(timer);
  }, [returningDoorId, onReturnComplete]);

  return (
    <section
      id="doors"
      className="relative bg-[#0E1015] text-white py-24 sm:py-32 px-6 sm:px-10 lg:px-16 overflow-hidden"
    >
      {/* Ambient top separator glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[1px] bg-gradient-to-r from-transparent via-[#2A2E39] to-transparent" />

      <motion.div
        ref={stageRef}
        initial={returningDoorId ? { scale: 2.15, opacity: 0 } : false}
        animate={
          openingDoorId
            ? { scale: 2.7, opacity: 0 }
            : { scale: 1, opacity: 1 }
        }
        transition={{
          duration: openingDoorId ? 0.68 : 0.6,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{ transformOrigin: zoomOrigin }}
        className="relative z-10 max-w-6xl mx-auto"
      >
        {/* Centered Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 sm:mb-20"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-[#EAB308] mb-4">
            Domaines d’expertise
          </span>
          <h2 className="text-3xl sm:text-5xl md:text-[3.25rem] font-extrabold tracking-[-0.03em] text-white leading-tight">
            La magie opère derrière les portes
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#9CA3AF] max-w-xl mx-auto">
            Survolez une porte pour l’entr’ouvrir, puis cliquez pour explorer mes projets
            d’ingénierie et prototypes techniques.
          </p>
        </motion.div>

        {/* Horizontal 4-Door Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-7 items-end justify-items-center">
          {DOORS.map((door) => (
            <div key={door.id} className="w-full flex justify-center">
              <DoorCard3D
                ref={(el) => {
                  doorRefs.current[door.id] = el;
                }}
                door={door}
                isOpening={openingDoorId === door.id}
                isClosingTarget={returningDoorId === door.id}
                isDimmed={Boolean(openingDoorId && openingDoorId !== door.id)}
                onSelect={handleSelectDoor}
              />
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
