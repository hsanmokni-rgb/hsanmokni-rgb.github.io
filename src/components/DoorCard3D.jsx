import React, { useState, forwardRef } from 'react';
import { motion } from 'framer-motion';

const DoorCard3D = forwardRef(function DoorCard3D(
  { door, isOpening, isClosingTarget, isDimmed, onSelect },
  ref
) {
  const [isHovered, setIsHovered] = useState(false);

  // Determine door rotation angle:
  // - Opening click: swings wide open (+104deg) on right hinges
  // - Closing return target: starts open then animates shut (handled via keyframe/animate)
  // - Hover: cracks slightly open (+20deg)
  const targetRotateY = isOpening ? 104 : isHovered ? 20 : 0;

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={{
        opacity: isDimmed ? 0.25 : 1,
        scale: isDimmed ? 0.96 : 1,
      }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center group"
    >
      {/* Architectural Doorway Frame */}
      <button
        type="button"
        onClick={() => onSelect(door)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        aria-label={`Ouvrir la porte ${door.title}`}
        className="relative w-full max-w-[250px] aspect-[1/1.78] rounded-t-2xl p-[10px] pb-0 bg-[#1B1F28] border border-[#2A2E39] shadow-[0_28px_60px_rgba(0,0,0,0.65)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EAB308] cursor-pointer text-left"
        style={{ perspective: '1400px' }}
      >
        {/* Outer frame highlight */}
        <div className="pointer-events-none absolute inset-0 rounded-t-2xl border border-white/[0.06]" />

        {/* Inner doorway cavity + Portal Light */}
        <div className="relative w-full h-full rounded-t-xl overflow-visible bg-[#060709] shadow-[inset_0_8px_28px_rgba(0,0,0,0.95)]">
          {/* Luminous interior revealed behind the door */}
          <motion.div
            animate={{
              opacity: isOpening ? 1 : isHovered ? 0.85 : 0.12,
            }}
            transition={{ duration: isOpening ? 0.45 : 0.3 }}
            className="absolute inset-0 rounded-t-xl overflow-hidden pointer-events-none"
          >
            {/* Radial portal glow */}
            <div
              className="absolute inset-0"
              style={{
                background: `radial-gradient(circle at 22% 50%, ${door.glowColor} 0%, rgba(234,179,8,0.22) 38%, rgba(14,16,21,0.96) 85%)`,
              }}
            />
            {/* Warm vertical light beam along the opening edge */}
            <div
              className="absolute inset-y-0 left-0 w-10 blur-md"
              style={{
                background: `linear-gradient(90deg, ${door.accentHex}88, transparent)`,
              }}
            />
            {/* Subtle interior hint text visible when cracked open */}
            <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/70">
                Entrer
              </span>
              <span className="mt-1 text-xs font-extrabold text-white/90">
                {door.projects.length} projets
              </span>
            </div>
          </motion.div>

          {/* 3D Pivoting Door Slab (Right hinges, left golden handle) */}
          <motion.div
            initial={isClosingTarget ? { rotateY: 96 } : false}
            animate={{ rotateY: targetRotateY }}
            transition={
              isOpening
                ? { duration: 0.68, ease: [0.22, 1, 0.36, 1] }
                : { type: 'spring', stiffness: 210, damping: 24 }
            }
            style={{
              transformOrigin: 'right center',
              transformStyle: 'preserve-3d',
              backgroundColor: door.color,
            }}
            className="relative z-10 w-full h-full rounded-t-[10px] flex flex-col justify-between p-4 sm:p-5 select-none shadow-[inset_0_1px_1px_rgba(255,255,255,0.22),-6px_0_20px_rgba(0,0,0,0.45)]"
          >
            {/* Subtle vertical sheen gradient on door surface */}
            <div
              className="pointer-events-none absolute inset-0 rounded-t-[10px]"
              style={{
                background: `linear-gradient(135deg, rgba(255,255,255,0.14) 0%, transparent 45%, rgba(0,0,0,0.28) 100%)`,
              }}
            />

            {/* 3D thickness edge on the left side when door swings open */}
            <div
              className="pointer-events-none absolute top-0 bottom-0 left-0 w-[10px]"
              style={{
                backgroundColor: door.colorDeep,
                transform: 'rotateY(-90deg)',
                transformOrigin: 'left center',
              }}
            />

            {/* Top Golden Brass Plaque (#EAB308) */}
            <div className="relative z-10 flex justify-center pt-1">
              <div className="relative px-3 py-1.5 rounded-[5px] bg-gradient-to-b from-[#FACC15] via-[#EAB308] to-[#CA8A04] shadow-[0_3px_10px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.6)] border border-[#FEF08A]/40 min-w-[126px] text-center">
                {/* Tiny brass screws */}
                <span className="absolute left-1.5 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-[#713F12]/70" />
                <span className="absolute right-1.5 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-[#713F12]/70" />
                <span className="block text-[10px] sm:text-[11px] font-extrabold tracking-wide text-[#111111] uppercase px-1.5">
                  {door.plaqueTitle}
                </span>
              </div>
            </div>

            {/* Upper Recessed Architectural Molding Panel */}
            <div
              className="relative z-10 mx-2 my-3 flex-1 rounded-md border border-white/10 shadow-[inset_0_4px_12px_rgba(0,0,0,0.38),0_1px_0_rgba(255,255,255,0.12)]"
              style={{
                backgroundColor: door.colorDark,
                opacity: 0.72,
              }}
            >
              <div className="absolute inset-2 rounded border border-black/25" />
            </div>

            {/* Golden Handle Assembly on the LEFT (#EAB308) */}
            <div className="relative z-20 flex items-center justify-start my-1 -ml-1">
              <div className="relative flex items-center">
                {/* Escutcheon / Backplate */}
                <div className="w-4 h-11 rounded-full bg-gradient-to-b from-[#FDE047] via-[#EAB308] to-[#A16207] shadow-[0_4px_10px_rgba(0,0,0,0.55),inset_0_1px_1px_rgba(255,255,255,0.65)] flex flex-col items-center justify-between py-1.5">
                  <span className="w-1 h-1 rounded-full bg-[#713F12]/60" />
                  <span className="w-1.5 h-2 rounded-sm bg-[#713F12]/70" />
                </div>
                {/* Lever Handle */}
                <motion.div
                  animate={{ rotate: isHovered || isOpening ? -10 : 0 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                  style={{ transformOrigin: 'left center' }}
                  className=" -ml-2 w-8 h-2.5 rounded-full bg-gradient-to-b from-[#FEF08A] via-[#EAB308] to-[#A16207] shadow-[0_4px_10px_rgba(0,0,0,0.6)] border border-[#FEF08A]/40"
                />
              </div>
            </div>

            {/* Lower Recessed Architectural Molding Panel */}
            <div
              className="relative z-10 mx-2 my-3 flex-1 rounded-md border border-white/10 shadow-[inset_0_4px_12px_rgba(0,0,0,0.38),0_1px_0_rgba(255,255,255,0.12)]"
              style={{
                backgroundColor: door.colorDark,
                opacity: 0.72,
              }}
            >
              <div className="absolute inset-2 rounded border border-black/25" />
            </div>

            {/* Bottom Kickplate accent */}
            <div className="relative z-10 h-1.5 mx-1 rounded-full bg-black/25" />
          </motion.div>
        </div>
      </button>

      {/* Door threshold / step */}
      <div className="w-full max-w-[266px] h-3 rounded-b-lg bg-gradient-to-b from-[#2A2E39] to-[#181B22] border-x border-b border-[#374151]/50 shadow-lg" />

      {/* Caption below door */}
      <div className="mt-4 text-center max-w-[230px]">
        <h3 className="text-sm sm:text-base font-bold text-white tracking-tight group-hover:text-[#EAB308] transition-colors">
          {door.title}
        </h3>
        <p className="mt-1 text-xs text-[#9CA3AF] leading-relaxed">
          {door.projects.length} réalisations · Cliquer pour ouvrir
        </p>
      </div>
    </motion.div>
  );
});

export default DoorCard3D;
