import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Cpu, Sun, Wifi, CheckCircle2, Layers, Bot, Award, Smartphone, Gauge } from 'lucide-react';

export default function PhoneMockup({ project, accentColor, doorColor }) {
  const { mockupData, mockupType } = project;

  const getIcon = () => {
    switch (mockupType) {
      case 'solar-clean':
      case 'solar-chair':
      case 'solar-grid':
        return <Sun size={14} style={{ color: accentColor }} />;
      case 'ros2-nav':
        return <Bot size={14} style={{ color: accentColor }} />;
      case 'mathworks':
        return <Award size={14} style={{ color: accentColor }} />;
      case 'mobile-app':
        return <Smartphone size={14} style={{ color: accentColor }} />;
      case 'vfd-drive':
        return <Gauge size={14} style={{ color: accentColor }} />;
      case 'esp32-telemetry':
      case 'data-logger':
        return <Wifi size={14} style={{ color: accentColor }} />;
      case 'cnc-cam':
      case 'pcb-cad':
      case 'eplan-grid':
        return <Layers size={14} style={{ color: accentColor }} />;
      default:
        return <Cpu size={14} style={{ color: accentColor }} />;
    }
  };

  return (
    <motion.div
      whileHover={{ y: -6, rotate: -1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      className="relative mx-auto w-[225px] sm:w-[240px] rounded-[34px] bg-[#0B0D12] p-2.5 border-[3px] border-[#2E3442] shadow-[0_24px_50px_rgba(0,0,0,0.65)] select-none"
    >
      {/* Side hardware buttons */}
      <div className="absolute -left-[5px] top-16 w-[3px] h-7 rounded-l bg-[#374151]" />
      <div className="absolute -left-[5px] top-24 w-[3px] h-10 rounded-l bg-[#374151]" />
      <div className="absolute -right-[5px] top-20 w-[3px] h-12 rounded-r bg-[#374151]" />

      {/* Screen */}
      <div className="relative rounded-[24px] bg-[#12161F] overflow-hidden border border-white/5 px-3.5 pt-3 pb-4 min-h-[340px] flex flex-col justify-between">
        {/* Subtle ambient glow inside screen */}
        <div
          className="pointer-events-none absolute -top-14 -right-14 w-36 h-36 rounded-full blur-2xl opacity-25"
          style={{ backgroundColor: doorColor === '#141414' ? '#EAB308' : doorColor }}
        />

        {/* Dynamic Island / Status Bar */}
        <div>
          <div className="flex items-center justify-between text-[9px] font-semibold text-[#9CA3AF] mb-3">
            <span>09:41</span>
            <div className="w-16 h-4 rounded-full bg-black border border-white/10 flex items-center justify-end pr-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            </div>
            <span>5G</span>
          </div>

          {/* App Header */}
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-1.5 min-w-0">
              <div className="w-6 h-6 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                {getIcon()}
              </div>
              <p className="text-[10px] font-bold tracking-wider text-white/90 truncate">
                {mockupData.header}
              </p>
            </div>
          </div>

          {/* Status Pill */}
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 mb-3.5">
            <CheckCircle2 size={10} className="text-emerald-400" />
            <span className="text-[9px] font-bold tracking-wider text-emerald-300">
              {mockupData.status}
            </span>
          </div>

          {/* Metrics Cards */}
          <div className="grid grid-cols-1 gap-2 mb-3.5">
            {mockupData.metrics.map((m) => (
              <div
                key={m.label}
                className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#181D28] border border-white/[0.06]"
              >
                <span className="text-[10px] text-[#9CA3AF] font-medium">{m.label}</span>
                <span className="text-xs font-extrabold text-white">{m.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Mini live telemetry bar chart */}
        <div className="rounded-xl bg-[#181D28] border border-white/[0.06] p-2.5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[9px] font-semibold text-[#9CA3AF] flex items-center gap-1">
              <Activity size={10} style={{ color: accentColor }} />
              Signal / Rendement
            </span>
            <span className="text-[9px] font-bold" style={{ color: accentColor }}>
              LIVE
            </span>
          </div>
          <div className="flex items-end justify-between gap-1.5 h-12">
            {mockupData.bars.map((val, idx) => (
              <div key={idx} className="flex-1 h-full flex items-end">
                <div
                  className="w-full rounded-t-sm transition-all duration-500"
                  style={{
                    height: `${val}%`,
                    backgroundColor:
                      idx === mockupData.bars.length - 1
                        ? accentColor
                        : 'rgba(255,255,255,0.18)',
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Home indicator */}
        <div className="mt-3 mx-auto w-20 h-1 rounded-full bg-white/25" />
      </div>
    </motion.div>
  );
}
