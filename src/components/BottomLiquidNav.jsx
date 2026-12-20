import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaHome, 
  FaCalculator, 
  FaExclamationTriangle, 
  FaThLarge, 
  FaBell,
  FaUserShield 
} from 'react-icons/fa';
import { useNavigation } from '../contexts/NavigationContext';
import { useTheme } from '../contexts/ThemeContext';

const NAV_ITEMS = [
  { id: 'home', label: 'Accueil', path: '/', icon: FaHome },
  { id: 'catalogue', label: 'Packs', path: '/packs-micro', icon: FaThLarge },
  { id: 'simulateur', label: 'Devis', path: '/simulateur', icon: FaCalculator },
  { id: 'sinistre', label: 'Sinistre', path: '/declaration-sinistre', icon: FaExclamationTriangle },
  { id: 'notifications', label: 'Notifications', path: '/notifications', icon: FaBell, badge: 3 },
  { id: 'login', label: 'Profil', path: '/login', icon: FaUserShield },
];

const BottomLiquidNav = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isNavbarOpen } = useNavigation();
  const { theme } = useTheme();

  // Masquer la barre sur l'espace Admin
  if (location.pathname.startsWith('/admin') || location.pathname.startsWith('/regions')) {
    return null;
  }
  
  // Masquer si le menu mobile est ouvert, ou sur le dashboard / pages d'authentification
  if (
    location.pathname.startsWith('/dashboard') ||
    location.pathname === '/login' ||
    location.pathname === '/register' 
  ) {
    return null;
  }

  return (
    <AnimatePresence>
      {!isNavbarOpen && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 30 }}
          className="fixed bottom-0 inset-x-0 z-50 w-full lg:hidden"
        >
          <nav
            aria-label="Navigation rapide"
            className={`relative flex items-stretch justify-between w-full rounded-none backdrop-blur-2xl backdrop-saturate-150 border-t pb-[env(safe-area-inset-bottom)] transition-colors duration-300 ${
              theme === 'light'
                ? 'bg-white/95 border-slate-200 shadow-[0_-8px_25px_rgba(15,23,42,0.08)]'
                : 'bg-[#090d16]/95 border-white/15 shadow-[0_-10px_30px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.18)]'
            }`}
          >
            {/* Ligne lumineuse supérieure pleine largeur */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent to-transparent ${
                theme === 'light' ? 'via-slate-300' : 'via-white/40'
              }`}
            />

            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.path === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.path);

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.path)}
                  className={`relative flex-1 flex flex-col items-center justify-center py-2.5 px-0.5 rounded-none transition-colors duration-200 focus:outline-none group ${
                    isActive
                      ? 'text-white !text-white'
                      : theme === 'light'
                        ? 'text-slate-600 hover:text-slate-950'
                        : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {/* Fond actif rectangulaire avec indicateur supérieur rouge */}
                  {isActive && (
                    <motion.div
                      layoutId="liquidGlassActiveRect"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className={`absolute inset-0 rounded-none bg-gradient-to-b from-[#CE1126] to-[#8f0a19] border-t-2 ${
                        theme === 'light'
                          ? 'border-[#CE1126] shadow-md'
                          : 'border-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.35)]'
                      }`}
                    />
                  )}

                  <div className="relative z-10 flex flex-col items-center gap-1">
                    <div className="relative">
                      <Icon
                        size={15}
                        className={`transition-transform duration-200 ${
                          isActive
                            ? 'text-white !text-white scale-110'
                            : theme === 'light'
                              ? 'text-slate-600 group-hover:scale-105 group-hover:text-slate-950'
                              : 'text-slate-400 group-hover:scale-105 group-hover:text-white'
                        }`}
                      />
                      {/* Badge compteur de notifications */}
                      {item.badge > 0 && (
                        <span
                          className={`absolute -top-1.5 -right-2 flex h-3.5 min-w-[14px] items-center justify-center rounded-full px-1 text-[8px] font-black leading-none ${
                            isActive
                              ? 'bg-[#FDD100] text-[#090d16] !text-[#090d16]'
                              : theme === 'light'
                                ? 'bg-[#CE1126] text-white !text-white ring-1 ring-white'
                                : 'bg-[#CE1126] text-white ring-1 ring-[#090d16]'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <span className="text-[8.5px] font-black uppercase tracking-tight leading-none">
                      {item.label}
                    </span>
                  </div>
                </button>
              );
            })}
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BottomLiquidNav;
