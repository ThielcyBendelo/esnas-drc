import React, { useEffect, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { FaCheckCircle, FaTimesCircle, FaSpinner, FaHome } from 'react-icons/fa';
import NavbarSecured from '../components/NavbarSecured';
import Footer from '../components/Footer';
import policyService from '../services/policyService.js';
import { useTheme } from '../contexts/ThemeContext';

export default function PayPalReturnPage() {
  const { theme } = useTheme();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const isCancelled = location.pathname.includes('annule');
  const transactionReference = searchParams.get('tx');

  const [status, setStatus] = useState(isCancelled ? 'cancelled' : 'loading');
  const [policyNumber, setPolicyNumber] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isCancelled) return;
    if (!transactionReference) {
      setStatus('error');
      setError('Référence de transaction manquante.');
      return;
    }
    (async () => {
      const result = await policyService.capturePaypal(transactionReference);
      if (result.success) {
        setPolicyNumber(result.policyNumber);
        setStatus('success');
      } else {
        setStatus('error');
        setError(result.error);
      }
    })();
  }, [isCancelled, transactionReference]);

  return (
    <div
      className={`min-h-screen flex flex-col antialiased font-sans transition-colors duration-300 ${
        theme === 'light'
          ? 'bg-slate-50 text-slate-900'
          : 'bg-[#090d16] text-white'
      }`}
    >
      <NavbarSecured />

      <main className="flex-grow max-w-2xl w-full mx-auto px-4 sm:px-6 py-24 pt-32 flex flex-col items-center justify-center">
        <div
          className={`w-full p-8 sm:p-10 border flex flex-col items-center text-center gap-5 transition-colors duration-300 ${
            theme === 'light'
              ? 'bg-white border-slate-200 shadow-lg'
              : 'bg-[#111827] border-slate-800 shadow-2xl'
          }`}
        >
          {status === 'loading' && (
            <>
              <FaSpinner className="animate-spin text-[#CE1126]" size={40} />
              <h1
                className={`text-lg sm:text-xl font-black uppercase tracking-wide ${
                  theme === 'light' ? 'text-slate-900' : 'text-white'
                }`}
              >
                Confirmation du paiement PayPal en cours…
              </h1>
            </>
          )}

          {status === 'success' && (
            <>
              <FaCheckCircle
                className={theme === 'light' ? 'text-emerald-600' : 'text-emerald-400'}
                size={48}
              />
              <h1
                className={`text-lg sm:text-xl font-black uppercase tracking-wide ${
                  theme === 'light' ? 'text-slate-900' : 'text-white'
                }`}
              >
                Paiement confirmé
              </h1>
              <p
                className={`text-sm ${
                  theme === 'light' ? 'text-slate-600' : 'text-[#94a3b8]'
                }`}
              >
                Votre police{' '}
                <span
                  className={`font-mono font-bold ${
                    theme === 'light' ? 'text-slate-900' : 'text-[#FDD100]'
                  }`}
                >
                  {policyNumber}
                </span>{' '}
                est maintenant active.
              </p>
            </>
          )}

          {status === 'cancelled' && (
            <>
              <FaTimesCircle className="text-amber-500" size={48} />
              <h1
                className={`text-lg sm:text-xl font-black uppercase tracking-wide ${
                  theme === 'light' ? 'text-slate-900' : 'text-white'
                }`}
              >
                Paiement annulé
              </h1>
              <p
                className={`text-sm ${
                  theme === 'light' ? 'text-slate-600' : 'text-[#94a3b8]'
                }`}
              >
                Vous avez annulé le paiement PayPal. Aucune somme n&apos;a été débitée.
              </p>
            </>
          )}

          {status === 'error' && (
            <>
              <FaTimesCircle className="text-[#CE1126]" size={48} />
              <h1
                className={`text-lg sm:text-xl font-black uppercase tracking-wide ${
                  theme === 'light' ? 'text-slate-900' : 'text-white'
                }`}
              >
                Échec de la confirmation
              </h1>
              <p
                className={`text-sm ${
                  theme === 'light' ? 'text-slate-600' : 'text-[#94a3b8]'
                }`}
              >
                {error}
              </p>
            </>
          )}

          <Link
            to="/dashboard"
            className={`mt-2 inline-flex items-center gap-2 px-8 py-3.5 font-black uppercase text-[11px] tracking-[0.2em] transition-all ${
              theme === 'light'
                ? 'bg-slate-900 hover:bg-[#CE1126] text-white'
                : 'bg-[#CE1126] hover:bg-[#a80d1e] text-white shadow-lg'
            }`}
          >
            <FaHome size={12} /> Retour au tableau de bord
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
