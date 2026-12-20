import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const LanguageContext = createContext(null);
const originalTextNodes = new WeakMap();

const DICTIONARIES = {
  en: {
    'Assurances': 'Insurance',
    'Services': 'Services',
    'Accueil': 'Home',
    'Packs': 'Plans',
    'Devis': 'Quote',
    'Sinistre': 'Claim',
    'Alertes': 'Alerts',
    'Profil': 'Profile',
    'Nos Formules': 'Our Plans',
    'Simulateur Devis': 'Quote Simulator',
    'Réseau de Soins': 'Care Network',
    'Vérif. Hôpital': 'Hospital Check',
    'Déclarer un Sinistre': 'File a Claim',
    'Paramètres et confidentialité': 'Settings & Privacy',
    'Centre de confidentialité': 'Privacy Center',
    'Commandes et paiements': 'Orders & Payments',
    'Mode Sombre & Claire': 'Dark & Light Mode',
    "Langue de l'application": 'App Language',
    'Aide et assistance': 'Help & Support',
    'Centre de protection contre les arnaques': 'Anti-Fraud Center',
    'Assistance': 'Support',
    'Signaler un problème': 'Report a Problem',
    'Conditions générales et règlements': 'Terms & Regulations',
    'Voir tous les Packs Micro-Assurance': 'View all Micro-Insurance Plans',
    'Connexion': 'Sign in',
    'Déconnexion': 'Sign out',
    'Centre de Notifications': 'Notification Center',
    'Portail des Documents': 'Documents Portal',
    'Apparence de l’application': 'App Appearance',
    'Langue de l’application': 'App Language',
    'Retour': 'Back',
    'Vérifier': 'Verify',
    'Rechercher': 'Search',
  },
  ln: {
    'Assurances': 'Ba Asiransi',
    'Services': 'Misala',
    'Accueil': 'Ebandeli',
    'Packs': 'Ba Packs',
    'Devis': 'Talo ya Devis',
    'Sinistre': 'Likama',
    'Alertes': 'Biyebisi',
    'Profil': 'Profil na ngai',
    'Simulateur Devis': 'Kotala Talo ya Devis',
    'Vérif. Hôpital': 'Kotala Lopitalo',
    'Déclarer un Sinistre': 'Koyebisa Likama',
    'Paramètres et confidentialité': 'Mibeko mpe Bobateli',
    'Centre de confidentialité': 'Bobateli ya ba Données',
    'Commandes et paiements': 'Bofuti Mobile Money',
    'Mode Sombre & Claire': 'Mwinda mpe Molili',
    "Langue de l'application": 'Monoko ya Application',
    'Aide et assistance': 'Lisalisi',
    'Centre de protection contre les arnaques': 'Koboya Moyibi / Arnaque',
    'Assistance': 'Lisalisi ya mbangu',
    'Signaler un problème': 'Koyebisa mokakatano',
    'Conditions générales et règlements': 'Mibeko ya kosalela',
    'Voir tous les Packs Micro-Assurance': 'Tala ba Packs nyonso',
    'Connexion': 'Kokota',
    'Déconnexion': 'Kobima',
    'Retour': 'Zonga sima',
    'Rechercher': 'Koluka',
  },
  sw: {
    'Assurances': 'Bima',
    'Services': 'Huduma',
    'Accueil': 'Nyumbani',
    'Packs': 'Vifurushi',
    'Devis': 'Makadirio',
    'Sinistre': 'Ajali / Madai',
    'Alertes': 'Arifa',
    'Profil': 'Wasifu',
    'Simulateur Devis': 'Kikokotoo cha Bima',
    'Vérif. Hôpital': 'Hakiki Hospitali',
    'Déclarer un Sinistre': 'Ripoti Ajali',
    'Paramètres et confidentialité': 'Mipangilio na Faragha',
    'Centre de confidentialité': 'Kituo cha Faragha',
    'Commandes et paiements': 'Malipo na Oda',
    'Mode Sombre & Claire': 'Mwanga na Giza',
    "Langue de l'application": 'Lugha ya Programu',
    'Aide et assistance': 'Msaada',
    'Centre de protection contre les arnaques': 'Kujikinga na Utapeli',
    'Assistance': 'Msaada wa Haraka',
    'Signaler un problème': 'Ripoti Tatizo',
    'Conditions générales et règlements': 'Masharti na Kanuni',
    'Voir tous les Packs Micro-Assurance': 'Ona Vifurushi Vyote',
    'Connexion': 'Ingia',
    'Déconnexion': 'Toka',
    'Retour': 'Rudi',
    'Rechercher': 'Tafuta',
  },
};

function translateVisibleInterface(language, root = document.body) {
  if (!root) return;
  const dictionary = DICTIONARIES[language] || {};
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  let node;
  while ((node = walker.nextNode())) textNodes.push(node);

  textNodes.forEach((textNode) => {
    const parent = textNode.parentElement;
    if (!parent || ['SCRIPT', 'STYLE'].includes(parent.tagName)) return;

    // Sauvegarder le texte français d'origine
    const original = originalTextNodes.get(textNode) || textNode.nodeValue;
    if (!originalTextNodes.has(textNode)) {
      originalTextNodes.set(textNode, original);
    }

    const trimmed = original.trim();
    if (!trimmed) return;

    // Si la langue est 'fr', restaurer le texte d'origine
    if (language === 'fr') {
      if (textNode.nodeValue !== original) textNode.nodeValue = original;
      return;
    }

    const targetWord = dictionary[trimmed];
    if (targetWord) {
      const translated = original.replace(trimmed, targetWord);
      if (textNode.nodeValue !== translated) textNode.nodeValue = translated;
    }
  });

  root.querySelectorAll('[placeholder], [title], [aria-label]').forEach((element) => {
    ['placeholder', 'title', 'aria-label'].forEach((attribute) => {
      const value = element.getAttribute(attribute);
      if (!value) return;
      const storageAttribute = `data-original-${attribute}`;
      const original = element.getAttribute(storageAttribute) || value;
      if (!element.hasAttribute(storageAttribute)) {
        element.setAttribute(storageAttribute, original);
      }

      if (language === 'fr') {
        if (value !== original) element.setAttribute(attribute, original);
      } else if (dictionary[original] && value !== dictionary[original]) {
        element.setAttribute(attribute, dictionary[original]);
      }
    });
  });
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => localStorage.getItem('language') || 'fr');

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dataset.language = language;
    localStorage.setItem('language', language);
    translateVisibleInterface(language);

    const observer = new MutationObserver(() => translateVisibleInterface(language));
    if (document.body) observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [language]);

  const value = useMemo(() => ({
    language,
    setLanguage,
    isFrench: language === 'fr',
    isEnglish: language === 'en',
  }), [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider');
  return context;
}
