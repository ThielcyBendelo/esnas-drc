import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion as Motion } from 'framer-motion';
import { createPortal } from 'react-dom';
import {
  FaHeart,
  FaRegHeart,
  FaRegCommentDots,
  FaShareAlt,
  FaEllipsisV,
  FaCheckCircle,
  FaChevronLeft,
  FaChevronRight,
  FaTimes,
  FaEdit,
  FaTrashAlt,
  FaFlag,
  FaLink,
  FaPaperPlane,
  FaShieldAlt,
  FaImages,
  FaPlus
} from 'react-icons/fa';
import { useTheme } from '../contexts/ThemeContext';
// 1. Importation de vos images locales depuis src/assets/
import chantierImg from '../assets/chantier.jpg';
import cyberImg from '../assets/cyber.jpg';
import habitImg from '../assets/habit.jpg';
import autoImg from '../assets/pack_auto.jpeg';

// 2. Données de démonstration avec vos images locales
const INITIAL_POSTS = [
  {
    id: 'post-1',
    user: {
      name: 'Dr. Patrick Kabongo',
      avatar: cyberImg,
      location: 'Kinshasa, Gombe',
      serviceLabel: 'Santé médicale',
      serviceColor: '#00A3E0',
      verified: true,
      isOwner: true, // Permet d'afficher l'option "Modifier" dans le menu 3 points
    },
    createdAt: 'Il y a 2 heures',
    description:
      "Grâce à la couverture Santé Médicale d'ESNAS souscrite depuis Bruxelles pour mes parents restés à Kinshasa, la prise en charge à la clinique s'est faite en moins de 15 minutes sans aucune avance de frais. Le suivi depuis l'application est rassurant et transparent. Je recommande vivement à toute la diaspora congolaise qui souhaite protéger ses proches au pays sans stress administratif !",
    images: [
      habitImg,
      cyberImg,
      chantierImg,
    ],
    likesCount: 48,
    isLiked: false,
    comments: [
      {
        id: 'c-1',
        author: 'Clarisse Mbuyi',
        avatar: habitImg,
        text: 'Merci pour ce retour ! C’est exactement ce que je cherchais pour ma mère à Lubumbashi.',
        time: 'Il y a 1h',
      },
      {
        id: 'c-2',
        author: 'Support ESNAS RDC',
        avatar: cyberImg,
        text: 'Merci pour votre confiance Docteur Kabongo ! Notre équipe reste disponible 24h/24.',
        time: 'Il y a 45 min',
      },
    ],
  },
  {
    id: 'post-2',
    user: {
      name: 'Grace Ngalula',
      avatar: autoImg,
      location: 'Lubumbashi, Haut-Katanga',
      serviceLabel: 'Automobile',
      serviceColor: '#FDD100',
      verified: true,
      isOwner: false,
    },
    createdAt: 'Hier à 16:40',
    description:
      "Accident léger sur le boulevard Kamanyola hier matin. J'ai déclaré le sinistre directement sur mon espace ESNAS avec les photos du constat. L'expert a validé le dossier dans la journée et le garage partenaire a déjà commencé les réparations. Fini les longues attentes !",
    images: [
      autoImg,
      chantierImg,
      cyberImg,
      habitImg,
    ],
    likesCount: 92,
    isLiked: true,
    comments: [
      {
        id: 'c-3',
        author: 'Jean-Marc Ilunga',
        avatar: chantierImg,
        text: 'Rapide et efficace, bravo à l’équipe auto.',
        time: 'Il y a 12h',
      },
    ],
  },
  {
    id: 'post-3',
    user: {
      name: 'Établissements Kivu Agro',
      avatar: chantierImg,
      location: 'Goma, Nord-Kivu',
      serviceLabel: 'Multirisque PME',
      serviceColor: '#FB923C',
      verified: true,
      isOwner: false,
    },
    createdAt: 'Il y a 3 jours',
    description:
      "En tant que PME congolaise, sécuriser nos entrepôts et nos marchandises est vital. Avec le pack Multirisque PME d'ESNAS payé en tranches mensuelles via Mobile Money, notre activité est protégée contre les incendies et dégâts des eaux sans peser sur notre trésorerie.",
    images: [
      chantierImg,
      habitImg,
    ],
    likesCount: 64,
    isLiked: false,
    comments: [],
  },
];


export default function EsnasFeedSection() {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  // 1. TOUS LES ÉTATS (useState) EN PREMIER
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [selectedFilter, setSelectedFilter] = useState('Tous');
  const [activeImageIndex, setActiveImageIndex] = useState({}); // { [postId]: index }
  const [activeMenuPostId, setActiveMenuPostId] = useState(null); // Modale 3 points
  const [fullScreenPostId, setFullScreenPostId] = useState(null); // Modale plein écran ("Voir plus")
  const [modalImageIndex, setModalImageIndex] = useState(0);
  const [editingPost, setEditingPost] = useState(null); // Modale d'édition rapide
  const [editDraft, setEditDraft] = useState('');
  const [newComment, setNewComment] = useState('');
  const [toastMessage, setToastMessage] = useState(null);

  // États pour la modale de création de publication
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [authorInfo, setAuthorInfo] = useState(null);
  const [newService, setNewService] = useState('Santé médicale');
  const [newLocation, setNewLocation] = useState('Kinshasa, Gombe');
  const [newDesc, setNewDesc] = useState('');
  const [newImages, setNewImages] = useState([]);
  // 2. VARIABLES DÉRIVÉES (Avant les useEffect !)
  const servicesList = ['Tous', 'Santé médicale', 'Automobile', 'Multirisque PME', 'Scolarité', 'Micro-Assurance'];
  const fullScreenPost = posts.find((p) => p.id === fullScreenPostId) || null;
  const menuPost = posts.find((p) => p.id === activeMenuPostId) || null;

  // 3. EFFETS (useEffect)
  // Écoute le clic sur le bouton "Publier" de NavbarSecured
  useEffect(() => {
    const handleOpenModal = (e) => {
      if (e.detail) setAuthorInfo(e.detail);
      setIsCreateOpen(true);
    };
    window.addEventListener('open-esnas-post-modal', handleOpenModal);
    return () => window.removeEventListener('open-esnas-post-modal', handleOpenModal);
  }, []);

  // Bloque le défilement de la page arrière lorsqu'une modale est ouverte
  useEffect(() => {
    if (fullScreenPost || menuPost || editingPost || isCreateOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [fullScreenPost, menuPost, editingPost, isCreateOpen]);

  // 4. FONCTIONS D'ACTION
  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Sélection jusqu'à 10 images max
  const handleSelectImages = (e) => {
    const files = Array.from(e.target.files || []);
    const remainingSlots = 10 - newImages.length;
    if (remainingSlots <= 0) {
      triggerToast('Maximum 10 images autorisées par publication.');
      return;
    }
    const selected = files.slice(0, remainingSlots).map((file) => URL.createObjectURL(file));
    setNewImages((prev) => [...prev, ...selected]);
  };

  // Envoi de la nouvelle publication en haut du fil
  const handleCreatePost = (e) => {
    e.preventDefault();
    if (!newDesc.trim() && newImages.length === 0) return;

    const authorName =
      authorInfo?.fullName ||
      authorInfo?.name ||
      [authorInfo?.firstName, authorInfo?.lastName].filter(Boolean).join(' ') ||
      'Assuré ESNAS';

    const created = {
      id: `post-${Date.now()}`,
      user: {
        name: authorName,
        avatar:
          authorInfo?.avatar ||
          'https://unsplash.com',
        location: newLocation.trim() || 'Kinshasa, RDC',
        serviceLabel: newService,
        serviceColor: '#00A3E0',
        verified: true,
        isOwner: true,
      },
      createdAt: 'À l’instant',
      description: newDesc.trim(),
      images: newImages,
      likesCount: 0,
      isLiked: false,
      comments: [],
    };

    setPosts((prev) => [created, ...prev]);
    setNewDesc('');
    setNewImages([]);
    setIsCreateOpen(false);
    triggerToast('Votre témoignage a été publié avec succès !');
  };

  // Gestion carrousel carte (jusqu'à 10 images)
  const handleImageNav = (postId, totalImages, direction) => {
    setActiveImageIndex((prev) => {
      const current = prev[postId] || 0;
      const next = (current + direction + totalImages) % totalImages;
      return { ...prev, [postId]: next };
    });
  };

  // J'aime
  const toggleLike = (postId) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        const liked = !post.isLiked;
        return {
          ...post,
          isLiked: liked,
          likesCount: liked ? post.likesCount + 1 : post.likesCount - 1,
        };
      })
    );
  };

  // Partage natif ou copie lien
  const handleShare = async (post) => {
    const shareText = `Témoignage ${post.user.serviceLabel} sur ESNAS RDC par ${post.user.name} : "${post.description.slice(0, 90)}..."`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'ESNAS Assurances RDC',
          text: shareText,
          url: window.location.href,
        });
      } catch {
        // Annulé par l'utilisateur
      }
    } else {
      navigator.clipboard?.writeText(`${shareText} - ${window.location.href}`);
      triggerToast('Lien de la publication copié dans le presse-papiers !');
    }
  };

  // Ouverture Modale Plein Écran ("Voir plus" ou icône Commenter)
  const openFullScreenPost = (post) => {
    setModalImageIndex(activeImageIndex[post.id] || 0);
    setFullScreenPostId(post.id);
  };

  // Ajout d'un commentaire dans la modale
  const handleAddComment = (e) => {
    e.preventDefault();
    if (!newComment.trim() || !fullScreenPost) return;

    const commenterName =
      authorInfo?.fullName ||
      authorInfo?.name ||
      [authorInfo?.firstName, authorInfo?.lastName].filter(Boolean).join(' ') ||
      'Assuré Connecté';

    const commentObj = {
      id: `c-${Date.now()}`,
      author: commenterName,
      avatar:
        authorInfo?.avatar ||
        'https://unsplash.com',
      text: newComment.trim(),
      time: 'À l’instant',
    };

    setPosts((prev) =>
      prev.map((p) =>
        p.id === fullScreenPost.id ? { ...p, comments: [...p.comments, commentObj] } : p
      )
    );
    setNewComment('');
  };

  // Sauvegarde modification depuis le menu 3 points
  const handleSaveEdit = () => {
    if (!editingPost || !editDraft.trim()) return;
    setPosts((prev) =>
      prev.map((p) => (p.id === editingPost.id ? { ...p, description: editDraft.trim() } : p))
    );
    setEditingPost(null);
    triggerToast('Publication mise à jour avec succès.');
  };

  // Suppression publication
  const handleDeletePost = (postId) => {
    setPosts((prev) => prev.filter((p) => p.id !== postId));
    setActiveMenuPostId(null);
    if (fullScreenPostId === postId) setFullScreenPostId(null);
    triggerToast('Publication supprimée.');
  };

  const filteredPosts =
    selectedFilter === 'Tous'
      ? posts
      : posts.filter((p) => p.user.serviceLabel.toLowerCase() === selectedFilter.toLowerCase());


  return (
    <section
      className={`w-full border-t transition-colors duration-300 pb-24 ${
        isLight ? 'bg-slate-50 border-slate-200 text-slate-900' : 'bg-[#050811] border-slate-800 text-white'
      }`}
    >
      {/* En-tête de section (avec padding horizontal sur mobile et desktop) */}
      <div className="mx-auto max-w-7xl px-3 pt-8 pb-5 sm:px-6 lg:px-8 lg:pt-12">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span
              className={`inline-flex items-center gap-2 border-l-2 border-[#00A3E0] px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.18em] text-[#CE1126] ${
                isLight ? 'bg-white border border-slate-200' : 'bg-[#111827]'
              }`}
            >
              <FaShieldAlt className="text-[#00A3E0]" />
              <span>Communauté & Assurés Vérifiés RDC</span>
            </span>

            <h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
              Expériences & Témoignages <span className="text-[#00A3E0]">ESNAS</span>
            </h2>
            <p className={`mt-1 text-xs sm:text-sm ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
              Découvrez les retours réels de nos assurés en RDC et dans la diaspora sur chaque branche de protection.
            </p>
          </div>

          {/* Filtres par service assuré */}
          <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {servicesList.map((service) => {
              const isSelected = selectedFilter === service;
              return (
                <button
                  key={service}
                  type="button"
                  onClick={() => setSelectedFilter(service)}
                  className={`shrink-0 border px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-[#00A3E0] bg-[#00A3E0] text-white'
                      : isLight
                      ? 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                      : 'border-slate-800 bg-[#111827] text-slate-300 hover:border-slate-700'
                  }`}
                >
                  {service}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* =====================================================================
          GRILLE / FLUX DES CARTES :
          - Mobile : px-0, gap-0, pleine largeur écran (w-full), cartes collées
          - Desktop (lg) : max-w-7xl, grille 3 colonnes avec bordures nettes collées
      ===================================================================== */}
      <div className="mx-auto w-full max-w-7xl px-0 lg:px-8 lg:pb-12">
        <div className="grid grid-cols-1 gap-0 border-t border-slate-800/80 md:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post) => {
            const currentImgIdx = activeImageIndex[post.id] || 0;
            const images = post.images.slice(0, 10); // Limite stricte à 10 images max
            const isLongText = post.description.length > 155;

            return (
              <article
                key={post.id}
                className={`flex flex-col justify-between border-b lg:border-r lg:first:border-l transition-colors ${
                  isLight ? 'bg-white border-slate-200' : 'bg-[#090d16] border-slate-800'
                }`}
              >
                <div>
                  {/* 1. EN-TÊTE PROFIL + AVATAR + BOUTON 3 POINTS À DROITE */}
                  <div className="flex items-start justify-between gap-3 p-3.5 sm:p-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="relative h-11 w-11 shrink-0">
                        <img
                          src={post.user.avatar}
                          alt={post.user.name}
                          className="h-full w-full object-cover border border-[#00A3E0]/50"
                        />
                        {post.user.verified && (
                          <span
                            title="Assuré vérifié ESNAS"
                            className="absolute -bottom-1 -right-1 bg-[#050811] text-[#00A3E0] p-0.5"
                          >
                            <FaCheckCircle size={12} />
                          </span>
                        )}
                      </div>

                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-black leading-tight">
                          {post.user.name}
                        </h3>
                        <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[10px]">
                          <span
                            className="px-1.5 py-0.5 font-black uppercase tracking-wider"
                            style={{
                              backgroundColor: `${post.user.serviceColor}22`,
                              color:
                                post.user.serviceColor === '#FDD100' && isLight
                                  ? '#b45309'
                                  : post.user.serviceColor,
                            }}
                          >
                            {post.user.serviceLabel}
                          </span>
                          <span className={isLight ? 'text-slate-500' : 'text-slate-400'}>
                            • {post.user.location}
                          </span>
                        </div>
                        <span
                          className={`block text-[10px] mt-0.5 ${
                            isLight ? 'text-slate-400' : 'text-slate-500'
                          }`}
                        >
                          {post.createdAt}
                        </span>
                      </div>
                    </div>

                    {/* Icône à trois points à droite du profil */}
                    <button
                      type="button"
                      onClick={() => setActiveMenuPostId(post.id)}
                      aria-label="Options de la publication"
                      className={`grid h-8 w-8 shrink-0 place-items-center border transition-colors cursor-pointer ${
                        isLight
                          ? 'border-slate-200 text-slate-600 hover:bg-slate-100'
                          : 'border-slate-800 text-slate-400 hover:bg-[#111827] hover:text-white'
                      }`}
                    >
                      <FaEllipsisV size={12} />
                    </button>
                  </div>

                  {/* 2. DESCRIPTION EN BAS DU PROFIL AVEC SYSTÈME "VOIR PLUS" */}
                  <div className="px-3.5 pb-3 sm:px-4">
                    <p
                      className={`text-xs sm:text-[13px] leading-relaxed line-clamp-3 ${
                        isLight ? 'text-slate-700' : 'text-slate-300'
                      }`}
                    >
                      {post.description}
                    </p>
                    {isLongText && (
                      <button
                        type="button"
                        onClick={() => openFullScreenPost(post)}
                        className="mt-1 inline-flex items-center gap-1 text-[11px] font-black uppercase tracking-wider text-[#00A3E0] hover:underline cursor-pointer"
                      >
                        Voir plus
                      </button>
                    )}
                  </div>

                  {/* 3. CARROUSEL D'IMAGES DÉFILANTES (JUSQU'À 10 IMAGES) */}
                  {images.length > 0 && (
                    <div
                      onClick={() => openFullScreenPost(post)}
                      className="relative aspect-[4/3] w-full overflow-hidden bg-black cursor-pointer group"
                    >
                      <AnimatePresence mode="wait">
                        <Motion.img
                          key={`${post.id}-${currentImgIdx}`}
                          src={images[currentImgIdx]}
                          alt={`${post.user.serviceLabel} - photo ${currentImgIdx + 1}`}
                          initial={{ opacity: 0.4 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0.4 }}
                          transition={{ duration: 0.2 }}
                          className="h-full w-full object-cover"
                        />
                      </AnimatePresence>

                      {/* Compteur en haut à droite (ex: 1 / 10) */}
                      {images.length > 1 && (
                        <div className="absolute top-2.5 right-2.5 bg-black/80 px-2 py-0.5 text-[10px] font-black tracking-wider text-white border border-white/15">
                          {currentImgIdx + 1} / {images.length}
                        </div>
                      )}

                      {/* Flèches de défilement gauche / droite */}
                      {images.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleImageNav(post.id, images.length, -1);
                            }}
                            aria-label="Image précédente"
                            className="absolute left-2 top-1/2 -translate-y-1/2 grid h-8 w-8 place-items-center bg-black/70 text-white border border-white/15 hover:bg-[#00A3E0] transition-colors cursor-pointer"
                          >
                            <FaChevronLeft size={12} />
                          </button>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleImageNav(post.id, images.length, 1);
                            }}
                            aria-label="Image suivante"
                            className="absolute right-2 top-1/2 -translate-y-1/2 grid h-8 w-8 place-items-center bg-black/70 text-white border border-white/15 hover:bg-[#00A3E0] transition-colors cursor-pointer"
                          >
                            <FaChevronRight size={12} />
                          </button>

                                                    {/* Indicateurs de pagination en bas */}
                          <div className="absolute bottom-2.5 inset-x-0 flex justify-center gap-1.5 px-3">
                            {images.map((_, idx) => (
                              <button
                                key={idx}
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setActiveImageIndex((prev) => ({ ...prev, [post.id]: idx }));
                                }}
                                aria-label={`Aller à l'image ${idx + 1}`}
                                className={`h-1 transition-all cursor-pointer ${
                                  idx === currentImgIdx ? 'w-5 bg-[#00A3E0]' : 'w-2 bg-white/50'
                                }`}
                              />
                            ))}
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </div>

                {/* 4. BARRE D'INTERACTIONS : AIMER, COMMENTER, PARTAGER */}
                <div
                  className={`grid grid-cols-3 divide-x border-t ${
                    isLight
                      ? 'border-slate-200 divide-slate-200 bg-slate-50/70'
                      : 'border-slate-800 divide-slate-800 bg-[#0b101b]'
                  }`}
                >
                  {/* Bouton Aimer */}
                  <button
                    type="button"
                    onClick={() => toggleLike(post.id)}
                    className={`flex items-center justify-center gap-2 py-3 text-[11px] font-black uppercase tracking-wider transition-colors cursor-pointer ${
                      post.isLiked
                        ? 'text-[#CE1126]'
                        : isLight
                        ? 'text-slate-700 hover:bg-slate-100'
                        : 'text-slate-300 hover:bg-[#111827]'
                    }`}
                  >
                    {post.isLiked ? <FaHeart size={13} /> : <FaRegHeart size={13} />}
                    <span>{post.likesCount}</span>
                  </button>

                  {/* Bouton Commenter (ouvre la modale plein écran) */}
                  <button
                    type="button"
                    onClick={() => openFullScreenPost(post)}
                    className={`flex items-center justify-center gap-2 py-3 text-[11px] font-black uppercase tracking-wider transition-colors cursor-pointer ${
                      isLight
                        ? 'text-slate-700 hover:bg-slate-100'
                        : 'text-slate-300 hover:bg-[#111827]'
                    }`}
                  >
                    <FaRegCommentDots size={13} />
                    <span>{post.comments.length}</span>
                  </button>

                  {/* Bouton Partager */}
                  <button
                    type="button"
                    onClick={() => handleShare(post)}
                    className={`flex items-center justify-center gap-2 py-3 text-[11px] font-black uppercase tracking-wider transition-colors cursor-pointer ${
                      isLight
                        ? 'text-slate-700 hover:bg-slate-100'
                        : 'text-slate-300 hover:bg-[#111827]'
                    }`}
                  >
                    <FaShareAlt size={12} />
                    <span>Partager</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

            {/* =====================================================================
          MODALE 1 : OPTIONS DU BOUTON 3 POINTS VIA PORTAIL DOCUMENT.BODY
          (Modifier, Supprimer, Copier, Signaler)
      ===================================================================== */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {menuPost && (
              <div
                onClick={() => setActiveMenuPostId(null)}
                className="fixed inset-0 z-[99999] flex items-end sm:items-center justify-center bg-black/85 backdrop-blur-sm p-0 sm:p-4"
              >
                <Motion.div
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 25 }}
                  onClick={(e) => e.stopPropagation()}
                  className={`w-full sm:max-w-sm border shadow-2xl ${
                    isLight
                      ? 'bg-white border-slate-200 text-slate-900'
                      : 'bg-[#090d16] border-slate-800 text-white'
                  }`}
                >
                  <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
                    <span className="text-[11px] font-black uppercase tracking-widest text-slate-400">
                      Options de publication
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveMenuPostId(null)}
                      className="p-1.5 text-slate-400 hover:text-white cursor-pointer"
                    >
                      <FaTimes size={14} />
                    </button>
                  </div>

                  <div className="divide-y divide-slate-800/60">
                    {menuPost.user.isOwner && (
                      <>
                        <button
                          type="button"
                          onClick={() => {
                            setEditingPost(menuPost);
                            setEditDraft(menuPost.description);
                            setActiveMenuPostId(null);
                          }}
                          className="flex w-full items-center gap-3 px-4 py-3.5 text-left text-xs font-bold hover:bg-[#00A3E0]/10 cursor-pointer"
                        >
                          <FaEdit className="text-[#00A3E0]" />
                          <span>Modifier la publication</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDeletePost(menuPost.id)}
                          className="flex w-full items-center gap-3 px-4 py-3.5 text-left text-xs font-bold text-[#CE1126] hover:bg-[#CE1126]/10 cursor-pointer"
                        >
                          <FaTrashAlt />
                          <span>Supprimer la publication</span>
                        </button>
                      </>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        handleShare(menuPost);
                        setActiveMenuPostId(null);
                      }}
                      className="flex w-full items-center gap-3 px-4 py-3.5 text-left text-xs font-bold hover:bg-[#00A3E0]/10 cursor-pointer"
                    >
                      <FaLink className="text-slate-400" />
                      <span>Copier le lien du témoignage</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveMenuPostId(null);
                        triggerToast('Signalement envoyé à la modération ESNAS.');
                      }}
                      className="flex w-full items-center gap-3 px-4 py-3.5 text-left text-xs font-bold text-amber-400 hover:bg-amber-400/10 cursor-pointer"
                    >
                      <FaFlag />
                      <span>Signaler un contenu inapproprié</span>
                    </button>
                  </div>
                </Motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}


            {/* =====================================================================
          MODALE 2 : ÉDITION RAPIDE DE LA PUBLICATION VIA PORTAIL DOCUMENT.BODY
      ===================================================================== */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {editingPost && (
              <div
                onClick={() => setEditingPost(null)}
                className="fixed inset-0 z-[99999] flex items-end sm:items-center justify-center bg-black/90 backdrop-blur-sm p-0 sm:p-4"
              >
                <Motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  onClick={(e) => e.stopPropagation()}
                  className={`w-full h-[100dvh] sm:h-auto sm:max-w-lg flex flex-col justify-between border p-4 shadow-2xl ${
                    isLight
                      ? 'bg-white border-slate-200 text-slate-900'
                      : 'bg-[#090d16] border-slate-800 text-white'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                      <h3 className="text-xs font-black uppercase tracking-widest text-[#00A3E0]">
                        Modifier mon témoignage
                      </h3>
                      <button
                        type="button"
                        onClick={() => setEditingPost(null)}
                        className="p-1.5 text-slate-400 hover:text-white cursor-pointer"
                      >
                        <FaTimes size={15} />
                      </button>
                    </div>

                    <textarea
                      rows={6}
                      value={editDraft}
                      onChange={(e) => setEditDraft(e.target.value)}
                      className={`mt-4 w-full border p-3 text-xs sm:text-sm focus:outline-none focus:border-[#00A3E0] ${
                        isLight
                          ? 'bg-slate-50 border-slate-300 text-slate-900'
                          : 'bg-[#111827] border-slate-700 text-white'
                      }`}
                    />
                  </div>

                  <div className="mt-4 flex justify-end gap-2 border-t border-slate-800 pt-3">
                    <button
                      type="button"
                      onClick={() => setEditingPost(null)}
                      className="border border-slate-700 px-4 py-2 text-[11px] font-black uppercase tracking-wider cursor-pointer"
                    >
                      Annuler
                    </button>
                    <button
                      type="button"
                      onClick={handleSaveEdit}
                      className="bg-[#00A3E0] hover:bg-[#0284c7] px-4 py-2 text-[11px] font-black uppercase tracking-wider text-white transition-colors cursor-pointer"
                    >
                      Enregistrer
                    </button>
                  </div>
                </Motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}

            {/* =====================================================================
          MODALE 3 : MODALE PLEIN ÉCRAN ("VOIR PLUS") VIA PORTAIL DOCUMENT.BODY
          Masque totalement la barre de navigation (z-[99999])
      ===================================================================== */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {fullScreenPost && (
              <Motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className={`fixed inset-0 z-[99999] flex flex-col w-screen h-[100dvh] overflow-hidden ${
                  isLight ? 'bg-white text-slate-900' : 'bg-[#050811] text-white'
                }`}
              >
                {/* Barre supérieure fixe de la modale avec bouton "Voir moins" */}
                <div
                  className={`flex shrink-0 items-center justify-between border-b px-4 py-3 ${
                    isLight ? 'bg-white border-slate-200' : 'bg-[#090d16] border-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={fullScreenPost.user.avatar}
                      alt={fullScreenPost.user.name}
                      className="h-9 w-9 shrink-0 object-cover border border-[#00A3E0]/50"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="truncate text-xs sm:text-sm font-black">
                          {fullScreenPost.user.name}
                        </span>
                        {fullScreenPost.user.verified && (
                          <FaCheckCircle size={12} className="shrink-0 text-[#00A3E0]" />
                        )}
                      </div>
                      <span className="block truncate text-[10px] text-slate-400">
                        {fullScreenPost.user.serviceLabel} • {fullScreenPost.user.location}
                      </span>
                    </div>
                  </div>

                  {/* Bouton Voir moins -> Ferme la modale et ramène aux publications de l'accueil */}
                  <button
                    type="button"
                    onClick={() => setFullScreenPostId(null)}
                    className="inline-flex items-center gap-1.5 bg-[#CE1126] hover:bg-[#a80d1e] px-3.5 py-2 text-[10px] font-black uppercase tracking-[0.14em] text-white transition-colors cursor-pointer"
                  >
                    <FaTimes size={11} />
                    <span>Voir moins</span>
                  </button>
                </div>

                {/* Corps principal de la modale (Layout divisé sur Desktop, empilé sur Mobile) */}
                <div className="flex-1 overflow-y-auto lg:overflow-hidden grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr]">
                  {/* Colonne Images Pleine Hauteur */}
                  <div className="relative flex items-center justify-center bg-black min-h-[280px] sm:min-h-[380px] lg:h-full">
                    {fullScreenPost.images.length > 0 && (
                      <>
                        <img
                          src={fullScreenPost.images[modalImageIndex]}
                          alt={`Aperçu ${modalImageIndex + 1}`}
                          className="max-h-[55vh] lg:max-h-full w-full object-contain"
                        />

                        {fullScreenPost.images.length > 1 && (
                          <>
                            <div className="absolute top-3 left-3 bg-black/80 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-white border border-white/15">
                              Photo {modalImageIndex + 1} sur {fullScreenPost.images.length}
                            </div>

                            <button
                              type="button"
                              onClick={() =>
                                setModalImageIndex(
                                  (prev) =>
                                    (prev - 1 + fullScreenPost.images.length) %
                                    fullScreenPost.images.length
                                )
                              }
                              aria-label="Photo précédente"
                              className="absolute left-3 top-1/2 -translate-y-1/2 grid h-10 w-10 place-items-center bg-black/75 text-white border border-white/20 hover:bg-[#00A3E0] cursor-pointer"
                            >
                              <FaChevronLeft size={14} />
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                setModalImageIndex(
                                  (prev) => (prev + 1) % fullScreenPost.images.length
                                )
                              }
                              aria-label="Photo suivante"
                              className="absolute right-3 top-1/2 -translate-y-1/2 grid h-10 w-10 place-items-center bg-black/75 text-white border border-white/20 hover:bg-[#00A3E0] cursor-pointer"
                            >
                              <FaChevronRight size={14} />
                            </button>
                          </>
                        )}
                      </>
                    )}
                  </div>

                  {/* Colonne Texte complet + J'aimes + Commentaires */}
                  <div
                    className={`flex flex-col justify-between border-l lg:h-full lg:overflow-hidden ${
                      isLight
                        ? 'border-slate-200 bg-white'
                        : 'border-slate-800 bg-[#090d16]'
                    }`}
                  >
                    <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
                      {/* Description complète sans troncature */}
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          Publié {fullScreenPost.createdAt}
                        </span>
                        <p
                          className={`mt-2 text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                            isLight ? 'text-slate-800' : 'text-slate-200'
                          }`}
                        >
                          {fullScreenPost.description}
                        </p>
                      </div>

                      {/* Barre de réactions dans la modale */}
                      <div
                        className={`flex items-center justify-between border-y py-2.5 ${
                          isLight ? 'border-slate-200' : 'border-slate-800'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => toggleLike(fullScreenPost.id)}
                          className={`inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider cursor-pointer ${
                            fullScreenPost.isLiked ? 'text-[#CE1126]' : 'text-[#00A3E0]'
                          }`}
                        >
                          {fullScreenPost.isLiked ? (
                            <FaHeart size={14} />
                          ) : (
                            <FaRegHeart size={14} />
                          )}
                          <span>{fullScreenPost.likesCount} J’aime</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleShare(fullScreenPost)}
                          className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-slate-400 hover:text-[#00A3E0] cursor-pointer"
                        >
                          <FaShareAlt size={12} />
                          <span>Partager</span>
                        </button>
                      </div>

                      {/* Liste des commentaires */}
                      <div className="space-y-3">
                        <h4 className="text-[11px] font-black uppercase tracking-widest text-slate-400">
                          Commentaires ({fullScreenPost.comments.length})
                        </h4>

                        {fullScreenPost.comments.length === 0 ? (
                          <p className="text-xs text-slate-500">
                            Aucun commentaire pour le moment. Soyez le premier à réagir !
                          </p>
                        ) : (
                          fullScreenPost.comments.map((comment) => (
                            <div
                              key={comment.id}
                              className={`flex gap-2.5 p-2.5 border ${
                                isLight
                                  ? 'bg-slate-50 border-slate-200'
                                  : 'bg-[#111827] border-slate-800'
                              }`}
                            >
                              <img
                                src={comment.avatar}
                                alt={comment.author}
                                className="h-7 w-7 shrink-0 object-cover"
                              />
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-xs font-black truncate">
                                    {comment.author}
                                  </span>
                                  <span className="text-[10px] text-slate-500 shrink-0">
                                    {comment.time}
                                  </span>
                                </div>
                                <p
                                  className={`mt-1 text-xs leading-snug ${
                                    isLight ? 'text-slate-700' : 'text-slate-300'
                                  }`}
                                >
                                  {comment.text}
                                </p>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>

                    {/* Formulaire d'ajout de commentaire en bas de la modale */}
                    <form
                      onSubmit={handleAddComment}
                      className={`flex shrink-0 items-center gap-2 border-t p-3 ${
                        isLight
                          ? 'bg-slate-50 border-slate-200'
                          : 'bg-[#050811] border-slate-800'
                      }`}
                    >
                      <input
                        type="text"
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Écrire un commentaire..."
                        className={`flex-1 border px-3 py-2 text-xs focus:outline-none focus:border-[#00A3E0] ${
                          isLight
                            ? 'bg-white border-slate-300 text-slate-900'
                            : 'bg-[#111827] border-slate-700 text-white'
                        }`}
                      />
                      <button
                        type="submit"
                        aria-label="Envoyer le commentaire"
                        className="grid h-8 w-9 shrink-0 place-items-center bg-[#00A3E0] hover:bg-[#0284c7] text-white transition-colors cursor-pointer"
                      >
                        <FaPaperPlane size={12} />
                      </button>
                    </form>
                  </div>
                </div>
              </Motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}


                  {/* =====================================================================
          PORTAIL DOCUMENT.BODY : MODALES PLEIN ÉCRAN & TOAST AU-DESSUS DE TOUT
      ===================================================================== */}
      {typeof document !== 'undefined' &&
        createPortal(
          <>
            {/* MODALE 4 : CRÉER UNE PUBLICATION (JUSQU'À 10 IMAGES) EN PLEIN ÉCRAN */}
            <AnimatePresence>
              {isCreateOpen && (
                <div
                  onClick={() => setIsCreateOpen(false)}
                  className="fixed inset-0 z-[99999] flex items-end sm:items-center justify-center bg-black/90 backdrop-blur-sm p-0 sm:p-4"
                >
                  <Motion.form
                    onSubmit={handleCreatePost}
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 25 }}
                    onClick={(e) => e.stopPropagation()}
                    className={`w-full h-[100dvh] sm:h-auto sm:max-w-lg flex flex-col justify-between border shadow-2xl ${
                      isLight
                        ? 'bg-white border-slate-200 text-slate-900'
                        : 'bg-[#090d16] border-slate-800 text-white'
                    }`}
                  >
                    {/* En-tête fixe */}
                    <div className="flex shrink-0 items-center justify-between border-b border-slate-800 px-4 py-3.5">
                      <span className="text-[11px] font-black uppercase tracking-widest text-[#00A3E0]">
                        Publier un témoignage assuré
                      </span>
                      <button
                        type="button"
                        onClick={() => setIsCreateOpen(false)}
                        className="p-1.5 text-slate-400 hover:text-white cursor-pointer"
                      >
                        <FaTimes size={15} />
                      </button>
                    </div>

                    {/* Corps défilant */}
                    <div className="flex-1 p-4 space-y-3.5 overflow-y-auto sm:max-h-[75dvh]">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <div>
                          <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">
                            Branche assurée
                          </label>
                          <select
                            value={newService}
                            onChange={(e) => setNewService(e.target.value)}
                            className={`w-full border px-3 py-2 text-xs font-bold focus:outline-none focus:border-[#00A3E0] ${
                              isLight
                                ? 'bg-slate-50 border-slate-300 text-slate-900'
                                : 'bg-[#111827] border-slate-700 text-white'
                            }`}
                          >
                            {servicesList
                              .filter((s) => s !== 'Tous')
                              .map((s) => (
                                <option key={s} value={s}>
                                  {s}
                                </option>
                              ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">
                            Ville / Pays
                          </label>
                          <input
                            type="text"
                            value={newLocation}
                            onChange={(e) => setNewLocation(e.target.value)}
                            placeholder="Ex: Kinshasa, Lubumbashi, Paris..."
                            className={`w-full border px-3 py-2 text-xs focus:outline-none focus:border-[#00A3E0] ${
                              isLight
                                ? 'bg-slate-50 border-slate-300 text-slate-900'
                                : 'bg-[#111827] border-slate-700 text-white'
                            }`}
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">
                          Votre expérience avec ESNAS
                        </label>
                        <textarea
                          rows={5}
                          required
                          value={newDesc}
                          onChange={(e) => setNewDesc(e.target.value)}
                          placeholder="Partagez comment ESNAS vous a accompagné (souscription, prise en charge, indemnisation...)"
                          className={`w-full border p-3 text-xs sm:text-sm focus:outline-none focus:border-[#00A3E0] ${
                            isLight
                              ? 'bg-slate-50 border-slate-300 text-slate-900'
                              : 'bg-[#111827] border-slate-700 text-white'
                          }`}
                        />
                      </div>

                      {/* Zone d'ajout jusqu'à 10 photos */}
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                            Photos ({newImages.length} / 10 max)
                          </span>
                          {newImages.length < 10 && (
                            <label className="inline-flex items-center gap-1.5 bg-[#111827] hover:bg-[#00A3E0] border border-slate-700 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-white transition-colors cursor-pointer">
                              <FaImages size={11} />
                              <span>Ajouter des photos</span>
                              <input
                                type="file"
                                accept="image/*"
                                multiple
                                onChange={handleSelectImages}
                                className="hidden"
                              />
                            </label>
                          )}
                        </div>

                        {newImages.length > 0 && (
                          <div className="grid grid-cols-5 gap-1.5 pt-1">
                            {newImages.map((src, idx) => (
                              <div
                                key={idx}
                                className="relative aspect-square bg-black border border-slate-700"
                              >
                                <img
                                  src={src}
                                  alt={`Aperçu ${idx + 1}`}
                                  className="h-full w-full object-cover"
                                />
                                <button
                                  type="button"
                                  onClick={() =>
                                    setNewImages((prev) => prev.filter((_, i) => i !== idx))
                                  }
                                  className="absolute top-0.5 right-0.5 grid h-5 w-5 place-items-center bg-black/80 text-white hover:bg-[#CE1126] cursor-pointer"
                                >
                                  <FaTimes size={9} />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Pied de page fixe */}
                    <div className="flex shrink-0 justify-end gap-2 border-t border-slate-800 px-4 py-3">
                      <button
                        type="button"
                        onClick={() => setIsCreateOpen(false)}
                        className="border border-slate-700 px-4 py-2 text-[11px] font-black uppercase tracking-wider cursor-pointer"
                      >
                        Annuler
                      </button>
                      <button
                        type="submit"
                        className="inline-flex items-center gap-1.5 bg-[#CE1126] hover:bg-[#a80d1e] px-4 py-2 text-[11px] font-black uppercase tracking-wider text-white cursor-pointer"
                      >
                        <FaPlus size={10} />
                        <span>Publier maintenant</span>
                      </button>
                    </div>
                  </Motion.form>
                </div>
              )}
            </AnimatePresence>

            {/* Notification Toast légère */}
            <AnimatePresence>
              {toastMessage && (
                <Motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  className="fixed bottom-4 right-4 z-[99999] border border-[#00A3E0] bg-[#090d16] px-4 py-2.5 text-xs font-bold text-white shadow-2xl"
                >
                  {toastMessage}
                </Motion.div>
              )}
            </AnimatePresence>
          </>,
          document.body
        )}
    </section>
  );
}
