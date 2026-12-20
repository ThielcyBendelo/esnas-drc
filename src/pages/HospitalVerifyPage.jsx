import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import {
  FaHospital, FaShieldAlt, FaSearch, FaCheckCircle, FaTimesCircle,
  FaSpinner, FaLock, FaHome, FaUserShield, FaExclamationTriangle, FaIdCard
} from 'react-icons/fa';
// import NavbarSecured from '../components/NavbarSecured';
// import Footer from '../components/Footer';

const API = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/$/, '');

function money(n) {
  return Number(n || 0).toLocaleString('en-US', { maximumFractionDigits: 0 }) + ' USD';
}

export default function HospitalVerifyPage() {
  const navigate = useNavigate();

  const [policyNumber, setPolicyNumber] = useState('');
  const [pin, setPin] = useState('');
  const [pinRequired, setPinRequired] = useState(false);
  const [loading, setLoading] = useState(false);
  const [boot, setBoot] = useState(true);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const { theme } = useTheme();


  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(`${API}/hospital/config`);
        const data = await res.json();
        if (!cancelled) setPinRequired(!!data.pinRequired);
      } catch {
        if (!cancelled) setError('API indisponible. Vérifiez que le serveur tourne.');
      } finally {
        if (!cancelled) setBoot(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  async function onSubmit(e) {
    e.preventDefault();
    setError('');
    setResult(null);
    const pn = policyNumber.trim();
    if (pn.length < 5) {
      setError('Saisissez un numéro de police valide (ex: DRC-2026-12345).');
      return;
    }
    if (pinRequired && !pin.trim()) {
      setError('Code établissement requis.');
      return;
    }

    setLoading(true);
    try {
      const headers = { 'Content-Type': 'application/json' };
      if (pin.trim()) headers['X-Hospital-Pin'] = pin.trim();
      const res = await fetch(`${API}/hospital/verify/${encodeURIComponent(pn)}`, { headers });
      const data = await res.json();
      if (!res.ok && res.status !== 404) {
        throw new Error(data.message || `Erreur ${res.status}`);
      }
      setResult(data);
      if (data.message && !data.success && res.status === 404) {
        setError(data.message);
      }
    } catch (err) {
      setError(err.message || 'Échec de la vérification');
    } finally {
      setLoading(false);
    }
  }

  return (
        <div
      className={`min-h-screen flex flex-col pb-24 antialiased font-sans transition-colors duration-300 ${
        theme === 'light'
          ? 'bg-slate-50 text-slate-900'
          : 'bg-[#090d16] text-slate-100'
      }`}
    >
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
              className={`flex items-center gap-1.5 px-2.5 py-1.5 border transition-colors duration-200 rounded-none shrink-0 cursor-pointer ${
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
              <FaHospital className="text-[#CE1126] text-xs sm:text-sm shrink-0" />
              <h1
                className={`text-xs sm:text-sm font-black uppercase tracking-wider truncate ${
                  theme === 'light' ? 'text-slate-900' : 'text-white'
                }`}
              >
                Portail Hôpital{' '}
                <span
                  className={`font-bold hidden md:inline ${
                    theme === 'light' ? 'text-slate-500' : 'text-slate-400'
                  }`}
                >
                  | Contrôle Tiers-Payant
                </span>
              </h1>
            </div>
          </div>

          {/* Droite : Liens rapides établissement */}
          <nav className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <Link
              to="/reseau-soins"
              className={`flex items-center gap-1.5 px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider border transition-colors rounded-none ${
                theme === 'light'
                  ? 'text-slate-800 hover:text-slate-950 bg-slate-100 hover:bg-slate-200 border-slate-300'
                  : 'text-slate-300 hover:text-white bg-[#111827] hover:bg-slate-800 border-slate-800'
              }`}
            >
              <FaShieldAlt
                className={`text-xs ${
                  theme === 'light' ? 'text-[#0284c7]' : 'text-[#00A3E0]'
                }`}
              />
              <span className="hidden xs:inline">Réseau Soins</span>
            </Link>

            <Link
              to="/login"
              className={`flex items-center gap-1.5 px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider border transition-colors rounded-none ${
                theme === 'light'
                  ? 'text-slate-800 hover:text-slate-950 bg-slate-100 hover:bg-slate-200 border-slate-300'
                  : 'text-slate-300 hover:text-white bg-[#111827] hover:bg-slate-800 border-slate-800'
              }`}
            >
              <FaUserShield
                className={`text-xs ${
                  theme === 'light' ? 'text-emerald-600' : 'text-emerald-400'
                }`}
              />
              <span className="hidden md:inline">Connexion Staff</span>
            </Link>
          </nav>

        </div>
      </header>

      {/* ================= 2. CONTENU PRINCIPAL COMPACT ================= */}
      <main className="flex-grow max-w-6xl w-full mx-auto px-3 sm:px-6 py-4 sm:py-6">
        
        {/* En-tête compact */}
        <div
          className={`mb-4 sm:mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b pb-3 ${
            theme === 'light' ? 'border-slate-200' : 'border-slate-800/80'
          }`}
        >
          <div>
            <p
              className={`text-[9px] sm:text-[10px] font-black uppercase tracking-[0.18em] mb-1 ${
                theme === 'light' ? 'text-[#0284c7]' : 'text-[#00A3E0]'
              }`}
            >
              Espace Hôpital & Clinique Partenaire RDC
            </p>
            <h2
              className={`text-lg sm:text-2xl font-black tracking-tight uppercase leading-none flex items-center gap-2 ${
                theme === 'light' ? 'text-slate-900' : 'text-white'
              }`}
            >
              <FaHospital className="text-[#CE1126] text-base sm:text-xl" /> Vérification de Police
            </h2>
          </div>
          <p
            className={`text-[11px] max-w-md sm:text-right leading-snug ${
              theme === 'light' ? 'text-slate-600' : 'text-slate-400'
            }`}
          >
            Contrôle instantané sans compte staff. Données personnelles partiellement anonymisées.
          </p>
        </div>

        {/* Grille 2 colonnes : Recherche (Col 5) + Résultat / Verdict (Col 7) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
          
          {/* COLONNE GAUCHE : FORMULAIRE DE VÉRIFICATION */}
          <div className="lg:col-span-5 w-full space-y-3">
            {boot ? (
              <div
                className={`border p-4 flex items-center gap-2 text-xs ${
                  theme === 'light'
                    ? 'bg-white border-slate-200 text-slate-600 shadow-sm'
                    : 'bg-[#111827] border-slate-800 text-slate-400'
                }`}
              >
                <FaSpinner className="animate-spin text-[#00A3E0]" /> Chargement de la configuration…
              </div>
            ) : (
              <form
                onSubmit={onSubmit}
                className={`border p-4 sm:p-5 space-y-3.5 rounded-none transition-colors duration-300 ${
                  theme === 'light'
                    ? 'bg-white border-slate-200 shadow-md'
                    : 'bg-[#111827] border-slate-800 shadow-xl'
                }`}
              >
                <div className="space-y-1">
                  <label
                    className={`block text-[10px] font-black uppercase tracking-[0.15em] ${
                      theme === 'light' ? 'text-slate-600' : 'text-slate-400'
                    }`}
                  >
                    N° de police assuré *
                  </label>
                  <input
                    value={policyNumber}
                    onChange={(e) => setPolicyNumber(e.target.value.toUpperCase())}
                    placeholder="DRC-2026-XXXXX"
                    className={`w-full px-3 py-2 border text-xs sm:text-sm font-mono font-bold focus:outline-none focus:border-[#00A3E0] rounded-none transition-colors ${
                      theme === 'light'
                        ? 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 focus:bg-white'
                        : 'bg-[#090d16] border-slate-800 text-white placeholder-slate-600'
                    }`}
                    autoComplete="off"
                  />
                </div>

                {pinRequired && (
                  <div className="space-y-1">
                    <label
                      className={`block text-[10px] font-black uppercase tracking-[0.15em] flex items-center gap-1.5 ${
                        theme === 'light' ? 'text-slate-600' : 'text-slate-400'
                      }`}
                    >
                      <FaLock className="text-[#CE1126]" /> Code établissement (PIN) *
                    </label>
                    <input
                      type="password"
                      value={pin}
                      onChange={(e) => setPin(e.target.value)}
                      placeholder="PIN fourni par ESNAS"
                      className={`w-full px-3 py-2 border text-xs sm:text-sm font-bold focus:outline-none focus:border-[#00A3E0] rounded-none transition-colors ${
                        theme === 'light'
                          ? 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 focus:bg-white'
                          : 'bg-[#090d16] border-slate-800 text-white placeholder-slate-600'
                      }`}
                    />
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#00A3E0] hover:bg-[#008ec4] text-white text-[11px] font-black uppercase tracking-[0.14em] transition-colors disabled:opacity-60 rounded-none cursor-pointer"
                >
                  {loading ? <FaSpinner className="animate-spin" /> : <FaSearch className="text-xs" />}
                  <span>Vérifier le contrat</span>
                </button>
              </form>
            )}

             {error && (
              <div
                className={`border px-3.5 py-2.5 text-xs font-bold flex items-start gap-2 rounded-none transition-colors duration-300 ${
                  theme === 'light'
                    ? 'bg-red-50 border-red-200 text-red-700'
                    : 'bg-red-950/40 border-red-500/40 text-red-300'
                }`}
              >
                <FaExclamationTriangle
                  className={`shrink-0 mt-0.5 ${
                    theme === 'light' ? 'text-[#CE1126]' : 'text-red-400'
                  }`}
                />
                <span>{error}</span>
              </div>
            )}
          </div>

          {/* COLONNE DROITE : RÉSULTAT & FICHE DE PRISE EN CHARGE */}
          <div className="lg:col-span-7 w-full">
            {!result ? (
              <div
                className={`border border-dashed p-5 sm:p-6 text-left space-y-2.5 rounded-none transition-colors duration-300 ${
                  theme === 'light'
                    ? 'bg-white border-slate-300 shadow-sm'
                    : 'bg-[#111827]/60 border-slate-800'
                }`}
              >
                <span
                  className={`text-[10px] font-black uppercase tracking-widest block ${
                    theme === 'light' ? 'text-slate-500' : 'text-slate-400'
                  }`}
                >
                  En attente de contrôle
                </span>
                <p
                  className={`text-xs leading-relaxed ${
                    theme === 'light' ? 'text-slate-700' : 'text-slate-300'
                  }`}
                >
                  Saisissez le numéro figurant sur la carte numérique ou l&apos;attestation QR Code du patient pour vérifier immédiatement :
                </p>
                <ul
                  className={`text-[11px] space-y-1 pt-1 ${
                    theme === 'light' ? 'text-slate-600' : 'text-slate-400'
                  }`}
                >
                  <li>• La validité temporelle du contrat et le statut actif</li>
                  <li>• Le plafond annuel restant disponible en USD</li>
                  <li>• L&apos;autorisation directe de prise en charge (Tiers-Payant)</li>
                </ul>
              </div>
            ) : (
              <div
                className={`border p-4 sm:p-5 space-y-4 rounded-none transition-colors duration-300 ${
                  result.valid
                    ? theme === 'light'
                      ? 'border-emerald-300 bg-emerald-50/70 shadow-md'
                      : 'border-emerald-500/50 bg-emerald-950/20 shadow-xl'
                    : theme === 'light'
                      ? 'border-amber-300 bg-amber-50/70 shadow-md'
                      : 'border-amber-500/50 bg-amber-950/20 shadow-xl'
                }`}
              >
                {/* Bandeau statut principal */}
                <div
                  className={`flex flex-wrap items-center justify-between gap-2 border-b pb-3 ${
                    theme === 'light' ? 'border-slate-200' : 'border-white/10'
                  }`}
                >
                  <div className="flex items-center gap-2 text-sm sm:text-base font-black uppercase tracking-wider">
                    {result.valid ? (
                      <>
                        <FaCheckCircle
                          className={`text-lg ${
                            theme === 'light' ? 'text-emerald-600' : 'text-emerald-400'
                          }`}
                        />
                        <span
                          className={
                            theme === 'light' ? 'text-emerald-800' : 'text-emerald-300'
                          }
                        >
                          Contrat Valide
                        </span>
                      </>
                    ) : (
                      <>
                        <FaTimesCircle
                          className={`text-lg ${
                            theme === 'light' ? 'text-amber-600' : 'text-amber-400'
                          }`}
                        />
                        <span
                          className={
                            theme === 'light' ? 'text-amber-800' : 'text-amber-300'
                          }
                        >
                          Contrat Non Valide
                        </span>
                      </>
                    )}
                  </div>
                  {result.policy && (
                    <span
                      className={`px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider border ${
                        result.policy.careAuthorized
                          ? theme === 'light'
                            ? 'bg-emerald-100 border-emerald-300 text-emerald-800'
                            : 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                          : theme === 'light'
                            ? 'bg-red-100 border-red-300 text-red-800'
                            : 'bg-red-500/20 border-red-500/40 text-red-300'
                      }`}
                    >
                      Tiers-Payant : {result.policy.careAuthorized ? 'AUTORISÉ' : 'REFUSÉ'}
                    </span>
                  )}
                </div>

                {result.guidance && (
                  <p
                    className={`text-xs leading-relaxed ${
                      theme === 'light' ? 'text-slate-700' : 'text-slate-200'
                    }`}
                  >
                    {result.guidance}
                  </p>
                )}
                {result.reasons?.length > 0 && (
                  <p
                    className={`text-[11px] font-semibold ${
                      theme === 'light' ? 'text-amber-700' : 'text-amber-300'
                    }`}
                  >
                    Motifs : {result.reasons.join(', ')}
                  </p>
                )}

                {/* Grille des données du contrat */}
                {result.policy && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-left">
                    <div
                      className={`p-2.5 border transition-colors duration-300 ${
                        theme === 'light'
                          ? 'bg-white border-slate-200'
                          : 'bg-[#090d16] border-slate-800'
                      }`}
                    >
                      <span className="text-[9px] uppercase font-bold text-slate-500 block">
                        N° Police
                      </span>
                      <span
                        className={`text-xs font-mono font-black block mt-0.5 ${
                          theme === 'light' ? 'text-slate-900' : 'text-white'
                        }`}
                      >
                        {result.policy.policyNumber}
                      </span>
                    </div>

                    <div
                      className={`p-2.5 border transition-colors duration-300 ${
                        theme === 'light'
                          ? 'bg-white border-slate-200'
                          : 'bg-[#090d16] border-slate-800'
                      }`}
                    >
                      <span className="text-[9px] uppercase font-bold text-slate-500 block">
                        Branche & Niveau
                      </span>
                      <span
                        className={`text-xs font-bold capitalize block mt-0.5 ${
                          theme === 'light' ? 'text-slate-900' : 'text-white'
                        }`}
                      >
                        {result.policy.branch} · {result.policy.coverageLevel}
                      </span>
                    </div>

                    <div
                      className={`p-2.5 border col-span-2 sm:col-span-1 transition-colors duration-300 ${
                        theme === 'light'
                          ? 'bg-white border-slate-200'
                          : 'bg-[#090d16] border-slate-800'
                      }`}
                    >
                      <span className="text-[9px] uppercase font-bold text-slate-500 block">
                        Plafond Restant
                      </span>
                      <span
                        className={`text-xs font-black block mt-0.5 ${
                          theme === 'light' ? 'text-emerald-600' : 'text-emerald-400'
                        }`}
                      >
                        {money(result.policy.remainingLimitUSD)}{' '}
                        <span
                          className={`text-[10px] font-normal ${
                            theme === 'light' ? 'text-slate-500' : 'text-slate-400'
                          }`}
                        >
                          / {money(result.policy.annualLimitUSD)}
                        </span>
                      </span>
                    </div>

                    <div
                      className={`p-2.5 border col-span-2 transition-colors duration-300 ${
                        theme === 'light'
                          ? 'bg-white border-slate-200'
                          : 'bg-[#090d16] border-slate-800'
                      }`}
                    >
                      <span className="text-[9px] uppercase font-bold text-slate-500 block">
                        Période de validité
                      </span>
                      <span
                        className={`text-xs font-bold block mt-0.5 ${
                          theme === 'light' ? 'text-slate-800' : 'text-slate-200'
                        }`}
                      >
                        {result.policy.startDate ? new Date(result.policy.startDate).toLocaleDateString() : '—'} →{' '}
                        {result.policy.endDate ? new Date(result.policy.endDate).toLocaleDateString() : '—'}
                      </span>
                    </div>

                    <div
                      className={`p-2.5 border transition-colors duration-300 ${
                        theme === 'light'
                          ? 'bg-white border-slate-200'
                          : 'bg-[#090d16] border-slate-800'
                      }`}
                    >
                      <span className="text-[9px] uppercase font-bold text-slate-500 block">
                        Sinistres ouverts
                      </span>
                      <span
                        className={`text-xs font-bold block mt-0.5 ${
                          theme === 'light' ? 'text-slate-900' : 'text-white'
                        }`}
                      >
                        {result.policy.openClaimCount}
                      </span>
                    </div>
                  </div>
                )}

                {/* Identité bénéficiaire */}
                {result.beneficiary && (
                  <div
                    className={`p-3 border flex items-start justify-between gap-2 transition-colors duration-300 ${
                      theme === 'light'
                        ? 'bg-white border-slate-200'
                        : 'bg-[#090d16] border-slate-800'
                    }`}
                  >
                    <div>
                      <span
                        className={`text-[9px] uppercase font-black tracking-wider flex items-center gap-1.5 ${
                          theme === 'light' ? 'text-slate-500' : 'text-slate-400'
                        }`}
                      >
                        <FaIdCard
                          className={theme === 'light' ? 'text-[#0284c7]' : 'text-[#00A3E0]'}
                        />{' '}
                        Bénéficiaire (Identité partielle)
                      </span>
                      <p
                        className={`text-xs sm:text-sm font-black mt-0.5 ${
                          theme === 'light' ? 'text-slate-900' : 'text-white'
                        }`}
                      >
                        {result.beneficiary.displayName}
                      </p>
                      <p
                        className={`text-[11px] mt-0.5 ${
                          theme === 'light' ? 'text-slate-600' : 'text-slate-400'
                        }`}
                      >
                        {result.beneficiary.city || '—'} · {result.beneficiary.phone || 'tél. masqué'} ·{' '}
                        {result.beneficiary.nationalIdHint || 'CNI n/a'}
                      </p>
                    </div>
                  </div>
                )}

                <p className="text-[10px] text-slate-500 pt-1">
                  Horodatage contrôle : {result.checkedAt ? new Date(result.checkedAt).toLocaleString() : '—'} · Mode :{' '}
                  {result.accessMode || 'open'}
                </p>
              </div>
            )}
          </div>

        </div>
      </main>
    </div>
  );
}
