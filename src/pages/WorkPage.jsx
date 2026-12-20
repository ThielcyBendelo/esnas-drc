import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { insurancePacks } from '../data/insurancePacks';
import { useTheme } from '../contexts/ThemeContext';
// import NavbarSecured from '../components/NavbarSecured';
// import Footer from '../components/Footer';
import notificationService from '../services/notificationService';
import { calculateInsuranceQuote, COVERAGE_OPTIONS } from '../utils/insurancePricing';
import {
  FaCalculator,
  FaShieldAlt,
  FaHeartbeat,
  FaCar,
  FaGraduationCap,
  FaUsers,
  FaArrowRight,
  FaInfoCircle,
  FaCheckCircle,
  FaPlaneDeparture,
  FaHardHat,
  FaHome,
  FaBuilding,
  FaHandsHelping,
  FaStore,
  FaTruck,
  FaSeedling,
  FaBriefcase,
  FaTools,
  FaMobileAlt,
  FaThList,
  FaHeadset,
  FaLock
} from 'react-icons/fa';

export default function WorkPage() {
  const navigate = useNavigate();

  // États du simulateur
  const [insuranceType, setInsuranceType] = useState('health'); 
  const [beneficiariesCount, setBeneficiariesCount] = useState(1);
  const [coverageLevel, setCoverageLevel] = useState('confort'); 
  const quote = calculateInsuranceQuote({ insuranceType, beneficiariesCount, coverageLevel });
  const { theme } = useTheme();

  const handleProceedToPurchase = () => {
    if (notificationService?.success) {
      notificationService.success("Simulation enregistrée !");
    }

    // 1. Tables de correspondance avec la nomenclature de insurancePacks.js
const CATEGORY_MAP = {
  health: 'sante',
  auto: 'auto',
  student: 'scolaire',
  voyage: 'voyage',
  habitation: 'habitation',
  collective: 'collectives',
  work_accident: 'prevoyance',
  obseques: 'obseques',
  pme: 'pme',
  transport: 'transport',
  agricole: 'agricole',
  rc_pro: 'rc_pro',
  chantier: 'chantier',
  micro: 'micro',
  cyber: 'cyber'
};

const TIER_INDEX_MAP = {
  essentiel: 1,
  standard: 2,
  confort: 3,
  plus: 4,
  famille: 5,
  senior: 6,
  pro: 7,
  premium: 8,
  gold: 9,
  prestige: 10
};

// 2. Construction cohérente de simulatedPack
const mappedCategory = CATEGORY_MAP[insuranceType] || insuranceType;
const tierNumber = TIER_INDEX_MAP[coverageLevel.toLowerCase()] || 1;
const packId = `${mappedCategory}-${tierNumber}`;

// Optionnel : récupère les vraies données du pack depuis insurancePacks si importé
const matchedCatalogPack = typeof insurancePacks !== 'undefined'
  ? insurancePacks.find((p) => p.id === packId)
  : null;

const simulatedPack = {
  id: packId, // ✅ Ex: "sante-3", "auto-8", "scolaire-1" (cohérent avec insurancePacks.js)
  categoryId: mappedCategory,
  category: matchedCatalogPack?.category || quote.branch,
  name: matchedCatalogPack?.name || `Pack ${mappedCategory.charAt(0).toUpperCase() + mappedCategory.slice(1)} ${coverageLevel.charAt(0).toUpperCase() + coverageLevel.slice(1)}`,
  price: quote.monthlyPrice,
  branch: quote.branch,
  insuranceType,
  coverageLevel,
  beneficiariesCount: quote.beneficiariesCount,
  coverageLimit: quote.coverageLimit,
  guarantees: matchedCatalogPack?.guarantees || []
};


    navigate('/inscription-beneficiaire', { state: { selectedPack: simulatedPack } });
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-white flex flex-col antialiased font-sans pb-24">
      
           {/* ================= 1. MINI NAVBAR CONTEXTUELLE (MOBILE & DESKTOP) ================= */}
      <header
        className={`sticky top-0 z-50 backdrop-blur-md border-b transition-colors duration-300 ${
          theme === 'light'
            ? 'bg-white/95 border-slate-200 shadow-sm'
            : 'bg-[#090d16]/95 border-slate-800/90'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-12 sm:h-14 flex items-center justify-between gap-2">
          
          {/* Gauche : Retour Home + Titre */}
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={() => navigate('/')}
              title="Retour à l'accueil"
              className={`flex items-center gap-1.5 px-2.5 py-1.5 border transition-colors duration-200 rounded-none shrink-0 ${
                theme === 'light'
                  ? 'bg-slate-100 hover:bg-[#CE1126] border-slate-300 hover:border-[#CE1126] text-slate-800 hover:text-white'
                  : 'bg-[#111827] hover:bg-[#CE1126] border-slate-800 hover:border-[#CE1126] text-slate-300 hover:text-white'
              }`}
            >
              <FaHome className="text-xs sm:text-sm" />
              <span className="hidden sm:inline text-[10px] font-black uppercase tracking-widest">
                Accueil
              </span>
            </button>

            <div
              className={`h-4 w-[1px] shrink-0 ${
                theme === 'light' ? 'bg-slate-200' : 'bg-slate-800'
              }`}
            />

            <div className="flex items-center gap-2 truncate">
              <FaCalculator className="text-[#CE1126] text-xs sm:text-sm shrink-0" />
              <h1
                className={`text-xs sm:text-sm font-black uppercase tracking-wider truncate ${
                  theme === 'light' ? 'text-slate-900' : 'text-white'
                }`}
              >
                Simulateur{' '}
                <span
                  className={`font-bold hidden md:inline ${
                    theme === 'light' ? 'text-slate-500' : 'text-slate-400'
                  }`}
                >
                  | Devis Instantané RDC
                </span>
              </h1>
            </div>
          </div>

          {/* Droite : Navigation rapide contextuelle */}
          <nav className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <Link
              to="/catalogue"
              className={`flex items-center gap-1.5 px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider border transition-colors rounded-none ${
                theme === 'light'
                  ? 'text-slate-800 hover:text-slate-950 bg-slate-100 hover:bg-slate-200 border-slate-300'
                  : 'text-slate-300 hover:text-white bg-[#111827] hover:bg-slate-800 border-slate-800'
              }`}
            >
              <FaThList className="text-[#CE1126] text-xs" />
              <span className="hidden xs:inline">Nos Offres</span>
            </Link>

            <Link
              to="/assistance"
              className={`flex items-center gap-1.5 px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider border transition-colors rounded-none ${
                theme === 'light'
                  ? 'text-slate-800 hover:text-slate-950 bg-slate-100 hover:bg-slate-200 border-slate-300'
                  : 'text-slate-300 hover:text-white bg-[#111827] hover:bg-slate-800 border-slate-800'
              }`}
            >
              <FaHeadset
                className={`text-xs ${
                  theme === 'light' ? 'text-emerald-600' : 'text-emerald-400'
                }`}
              />
              <span className="hidden md:inline">Conseiller</span>
            </Link>

            <div
              className={`hidden lg:flex items-center gap-1.5 pl-2 ml-1 border-l text-[9px] font-black uppercase tracking-widest ${
                theme === 'light'
                  ? 'border-slate-200 text-slate-600'
                  : 'border-slate-800 text-slate-400'
              }`}
            >
              <FaShieldAlt className="text-[#CE1126]" />
              <span>Norme ARCA</span>
            </div>
          </nav>

        </div>
      </header>

           {/* ================= 2. CORE INTERFACE DE CALCUL (COMPACTE & RESPONSIVE) ================= */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-3 sm:px-6 py-4 sm:py-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">       
        {/* BLOC GAUCHE : PANNEAU DES PARAMÈTRES (COL 7) */}
        <div className="lg:col-span-7 w-full">
          <motion.div 
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            className={`p-4 sm:p-5 border space-y-4 sm:space-y-5 rounded-none text-left transition-colors duration-300 ${
              theme === 'light'
                ? 'bg-white border-slate-200 shadow-sm'
                : 'bg-[#111827] border-slate-800 shadow-xl'
            }`}
          >
            {/* Étape 1 : Branche d'assurance */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label
                  className={`block text-[10px] font-black uppercase tracking-[0.18em] ${
                    theme === 'light' ? 'text-slate-600' : 'text-slate-400'
                  }`}
                >
                  1. Choisissez la formule
                </label>
                <span className="sm:hidden text-[9px] font-bold uppercase tracking-widest text-[#CE1126]">
                  Glisser →
                </span>
              </div>
              
              <div className="flex overflow-x-auto snap-x snap-mandatory gap-1 pb-1 sm:grid sm:grid-cols-5 sm:gap-1 sm:overflow-visible sm:pb-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                {[
                  { id: 'health', label: 'Santé / Médical', icon: <FaHeartbeat /> },
                  { id: 'auto', label: 'RC Automob', icon: <FaCar /> },
                  { id: 'student', label: 'Scolarité', icon: <FaGraduationCap /> },
                  { id: 'voyage', label: 'Voyage', icon: <FaPlaneDeparture /> },
                  { id: 'collective', label: 'Collective & Mutuelle', icon: <FaUsers /> },
                  { id: 'work_accident', label: 'Accidents Travail', icon: <FaHardHat /> },
                  { id: 'habitation', label: 'Habitation Pro', icon: <FaBuilding /> },
                  { id: 'obseques', label: 'Obsèques & Rapatriement', icon: <FaHandsHelping /> },
                  { id: 'pme', label: 'Multirisque PME', icon: <FaStore /> },
                  { id: 'transport', label: 'Transport & Fret', icon: <FaTruck /> },
                  { id: 'agricole', label: 'Agricole & Élevage', icon: <FaSeedling /> },
                  { id: 'rc_pro', label: 'RC Professionnelle', icon: <FaBriefcase /> },
                  { id: 'chantier', label: 'Chantier & BTP', icon: <FaTools /> },
                  { id: 'micro', label: 'Micro-Assurance', icon: <FaMobileAlt /> },
                  { id: 'cyber', label: 'Cyber-Risques', icon: <FaLock /> }
                ].map((type) => {
                  const isSelected = insuranceType === type.id;
                  return (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setInsuranceType(type.id)}
                      className={`snap-start shrink-0 min-w-[108px] sm:min-w-0 p-2.5 sm:p-3 border flex flex-col items-center justify-center gap-1.5 font-black text-[9px] sm:text-[10px] uppercase tracking-wider transition-all duration-200 rounded-none focus:outline-none ${
                        isSelected
                          ? theme === 'light'
                            ? 'border-[#CE1126] bg-[#CE1126]/10 text-slate-900 shadow-sm'
                            : 'border-[#CE1126] bg-[#CE1126]/15 text-white shadow-sm'
                          : theme === 'light'
                            ? 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-400 hover:text-slate-900 hover:bg-slate-100'
                            : 'border-slate-800 bg-[#090d16] text-slate-400 hover:border-slate-600 hover:text-white'
                      }`}
                    >
                      <span
                        className={`text-base sm:text-lg ${
                          isSelected
                            ? 'text-[#CE1126]'
                            : theme === 'light'
                              ? 'text-slate-500'
                              : 'text-slate-400'
                        }`}
                      >
                        {type.icon}
                      </span>
                      <span className="text-center leading-tight line-clamp-2">{type.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

                        {/* Étape 2 : Bénéficiaires */}
            <div
              className={`space-y-2 pt-3 border-t transition-colors duration-300 ${
                theme === 'light' ? 'border-slate-200' : 'border-slate-800/70'
              }`}
            >
              <label
                className={`text-[10px] font-black uppercase tracking-[0.18em] flex items-center justify-between ${
                  theme === 'light' ? 'text-slate-600' : 'text-slate-400'
                }`}
              >
                <span>2. Bénéficiaires en RDC</span>
                <span
                  className={`font-black text-[11px] border px-2.5 py-0.5 rounded-none ${
                    theme === 'light'
                      ? 'text-[#CE1126] bg-[#CE1126]/10 border-[#CE1126]/30'
                      : 'text-white bg-[#CE1126]/20 border-[#CE1126]/40'
                  }`}
                >
                  {beneficiariesCount} {beneficiariesCount > 1 ? 'Membres' : 'Membre'}
                </span>
              </label>
              
              <div
                className={`flex items-center gap-3 px-3 py-2.5 border rounded-none transition-colors duration-300 ${
                  theme === 'light'
                    ? 'bg-slate-50 border-slate-200'
                    : 'bg-[#090d16] border-slate-800 shadow-inner'
                }`}
              >
                <FaUsers
                  className={`text-sm flex-shrink-0 ${
                    theme === 'light' ? 'text-slate-500' : 'text-slate-400'
                  }`}
                />
                <input
                  type="range"
                  min="1"
                  max="6"
                  value={beneficiariesCount}
                  onChange={(e) => setBeneficiariesCount(parseInt(e.target.value))}
                  className={`w-full h-1.5 rounded-none appearance-none cursor-pointer accent-[#CE1126] ${
                    theme === 'light' ? 'bg-slate-200' : 'bg-slate-800'
                  }`}
                />
                <span
                  className={`text-[10px] font-bold w-6 text-right ${
                    theme === 'light' ? 'text-slate-600' : 'text-slate-500'
                  }`}
                >
                  {beneficiariesCount}/6
                </span>
              </div>

              {beneficiariesCount > 1 && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className={`text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 ${
                    theme === 'light' ? 'text-emerald-600' : 'text-emerald-400'
                  }`}
                >
                  ✓ Réduction familiale de 10% incluse sur les membres additionnels.
                </motion.p>
              )}
            </div>

            {/* Étape 3 : Niveau de couverture (1 seule ligne défilante sur mobile, grille 3 cols sur desktop) */}
            <div
              className={`space-y-2 pt-3 border-t transition-colors duration-300 ${
                theme === 'light' ? 'border-slate-200' : 'border-slate-800/70'
              }`}
            >
              <div className="flex items-center justify-between">
                <label
                  className={`block text-[10px] font-black uppercase tracking-[0.18em] ${
                    theme === 'light' ? 'text-slate-600' : 'text-slate-400'
                  }`}
                >
                  3. Niveau de garanties
                </label>
                <span className="sm:hidden text-[9px] font-bold uppercase tracking-widest text-[#CE1126]">
                  Glisser →
                </span>
              </div>

              <div className="flex overflow-x-auto snap-x snap-mandatory gap-2 pb-1 sm:grid sm:grid-cols-3 sm:overflow-visible sm:pb-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                {[
                  { id: 'essentiel', title: 'Essentiel', desc: 'Couverture basique' },
                  { id: 'standard', title: 'Standard', desc: 'Formule populaire au quotidien' },
                  { id: 'confort', title: 'Confort', desc: 'Équilibre soins / prix' },
                  { id: 'plus', title: 'Plus', desc: 'Garanties étendues et franchise réduite' },
                  { id: 'famille', title: 'Famille', desc: 'Protection multi-bénéficiaires RDC' },
                  { id: 'senior', title: 'Senior', desc: 'Suivi renforcé et assistance dédiée' },
                  { id: 'pro', title: 'Pro', desc: 'Adapté aux indépendants et PME' },
                  { id: 'premium', title: 'Premium', desc: 'Plafonds étendus ARCA' },
                  { id: 'gold', title: 'Gold', desc: 'Tiers payant VIP et carence zéro' },
                  { id: 'prestige', title: 'Prestige', desc: 'Couverture intégrale 100 %' }
                ].map((lvl) => {
                  const isSelected = coverageLevel === lvl.id;
                  return (
                    <button
                      key={lvl.id}
                      type="button"
                      onClick={() => setCoverageLevel(lvl.id)}
                      className={`snap-start shrink-0 min-w-[140px] sm:min-w-0 p-2.5 border text-left flex flex-col justify-center gap-0.5 transition-all duration-200 rounded-none focus:outline-none ${
                        isSelected
                          ? theme === 'light'
                            ? 'border-[#CE1126] bg-[#CE1126]/10 shadow-sm'
                            : 'border-[#CE1126] bg-[#CE1126]/15 shadow-sm'
                          : theme === 'light'
                            ? 'border-slate-200 bg-slate-50 hover:border-slate-400 hover:bg-slate-100'
                            : 'border-slate-800 bg-[#090d16] hover:border-slate-600'
                      }`}
                    >
                      <span
                        className={`text-[10px] sm:text-[11px] font-black uppercase tracking-wider truncate ${
                          isSelected
                            ? 'text-[#CE1126]'
                            : theme === 'light'
                              ? 'text-slate-900'
                              : 'text-white'
                        }`}
                      >
                        {lvl.title}
                      </span>
                      <span
                        className={`text-[9px] sm:text-[10px] font-medium leading-tight line-clamp-2 ${
                          theme === 'light' ? 'text-slate-600' : 'text-[#94a3b8]'
                        }`}
                      >
                        {lvl.desc}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>


               {/* BLOC DROIT : PANNEAU DU RECAP & DEVIS FINTECH (COL 5 - COMPACT & STICKY) */}
        <div className="lg:col-span-5 w-full lg:sticky lg:top-18">
          <motion.div
            initial={{ opacity: 0, x: 15 }}
            animate={{ opacity: 1, x: 0 }}
            className={`border rounded-none overflow-hidden transition-colors duration-300 ${
              theme === 'light'
                ? 'bg-white border-slate-200 shadow-lg'
                : 'bg-[#111827] border-slate-800 shadow-2xl'
            }`}
          >
            {/* En-tête du devis */}
            <div
              className={`px-4 py-3 border-b flex items-center justify-between transition-colors duration-300 ${
                theme === 'light'
                  ? 'bg-slate-50 border-slate-200'
                  : 'bg-[#090d16] border-slate-800'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-[#CE1126] inline-block" />
                <span
                  className={`text-[10px] font-black uppercase tracking-[0.18em] ${
                    theme === 'light' ? 'text-slate-700' : 'text-slate-300'
                  }`}
                >
                  Estimation de Cotisation
                </span>
              </div>
              <span
                className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 ${
                  theme === 'light'
                    ? 'bg-white border border-slate-200 text-slate-800'
                    : 'bg-slate-800 text-slate-300'
                }`}
              >
                {coverageLevel}
              </span>
            </div>

            {/* Corps du devis */}
            <div className="p-4 sm:p-5 space-y-4">
              {/* Prix principal */}
              <div
                className={`flex items-baseline justify-between border-b pb-3 ${
                  theme === 'light' ? 'border-slate-200' : 'border-slate-800/80'
                }`}
              >
                <div>
                  <p
                    className={`text-[10px] uppercase tracking-wider font-bold ${
                      theme === 'light' ? 'text-slate-500' : 'text-slate-400'
                    }`}
                  >
                    Prime Mensuelle Estimée
                  </p>
                  <div className="flex items-baseline gap-1.5 mt-0.5">
                    <span
                      className={`text-2xl sm:text-3xl font-black tracking-tight ${
                        theme === 'light' ? 'text-slate-900' : 'text-white'
                      }`}
                    >
                      {quote?.monthlyPrice ?? '0'} $
                    </span>
                    <span
                      className={`text-[10px] font-bold uppercase ${
                        theme === 'light' ? 'text-slate-500' : 'text-slate-400'
                      }`}
                    >
                      / mois (USD)
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <span
                    className={`text-[9px] font-bold uppercase block ${
                      theme === 'light' ? 'text-emerald-600' : 'text-emerald-400'
                    }`}
                  >
                    Paiement Flexible
                  </span>
                  <span
                    className={`text-[9px] ${
                      theme === 'light' ? 'text-slate-500' : 'text-slate-400'
                    }`}
                  >
                    Mobile Money / Carte
                  </span>
                </div>
              </div>

              {/* Détails clés compacts */}
              <div className="grid grid-cols-2 gap-2 text-left">
                <div
                  className={`p-2.5 border transition-colors duration-300 ${
                    theme === 'light'
                      ? 'bg-slate-50 border-slate-200'
                      : 'bg-[#090d16] border-slate-800/80'
                  }`}
                >
                  <span className="text-[9px] uppercase tracking-wider text-slate-500 block font-bold">
                    Branche
                  </span>
                  <span
                    className={`text-[11px] font-black uppercase truncate block mt-0.5 ${
                      theme === 'light' ? 'text-slate-900' : 'text-white'
                    }`}
                  >
                    {quote?.branch || insuranceType}
                  </span>
                </div>
                <div
                  className={`p-2.5 border transition-colors duration-300 ${
                    theme === 'light'
                      ? 'bg-slate-50 border-slate-200'
                      : 'bg-[#090d16] border-slate-800/80'
                  }`}
                >
                  <span className="text-[9px] uppercase tracking-wider text-slate-500 block font-bold">
                    Plafond Annuel
                  </span>
                  <span
                    className={`text-[11px] font-black truncate block mt-0.5 ${
                      theme === 'light' ? 'text-emerald-600' : 'text-emerald-400'
                    }`}
                  >
                    {quote?.coverageLimit || 'Selon contrat'}
                  </span>
                </div>
              </div>

              {/* Points de réassurance */}
              <ul
                className={`space-y-1.5 text-[10px] sm:text-[11px] ${
                  theme === 'light' ? 'text-slate-700' : 'text-slate-300'
                }`}
              >
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="text-[#CE1126] text-xs shrink-0" />
                  <span>Attestation numérique QR Code immédiate</span>
                </li>
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="text-[#CE1126] text-xs shrink-0" />
                  <span>Réseau de soins et partenaires agréés en RDC</span>
                </li>
                <li className="flex items-center gap-2">
                  <FaInfoCircle className="text-slate-400 text-xs shrink-0" />
                  <span>Couverture pour {beneficiariesCount} bénéficiaire{beneficiariesCount > 1 ? 's' : ''}</span>
                </li>
              </ul>

              {/* Bouton d'action principal */}
              <button
                type="button"
                onClick={handleProceedToPurchase}
                className="w-full py-3 px-4 bg-[#CE1126] hover:bg-[#a80d1e] text-white font-black text-[11px] uppercase tracking-[0.15em] flex items-center justify-center gap-2 transition-all duration-200 shadow-lg rounded-none cursor-pointer"
              >
                <span>Souscrire ce pack</span>
                <FaArrowRight className="text-xs" />
              </button>

              {/* Mention sécurité */}
              <div className="flex items-center justify-center gap-1.5 text-[9px] text-slate-500 uppercase tracking-wider pt-1">
                <FaLock className="text-[10px]" />
                <span>Transaction sécurisée • M-Pesa, Airtel, Orange, Visa</span>
              </div>
            </div>
          </motion.div>
        </div>

      </main>
    </div>
  );
}
