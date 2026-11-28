import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { 
  Mail, ExternalLink, Code2, Server, 
  Database, Terminal, CheckCircle2, ArrowRight, Users, Globe, 
  Play, ChevronLeft, ChevronRight, Maximize2, X, Download, Send, FileText
} from 'lucide-react';

// ==========================================
// INFOS PERSONNELLES & EMAILJS :
// ==========================================
const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";     
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";   
const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";     
const MY_EMAIL = "siham.goumbark@gmail.com";
const MY_LINKEDIN = "https://www.linkedin.com/in/siham-goumbark";
const hasPhoto = false; // Passez à true après avoir ajouté public/profile.jpg
// ==========================================

const Github = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
  </svg>
);

const Linkedin = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

// Composant Carrousel d'images par projet
const ProjectCarousel = ({ images, title, onOpenLightbox }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [brokenImages, setBrokenImages] = useState({});

  const validImages = (images || []).filter((src) => !brokenImages[src]);

  if (validImages.length === 0) return null;

  const safeIdx = currentIdx >= validImages.length ? 0 : currentIdx;

  const prevSlide = (e) => {
    e.stopPropagation();
    setCurrentIdx((prev) => (prev === 0 ? validImages.length - 1 : prev - 1));
  };

  const nextSlide = (e) => {
    e.stopPropagation();
    setCurrentIdx((prev) => (prev === validImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <div
      onClick={() => onOpenLightbox(validImages, safeIdx, title)}
      className="relative mb-5 overflow-hidden rounded-xl border border-slate-800 bg-slate-950 aspect-video cursor-zoom-in group/img"
    >
      <img
        src={validImages[safeIdx]}
        alt={`${title} - Capture ${safeIdx + 1}`}
        onError={() =>
          setBrokenImages((prev) => ({ ...prev, [validImages[safeIdx]]: true }))
        }
        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/img:scale-105"
      />

      <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-slate-950/75 backdrop-blur-sm border border-slate-700/80 text-slate-300 text-xs font-medium">
        {safeIdx + 1} / {validImages.length}
      </div>

      <div className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-lg bg-slate-950/75 backdrop-blur-sm border border-slate-700/80 text-slate-200 text-xs flex items-center gap-1.5 opacity-0 group-hover/img:opacity-100 transition">
        <Maximize2 className="w-3.5 h-3.5 text-indigo-400" /> Agrandir
      </div>

      {validImages.length > 1 && (
        <>
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Capture précédente"
            className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-slate-950/80 hover:bg-indigo-600 text-white border border-slate-700/80 opacity-0 group-hover/img:opacity-100 transition cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Capture suivante"
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-slate-950/80 hover:bg-indigo-600 text-white border border-slate-700/80 opacity-0 group-hover/img:opacity-100 transition cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/75 backdrop-blur-sm">
            {validImages.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentIdx(idx);
                }}
                aria-label={`Aller à la capture ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === safeIdx ? "w-5 bg-indigo-400" : "w-1.5 bg-slate-500 hover:bg-slate-300"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

export default function App() {
  const [lightbox, setLightbox] = useState(null);
  const formRef = useRef();
  const [status, setStatus] = useState("idle");

  const openLightbox = (images, index, title) => {
    setLightbox({ images, index, title });
  };

  const closeLightbox = () => setLightbox(null);

  const prevLightbox = (e) => {
    e.stopPropagation();
    setLightbox((prev) => ({
      ...prev,
      index: prev.index === 0 ? prev.images.length - 1 : prev.index - 1,
    }));
  };

  const nextLightbox = (e) => {
    e.stopPropagation();
    setLightbox((prev) => ({
      ...prev,
      index: prev.index === prev.images.length - 1 ? 0 : prev.index + 1,
    }));
  };

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("sending");

    emailjs
      .sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, {
        publicKey: EMAILJS_PUBLIC_KEY,
      })
      .then(
        () => {
          setStatus("success");
          formRef.current.reset();
        },
        (error) => {
          console.error("EmailJS Error:", error);
          setStatus("error");
        }
      );
  };

  const projects = [
    {
      id: 1,
      title: "Mini-Jira Pro",
      subtitle: "Plateforme Collaborative de Gestion de Projets Agiles en Temps Réel",
      category: "JAVA / SPRING BOOT",
      images: [
        "/projects/MiniJiraPro/minijira1.png",
        "/projects/MiniJiraPro/minijira2.png",
        "/projects/MiniJiraPro/minijira3.png",
        "/projects/MiniJiraPro/minijira4.png",
        "/projects/MiniJiraPro/minijira5.png",
        "/projects/MiniJiraPro/minijira6.png",
        "/projects/MiniJiraPro/minijira7.png",
        "/projects/MiniJiraPro/minijira8.png"
      ],
      description:
        "Application web Full-Stack inspirée de Jira permettant de structurer des espaces projets multi-utilisateurs, planifier des itérations Scrum (Backlog & Sprints), piloter un tableau Kanban interactif et collaborer en direct via WebSockets.",
      highlights: [
        "Synchronisation temps réel avec WebSockets (STOMP / SockJS) : fil d'activité en direct, notifications et mises à jour Kanban instantanées.",
        "Sécurité Stateless via Spring Security 6 & JWT (HS256 / BCrypt) avec contrôle d'accès basé sur les rôles (RBAC : ADMIN / DEVELOPER).",
        "Tableaux de bord analytiques (Recharts) : vélocité par sprint, Story Points, taux de complétion et charge par développeur.",
        "Architecture multi-conteneurs Docker Compose (Backend Spring Boot, Frontend React/Nginx, PostgreSQL 17 avec volume persistant)."
      ],
      stack: ["Java 17", "Spring Boot 3", "Spring Security (JWT)", "WebSockets (STOMP)", "React 18", "Recharts", "PostgreSQL 17", "Docker & Nginx"],
      github: "https://github.com/SihamGoumbark/minijira-pro",
      reportUrl: "/rapports/Rapport_MiniJiraPro.pdf",
      reportLabel: "Dossier UML / Merise",
      reportPitch: "Dossier d'ingénierie (40 p.) : Diagrammes UML (Cas d'utilisation, Classes, Séquence WebSocket/JWT), Merise (MCD/MLD/MPD) & sécurité RBAC.",
      badge: "Temps Réel & Docker"
    },
    {
      id: 2,
      title: "Atomic Habits Tracker",
      subtitle: "Application Web Full-Stack de Suivi d'Habitudes & Développement Personnel",
      category: "PHP / LARAVEL",
      images: [
        "/projects/AtomicHabitTracker/atomichabits-0.png",
        "/projects/AtomicHabitTracker/atomichabits-00.png",
        "/projects/AtomicHabitTracker/atomichabits-1.png",
        "/projects/AtomicHabitTracker/atomichabits-2.png",
        "/projects/AtomicHabitTracker/atomichabits-3.png",
        "/projects/AtomicHabitTracker/atomichabits-4.png",
        "/projects/AtomicHabitTracker/atomichabits-5.png"
      ],
      description:
        "Application web SPA inspirée des 4 Lois de James Clear (« Atomic Habits »), permettant de rattacher ses routines à des identités cibles, d'appliquer la règle des 2 minutes et de neutraliser ses mauvaises habitudes.",
      highlights: [
        "Architecture 3-Tiers découplée (API RESTful) modélisée avec UML et Merise (MCD/MLD/MPD) et conteneurisée sous Docker Compose (3 conteneurs).",
        "Optimisation des performances : hydratage initial groupé (/api/bootstrap), cache sessionStorage et mise à jour optimiste (Optimistic UI).",
        "Dashboard analytique : calcul automatique des Streaks, alertes « Never Miss Twice », Heatmap d'assiduité sur 30 jours et journal quotidien.",
        "Sécurisation des endpoints par jetons Laravel Sanctum, hachage Bcrypt et protection anti-IDOR par isolation stricte des données."
      ],
      stack: ["Laravel 13", "Laravel Sanctum", "React 18 (Vite)", "Tailwind CSS", "MySQL / MariaDB", "Merise / UML", "Optimistic UI", "Docker"],
      github: "https://github.com/SihamGoumbark/atomic-habits-tracker",
      reportUrl: "/rapports/Rapport_AtomicHabits.pdf",
      reportLabel: "Dossier UML / Merise",
      reportPitch: "Dossier d'ingénierie (38 p.) : Modélisation Merise (6 tables) & UML, optimisation API (/api/bootstrap, Optimistic UI) & sécurité Sanctum.",
      badge: "Inspiré du livre Atomic Habits"
    },
    {
      id: 3,
      title: "Système de Gestion Académique et Scolaire",
      subtitle: "Application Web Full-Stack d'Administration Pédagogique & Suivi des Évaluations",
      category: "PHP / LARAVEL",
      images: [
        "/projects/GestionScolaire/GestionScolaire1.png",
        "/projects/GestionScolaire/GestionScolaire2.png",
        "/projects/GestionScolaire/GestionScolaire3.png",
        "/projects/GestionScolaire/GestionScolaire4.png",
        "/projects/GestionScolaire/GestionScolaire5.png",
        "/projects/GestionScolaire/GestionScolaire6.png",
        "/projects/GestionScolaire/GestionScolaire7.png",
        "/projects/GestionScolaire/GestionScolaire8.png",
        "/projects/GestionScolaire/GestionScolaire9.png",
        "/projects/GestionScolaire/GestionScolaire10.png",
        "/projects/GestionScolaire/GestionScolaire11.png",
        "/projects/GestionScolaire/GestionScolaire12.png",
        "/projects/GestionScolaire/GestionScolaire13.png"
      ],
      description:
        "Application web centralisée développée avec Laravel 8 et MySQL permettant d'automatiser la gestion administrative et pédagogique d'un établissement scolaire : suivi des étudiants, du personnel enseignant, des classes, des matières et des notes.",
      highlights: [
        "Architecture MVC rigoureuse sous Laravel 8 avec contrôleurs de ressources RESTful et chargement optimisé des relations (Eager Loading Eloquent).",
        "Base de données relationnelle MySQL (5 entités) modélisée avec UML et Merise (MCD/MLD/MPD), intégrant l'unicité du CNE et l'intégrité référentielle.",
        "Gestion complète des opérations CRUD avec téléchargement sécurisé des photos de profil (Storage Link) et validation stricte des formulaires.",
        "Sécurisation native contre les injections SQL (PDO), les failles CSRF et XSS, associée à une interface ergonomique sous Blade et Bootstrap."
      ],
      stack: ["PHP", "Laravel 8", "Eloquent ORM", "Blade", "Bootstrap", "MySQL", "Merise / UML", "Git"],
      github: "https://github.com/SihamGoumbark/gestion-scolaire-laravel",
      reportUrl: "/rapports/Rapport_GestionScolaire.pdf",
      reportLabel: "Dossier UML / Merise",
      reportPitch: "Rapport d'ingénierie (38 p.) : Analyse fonctionnelle, modélisation UML & Merise (MCD/MLD/MPD), architecture MVC Laravel & sécurité des données.",
      badge: "Laravel 8 & MySQL"
    },
    {
      id: 4,
      title: "E-Shop — Plateforme E-Commerce",
      subtitle: "Application Web E-Commerce Complète avec Espace Client & Administration",
      category: "PYTHON / DJANGO",
      images: [
        "/projects/EShop/EShop13.png",
        "/projects/EShop/EShop12.png",
        "/projects/EShop/EShop11.png",
        "/projects/EShop/EShop14.png",
        "/projects/EShop/EShop15.png",
        "/projects/EShop/EShop16.png",
        "/projects/EShop/EShop17.png",
        "/projects/EShop/EShop18.png"
      ],
      description:
        "Plateforme de vente en ligne développée selon l'architecture MVT de Django, offrant un parcours d'achat complet : catalogue par catégories (Femmes, Hommes, Enfants), recherche dynamique, panier par sessions et paiement à la livraison.",
      highlights: [
        "Architecture MVT (Model-View-Template) séparant les modèles relationnels (Produits, Catégories, Commandes), la logique métier et les vues.",
        "Panier persistant géré via les sessions Django avec calcul automatique des sous-totaux, quantités et validation de facturation.",
        "Espace client sécurisé (@login_required) : inscription, gestion de profil, liste de souhaits (Wishlist) et historique personnel des commandes.",
        "Back-office complet sous Django Admin pour le pilotage du catalogue, des stocks, des utilisateurs et du suivi des commandes."
      ],
      stack: ["Python", "Django", "Bootstrap 5", "HTML5 / CSS3", "SQLite", "Font Awesome", "GSAP"],
      github: "https://github.com/SihamGoumbark/ecommerce-python",
      reportUrl: "/rapports/Rapport_EShop.pdf",
      reportLabel: "Rapport Technique",
      reportPitch: "Rapport fonctionnel et technique (25 p.) : Architecture MVT Django, gestion des sessions panier, espace client & back-office Admin.",
      badge: "E-Commerce Full-Stack"
    },
    {
      id: 5,
      title: "Prism Drift",
      subtitle: "Jeu d'Arcade Interactif 60 FPS & Audio Procédural",
      category: "JAVASCRIPT / HTML5 CANVAS",
      images: [
        "/projects/PrismDrift/Prism.png",
        "/projects/PrismDrift/Prism2.png",
        "/projects/PrismDrift/Prism3.png",
        "/projects/PrismDrift/Pris4.png"
      ],
      description:
        "Jeu d'arcade rapide et réactif développé en JavaScript pur sans dépendances externes, mettant en avant la programmation orientée événements, le rendu graphique 2D et la synthèse audio en temps réel.",
      highlights: [
        "Moteur de rendu 60 FPS via requestAnimationFrame avec détection de collisions, physique de particules et tremblements d'écran.",
        "Synthèse audio procédurale en temps réel via la Web Audio API (effets sonores générés par code sans fichiers audio externes).",
        "Mécaniques de jeu dynamiques : Power-ups (Bouclier, Score 2X), bonus de frôlement (Near Miss) et difficulté progressive par niveaux.",
        "Interface Glassmorphism responsive (clavier, souris, tactile), mode pause et sauvegarde automatique du meilleur score via localStorage."
      ],
      stack: ["JavaScript (ES6+)", "HTML5 Canvas", "Web Audio API", "Tailwind CSS", "localStorage", "GitHub Pages"],
      github: "https://github.com/SihamGoumbark/Prism-Drift",
      demo: "https://sihamgoumbark.github.io/Prism-Drift/",
      demoLabel: "Jouer en ligne",
      badge: "Démo Live & 60 FPS"
    }
  ];

  const skillCategories = [
    {
      title: "Frontend & UI",
      icon: <Code2 className="w-5 h-5 text-cyan-400" />,
      skills: ["React.js 18", "JavaScript (ES6+)", "HTML5 Canvas", "Tailwind CSS", "Bootstrap 5", "Recharts", "HTML5 / CSS3"]
    },
    {
      title: "Backend & APIs",
      icon: <Server className="w-5 h-5 text-indigo-400" />,
      skills: ["Java 17 / Spring Boot 3", "Hibernate / JPA", "PHP / Laravel (8 & 13)", "Python / Django", "REST APIs & JWT", "WebSockets (STOMP)"]
    },
    {
      title: "Bases de Données & Conception",
      icon: <Database className="w-5 h-5 text-emerald-400" />,
      skills: ["PostgreSQL 17", "MySQL / MariaDB", "SQL Server", "SQLite", "Merise (MCD/MLD/MPD)", "UML (Classes, Séquence, Cas d'utilisation)"]
    },
    {
      title: "DevOps, Tests & Méthodologies",
      icon: <Terminal className="w-5 h-5 text-amber-400" />,
      skills: ["Docker & Docker Compose", "Nginx", "Git / GitHub", "Tests Unitaires", "Agile / Scrum", "Documentation Technique"]
    }
  ];

  const softSkills = [
    {
      title: "Coordination & Esprit d'Initiative",
      desc: "Expérience en tant que déléguée de promotion : organisation, suivi de groupe et facilitation de la communication."
    },
    {
      title: "Intelligence Émotionnelle & Écoute",
      desc: "Intérêt pour la psychologie humaine favorisant l'empathie, la gestion sereine des échanges et la cohésion d'équipe."
    },
    {
      title: "Travail d'Équipe & Méthode Agile",
      desc: "Habituée au travail collaboratif sur des projets techniques avec entraide, partage et respect des délais."
    },
    {
      title: "Curiosité & Apprentissage Continu",
      desc: "Veille technologique régulière, lecture et capacité à monter rapidement en compétence sur de nouveaux outils."
    }
  ];

  const languages = [
    { name: "Arabe", level: "Langue maternelle", percent: "w-full" },
    { name: "Amazighe", level: "Langue maternelle / Courant", percent: "w-full" },
    { name: "Français", level: "Intermédiaire (Communication & Technique)", percent: "w-[65%]" },
    { name: "Anglais", level: "Intermédiaire (Communication & Technique)", percent: "w-[65%]" },
    { name: "Espagnol", level: "Débutante (En cours d'apprentissage)", percent: "w-[30%]" }
  ];

  const education = [
    {
      period: "En cours (Cours du soir / Week-end)",
      degree: "Master en Intelligence Artificielle et Technologies Numériques pour l'Industrie 4.0",
      school: "Formation Continue — Disponibilité totale en journée pour Stage / Emploi",
      details: "Spécialisation en IA, systèmes intelligents et transformation digitale (cours programmés à partir de 20h et les week-ends)."
    },
    {
      period: "Bac +3",
      degree: "Licence en Ingénierie Logicielle et Systèmes d'Information",
      school: "ENSA (École Nationale des Sciences Appliquées)",
      details: "Conception UML/Merise, génie logiciel, développement web avancé, bases de données relationnelles et gestion de projet Agile."
    },
    {
      period: "Bac +2",
      degree: "Technicien Spécialisé en Développement Informatique Full-Stack",
      school: "ISTA",
      details: "Maîtrise des fondamentaux du développement web Front-End & Back-End, algorithmique et bases de données relationnelles."
    },
    {
      period: "2023",
      degree: "Baccalauréat Sciences Physiques — Option Français",
      school: "Mention Bien",
      details: "Solide base scientifique, logique et analytique."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white overflow-x-hidden">
      {/* Glow arrière-plan animé */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-[10%] right-[-5%] w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
      </div>

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-slate-950/80 border-b border-slate-800/80">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#" className="text-xl font-bold tracking-tight bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
            Siham<span className="text-slate-100">.dev</span>
          </a>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#projets" className="hover:text-indigo-400 transition">Projets</a>
            <a href="#competences" className="hover:text-indigo-400 transition">Compétences</a>
            <a href="#parcours" className="hover:text-indigo-400 transition">Parcours</a>
            <a href="#contact" className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition">
              Me Contacter
            </a>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <header className="max-w-6xl mx-auto px-6 pt-16 pb-24 md:pt-24 md:pb-32">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="flex-1"
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              Disponible pour Stage Pré-embauche (6 mois) / Premier Emploi — Temps plein
            </motion.div>

            <motion.h1 variants={fadeUp} className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight mb-6">
              Siham Goumbark <br />
              <span className="bg-gradient-to-r from-indigo-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                Développeuse Full-Stack Junior
              </span>
            </motion.h1>

            <motion.p variants={fadeUp} className="text-lg text-slate-400 max-w-2xl leading-relaxed mb-8">
              Titulaire d'une <strong className="text-slate-200">Licence en Ingénierie Logicielle et Systèmes d'Information (ENSA)</strong> après un cursus Full-Stack (ISTA), et actuellement en <strong className="text-slate-200">Master IA & Technologies Numériques pour l'Industrie 4.0</strong>. Je conçois des applications web robustes avec <strong className="text-slate-200">React, Spring Boot, Laravel, Django et Docker</strong>.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4">
              <a
                href="#projets"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition shadow-lg shadow-indigo-600/25 hover:scale-105 active:scale-95"
              >
                Découvrir mes projets <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="/CV_Siham_Goumbark.pdf"
                download="CV_Siham_Goumbark.pdf"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-white font-semibold transition shadow-lg shadow-emerald-600/20 hover:scale-105"
              >
                <Download className="w-5 h-5" /> Télécharger CV
              </a>
              <a
                href="https://github.com/SihamGoumbark"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold transition hover:scale-105"
              >
                <Github className="w-5 h-5" /> GitHub
              </a>
            </motion.div>
          </motion.div>

          {/* AVATAR CARD */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative shrink-0"
          >
            <div className="w-56 h-56 md:w-64 md:h-64 rounded-3xl bg-gradient-to-tr from-indigo-500 via-cyan-400 to-emerald-400 p-1 shadow-2xl shadow-indigo-500/20 rotate-2 hover:rotate-0 transition-transform duration-500">
              <div className="w-full h-full rounded-[22px] bg-slate-900 flex items-center justify-center overflow-hidden">
                {hasPhoto ? (
                  <img
                    src="/profile.jpg"
                    alt="Siham Goumbark"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-center p-4">
                    <span className="text-5xl font-extrabold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                      SG
                    </span>
                    <p className="text-xs text-slate-400 mt-2">Full-Stack & IA 4.0</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </header>

      {/* PROJECTS SECTION */}
      <section id="projets" className="max-w-6xl mx-auto px-6 py-20 border-t border-slate-800/80">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-white mb-2">Projets Réalisés</h2>
          <p className="text-slate-400">Architectures Full-Stack conçues de l'analyse et la modélisation (UML / Merise) jusqu'à la sécurisation et au déploiement.</p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={fadeUp}
              className="group flex flex-col justify-between rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-indigo-500/50 p-7 transition-all duration-300 hover:-translate-y-1.5 shadow-lg"
            >
              <div>
                <ProjectCarousel
                  images={project.images}
                  title={project.title}
                  onOpenLightbox={openLightbox}
                />

                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-bold tracking-wider uppercase px-3 py-1 rounded-md bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    {project.category}
                  </span>
                  <span className="text-xs font-medium px-2.5 py-1 rounded-md bg-slate-800 text-slate-300">
                    {project.badge}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-indigo-400 transition">
                  {project.title}
                </h3>
                <p className="text-sm font-medium text-cyan-400 mb-4">{project.subtitle}</p>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {project.description}
                </p>

                <div className="space-y-2.5 mb-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                    Points Techniques Clés :
                  </p>
                  {project.highlights.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                {/* Encart Dossier Technique / Conception pour les projets Full-Stack */}
                {project.reportUrl && (
                  <div className="mb-5 p-3.5 rounded-xl bg-emerald-500/5 border border-emerald-500/25 flex items-start gap-3">
                    <FileText className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <p className="text-xs text-slate-300 leading-relaxed">
                      <strong className="text-emerald-400">Conception & Documentation :</strong> {project.reportPitch}
                    </p>
                  </div>
                )}

                <div className="flex flex-wrap gap-2 mb-6 pt-4 border-t border-slate-800/80">
                  {project.stack.map((tech, idx) => (
                    <span
                      key={idx}
                      className="text-xs font-medium px-2.5 py-1 rounded-md bg-slate-950 text-slate-300 border border-slate-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="relative z-10 flex flex-col sm:flex-row gap-3">
                  {project.reportUrl && (
                    <a
                      href={project.reportUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center flex-1 gap-2 px-4 py-3 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-white text-sm font-semibold transition shadow-lg shadow-emerald-600/15 cursor-pointer"
                    >
                      <FileText className="w-4 h-4" /> {project.reportLabel}
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center flex-1 gap-2 px-4 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition shadow-lg shadow-indigo-600/20 cursor-pointer"
                    >
                      <Play className="w-4 h-4" /> {project.demoLabel || "Démo Live"}
                    </a>
                  )}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center flex-1 gap-2 px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-sm font-semibold transition cursor-pointer"
                  >
                    <Github className="w-4 h-4" /> Code source <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* SKILLS, SOFT SKILLS & LANGUAGES SECTION */}
      <section id="competences" className="max-w-6xl mx-auto px-6 py-20 border-t border-slate-800/80">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
        >
          <h2 className="text-3xl font-bold text-white mb-2">Compétences Techniques, Soft Skills & Langues</h2>
          <p className="text-slate-400 mb-12">Technologies, coordination et ouverture linguistique.</p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10"
        >
          {skillCategories.map((cat, idx) => (
            <motion.div
              key={idx}
              variants={fadeUp}
              whileHover={{ scale: 1.02 }}
              className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-slate-700 transition"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                  {cat.icon}
                </div>
                <h3 className="text-lg font-bold text-white">{cat.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-3 py-1.5 rounded-lg text-sm bg-slate-950 text-slate-300 border border-slate-800/90"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* SOFT SKILLS & LANGUES */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={fadeUp}
            className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                <Users className="w-5 h-5 text-purple-400" />
              </div>
              <h3 className="text-lg font-bold text-white">Qualités Humaines & Leadership</h3>
            </div>
            <div className="space-y-4">
              {softSkills.map((item, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80">
                  <h4 className="text-sm font-semibold text-indigo-300 mb-1">{item.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={fadeUp}
            className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                <Globe className="w-5 h-5 text-cyan-400" />
              </div>
              <h3 className="text-lg font-bold text-white">Langues</h3>
            </div>
            <div className="space-y-5">
              {languages.map((lang, idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="font-semibold text-slate-200">{lang.name}</span>
                    <span className="text-xs text-slate-400">{lang.level}</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-950 overflow-hidden border border-slate-800">
                    <div className={`h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 ${lang.percent}`} />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* EDUCATION / PARCOURS SECTION */}
      <section id="parcours" className="max-w-6xl mx-auto px-6 py-20 border-t border-slate-800/80">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
        >
          <h2 className="text-3xl font-bold text-white mb-2">Formation Académique</h2>
          <p className="text-slate-400 mb-12">Un parcours progressif alliant pratique Full-Stack, génie logiciel et intelligence artificielle.</p>
        </motion.div>

        <div className="relative border-l border-slate-800 ml-3 space-y-8">
          {education.map((edu, idx) => (
            <motion.div
              key={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              className="relative pl-8"
            >
              <span className="absolute -left-2 top-1.5 w-4 h-4 rounded-full bg-indigo-500 border-4 border-slate-950" />
              <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800">
                <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-2">
                  {edu.period}
                </span>
                <h3 className="text-xl font-bold text-white mb-1">{edu.degree}</h3>
                <p className="text-sm font-medium text-cyan-400 mb-2">{edu.school}</p>
                <p className="text-sm text-slate-400 leading-relaxed">{edu.details}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="max-w-6xl mx-auto px-6 py-20 border-t border-slate-800/80">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
          >
            <h2 className="text-3xl font-bold text-white mb-4">Travaillons Ensemble</h2>
            <p className="text-slate-400 leading-relaxed mb-8">
              À la recherche d'un <strong className="text-slate-200">stage pré-embauche (6 mois)</strong> ou d'un <strong className="text-slate-200">premier emploi à temps plein</strong> en développement Full-Stack. N'hésitez pas à me contacter directement via ce formulaire ou sur LinkedIn.
            </p>

            <div className="space-y-4">
              <a
                href={`mailto:${MY_EMAIL}`}
                className="flex items-center gap-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-indigo-500/50 transition"
              >
                <div className="p-3 rounded-lg bg-indigo-500/10 text-indigo-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400">Email</p>
                  <p className="text-sm font-semibold text-white">{MY_EMAIL}</p>
                </div>
              </a>

              <a
                href={MY_LINKEDIN}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-cyan-500/50 transition"
              >
                <div className="p-3 rounded-lg bg-cyan-500/10 text-cyan-400">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400">LinkedIn</p>
                  <p className="text-sm font-semibold text-white">Siham Goumbark</p>
                </div>
              </a>
            </div>
          </motion.div>

          <motion.form
            ref={formRef}
            onSubmit={sendEmail}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="p-7 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-5"
          >
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Nom complet
              </label>
              <input
                type="text"
                name="user_name"
                required
                placeholder="Votre nom"
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Adresse Email
              </label>
              <input
                type="email"
                name="user_email"
                required
                placeholder="votre@email.com"
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Message
              </label>
              <textarea
                name="message"
                rows="4"
                required
                placeholder="Bonjour Siham, nous souhaitons échanger au sujet d'une opportunité..."
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500 transition resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-semibold transition cursor-pointer"
            >
              <Send className="w-4 h-4" />
              {status === "sending" ? "Envoi en cours..." : "Envoyer le message"}
            </button>

            {status === "success" && (
              <p className="text-sm text-emerald-400 text-center">
                Message envoyé avec succès ! Je vous répondrai dans les plus brefs délais.
              </p>
            )}
            {status === "error" && (
              <p className="text-sm text-rose-400 text-center">
                Une erreur est survenue. Vous pouvez me contacter directement à {MY_EMAIL}.
              </p>
            )}
          </motion.form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-800/80 py-8 text-center text-xs text-slate-500">
        <p>© {new Date().getFullYear()} Siham Goumbark — Développeuse Full-Stack. Tous droits réservés.</p>
      </footer>

      {/* LIGHTBOX MODAL */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-800">
                <span className="text-sm font-semibold text-white">
                  {lightbox.title} ({lightbox.index + 1} / {lightbox.images.length})
                </span>
                <button
                  type="button"
                  onClick={closeLightbox}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="relative bg-slate-950 flex items-center justify-center max-h-[78vh] overflow-hidden">
                <img
                  src={lightbox.images[lightbox.index]}
                  alt={`${lightbox.title} - Vue agrandie`}
                  className="max-h-[78vh] w-auto object-contain"
                />

                {lightbox.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={prevLightbox}
                      className="absolute left-3 p-2.5 rounded-full bg-slate-900/80 hover:bg-indigo-600 text-white border border-slate-700 cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={nextLightbox}
                      className="absolute right-3 p-2.5 rounded-full bg-slate-900/80 hover:bg-indigo-600 text-white border border-slate-700 cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}