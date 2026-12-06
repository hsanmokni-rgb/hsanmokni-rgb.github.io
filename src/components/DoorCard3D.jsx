import React, { useState, forwardRef } from 'react';
import { motion } from 'framer-motion';

const DoorCard3D = forwardRef(function DoorCard3D(
  { door, index = 0, isOpening, isClosingTarget, isDimmed, onSelect },
  ref
) {
  const [isHovered, setIsHovered] = useState(false);

  // 3D pivot angle on right hinges (handle is on the left)
  const targetRotateY = isOpening ? 104 : isHovered ? 22 : 0;
  const doorNumber = String(index + 1).padStart(2, '0');

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={{
        opacity: isDimmed ? 0.22 : 1,
        scale: isDimmed ? 0.96 : 1,
      }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-[248px] flex flex-col items-center group"
    >
      {/* Overhead subtle gallery spotlight */}
      <div
        className="pointer-events-none w-32 h-3 -mb-1 rounded-full blur-md transition-opacity duration-300"
        style={{
          backgroundColor: door.accentHex,
          opacity: isHovered || isOpening ? 0.45 : 0.14,
        }}
      />

      {/* Modern Anodized Architectural Doorframe */}
      <button
        type="button"
        onClick={() => onSelect(door)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        aria-label={`Ouvrir la porte ${door.title}`}
        className="relative w-full aspect-[1/1.82] rounded-t-[20px] p-[8px] pb-0 bg-gradient-to-b from-[#252A36] via-[#181C25] to-[#11141B] border border-white/[0.09] shadow-[0_30px_70px_rgba(0,0,0,0.75)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EAB308] cursor-pointer text-left"
        style={{ perspective: '1400px' }}
      >
        {/* Outer brushed metallic edge highlight */}
        <div className="pointer-events-none absolute inset-0 rounded-t-[20px] border border-white/[0.06]" />

        {/* Inner doorway cavity + Luminous Depth Portal */}
        <div className="relative w-full h-full rounded-t-[13px] overflow-visible bg-[#050608] shadow-[inset_0_10px_32px_rgba(0,0,0,0.98)]">
          {/* Luminous interior revealed behind the door */}
          <motion.div
            animate={{
              opacity: isOpening ? 1 : isHovered ? 0.92 : 0.16,
            }}
            transition={{ duration: isOpening ? 0.45 : 0.3 }}
            className="absolute inset-0 rounded-t-[13px] overflow-hidden pointer-events-none"
          >
            {/* Radial depth portal */}
            <div
              className="absolute inset-0"
              style={{
                background: `radial-gradient(circle at 18% 48%, ${door.glowColor} 0%, rgba(234,179,8,0.22) 38%, rgba(10,12,17,0.98) 86%)`,
              }}
            />
            {/* Crisp light beam along opening left edge */}
            <div
              className="absolute inset-y-0 left-0 w-12 blur-md"
              style={{
                background: `linear-gradient(90deg, ${door.accentHex}AA, transparent)`,
              }}
            />
            {/* Subtle interior architectural grid & CTA */}
            <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
              <span className="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-[9px] font-bold uppercase tracking-[0.22em] text-white/85 backdrop-blur-sm">
                Porte {doorNumber}
              </span>
              <span className="mt-2 text-xs font-extrabold text-white tracking-tight">
                {door.projects.length} projets →
              </span>
            </div>
          </motion.div>

          {/* 3D Pivoting Modern Flush Door Leaf (Right hinges, left golden handle) */}
          <motion.div
            initial={isClosingTarget ? { rotateY: 96 } : false}
            animate={{ rotateY: targetRotateY }}
            transition={
              isOpening
                ? { duration: 0.68, ease: [0.22, 1, 0.36, 1] }
                : { type: 'spring', stiffness: 215, damping: 24 }
            }
            style={{
              transformOrigin: 'right center',
              transformStyle: 'preserve-3d',
              backgroundColor: door.color,
            }}
            className="relative z-10 w-full h-full rounded-t-[12px] flex flex-col justify-between p-4 select-none shadow-[inset_0_1px_1px_rgba(255,255,255,0.28),-8px_0_24px_rgba(0,0,0,0.5)] overflow-visible"
          >
            {/* Satin architectural surface gradient */}
            <div
              className="pointer-events-none absolute inset-0 rounded-t-[12px]"
              style={{
                background: `linear-gradient(155deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.02) 38%, rgba(0,0,0,0.34) 100%)`,
              }}
            />

            {/* Subtle top inset hairline frame */}
            <div className="pointer-events-none absolute inset-[7px] bottom-2 rounded-t-[8px] border border-white/[0.11]" />

            {/* Modern Vertical Architectural Fluting (Right Accent Strip) */}
            <div className="pointer-events-none absolute top-16 bottom-12 right-3.5 w-[22%] flex justify-between gap-[3px] opacity-35">
              {[0, 1, 2, 3, 4].map((slot) => (
                <div
                  key={slot}
                  className="flex-1 h-full rounded-full shadow-[inset_1px_0_2px_rgba(0,0,0,0.55),1px_0_0_rgba(255,255,255,0.12)]"
                  style={{ backgroundColor: door.colorDeep }}
                />
              ))}
            </div>

            {/* Sleek Vertical Luminous Glass Vision Slit */}
            <div className="pointer-events-none absolute top-16 bottom-12 right-[31%] w-[5px] rounded-full bg-[#090B10]/80 border border-white/15 overflow-hidden shadow-inner">
              <motion.div
                animate={{
                  opacity: isHovered || isOpening ? 0.95 : 0.42,
                }}
                transition={{ duration: 0.3 }}
                className="w-full h-full"
                style={{
                  background: `linear-gradient(180deg, transparent 0%, ${door.accentHex} 35%, #EAB308 65%, transparent 100%)`,
                }}
              />
            </div>

            {/* 3D slab thickness edge on the left side */}
            <div
              className="pointer-events-none absolute top-0 bottom-0 left-0 w-[10px]"
              style={{
                backgroundColor: door.colorDeep,
                transform: 'rotateY(-90deg)',
                transformOrigin: 'left center',
              }}
            />

            {/* Top Sleek Brushed-Gold Plaque (#EAB308) */}
            <div className="relative z-20 flex justify-center pt-1.5">
              <div className="relative w-full max-w-[178px] px-3 py-1.5 rounded-lg bg-gradient-to-b from-[#FDE047] via-[#EAB308] to-[#CA8A04] shadow-[0_6px_16px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.7)] border border-[#FEF9C3]/50 flex items-center justify-center gap-1.5">
                <span className="text-[9px] font-black text-[#713F12]/80 tracking-wider">
                  {doorNumber}
                </span>
                <span className="w-[1px] h-2.5 bg-[#713F12]/30" />
                <span className="text-[10px] font-extrabold tracking-wide text-[#111111] uppercase truncate">
                  {door.plaqueTitle}
                </span>
              </div>
            </div>

            {/* Middle Spacer + Contemporary Minimalist Left Gold Handle (#EAB308) */}
            <div className="relative z-20 flex-1 flex items-center justify-start">
              <div className="relative flex items-center -ml-0.5">
                {/* Sleek architectural rose plate */}
                <div className="w-4 h-12 rounded-md bg-gradient-to-b from-[#FEF08A] via-[#EAB308] to-[#A16207] shadow-[0_6px_14px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(255,255,255,0.7)] border border-[#FEF9C3]/40 flex flex-col items-center justify-between py-2">
                  <span className="w-1 h-1 rounded-full bg-[#713F12]/65" />
                  <span className="w-1.5 h-2 rounded-[2px] bg-[#713F12]/75" />
                </div>
                {/* Precision chamfered lever bar */}
                <motion.div
                  animate={{ rotate: isHovered || isOpening ? -9 : 0 }}
                  transition={{ type: 'spring', stiffness: 340, damping: 18 }}
                  style={{ transformOrigin: 'left center' }}
                  className="-ml-1.5 w-9 h-2.5 rounded-r-full rounded-l-sm bg-gradient-to-b from-[#FEF9C3] via-[#EAB308] to-[#A16207] shadow-[0_6px_12px_rgba(0,0,0,0.65)] border border-[#FEF9C3]/45"
                />
              </div>
            </div>

            {/* Bottom Minimalist Architectural Kickplate */}
            <div className="relative z-10 h-2 mx-1 rounded-sm bg-gradient-to-r from-black/40 via-white/10 to-black/40 border-t border-white/10" />
          </motion.div>
        </div>
      </button>

      {/* Architectural Threshold Base */}
      <div className="relative w-[104%] h-2.5 rounded-b-lg bg-gradient-to-b from-[#2A303D] to-[#14171F] border-x border-b border-white/[0.08] shadow-[0_10px_25px_rgba(0,0,0,0.75)]" />

      {/* Floor Ambient Light Spill on Hover */}
      <motion.div
        animate={{
          opacity: isHovered || isOpening ? 0.55 : 0.14,
          scaleX: isHovered || isOpening ? 1.08 : 0.85,
        }}
        transition={{ duration: 0.35 }}
        className="pointer-events-none w-3/4 h-4 -mt-1 rounded-full blur-lg"
        style={{ backgroundColor: door.accentHex }}
      />

      {/* Uniform Height Caption below door */}
      <div className="mt-3 text-center w-full px-1">
        <h3 className="text-sm sm:text-[15px] font-bold text-white tracking-tight group-hover:text-[#EAB308] transition-colors truncate">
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
