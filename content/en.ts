import type { Dictionary } from "@/content/schema";

/**
 * English content, translated from content/pt.ts (the source of truth).
 * Keep both files in sync: same items, same order.
 */
export const en: Dictionary = {
  meta: {
    title: "Gabriel Men Silva | Information Systems student",
    description:
      "Portfolio of Gabriel Men Silva, an Information Systems student at PUC-PR in Curitiba, Brazil. Projects in HTML, CSS, JavaScript, Java and Python.",
    ogImageAlt: "Gabriel Men Silva, Information Systems student at PUC-PR",
  },

  ui: {
    skipToContent: "Skip to content",
    primaryNavigation: "Main navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    languageSwitcher: "Language",
    languages: {
      pt: { short: "PT", name: "Portuguese" },
      en: { short: "EN", name: "English" },
    },
    backToTop: "Back to top",
    opensInNewTab: "(opens in a new tab)",
    downloadResume: "Download résumé",
    nav: {
      home: "Home",
      about: "About",
      skills: "Skills",
      projects: "Projects",
      journey: "Journey",
      contact: "Contact",
    },
  },

  hero: {
    role: "Information Systems student",
    eyebrow: "Gabriel Men Silva - Full Stack Developer",
    headline: "Connecting people and turning ideas into solutions.",
    primaryCta: "See projects",
    secondaryCta: "Get in touch",
    scrollCue: "Scroll to explore",
    sceneDescription:
      "Decorative animation: a purple planet Earth made of zeros and ones spins in space, with stars rushing toward the screen and lines of light linking Curitiba to cities on other continents.",
    pauseAnimation: "Pause planet animation",
    playAnimation: "Play planet animation",
  },

  about: {
    title: "About me",
    paragraphs: [
      "I'm an Information Systems student at PUC-PR focused on full stack web development with JavaScript, React, Next.js, Node.js and NestJS. From March to September 2026, I worked as an IT intern at Cohapar, the Paraná state housing company: I handled first-level support tickets on site and remotely, set up computers and printers, and managed user accounts. In my program, I received the Best Presentation award for Stage 1 with Puc Eats, a university food delivery prototype.",
    ],
    photoAlt: "Gabriel Men Silva sitting at a table, wearing a black T-shirt, surrounded by plants",
    facts: [
      { label: "Education", value: "Information Systems, PUC-PR" },
      { label: "City", value: "Curitiba, PR" },
      { label: "Languages", value: "Portuguese and English" },
    ],
    resumeCta: "Download résumé (PDF, in Portuguese)",
    linkedinCta: "Connect on LinkedIn",
    badge: {
      role: "Full Stack Developer",
      flip: "Flip badge",
      hint: "Drag to swing",
    },
  },

  technologies: {
    title: "Skills",
    groups: [
      { name: "Languages", items: ["javascript", "java", "python", "php"] },
      { name: "Databases", items: ["sql", "postgresql"] },
      { name: "Front-end", items: ["html", "css", "react", "react-router", "nextjs"] },
      { name: "Back-end", items: ["nodejs", "nestjs"] },
      { name: "Mobile", items: ["react-native"] },
      { name: "Tools", items: ["git", "github"] },
    ],
  },

  knowledge: {
    title: "Knowledge",
    hardSkills: {
      title: "Hard skills",
      items: [
        {
          id: "oop",
          name: "Object-oriented programming",
          description:
            "Organizing code into classes and objects with encapsulation, inheritance and polymorphism. Applied in my Java RPG.",
        },
        {
          id: "sql",
          name: "Databases and SQL",
          description:
            "Modeling tables and relationships and querying data with SQL on PostgreSQL.",
        },
        {
          id: "rest-apis",
          name: "REST APIs",
          description:
            "Building and consuming HTTP APIs with clear routes, methods and status codes, in Node.js and NestJS.",
        },
        {
          id: "algorithms",
          name: "Algorithms and data structures",
          description:
            "Choosing the right data structure and algorithm for each problem, weighing running time and memory.",
        },
        {
          id: "agile",
          name: "Agile methods",
          description:
            "Working in short cycles with prioritized tasks and frequent deliveries, as in Scrum and Kanban.",
        },
        {
          id: "testing",
          name: "Automated testing",
          description:
            "Writing tests that check how the code behaves after every change. This portfolio is tested with Jest and Testing Library.",
        },
        {
          id: "git",
          name: "Git workflow",
          description:
            "Versioning code with branches, small commits and pull requests. All my projects are on GitHub.",
        },
        {
          id: "it-support",
          name: "IT support",
          description:
            "Handling first-level tickets and setting up computers, printers and user accounts, as I did as an IT intern at Cohapar.",
        },
        {
          id: "microsoft-365",
          name: "Microsoft 365",
          description:
            "Microsoft's productivity suite: Word, Excel, Outlook and Teams for documents, spreadsheets and communication.",
        },
      ],
    },
    softSkills: {
      title: "Soft skills",
      items: [
        {
          id: "discipline",
          name: "Discipline and responsibility",
          description:
            "Punctuality and following rules, reinforced during military service in the Brazilian Army (20th BIB).",
        },
        {
          id: "teamwork",
          name: "Teamwork",
          description:
            "Organization and supporting the team, built in the Army and as a young apprentice at Bavaresco Supermercados.",
        },
        {
          id: "communication",
          name: "Communication",
          description:
            "Serving customers as a young apprentice and supporting staff as an IT intern.",
        },
        {
          id: "curiosity",
          name: "Dedicated and curious",
          description:
            "I started university and began working as an IT intern in the same month, March 2026.",
        },
      ],
    },
  },

  journey: {
    title: "Journey",
    intro: "Most recent first.",
    items: [
      {
        id: "cohapar",
        kind: "work",
        period: "March to September 2026",
        title: "IT Internship",
        organization: "Cohapar",
        highlights: [
          "On-site and remote technical support for staff",
          "Installing, configuring and maintaining computers, printers and peripherals",
          "Handling and following up on level 1 support tickets",
          "Configuring software, operating systems and user accounts",
        ],
      },
      {
        id: "servico-militar",
        kind: "work",
        period: "2024 to 2025",
        title: "Military Service",
        organization: "Brazilian Army, 20th Infantry Battalion",
        highlights: [
          "Administrative and operational activities",
          "Discipline, punctuality and compliance with rules",
          "Teamwork and organisation",
        ],
      },
      {
        id: "jovem-aprendiz",
        kind: "work",
        period: "2022 to 2023",
        title: "Young Apprentice",
        organization: "Bavaresco Supermercados",
        highlights: [
          "Support with administrative and operational tasks",
          "Customer service and team support",
          "Organising tasks and keeping to routines",
        ],
      },
    ],
  },

  projects: {
    title: "Projects and certificates",
    intro: "Course and personal projects, all with their code on GitHub.",
    labels: {
      tabs: "Show",
      projectsTab: "Projects",
      certificatesTab: "Certificates",
      awarded: "Award-winning",
      problem: "Problem",
      role: "What I did",
      stack: "Built with",
      result: "Outcome",
      code: "GitHub",
      demo: "Live site",
      award: "Recognition",
      viewCertificate: "View certificate",
      allOnGithub: "All on GitHub",
    },
    items: [
      {
        id: "puc-eats",
        title: "Puc Eats",
        summary:
          "University food delivery prototype that connects students to restaurants near the PUCPR campus.",
        problem:
          "PUCPR students had no single place to find restaurants near campus and follow their promotions.",
        role: "[PREENCHER: projeto individual ou em equipe? O que você fez nele? (EN)]",
        stack: ["HTML5", "CSS3", "JavaScript"],
        result:
          "Prototype with login, sign-up, menu, search, filters and promotion notifications, awarded Best Presentation of Stage 1.",
        image: {
          src: "/images/projects/puc-eats.webp",
          alt: "Puc Eats home screen with the headline “Coma bem, estude melhor.” and buttons to browse restaurants and promotions",
          width: 1200,
          height: 594,
        },
        links: {
          code: "https://github.com/GabrielMenSilva/Puc-Eats-Delivery-universitario",
          demo: "https://gabrielmensilva.github.io/Puc-Eats-Delivery-universitario/",
        },
        award: {
          title:
            "Best Presentation of Stage 1, Creative Experience: Navigating Information Systems course",
          issuer: "PUCPR",
          image: {
            src: "/images/projects/puc-eats-certificado.webp",
            alt: "PUCPR Certificate of Recognition for Best Presentation of Stage 1 with the Puc Eats project",
            width: 1200,
            height: 675,
          },
          href: "https://lnkd.in/p/dAYDXcTc",
        },
      },
      {
        id: "batalha-pokemon",
        title: "Pokémon Battle",
        summary:
          "Final OOP project at PUCPR: a turn-based battle against the CPU, in Java with Swing and PokéAPI data.",
        problem:
          "The player builds a team of 3 Pokémon by searching their names, picks the CPU difficulty and battles turn by turn until all 3 of the opponent's Pokémon faint.",
        role: "In a team of three, I built the gui package: the Swing interface, with team building and the battle screen.",
        stack: ["Java", "Swing", "OOP", "PokéAPI"],
        result:
          "Battle screen with sprites, HP bars and 4 moves per Pokémon, fire, water and grass type effectiveness and two CPU difficulty levels.",
        image: {
          src: "/images/projects/batalha-pokemon.webp",
          alt: "The game's battle screen: the player's Charmander against the CPU's Growlithe, with HP bars and the four moves as buttons",
          width: 1200,
          height: 644,
        },
        links: { code: "https://github.com/josem4rquez/PJBL-Batalha-Pokemon" },
      },
      {
        id: "fitcore",
        title: "Fitcore",
        summary:
          "Python terminal app to track health and physical performance through everyday calculations.",
        problem:
          "Tracking your own health means running several different calculations, each with its own formula.",
        role: "[PREENCHER: seu papel no Fitcore (EN)]",
        stack: ["Python", "CLI"],
        result:
          "Calculates BMI, daily hydration, calorie expenditure and basal metabolic rate, and lets you set goals for weight loss, maintenance or muscle gain.",
        image: {
          src: "/images/projects/fitcore.webp",
          alt: "FitCore README on GitHub listing BMI, daily hydration, calorie expenditure and training goals",
          width: 1200,
          height: 769,
        },
        links: { code: "https://github.com/GabrielMenSilva/Calculadora-Fitcore" },
      },
      {
        id: "rpg-java",
        title: "Java RPG",
        summary: "RPG character creation system built with object-oriented programming.",
        problem: "Practise the pillars of object orientation in a system with its own rules.",
        role: "[PREENCHER: seu papel no RPG em Java (EN)]",
        stack: ["Java", "OOP", "CLI"],
        result:
          "The player creates a character in the terminal (name, class and maximum health) and edits its attributes later through the get and set methods of the Personagem class.",
        image: {
          src: "/images/projects/rpg-java.webp",
          alt: "Java RPG README on GitHub with the character creation and editing features",
          width: 1200,
          height: 757,
        },
        links: { code: "https://github.com/GabrielMenSilva/rpg" },
      },
    ],
    certificates: [
      {
        id: "melhor-apresentacao-puc-eats",
        title: "Best Presentation of Stage 1",
        issuer: "PUCPR, Creative Experience: Navigating Information Systems course",
        description: "With Puc Eats, a university food delivery prototype.",
        image: {
          src: "/images/projects/puc-eats-certificado.webp",
          alt: "PUCPR Certificate of Recognition for Best Presentation of Stage 1 with the Puc Eats project",
          width: 1200,
          height: 675,
        },
        href: "https://lnkd.in/p/dAYDXcTc",
      },
    ],
  },

  contact: {
    marquee: "Let's talk.",
    text: "The fastest way to reach me is by email or on LinkedIn.",
    emailLabel: "Send an email",
    linkedinLabel: "Connect on LinkedIn",
    githubLabel: "See my GitHub",
    resumeLabel: "Download résumé (PDF, Portuguese)",
  },

  footer: {
    tagline: "Built by Gabriel Men Silva with Next.js and Tailwind CSS.",
    rights: "All rights reserved.",
    sourceCode: "Source code on GitHub",
  },
};
