import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaSearch, FaTimes } from 'react-icons/fa';

const SubPageHeader = ({
  title,
  searchValue = '',
  onSearchChange,
  searchPlaceholder = 'Rechercher...',
  showSearch = true,
  rightAction = null,
}) => {
  const navigate = useNavigate();
  const [mobileSearchActive, setMobileSearchActive] = useState(false);

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#090d16]/95 backdrop-blur-xl border-b border-slate-800/90 pt-[env(safe-area-inset-top)]">
      <div className="max-w-3xl mx-auto px-3 sm:px-4 h-14 sm:h-16 flex items-center justify-between gap-2.5">
        {/* Mode recherche plein largeur sur mobile */}
        {mobileSearchActive ? (
          <div className="flex items-center w-full gap-2">
            <div className="relative flex-1 flex items-center">
              <FaSearch size={13} className="absolute left-3 text-slate-400 pointer-events-none" />
              <input
                type="text"
                autoFocus
                value={searchValue}
                onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full pl-9 pr-8 py-2 rounded-lg bg-[#111827] border border-[#00A3E0] text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none"
              />
              {searchValue && (
                <button
                  type="button"
                  onClick={() => onSearchChange && onSearchChange('')}
                  className="absolute right-2.5 text-slate-400 hover:text-white"
                >
                  <FaTimes size={12} />
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileSearchActive(false);
                if (onSearchChange) onSearchChange('');
              }}
              className="px-2.5 py-2 text-xs font-bold text-slate-300 hover:text-white"
            >
              Annuler
            </button>
          </div>
        ) : (
          <>
            {/* Gauche : Bouton Retour + Titre */}
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={handleBack}
                aria-label="Retour"
                className="shrink-0 flex h-9 w-9 items-center justify-center rounded-lg bg-[#111827] hover:bg-white/10 border border-slate-800 hover:border-[#CE1126] text-white transition-colors"
              >
                <FaArrowLeft size={13} />
              </button>
              <h1 className="text-sm sm:text-lg font-black tracking-tight text-white truncate">
                {title}
              </h1>
            </div>

            {/* Droite : Barre de recherche (Desktop) / Icône (Mobile) + Action optionnelle */}
            <div className="flex items-center gap-2 shrink-0">
              {showSearch && onSearchChange && (
                <>
                  {/* Barre complète sur écran sm+ */}
                  <div className="hidden sm:flex relative items-center w-56 md:w-64">
                    <FaSearch size={12} className="absolute left-3 text-slate-400 pointer-events-none" />
                    <input
                      type="text"
                      value={searchValue}
                      onChange={(e) => onSearchChange(e.target.value)}
                      placeholder={searchPlaceholder}
                      className="w-full pl-8 pr-7 py-1.5 rounded-lg bg-[#111827] border border-slate-800 focus:border-[#00A3E0] text-xs text-white placeholder-slate-400 focus:outline-none transition-colors"
                    />
                    {searchValue && (
                      <button
                        type="button"
                        onClick={() => onSearchChange('')}
                        className="absolute right-2.5 text-slate-400 hover:text-white"
                      >
                        <FaTimes size={11} />
                      </button>
                    )}
                  </div>

                  {/* Icône seule sur mobile */}
                  <button
                    type="button"
                    onClick={() => setMobileSearchActive(true)}
                    aria-label="Rechercher"
                    className="flex sm:hidden h-9 w-9 items-center justify-center rounded-lg bg-[#111827] border border-slate-800 hover:border-[#00A3E0] text-slate-300 hover:text-white transition-colors"
                  >
                    <FaSearch size={13} />
                  </button>
                </>
              )}

              {rightAction}
            </div>
          </>
        )}
      </div>
    </header>
  );
};

export default SubPageHeader;
