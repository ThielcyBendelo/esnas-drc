import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaTimes,
  FaMoon,
  FaSun,
  FaCheck,
  FaGlobe,
  FaBug,
  FaPaperPlane,
  FaCheckCircle
} from 'react-icons/fa';

const LANGUAGES = [
  { code: 'fr', name: 'Français (RDC)', native: 'Français • Langue officielle', flag: '🇨🇩' },
  { code: 'ln', name: 'Lingala', native: 'Lingála • Kinshasa & Équateur', flag: '🇨🇩' },
  { code: 'sw', name: 'Swahili', native: 'Kiswahili • Katanga & Kivu', flag: '🇨🇩' },
  { code: 'en', name: 'English', native: 'English • International', flag: '🇬🇧' },
];

export const ThemeModal = ({ isOpen, onClose, currentTheme = 'dark', onSelectTheme }) => {
  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed inset-0 z-[9999] flex flex-col bg-[#090d16] text-white h-[100dvh] w-full sm:bg-black/80 sm:backdrop-blur-md sm:items-center sm:justify-center sm:p-4"
        >
          <div className="flex flex-col w-full h-full sm:h-auto sm:max-w-md bg-[#111827] sm:rounded-2xl sm:border sm:border-slate-800 overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between p-4 pt-[max(1rem,env(safe-area-inset-top))] border-b border-slate-800 bg-[#090d16]">
              <h2 className="text-base font-black uppercase tracking-wider text-white">
                Apparence de l’application
              </h2>
              <button
                type="button"
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 hover:bg-[#CE1126] text-white transition-colors"
              >
                <FaTimes size={14} />
              </button>
            </div>

            {/* Choix Thème */}
            <div className="p-4 space-y-3 flex-1">
              <p className="text-xs text-[#94a3b8] mb-2">
                Choisissez le mode d’affichage le plus confortable pour consulter vos contrats.
              </p>

              {[
                {
                  id: 'dark',
                  label: 'Mode Sombre (Onyx Fintech)',
                  desc: 'Idéal la nuit et économise la batterie OLED.',
                  icon: FaMoon,
                  accent: 'text-[#00A3E0]',
                },
                {
                  id: 'light',
                  label: 'Mode Claire (Haute Luminosité)',
                  desc: 'Lisibilité optimale en plein soleil lors des contrôles.',
                  icon: FaSun,
                  accent: 'text-[#FDD100]',
                },
              ].map((mode) => {
                const Icon = mode.icon;
                const active = currentTheme === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => {
                      if (onSelectTheme) onSelectTheme(mode.id);
                      onClose();
                    }}
                    className={`w-full flex items-center justify-between p-4 rounded-xl border text-left transition-all ${
                      active
                        ? 'bg-[#090d16] border-[#00A3E0] shadow-[0_0_20px_rgba(0,163,224,0.2)]'
                        : 'bg-[#090d16]/50 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div className={`p-3 rounded-xl bg-[#111827] border border-slate-800 ${mode.accent}`}>
                        <Icon size={18} />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-white">{mode.label}</div>
                        <div className="text-xs text-[#94a3b8] mt-0.5">{mode.desc}</div>
                      </div>
                    </div>
                    {active && <FaCheck className="text-[#00A3E0]" size={15} />}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export const LanguageModal = ({ isOpen, onClose, currentLang = 'fr', onSelectLang }) => {
  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed inset-0 z-[9999] flex flex-col bg-[#090d16] text-white h-[100dvh] w-full sm:bg-black/80 sm:backdrop-blur-md sm:items-center sm:justify-center sm:p-4"
        >
          <div className="flex flex-col w-full h-full sm:h-auto sm:max-w-md bg-[#111827] sm:rounded-2xl sm:border sm:border-slate-800 overflow-hidden">
            <div className="flex items-center justify-between p-4 pt-[max(1rem,env(safe-area-inset-top))] border-b border-slate-800 bg-[#090d16]">
              <div className="flex items-center gap-2">
                <FaGlobe className="text-[#00A3E0]" />
                <h2 className="text-base font-black uppercase tracking-wider text-white">
                  Langue de l’application
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 hover:bg-[#CE1126] text-white transition-colors"
              >
                <FaTimes size={14} />
              </button>
            </div>

            <div className="p-4 space-y-2.5 flex-1 overflow-y-auto">
              {LANGUAGES.map((lang) => {
                const active = currentLang === lang.code;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => {
                      if (onSelectLang) onSelectLang(lang.code);
                      onClose();
                    }}
                    className={`w-full flex items-center justify-between p-3.5 rounded-xl border text-left transition-all ${
                      active
                        ? 'bg-[#090d16] border-[#FDD100]'
                        : 'bg-[#090d16]/50 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{lang.flag}</span>
                      <div>
                        <div className="text-sm font-bold text-white">{lang.name}</div>
                        <div className="text-xs text-[#94a3b8]">{lang.native}</div>
                      </div>
                    </div>
                    {active && <FaCheck className="text-[#FDD100]" size={14} />}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export const ReportProblemModal = ({ isOpen, onClose }) => {
  const [category, setCategory] = useState('paiement');
  const [description, setDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (typeof document === 'undefined') return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description.trim()) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setDescription('');
      onClose();
    }, 1800);
  };

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed inset-0 z-[9999] flex flex-col bg-[#090d16] text-white h-[100dvh] w-full sm:bg-black/80 sm:backdrop-blur-md sm:items-center sm:justify-center sm:p-4"
        >
          <div className="flex flex-col w-full h-full sm:h-auto sm:max-w-lg bg-[#111827] sm:rounded-2xl sm:border sm:border-slate-800 overflow-hidden">
            <div className="flex items-center justify-between p-4 pt-[max(1rem,env(safe-area-inset-top))] border-b border-slate-800 bg-[#090d16]">
              <div className="flex items-center gap-2">
                <FaBug className="text-[#CE1126]" />
                <h2 className="text-base font-black uppercase tracking-wider text-white">
                  Signaler un problème
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 hover:bg-[#CE1126] text-white transition-colors"
              >
                <FaTimes size={14} />
              </button>
            </div>

            {submitted ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                <FaCheckCircle size={42} className="text-emerald-400 mb-3" />
                <h3 className="text-lg font-black text-white">Signalement envoyé !</h3>
                <p className="text-xs text-[#94a3b8] mt-1">
                  Notre équipe technique à Kinshasa analyse votre retour en priorité.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-4 space-y-4 flex-1 flex flex-col">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Type d’incident
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'paiement', label: 'Paiement Mobile Money' },
                      { id: 'attestation', label: 'Attestation / QR Code' },
                      { id: 'sinistre', label: 'Déclaration Sinistre' },
                      { id: 'bug', label: 'Bug d’affichage' },
                    ].map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setCategory(cat.id)}
                        className={`p-2.5 rounded-lg border text-xs font-bold text-left transition-colors ${
                          category === cat.id
                            ? 'bg-[#CE1126]/20 border-[#CE1126] text-white'
                            : 'bg-[#090d16] border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex-1 flex flex-col">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Décrivez le problème rencontré
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Expliquez brièvement ce qui s'est passé (ex: référence transaction M-Pesa, message d'erreur...)"
                    className="w-full flex-1 p-3 rounded-xl bg-[#090d16] border border-slate-800 focus:border-[#00A3E0] text-sm text-white placeholder-slate-500 focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-4 rounded-xl bg-[#CE1126] hover:bg-[#b00e20] text-white font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-colors shadow-lg"
                >
                  <FaPaperPlane size={12} />
                  <span>Envoyer le rapport</span>
                </button>
              </form>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};
