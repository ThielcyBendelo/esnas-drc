import React, { useState } from 'react';
import {
  FaHeadset,
  FaWhatsapp,
  FaPhoneAlt,
  FaChevronDown,
  FaEnvelope,
  FaClock
} from 'react-icons/fa';
import SubPageHeader from '../components/SubPageHeader';
import { useTheme } from '../contexts/ThemeContext';

const FAQ_ITEMS = [
  {
    id: 1,
    category: 'Paiement',
    question: 'Combien de temps faut-il pour recevoir mon attestation après paiement M-Pesa ?',
    answer:
      'Dès la confirmation de votre transaction M-Pesa, Airtel Money ou Orange Money, votre attestation PDF et votre QR Code officiel sont générés instantanément dans votre Portail de Documents (moins de 10 secondes).',
  },
  {
    id: 2,
    category: 'Santé',
    question: 'Comment utiliser mon assurance santé dans un hôpital conventionné à Kinshasa ?',
    answer:
      'Présentez simplement le QR Code de votre Carte Tiers-Payant Santé à l’accueil de l’établissement partenaire. L’agent scanne votre carte pour valider immédiatement votre prise en charge sans avancer de frais.',
  },
  {
    id: 3,
    category: 'Sinistre',
    question: 'Que faire immédiatement en cas d’accident automobile ?',
    answer:
      'Sécurisez les lieux, puis ouvrez l’onglet « Sinistre » de l’application pour prendre 3 à 4 photos des dégâts et envoyer votre localisation. Un expert est alerté en temps réel.',
  },
  {
    id: 4,
    category: 'Scolaire',
    question: 'L’assurance scolaire couvre-t-elle mon enfant sur le trajet maison-école ?',
    answer:
      'Oui, nos packs Micro-Assurance Scolaire couvrent l’élève à l’intérieur de l’établissement ainsi que durant le trajet aller-retour quotidien.',
  },
];

const SupportCenterPage = () => {
  const { theme } = useTheme();
  const [search, setSearch] = useState('');
  const [openFaq, setOpenFaq] = useState(1);

  const filteredFaq = FAQ_ITEMS.filter((item) => {
    const q = search.toLowerCase().trim();
    if (!q) return true;
    return (
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    );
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
        title="Assistance & Support"
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Rechercher une question..."
      />

      <main className="max-w-3xl mx-auto px-4 pt-6 space-y-6">
        {/* Contacts directs 24/7 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <a
            href="https://wa.me"
            target="_blank"
            rel="noopener noreferrer"
            className={`p-4 rounded-xl border flex items-center gap-3.5 transition-colors ${
              theme === 'light'
                ? 'bg-emerald-50 hover:bg-emerald-100/80 border-emerald-200 shadow-sm'
                : 'bg-emerald-600/15 hover:bg-emerald-600/25 border-emerald-500/40'
            }`}
          >
            <div className="h-11 w-11 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0">
              <FaWhatsapp size={22} />
            </div>
            <div>
              <div
                className={`text-sm font-black ${
                  theme === 'light' ? 'text-slate-900' : 'text-white'
                }`}
              >
                WhatsApp Direct
              </div>
              <div
                className={`text-xs font-medium ${
                  theme === 'light' ? 'text-emerald-700' : 'text-emerald-300'
                }`}
              >
                Réponse moyenne : 3 min
              </div>
            </div>
          </a>

          <a
            href="tel:+243810000000"
            className={`p-4 rounded-xl border flex items-center gap-3.5 transition-colors ${
              theme === 'light'
                ? 'bg-red-50 hover:bg-red-100/80 border-red-200 shadow-sm'
                : 'bg-[#CE1126]/15 hover:bg-[#CE1126]/25 border-[#CE1126]/40'
            }`}
          >
            <div className="h-11 w-11 rounded-xl bg-[#CE1126] text-white flex items-center justify-center shrink-0">
              <FaPhoneAlt size={18} />
            </div>
            <div>
              <div
                className={`text-sm font-black ${
                  theme === 'light' ? 'text-slate-900' : 'text-white'
                }`}
              >
                Urgence Sinistre 24h/24
              </div>
              <div
                className={`text-xs font-medium ${
                  theme === 'light' ? 'text-[#CE1126]' : 'text-red-300'
                }`}
              >
                +243 81 000 00 00
              </div>
            </div>
          </a>
        </div>

        {/* Questions fréquentes */}
        <div>
          <h2
            className={`text-xs font-black uppercase tracking-wider mb-3 flex items-center gap-2 ${
              theme === 'light' ? 'text-slate-600' : 'text-slate-400'
            }`}
          >
            <FaHeadset className="text-[#00A3E0]" />
            <span>Questions fréquentes (FAQ)</span>
          </h2>

          <div className="space-y-2.5">
            {filteredFaq.map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`rounded-xl border overflow-hidden transition-colors duration-300 ${
                    theme === 'light'
                      ? 'bg-white border-slate-200 shadow-sm'
                      : 'bg-[#111827] border-slate-800'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                    className="w-full p-4 flex items-center justify-between gap-3 text-left"
                  >
                    <div>
                      <span
                        className={`text-[10px] font-extrabold uppercase ${
                          theme === 'light' ? 'text-[#0284c7]' : 'text-[#00A3E0]'
                        }`}
                      >
                        {faq.category}
                      </span>
                      <h3
                        className={`text-xs sm:text-sm font-bold mt-0.5 ${
                          theme === 'light' ? 'text-slate-900' : 'text-white'
                        }`}
                      >
                        {faq.question}
                      </h3>
                    </div>
                    <FaChevronDown
                      size={12}
                      className={`shrink-0 transition-transform ${
                        isOpen
                          ? 'rotate-180 text-[#CE1126]'
                          : theme === 'light'
                            ? 'text-slate-500'
                            : 'text-slate-400'
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div
                      className={`px-4 pb-4 pt-2 text-xs leading-relaxed border-t ${
                        theme === 'light'
                          ? 'text-slate-600 border-slate-100 bg-slate-50/50'
                          : 'text-[#94a3b8] border-slate-800/80'
                      }`}
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Horaires agence */}
        <div
          className={`p-4 rounded-xl border flex items-center justify-between text-xs transition-colors duration-300 ${
            theme === 'light'
              ? 'bg-white border-slate-200 text-slate-600 shadow-sm'
              : 'bg-[#111827] border-slate-800 text-slate-400'
          }`}
        >
          <span className="flex items-center gap-2">
            <FaClock className={theme === 'light' ? 'text-amber-500' : 'text-[#FDD100]'} />
            <span>Agences Kinshasa (Gombe) : Lun - Sam, 08h00 - 17h30</span>
          </span>
          <span
            className={`hidden sm:flex items-center gap-1.5 font-medium ${
              theme === 'light' ? 'text-slate-800' : 'text-slate-300'
            }`}
          >
            <FaEnvelope /> support@esnas.cd
          </span>
        </div>
      </main>
    </div>
  );
};

export default SupportCenterPage;
