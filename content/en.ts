import type { Dictionary } from "@/content/schema";

/**
 * English content, translated from content/pt.ts (the source of truth).
 * Keep both files in sync: same items, same order.
 */
export const en: Dictionary = {
  meta: {
    title: "Gabriel Men Silva | Full-Stack Developer in training",
    description:
      "Portfolio of Gabriel Men Silva, an Information Systems student at PUC-PR and a full-stack developer in training. Web projects and applications in Python and Java.",
    ogImageAlt: "Gabriel Men Silva, full-stack developer in training",
  },

  ui: {
    skipToContent: "Skip to content",
    primaryNavigation: "Main navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    toggleTheme: "Toggle light and dark theme",
    languageSwitcher: "Language",
    languages: {
      pt: { short: "PT", name: "Portuguese" },
      en: { short: "EN", name: "English" },
    },
    backToTop: "Back to top",
    opensInNewTab: "(opens in a new tab)",
    downloadResume: "Download résumé",
    nav: {
      about: "About",
      skills: "Skills",
      projects: "Projects",
      contact: "Contact",
    },
  },

  hero: {
    role: "Full-Stack Developer in training",
    eyebrow: "Gabriel Men Silva · Full-Stack Developer",
    headline: "Code that connects people and turns ideas into solutions.",
    subtitle: "Information Systems student at PUC-PR, building full-stack web applications.",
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
      "I'm an Information Systems student at PUC-PR and a developer in training, focused on web and full-stack development.",
      "I'm curious and dedicated. I like solving problems and turning ideas into solutions that work.",
      "[PREENCHER: o que te move e te diferencia, em 1 ou 2 frases (EN)]",
    ],
    photoAlt: "Gabriel Men Silva sitting at a table, wearing a black T-shirt, surrounded by plants",
    facts: [
      { label: "Education", value: "Information Systems, PUC-PR, 2026 to 2029" },
      { label: "Focus", value: "Full-stack web development" },
      { label: "City", value: "Curitiba, Brazil" },
      { label: "English", value: "Basic (A2), improving" },
    ],
    resumeCta: "Download résumé (PDF, in Portuguese)",
    linkedinCta: "View LinkedIn profile",
  },

  technologies: {
    title: "Skills",
    countTemplate: "{count} technologies in {groups} groups, each with where I used it.",
    usageLabel: "Where I used it",
    groups: [
      {
        name: "Languages",
        items: [
          {
            id: "javascript",
            usage:
              "Puc Eats (login, search, filters and notifications) and the expandable cards in Portfolio v1.",
          },
          {
            id: "java",
            usage:
              "Java RPG: a character created in the terminal, with attributes behind getters and setters.",
          },
          {
            id: "python",
            usage: "Fitcore: BMI, hydration, calorie expenditure and basal metabolic rate.",
          },
          { id: "sql", usage: "[PREENCHER: onde você usou SQL e MySQL (EN)]" },
        ],
      },
      {
        name: "Front end",
        items: [
          { id: "html", usage: "Structure of Puc Eats, Minhas Coleções and Portfolio v1." },
          {
            id: "css",
            usage:
              "Responsive layout in Portfolio v1 and the look of Puc Eats and Minhas Coleções.",
          },
          { id: "react", usage: "[PREENCHER: onde você usou React (EN)]" },
          {
            id: "react-router",
            usage: "In personal projects. [PREENCHER: nome e link do projeto (EN)]",
          },
          {
            id: "nextjs",
            usage: "In personal projects. [PREENCHER: nome e link do projeto (EN)]",
          },
        ],
      },
      {
        name: "Back end",
        items: [
          {
            id: "nodejs",
            usage: "In personal projects. [PREENCHER: nome e link do projeto (EN)]",
          },
          {
            id: "nestjs",
            usage: "In personal projects. [PREENCHER: nome e link do projeto (EN)]",
          },
        ],
      },
      {
        name: "Mobile",
        items: [
          {
            id: "react-native",
            usage: "In personal projects. [PREENCHER: nome e link do projeto (EN)]",
          },
        ],
      },
      {
        name: "Tools",
        items: [
          {
            id: "git",
            usage: "In personal projects. [PREENCHER: nome e link do projeto (EN)]",
          },
          {
            id: "github",
            usage: "Every project here lives on GitHub, and the websites run on GitHub Pages.",
          },
        ],
      },
    ],
  },

  knowledge: {
    title: "Knowledge",
    intro: "Areas and concepts I have applied in projects, at university or at work.",
    items: [
      {
        name: "Object-oriented programming",
        description:
          "Classes, encapsulation with getters and setters, and terminal input in the Java RPG.",
      },
      {
        name: "Databases and SQL",
        description: "Fundamentals of MySQL and relational databases.",
      },
      {
        name: "REST APIs",
        description: "[PREENCHER: onde você criou ou consumiu APIs REST (EN)]",
      },
      {
        name: "Algorithms and data structures",
        description: "[PREENCHER: em que disciplina ou projeto (EN)]",
      },
      {
        name: "Agile methods",
        description: "[PREENCHER: onde você trabalhou com metodologias ágeis (EN)]",
      },
      {
        name: "Automated testing",
        description: "[PREENCHER: onde você escreveu testes automatizados (EN)]",
      },
      {
        name: "Git workflow",
        description:
          "Projects versioned on GitHub and published on GitHub Pages. [PREENCHER: como você usa Git no dia a dia (EN)]",
      },
    ],
  },

  softSkills: {
    title: "Soft skills",
    intro: "Behaviours that have already been put to the test, each with its evidence.",
    items: [
      {
        name: "Discipline and responsibility",
        evidence:
          "Military service in the Brazilian Army's 20th Infantry Battalion, 2024 to 2025. [PREENCHER: uma situação real (EN)]",
      },
      {
        name: "Teamwork",
        evidence:
          "Administrative and operational work as part of a team in the Army. [PREENCHER: uma situação real (EN)]",
      },
      {
        name: "Communication",
        evidence:
          "Puc Eats won Best Presentation of Stage 1 in PUCPR's Creative Experience course.",
      },
      {
        name: "Dedicated and curious",
        evidence: "[PREENCHER: uma situação real (EN)]",
      },
    ],
  },

  journey: {
    title: "Journey",
    intro: "From my first job to university, in chronological order.",
    kindLabels: { work: "Work", education: "Education", award: "Recognition" },
    items: [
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
        id: "puc-pr",
        kind: "education",
        period: "Since March 2026, expected to finish in November 2029",
        title: "Bachelor's in Information Systems",
        organization: "Pontifical Catholic University of Paraná (PUC-PR)",
        highlights: [],
      },
      {
        id: "cohapar",
        kind: "work",
        period: "2026 ([PREENCHER: meses de início e fim (EN)])",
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
        id: "certificado-puc-eats",
        kind: "award",
        period: "[PREENCHER: data do certificado (EN)]",
        title: "Best Presentation of Stage 1",
        organization: "PUCPR, Creative Experience: Navigating Information Systems course",
        highlights: ["With Puc Eats, a university food delivery prototype."],
        image: {
          src: "/images/projects/puc-eats-certificado.webp",
          alt: "PUCPR Certificate of Recognition for Best Presentation of Stage 1 with the Puc Eats project",
          width: 1200,
          height: 675,
        },
        link: { href: "https://lnkd.in/p/dAYDXcTc", label: "View certificate" },
      },
    ],
  },

  projects: {
    title: "Projects",
    intro: "Five projects that show how I think, build and present solutions.",
    labels: {
      problem: "Problem",
      role: "My role",
      stack: "Stack",
      result: "Outcome",
      code: "Code",
      demo: "Live site",
      award: "Recognition",
      viewCertificate: "View certificate",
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
        isFeatured: true,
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
        isFeatured: false,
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
        isFeatured: false,
        links: { code: "https://github.com/GabrielMenSilva/rpg" },
      },
      {
        id: "minhas-colecoes",
        title: "Minhas Coleções",
        summary:
          "Personal website that gathers experiences and milestones: military service, travel, hobbies and achievements.",
        problem: "Tell a personal story in an organised, visual way.",
        role: "[PREENCHER: seu papel no Minhas Coleções (EN)]",
        stack: ["HTML", "CSS"],
        result: "A storytelling and visual organisation exercise published on GitHub Pages.",
        image: {
          src: "/images/projects/minhas-colecoes.webp",
          alt: "Minhas Coleções home page with the Military Service section and a photo of Gabriel in uniform",
          width: 1200,
          height: 749,
        },
        isFeatured: false,
        links: {
          code: "https://github.com/GabrielMenSilva/Minhas-Colecoes",
          demo: "https://gabrielmensilva.github.io/Minhas-Colecoes/",
        },
      },
      {
        id: "portfolio-v1",
        title: "Portfolio v1",
        summary: "Version 1 of my portfolio (plain HTML, CSS and JavaScript).",
        problem: "Present my background, skills and projects on my own website.",
        role: "[PREENCHER: seu papel no Portfólio v1 (EN)]",
        stack: ["HTML", "CSS", "JavaScript"],
        result:
          "Website with a background video, smooth navigation, expandable project cards and a responsive layout.",
        image: {
          src: "/images/projects/portfolio-v1.webp",
          alt: "Version 1 of the portfolio with a purple nebula background and Gabriel's introduction",
          width: 1200,
          height: 749,
        },
        isFeatured: false,
        links: {
          code: "https://github.com/GabrielMenSilva/Portifolio-Gabriel-Men-Silva",
          demo: "https://gabrielmensilva.github.io/Portifolio-Gabriel-Men-Silva/",
        },
      },
    ],
  },

  contact: {
    title: "Contact",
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
