import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import authService from '../services/authService';
import {
  FaHome,
  FaCalculator,
  FaExclamationTriangle,
  FaThLarge,
  FaBell,
  FaUserShield,
} from 'react-icons/fa';
import { useNavigation } from '../contexts/NavigationContext';
import { useTheme } from '../contexts/ThemeContext';

const BASE_NAV_ITEMS = [
  { id: 'home', label: 'Accueil', path: '/', icon: FaHome },
  { id: 'catalogue', label: 'Packs', path: '/packs-micro', icon: FaThLarge },
  { id: 'simulateur', label: 'Devis', path: '/simulateur', icon: FaCalculator },
  { id: 'sinistre', label: 'Sinistre', path: '/declaration-sinistre', icon: FaExclamationTriangle },
  { id: 'notifications', label: 'Notifications', path: '/notifications', icon: FaBell, badge: 3 },
];

function getInitials(user) {
  const first = String(user?.firstName || user?.FirstName || '').trim();
  const last = String(user?.lastName || user?.LastName || '').trim();
  return `${first.charAt(0)}${last.charAt(0)}`.toUpperCase() || 'ES';
}

function resolveAvatarUrl(rawUrl) {
  const value = String(rawUrl || '').trim();
  if (!value) return '';
  if (/^(https?:|data:|blob:)/i.test(value)) return value;
  const apiBase = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/api\/?$/, '');
  return `${apiBase}${value.startsWith('/') ? '' : '/'}${value}`;
}

function getDashboardPathByRole(role) {
  const normalized = String(role || '').toLowerCase();
  if (normalized.includes('agent') || normalized.includes('courtier')) return '/dashboard/agent';
  if (normalized.includes('entreprise') || normalized.includes('b2b')) return '/dashboard/entreprise';
  return '/dashboard';
}

const BottomLiquidNav = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isNavbarOpen } = useNavigation();
  const { theme } = useTheme();

  const [currentUser, setCurrentUser] = useState(() => authService.getCurrentUser() || null);
  const [avatarError, setAvatarError] = useState(false);

  // Synchronise la session à chaque changement de page ou mise à jour de session
  useEffect(() => {
    const user = authService.getCurrentUser();
    setCurrentUser(user && (user.id || user.UserID || user.email) ? user : null);
    setAvatarError(false);
  }, [location.pathname]);

  // Masquer la barre sur l'espace Admin
  if (location.pathname.startsWith('/admin') || location.pathname.startsWith('/regions')) {
    return null;
  }

  // Masquer si sur le dashboard ou pages d'authentification
  if (
    location.pathname.startsWith('/dashboard') ||
    location.pathname === '/login' ||
    location.pathname === '/register'
  ) {
    return null;
  }

  const isAuthenticated = Boolean(currentUser && (currentUser.id || currentUser.UserID || currentUser.email));
  const avatarUrl = isAuthenticated
    ? resolveAvatarUrl(currentUser.avatarUrl || currentUser.AvatarUrl || currentUser.picture)
    : null;
  const role = String(currentUser?.role || 'Diaspora');
  const authProvider = String(currentUser?.authProvider || currentUser?.AuthProvider || 'local').toLowerCase();
  const dashboardTarget = getDashboardPathByRole(role);

  const handleProfileClick = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    // Redirige directement vers le dashboard correspondant à son rôle (sans ouvrir de userMenu)
    navigate(dashboardTarget);
  };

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

            {/* 5 PREMIERS ONGLETS DE NAVIGATION */}
            {BASE_NAV_ITEMS.map((item) => {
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

            {/* 6ÈME ONGLET : AVATAR GOOGLE / SESSION & RÔLE -> REDIRECTION DIRECTE DASHBOARD */}
            <button
              type="button"
              onClick={handleProfileClick}
              title={
                isAuthenticated
                  ? `Accéder au Dashboard (${role}${authProvider === 'google' ? ' · Google' : ''})`
                  : 'Se connecter'
              }
              className={`relative flex-1 flex flex-col items-center justify-center py-2 px-0.5 rounded-none transition-colors duration-200 focus:outline-none group ${
                location.pathname === '/login'
                  ? 'text-white !text-white'
                  : theme === 'light'
                    ? 'text-slate-600 hover:text-slate-950'
                    : 'text-slate-400 hover:text-white'
              }`}
            >
              {isAuthenticated ? (
                <div className="relative z-10 flex flex-col items-center gap-1">
                  {/* Photo Avatar Google ou Initiales */}
                  <div className="relative">
                    {avatarUrl && !avatarError ? (
                      <img
                        src={avatarUrl}
                        alt={currentUser.firstName || 'Avatar'}
                        onError={() => setAvatarError(true)}
                        referrerPolicy="no-referrer"
                        className="h-5 w-5 rounded-full object-cover border border-[#00A3E0]"
                      />
                    ) : (
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#CE1126] text-[9px] font-black text-white !text-white border border-white/20">
                        {getInitials(currentUser)}
                      </span>
                    )}

                    {/* Pastille indicatrice Compte Google / Rôle actif */}
                    <span
                      className={`absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full ring-1 ring-[#090d16] ${
                      authProvider === 'google' ? 'bg-[#00A3E0]' : 'bg-emerald-500'
                    }`}
                  />
                </div>

                {/* Libellé dynamique : Rôle (ex: Diaspora, Admin...) */}
                <span className="text-[8.5px] font-black uppercase tracking-tight leading-none truncate max-w-[54px]">
                  {role}
                </span>
              </div>
            ) : (
              <div className="relative z-10 flex flex-col items-center gap-1">
                <FaUserShield
                  size={15}
                  className={
                    theme === 'light'
                      ? 'text-slate-600 group-hover:text-slate-950'
                      : 'text-slate-400 group-hover:text-white'
                  }
                />
                <span className="text-[8.5px] font-black uppercase tracking-tight leading-none">
                  Profil
                </span>
              </div>
            )}
          </button>
        </nav>
      </motion.div>
    )}
  </AnimatePresence>
  );
};

export default BottomLiquidNav;
