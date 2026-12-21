import { useState, useEffect, useRef, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeModal, LanguageModal, ReportProblemModal } from './QuickSettingsModals';
import { createPortal } from 'react-dom';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
// Services
import audioService from '../services/audioService';
import authService from '../services/authService';
import {
  STAFF_ROLES,
  ROLE_LABELS,
  getAccessibleDashboardItems,
} from '../dashboard/config/dashboardNav';

const MotionDiv = motion.div;

// Icônes épurées adaptées à la Fintech et l'Assurance
import { 
  FaBars, FaTimes, FaShieldAlt, FaFileContract, 
  FaSearch, FaUserShield, FaUserCircle,
  FaCalculator, FaBriefcaseMedical, FaHome, FaChevronDown, FaSignOutAlt,
  FaHeartbeat, FaCar, FaGraduationCap, FaPlaneDeparture, FaBuilding, FaUsers, FaHardHat, FaFacebook,
  FaLinkedin, 
  FaUserSecret,
  FaCreditCard,
  FaAdjust,
  FaGlobe,
  FaHeadset,
  FaBug,
  FaGavel, 
  FaPlusSquare
} from 'react-icons/fa';
import { FaWhatsapp } from 'react-icons/fa';

// Base de données de recherche instantanée (Contrats, Packs & Services ESNAS RDC)
const SEARCHABLE_CATALOG = [
  { id: 'p-1', type: 'Pack Santé', title: 'Pack Santé Maman & Famille (Tiers-Payant)', category: 'Santé', price: '45 $ / mois', path: '/packs-micro', icon: FaHeartbeat, color: 'text-[#CE1126]' },
  { id: 'p-2', type: 'Pack Santé', title: 'Consultation & Pharmacie Express Kinshasa', category: 'Santé', price: '20 $ / mois', path: '/packs-micro', icon: FaHeartbeat, color: 'text-[#CE1126]' },
  { id: 'p-3', type: 'Contrat Auto', title: 'Assurance Auto Obligatoire RC ARCA', category: 'Automobile', price: '29 $ / mois', path: '/packs-micro', icon: FaCar, color: 'text-[#FDD100]' },
  { id: 'p-4', type: 'Contrat Auto', title: 'Auto Tous Risques & Dépannage 24/7', category: 'Automobile', price: '65 $ / mois', path: '/packs-micro', icon: FaCar, color: 'text-[#FDD100]' },
  { id: 'p-5', type: 'Pack Scolaire', title: 'Student Protect RDC (Scolarité & Trajet)', category: 'Scolaire', price: '15 $ / mois', path: '/packs-micro', icon: FaGraduationCap, color: 'text-[#00A3E0]' },
  { id: 'p-6', type: 'Pack Voyage', title: 'Assistance Voyage & Diaspora Congo (30j)', category: 'Voyage', price: '55 $ / séjour', path: '/packs-micro', icon: FaPlaneDeparture, color: 'text-purple-400' },
  { id: 'p-7', type: 'Contrat Habitation', title: 'Multirisque Habitation & Incendie RDC', category: 'Habitation', price: '35 $ / mois', path: '/packs-micro', icon: FaBuilding, color: 'text-amber-400' },
  { id: 'p-8', type: 'Entreprise', title: 'Assurance Santé Collective & Mutuelle PME', category: 'Assurances Collectives', price: 'Sur devis', path: '/packs-micro', icon: FaUsers, color: 'text-cyan-400' },
  { id: 'p-9', type: 'Prévoyance Pro', title: 'Accidents du Travail & Prévoyance (Complément CNSS)', category: 'Accidents Travail & Prévoyance', price: 'Sur devis', path: '/prevoyance-entreprise', icon: FaHardHat, color: 'text-emerald-400' },
  { id: 's-1', type: 'Service Digital', title: 'Simulateur de Devis Instantané RDC', category: 'Outil', price: 'Gratuit', path: '/simulateur', icon: FaCalculator, color: 'text-[#00A3E0]' },
  { id: 's-2', type: 'Service Digital', title: 'Déclarer un Sinistre en Ligne (24h-48h)', category: 'Sinistre', price: 'Prise en charge', path: '/declaration-sinistre', icon: FaFileContract, color: 'text-[#CE1126]' },
  { id: 's-3', type: 'Espace Médical', title: 'Vérification de Police Hôpital / Tiers-Payant', category: 'Hôpital', price: 'Contrôle QR', path: '/verification-hopital', icon: FaShieldAlt, color: 'text-emerald-400' },
  { id: 's-4', type: 'Réseau National', title: 'Cliniques & Garages Agréés ARCA en RDC', category: 'Partenaires', price: 'Kinshasa / Lubumbashi / Goma', path: '/reseau-soins', icon: FaBriefcaseMedical, color: 'text-[#00A3E0]' }
];

export default function NavbarSecured() {
  const navigate = useNavigate();
  const location = useLocation();
  const userMenuRef = useRef(null);
  const modalInputRef = useRef(null);
  const [activeModal, setActiveModal] = useState(null); // 'theme' | 'language' | 'report' | null
  const { theme, setTheme, toggleTheme } = useTheme();
  const { language, setLanguage, changeLanguage } = useLanguage();

  // États d'affichage de l'interface
  const [isOpen, setIsOpen] = useState(false); // Menu mobile plein écran
  const [isAuthenticated, setIsAuthenticated] = useState(() => authService.isLoggedIn());
  const [currentUser, setCurrentUser] = useState(() => authService.getCurrentUser() || {});
  const [isSticky, setIsSticky] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  // Le modal plein écran s'ouvre soit au clic, soit dès qu'une lettre est saisie
  const isSearchModalVisible = searchOpen || searchQuery.trim().length > 0;

  // Écouteur de défilement pour affiner la hauteur de la navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
  const isFullscreenActive = isOpen || searchOpen || searchQuery.trim().length > 0;
  document.body.classList.toggle('hide-mobile-nav', isFullscreenActive);
  return () => document.body.classList.remove('hide-mobile-nav');
}, [isOpen, searchOpen, searchQuery]);

// 2. À ajouter dans le corps du composant NavbarSecured (juste sous const [isOpen, setIsOpen] = useState(false);) :
const [openCategory, setOpenCategory] = useState('offres');

const toggleCategory = (id) => {
  setOpenCategory((prev) => (prev === id ? null : id));
};


  // Focus automatique dans l'input du modal dès son ouverture
  useEffect(() => {
    if (isSearchModalVisible && modalInputRef.current) {
      setTimeout(() => modalInputRef.current?.focus(), 60);
    }
  }, [isSearchModalVisible]);

  // Fermeture avec la touche Échap
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setUserMenuOpen(false);
        setIsOpen(false);
        setSearchOpen(false);
        setSearchQuery("");
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  // Fermeture automatique du menu utilisateur au clic extérieur
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Synchronisation de la session d'authentification
  useEffect(() => {
    const syncAuthState = () => {
      setIsAuthenticated(authService.isLoggedIn());
      setCurrentUser(authService.getCurrentUser() || {});
    };

    authService.initialize().then(syncAuthState);
    window.addEventListener('storage', syncAuthState);

    const interval = setInterval(syncAuthState, 2000);

    return () => {
      window.removeEventListener('storage', syncAuthState);
      clearInterval(interval);
    };
  }, []);

//   window.dispatchEvent(
//   new CustomEvent('open-esnas-post-modal', { detail: currentUser })
// );


  // Verrouillage du scroll du body quand le menu mobile ou le modal de recherche est ouvert
  useEffect(() => {
    if (isOpen || isSearchModalVisible) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, isSearchModalVisible]);

  const handleNavClick = (href, e) => {
    if (e) e.preventDefault();
    setIsOpen(false);
    setSearchOpen(false);
    setSearchQuery("");
    setUserMenuOpen(false);
    if (audioService?.playNavigate) audioService.playNavigate();

    if (href === '/apparence') {
      setActiveModal('theme');
      return;
    }
    if (href === '/langue') {
      setActiveModal('language');
      return;
    }
    if (href === '/signaler-probleme') {
      setActiveModal('report');
      return;
    }

    navigate(href);
  };

  const handleCloseSearchModal = () => {
    setSearchOpen(false);
    setSearchQuery("");
  };

  // Filtrage instantané des contrats et packs dès la première lettre
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return SEARCHABLE_CATALOG;
    return SEARCHABLE_CATALOG.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const handleLogout = () => {
    setIsOpen(false);
    setSearchOpen(false);
    setSearchQuery("");
    setUserMenuOpen(false);
    authService.logout();
  };

  const displayName = currentUser.name || `${currentUser.firstName || ''} ${currentUser.lastName || ''}`.trim() || 'Utilisateur';
  const initials = displayName.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase() || 'U';
  const normalizedRole = String(currentUser.role || 'client').trim().toLowerCase();
  const isStaff = STAFF_ROLES.has(normalizedRole);
  const roleLabel = ROLE_LABELS[normalizedRole] || 'Utilisateur assuré';
  const dashboardMenuItems = useMemo(
    () => (isAuthenticated ? getAccessibleDashboardItems(normalizedRole) : []),
    [isAuthenticated, normalizedRole]
  );

  const isDashboardItemActive = (item) => (
    item.exact
      ? location.pathname === item.path
      : location.pathname.startsWith(item.path)
  );

  const navCategories = [
  {
    id: "offres",
    label: "Assurances",
    items: [
      { href: '/', label: 'Accueil', icon: <FaHome /> },
      { href: '/simulateur', label: 'Simulateur Devis', icon: <FaCalculator /> },
    ]
  },
  {
    id: "services",
    label: "Services",
    items: [
      { href: '/verification-hopital', label: 'Vérif. Hôpital', icon: <FaShieldAlt /> },
      { href: '/declaration-sinistre', label: 'Déclarer un Sinistre', icon: <FaFileContract /> }
    ]
  },
  {
    id: "parametres",
    label: "Paramètres et confidentialité",
    items: [
      { href: '/centre-confidentialite', label: 'Centre de confidentialité', icon: <FaUserSecret /> },
      { href: '/commandes-paiements', label: 'Commandes et paiements', icon: <FaCreditCard /> },
      { href: '/apparence', label: 'Mode Sombre & Claire', icon: <FaAdjust /> },
      { href: '/langue', label: "Langue de l'application", icon: <FaGlobe /> }
    ]
  },
  {
    id: "aide",
    label: "Aide et assistance",
    items: [
      { href: '/protection-arnaques', label: 'Centre de protection contre les arnaques', icon: <FaUserShield /> },
      { href: '/assistance', label: 'Assistance', icon: <FaHeadset /> },
      { href: '/signaler-probleme', label: 'Signaler un problème', icon: <FaBug /> },
      { href: '/conditions-generales', label: 'Conditions générales et règlements', icon: <FaGavel /> }
    ]
  }
];

  if (isAuthenticated && dashboardMenuItems.length > 0) {
    navCategories.push({
      id: "espace-prive",
      label: isStaff ? `Console ${roleLabel}` : "Mon Espace Privé",
      items: dashboardMenuItems.map((item) => {
        const Icon = item.icon;
        return {
          href: item.path,
          label: item.label,
          icon: <Icon />,
        };
      }),
    });
  }

  return (
    <div data-language-scope="navbar">
           {/* ================= 1. BARRE DE NAVIGATION SECURED (ADAPTATIVE SOMBRE / CLAIRE) ================= */}
      <nav
        className={`navbar-main fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 ease-out ${
          isSearchModalVisible || isOpen ? 'hidden' : 'block'
        } ${
          theme === 'light'
            ? isSticky
              ? 'bg-white/90 backdrop-blur-xl backdrop-saturate-150 border-b border-slate-200/90 shadow-[0_8px_30px_rgba(15,23,42,0.08)]'
              : 'bg-white border-b border-slate-200'
            : isSticky
              ? 'bg-[#090d16]/85 backdrop-blur-xl backdrop-saturate-150 border-b border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.75)]'
              : 'bg-[#090d16] backdrop-blur-none border-b border-slate-900'
        }`}
      >
        {/* Fine ligne lumineuse rouge ESNAs au scroll */}
        <div
          className={`h-[2px] w-full bg-gradient-to-r from-transparent via-[#CE1126] to-transparent transition-opacity duration-300 ${
            isSticky ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <div className="max-w-7xl mx-auto px-3 sm:px-6">
          <div
            className={`flex items-center justify-between gap-2.5 sm:gap-4 relative w-full transition-all duration-300 ${
              isSticky ? 'h-14' : 'h-15 sm:h-16'
            }`}
          >
            {/* Gauche : Bouton Menu Mobile + Logo */}
            <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                className={`navbar-menu-toggle p-2 border transition-all focus:outline-none rounded-none lg:hidden cursor-pointer ${
                  theme === 'light'
                    ? 'bg-slate-100 border-slate-200 text-slate-900 hover:border-[#CE1126] hover:text-[#CE1126]'
                    : 'bg-[#111827] border-slate-800 text-white hover:border-[#CE1126] hover:text-[#CE1126]'
                }`}
                aria-label="Ouvrir le menu"
              >
                <FaBars size={16} />
              </button>

              <MotionDiv
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-2 cursor-pointer shrink-0 group select-none"
                onClick={(e) => handleNavClick('/', e)}
              >
                <div
                  className={`flex items-baseline font-black tracking-tight text-lg md:text-xl uppercase transition-colors ${
                    theme === 'light' ? 'text-slate-900' : 'text-white'
                  }`}
                >
                  ESNA
                  <span className="text-[#CE1126] lowercase font-extrabold -ml-[1px] transition-transform duration-300 group-hover:scale-110">
                    s
                  </span>
                </div>
                {/* <span
                  className={`px-1.5 py-0.5 text-[9px] font-black uppercase tracking-widest border ${
                    theme === 'light'
                      ? 'bg-[#CE1126]/10 border-[#CE1126]/30 text-[#CE1126]'
                      : 'bg-[#CE1126]/15 border-[#CE1126]/40 text-[#CE1126]'
                  }`}
                >
                  RDC
                </span> */}
              </MotionDiv>
            </div>


         {/* Centre : Icône seule sur mobile, Barre complète dès sm: (640px+) */}
<div className="flex items-center justify-end sm:justify-center sm:flex-1 max-w-xl mx-auto px-1 sm:px-3">
  
  {/* Version Mobile (< 640px) : Bouton icône uniquement */}
  <button
    type="button"
    onClick={() => setSearchOpen(true)}
    aria-label="Rechercher"
    className={`flex sm:hidden h-9 w-9 items-center justify-center border transition-colors shrink-0 ${
      theme === 'light'
        ? 'bg-slate-100 border-slate-200 hover:border-[#CE1126] text-slate-700 hover:text-[#CE1126]'
        : 'bg-[#111827] border-slate-800 hover:border-[#CE1126]/70 text-slate-300 hover:text-white'
    }`}
  >
    <FaSearch className="text-xs" />
  </button>

  {/* Version Desktop / Tablette (640px+) : Barre de recherche complète */}
  <div
    onClick={() => setSearchOpen(true)}
    className={`hidden sm:flex relative items-center w-full border transition-colors cursor-text ${
      theme === 'light'
        ? 'bg-slate-100 border-slate-200 hover:border-[#CE1126]/70 focus-within:border-[#CE1126] focus-within:bg-white'
        : 'bg-[#111827] border-slate-800 hover:border-[#CE1126]/70 focus-within:border-[#CE1126]'
    }`}
  >
    <FaSearch
      className={`ml-3 text-xs shrink-0 ${
        theme === 'light' ? 'text-slate-500' : 'text-slate-400'
      }`}
    />
    <input
      type="text"
      value={searchQuery}
      onFocus={() => setSearchOpen(true)}
      onChange={(e) => {
        setSearchQuery(e.target.value);
        if (!searchOpen) setSearchOpen(true);
      }}
      placeholder="Rechercher un contrat, pack santé, auto, scolaire..."
      className={`w-full bg-transparent px-3 py-2 text-sm font-semibold outline-none ${
        theme === 'light'
          ? 'text-slate-900 placeholder-slate-400'
          : 'text-white placeholder-slate-500'
      }`}
    />
    <span
      className={`mr-2 px-2 py-0.5 border text-[9px] font-black uppercase tracking-wider shrink-0 ${
        theme === 'light'
          ? 'bg-white border-slate-200 text-slate-600'
          : 'bg-[#090d16] border-slate-800 text-slate-400'
      }`}
    >
      Rechercher
    </span>
  </div>
</div>

          {/* Droite : Actions rapides & Profil Utilisateur */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={(e) => handleNavClick('/simulateur', e)}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 bg-[#111827] hover:bg-slate-800 border border-slate-800 text-[10px] font-black uppercase tracking-wider text-slate-200 transition-colors cursor-pointer"
            >
              <FaCalculator className="text-[#00A3E0]" />
              <span>Devis</span>
            </button>

            {isAuthenticated ? (
              <div ref={userMenuRef} className="relative">
                <button
                  type="button"
                  onClick={() => setUserMenuOpen((open) => !open)}
                  aria-expanded={userMenuOpen}
                  aria-haspopup="menu"
                  className="flex items-center gap-2 px-2.5 py-1.5 bg-[#111827] hover:bg-slate-800 border border-slate-800 text-white transition-colors cursor-pointer"
                >
                  <span className="w-6 h-6 bg-[#CE1126] text-white text-[10px] font-black flex items-center justify-center shrink-0">
                    {initials}
                  </span>
                  <div className="hidden sm:block text-left leading-tight">
                    <span className="block text-[11px] font-black truncate max-w-[110px]">
                      {displayName}
                    </span>
                    <span className="block text-[9px] text-slate-400">
                      {roleLabel}
                    </span>
                  </div>
                  <FaChevronDown
                    size={10}
                    className={`hidden sm:block text-slate-400 transition-transform duration-200 ${userMenuOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {userMenuOpen && (
                  <div
                    role="menu"
                    aria-label="Menu utilisateur"
                    className="absolute right-0 mt-2 w-64 sm:w-72 bg-[#111827] border border-slate-800 shadow-2xl z-50 flex flex-col"
                  >
                    <div className="px-3.5 py-2.5 border-b border-slate-800 bg-[#0b1120]">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-black text-white truncate">{displayName}</p>
                        <span className="px-1.5 py-0.5 bg-[#CE1126]/15 border border-[#CE1126]/40 text-[#CE1126] text-[9px] font-black uppercase tracking-wider shrink-0">
                          {dashboardMenuItems.length} pages
                        </span>
                      </div>
                      <p className="text-[10px] text-[#00A3E0] font-bold uppercase tracking-wider mt-0.5">
                        {roleLabel}
                      </p>
                      {currentUser.email && (
                        <p className="text-[10px] text-slate-400 truncate mt-0.5">
                          {currentUser.email}
                        </p>
                      )}
                    </div>

                                        <div className="max-h-[min(60vh,380px)] overflow-y-auto py-1 divide-y divide-slate-800/50">
                      {dashboardMenuItems.map((item) => {
                        const Icon = item.icon;
                        const active = isDashboardItemActive(item);
                        return (
                          <button
                            key={item.path}
                            type="button"
                            role="menuitem"
                            onClick={(e) => handleNavClick(item.path, e)}
                            className={`w-full px-3.5 py-2 text-left text-xs font-bold flex items-center gap-2.5 transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#CE1126] text-white'
                                : 'text-slate-200 hover:bg-[#CE1126]/90 hover:text-white'
                            }`}
                          >
                            <Icon className="shrink-0 text-[13px] opacity-90" />
                            <span className="truncate">{item.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="border-t border-slate-800 p-1.5 bg-[#0b1120]">
                      <button
                        type="button"
                        role="menuitem"
                        onClick={handleLogout}
                        className="w-full px-3 py-2 text-left text-xs font-black uppercase tracking-wider text-red-400 hover:bg-red-950/60 hover:text-red-300 flex items-center gap-2 transition-colors cursor-pointer"
                      >
                        <FaSignOutAlt className="shrink-0" />
                        <span>Déconnexion</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={(e) => handleNavClick('/login', e)}
                className="hidden flex items-center gap-1.5 px-3 py-2 bg-[#CE1126] hover:bg-[#a80d1e] text-white text-[10px] font-black uppercase tracking-wider transition-colors cursor-pointer"
              >
                <FaUserCircle size={13} />
                <span>Connexion</span>
              </button>
            )}
<button
  type="button"
  onClick={() => {
    if (!isAuthenticated) {
      handleNavClick('/login');
      return;
    }
    window.dispatchEvent(
      new CustomEvent('open-esnas-post-modal', { detail: currentUser })
    );
  }}
  title="Publier un témoignage (jusqu'à 10 photos)"
  className="flex items-center gap-1.5 px-3 py-2 bg-[#00A3E0] hover:bg-[#0284c7] text-white text-[10px] font-black uppercase tracking-wider transition-colors cursor-pointer"
>
  <FaPlusSquare size={13} />
  <span className="hidden sm:inline">Publier</span>
</button>

          </div>
        </div>
      </div>
    </nav>


    {/* ================= 2. MODAL DE RECHERCHE PLEIN ÉCRAN (DESKTOP & MOBILE) ================= */}
    {typeof document !== 'undefined' &&
      createPortal(
        <AnimatePresence>
          {(searchOpen || searchQuery.trim().length > 0) && (
            <MotionDiv
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[9999] bg-[#090d16] text-white flex flex-col h-screen w-screen overflow-hidden"
            >
              {/* Barre supérieure du Modal de Recherche */}
              <div className="border-b border-slate-800 bg-[#050811] px-3 sm:px-6 py-3 shrink-0">
                <div className="max-w-5xl mx-auto flex items-center gap-2 sm:gap-3">
                  <div className="flex-1 flex items-center bg-[#111827] border border-[#CE1126] px-3">
                    <FaSearch className="text-[#CE1126] text-sm shrink-0" />
                    <input
                      autoFocus
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Tapez une lettre ou un mot (ex: Santé, Auto, Maman, Scolaire, Sinistre)..."
                      className="w-full bg-transparent px-3 py-2.5 sm:py-3 text-sm sm:text-base font-bold text-white placeholder-slate-500 outline-none"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery("")}
                        className="px-2.5 text-slate-400 hover:text-white text-xs font-bold uppercase cursor-pointer"
                      >
                        Effacer
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleCloseSearchModal}
                    className="px-3.5 py-2.5 sm:py-3 bg-[#111827] hover:bg-[#CE1126] border border-slate-800 text-white text-xs font-black uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
                  >
                    <FaTimes size={14} />
                    <span className="hidden sm:inline">Fermer</span>
                  </button>
                </div>
              </div>

              {/* Zone des résultats instantanés */}
              <div className="flex-1 overflow-y-auto px-3 sm:px-6 py-5">
                <div className="max-w-5xl mx-auto space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                      {searchQuery.trim()
                        ? `Résultats pour « ${searchQuery} »`
                        : "Accès rapide aux contrats & packs ESNAs"}
                    </span>
                    <span className="text-[10px] font-black uppercase text-[#00A3E0]">
                      RDC • ARCA
                    </span>
                  </div>
                  {searchResults.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {searchResults.map((item) => {
                        const ItemIcon = item.icon;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={(e) => handleNavClick(item.path, e)}
                            className="p-4 bg-[#111827] hover:bg-[#1a2234] border border-slate-800 hover:border-[#CE1126] text-left transition-all flex flex-col justify-between gap-2 cursor-pointer"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="inline-flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest text-[#CE1126]">
                                <ItemIcon className={item.color} />
                                {item.category}
                              </span>
                              <span className="text-[10px] font-mono font-bold text-emerald-400">
                                {item.price}
                              </span>
                            </div>
                            <p className="text-xs sm:text-sm font-black text-white">
                              {item.title}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="p-6 border border-slate-800 bg-[#111827] text-center text-xs font-bold text-slate-400">
                      Aucun résultat trouvé pour « {searchQuery} ».
                    </div>
                  )}
                </div>
              </div>
            </MotionDiv>
          )}
        </AnimatePresence>,
        document.body
      )}

            {/* ================= 3. MENU MOBILE TIROIR COMPACT & ACCORDÉON ================= */}
    {typeof document !== 'undefined' &&
      createPortal(
        <AnimatePresence>
          {isOpen && (
            <div className="fixed inset-0 z-[9999] flex lg:hidden">
              {/* Fond semi-transparent à droite (clic pour fermer) */}
              <MotionDiv
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsOpen(false)}
                className={`fixed inset-0 backdrop-blur-sm ${
                  theme === 'light' ? 'bg-slate-900/40' : 'bg-black/75'
                }`}
              />

              {/* Panneau latéral à largeur réduite (82% de l'écran, max 310px) */}
              <MotionDiv
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'tween', duration: 0.25 }}
                className={`relative z-10 w-[82%] max-w-[310px] h-[100dvh] border-r flex flex-col overflow-hidden transition-colors ${
                  theme === 'light'
                    ? 'bg-white text-slate-900 border-slate-200 shadow-[10px_0_40px_rgba(15,23,42,0.15)]'
                    : 'bg-[#090d16] text-white border-slate-800 shadow-[10px_0_40px_rgba(0,0,0,0.85)]'
                }`}
              >
                {/* En-tête Menu Mobile */}
                <div
                  className={`flex items-center justify-between px-4 h-16 border-b shrink-0 ${
                    theme === 'light' ? 'border-slate-200 bg-white' : 'border-slate-800 bg-[#090d16]'
                  }`}
                >
                  <div
                    className={`flex items-baseline font-black tracking-tight text-xl uppercase ${
                      theme === 'light' ? 'text-slate-900' : 'text-white'
                    }`}
                  >
                    ESNA<span className="text-[#CE1126] lowercase font-extrabold">s</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className={`p-2 border transition-colors ${
                      theme === 'light'
                        ? 'bg-slate-100 border-slate-200 text-slate-900 hover:border-[#CE1126] hover:text-[#CE1126]'
                        : 'bg-[#111827] border-slate-800 text-white hover:border-[#CE1126]'
                    }`}
                    aria-label="Fermer le menu"
                  >
                    <FaTimes size={16} />
                  </button>
                </div>

                {/* Liste des catégories dépliables (Filtres accordéon) */}
                <div className="flex-1 overflow-y-auto px-3.5 py-4 space-y-2.5">
                  {navCategories.map((cat) => {
                    const isExpanded = openCategory === cat.id;

                    return (
                      <div
                        key={cat.id}
                        className={`border transition-colors ${
                          theme === 'light'
                            ? isExpanded
                              ? 'bg-slate-50 border-[#CE1126]/60'
                              : 'bg-slate-50/60 border-slate-200 hover:border-slate-300'
                            : isExpanded
                              ? 'bg-[#111827]/90 border-[#CE1126]/60'
                              : 'bg-[#111827]/40 border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        {/* Bouton Catégorie cliquable */}
                        <button
                          type="button"
                          onClick={() => toggleCategory(cat.id)}
                          aria-expanded={isExpanded}
                          className="w-full flex items-center justify-between px-3.5 py-3 text-left"
                        >
                          <span
                            className={`text-[11px] font-black uppercase tracking-[0.14em] ${
                              isExpanded
                                ? 'text-[#CE1126]'
                                : theme === 'light'
                                  ? 'text-slate-800'
                                  : 'text-slate-200'
                            }`}
                          >
                            {cat.label}
                          </span>
                          <FaChevronDown
                            size={11}
                            className={`transition-transform duration-200 ${
                              isExpanded
                                ? 'rotate-180 text-[#CE1126]'
                                : theme === 'light'
                                  ? 'text-slate-500'
                                  : 'text-slate-400'
                            }`}
                          />
                        </button>

                        {/* Sous-catégories affichées au clic */}
                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className={`overflow-hidden border-t ${
                                theme === 'light'
                                  ? 'border-slate-200 bg-slate-100/70'
                                  : 'border-slate-800/80 bg-[#090d16]/60'
                              }`}
                            >
                              <div className="p-2 space-y-1">
                                {cat.items.map((item) => (
                                  <button
                                    key={item.href}
                                    type="button"
                                    onClick={(e) => handleNavClick(item.href, e)}
                                    className={`w-full flex items-center gap-3 px-3 py-2.5 border text-xs font-bold text-left transition-all ${
                                      theme === 'light'
                                        ? 'bg-white hover:bg-slate-50 border-slate-200/80 hover:border-[#CE1126]/50 text-slate-800 hover:text-slate-950'
                                        : 'bg-[#111827] hover:bg-[#1a2234] border-transparent hover:border-[#CE1126]/50 text-slate-200 hover:text-white'
                                    }`}
                                  >
                                    <span className="text-[#CE1126] shrink-0">{item.icon}</span>
                                    <span className="leading-snug">{item.label}</span>
                                  </button>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}

                  {/* Boutons d'action principaux */}
                  <div className="pt-3 space-y-2">
                    <button
                      type="button"
                      onClick={(e) => handleNavClick('/packs-micro', e)}
                      className="w-full py-3 px-3 bg-[#CE1126] hover:bg-[#b00e20] text-white font-black text-[11px] uppercase tracking-widest text-center cursor-pointer transition-colors"
                    >
                      Voir tous les Packs Micro-Assurance
                    </button>

                    {isAuthenticated ? (
                      <button
                        type="button"
                        onClick={handleLogout}
                        className={`w-full py-2.5 px-3 border font-black text-[11px] uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer ${
                          theme === 'light'
                            ? 'bg-red-50 border-red-200 text-red-600 hover:bg-red-100'
                            : 'bg-[#111827] border-red-900/60 text-red-400'
                        }`}
                      >
                        <FaSignOutAlt />
                        <span>Déconnexion</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={(e) => handleNavClick('/login', e)}
                        className={`w-full py-2.5 px-3 border font-black text-[11px] uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer ${
                          theme === 'light'
                            ? 'bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-900'
                            : 'bg-[#111827] border-slate-800 text-white'
                        }`}
                      >
                        <FaUserCircle />
                        <span>Connexion</span>
                      </button>
                    )}
                  </div>
                </div>

                                {/* Pied du Menu Mobile */}
                <div
                  className={`p-3.5 border-t flex items-center justify-between text-[11px] shrink-0 ${
                    theme === 'light'
                      ? 'border-slate-200 bg-slate-50 text-slate-600'
                      : 'border-slate-800 bg-[#050811] text-slate-400'
                  }`}
                >
                  <span>© ESNAs RDC • Agréé ARCA</span>
                  <div className="flex items-center gap-3 text-sm">
                    <FaWhatsapp className="text-emerald-500" />
                    <FaFacebook />
                    <FaLinkedin />
                  </div>
                </div>
              </MotionDiv>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}

      {/* ================= 4. MODALES PLEIN ÉCRAN (THÈME, LANGUE, SIGNALEMENT) ================= */}
      <ThemeModal
        isOpen={activeModal === 'theme'}
        onClose={() => setActiveModal(null)}
        currentTheme={theme}
        onSelectTheme={(newTheme) => setTheme(newTheme)}
      />
      <LanguageModal
        isOpen={activeModal === 'language'}
        onClose={() => setActiveModal(null)}
        currentLang={language}
        onSelectLang={(newLang) => setLanguage(newLang)}
      />
      <ReportProblemModal
        isOpen={activeModal === 'report'}
        onClose={() => setActiveModal(null)}
      />
    </div>
  );
}
