import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import {
  FaBell,
  FaCheckDouble,
  FaShieldAlt,
  FaMobileAlt,
  FaExclamationCircle,
  FaFilePdf,
  FaTrashAlt,
  FaChevronRight,
  FaClock,
  FaSearch,
  FaTimes,
  FaHistory
} from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const INITIAL_NOTIFICATIONS = [
  {
    id: 1,
    category: 'paiement',
    title: 'Paiement M-Pesa confirmé (45,00 $)',
    message: 'Votre souscription au Pack Santé Famille Sérénité est active. Votre attestation QR Code est prête.',
    time: 'Il y a 12 min',
    unread: true,
    actionLabel: 'Voir mon attestation',
    actionPath: '/dashboard',
  },
  {
    id: 2,
    category: 'sinistre',
    title: 'Mise à jour dossier Sinistre #SIN-2026-84',
    message: 'Votre déclaration Auto a été validée par notre expert à Kinshasa. Indemnisation en cours de traitement.',
    time: 'Il y a 2 heures',
    unread: true,
    actionLabel: 'Suivre le dossier',
    actionPath: '/declaration-sinistre',
  },
  {
    id: 3,
    category: 'contrat',
    title: 'Échéance Assurance Auto dans 5 jours',
    message: 'Le contrat du véhicule plaque 4582 AB 01 arrive à expiration. Renouvelez en 30s via Mobile Money.',
    time: 'Hier, 16:40',
    unread: true,
    actionLabel: 'Renouveler maintenant',
    actionPath: '/simulateur',
  },
  {
    id: 4,
    category: 'offre',
    title: 'Nouveau : Micro-Assurance Scolaire dès 5$',
    message: 'Protégez vos enfants pour toute l’année scolaire 2026-2027 contre les accidents et frais médicaux.',
    time: '15 Déc. 2026',
    unread: false,
    actionLabel: 'Découvrir le pack',
    actionPath: '/packs-micro',
  },
];

const FILTERS = [
  { id: 'all', label: 'Toutes' },
  { id: 'unread', label: 'Non lues' },
  { id: 'paiement', label: 'Paiements' },
  { id: 'sinistre', label: 'Sinistres' },
  { id: 'contrat', label: 'Contrats' },
];

const NotificationsPage = () => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [activeFilter, setActiveFilter] = useState('all');
  const { theme } = useTheme();

  // États pour la modale de recherche & historique
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const unreadCount = notifications.filter((n) => n.unread).length;

  // Fermer la modale avec la touche Échap
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsSearchModalOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((item) => ({ ...item, unread: false })));
  };

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, unread: false } : item))
    );
  };

  const deleteNotification = (e, id) => {
    e.stopPropagation();
    setNotifications((prev) => prev.filter((item) => item.id !== id));
  };

  const filteredNotifications = notifications.filter((item) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'unread') return item.unread;
    return item.category === activeFilter;
  });

  // Filtrage en direct dans la modale d'historique
  const modalSearchResults = notifications.filter((item) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      item.title.toLowerCase().includes(q) ||
      item.message.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.time.toLowerCase().includes(q)
    );
  });

  const getCategoryStyle = (category) => {
    switch (category) {
      case 'paiement':
        return {
          icon: FaMobileAlt,
          color: 'text-[#FDD100]',
          bg: 'bg-[#FDD100]/10',
          border: 'border-[#FDD100]/30',
          accentBar: 'bg-[#FDD100]',
        };
      case 'sinistre':
        return {
          icon: FaExclamationCircle,
          color: 'text-[#CE1126]',
          bg: 'bg-[#CE1126]/15',
          border: 'border-[#CE1126]/40',
          accentBar: 'bg-[#CE1126]',
        };
      case 'contrat':
        return {
          icon: FaShieldAlt,
          color: 'text-[#00A3E0]',
          bg: 'bg-[#00A3E0]/10',
          border: 'border-[#00A3E0]/30',
          accentBar: 'bg-[#00A3E0]',
        };
      default:
        return {
          icon: FaFilePdf,
          color: 'text-slate-200',
          bg: 'bg-white/5',
          border: 'border-white/10',
          accentBar: 'bg-slate-400',
        };
    }
  };

    return (
    <div
      className={`min-h-screen pb-24 lg:pb-12 transition-colors duration-300 ${
        theme === 'light'
          ? 'bg-slate-50 text-slate-900'
          : 'bg-[#090d16] text-[#f8fafc]'
      }`}
    >
      <main className="max-w-3xl mx-auto px-4 pt-5 sm:pt-8">
        {/* En-tête de la page */}
        <div className="flex items-start justify-between gap-3 mb-6">
          <div>
            <div className="flex items-center gap-2.5">
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-lg border ${
                  theme === 'light'
                    ? 'bg-[#CE1126]/10 border-[#CE1126]/30 text-[#CE1126]'
                    : 'bg-[#CE1126]/15 border-[#CE1126]/40 text-[#CE1126]'
                }`}
              >
                <FaBell size={14} />
              </span>
              <h1
                className={`text-xl sm:text-2xl font-black tracking-tight ${
                  theme === 'light' ? 'text-slate-900' : 'text-white'
                }`}
              >
                Notifications
              </h1>
              {unreadCount > 0 && (
                <span className="px-2 py-0.5 text-xs font-extrabold rounded-full bg-[#CE1126] text-white">
                  {unreadCount}
                </span>
              )}
            </div>
            <p
              className={`text-xs sm:text-sm mt-1 ${
                theme === 'light' ? 'text-slate-600' : 'text-[#94a3b8]'
              }`}
            >
              Suivi en temps réel de vos contrats, paiements Mobile Money et sinistres.
            </p>
          </div>

          {/* Actions de l'en-tête : Icône Recherche + Tout lire */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsSearchModalOpen(true)}
              aria-label="Rechercher dans l'historique des notifications"
              title="Rechercher dans l'historique"
              className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-all ${
                theme === 'light'
                  ? 'bg-white hover:bg-slate-100 border-slate-200 hover:border-[#00A3E0] text-slate-700 hover:text-[#00A3E0] shadow-sm'
                  : 'bg-[#111827] hover:bg-white/10 border-[#1f2937] hover:border-[#00A3E0]/50 text-slate-300 hover:text-[#00A3E0]'
              }`}
            >
              <FaSearch size={13} />
            </button>

            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllAsRead}
                className={`flex items-center gap-1.5 px-3 py-2 h-9 rounded-lg border text-xs font-bold transition-colors ${
                  theme === 'light'
                    ? 'bg-white hover:bg-slate-100 border-slate-200 text-[#0284c7] shadow-sm'
                    : 'bg-[#111827] hover:bg-white/5 border-[#1f2937] text-[#00A3E0]'
                }`}
              >
                <FaCheckDouble size={12} />
                <span className="hidden sm:inline">Tout marquer comme lu</span>
                <span className="sm:hidden">Tout lire</span>
              </button>
            )}
          </div>
        </div>

        {/* Barre de filtres horizontale optimisée mobile */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-4 no-scrollbar">
          {FILTERS.map((filter) => {
            const isSelected = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={`shrink-0 px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all border ${
                  isSelected
                    ? 'bg-[#CE1126] text-white border-[#CE1126] shadow-[0_0_15px_rgba(206,17,38,0.25)]'
                    : theme === 'light'
                      ? 'bg-white text-slate-600 border-slate-200 hover:text-slate-900 hover:border-slate-300'
                      : 'bg-[#111827] text-[#94a3b8] border-[#1f2937] hover:text-white hover:border-white/20'
                }`}
              >
                {filter.label}
                {filter.id === 'unread' && unreadCount > 0 && ` (${unreadCount})`}
              </button>
            );
          })}
        </div>

        {/* Liste des notifications */}
        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {filteredNotifications.length > 0 ? (
              filteredNotifications.map((notif) => {
                const style = getCategoryStyle(notif.category);
                const IconComponent = style.icon;

                return (
                  <motion.div
                    key={notif.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    onClick={() => markAsRead(notif.id)}
                    className={`relative overflow-hidden rounded-xl border transition-all cursor-pointer ${
                      theme === 'light'
                        ? notif.unread
                          ? 'bg-white border-slate-300 shadow-[0_4px_20px_rgba(15,23,42,0.06)]'
                          : 'bg-white/70 border-slate-200 opacity-85 hover:opacity-100'
                        : notif.unread
                          ? 'bg-[#111827] border-white/20 shadow-[0_4px_20px_rgba(0,0,0,0.4)]'
                          : 'bg-[#111827] border-[#1f2937] opacity-80 hover:opacity-100'
                    }`}
                  >
                    {notif.unread && (
                      <div className={`absolute inset-y-0 left-0 w-1 ${style.accentBar}`} />
                    )}

                    <div className="p-4 flex items-start gap-3.5">
                      <div
                        className={`shrink-0 flex h-10 w-10 items-center justify-center rounded-xl border ${style.bg} ${style.border} ${style.color}`}
                      >
                        <IconComponent size={17} />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h2
                            className={`text-sm sm:text-base leading-snug ${
                              theme === 'light'
                                ? notif.unread
                                  ? 'font-bold text-slate-900'
                                  : 'font-semibold text-slate-700'
                                : notif.unread
                                  ? 'font-bold text-white'
                                  : 'font-semibold text-slate-200'
                            }`}
                          >
                            {notif.title}
                          </h2>
                          <button
                            type="button"
                            onClick={(e) => deleteNotification(e, notif.id)}
                            aria-label="Supprimer la notification"
                            className={`p-1 transition-colors ${
                              theme === 'light'
                                ? 'text-slate-400 hover:text-[#CE1126]'
                                : 'text-slate-500 hover:text-[#CE1126]'
                            }`}
                          >
                            <FaTrashAlt size={12} />
                          </button>
                        </div>

                        <p
                          className={`text-xs sm:text-sm mt-1 leading-relaxed ${
                            theme === 'light' ? 'text-slate-600' : 'text-[#94a3b8]'
                          }`}
                        >
                          {notif.message}
                        </p>

                        {/* Pied de carte : Horodatage + Bouton d'action */}
                        <div
                          className={`mt-3 pt-2.5 border-t flex items-center justify-between gap-2 ${
                            theme === 'light' ? 'border-slate-100' : 'border-[#1f2937]'
                          }`}
                        >
                          <span
                            className={`flex items-center gap-1.5 text-[11px] font-medium ${
                              theme === 'light' ? 'text-slate-500' : 'text-slate-400'
                            }`}
                          >
                            <FaClock size={10} />
                            {notif.time}
                          </span>

                          {notif.actionLabel && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                markAsRead(notif.id);
                                navigate(notif.actionPath);
                              }}
                              className={`inline-flex items-center gap-1 text-xs font-bold transition-colors ${
                                theme === 'light'
                                  ? 'text-[#0284c7] hover:text-[#CE1126]'
                                  : 'text-[#00A3E0] hover:text-[#FDD100]'
                              }`}
                            >
                              <span>{notif.actionLabel}</span>
                              <FaChevronRight size={10} />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })
            ) : (
              /* État vide */
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={`rounded-xl border p-10 text-center ${
                  theme === 'light'
                    ? 'bg-white border-slate-200 shadow-sm'
                    : 'bg-[#111827] border-[#1f2937]'
                }`}
              >
                <div
                  className={`mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full ${
                    theme === 'light'
                      ? 'bg-slate-100 text-slate-500'
                      : 'bg-white/5 text-slate-400'
                  }`}
                >
                  <FaBell size={20} />
                </div>
                <h3
                  className={`text-base font-bold ${
                    theme === 'light' ? 'text-slate-900' : 'text-white'
                  }`}
                >
                  Aucune notification
                </h3>
                <p
                  className={`text-xs sm:text-sm mt-1 max-w-sm mx-auto ${
                    theme === 'light' ? 'text-slate-600' : 'text-[#94a3b8]'
                  }`}
                >
                  Vous êtes à jour ! Vos confirmations de paiement et alertes de contrat apparaîtront ici.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>


               {/* ===================================================================== */}
      {/* MODALE PLEIN ÉCRAN : HISTORIQUE & RECHERCHE DES NOTIFICATIONS         */}
      {/* ===================================================================== */}
      <AnimatePresence>
        {isSearchModalOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.2 }}
            className={`fixed inset-0 z-[9999] flex flex-col w-full h-[100dvh] sm:p-6 sm:backdrop-blur-md sm:items-center sm:justify-center transition-colors duration-300 ${
              theme === 'light'
                ? 'bg-slate-50 sm:bg-slate-900/50'
                : 'bg-[#090d16] sm:bg-[#090d16]/85'
            }`}
          >
            {/* Conteneur interne : 100% largeur/hauteur sur mobile, centré sur desktop */}
            <div
              className={`flex flex-col w-full h-full sm:max-w-2xl sm:h-[85vh] sm:rounded-2xl sm:border shadow-2xl overflow-hidden transition-colors duration-300 ${
                theme === 'light'
                  ? 'bg-slate-50 sm:border-slate-200'
                  : 'bg-[#111827] sm:border-white/15'
              }`}
            >
              {/* Barre supérieure fixe avec encoche mobile (safe-area) */}
              <div
                className={`p-4 pt-[max(1rem,env(safe-area-inset-top))] border-b transition-colors duration-300 ${
                  theme === 'light'
                    ? 'border-slate-200 bg-white'
                    : 'border-[#1f2937] bg-[#090d16]'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div
                    className={`flex items-center gap-2 text-xs font-bold uppercase tracking-wider ${
                      theme === 'light' ? 'text-[#0284c7]' : 'text-[#00A3E0]'
                    }`}
                  >
                    <FaHistory size={13} />
                    <span>Historique complet ({notifications.length})</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsSearchModalOpen(false)}
                    aria-label="Fermer la recherche"
                    className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                      theme === 'light'
                        ? 'bg-slate-100 hover:bg-[#CE1126] text-slate-700 hover:text-white'
                        : 'bg-white/10 hover:bg-[#CE1126]/30 text-white'
                    }`}
                  >
                    <FaTimes size={14} />
                  </button>
                </div>

                {/* Input de recherche instantanée */}
                <div className="relative flex items-center">
                  <FaSearch
                    size={14}
                    className={`absolute left-3.5 pointer-events-none ${
                      theme === 'light' ? 'text-slate-400' : 'text-[#94a3b8]'
                    }`}
                  />
                  <input
                    type="text"
                    autoFocus
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Rechercher un paiement, sinistre, contrat..."
                    className={`w-full pl-10 pr-9 py-2.5 rounded-xl border text-sm focus:outline-none transition-colors ${
                      theme === 'light'
                        ? 'bg-slate-100 border-slate-200 focus:border-[#00A3E0] focus:bg-white text-slate-900 placeholder-slate-400'
                        : 'bg-[#111827] border-[#1f2937] focus:border-[#00A3E0] text-white placeholder-[#94a3b8]'
                    }`}
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Effacer la recherche"
                      className={`absolute right-3 ${
                        theme === 'light'
                          ? 'text-slate-400 hover:text-slate-700'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <FaTimes size={12} />
                    </button>
                  )}
                </div>
              </div>

              {/* Corps de la modale : Liste défilante sur toute la hauteur restante */}
              <div className="flex-1 overflow-y-auto p-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] space-y-2.5">
                {modalSearchResults.length > 0 ? (
                  modalSearchResults.map((item) => {
                    const style = getCategoryStyle(item.category);
                    const IconComp = style.icon;

                    return (
                      <div
                        key={item.id}
                        onClick={() => {
                          markAsRead(item.id);
                          setIsSearchModalOpen(false);
                          if (item.actionPath) navigate(item.actionPath);
                        }}
                        className={`group flex items-start gap-3 p-3.5 rounded-xl border transition-all cursor-pointer ${
                          theme === 'light'
                            ? 'bg-white hover:bg-slate-50 border-slate-200 hover:border-[#00A3E0] shadow-sm'
                            : 'bg-[#090d16]/80 hover:bg-[#090d16] border-[#1f2937] hover:border-[#00A3E0]/40'
                        }`}
                      >
                        <div
                          className={`shrink-0 flex h-9 w-9 items-center justify-center rounded-lg border ${style.bg} ${style.border} ${style.color}`}
                        >
                          <IconComp size={15} />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <h4
                              className={`text-xs sm:text-sm font-bold truncate transition-colors ${
                                theme === 'light'
                                  ? 'text-slate-900 group-hover:text-[#0284c7]'
                                  : 'text-white group-hover:text-[#00A3E0]'
                              }`}
                            >
                              {item.title}
                            </h4>
                            <span
                              className={`shrink-0 text-[10px] ${
                                theme === 'light' ? 'text-slate-500' : 'text-slate-400'
                              }`}
                            >
                              {item.time}
                            </span>
                          </div>
                          <p
                            className={`text-xs line-clamp-2 mt-1 ${
                              theme === 'light' ? 'text-slate-600' : 'text-[#94a3b8]'
                            }`}
                          >
                            {item.message}
                          </p>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="py-12 text-center">
                    <p
                      className={`text-sm font-bold ${
                        theme === 'light' ? 'text-slate-900' : 'text-white'
                      }`}
                    >
                      Aucun résultat pour « {searchQuery} »
                    </p>
                    <p
                      className={`text-xs mt-1 ${
                        theme === 'light' ? 'text-slate-500' : 'text-[#94a3b8]'
                      }`}
                    >
                      Essayez avec un autre mot-clé (ex. : M-Pesa, Auto, Santé, Sinistre).
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NotificationsPage;
