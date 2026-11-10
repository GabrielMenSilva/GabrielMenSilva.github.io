import type { Dictionary } from "@/content/schema";

/**
 * Conteúdo em português (idioma principal).
 * Fontes: portfólio v1 (texto e projetos) e currículo em PDF.
 * "[PREENCHER: ...]" marca o que ainda depende de confirmação do Gabriel.
 */
export const pt: Dictionary = {
  meta: {
    title: "Gabriel Men Silva | Desenvolvedor Full-Stack em formação",
    description:
      "Portfólio de Gabriel Men Silva, estudante de Sistemas de Informação na PUC-PR em busca de estágio em tecnologia. Projetos com JavaScript, React, Python e Java.",
    ogImageAlt: "Gabriel Men Silva, desenvolvedor full-stack em formação",
  },

  ui: {
    skipToContent: "Pular para o conteúdo",
    primaryNavigation: "Navegação principal",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    toggleTheme: "Alternar tema claro e escuro",
    languageSwitcher: "Idioma",
    languages: {
      pt: { short: "PT", name: "Português" },
      en: { short: "EN", name: "Inglês" },
    },
    backToTop: "Voltar ao topo",
    opensInNewTab: "(abre em nova aba)",
    nav: {
      about: "Sobre",
      skills: "Habilidades",
      projects: "Projetos",
      contact: "Contatos",
    },
  },

  hero: {
    role: "Desenvolvedor Full-Stack em formação",
    eyebrow: "Gabriel Men Silva · Desenvolvedor Full-Stack",
    headline: "Código que conecta pessoas e transforma ideias em soluções.",
    subtitle:
      "Estudante de Sistemas de Informação na PUC-PR, desenvolvo aplicações web full stack.",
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
      "Sou estudante de Sistemas de Informação na PUC-PR e desenvolvedor em formação, com foco em desenvolvimento web e soluções full-stack. Venho criando projetos para colocar em prática o que aprendo e evoluir como profissional.",
      "Antes da faculdade, servi no Exército Brasileiro (20º BIB) e fui Jovem Aprendiz no Bavaresco Supermercados. Em 2026 comecei como estagiário de TI na Cohapar, dando suporte técnico aos colaboradores e atendendo chamados de nível 1.",
      "Sou curioso, dedicado e gosto de resolver problemas e transformar ideias em soluções que funcionam. Busco uma oportunidade de estágio para contribuir com projetos reais e continuar crescendo na área de tecnologia.",
    ],
    photoAlt: "Gabriel Men Silva sentado à mesa, de camiseta preta, em um ambiente com plantas",
    facts: [
      { label: "Formação", value: "Sistemas de Informação, PUC-PR (2026 a 2029)" },
      { label: "Localização", value: "Curitiba, PR" },
      { label: "Inglês", value: "Básico (A2), em aperfeiçoamento" },
      { label: "Objetivo", value: "Estágio em tecnologia" },
    ],
    experienceTitle: "Experiência",
    experience: [
      {
        role: "Estagiário de TI",
        organization: "Cohapar",
        period: "2026",
        highlights: [
          "Suporte técnico presencial e remoto aos colaboradores",
          "Instalação, configuração e manutenção de computadores, impressoras e periféricos",
          "Atendimento e acompanhamento de chamados de suporte (N1)",
          "Configuração de softwares, sistemas operacionais e contas de usuários",
        ],
      },
      {
        role: "Serviço Militar",
        organization: "Exército Brasileiro (20º BIB)",
        period: "2024 a 2025",
        highlights: [
          "Atividades administrativas e operacionais",
          "Disciplina, pontualidade e cumprimento de normas",
          "Trabalho em equipe sob pressão e com prazos",
        ],
      },
      {
        role: "Jovem Aprendiz",
        organization: "Bavaresco Supermercados",
        period: "2022 a 2023",
        highlights: [
          "Apoio em atividades administrativas e operacionais",
          "Atendimento ao público e suporte à equipe",
        ],
      },
    ],
  },

  technologies: {
    title: "Tecnologias",
    intro: "O que uso nos meus projetos, por categoria.",
    groups: [
      { name: "Linguagens", items: ["html", "css", "javascript", "java", "python"] },
      { name: "Frameworks e bibliotecas", items: ["react", "react-router"] },
      { name: "Banco de dados", items: ["mysql"] },
      { name: "Ferramentas", items: ["github"] },
    ],
  },

  knowledge: {
    title: "Conhecimentos",
    intro: "Áreas e conceitos que já apliquei em projetos, no curso ou no trabalho.",
    items: [
      {
        name: "Programação orientada a objetos",
        description:
          "Classes, encapsulamento com getters e setters e entrada de dados pelo terminal, no RPG em Java.",
      },
      {
        name: "Desenvolvimento web responsivo",
        description:
          "Layouts com flexbox, transições e adaptação para desktop, tablet e celular na versão 1 do portfólio.",
      },
      {
        name: "Experiência do usuário",
        description:
          "Fluxos de login, cadastro, busca, filtros e notificações pensados para estudantes no Puc Eats.",
      },
      {
        name: "Banco de dados relacional",
        description: "Noções de MySQL e de bancos de dados relacionais.",
      },
      {
        name: "Suporte de TI",
        description:
          "Atendimento de chamados N1 e configuração de computadores, periféricos, softwares e contas de usuário.",
      },
      {
        name: "Versionamento e publicação",
        description: "Projetos versionados no GitHub e publicados no GitHub Pages.",
      },
    ],
  },

  hardSkills: {
    title: "Skills",
    intro: "Cada habilidade com o lugar onde eu a usei.",
    items: [
      {
        name: "HTML, CSS e JavaScript",
        context:
          "Puc Eats: login, cadastro, cardápio, busca, filtros e notificações de promoções. Portfólio v1: cards de projeto expansíveis.",
      },
      {
        name: "Python",
        context:
          "Fitcore: cálculos de IMC, hidratação diária, gasto calórico e taxa metabólica basal, com metas de emagrecimento, manutenção ou ganho de massa.",
      },
      {
        name: "Java e POO",
        context:
          "RPG em Java: criação de personagem pelo terminal com Scanner e edição de atributos por getters e setters.",
      },
      {
        name: "React e React Router",
        context: "[PREENCHER: em que projeto, curso ou trabalho você usou React e React Router]",
      },
      {
        name: "MySQL",
        context: "[PREENCHER: em que projeto ou disciplina você usou MySQL]",
      },
      {
        name: "Suporte técnico",
        context:
          "Estágio na Cohapar: chamados N1, manutenção de equipamentos e configuração de sistemas.",
      },
    ],
  },

  softSkills: {
    title: "Soft skills",
    intro: "Comportamentos que já foram postos à prova, com a evidência de cada um.",
    items: [
      {
        name: "Comunicação e apresentação",
        evidence:
          "O Puc Eats recebeu o prêmio de Melhor Apresentação da Etapa 1 na disciplina Experiência Criativa da PUCPR.",
      },
      {
        name: "Disciplina e pontualidade",
        evidence: "Serviço Militar no 20º BIB do Exército Brasileiro, de 2024 a 2025.",
      },
      {
        name: "Trabalho sob pressão",
        evidence:
          "Atividades operacionais com prazos no Exército e atendimento de chamados N1 na Cohapar.",
      },
      {
        name: "Atendimento e empatia",
        evidence:
          "Atendimento ao público como Jovem Aprendiz e suporte presencial e remoto aos colaboradores da Cohapar.",
      },
    ],
  },

  projects: {
    title: "Projetos",
    intro: "Cinco projetos que mostram como eu penso, construo e apresento soluções.",
    labels: {
      problem: "Problema",
      role: "Meu papel",
      stack: "Stack",
      result: "Resultado",
      code: "Código",
      demo: "Ver online",
      award: "Reconhecimento",
      viewCertificate: "Ver certificado",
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
        isFeatured: true,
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
        isFeatured: false,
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
        isFeatured: false,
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
        isFeatured: false,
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
        isFeatured: false,
        links: {
          code: "https://github.com/GabrielMenSilva/Portifolio-Gabriel-Men-Silva",
          demo: "https://gabrielmensilva.github.io/Portifolio-Gabriel-Men-Silva/",
        },
      },
    ],
  },

  contact: {
    title: "Contato",
    text: "Estou em busca de estágio em tecnologia. O jeito mais rápido de falar comigo é por e-mail ou pelo LinkedIn.",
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
