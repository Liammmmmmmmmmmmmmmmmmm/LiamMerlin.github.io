/*
 * ============================================================
 *  AJOUTER UN PROJET : copie un bloc { ... } dans PROJECTS.
 *  - category : "academique" | "personnel" | "professionnel"
 *  - images   : liste de chemins ou d'URL. La 1re sert de couverture.
 *  - links    : [{ label: "Code", url: "https://github.com/..." }]
 * ============================================================
 */
const PROFILE = {
  githubUrl: "https://github.com/Liammmmmmmmmmmmmmmmmmm"
};

const PROJECTS = [
  {
    title: "The Knight's Gauntlet",
    category: "personnel",
    kind: "Projet personnel · apprentissage de Godot",
    tags: ["Godot", "GDScript", "Jeu vidéo", "2D"],
    description:
      "Jeu de plateforme 2D développé avec Godot 4.5 dans le cadre de mon apprentissage du moteur et de GDScript, à partir d'un tutoriel puis avec des expérimentations personnelles. Le projet comprend notamment le déplacement et le saut du personnage, des animations, des ennemis qui patrouillent, la collecte de pièces et la gestion des dégâts.",
    images: [
      "https://raw.githubusercontent.com/Liammmmmmmmmmmmmmmmmmm/The-Knights-Gauntlet/main/assets/The%20Knight%E2%80%99s%20Gauntlet.png"
    ],
    links: [
      { label: "Code source", url: "https://github.com/Liammmmmmmmmmmmmmmmmmm/The-Knights-Gauntlet" }
    ]
  },
  {
    title: "Le Projet Particule",
    category: "academique",
    kind: "SAÉ · binôme",
    tags: ["Go"],
    description:
      "SAÉ réalisée en binôme pour clôturer l'UE centrée sur le langage Go : un générateur de particules fonctionnel, enrichi de plusieurs extensions (gravité, forme, couleur, vitesse, mode de génération, temps de vie, mise à jour dynamique des attributs).",
    images: [
      "https://cdn.prod.website-files.com/697c58a140d57bf21b380056/697e975ae5c0222ef122de1d_Capture%20d%27%C3%A9cran%202026-02-01%20005902.png",
      "https://cdn.prod.website-files.com/697c58a140d57bf21b380056/697e98a35653ed518640ff4f_Capture%20d%27%C3%A9cran%202026-02-01%20010430.png",
      "https://cdn.prod.website-files.com/697c58a140d57bf21b380056/697e95f25653ed518640c80f_Capture%20d%27%C3%A9cran%202026-02-01%20005300.png"
    ],
    links: []
  },
  {
    title: "Jeu sérieux sur le climat",
    category: "academique",
    kind: "SAÉ · groupe de 4",
    tags: ["Python"],
    description:
      "SAÉ d'économie et environnement : un jeu d'énigmes éducatif. Le joueur explore quatre salles (Nord, Sud, Est, Ouest) et répond à quatre questions dans chacune ; une question ultime se débloque au centre. Le but : sensibiliser au réchauffement climatique.",
    images: [
      "https://cdn.prod.website-files.com/697c58a140d57bf21b380056/6987ca2648aad994c3090b42_Capture%20d%27%C3%A9cran%202026-02-08%20002552.png",
      "https://cdn.prod.website-files.com/697c58a140d57bf21b380056/6990fd08c6bea4269ad8d3c6_Capture%20d%27%C3%A9cran%202026-02-14%20234722.png"
    ],
    links: []
  },
  {
    title: "Site e-commerce en HTML/CSS",
    category: "academique",
    kind: "Évaluation · binôme · 18/20",
    tags: ["HTML", "CSS", "Flexbox"],
    description:
      "Site web en HTML et CSS uniquement : page d'accueil, page de connexion (champs avec placeholders), page de panier, et une page d'accueil accessible après connexion. Mise en page en Flexbox sur toutes les pages. Note obtenue : 18/20.",
    images: [
      "https://cdn.prod.website-files.com/697c58a140d57bf21b380056/697e92583d40ae3808f8ce05_Capture%20d%27%C3%A9cran%202026-02-01%20003717.png",
      "https://cdn.prod.website-files.com/697c58a140d57bf21b380056/697e92583f3c1294528c947b_Capture%20d%27%C3%A9cran%202026-02-01%20003647.png",
      "https://cdn.prod.website-files.com/697c58a140d57bf21b380056/697e925740085f76ee9dddee_Capture%20d%27%C3%A9cran%202026-02-01%20003702.png"
    ],
    links: []
  }
];

const SKILLS = {
  "Langages": ["Python", "Kotlin", "Go", "Java", "GDScript", "SQL", "HTML / CSS", "JavaScript"],
  "Bibliothèques & frameworks": ["numpy", "pandas", "matplotlib", "React", "Node.js"],
  "Outils": ["Godot", "Git", "IntelliJ", "VS Code", "Jupyter"],
  "Méthodes": ["Méthodes agiles", "Travail en équipe"]
};

const EMPTY_MESSAGES = {
  personnel: "D'autres projets personnels sont en préparation.",
  professionnel: "Je recherche des opportunités pour découvrir le monde professionnel et mettre en pratique mes compétences.",
  academique: "Aucun projet académique pour le moment.",
  all: "Aucun projet pour le moment."
};
