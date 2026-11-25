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
    subtitle:
      "So far: websites, a Java RPG and a health calculator in Python. At PUC-PR since March 2026, in Curitiba, Brazil.",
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
      "I started Information Systems at PUC-PR in March 2026. That same month I joined Cohapar, the Paraná state housing company, as an IT intern and stayed until September: I handled first-level support tickets, set up computers and printers, and managed user accounts, both on site and remotely.",
      "I learn to code by building things. Puc Eats, a food delivery prototype for our campus, won Best Presentation in the first stage of the Creative Experience course. I also wrote a terminal RPG in Java to practice object-oriented programming, and Fitcore, a health calculator in Python.",
      "Right now I'm learning Node.js, NestJS and Next.js.",
    ],
    photoAlt: "Gabriel Men Silva sitting at a table, wearing a black T-shirt, surrounded by plants",
    facts: [
      {
        label: "Education",
        value: "Information Systems, PUC-PR, March 2026 to November 2029 (expected)",
      },
      { label: "City", value: "Curitiba, Brazil" },
      { label: "English", value: "Basic (A2), improving" },
    ],
    resumeCta: "Download résumé (PDF, in Portuguese)",
    linkedinCta: "View LinkedIn profile",
  },

  technologies: {
    title: "Skills",
    groups: [
      { name: "Languages", items: ["javascript", "java", "python", "sql"] },
      { name: "Front end", items: ["html", "css", "react", "react-router", "nextjs"] },
      { name: "Back end", items: ["nodejs", "nestjs"] },
      { name: "Mobile", items: ["react-native"] },
      { name: "Tools", items: ["git", "github"] },
    ],
  },

  knowledge: {
    title: "Knowledge",
    intro: "What I have used at work, at university or in projects.",
    items: [
      {
        name: "IT support",
        description:
          "IT intern at Cohapar, March to September 2026: first-level tickets, plus installing, configuring and maintaining computers, printers and peripherals, on site and remotely.",
      },
      {
        name: "Microsoft 365",
        description: "Configuring software and user accounts as an IT intern at Cohapar.",
      },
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
    intro: "What I learned outside of code, and where.",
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
    intro: "Most recent first.",
    items: [
      {
        id: "puc-pr",
        kind: "education",
        period: "Since March 2026",
        title: "Bachelor's in Information Systems",
        organization: "Pontifical Catholic University of Paraná (PUC-PR)",
        highlights: ["Expected to finish in November 2029"],
      },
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
    title: "Projects",
    intro: "Course and personal projects, all with their code on GitHub.",
    labels: {
      problem: "Problem",
      role: "What I did",
      stack: "Built with",
      result: "Outcome",
      code: "Code",
      demo: "Live site",
      award: "Recognition",
      viewCertificate: "View certificate",
      moreProjects: "Also built",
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
        prominence: "featured",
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
        prominence: "standard",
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
        prominence: "standard",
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
        prominence: "compact",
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
        prominence: "compact",
        links: {
          code: "https://github.com/GabrielMenSilva/Portifolio-Gabriel-Men-Silva",
          demo: "https://gabrielmensilva.github.io/Portifolio-Gabriel-Men-Silva/",
        },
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
