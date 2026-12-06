import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useAnimationControls } from 'framer-motion';
import { ArrowDownRight, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

function PullCordSwitch({ isDark, onPull }) {
  const pendulumControls = useAnimationControls();
  const [isPulling, setIsPulling] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);

  const playPendulum = (strong = true) => {
    pendulumControls.stop();
    pendulumControls.set({ rotate: 0 });
    pendulumControls.start({
      rotate: strong
        ? [0, -9, 6.8, -4.4, 2.5, -1.2, 0.5, 0]
        : [0, -2.4, 1.8, -0.9, 0],
      transition: { duration: strong ? 1.9 : 0.9, ease: 'easeOut' },
    });
  };

  const triggerPull = () => {
    setIsPulling(true);
    playPendulum(true);
    onPull?.();
    setTimeout(() => setIsPulling(false), 260);
  };

  return (
    <div
      className="absolute top-0 right-5 sm:right-10 lg:right-16 z-40 select-none flex flex-col items-center"
      onMouseEnter={() => {
        setIsHovered(true);
        if (!isPulling) playPendulum(false);
      }}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Ceiling Anchor */}
      <div
        className={`w-3.5 h-2 rounded-b-full border-x border-b transition-colors duration-[140ms] ${
          isDark
            ? 'bg-[#272B36] border-white/15'
            : 'bg-[#D1D5DB] border-black/15'
        }`}
      />

      {/* Pendulum Swing Wrapper anchored at top center */}
      <motion.div
        animate={pendulumControls}
        style={{ transformOrigin: 'top center' }}
        className="flex flex-col items-center cursor-pointer"
      >
        <motion.button
          type="button"
          drag="y"
          dragConstraints={{ top: 0, bottom: 36 }}
          dragElastic={0.18}
          dragSnapToOrigin
          onDrag={(_, info) => {
            setDragOffset(Math.max(0, Math.min(36, info.offset.y)));
          }}
          onDragEnd={(_, info) => {
            setDragOffset(0);
            if (info.offset.y > 14) {
              triggerPull();
            } else {
              playPendulum(false);
            }
          }}
          onClick={() => {
            if (dragOffset > 6) return;
            triggerPull();
          }}
          animate={
            isPulling
              ? { y: [0, 26, -3, 0] }
              : { y: 0 }
          }
          transition={
            isPulling
              ? { duration: 0.34, times: [0, 0.38, 0.78, 1], ease: [0.2, 0.8, 0.2, 1] }
              : { type: 'spring', stiffness: 360, damping: 20 }
          }
          aria-pressed={isDark}
          aria-label={isDark ? 'Tirer le fil pour allumer la lumière' : 'Tirer le fil pour fermer la lumière'}
          className="group relative flex flex-col items-center focus:outline-none cursor-grab active:cursor-grabbing px-3 pb-3"
        >
          {/* Hanging Cord / Fil (stretches subtly during pull) */}
          <motion.div
            animate={{
              height: isPulling ? 168 : 144 + dragOffset * 0.65,
            }}
            transition={{ duration: 0.16, ease: [0.2, 0.8, 0.2, 1] }}
            className={`w-[2px] rounded-full transition-colors duration-[140ms] ${
              isDark
                ? 'bg-gradient-to-b from-white/30 via-[#E5BE46]/70 to-[#FDE047]'
                : 'bg-gradient-to-b from-black/25 via-black/45 to-[#111827]'
            }`}
          />

          {/* Metallic Top Collar */}
          <div
            className={`w-2.5 h-2 rounded-t-sm transition-colors duration-[140ms] ${
              isDark ? 'bg-[#E5BE46]' : 'bg-[#D4AF37]'
            }`}
          />

          {/* Weighted Pull-Cord Pendant / Bulb Knob */}
          <div className="relative flex items-center justify-center">
            {/* Warm glow around pendant when dark mode is ON */}
            <div
              className={`pointer-events-none absolute -inset-2.5 rounded-full blur-md transition-opacity duration-[140ms] ${
                isDark ? 'opacity-90' : isHovered ? 'opacity-45' : 'opacity-0'
              }`}
              style={{
                background:
                  'radial-gradient(circle, rgba(255,243,196,0.95) 0%, rgba(234,179,8,0.45) 60%, transparent 100%)',
              }}
            />

            <div
              className={`relative w-4 h-7 rounded-full border shadow-md transition-all duration-[140ms] group-hover:scale-110 ${
                isDark
                  ? 'bg-gradient-to-b from-[#FFF3C4] via-[#FDE047] to-[#D99B26] border-[#FEF9C3]/70 shadow-[0_0_16px_rgba(253,224,71,0.6)]'
                  : 'bg-gradient-to-b from-[#374151] via-[#1F2937] to-[#111827] border-black/20 shadow-[0_6px_14px_rgba(0,0,0,0.22)]'
              }`}
            >
              {/* Specular highlight */}
              <span className="absolute top-1.5 left-1 w-1 h-2.5 rounded-full bg-white/40" />
            </div>
          </div>

          {/* Subtle hover hint pill */}
          <span
            className={`mt-2 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wide whitespace-nowrap border transition-all duration-150 ${
              isHovered
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 -translate-y-1 pointer-events-none'
            } ${
              isDark
                ? 'bg-[#16181E]/95 border-white/15 text-[#FDE047]'
                : 'bg-white/95 border-black/10 text-[#111827] shadow-sm'
            }`}
          >
            {isDark ? 'Tirer · Allumer' : 'Tirer · Éteindre'}
          </span>
        </motion.button>
      </motion.div>
    </div>
  );
}

export default function HeroSection({
  isDark = false,
  onToggleTheme,
  onStartProject,
  onSeeWork,
}) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [isCardHovered, setIsCardHovered] = useState(false);
  const [cursorGlow, setCursorGlow] = useState({ x: 50, y: 50 });
  const [snapActive, setSnapActive] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.rotatingRoles.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const currentRole = PROFILE.rotatingRoles[roleIndex];

  const handleCardMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCursorGlow({ x, y });
  };

  const handlePullCord = () => {
    setSnapActive(true);
    onToggleTheme?.();
    setTimeout(() => setSnapActive(false), 140);
  };

  const snappyTransition = {
    transitionProperty:
      'background-color, color, border-color, box-shadow, opacity, filter, transform',
    transitionDuration: '140ms',
    transitionTimingFunction: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
  };

  return (
    <section
      id="hero"
      style={snappyTransition}
      className={`relative min-h-screen flex items-center pt-28 pb-20 lg:py-28 px-6 sm:px-10 lg:px-16 overflow-hidden ${
        isDark ? 'bg-[#0d0e11] text-white' : 'bg-[#F3F4F6] text-[#111827]'
      }`}
    >
      {/* Hanging Pull-Cord Light Switch with Pendulum Oscillation */}
      <PullCordSwitch isDark={isDark} onPull={handlePullCord} />

      {/* Subtle architectural background ambient shapes */}
      <div
        style={snappyTransition}
        className={`pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full blur-3xl ${
          isDark ? 'bg-[#EAB308]/[0.04]' : 'bg-white/70'
        }`}
      />
      <div
        style={snappyTransition}
        className={`pointer-events-none absolute bottom-10 -left-20 w-80 h-80 rounded-full blur-3xl ${
          isDark ? 'bg-[#2563EB]/[0.07]' : 'bg-[#2563EB]/[0.04]'
        }`}
      />

      {/* Warm diffuse white-gold ambient glow behind the Hero presentation area */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.88 }}
        animate={{
          opacity: isDark ? [0.14, 0.28, 0.14] : [0.48, 0.78, 0.48],
          scale: [0.96, 1.05, 0.96],
        }}
        transition={{
          opacity: { duration: 6.5, repeat: Infinity, ease: 'easeInOut' },
          scale: { duration: 6.5, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="pointer-events-none absolute top-1/2 left-[28%] -translate-x-1/2 -translate-y-1/2 w-[540px] sm:w-[680px] h-[420px] sm:h-[500px] rounded-full blur-3xl will-change-transform"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(255,226,138,0.22) 0%, rgba(234,179,8,0.1) 42%, transparent 78%)'
            : 'radial-gradient(circle, rgba(255,243,196,0.85) 0%, rgba(255,226,138,0.38) 42%, rgba(246,211,101,0.12) 68%, transparent 82%)',
        }}
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Column — stationary layout, snappy 140ms theme inversion */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-7 flex flex-col items-start"
        >
          {/* Status Badge */}
          <div
            style={snappyTransition}
            className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-full border mb-7 ${
              isDark
                ? 'bg-[#16181E] border-white/15 shadow-[0_8px_24px_rgba(0,0,0,0.45)]'
                : 'bg-white border-black/[0.05] shadow-[0_8px_24px_rgba(0,0,0,0.06)]'
            }`}
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <span
              style={snappyTransition}
              className={`text-xs sm:text-sm font-semibold tracking-tight ${
                isDark ? 'text-white' : 'text-[#111827]'
              }`}
            >
              {PROFILE.badge}
            </span>
          </div>

          {/* Massive Title */}
          <h1
            style={snappyTransition}
            className={`text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] font-extrabold tracking-[-0.03em] leading-[1.08] mb-6 ${
              isDark ? 'text-white' : 'text-[#111827]'
            }`}
          >
            Bonjour, je suis {PROFILE.firstName}.
            <br />
            <span
              style={snappyTransition}
              className={isDark ? 'text-[#D1D5DB]' : 'text-[#111827]/85'}
            >
              Je suis
            </span>
          </h1>

          {/* Rotating Role Container with Warm Ambient Halo & Light Sweep */}
          <div className="relative w-full max-w-xl mb-8">
            {/* Pulsing diffuse white-gold aura around the role card */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{
                opacity: isDark
                  ? isCardHovered
                    ? 0.45
                    : [0.18, 0.34, 0.18]
                  : isCardHovered
                    ? 0.92
                    : [0.42, 0.72, 0.42],
                scale: isCardHovered ? 1.02 : [0.99, 1.015, 0.99],
              }}
              transition={
                isCardHovered
                  ? { duration: 0.25, ease: 'easeInOut' }
                  : { duration: 4.8, repeat: Infinity, ease: 'easeInOut' }
              }
              className="pointer-events-none absolute -inset-2.5 rounded-[24px] blur-xl will-change-transform"
              style={{
                background: isDark
                  ? 'linear-gradient(120deg, rgba(234,179,8,0.22) 0%, rgba(255,226,138,0.16) 50%, rgba(37,99,235,0.2) 100%)'
                  : 'linear-gradient(120deg, rgba(255,243,196,0.75) 0%, rgba(255,226,138,0.55) 50%, rgba(246,211,101,0.65) 100%)',
              }}
            />

            {/* Role Card Surface */}
            <div
              onMouseEnter={() => setIsCardHovered(true)}
              onMouseLeave={() => setIsCardHovered(false)}
              onMouseMove={handleCardMouseMove}
              style={snappyTransition}
              className={`relative w-full rounded-2xl px-6 sm:px-7 py-4 sm:py-5 border overflow-hidden perspective-1400 ${
                isDark
                  ? 'bg-[#16181E] border-white/15 shadow-[0_18px_46px_rgba(0,0,0,0.6)]'
                  : 'bg-white border-[#EAB308]/25 shadow-[0_14px_38px_rgba(0,0,0,0.07)] hover:shadow-[0_18px_46px_rgba(234,179,8,0.18)]'
              }`}
            >
              {/* Soft cursor-tracking warm sheen on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-300 ease-in-out"
                style={{
                  opacity: isCardHovered ? 1 : 0,
                  background: isDark
                    ? `radial-gradient(240px circle at ${cursorGlow.x}% ${cursorGlow.y}%, rgba(255,226,138,0.14), rgba(234,179,8,0.05) 55%, transparent 80%)`
                    : `radial-gradient(240px circle at ${cursorGlow.x}% ${cursorGlow.y}%, rgba(255,243,196,0.45), rgba(255,226,138,0.14) 55%, transparent 80%)`,
                }}
              />

              {/* Subtle diagonal light sweep triggered on every role change */}
              <motion.div
                key={`sweep-${roleIndex}`}
                aria-hidden="true"
                initial={{ x: '-120%', opacity: 0 }}
                animate={{ x: '130%', opacity: [0, isDark ? 0.35 : 0.75, 0] }}
                transition={{ duration: 0.95, ease: 'easeInOut' }}
                className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 will-change-transform"
                style={{
                  background: isDark
                    ? 'linear-gradient(90deg, transparent 0%, rgba(255,243,196,0.18) 45%, rgba(255,255,255,0.22) 55%, transparent 100%)'
                    : 'linear-gradient(90deg, transparent 0%, rgba(255,243,196,0.55) 45%, rgba(255,255,255,0.75) 55%, rgba(255,226,138,0.35) 70%, transparent 100%)',
                }}
              />

              <div className="relative z-10 h-9 sm:h-11 flex items-center overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={currentRole}
                    initial={{ y: 28, opacity: 0, rotateX: -45 }}
                    animate={{ y: 0, opacity: 1, rotateX: 0 }}
                    exit={{ y: -28, opacity: 0, rotateX: 45 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    style={snappyTransition}
                    className={`block text-xl sm:text-2xl md:text-[1.85rem] font-extrabold tracking-tight origin-center ${
                      isDark ? 'text-white' : 'text-[#111827]'
                    }`}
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
                className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#2563EB]/80 via-[#EAB308]/80 to-[#2563EB]/80 origin-left"
              />
            </div>
          </div>

          {/* Brief bio summary */}
          <p
            style={snappyTransition}
            className={`text-base sm:text-[17px] leading-relaxed max-w-xl mb-9 font-medium ${
              isDark ? 'text-[#D1D5DB]' : 'text-[#4B5563]'
            }`}
          >
            {PROFILE.summary}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={onStartProject}
              style={snappyTransition}
              className={`px-7 py-3.5 rounded-full font-semibold text-sm sm:text-base border cursor-pointer hover:scale-[1.03] active:scale-[0.97] ${
                isDark
                  ? 'bg-white text-[#111827] border-white/20 shadow-[0_12px_30px_rgba(0,0,0,0.5)] hover:bg-[#F3F4F6]'
                  : 'bg-[#111827] text-white border-transparent shadow-[0_12px_28px_rgba(17,17,17,0.22)] hover:bg-[#1f2937]'
              }`}
            >
              Démarrer un projet
            </button>

            <button
              type="button"
              onClick={onSeeWork}
              style={snappyTransition}
              className={`group inline-flex items-center gap-2 text-sm sm:text-base font-bold underline underline-offset-8 cursor-pointer hover:translate-x-[3px] ${
                isDark
                  ? 'text-white decoration-white/35 hover:decoration-white'
                  : 'text-[#111827] decoration-[#111827]/30 hover:decoration-[#111827]'
              }`}
            >
              <span>Voir mes réalisations</span>
              <ArrowDownRight
                size={18}
                className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              />
            </button>
          </div>
        </motion.div>

        {/* Right Column — Portrait Card with Synchronized 140ms Micro-Snap & Filter Shift */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-5 flex justify-center lg:justify-end"
        >
          {/* Soft pulsing warm backlight behind portrait card */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{
              opacity: isDark ? [0.14, 0.28, 0.14] : [0.35, 0.65, 0.35],
              scale: [0.97, 1.03, 0.97],
            }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -inset-4 max-w-[400px] mx-auto lg:ml-auto lg:mr-0 rounded-[36px] blur-2xl will-change-transform"
            style={{
              background: isDark
                ? 'radial-gradient(circle at 50% 45%, rgba(234,179,8,0.28) 0%, rgba(37,99,235,0.2) 55%, transparent 82%)'
                : 'radial-gradient(circle at 50% 45%, rgba(255,243,196,0.72) 0%, rgba(255,226,138,0.34) 55%, transparent 82%)',
            }}
          />

          <div className="relative w-full max-w-[360px] sm:max-w-[390px] transition-transform duration-200 hover:-translate-y-1.5">
            <div
              style={{
                ...snappyTransition,
                transform: snapActive ? 'scale(0.985)' : 'scale(1)',
              }}
              className={`relative w-full aspect-[3/4] rounded-[28px] overflow-hidden bg-[#111318] group border ${
                isDark
                  ? 'border-white/15 shadow-[0_32px_75px_rgba(0,0,0,0.7)]'
                  : 'border-[#EAB308]/20 shadow-[0_30px_70px_rgba(17,17,17,0.22)]'
              }`}
            >
              <img
                src="./portrait.jpg"
                alt="Portrait professionnel de Hsan Mokni"
                style={{
                  ...snappyTransition,
                  filter: isDark
                    ? 'brightness(0.82) contrast(1.08)'
                    : 'brightness(1) contrast(1)',
                }}
                className="w-full h-full object-cover object-top group-hover:scale-105"
              />

              {/* Synchronized 140ms dark overlay when light is turned off */}
              <div
                aria-hidden="true"
                style={snappyTransition}
                className={`pointer-events-none absolute inset-0 bg-[#050608]/30 ${
                  isDark ? 'opacity-100' : 'opacity-0'
                }`}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#0E1015]/85 via-transparent to-transparent" />

              {/* Subtle light reflection sweep across portrait card on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-[140%] transition-transform duration-1000 ease-in-out"
                style={{
                  background:
                    'linear-gradient(115deg, transparent 30%, rgba(255,243,196,0.18) 48%, rgba(255,255,255,0.22) 52%, transparent 70%)',
                }}
              />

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
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
