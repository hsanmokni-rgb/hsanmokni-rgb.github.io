import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDownRight, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function HeroSection({ onStartProject, onSeeWork }) {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.rotatingRoles.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const currentRole = PROFILE.rotatingRoles[roleIndex];

  return (
    <section
      id="hero"
      className="relative min-h-screen bg-[#F4F4F6] text-[#111111] flex items-center pt-28 pb-20 lg:py-28 px-6 sm:px-10 lg:px-16 overflow-hidden"
    >
      {/* Subtle architectural background ambient shapes */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/70 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 -left-20 w-80 h-80 rounded-full bg-[#2563EB]/[0.04] blur-3xl" />

      <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 flex flex-col items-start"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2.5 bg-white px-4 py-2 rounded-full shadow-[0_8px_24px_rgba(0,0,0,0.06)] border border-black/[0.04] mb-7">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <span className="text-xs sm:text-sm font-semibold tracking-tight text-[#111111]">
              {PROFILE.badge}
            </span>
          </div>

          {/* Massive Title */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#111111] mb-6">
            Bonjour, je suis {PROFILE.firstName}.
            <br />
            <span className="text-[#111111]/85">Je suis</span>
          </h1>

          {/* White Rounded Rotating Role Container */}
          <div className="relative w-full max-w-xl bg-white rounded-2xl px-6 sm:px-7 py-4 sm:py-5 shadow-[0_14px_38px_rgba(0,0,0,0.07)] border border-black/[0.04] mb-8 overflow-hidden perspective-1400">
            <div className="h-9 sm:h-11 flex items-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentRole}
                  initial={{ y: 28, opacity: 0, rotateX: -45 }}
                  animate={{ y: 0, opacity: 1, rotateX: 0 }}
                  exit={{ y: -28, opacity: 0, rotateX: 45 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="block text-xl sm:text-2xl md:text-[1.85rem] font-extrabold tracking-tight text-[#111111] origin-center"
                >
                  {currentRole}
                </motion.span>
              </AnimatePresence>
            </div>
            {/* Subtle bottom progress indicator synced to 2s cycle */}
            <motion.div
              key={`bar-${roleIndex}`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 2, ease: 'linear' }}
              className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#2563EB]/75 origin-left"
            />
          </div>

          {/* Brief bio summary */}
          <p className="text-base sm:text-[17px] text-[#4B5563] leading-relaxed max-w-xl mb-9 font-medium">
            {PROFILE.summary}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-5">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={onStartProject}
              className="px-7 py-3.5 rounded-full bg-[#111111] text-white font-semibold text-sm sm:text-base shadow-[0_12px_28px_rgba(17,17,17,0.22)] hover:bg-[#1f2937] transition-colors"
            >
              Démarrer un projet
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ x: 3 }}
              onClick={onSeeWork}
              className="group inline-flex items-center gap-2 text-sm sm:text-base font-bold text-[#111111] underline underline-offset-8 decoration-[#111111]/30 hover:decoration-[#111111] transition-all"
            >
              <span>Voir mes réalisations</span>
              <ArrowDownRight
                size={18}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              />
            </motion.button>
          </div>
        </motion.div>

        {/* Right Column — Portrait Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <motion.div
            whileHover={{ y: -6, scale: 1.015 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            className="relative w-full max-w-[360px] sm:max-w-[390px] aspect-[3/4] rounded-[28px] overflow-hidden bg-[#111318] shadow-[0_30px_70px_rgba(17,17,17,0.22)] border border-black/10 group"
          >
            <img
              src="./portrait.jpg"
              alt="Portrait professionnel de Hsan Mokni"
              className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0E1015]/85 via-transparent to-transparent" />

            {/* Floating dark glass info strip at bottom of portrait card */}
            <div className="absolute bottom-4 left-4 right-4 bg-[#181B22]/85 backdrop-blur-md border border-[#2A2E39] rounded-2xl px-4 py-3 text-white flex items-center justify-between">
              <div>
                <p className="text-sm font-bold tracking-tight">{PROFILE.fullName}</p>
                <p className="text-xs text-[#9CA3AF] flex items-center gap-1 mt-0.5">
                  <MapPin size={12} className="text-[#EAB308]" />
                  {PROFILE.location}
                </p>
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/10 text-white border border-white/10">
                2026
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
