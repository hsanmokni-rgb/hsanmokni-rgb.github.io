import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Sparkles } from 'lucide-react';
import PhoneMockup from './PhoneMockup';

export default function ProjectsDoorView({ door, onBack, isExiting }) {
  return (
    <>
      <motion.div
        key={`door-view-${door.id}`}
        initial={{ opacity: 0, scale: 0.92 }}
        animate={
          isExiting
            ? { opacity: 0, scale: 0.9 }
            : { opacity: 1, scale: 1 }
        }
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        className="relative min-h-screen bg-[#0E1015] text-white pt-28 pb-28 px-6 sm:px-10 lg:px-16 overflow-hidden"
      >
        {/* Subtle room atmospheric glow matching the door color */}
        <div
          className="pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full blur-[140px] opacity-20"
          style={{ backgroundColor: door.color === '#141414' ? '#EAB308' : door.color }}
        />

        <div className="relative z-10 max-w-5xl mx-auto">
          {/* Category Header */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="mb-12 sm:mb-14"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#181B22] border border-[#2A2E39] mb-5">
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: door.color === '#141414' ? '#EAB308' : door.color }}
              />
              <span className="text-xs font-bold uppercase tracking-wider text-[#EAB308]">
                Derrière la porte
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-3">
              {door.title}
            </h2>
            <p className="text-base sm:text-lg text-[#9CA3AF] max-w-2xl leading-relaxed">
              {door.subtitle}
            </p>
          </motion.div>

          {/* Horizontal Project Cards Grid */}
          <div className="flex flex-col gap-7 sm:gap-9">
            {door.projects.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: 0.14 + index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -3 }}
                className="group relative rounded-[28px] bg-[#181B22] border border-[#2A2E39] hover:border-[#3A4050] p-6 sm:p-9 lg:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.45)] transition-colors duration-300"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                  {/* Left: Title, context, description, tech tags */}
                  <div className="md:col-span-7 flex flex-col items-start">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9CA3AF] mb-3">
                      <Sparkles size={13} className="text-[#EAB308]" />
                      {project.context}
                    </span>

                    <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-4 group-hover:text-white transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed mb-6">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1.5 rounded-full text-xs font-semibold bg-[#0E1015] text-[#E5E7EB] border border-[#2A2E39]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right: Smartphone Screen Mockup */}
                  <div className="md:col-span-5 flex justify-center md:justify-end">
                    <PhoneMockup
                      project={project}
                      accentColor={door.accentHex}
                      doorColor={door.color}
                    />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Fixed Floating Pill Button at Bottom-Left (outside transformed container) */}
      <motion.button
        type="button"
        onClick={onBack}
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: isExiting ? 0 : 1, x: isExiting ? -16 : 0 }}
        whileHover={{ scale: 1.04, x: -2 }}
        whileTap={{ scale: 0.96 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="fixed bottom-6 left-6 z-[70] inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#181B22]/95 hover:bg-[#222631] text-white border border-[#2A2E39] backdrop-blur-xl shadow-[0_14px_34px_rgba(0,0,0,0.65)] text-sm font-bold tracking-tight cursor-pointer"
      >
        <ArrowLeft size={16} className="text-[#EAB308]" />
        <span>Retour aux portes</span>
      </motion.button>
    </>
  );
}
