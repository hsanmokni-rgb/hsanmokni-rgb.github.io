import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Copy, Check, Mail, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function ContactModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(null);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const copyText = async (value, type) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(type);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Contact Portfolio — ${form.name || 'Nouveau projet'}`
    );
    const body = encodeURIComponent(
      `Nom : ${form.name}\nEmail : ${form.email}\n\nMessage :\n${form.message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setForm({ name: '', email: '', message: '' });
      onClose();
    }, 1400);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-3xl bg-[#181B22] border border-[#2A2E39] p-6 sm:p-8 text-white shadow-[0_32px_80px_rgba(0,0,0,0.75)]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer"
              className="absolute top-5 right-5 p-2 rounded-full bg-[#0E1015] border border-[#2A2E39] text-[#9CA3AF] hover:text-white transition-colors"
            >
              <X size={18} />
            </button>

            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#EAB308]">
              Contacter {PROFILE.fullName}
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-2 mb-5">
              Démarrons votre projet
            </h3>

            {/* Quick Copy Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              <button
                type="button"
                onClick={() => copyText(PROFILE.email, 'email')}
                className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl bg-[#0E1015] border border-[#2A2E39] hover:border-[#3B4252] text-left transition-colors"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Mail size={15} className="text-[#EAB308] shrink-0" />
                  <span className="text-xs text-[#D1D5DB] truncate">{PROFILE.email}</span>
                </div>
                {copied === 'email' ? (
                  <Check size={14} className="text-emerald-400 shrink-0" />
                ) : (
                  <Copy size={14} className="text-[#9CA3AF] shrink-0" />
                )}
              </button>

              <button
                type="button"
                onClick={() => copyText(PROFILE.phone, 'phone')}
                className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl bg-[#0E1015] border border-[#2A2E39] hover:border-[#3B4252] text-left transition-colors"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Phone size={15} className="text-[#EAB308] shrink-0" />
                  <span className="text-xs text-[#D1D5DB] truncate">{PROFILE.phone}</span>
                </div>
                {copied === 'phone' ? (
                  <Check size={14} className="text-emerald-400 shrink-0" />
                ) : (
                  <Copy size={14} className="text-[#9CA3AF] shrink-0" />
                )}
              </button>
            </div>

            {/* Brief Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#9CA3AF] mb-1.5">
                  Votre nom
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Ex: Entreprise / Recruteur"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0E1015] border border-[#2A2E39] focus:border-[#2563EB] focus:outline-none text-sm text-white placeholder:text-[#6B7280]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#9CA3AF] mb-1.5">
                  Votre email
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="vous@exemple.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0E1015] border border-[#2A2E39] focus:border-[#2563EB] focus:outline-none text-sm text-white placeholder:text-[#6B7280]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#9CA3AF] mb-1.5">
                  Message
                </label>
                <textarea
                  rows={3}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Décrivez votre besoin en automatisme, énergie solaire ou embarqué..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0E1015] border border-[#2A2E39] focus:border-[#2563EB] focus:outline-none text-sm text-white placeholder:text-[#6B7280] resize-none"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3.5 rounded-full bg-white text-[#111111] font-extrabold text-sm inline-flex items-center justify-center gap-2 hover:bg-[#F4F4F6] transition-colors"
              >
                {sent ? (
                  <>
                    <Check size={16} className="text-emerald-600" />
                    <span>Ouverture de votre messagerie...</span>
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    <span>Envoyer le message</span>
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
