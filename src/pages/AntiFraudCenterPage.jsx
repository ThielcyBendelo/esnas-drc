import React, { useState } from 'react';
import {
  FaUserShield,
  FaExclamationTriangle,
  FaCheckCircle,
  FaPhoneSlash,
  FaQrcode,
  FaSearch,
  FaShieldAlt
} from 'react-icons/fa';
import SubPageHeader from '../components/SubPageHeader';

const OFFICIAL_CHANNELS = [
  { id: '1', type: 'Numéro Marchand M-Pesa', value: '81000 • ESNAS RDC SARL', verified: true },
  { id: '2', type: 'Code Marchand Airtel Money', value: '45902 • ESNAS ASSURANCES', verified: true },
  { id: '3', type: 'Ligne Assistance WhatsApp', value: '+243 81 000 00 00', verified: true },
];

const AntiFraudCenterPage = () => {
  const [checkInput, setCheckInput] = useState('');
  const [checkResult, setCheckResult] = useState(null);

  const handleVerifyNumber = (e) => {
    e.preventDefault();
    const cleaned = checkInput.replace(/\s+/g, '').toLowerCase();
    if (!cleaned) return;

    const isOfficial = OFFICIAL_CHANNELS.some((c) =>
      c.value.replace(/\s+/g, '').toLowerCase().includes(cleaned)
    );

    setCheckResult(isOfficial ? 'safe' : 'warning');
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-[#f8fafc] pb-24 lg:pb-12">
      <SubPageHeader title="Protection contre les arnaques" showSearch={false} />

      <main className="max-w-3xl mx-auto px-4 pt-6 space-y-6">
        {/* Bannière d'alerte RDC */}
        <div className="p-4 rounded-xl bg-[#CE1126]/15 border border-[#CE1126]/40 flex items-start gap-3.5">
          <FaExclamationTriangle className="text-[#CE1126] shrink-0 mt-1" size={20} />
          <div>
            <h2 className="text-sm sm:text-base font-black text-white">
              Règle d’or : Aucun agent ne demande votre code PIN
            </h2>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              ESNAs RDC et ses partenaires agréés ARCA ne vous demanderont jamais votre code secret M-Pesa, Airtel Money ou Orange Money par téléphone ou WhatsApp.
            </p>
          </div>
        </div>

        {/* Vérificateur de numéro ou code marchand */}
        <div className="p-4 rounded-xl bg-[#111827] border border-slate-800">
          <h3 className="text-xs font-black uppercase tracking-wider text-[#00A3E0] mb-2 flex items-center gap-2">
            <FaUserShield />
            <span>Vérifier un numéro ou code marchand officiel</span>
          </h3>
          <form onSubmit={handleVerifyNumber} className="flex gap-2">
            <input
              type="text"
              value={checkInput}
              onChange={(e) => {
                setCheckInput(e.target.value);
                setCheckResult(null);
              }}
              placeholder="Ex: 81000 ou +243 81..."
              className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#090d16] border border-slate-800 focus:border-[#00A3E0] text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none"
            />
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-[#00A3E0] hover:bg-[#008ec4] text-[#090d16] font-black text-xs uppercase tracking-wider flex items-center gap-1.5"
            >
              <FaSearch size={11} />
              <span>Vérifier</span>
            </button>
          </form>

          {checkResult === 'safe' && (
            <div className="mt-3 p-3 rounded-lg bg-emerald-500/15 border border-emerald-500/40 flex items-center gap-2 text-xs font-bold text-emerald-300">
              <FaCheckCircle />
              <span>Identifiant officiel certifié par ESNAs RDC.</span>
            </div>
          )}
          {checkResult === 'warning' && (
            <div className="mt-3 p-3 rounded-lg bg-[#CE1126]/20 border border-[#CE1126]/50 flex items-center gap-2 text-xs font-bold text-red-200">
              <FaPhoneSlash />
              <span>Attention : Ce numéro n’est pas répertorié comme canal officiel ESNAs.</span>
            </div>
          )}
        </div>

        {/* Répertoire des canaux officiels */}
        <div className="space-y-2.5">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">
            Canaux officiels certifiés
          </h3>
          {OFFICIAL_CHANNELS.map((channel) => (
            <div
              key={channel.id}
              className="p-3.5 rounded-xl bg-[#111827] border border-slate-800 flex items-center justify-between"
            >
              <div>
                <div className="text-xs text-[#94a3b8]">{channel.type}</div>
                <div className="text-sm font-mono font-bold text-[#FDD100] mt-0.5">
                  {channel.value}
                </div>
              </div>
              <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                <FaShieldAlt size={10} /> Certifié
              </span>
            </div>
          ))}
        </div>

        {/* Bonnes pratiques */}
        <div className="p-4 rounded-xl bg-[#111827] border border-slate-800 space-y-2.5">
          <h3 className="text-xs font-black uppercase tracking-wider text-white flex items-center gap-2">
            <FaQrcode className="text-[#FDD100]" />
            <span>Comment reconnaître une vraie attestation ?</span>
          </h3>
          <p className="text-xs text-[#94a3b8] leading-relaxed">
            Toute attestation émise sur notre plateforme comporte un **QR Code unique**. En le scannant depuis votre Portail Documents, la police routière ou l’hôpital accède directement au registre sécurisé en temps réel.
          </p>
        </div>
      </main>
    </div>
  );
};

export default AntiFraudCenterPage;
