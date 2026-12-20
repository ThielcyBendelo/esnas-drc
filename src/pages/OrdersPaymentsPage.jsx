import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaCreditCard,
  FaCheckCircle,
  FaClock,
  FaDownload,
  FaMobileAlt,
  FaReceipt
} from 'react-icons/fa';
import SubPageHeader from '../components/SubPageHeader';
import { useTheme } from '../contexts/ThemeContext';

const TRANSACTIONS = [
  {
    id: 'TXN-MPESA-99410',
    pack: 'Pack Santé Famille Sérénité',
    provider: 'M-Pesa Vodacom',
    amountUSD: '45,00 $',
    amountCDF: '128 250 FC',
    date: '19 Déc. 2026 • 09:14',
    status: 'paye',
  },
  {
    id: 'TXN-AIRTEL-88201',
    pack: 'Assurance Auto Tiers Complet (1 An)',
    provider: 'Airtel Money',
    amountUSD: '120,00 $',
    amountCDF: '342 000 FC',
    date: '12 Nov. 2026 • 15:30',
    status: 'paye',
  },
  {
    id: 'TXN-ORANGE-74109',
    pack: 'Micro-Assurance Scolaire (2 Enfants)',
    provider: 'Orange Money',
    amountUSD: '10,00 $',
    amountCDF: '28 500 FC',
    date: '05 Sept. 2026 • 11:05',
    status: 'paye',
  },
  {
    id: 'TXN-MPESA-61004',
    pack: 'Assistance Voyage Schengen 15j',
    provider: 'M-Pesa Vodacom',
    amountUSD: '35,00 $',
    amountCDF: '99 750 FC',
    date: '18 Août 2026 • 18:22',
    status: 'en_attente',
  },
];

const OrdersPaymentsPage = () => {
  const { theme } = useTheme();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredTx = TRANSACTIONS.filter((tx) => {
    const matchesStatus = statusFilter === 'all' || tx.status === statusFilter;
    const q = search.toLowerCase().trim();
    const matchesQuery =
      !q ||
      tx.id.toLowerCase().includes(q) ||
      tx.pack.toLowerCase().includes(q) ||
      tx.provider.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  return (
    <div
      className={`min-h-screen pb-24 lg:pb-12 transition-colors duration-300 ${
        theme === 'light'
          ? 'bg-slate-50 text-slate-900'
          : 'bg-[#090d16] text-[#f8fafc]'
      }`}
    >
      {/* Mini-Navbar avec Retour & Recherche */}
      <SubPageHeader
        title="Commandes et Paiements"
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Réf. M-Pesa, Airtel, pack..."
      />

      <main className="max-w-3xl mx-auto px-4 pt-5">
        {/* Résumé financier */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          <div
            className={`p-4 rounded-xl border transition-colors duration-300 ${
              theme === 'light'
                ? 'bg-white border-slate-200 shadow-sm'
                : 'bg-[#111827] border-slate-800'
            }`}
          >
            <span
              className={`text-[11px] font-bold uppercase ${
                theme === 'light' ? 'text-slate-500' : 'text-[#94a3b8]'
              }`}
            >
              Total réglé (2026)
            </span>
            <div
              className={`text-xl sm:text-2xl font-black mt-1 ${
                theme === 'light' ? 'text-amber-600' : 'text-[#FDD100]'
              }`}
            >
              175,00 $
            </div>
            <div className="text-[11px] text-slate-400">≈ 498 750 CDF</div>
          </div>

          <div
            className={`p-4 rounded-xl border transition-colors duration-300 ${
              theme === 'light'
                ? 'bg-white border-slate-200 shadow-sm'
                : 'bg-[#111827] border-slate-800'
            }`}
          >
            <span
              className={`text-[11px] font-bold uppercase ${
                theme === 'light' ? 'text-slate-500' : 'text-[#94a3b8]'
              }`}
            >
              Moyen principal
            </span>
            <div
              className={`text-sm sm:text-base font-black mt-1.5 flex items-center gap-1.5 ${
                theme === 'light' ? 'text-slate-900' : 'text-white'
              }`}
            >
              <FaMobileAlt className="text-[#CE1126]" />
              <span>Mobile Money</span>
            </div>
            <div
              className={`text-[11px] font-medium mt-0.5 ${
                theme === 'light' ? 'text-emerald-600' : 'text-emerald-400'
              }`}
            >
              Paiements instantanés actifs
            </div>
          </div>
        </div>

        {/* Filtres statut */}
        <div className="flex items-center gap-2 mb-4">
          {[
            { id: 'all', label: 'Toutes' },
            { id: 'paye', label: 'Confirmées' },
            { id: 'en_attente', label: 'En attente' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider border transition-colors ${
                statusFilter === tab.id
                  ? 'bg-[#CE1126] text-white border-[#CE1126]'
                  : theme === 'light'
                    ? 'bg-white text-slate-600 border-slate-200 hover:text-slate-900 hover:border-slate-300'
                    : 'bg-[#111827] text-slate-400 border-slate-800 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Liste des transactions */}
        <div className="space-y-3">
          {filteredTx.map((tx) => {
            const isPaid = tx.status === 'paye';
            return (
              <motion.div
                key={tx.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-4 rounded-xl border transition-all ${
                  theme === 'light'
                    ? 'bg-white border-slate-200 hover:border-slate-300 shadow-sm'
                    : 'bg-[#111827] border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div
                      className={`p-2.5 rounded-xl border ${
                        theme === 'light'
                          ? 'bg-amber-50 border-amber-200 text-amber-600'
                          : 'bg-[#090d16] border-slate-800 text-[#FDD100]'
                      }`}
                    >
                      <FaCreditCard size={16} />
                    </div>
                    <div>
                      <span
                        className={`text-[10px] font-mono font-bold ${
                          theme === 'light' ? 'text-slate-500' : 'text-slate-400'
                        }`}
                      >
                        {tx.id} • {tx.provider}
                      </span>
                      <h2
                        className={`text-sm font-bold mt-0.5 ${
                          theme === 'light' ? 'text-slate-900' : 'text-white'
                        }`}
                      >
                        {tx.pack}
                      </h2>
                      <p
                        className={`text-[11px] mt-0.5 ${
                          theme === 'light' ? 'text-slate-500' : 'text-[#94a3b8]'
                        }`}
                      >
                        {tx.date}
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div
                      className={`text-sm sm:text-base font-black ${
                        theme === 'light' ? 'text-amber-600' : 'text-[#FDD100]'
                      }`}
                    >
                      {tx.amountUSD}
                    </div>
                    <div className="text-[10px] text-slate-400">{tx.amountCDF}</div>
                  </div>
                </div>

                <div
                  className={`mt-3 pt-2.5 border-t flex items-center justify-between ${
                    theme === 'light' ? 'border-slate-100' : 'border-slate-800'
                  }`}
                >
                  <span
                    className={`inline-flex items-center gap-1 text-[11px] font-bold ${
                      isPaid
                        ? theme === 'light'
                          ? 'text-emerald-600'
                          : 'text-emerald-400'
                        : theme === 'light'
                          ? 'text-amber-600'
                          : 'text-amber-400'
                    }`}
                  >
                    {isPaid ? <FaCheckCircle size={11} /> : <FaClock size={11} />}
                    {isPaid ? 'Reçu officiel généré' : 'Validation opérateur en cours'}
                  </span>

                  {isPaid && (
                    <button
                      type="button"
                      onClick={() => alert(`Téléchargement du reçu ${tx.id}.pdf`)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${
                        theme === 'light'
                          ? 'bg-sky-50 hover:bg-sky-100 text-[#0284c7]'
                          : 'bg-[#00A3E0]/15 hover:bg-[#00A3E0]/25 text-[#00A3E0]'
                      }`}
                    >
                      <FaReceipt size={11} />
                      <span>Reçu PDF</span>
                      <FaDownload size={10} />
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </main>
    </div>
  );
};

export default OrdersPaymentsPage;
