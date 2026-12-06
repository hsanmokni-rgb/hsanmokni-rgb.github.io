import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolioData';

export default function Header({ isDarkZone, activeDoorId, onNavSelect }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (item) => {
    setMobileOpen(false);
    onNavSelect(item);
  };

  return (
    <header className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      {/* Desktop centered pill */}
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`pointer-events-auto hidden lg:flex items-center gap-1 px-2.5 py-2 rounded-full border backdrop-blur-xl transition-colors duration-[140ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
          isDarkZone
            ? 'bg-[#181B22]/85 border-[#2A2E39] text-white shadow-[0_12px_36px_rgba(0,0,0,0.45)]'
            : 'bg-white/85 border-black/10 text-[#111111] shadow-[0_10px_30px_rgba(0,0,0,0.08)]'
        }`}
      >
        {NAV_ITEMS.map((item) => {
          const isActiveDoor = activeDoorId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item)}
              className={`relative px-3.5 py-1.5 rounded-full text-[13px] font-semibold tracking-tight transition-colors duration-200 whitespace-nowrap ${
                isActiveDoor
                  ? 'text-white bg-[#2563EB]'
                  : isDarkZone
                    ? 'text-[#D1D5DB] hover:text-white hover:bg-white/10'
                    : 'text-[#374151] hover:text-[#111111] hover:bg-black/5'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </motion.nav>

      {/* Mobile / Tablet compact header */}
      <div className="pointer-events-auto lg:hidden w-full max-w-md flex flex-col items-center">
        <div
          className={`w-full flex items-center justify-between px-4 py-2.5 rounded-full border backdrop-blur-xl transition-all duration-300 ${
            isDarkZone
              ? 'bg-[#181B22]/90 border-[#2A2E39] text-white shadow-[0_12px_32px_rgba(0,0,0,0.45)]'
              : 'bg-white/90 border-black/10 text-[#111111] shadow-[0_10px_28px_rgba(0,0,0,0.08)]'
          }`}
        >
          <button
            type="button"
            onClick={() => handleSelect(NAV_ITEMS[0])}
            className="text-sm font-extrabold tracking-tight"
          >
            Hsan Mokni
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Ouvrir le menu"
            className={`p-1.5 rounded-full transition-colors ${
              isDarkZone ? 'hover:bg-white/10' : 'hover:bg-black/5'
            }`}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.97 }}
              animate={{ opacity: 1, y: 8, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }}
              transition={{ duration: 0.22 }}
              className={`w-full rounded-2xl border p-2 backdrop-blur-xl shadow-2xl ${
                isDarkZone
                  ? 'bg-[#181B22]/95 border-[#2A2E39] text-white'
                  : 'bg-white/95 border-black/10 text-[#111111]'
              }`}
            >
              <div className="grid grid-cols-1 gap-1">
                {NAV_ITEMS.map((item) => {
                  const isActiveDoor = activeDoorId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelect(item)}
                      className={`text-left px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                        isActiveDoor
                          ? 'bg-[#2563EB] text-white'
                          : isDarkZone
                            ? 'text-[#E5E7EB] hover:bg-white/10'
                            : 'text-[#111111] hover:bg-black/5'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
