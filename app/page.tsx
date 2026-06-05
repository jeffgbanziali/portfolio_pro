"use client";

import {
  useState,
  useEffect,
  useCallback,
  useRef,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  Languages,
  ExternalLink,
  X,
  Globe,
  Cpu,
  Database,
  Cloud,
  Code2,
  Menu,
  ChevronRight,
  Briefcase,
  GraduationCap,
  Sparkles,
  Phone,
  Braces,
  Server,
  Brain,
  BarChart3,
  HardDrive,
} from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────────────

interface PersonalInfo {
  readonly fullName: string;
  readonly title: string;
  readonly tagline: string;
  readonly email: string;
  readonly phone: string;
  readonly location: string;
  readonly languages: readonly string[];
  readonly github: string;
  readonly linkedin: string;
  readonly cvUrl: string;
  readonly profileImage: string;
}

type ProjectKind = "academic" | "personal" | "professional";

interface ProjectRepository {
  readonly label: string;
  readonly url: string;
}

interface Project {
  readonly id: string;
  readonly kind: ProjectKind;
  readonly title: string;
  readonly shortDesc: string;
  readonly longDesc: string;
  readonly techs: readonly string[];
  readonly repositories: readonly ProjectRepository[];
  readonly video: string;
  readonly demo: string;
  readonly role: string;
  readonly impact: string;
}

const PROJECT_KIND_LABELS: Record<ProjectKind, string> = {
  academic: "Projet académique",
  personal: "Projet personnel",
  professional: "Projet professionnel",
};

function projectKindBadgeClass(kind: ProjectKind): string {
  switch (kind) {
    case "academic":
      return "border border-blue-500/30 bg-blue-500/10 text-blue-300";
    case "personal":
      return "border border-violet-500/30 bg-violet-500/10 text-violet-300";
    case "professional":
      return "border border-emerald-500/30 bg-emerald-500/10 text-emerald-300";
  }
}

interface Experience {
  readonly id: string;
  readonly company: string;
  readonly role: string;
  readonly period: string;
  readonly description: string;
}

interface Formation {
  readonly id: string;
  readonly school: string;
  readonly degree: string;
  readonly period: string;
  readonly description: string;
}

type SkillIconKey =
  | "languages"
  | "dataEngineering"
  | "dataScience"
  | "backend"
  | "databases"
  | "bi"
  | "cloud"
  | "webMobile";

interface SkillCategory {
  readonly id: string;
  readonly name: string;
  readonly icon: SkillIconKey;
  readonly skills: readonly string[];
}

interface NavSection {
  readonly id: string;
  readonly label: string;
}

// ─── Data ────────────────────────────────────────────────────────────────────

const PERSONAL_INFO: PersonalInfo = {
  fullName: "Jeff Gbanziali",
  title: "Étudiant — Mastère Data Engineering & IA",
  tagline:
    "Ingénieur en formation. Fasciné par comment transformer des données en intelligence, et comment les applications peuvent créer de l'impact. Je explore : architecture data, machine learning, IA générative. En quête de projets qui ont du sens.",
  email: "gbazialij@gmail.com",
  phone: "07 59 49 86 85",
  location: "Longjumeau (91160), FR",
  languages: ["Français (langue maternelle)", "Anglais (niveau B1)"],
  github: "https://github.com/jeffgbanziali",
  linkedin: "https://www.linkedin.com/in/jeff-gbanziali",
  cvUrl: "/cv_jeff_gbanziali.pdf",
  profileImage: "/profil.JPEG",
};

const NAV_SECTIONS: readonly NavSection[] = [
  { id: "hero", label: "Accueil" },
  { id: "about", label: "À propos" },
  { id: "skills", label: "Compétences" },
  { id: "projects", label: "Projets" },
] as const;

const GH = "https://github.com/jeffgbanziali" as const;

const PROJECTS: readonly Project[] = [
  {
    id: "kafka-pipeline",
    kind: "academic",
    title: "Pipeline Kafka — Data Lake & Data Warehouse",
    shortDesc:
      "Chaîne complète Confluent Kafka → Data Lake JSONL → entrepôt SQLite avec orchestration ETL automatisée.",
    longDesc:
      "Projet EFREI — simuler une chaîne data industrielle de bout en bout.\n\nLes flux transactionnels entrent via Confluent Kafka (11 topics). Un consumer Python alimente un Data Lake JSONL organisé par topic et par date, puis un entrepôt SQLite pour l'analytique. Un scheduler relance l'ETL toutes les 10 minutes : chargement, purge des fichiers de plus de 7 jours, gestion des permissions.\n\nLivrables : pipeline reproductible, requêtes SQL d'analyse et rapport technique (PDF).",
    techs: [
      "Apache Kafka",
      "Confluent",
      "Python",
      "Pandas",
      "SQLite",
      "Docker",
      "ETL",
    ],
    repositories: [
      { label: "Code source", url: `${GH}/kafka_project_pipeline` },
    ],
    video: "#",
    demo: "#",
    role: "Data Engineer — pipeline end-to-end, consumers, Data Lake, warehouse et scheduler.",
    impact:
      "11 topics Kafka orchestrés avec cycle ETL toutes les 10 minutes et analyses SQL opérationnelles sur le warehouse.",
  },
  {
    id: "stylemate",
    kind: "personal",
    title: "StyleMate — Assistant vestimentaire IA",
    shortDesc:
      "App mobile de mode avec assistant IA : tenues sur-mesure selon météo, style et dressing virtuel.",
    longDesc:
      "StyleMate, c'est l'idée simple de s'habiller avec confiance chaque matin. L'app mobile (React Native / Expo) guide l'utilisateur de l'inscription à l'accueil : auth multi-étapes, photo de profil, préférences de style.\n\nL'assistant StyleMate AI propose des outfits complets (haut, bas, chaussures, accessoires) en croisant couleurs favorites, météo locale, saison et contexte (casual, business, événement). Le dressing virtuel permet d'importer ses vêtements, de les classer par catégories et de générer des tenues cohérentes.\n\nCôté technique, trois dépôts : mobile TypeScript (React Navigation, composants réutilisables StepIndicator, CustomModal), API Node.js / Express / MongoDB (JWT, données chiffrées) et service IA (OpenAI / TensorFlow, embeddings CLIP). Roadmap : notifications push, partage social des looks, StyleMate AI 2.0.",
    techs: [
      "React Native",
      "Expo",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "OpenAI",
      "TensorFlow",
      "CLIP",
      "JWT",
    ],
    repositories: [
      { label: "Mobile", url: `${GH}/StyleMate` },
      { label: "Backend API", url: `${GH}/stylemate-backend` },
      { label: "Moteur IA", url: `${GH}/stylemate-ai` },
    ],
    video: "#",
    demo: "#",
    role: "Créateur & développeur full-stack — UX mobile, API sécurisée, moteur de recommandation IA et architecture multi-repos.",
    impact:
      "Parcours inscription → onboarding → recommandations opérationnel ; v1 auth & photo livrées, assistant IA et dressing en cours (roadmap v1.2–v2.0).",
  },
  {
    id: "bank-churn",
    kind: "academic",
    title: "Bank Churn Prediction",
    shortDesc:
      "Prédiction du churn bancaire (10k clients) — Random Forest, XGBoost, K-Means et API FastAPI.",
    longDesc:
      "Contexte : une banque veut anticiper le départ de ses clients avant qu'il soit trop tard — rétention ciblée plutôt que campagnes massives.\n\nSur 10 127 clients (16 % de churn), j'ai enchaîné EDA, feature engineering, Random Forest vs XGBoost, puis segmentation K-Means / DBSCAN pour des profils à risque. Le modèle privilégie le rappel : mieux vaut alerter un client fidèle qu'en rater un qui part.\n\nLe tout est exposé via une API FastAPI dockerisée, prête à être branchée à un outil métier.",
    techs: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "XGBoost",
      "KMeans",
      "FastAPI",
      "Docker",
      "Jupyter",
    ],
    repositories: [
      { label: "Code source", url: `${GH}/datascience_project` },
    ],
    video: "#",
    demo: "#",
    role: "Data Scientist — EDA, modélisation supervisée/non supervisée, API et Docker.",
    impact:
      "92 % des clients à risque identifiés avant départ ; segmentation K-Means pour ciblage des offres de rétention.",
  },
  {
    id: "nyc-taxi-lakehouse",
    kind: "academic",
    title: "NYC Taxi — Lakehouse Medallion",
    shortDesc:
      "Data Lakehouse Bronze/Silver/Gold : Spark, HDFS, API REST JWT et dashboard Streamlit.",
    longDesc:
      "Projet Big Data EFREI — prédire la demande de taxis NYC avec une vraie architecture lakehouse.\n\nPipeline Medallion : Bronze (ingestion Parquet massif), Silver (nettoyage, jointures), Gold (DataMarts KPI). Apache Spark sur cluster Docker, stockage HDFS, enrichissement météo externe.\n\nLes résultats sont exposés via API REST JWT et un dashboard Streamlit pour explorer les tendances — proche de ce qu'on voit en équipe data en entreprise.",
    techs: [
      "Apache Spark",
      "HDFS",
      "Hive",
      "Docker",
      "Python",
      "Streamlit",
      "JWT",
      "MySQL",
    ],
    repositories: [
      { label: "Code source", url: `${GH}/new_york_taxi_track` },
    ],
    video: "#",
    demo: "#",
    role: "Data Engineer — pipelines Medallion, Spark, API et visualisation Streamlit.",
    impact:
      "Plateforme Big Data bout en bout : ingestion massive, KPI exposés via API et pilotage décisionnel interactif.",
  },
  {
    id: "delivery-nosql",
    kind: "academic",
    title: "Delivery Management — Redis & MongoDB",
    shortDesc:
      "Système de livraison temps réel Redis + historique MongoDB, géolocalisation et sync.",
    longDesc:
      "Cas d'usage : orchestrer des livraisons comme une vraie plateforme logistique. Redis gère le temps réel (livreurs, commandes, affectation atomique, dashboard live) ; MongoDB conserve l'historique pour les stats (régions, top livreurs, index).\n\nModules avancés : livreurs multi-régions, cache TTL, géolocalisation Redis (livreurs proches, affectation optimale) et sync Redis → MongoDB. Projet 100 % Python, dockerisé.",
    techs: ["Redis", "MongoDB", "Python", "Docker", "Géo-spatial"],
    repositories: [
      { label: "Code source", url: `${GH}/delivery_management_nosql` },
    ],
    video: "#",
    demo: "#",
    role: "Développeur data — modélisation NoSQL, scripts Redis/MongoDB et orchestration Docker.",
    impact:
      "Couverture complète temps réel + analytique : affectation, historique livreur et livreurs proches par GPS.",
  },
  {
    id: "event-api",
    kind: "academic",
    title: "Event API Management",
    shortDesc:
      "API REST sociale : groupes, événements, fils, albums, sondages, billetterie et covoiturage.",
    longDesc:
      "API REST « réseau social » complète : créer des groupes (public, privé, secret), organiser des événements, animer des fils de discussion, partager des albums photo, lancer des sondages, gérer billetterie, listes de courses et covoiturage.\n\nArchitecture propre en couches (Routes → Contrôleurs → Use-cases → Repositories), validation Joi, auth JWT et persistance MongoDB/Mongoose. Bon terrain pour tester la conception d'API métier riches sans front.",
    techs: [
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Joi",
    ],
    repositories: [
      { label: "Code source", url: `${GH}/event_api_management` },
    ],
    video: "#",
    demo: "#",
    role: "Développeur backend — conception API REST, auth JWT et modèle de données MongoDB.",
    impact:
      "API modulaire couvrant l'écosystème événementiel social avec validation stricte et découplage en couches.",
  },
  {
    id: "royal-assurance",
    kind: "academic",
    title: "Royal Assurance — Application Web",
    shortDesc:
      "Application d'assurance full-stack : front React et API backend dédiée.",
    longDesc:
      "Application assurance découpée en deux repos : un front React pour les parcours utilisateur (souscription, consultation, navigation métier) et une API backend dédiée à la logique et aux données.\n\nL'objectif pédagogique : appliquer une vraie séparation front / back, faciliter les évolutions indépendantes et sécuriser les échanges via REST.",
    techs: ["React", "Node.js", "REST API", "JavaScript", "Git"],
    repositories: [
      { label: "Front-end", url: `${GH}/royal_assurance_front` },
      { label: "API Backend", url: `${GH}/royal_assurance_api` },
    ],
    video: "#",
    demo: "#",
    role: "Développeur full-stack — UI React et API backend assurance.",
    impact:
      "Architecture front/API découplée pour évolutions indépendantes des parcours utilisateur et des services.",
  },
  {
    id: "fidji-store",
    kind: "professional",
    title: "Fidji Store — E-commerce Mobile",
    shortDesc:
      "Application React Native e-commerce : catalogue, panier, Redux et synchro WooCommerce.",
    longDesc:
      "Application mobile e-commerce livrée en alternance chez FIDJI Paris : catalogue, panier, tunnel de commande, état global Redux et navigation fluide en React Native.\n\nLes produits et comptes clients sont synchronisés avec le site WooCommerce via REST API — les données restent alignées entre web et mobile. Le dépôt GitHub documente le code mobile ; le contexte mission (besoins, reporting, équipe) est dans la section Expériences professionnelles.",
    techs: [
      "React Native",
      "Redux",
      "JavaScript",
      "WooCommerce API",
      "Node.js",
      "MongoDB",
      "Git",
    ],
    repositories: [{ label: "Mobile", url: `${GH}/Fidji-store` }],
    video: "#",
    demo: "#",
    role: "Développeur Full-Stack — conception et développement de l'app mobile e-commerce.",
    impact:
      "Synchronisation temps réel site ↔ application et parcours d'achat mobile opérationnel.",
  },
  {
    id: "flajoo",
    kind: "personal",
    title: "Flajoo — Réseau social mobile",
    shortDesc:
      "Réseau social moderne : stories, chat temps réel, Spotify, assistant IA et mode hors-ligne.",
    longDesc:
      "Flajoo, c'est un réseau social pensé pour partager photos, vidéos et textes avec sa communauté — avec une vraie identité : musique via Spotify, assistant virtuel qui apprend vos goûts, et une expérience fluide même quand la connexion faiblit.\n\nCôté produit : publications enrichies (filtres, musique, effets), stories et réels interactifs, messagerie instantanée (images, vidéos, docs, vocaux), recommandations de contenu, notifications push Firebase, auth JWT renforcée. Le stockage local (SQLite) garde médias et conversations sur l'appareil pour limiter la latence.\n\nCôté technique : app React Native + Redux ; backend MongoDB / Node.js (dépôt MyAppServer) avec Socket.io pour le temps réel ; intégration Spotify API ; Stripe prévu pour abonnements premium. Deux dépôts — mobile et serveur — pour itérer vite sur chaque brique.",
    techs: [
      "React Native",
      "Redux",
      "Node.js",
      "MongoDB",
      "Socket.io",
      "SQLite",
      "Spotify API",
      "Firebase",
      "JWT",
      "Stripe",
    ],
    repositories: [
      { label: "Mobile", url: `${GH}/FlajooApp` },
      { label: "Serveur API", url: `${GH}/MyAppServer` },
    ],
    video: "#",
    demo: "#",
    role: "Créateur & développeur full-stack — app mobile, API temps réel (MyAppServer), intégrations Spotify/Firebase et stockage local.",
    impact:
      "Expérience sociale complète (feed, stories, chat) avec perf hors-ligne et socle prêt pour monétisation Stripe.",
  },
] as const;

const EXPERIENCES: readonly Experience[] = [
  {
    id: "exp-1",
    company: "FIDJI Paris",
    role: "Développeur Full-Stack — Stage alterné",
    period: "Janv. 2024 — Juin 2024",
    description:
      "En entreprise : développement et déploiement d'une application mobile e-commerce React Native, intégration WooCommerce REST API, synchronisation temps réel site web ↔ app, analyse des besoins, cahier des charges et reporting technique. Code source : voir le projet Fidji Store. Stack : React Native, Node.js, Express, MongoDB, Redux, Figma, Git.",
  },
  {
    id: "exp-2",
    company: "Les Shibas",
    role: "Web Designer — Stage",
    period: "Janv. 2022 — Mars 2022",
    description:
      "En entreprise : refonte et maintenance du site WordPress/WooCommerce, optimisation de la base MySQL, intégration de contenus, amélioration UX et analyses de risques / contrôles de sécurité web. Stack : WordPress, WooCommerce, PHP, MySQL, HTML5, CSS3, JavaScript, Git.",
  },
] as const;

const FORMATIONS: readonly Formation[] = [
  {
    id: "form-1",
    school: "EFREI Paris — Villejuif",
    degree: "Mastère Data Engineering & Intelligence Artificielle",
    period: "Sept. 2025 — Août 2027",
    description:
      "Data intégration / Data warehouse, Machine Learning / Deep Learning, IA générative, Power BI, cloud computing. Rythme alternance : 2 semaines entreprise / 1 semaine formation.",
  },
  {
    id: "form-2",
    school: "EFREI Paris — Villejuif",
    degree: "Bachelor Ingénierie et Numérique",
    period: "Sept. 2021 — Août 2024",
    description:
      "Informatique, SI et développement web/mobile. Applications sécurisées en couches, sciences appliquées. Stack : HTML, CSS, JS, React, Node.js, PHP, Python, MySQL/MongoDB.",
  },
] as const;

const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    id: "languages",
    name: "Langages de programmation",
    icon: "languages",
    skills: ["Python", "SQL", "Java", "JavaScript", "C#"],
  },
  {
    id: "data-engineering",
    name: "Data Engineering",
    icon: "dataEngineering",
    skills: [
      "Apache Kafka",
      "Apache Spark",
      "Airflow",
      "ETL",
      "Data Lake",
      "Data Warehouse",
    ],
  },
  {
    id: "data-science",
    name: "Data Science & IA",
    icon: "dataScience",
    skills: [
      "Pandas",
      "Scikit-learn",
      "TensorFlow",
      "PyTorch",
      "NLP",
      "Machine Learning",
      "IA générative",
    ],
  },
  {
    id: "backend",
    name: "Backend & APIs",
    icon: "backend",
    skills: ["Node.js", "Express", "FastAPI", "Flask", "REST API"],
  },
  {
    id: "databases",
    name: "Bases de données",
    icon: "databases",
    skills: ["MongoDB", "PostgreSQL", "MySQL", "SQLite", "Redis"],
  },
  {
    id: "bi",
    name: "BI & Visualisation",
    icon: "bi",
    skills: ["Power BI", "Tableau"],
  },
  {
    id: "cloud",
    name: "Cloud & DevOps",
    icon: "cloud",
    skills: ["AWS", "GCP", "Azure", "Docker", "Kubernetes", "Git"],
  },
  {
    id: "web-mobile",
    name: "Développement Web & Mobile",
    icon: "webMobile",
    skills: ["React", "React Native", "Next.js", "Swift"],
  },
] as const;

// ─── Helpers ─────────────────────────────────────────────────────────────────

const SKILL_ICONS: Record<SkillIconKey, typeof Database> = {
  languages: Braces,
  dataEngineering: Database,
  dataScience: Brain,
  backend: Server,
  databases: HardDrive,
  bi: BarChart3,
  cloud: Cloud,
  webMobile: Code2,
};

function getSkillIcon(icon: SkillCategory["icon"]) {
  return SKILL_ICONS[icon];
}

const EXTERNAL_LINK_PROPS = {
  target: "_blank",
  rel: "noopener noreferrer",
} as const;

// ─── Avatar ──────────────────────────────────────────────────────────────────

interface AvatarPlaceholderProps {
  readonly src?: string;
  readonly alt?: string;
  readonly initials?: string;
}

function AvatarPlaceholder({
  src,
  alt = "Photo de profil",
  initials = "JG",
}: AvatarPlaceholderProps) {
  if (src) {
    return (
      <div className="relative h-72 w-72 overflow-hidden rounded-full border-2 border-slate-700 shadow-[0_0_60px_-10px_rgba(139,92,246,0.5)] sm:h-80 sm:w-80 lg:h-96 lg:w-96">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className="relative flex h-72 w-72 items-center justify-center rounded-full border border-slate-700 bg-gradient-to-br from-blue-500/20 via-slate-900 to-violet-500/20 shadow-[0_0_60px_-10px_rgba(59,130,246,0.4)] sm:h-80 sm:w-80 lg:h-96 lg:w-96"
      aria-hidden={false}
    >
      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-500/30 to-violet-500/30 blur-2xl" />
      <span className="relative text-6xl font-bold tracking-tight text-transparent bg-gradient-to-br from-blue-400 to-violet-400 bg-clip-text sm:text-7xl lg:text-8xl">
        {initials}
      </span>
    </div>
  );
}

// ─── Navbar ──────────────────────────────────────────────────────────────────

interface NavbarProps {
  readonly activeSection: string;
  readonly mobileOpen: boolean;
  readonly onToggleMobile: () => void;
  readonly onCloseMobile: () => void;
  readonly onNavigate: (sectionId: string) => void;
}

function Navbar({
  activeSection,
  mobileOpen,
  onToggleMobile,
  onCloseMobile,
  onNavigate,
}: NavbarProps) {
  const handleNavClick = (
    e: MouseEvent<HTMLAnchorElement>,
    sectionId: string,
  ) => {
    e.preventDefault();
    onNavigate(sectionId);
    onCloseMobile();
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
        aria-label="Navigation principale"
      >
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, "hero")}
          className="text-lg font-bold tracking-tight"
        >
          <span className="bg-gradient-to-r from-blue-500 to-violet-500 bg-clip-text text-transparent">
            JG
          </span>
          <span className="text-slate-400">.</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_SECTIONS.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  onClick={(e) => handleNavClick(e, section.id)}
                  className={`relative rounded-lg px-4 py-2 text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? "text-white"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {section.label}
                  {isActive && (
                    <span className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-blue-500 to-violet-500" />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <a
          href={`mailto:${PERSONAL_INFO.email}`}
          className="hidden rounded-lg bg-gradient-to-r from-blue-500 to-violet-500 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:scale-105 hover:shadow-blue-500/40 md:inline-flex"
        >
          Me contacter
        </a>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg border border-slate-800 p-2 text-slate-300 transition-colors hover:border-slate-700 hover:bg-slate-900 md:hidden"
          onClick={onToggleMobile}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {mobileOpen && (
        <div
          id="mobile-menu"
          className="border-t border-slate-800 bg-slate-950/95 backdrop-blur-md md:hidden"
        >
          <ul className="flex flex-col gap-1 px-4 py-4">
            {NAV_SECTIONS.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  onClick={(e) => handleNavClick(e, section.id)}
                  className={`block rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                    activeSection === section.id
                      ? "bg-slate-800 text-white"
                      : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"
                  }`}
                >
                  {section.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="block rounded-lg bg-gradient-to-r from-blue-500 to-violet-500 px-4 py-3 text-center text-sm font-medium text-white"
              >
                Me contacter
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

// ─── Hero ────────────────────────────────────────────────────────────────────

interface HeroProps {
  readonly onScrollToProjects: () => void;
  readonly avatarSrc?: string;
}

function Hero({ onScrollToProjects, avatarSrc }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative overflow-hidden px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32"
      aria-labelledby="hero-heading"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-1/4 top-0 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute -right-1/4 bottom-0 h-96 w-96 rounded-full bg-violet-500/10 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="order-2 lg:order-1">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/50 px-4 py-1.5 text-sm text-slate-400 backdrop-blur-sm">
            <Sparkles className="h-4 w-4 text-violet-400" aria-hidden />
            Alternance — rentrée sept. 2026
          </p>

          <h1
            id="hero-heading"
            className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
          >
            <span className="block text-slate-100">Bonjour, je suis</span>
            <span className="mt-1 block bg-gradient-to-r from-blue-400 via-blue-500 to-violet-500 bg-clip-text text-transparent">
              {PERSONAL_INFO.fullName}
            </span>
          </h1>

          <p className="mt-2 text-xl font-medium text-slate-300 sm:text-2xl">
            {PERSONAL_INFO.title}
          </p>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {PERSONAL_INFO.tagline}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={onScrollToProjects}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all duration-300 hover:scale-[1.02] hover:shadow-blue-500/40"
            >
              Voir mes projets
              <ChevronRight className="h-4 w-4" aria-hidden />
            </button>
            <a
              href={PERSONAL_INFO.cvUrl}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/50 px-6 py-3 text-sm font-semibold text-slate-200 backdrop-blur-sm transition-all duration-300 hover:border-slate-600 hover:bg-slate-800/50 hover:scale-[1.02]"
              {...EXTERNAL_LINK_PROPS}
            >
              Télécharger le CV
              <ExternalLink className="h-4 w-4" aria-hidden />
            </a>
          </div>

          <div className="mt-10 flex items-center gap-4">
            <span className="text-sm text-slate-500">Réseaux</span>
            <div className="flex gap-3">
              <a
                href={PERSONAL_INFO.github}
                className="rounded-lg border border-slate-800 p-2.5 text-slate-400 transition-all duration-300 hover:border-blue-500/50 hover:text-blue-400 hover:shadow-[0_0_20px_-5px_rgba(59,130,246,0.5)]"
                aria-label="GitHub"
                {...EXTERNAL_LINK_PROPS}
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                className="rounded-lg border border-slate-800 p-2.5 text-slate-400 transition-all duration-300 hover:border-blue-500/50 hover:text-blue-400 hover:shadow-[0_0_20px_-5px_rgba(59,130,246,0.5)]"
                aria-label="LinkedIn"
                {...EXTERNAL_LINK_PROPS}
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="rounded-lg border border-slate-800 p-2.5 text-slate-400 transition-all duration-300 hover:border-violet-500/50 hover:text-violet-400 hover:shadow-[0_0_20px_-5px_rgba(139,92,246,0.5)]"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="order-1 flex justify-center lg:order-2">
          <AvatarPlaceholder
            src={avatarSrc}
            alt={`Photo de ${PERSONAL_INFO.fullName}`}
            initials="JG"
          />
        </div>
      </div>
    </section>
  );
}

// ─── About ───────────────────────────────────────────────────────────────────

function AboutCredentials() {
  return (
    <section
      id="about"
      className="border-t border-slate-800 px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="about-heading"
          className="text-3xl font-bold tracking-tight sm:text-4xl"
        >
          <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
            À propos
          </span>
          <span className="text-slate-100"> & parcours</span>
        </h2>

        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-base leading-relaxed text-slate-400">
              Je m&apos;appelle{" "}
              <strong className="text-slate-200">Jeff</strong>, j&apos;habite
              à Longjumeau et je suis{" "}
              <strong className="text-slate-200">
                étudiant en Mastère Data Engineering &amp; IA
              </strong>{" "}
              à l&apos;EFREI Paris. Mes cours m&apos;ont fait toucher au data
              engineering, à la data science, la data visualisation, la gestion d'une base de données, l et au développement web &amp;
              mobile — j&apos;approfondis surtout en faisant des projets.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              J&apos;ai eu à faire des{" "}
              <strong className="text-slate-200">stages</strong> chez FIDJI
              Paris  et Les Shibas. À côté des TP d'applications des mes cours et des projets académiques, je travaille sur{" "}
              <strong className="text-slate-200">Flajoo</strong> et{" "}
              <strong className="text-slate-200">StyleMate</strong>, deux apps
              perso pour progresser sur la data engineering, le mobile, le temps réel et l&apos;IA.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              Mon objectif maintenant : une{" "}
              <strong className="text-slate-200">
                opportunité dans une boîte renommée 
              </strong>{" "}
              à partir de septembre 2026, pour continuer à apprendre en conditions
              réelles et construire mon projet professionel.
            </p>
            <p className="mt-4 text-sm text-slate-500">
              Ci-dessous :{" "}
              <strong className="text-slate-400">
                expériences pro
              </strong>{" "}
              et{" "}
              <strong className="text-slate-400">projets réalisés</strong> sont
              deux sections distinctes.
            </p>

            <h3 className="mt-10 flex items-center gap-2 text-lg font-semibold text-slate-200">
              <Briefcase className="h-5 w-5 text-blue-400" aria-hidden />
              Expériences professionnelles
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Stages et missions en entreprise — hors projets académiques et
              personnels.
            </p>
            <ul className="mt-4 space-y-6">
              {EXPERIENCES.map((exp) => (
                <li
                  key={exp.id}
                  className="rounded-xl border border-slate-800 bg-slate-900/30 p-5 transition-all duration-300 hover:border-slate-700"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-semibold text-slate-100">
                      {exp.role}
                    </h4>
                    <span className="text-sm text-slate-500">{exp.period}</span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-blue-400">
                    {exp.company}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {exp.description}
                  </p>
                </li>
              ))}
            </ul>

            <h3 className="mt-10 flex items-center gap-2 text-lg font-semibold text-slate-200">
              <GraduationCap className="h-5 w-5 text-violet-400" aria-hidden />
              Formation
            </h3>
            <ul className="mt-4 space-y-6">
              {FORMATIONS.map((form) => (
                <li
                  key={form.id}
                  className="rounded-xl border border-slate-800 bg-slate-900/30 p-5 transition-all duration-300 hover:border-slate-700"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-semibold text-slate-100">
                      {form.degree}
                    </h4>
                    <span className="text-sm text-slate-500">
                      {form.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-violet-400">
                    {form.school}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {form.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <aside className="space-y-6">
            <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 backdrop-blur-sm">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                Informations
              </h3>
              <dl className="mt-4 space-y-4">
                <div className="flex gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-blue-400"
                    aria-hidden
                  />
                  <div>
                    <dt className="text-sm font-medium text-slate-300">
                      Localisation
                    </dt>
                    <dd className="text-sm text-slate-400">
                      {PERSONAL_INFO.location}
                    </dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Languages
                    className="mt-0.5 h-5 w-5 shrink-0 text-violet-400"
                    aria-hidden
                  />
                  <div>
                    <dt className="text-sm font-medium text-slate-300">
                      Langues
                    </dt>
                    <dd className="text-sm text-slate-400">
                      <ul className="mt-1 space-y-1">
                        {PERSONAL_INFO.languages.map((lang) => (
                          <li key={lang}>{lang}</li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Mail
                    className="mt-0.5 h-5 w-5 shrink-0 text-blue-400"
                    aria-hidden
                  />
                  <div>
                    <dt className="text-sm font-medium text-slate-300">
                      Email
                    </dt>
                    <dd>
                      <a
                        href={`mailto:${PERSONAL_INFO.email}`}
                        className="text-sm text-blue-400 transition-colors hover:text-blue-300"
                      >
                        {PERSONAL_INFO.email}
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Cpu
                    className="mt-0.5 h-5 w-5 shrink-0 text-violet-400"
                    aria-hidden
                  />
                  <div>
                    <dt className="text-sm font-medium text-slate-300">
                      Focus actuel
                    </dt>
                    <dd className="text-sm text-slate-400">
                      Alternance Data — sept. 2026
                    </dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Phone
                    className="mt-0.5 h-5 w-5 shrink-0 text-violet-400"
                    aria-hidden
                  />
                  <div>
                    <dt className="text-sm font-medium text-slate-300">
                      Téléphone
                    </dt>
                    <dd className="text-sm text-slate-400">
                      {PERSONAL_INFO.phone}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="rounded-xl border border-slate-800 bg-gradient-to-br from-blue-500/10 to-violet-500/10 p-6">
              <p className="text-sm leading-relaxed text-slate-300">
                « Dress confidently every time — ou partager un moment avec sa
                commu sans que l&apos;app rame. C&apos;est ce genre de détails
                qui compte. »
              </p>
              <p className="mt-3 text-xs text-slate-500">
                — StyleMate &amp; Flajoo
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

// ─── Skills ──────────────────────────────────────────────────────────────────

function SkillsGrid() {
  return (
    <section
      id="skills"
      className="border-t border-slate-800 px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
      aria-labelledby="skills-heading"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="skills-heading"
          className="text-3xl font-bold tracking-tight sm:text-4xl"
        >
          <span className="text-slate-100">Domaines </span>
          <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
            d&apos;expertise
          </span>
        </h2>
        <p className="mt-4 max-w-2xl text-slate-400">
          Compétences alignées sur mon CV — stacks que je maîtrise, regroupées
          par domaine (formation EFREI, projets et expériences).
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = getSkillIcon(category.icon);
            return (
              <article
                key={category.id}
                className="group rounded-xl border border-slate-800 bg-slate-900/50 p-6 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:border-slate-700 hover:shadow-[0_0_30px_-5px_rgba(59,130,246,0.3)]"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-gradient-to-br from-blue-500/20 to-violet-500/20 p-2.5">
                    <Icon className="h-6 w-6 text-blue-400" aria-hidden />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-100">
                    {category.name}
                  </h3>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li key={skill}>
                      <span className="inline-block rounded-full border border-slate-700 bg-slate-800/80 px-3 py-1 text-xs font-medium text-slate-300 transition-colors group-hover:border-slate-600">
                        {skill}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── Projects ────────────────────────────────────────────────────────────────

interface ProjectsGridProps {
  readonly onSelectProject: (project: Project) => void;
}

function ProjectsGrid({ onSelectProject }: ProjectsGridProps) {
  const handleKeyDown = (
    e: KeyboardEvent<HTMLElement>,
    project: Project,
  ) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelectProject(project);
    }
  };

  return (
    <section
      id="projects"
      className="border-t border-slate-800 px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="projects-heading"
          className="text-3xl font-bold tracking-tight sm:text-4xl"
        >
          <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
            Projets réalisés
          </span>
        </h2>
        <p className="mt-4 max-w-2xl text-slate-400">
          Projets académiques, personnels et livrables professionnels (code
          open source). Le contexte mission FIDJI est aussi dans les
          expériences. Cliquez sur une carte pour le détail et les dépôts
          GitHub.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              role="button"
              tabIndex={0}
              onClick={() => onSelectProject(project)}
              onKeyDown={(e) => handleKeyDown(e, project)}
              aria-label={`Voir les détails du projet ${project.title}`}
              className="group cursor-pointer rounded-xl border border-slate-800 bg-slate-900/50 p-6 text-left outline-none backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:border-slate-700 hover:shadow-[0_0_30px_-5px_rgba(139,92,246,0.25)] focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <div className="flex h-32 items-center justify-center rounded-lg bg-gradient-to-br from-slate-800 to-slate-900">
                <Cpu
                  className="h-10 w-10 text-slate-600 transition-colors group-hover:text-blue-400"
                  aria-hidden
                />
              </div>
              <span
                className={`mt-5 inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${projectKindBadgeClass(project.kind)}`}
              >
                {PROJECT_KIND_LABELS[project.kind]}
              </span>
              <h3 className="mt-2 text-lg font-semibold text-slate-100 group-hover:text-blue-400 transition-colors">
                {project.title}
              </h3>
              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-400">
                {project.shortDesc}
              </p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {project.techs.slice(0, 4).map((tech) => (
                  <li key={tech}>
                    <span className="rounded-full bg-slate-800 px-2 py-0.5 text-xs text-slate-400">
                      {tech}
                    </span>
                  </li>
                ))}
                {project.techs.length > 4 && (
                  <li>
                    <span className="rounded-full bg-slate-800 px-2 py-0.5 text-xs text-slate-500">
                      +{project.techs.length - 4}
                    </span>
                  </li>
                )}
              </ul>
              <p className="mt-4 flex items-center gap-1 text-sm font-medium text-violet-400">
                En savoir plus
                <ChevronRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden
                />
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Modal ───────────────────────────────────────────────────────────────────

interface ProjectModalProps {
  readonly project: Project | null;
  readonly onClose: () => void;
}

function ProjectModal({ project, onClose }: ProjectModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const handleBackdropClick = (e: MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={handleBackdropClick}
        aria-hidden
      />

      <div
        ref={panelRef}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-800 bg-slate-950 shadow-2xl shadow-violet-500/10 transition-all duration-300 lg:max-w-3xl"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 rounded-lg border border-slate-700 bg-slate-900 p-2 text-slate-400 transition-all hover:border-slate-600 hover:text-white focus-visible:ring-2 focus-visible:ring-blue-500"
          aria-label="Fermer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="aspect-video w-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center border-b border-slate-800">
          {project.video !== "#" ? (
            <a
              href={project.video}
              className="flex flex-col items-center gap-2 text-slate-400 transition-colors hover:text-blue-400"
              {...EXTERNAL_LINK_PROPS}
            >
              <Globe className="h-12 w-12" aria-hidden />
              <span className="text-sm">Voir la démo vidéo</span>
            </a>
          ) : (
            <div className="flex flex-col items-center gap-2 text-slate-500">
              <Cpu className="h-12 w-12" aria-hidden />
              <span className="text-sm">Aperçu du projet</span>
            </div>
          )}
        </div>

        <div className="p-6 sm:p-8">
          <span
            className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${projectKindBadgeClass(project.kind)}`}
          >
            {PROJECT_KIND_LABELS[project.kind]}
          </span>
          <h2 id="modal-title" className="mt-2 pr-10 text-2xl font-bold text-slate-100">
            {project.title}
          </h2>
          <div className="mt-4 space-y-3">
            {project.longDesc.split("\n\n").map((paragraph, index) => (
              <p
                key={`${project.id}-desc-${index}`}
                className="text-sm leading-relaxed text-slate-400"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                Rôle
              </h3>
              <p className="mt-2 text-sm text-slate-300">{project.role}</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-violet-400">
                Impact
              </h3>
              <p className="mt-2 text-sm text-slate-300">{project.impact}</p>
            </div>
          </div>

          <div className="mt-6">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Technologies
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.techs.map((tech) => (
                <li key={tech}>
                  <span className="rounded-full border border-slate-700 bg-slate-800 px-3 py-1 text-xs font-medium text-slate-300">
                    {tech}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            {project.repositories.length > 0 && (
              <>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Dépôts GitHub
                </h3>
                <div className="mt-3 flex flex-wrap gap-3">
                  {project.repositories.map((repo) => (
                    <a
                      key={repo.url}
                      href={repo.url}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200 transition-all hover:border-blue-500/50 hover:text-blue-400"
                      {...EXTERNAL_LINK_PROPS}
                    >
                      <Github className="h-4 w-4" aria-hidden />
                      {repo.label}
                    </a>
                  ))}
                </div>
              </>
            )}
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            {project.demo !== "#" && (
              <a
                href={project.demo}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-500 px-4 py-2.5 text-sm font-medium text-white transition-all hover:scale-[1.02]"
                {...EXTERNAL_LINK_PROPS}
              >
                <Globe className="h-4 w-4" aria-hidden />
                Démo live
              </a>
            )}
            {project.video !== "#" && (
              <a
                href={project.video}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-200 transition-all hover:border-violet-500/50 hover:text-violet-400"
                {...EXTERNAL_LINK_PROPS}
              >
                <ExternalLink className="h-4 w-4" aria-hidden />
                Vidéo
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Footer ──────────────────────────────────────────────────────────────────

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <p className="text-sm text-slate-500">
          © {year} {PERSONAL_INFO.fullName}. Tous droits réservés.
        </p>
        <div className="flex gap-4">
          <a
            href={PERSONAL_INFO.github}
            className="text-slate-500 transition-colors hover:text-blue-400"
            aria-label="GitHub"
            {...EXTERNAL_LINK_PROPS}
          >
            <Github className="h-5 w-5" />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            className="text-slate-500 transition-colors hover:text-blue-400"
            aria-label="LinkedIn"
            {...EXTERNAL_LINK_PROPS}
          >
            <Linkedin className="h-5 w-5" />
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="text-slate-500 transition-colors hover:text-violet-400"
            aria-label="Email"
          >
            <Mail className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("hero");

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const scrollToProjects = useCallback(() => {
    scrollToSection("projects");
  }, [scrollToSection]);

  useEffect(() => {
    const sectionIds = NAV_SECTIONS.map((s) => s.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar
        activeSection={activeSection}
        mobileOpen={mobileOpen}
        onToggleMobile={() => setMobileOpen((o) => !o)}
        onCloseMobile={() => setMobileOpen(false)}
        onNavigate={scrollToSection}
      />

      <main>
        <Hero
          onScrollToProjects={scrollToProjects}
          avatarSrc={PERSONAL_INFO.profileImage}
        />
        <AboutCredentials />
        <SkillsGrid />
        <ProjectsGrid onSelectProject={setSelectedProject} />
      </main>

      <Footer />

      <ProjectModal project={selectedProject} onClose={handleCloseModal} />
    </>
  );
}
