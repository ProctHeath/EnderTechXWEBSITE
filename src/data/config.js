const config = {
  name: 'TechXCorp',
  tagline: 'The Future of Web Coding',
  description: "Création d'applications web, mobiles et IoT avec les technologies modernes.",
  heroSubtitle: 'Fullstack & Mobile Developer',
  heroCommand: 'git clone https://github.com/TechXCorp/EnderTechXWEBSITE.git',
  email: 'contact@techxcorp.dev',
  location: 'France',
  resumeUrl: '#',

  social: {
    github: 'https://github.com/TechXCorp',
    linkedin: 'https://www.linkedin.com/in/sa%C3%AFd-dilmi-aribi-9a7a663b6',
    twitter: 'https://twitter.com/EnderTechX',
  },

  about: {
    title: 'À Propos de Moi',
    paragraphs: [
      "Salut moi c'est Saïd, alias EnderTechX, développeur fullstack et mobile passionné par les technologies modernes. Je crée des applications web, mobiles et IoT avec un design futuriste et des performances optimales.",
      "Mon expertise couvre le développement web (React, Node.js), mobile (Flutter, SwiftUI) et les projets hardware/IoT. Je suis fasciné par les interfaces neon, le glassmorphism et les designs qui sortent de l'ordinaire.",
      "Quand je ne code pas, j'explore les nouvelles technologies, je contribue à des projets open-source ou je développe des prototypes hardware.",
      "Je suis également passionné par l'administration système et la sécurité informatique, je suis très tourné vers les systèmes réseau et la cyebersécurité. J'aime comprendre comment les systèmes fonctionnent et comment les sécuriser contre les menaces potentielles.",
      "En dehors du développement, je suis passionné par la musique électronique, le gaming et les expériences immersives. Je crois que la technologie peut transformer notre quotidien et j'aime être à l'avant-garde de cette révolution.",
    ],
  },

  skills: [
    { name: 'HTML5', level: 95, icon: 'fa-brands fa-html5', color: '#e34f26' },
    { name: 'CSS3', level: 90, icon: 'fa-brands fa-css3', color: '#1572b6' },
    { name: 'JavaScript', level: 85, icon: 'fa-brands fa-js', color: '#f7df1e' },
    { name: 'Node.js', level: 80, icon: 'fa-brands fa-node', color: '#339933' },
    { name: 'React', level: 85, icon: 'fa-brands fa-react', color: '#61dafb' },
    { name: 'Python', level: 85, icon: 'fa-brands fa-python', color: '#3776ab' },
    { name: 'Flutter', level: 82, icon: 'fa-brands fa-flutter', color: '#02569b' },
    { name: 'Dart', level: 80, icon: 'fa-brands fa-dart-lang', color: '#0175c2' },
    { name: 'Swift', level: 75, icon: 'fa-brands fa-swift', color: '#f05138' },
  ],

  features: [
    {
      icon: 'fa-solid fa-paintbrush',
      title: 'Design UI Moderne',
      desc: "Création d'interfaces responsives et esthétiques qui s'adaptent à tous les écrans.",
    },
    {
      icon: 'fa-solid fa-code',
      title: 'Code Propre',
      desc: 'Code maintenable et efficace suivant les meilleures pratiques et standards modernes.',
    },
    {
      icon: 'fa-solid fa-bolt',
      title: 'Performance',
      desc: "Temps de chargement rapides et expériences fluides grâce à un code optimisé.",
    },
    {
      icon: 'fa-solid fa-mobile-alt',
      title: 'Responsive Design',
      desc: 'Sites qui fonctionnent parfaitement sur tous les appareils, du mobile au desktop.',
    },
  ],

  projectsNote: {
    title: 'Projets réalisés en vibe coding',
    text: "L'idée, la conception et la base de chaque projet, c'est moi : le gros du travail vient de là. Ensuite, je code avec l'aide de Claude, une IA. C'est pour ça que tout est gratuit.",
  },

  projects: [
    {
      title: 'FitPlan Studio',
      desc: "Programmes d'entraînement, nutrition et progrès, avec des données 100 % locales. Une app native sur iPhone et sa jumelle sur Android, sans compte ni pub.",
      tags: ['SwiftUI', 'Flutter', 'Open Food Facts'],
      image: '/projects/fitplan.jpg',
      links: [
        { label: 'iPhone', url: 'https://github.com/TechXCorp/fitplan-studio-ios', icon: 'fa-brands fa-apple' },
        { label: 'Android', url: 'https://github.com/TechXCorp/fitplan-studio-android', icon: 'fa-brands fa-android' },
      ],
    },
    {
      title: 'FinanceFlow',
      desc: 'Gestion financière personnelle, entièrement hors ligne : graphiques, objectifs, exports PDF, CSV et Excel.',
      tags: ['React', 'TypeScript', 'Dexie.js', 'PWA'],
      image: '/projects/financeflow.svg',
      links: [],
    },
    {
      title: "Les Chroniques d'Anis",
      desc: "Un portfolio éditorial et immersif, pensé comme un journal d'exploration.",
      tags: ['React', 'Vite', 'Framer Motion'],
      image: '/projects/anis.jpg',
      links: [
        { label: 'Voir le site', url: 'https://les-chroniques-danis.techxcorp.dev/', primary: true },
        { label: 'Code', url: 'https://github.com/TechXCorp/les-chroniques-danis', icon: 'fa-brands fa-github' },
      ],
    },
    {
      title: 'PYRAGON',
      desc: "Le site officiel d'un artiste, avec tous ses liens d'écoute au même endroit.",
      tags: ['React', 'Vite', 'CSS'],
      image: '/projects/pyragon.jpg',
      links: [
        { label: 'Voir le site', url: 'https://artist.techxcorp.dev/', primary: true },
        { label: 'Code', url: 'https://github.com/TechXCorp/PYRAGON_Website', icon: 'fa-brands fa-github' },
      ],
    },
  ],
};

export default config;
