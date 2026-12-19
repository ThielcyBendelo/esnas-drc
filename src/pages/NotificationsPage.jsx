import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
    <div className="min-h-screen bg-[#090d16] text-[#f8fafc] pb-24 lg:pb-12">

      <main className="max-w-3xl mx-auto px-4 pt-5 sm:pt-8">
        {/* En-tête de la page */}
        <div className="flex items-start justify-between gap-3 mb-6">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#CE1126]/15 border border-[#CE1126]/40 text-[#CE1126]">
                <FaBell size={14} />
              </span>
              <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white">
                Notifications
              </h1>
              {unreadCount > 0 && (
                <span className="px-2 py-0.5 text-xs font-extrabold rounded-full bg-[#CE1126] text-white">
                  {unreadCount}
                </span>
              )}
            </div>
            <p className="text-xs sm:text-sm text-[#94a3b8] mt-1">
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
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#111827] hover:bg-white/10 border border-[#1f2937] hover:border-[#00A3E0]/50 text-slate-300 hover:text-[#00A3E0] transition-all"
            >
              <FaSearch size={13} />
            </button>

            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllAsRead}
                className="flex items-center gap-1.5 px-3 py-2 h-9 rounded-lg bg-[#111827] hover:bg-white/5 border border-[#1f2937] text-xs font-bold text-[#00A3E0] transition-colors"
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
                    ? 'bg-[#CE1126] text-white border-[#CE1126] shadow-[0_0_15px_rgba(206,17,38,0.35)]'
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
                    className={`relative overflow-hidden rounded-xl bg-[#111827] border transition-all cursor-pointer ${
                      notif.unread
                        ? 'border-white/20 shadow-[0_4px_20px_rgba(0,0,0,0.4)]'
                        : 'border-[#1f2937] opacity-80 hover:opacity-100'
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
                            notif.unread ? 'font-bold text-white' : 'font-semibold text-slate-200'
                          }`}
                          >
                            {notif.title}
                          </h2>
                          <button
                            type="button"
                            onClick={(e) => deleteNotification(e, notif.id)}
                            aria-label="Supprimer la notification"
                            className="p-1 text-slate-500 hover:text-[#CE1126] transition-colors"
                          >
                            <FaTrashAlt size={12} />
                          </button>
                        </div>

                        <p className="text-xs sm:text-sm text-[#94a3b8] mt-1 leading-relaxed">
                          {notif.message}
                        </p>

                        {/* Pied de carte : Horodatage + Bouton d'action */}
                        <div className="mt-3 pt-2.5 border-t border-[#1f2937] flex items-center justify-between gap-2">
                          <span className="flex items-center gap-1.5 text-[11px] font-medium text-slate-400">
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
                              className="inline-flex items-center gap-1 text-xs font-bold text-[#00A3E0] hover:text-[#FDD100] transition-colors"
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
                className="rounded-xl bg-[#111827] border border-[#1f2937] p-10 text-center"
              >
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/5 text-slate-400">
                  <FaBell size={20} />
                </div>
                <h3 className="text-base font-bold text-white">
                  Aucune notification
                </h3>
                <p className="text-xs sm:text-sm text-[#94a3b8] mt-1 max-w-sm mx-auto">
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
            className="fixed inset-0 z-[9999] flex flex-col bg-[#090d16] w-full h-[100dvh] sm:p-6 sm:bg-[#090d16]/85 sm:backdrop-blur-md sm:items-center sm:justify-center"
          >
            {/* Conteneur interne : 100% largeur/hauteur sur mobile, centré sur desktop */}
            <div className="flex flex-col w-full h-full sm:max-w-2xl sm:h-[85vh] bg-[#111827] sm:rounded-2xl sm:border sm:border-white/15 shadow-2xl overflow-hidden">
              
              {/* Barre supérieure fixe avec encoche mobile (safe-area) */}
              <div className="p-4 pt-[max(1rem,env(safe-area-inset-top))] border-b border-[#1f2937] bg-[#090d16]">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#00A3E0]">
                    <FaHistory size={13} />
                    <span>Historique complet ({notifications.length})</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsSearchModalOpen(false)}
                    aria-label="Fermer la recherche"
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 hover:bg-[#CE1126]/30 text-white transition-colors"
                  >
                    <FaTimes size={14} />
                  </button>
                </div>

                {/* Input de recherche instantanée */}
                <div className="relative flex items-center">
                  <FaSearch
                    size={14}
                    className="absolute left-3.5 text-[#94a3b8] pointer-events-none"
                  />
                  <input
                    type="text"
                    autoFocus
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Rechercher un paiement, sinistre, contrat..."
                    className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-[#111827] border border-[#1f2937] focus:border-[#00A3E0] text-sm text-white placeholder-[#94a3b8] focus:outline-none transition-colors"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Effacer la recherche"
                      className="absolute right-3 text-slate-400 hover:text-white"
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
                        className="group flex items-start gap-3 p-3.5 rounded-xl bg-[#090d16]/80 hover:bg-[#090d16] border border-[#1f2937] hover:border-[#00A3E0]/40 transition-all cursor-pointer"
                      >
                        <div
                          className={`shrink-0 flex h-9 w-9 items-center justify-center rounded-lg border ${style.bg} ${style.border} ${style.color}`}
                        >
                          <IconComp size={15} />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="text-xs sm:text-sm font-bold text-white truncate group-hover:text-[#00A3E0] transition-colors">
                              {item.title}
                            </h4>
                            <span className="shrink-0 text-[10px] text-slate-400">
                              {item.time}
                            </span>
                          </div>
                          <p className="text-xs text-[#94a3b8] line-clamp-2 mt-1">
                            {item.message}
                          </p>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="py-12 text-center">
                    <p className="text-sm font-bold text-white">
                      Aucun résultat pour « {searchQuery} »
                    </p>
                    <p className="text-xs text-[#94a3b8] mt-1">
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
