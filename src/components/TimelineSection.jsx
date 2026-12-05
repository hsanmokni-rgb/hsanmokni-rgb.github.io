import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, CheckCircle2 } from 'lucide-react';
import { PROFILE, TIMELINE } from '../data/portfolioData';

export default function TimelineSection() {
  const [activeYear, setActiveYear] = useState('2026');

  return (
    <section
      id="story"
      className="relative bg-[#0E1015] text-white py-24 sm:py-32 px-6 sm:px-10 lg:px-16"
    >
      {/* Top subtle divider */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[1px] bg-gradient-to-r from-transparent via-[#2A2E39] to-transparent" />

      <div className="max-w-6xl mx-auto">
        {/* 2-Column Sticky Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Sticky Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#9CA3AF] mb-3">
              Mon parcours
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-white leading-tight mb-6">
              Remontons le temps.
            </h2>

            {/* Giant 6rem White Year Display */}
            <div className="h-[6.5rem] overflow-hidden flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeYear}
                  initial={{ y: 36, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -36, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="text-[6rem] leading-none font-extrabold tracking-[-0.04em] text-white select-none"
                >
                  {activeYear}
                </motion.div>
              </AnimatePresence>
            </div>

            <p className="mt-4 text-sm text-[#9CA3AF] max-w-sm leading-relaxed">
              De la formation technique et énergétique à l’ingénierie électrique et aux
              systèmes automatisés industriels.
            </p>
          </div>

          {/* Right Vertical Timeline List */}
          <div className="lg:col-span-7">
            <div className="border-t border-[#2A2E39]">
              {TIMELINE.map((item, idx) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ amount: 0.45, once: false }}
                  onViewportEnter={() => setActiveYear(item.year)}
                  transition={{ duration: 0.5, delay: idx === 0 ? 0 : 0.05 }}
                  className="group py-8 sm:py-10 border-b border-[#2A2E39] transition-colors"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#EAB308]">
                      {item.period}
                    </span>
                    <span className="text-xs font-semibold text-[#9CA3AF]">
                      {item.organization}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white mb-3 group-hover:text-[#60A5FA] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed mb-4">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-xs font-medium bg-[#181B22] text-[#D1D5DB] border border-[#2A2E39]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>

        {/* Certificats MathWorks (Onramps 100%) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mt-20 rounded-3xl bg-[#181B22] border border-[#2A2E39] p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#EAB308]">
              <Award size={15} />
              Certificats MathWorks
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-500/10 text-emerald-300 border border-emerald-500/25">
              5 / 5 complétés à 100 %
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-extrabold text-white mb-5">
            {PROFILE.certificatesTitle}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {PROFILE.certificates.map((cert) => (
              <div
                key={cert.name}
                className="rounded-2xl bg-[#0E1015] border border-[#2A2E39] p-4 flex flex-col justify-between gap-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-sm font-extrabold text-white">{cert.name}</span>
                  <CheckCircle2 size={15} className="text-emerald-400 shrink-0 mt-0.5" />
                </div>
                <p className="text-xs text-[#9CA3AF] leading-relaxed">{cert.detail}</p>
                <span className="inline-block w-fit text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#181B22] text-[#D1D5DB] border border-[#2A2E39]">
                  {cert.level}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Compétences, Langues & Centres d'intérêt */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {/* Compétences */}
          <div className="md:col-span-2 rounded-3xl bg-[#181B22] border border-[#2A2E39] p-6 sm:p-8">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#9CA3AF]">
              Compétences techniques
            </span>
            <h3 className="text-xl font-extrabold text-white mt-2 mb-5">
              Outils, langages & logiciels d’ingénierie
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {PROFILE.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="px-4 py-2.5 rounded-2xl bg-[#0E1015] border border-[#2A2E39] flex items-center gap-2.5"
                >
                  <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
                  <span className="text-sm font-bold text-white">{skill.name}</span>
                  <span className="text-[11px] text-[#9CA3AF] font-medium">
                    · {skill.category}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Langues & Centres d'intérêt */}
          <div className="rounded-3xl bg-[#181B22] border border-[#2A2E39] p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#9CA3AF]">
                Langues
              </span>
              <div className="mt-3 space-y-2.5">
                {PROFILE.languages.map((lang) => (
                  <div
                    key={lang.name}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="font-bold text-white">{lang.name}</span>
                    <span className="text-[#9CA3AF]">{lang.level}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#2A2E39]">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#9CA3AF]">
                Centres d’intérêt
              </span>
              <div className="mt-3 flex flex-wrap gap-2">
                {PROFILE.interests.map((interest) => (
                  <span
                    key={interest}
                    className="px-3 py-1 rounded-full text-xs font-semibold bg-[#0E1015] text-[#D1D5DB] border border-[#2A2E39]"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
