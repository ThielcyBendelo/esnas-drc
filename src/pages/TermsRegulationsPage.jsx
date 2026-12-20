import React, { useState } from 'react';
import { FaGavel, FaBalanceScale, FaShieldAlt } from 'react-icons/fa';
import SubPageHeader from '../components/SubPageHeader';
import { useTheme } from '../contexts/ThemeContext';

const LEGAL_SECTIONS = [
  {
    id: 'art-1',
    title: 'Article 1 • Cadre Réglementaire & Agrément ARCA',
    content:
      'La plateforme numérique ESNAs opère conformément aux dispositions de la Loi n°15/005 du 17 mars 2015 portant Code des Assurances en République Démocratique du Congo et sous le contrôle de l’Autorité de Régulation et de Contrôle des Assurances (ARCA).',
  },
  {
    id: 'art-2',
    title: 'Article 2 • Prise d’effet des garanties & Paiement Mobile Money',
    content:
      'La couverture d’assurance prend effet dès la validation effective du paiement de la prime en Francs Congolais (CDF) ou Dollars Américains (USD) via les opérateurs agréés (M-Pesa, Airtel Money, Orange Money, Afrimoney) et l’émission de l’attestation numérique horodatée.',
  },
  {
    id: 'art-3',
    title: 'Article 3 • Déclaration de sinistre et délais d’indemnisation',
    content:
      'L’assuré s’engage à déclarer tout sinistre via l’application ou auprès du service d’assistance dans un délai maximum de 5 jours ouvrés (48 heures en cas de vol). L’indemnisation est versée après validation du rapport d’expertise.',
  },
  {
    id: 'art-4',
    title: 'Article 4 • Protection des données médicales et personnelles',
    content:
      'Les informations médicales et pièces justificatives transmises via le Coffre-fort Numérique sont strictement confidentielles, chiffrées et accessibles uniquement aux médecins-conseils et établissements conventionnés autorisés par l’assuré.',
  },
];

const TermsRegulationsPage = () => {
  const { theme } = useTheme();
  const [search, setSearch] = useState('');

  const filteredArticles = LEGAL_SECTIONS.filter((sec) => {
    const q = search.toLowerCase().trim();
    if (!q) return true;
    return sec.title.toLowerCase().includes(q) || sec.content.toLowerCase().includes(q);
  });

  return (
    <div
      className={`min-h-screen pb-24 lg:pb-12 transition-colors duration-300 ${
        theme === 'light'
          ? 'bg-slate-50 text-slate-900'
          : 'bg-[#090d16] text-[#f8fafc]'
      }`}
    >
      <SubPageHeader
        title="Conditions Générales"
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Rechercher un article, ARCA..."
      />

      <main className="max-w-3xl mx-auto px-4 pt-6 space-y-4">
        <div
          className={`p-4 rounded-xl border flex items-center justify-between transition-colors duration-300 ${
            theme === 'light'
              ? 'bg-white border-slate-200 shadow-sm'
              : 'bg-[#111827] border-slate-800'
          }`}
        >
          <div className="flex items-center gap-3">
            <FaBalanceScale
              className={theme === 'light' ? 'text-amber-500' : 'text-[#FDD100]'}
              size={20}
            />
            <div>
              <h2
                className={`text-sm font-black ${
                  theme === 'light' ? 'text-slate-900' : 'text-white'
                }`}
              >
                Règlement Général d’Utilisation
              </h2>
              <p
                className={`text-[11px] ${
                  theme === 'light' ? 'text-slate-500' : 'text-[#94a3b8]'
                }`}
              >
                Dernière mise à jour : Décembre 2026 • République Démocratique du Congo
              </p>
            </div>
          </div>
          <FaShieldAlt
            className={`hidden sm:block ${
              theme === 'light' ? 'text-[#0284c7]' : 'text-[#00A3E0]'
            }`}
            size={18}
          />
        </div>

        <div className="space-y-3">
          {filteredArticles.map((article) => (
            <section
              key={article.id}
              className={`p-4 rounded-xl border space-y-2 transition-colors duration-300 ${
                theme === 'light'
                  ? 'bg-white border-slate-200 shadow-sm'
                  : 'bg-[#111827] border-slate-800'
              }`}
            >
              <h3
                className={`text-xs sm:text-sm font-black flex items-center gap-2 ${
                  theme === 'light' ? 'text-[#0284c7]' : 'text-[#00A3E0]'
                }`}
              >
                <FaGavel size={12} />
                <span>{article.title}</span>
              </h3>
              <p
                className={`text-xs sm:text-sm leading-relaxed ${
                  theme === 'light' ? 'text-slate-600' : 'text-[#94a3b8]'
                }`}
              >
                {article.content}
              </p>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
};

export default TermsRegulationsPage;
