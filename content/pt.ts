import type { Dictionary } from "@/content/schema";

/**
 * Conteúdo em português (idioma principal).
 * Fontes: portfólio v1 (texto e projetos) e currículo em PDF.
 * "[PREENCHER: ...]" marca o que ainda depende de confirmação do Gabriel.
 */
export const pt: Dictionary = {
  meta: {
    title: "Gabriel Men Silva | Estudante de Sistemas de Informação",
    description:
      "Portfólio de Gabriel Men Silva, estudante de Sistemas de Informação na PUC-PR, em Curitiba. Projetos em HTML, CSS, JavaScript, Java e Python.",
    ogImageAlt: "Gabriel Men Silva, estudante de Sistemas de Informação na PUC-PR",
  },

  ui: {
    skipToContent: "Ir para o conteúdo",
    primaryNavigation: "Navegação principal",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    languageSwitcher: "Idioma",
    languages: {
      pt: { short: "PT", name: "Português" },
      en: { short: "EN", name: "Inglês" },
    },
    backToTop: "Voltar ao topo",
    opensInNewTab: "(abre em nova aba)",
    downloadResume: "Baixar currículo",
    nav: {
      home: "Início",
      about: "Sobre",
      skills: "Habilidades",
      projects: "Projetos",
      journey: "Trajetória",
      contact: "Contato",
    },
  },

  hero: {
    role: "Estudante de Sistemas de Informação",
    eyebrow: "Gabriel Men Silva - Desenvolvedor Full Stack",
    headline: "Conectando pessoas e transformando ideias em soluções.",
    subtitle:
      "Já fiz sites, um RPG em Java e uma calculadora de saúde em Python. Estou na PUC-PR desde março de 2026, em Curitiba.",
    primaryCta: "Ver projetos",
    secondaryCta: "Falar comigo",
    scrollCue: "Role para conhecer",
    sceneDescription:
      "Animação decorativa: um planeta Terra roxo formado por zeros e uns gira no espaço, com estrelas vindo em direção à tela e linhas de luz ligando Curitiba a cidades de outros continentes.",
    pauseAnimation: "Pausar animação do planeta",
    playAnimation: "Retomar animação do planeta",
  },

  about: {
    title: "Sobre mim",
    paragraphs: [
      "Entrei em Sistemas de Informação na PUC-PR em março de 2026. No mesmo mês comecei um estágio de TI na Cohapar, onde fiquei até setembro: atendia chamados N1, instalava e configurava computadores e impressoras e cuidava de contas de usuário, no local e por acesso remoto.",
      "Programar eu aprendo fazendo. O Puc Eats, um protótipo de delivery para o campus, ganhou Melhor Apresentação da Etapa 1 na disciplina Experiência Criativa. Também fiz um RPG de terminal em Java, para praticar orientação a objetos, e o Fitcore, uma calculadora de saúde em Python.",
      "Agora estou aprendendo Node.js, NestJS e Next.js.",
    ],
    photoAlt: "Gabriel Men Silva sentado à mesa, de camiseta preta, em um ambiente com plantas",
    facts: [
      {
        label: "Formação",
        value: "Sistemas de Informação, PUC-PR, de março de 2026 a novembro de 2029 (previsão)",
      },
      { label: "Cidade", value: "Curitiba, PR" },
      { label: "Inglês", value: "Básico (A2), em aperfeiçoamento" },
    ],
    resumeCta: "Baixar currículo (PDF)",
    linkedinCta: "Ver perfil no LinkedIn",
  },

  technologies: {
    title: "Habilidades",
    groups: [
      { name: "Linguagens", items: ["javascript", "java", "python", "sql"] },
      { name: "Front-end", items: ["html", "css", "react", "react-router", "nextjs"] },
      { name: "Back-end", items: ["nodejs", "nestjs"] },
      { name: "Mobile", items: ["react-native"] },
      { name: "Ferramentas", items: ["git", "github"] },
    ],
  },

  knowledge: {
    title: "Conhecimentos",
    intro: "O que já usei no trabalho, no curso ou em projetos.",
    items: [
      {
        name: "Suporte de TI",
        description:
          "Estágio na Cohapar, de março a setembro de 2026: chamados N1 e instalação, configuração e manutenção de computadores, impressoras e periféricos, no local e por acesso remoto.",
      },
      {
        name: "Microsoft 365",
        description: "Configuração de softwares e de contas de usuário no estágio na Cohapar.",
      },
      {
        name: "Programação orientada a objetos",
        description:
          "Classes, encapsulamento com getters e setters e entrada de dados pelo terminal, no RPG em Java.",
      },
      {
        name: "Banco de dados e SQL",
        description: "Noções de MySQL e de bancos de dados relacionais.",
      },
      {
        name: "APIs REST",
        description: "[PREENCHER: onde você criou ou consumiu APIs REST]",
      },
      {
        name: "Algoritmos e estruturas de dados",
        description: "[PREENCHER: em que disciplina ou projeto]",
      },
      {
        name: "Metodologias ágeis",
        description: "[PREENCHER: onde você trabalhou com metodologias ágeis]",
      },
      {
        name: "Testes automatizados",
        description: "[PREENCHER: onde você escreveu testes automatizados]",
      },
      {
        name: "Fluxo de trabalho com Git",
        description:
          "Projetos versionados no GitHub e publicados no GitHub Pages. [PREENCHER: como você usa Git no dia a dia]",
      },
    ],
  },

  softSkills: {
    title: "Soft skills",
    intro: "O que aprendi fora do código, e onde.",
    items: [
      {
        name: "Disciplina e responsabilidade",
        evidence:
          "Serviço Militar no 20º BIB do Exército Brasileiro, de 2024 a 2025. [PREENCHER: uma situação real]",
      },
      {
        name: "Trabalho em equipe",
        evidence:
          "Atividades administrativas e operacionais em equipe no Exército. [PREENCHER: uma situação real]",
      },
      {
        name: "Comunicação",
        evidence:
          "O Puc Eats recebeu o prêmio de Melhor Apresentação da Etapa 1 na disciplina Experiência Criativa da PUCPR.",
      },
      {
        name: "Dedicado e curioso",
        evidence: "[PREENCHER: uma situação real]",
      },
    ],
  },

  journey: {
    title: "Trajetória",
    intro: "Do mais recente para o mais antigo.",
    items: [
      {
        id: "puc-pr",
        kind: "education",
        period: "Desde março de 2026",
        title: "Bacharelado em Sistemas de Informação",
        organization: "Pontifícia Universidade Católica do Paraná (PUC-PR)",
        highlights: ["Previsão de conclusão: novembro de 2029"],
      },
      {
        id: "cohapar",
        kind: "work",
        period: "Março a setembro de 2026",
        title: "Estágio em TI",
        organization: "Cohapar",
        highlights: [
          "Suporte técnico presencial e remoto aos colaboradores",
          "Instalação, configuração e manutenção de computadores, impressoras e periféricos",
          "Atendimento e acompanhamento de chamados de suporte (N1)",
          "Configuração de softwares, sistemas operacionais e contas de usuários",
        ],
      },
      {
        id: "certificado-puc-eats",
        kind: "award",
        period: "[PREENCHER: data do certificado]",
        title: "Melhor Apresentação da Etapa 1",
        organization:
          "PUCPR, disciplina Experiência Criativa: Navegando pelos Sistemas de Informação",
        highlights: ["Com o projeto Puc Eats, protótipo de delivery universitário."],
        image: {
          src: "/images/projects/puc-eats-certificado.webp",
          alt: "Certificado de Reconhecimento da PUCPR pela Melhor Apresentação da Etapa 1 com o projeto Puc Eats",
          width: 1200,
          height: 675,
        },
        link: { href: "https://lnkd.in/p/dAYDXcTc", label: "Ver certificado" },
      },
      {
        id: "servico-militar",
        kind: "work",
        period: "2024 a 2025",
        title: "Serviço Militar",
        organization: "Exército Brasileiro, 20º BIB",
        highlights: [
          "Atividades administrativas e operacionais",
          "Disciplina, pontualidade e cumprimento de normas",
          "Trabalho em equipe e organização",
        ],
      },
      {
        id: "jovem-aprendiz",
        kind: "work",
        period: "2022 a 2023",
        title: "Jovem Aprendiz",
        organization: "Bavaresco Supermercados",
        highlights: [
          "Apoio em atividades administrativas e operacionais",
          "Atendimento ao público e suporte à equipe",
          "Organização de tarefas e cumprimento de rotinas",
        ],
      },
    ],
  },

  projects: {
    title: "Projetos",
    intro: "Projetos do curso e pessoais, todos com o código no GitHub.",
    labels: {
      problem: "Problema",
      role: "O que fiz",
      stack: "Feito com",
      result: "Resultado",
      code: "Código",
      demo: "Ver online",
      award: "Reconhecimento",
      viewCertificate: "Ver certificado",
      moreProjects: "Também fiz",
      allOnGithub: "Todos no GitHub",
    },
    items: [
      {
        id: "puc-eats",
        title: "Puc Eats",
        summary:
          "Protótipo de delivery universitário que conecta estudantes a restaurantes próximos ao campus da PUCPR.",
        problem:
          "Estudantes da PUCPR não tinham um lugar único para encontrar restaurantes perto do campus e acompanhar promoções.",
        role: "[PREENCHER: projeto individual ou em equipe? O que você fez nele?]",
        stack: ["HTML5", "CSS3", "JavaScript"],
        result:
          "Protótipo com login, cadastro, cardápio, busca, filtros e notificações de promoções, premiado como Melhor Apresentação da Etapa 1.",
        image: {
          src: "/images/projects/puc-eats.webp",
          alt: "Tela inicial do Puc Eats com o título “Coma bem, estude melhor.” e botões para ver restaurantes e promoções",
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
            "Melhor Apresentação da Etapa 1, disciplina Experiência Criativa: Navegando pelos Sistemas de Informação",
          issuer: "PUCPR",
          image: {
            src: "/images/projects/puc-eats-certificado.webp",
            alt: "Certificado de Reconhecimento da PUCPR pela Melhor Apresentação da Etapa 1 com o projeto Puc Eats",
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
          "Aplicação de terminal em Python para acompanhar saúde e desempenho físico a partir de cálculos do dia a dia.",
        problem:
          "Quem acompanha a própria saúde precisa fazer vários cálculos diferentes, cada um com sua fórmula.",
        role: "[PREENCHER: seu papel no Fitcore]",
        stack: ["Python", "CLI"],
        result:
          "Calcula IMC, hidratação diária, gasto calórico e taxa metabólica basal, e permite definir metas de emagrecimento, manutenção ou ganho de massa.",
        image: {
          src: "/images/projects/fitcore.webp",
          alt: "README do FitCore no GitHub listando IMC, hidratação diária, gasto calórico e metas de treino",
          width: 1200,
          height: 769,
        },
        prominence: "standard",
        links: { code: "https://github.com/GabrielMenSilva/Calculadora-Fitcore" },
      },
      {
        id: "rpg-java",
        title: "RPG em Java",
        summary: "Sistema de criação de personagens de RPG usando programação orientada a objetos.",
        problem: "Praticar os pilares da orientação a objetos em um sistema com regras próprias.",
        role: "[PREENCHER: seu papel no RPG em Java]",
        stack: ["Java", "POO", "CLI"],
        result:
          "O jogador cria um personagem pelo terminal (nome, classe e vida máxima) e edita os atributos depois pelos métodos get e set da classe Personagem.",
        image: {
          src: "/images/projects/rpg-java.webp",
          alt: "README do RPG em Java no GitHub com as funcionalidades de criação e edição de personagem",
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
          "Site pessoal que reúne experiências e momentos marcantes: serviço militar, viagens, hobbies e conquistas.",
        problem: "Contar uma trajetória pessoal de forma organizada e visual.",
        role: "[PREENCHER: seu papel no Minhas Coleções]",
        stack: ["HTML", "CSS"],
        result: "Um exercício de storytelling e organização visual publicado no GitHub Pages.",
        image: {
          src: "/images/projects/minhas-colecoes.webp",
          alt: "Página inicial do Minhas Coleções com a seção Serviço Militar e uma foto de Gabriel fardado",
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
        title: "Portfólio v1",
        summary: "Versão 1 do portfólio (HTML, CSS e JavaScript puros).",
        problem: "Apresentar trajetória, habilidades e projetos em um site próprio.",
        role: "[PREENCHER: seu papel no Portfólio v1]",
        stack: ["HTML", "CSS", "JavaScript"],
        result:
          "Site com vídeo de fundo, navegação suave, cards de projeto expansíveis e layout responsivo.",
        image: {
          src: "/images/projects/portfolio-v1.webp",
          alt: "Versão 1 do portfólio com fundo de nebulosa roxa e a apresentação de Gabriel",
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
    marquee: "Vamos conversar?",
    text: "O jeito mais rápido de falar comigo é por e-mail ou pelo LinkedIn.",
    emailLabel: "Enviar e-mail",
    linkedinLabel: "Conectar no LinkedIn",
    githubLabel: "Ver meu GitHub",
    resumeLabel: "Baixar currículo (PDF)",
  },

  footer: {
    tagline: "Desenvolvido por Gabriel Men Silva com Next.js e Tailwind CSS.",
    rights: "Todos os direitos reservados.",
    sourceCode: "Código-fonte no GitHub",
  },
};
