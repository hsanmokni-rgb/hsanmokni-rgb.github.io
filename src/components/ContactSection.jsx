import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function ContactSection({ onOpenModal }) {
  return (
    <footer
      id="contact"
      className="relative bg-[#0E1015] text-white pt-24 pb-14 px-6 sm:px-10 lg:px-16 overflow-hidden"
    >
      {/* Top subtle divider */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[1px] bg-gradient-to-r from-transparent via-[#2A2E39] to-transparent" />

      {/* Ambient glow */}
      <div className="pointer-events-none absolute bottom-12 left-1/2 -translate-x-1/2 w-[540px] h-[260px] rounded-full bg-[#2563EB]/[0.08] blur-[120px]" />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Status Label */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#181B22] border border-[#2A2E39] mb-7">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#E5E7EB]">
              DISPONIBLE POUR DE NOUVEAUX PROJETS
            </span>
          </div>

          {/* Big Heading */}
          <h2 className="text-3xl sm:text-5xl md:text-[3.5rem] font-extrabold tracking-[-0.03em] leading-[1.1] text-white mb-6">
            Un projet en tête ? Construisons-le ensemble.
          </h2>

          {/* Short Invitation Text */}
          <p className="text-base sm:text-lg text-[#9CA3AF] max-w-xl mx-auto leading-relaxed mb-10">
            Stage d’ingénierie, automatisation industrielle, système photovoltaïque ou
            prototype embarqué ESP32 — discutons de vos objectifs techniques.
          </p>

          {/* White Pill Button + Hand-Drawn Curved Arrow */}
          <div className="relative inline-flex items-center justify-center">
            {/* Hand-drawn curved SVG arrow */}
            <motion.svg
              initial={{ opacity: 0, pathLength: 0 }}
              whileInView={{ opacity: 1, pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.2 }}
              viewBox="0 0 110 72"
              fill="none"
              aria-hidden="true"
              className="hidden sm:block absolute -left-28 -top-7 w-24 h-16 text-[#EAB308] pointer-events-none"
            >
              <motion.path
                d="M10 12 C 18 44, 48 58, 92 44"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.85, delay: 0.2 }}
              />
              <motion.path
                d="M80 35 L95 43 L83 54"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.85 }}
              />
            </motion.svg>

            <motion.button
              type="button"
              onClick={onOpenModal}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="px-8 py-4 rounded-full bg-white text-[#111111] font-extrabold text-sm sm:text-base shadow-[0_14px_36px_rgba(255,255,255,0.16)] hover:bg-[#F4F4F6] transition-colors cursor-pointer"
            >
              Démarrer un projet
            </motion.button>
          </div>

          {/* Direct Contact Details */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4 sm:gap-7 text-sm text-[#9CA3AF]">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 hover:text-white transition-colors"
            >
              <Mail size={15} className="text-[#EAB308]" />
              <span>{PROFILE.email}</span>
            </a>
            <a
              href="tel:+21692478381"
              className="inline-flex items-center gap-2 hover:text-white transition-colors"
            >
              <Phone size={15} className="text-[#EAB308]" />
              <span>{PROFILE.phone}</span>
            </a>
            <span className="inline-flex items-center gap-2">
              <MapPin size={15} className="text-[#EAB308]" />
              <span>{PROFILE.location}</span>
            </span>
          </div>
        </motion.div>

        {/* Bottom Copyright Strip */}
        <div className="mt-20 pt-8 border-t border-[#2A2E39]/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9CA3AF]">
          <p>© 2026 {PROFILE.fullName} — Génie Électrique & Automatique.</p>
          <p>Conçu avec React, Tailwind CSS & Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
