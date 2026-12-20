import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaShieldAlt,
  FaLock,
  FaHospitalUser,
  FaDownload,
  FaTrashAlt,
  FaCheckCircle,
  FaKey
} from 'react-icons/fa';
import SubPageHeader from '../components/SubPageHeader';
import { useTheme } from '../contexts/ThemeContext';

const PrivacyCenterPage = () => {
  const { theme } = useTheme();
  const [settings, setSettings] = useState({
    twoFactor: true,
    hospitalShare: true,
    smsAlerts: true,
    biometricLock: false,
  });
  const [savedBanner, setSavedBanner] = useState(false);

  const toggleSetting = (key) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 2500);
  };

  const privacyControls = [
    {
      key: 'twoFactor',
      icon: FaKey,
      title: 'Double authentification (OTP SMS / WhatsApp)',
      description: 'Exiger un code de vérification lors de toute nouvelle connexion ou modification de contrat.',
      accent: theme === 'light' ? 'text-[#0284c7]' : 'text-[#00A3E0]',
    },
    {
      key: 'hospitalShare',
      icon: FaHospitalUser,
      title: 'Accès rapide aux cliniques agréées (Tiers-Payant)',
      description: 'Autoriser les hôpitaux conventionnés en RDC à vérifier la validité de votre carte santé via QR Code.',
      accent: theme === 'light' ? 'text-amber-500' : 'text-[#FDD100]',
    },
    {
      key: 'smsAlerts',
      icon: FaShieldAlt,
      title: 'Alertes de sécurité et connexions suspectes',
      description: 'Recevoir une notification immédiate en cas de connexion depuis un nouvel appareil.',
      accent: theme === 'light' ? 'text-emerald-600' : 'text-emerald-400',
    },
    {
      key: 'biometricLock',
      icon: FaLock,
      title: 'Verrouillage biométrique des attestations',
      description: 'Protéger l’affichage de vos dossiers médicaux et sinistres par empreinte ou FaceID.',
      accent: 'text-[#CE1126]',
    },
  ];

  return (
    <div
      className={`min-h-screen pb-24 lg:pb-12 transition-colors duration-300 ${
        theme === 'light'
          ? 'bg-slate-50 text-slate-900'
          : 'bg-[#090d16] text-[#f8fafc]'
      }`}
    >
      <SubPageHeader title="Centre de Confidentialité" showSearch={false} />

      <main className="max-w-3xl mx-auto px-4 pt-6">
        <p
          className={`text-xs sm:text-sm mb-5 ${
            theme === 'light' ? 'text-slate-600' : 'text-[#94a3b8]'
          }`}
        >
          Contrôlez la protection de vos données personnelles, médicales et financières conformément aux normes ARCA RDC.
        </p>

        {savedBanner && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mb-4 flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-bold ${
              theme === 'light'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                : 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
            }`}
          >
            <FaCheckCircle />
            <span>Vos préférences de confidentialité ont été mises à jour.</span>
          </motion.div>
        )}

        <div className="space-y-3 mb-8">
          {privacyControls.map((item) => {
            const Icon = item.icon;
            const enabled = settings[item.key];
            return (
              <div
                key={item.key}
                onClick={() => toggleSetting(item.key)}
                className={`flex items-center justify-between gap-4 p-4 rounded-xl border transition-all cursor-pointer ${
                  theme === 'light'
                    ? 'bg-white border-slate-200 hover:border-slate-300 shadow-sm'
                    : 'bg-[#111827] border-[#1f2937] hover:border-white/20'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <div
                    className={`mt-0.5 p-2.5 rounded-lg border ${
                      theme === 'light'
                        ? 'bg-slate-50 border-slate-200'
                        : 'bg-[#090d16] border-[#1f2937]'
                    } ${item.accent}`}
                  >
                    <Icon size={16} />
                  </div>
                  <div>
                    <h2
                      className={`text-sm font-bold ${
                        theme === 'light' ? 'text-slate-900' : 'text-white'
                      }`}
                    >
                      {item.title}
                    </h2>
                    <p
                      className={`text-xs mt-0.5 leading-relaxed ${
                        theme === 'light' ? 'text-slate-600' : 'text-[#94a3b8]'
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={enabled}
                  className={`relative shrink-0 h-6 w-11 rounded-full transition-colors duration-200 ${
                    enabled
                      ? 'bg-[#00A3E0]'
                      : theme === 'light'
                        ? 'bg-slate-300'
                        : 'bg-slate-700'
                  }`}
                >
                  <span
                    className={`block h-4 w-4 rounded-full bg-white shadow transform transition-transform duration-200 ${
                      enabled ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            );
          })}
        </div>

        <div
          className={`rounded-xl border p-4 space-y-3 transition-colors duration-300 ${
            theme === 'light'
              ? 'bg-white border-slate-200 shadow-sm'
              : 'bg-[#111827] border-[#1f2937]'
          }`}
        >
          <h3
            className={`text-xs font-black uppercase tracking-wider ${
              theme === 'light' ? 'text-slate-500' : 'text-slate-400'
            }`}
          >
            Vos droits sur vos données
          </h3>

          <button
            type="button"
            onClick={() => alert('Préparation de votre archive de données personnelles (JSON/PDF)...')}
            className={`w-full flex items-center justify-between p-3 rounded-lg border text-left transition-colors ${
              theme === 'light'
                ? 'bg-slate-50 hover:bg-slate-100 border-slate-200'
                : 'bg-[#090d16] hover:bg-white/5 border-[#1f2937]'
            }`}
          >
            <div className="flex items-center gap-3">
              <FaDownload
                className={theme === 'light' ? 'text-amber-500' : 'text-[#FDD100]'}
                size={14}
              />
              <div>
                <p
                  className={`text-xs sm:text-sm font-bold ${
                    theme === 'light' ? 'text-slate-900' : 'text-white'
                  }`}
                >
                  Exporter mes données personnelles
                </p>
                <p
                  className={`text-[11px] ${
                    theme === 'light' ? 'text-slate-500' : 'text-[#94a3b8]'
                  }`}
                >
                  Télécharger une copie complète de vos polices et historiques.
                </p>
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => alert('Demande de clôture soumise. Un conseiller vérifiera l’absence de sinistre en cours.')}
            className={`w-full flex items-center justify-between p-3 rounded-lg border text-left transition-colors ${
              theme === 'light'
                ? 'bg-red-50 hover:bg-red-100/80 border-red-200'
                : 'bg-[#CE1126]/10 hover:bg-[#CE1126]/20 border-[#CE1126]/30'
            }`}
          >
            <div className="flex items-center gap-3">
              <FaTrashAlt className="text-[#CE1126]" size={14} />
              <div>
                <p className="text-xs sm:text-sm font-bold text-[#CE1126]">
                  Demander la suppression de mon compte
                </p>
                <p
                  className={`text-[11px] ${
                    theme === 'light' ? 'text-slate-600' : 'text-[#94a3b8]'
                  }`}
                >
                  Effacement définitif sous réserve de résiliation des contrats actifs.
                </p>
              </div>
            </div>
          </button>
        </div>
      </main>
    </div>
  );
};

export default PrivacyCenterPage;
