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
      "Sou estudante de Sistemas de Informação na PUC-PR e me dedico ao desenvolvimento web full stack, com JavaScript, React, Next.js, Node.js e NestJS. De março a setembro de 2026, atuei como estagiário de TI na Cohapar: atendi chamados de suporte N1, presencialmente e por acesso remoto, configurei computadores e impressoras e administrei contas de usuários. No curso, recebi o reconhecimento de Melhor Apresentação da Etapa 1 com o Puc Eats, protótipo de delivery universitário.",
    ],
    photoAlt: "Gabriel Men Silva sentado à mesa, de camiseta preta, em um ambiente com plantas",
    facts: [
      { label: "Formação", value: "Sistemas de Informação, PUC-PR" },
      { label: "Cidade", value: "Curitiba, PR" },
      { label: "Idiomas", value: "Português e Inglês" },
    ],
    resumeCta: "Baixar currículo (PDF)",
    linkedinCta: "Conectar no LinkedIn",
    badge: {
      role: "Desenvolvedor Full Stack",
      flip: "Virar crachá",
      hint: "Arraste para balançar",
    },
  },

  technologies: {
    title: "Habilidades",
    groups: [
      { name: "Linguagens", items: ["javascript", "java", "python", "php"] },
      { name: "Banco de dados", items: ["sql", "postgresql"] },
      { name: "Front-end", items: ["html", "css", "react", "react-router", "nextjs"] },
      { name: "Back-end", items: ["nodejs", "nestjs"] },
      { name: "Mobile", items: ["react-native"] },
      { name: "Ferramentas", items: ["git", "github"] },
    ],
  },

  knowledge: {
    title: "Conhecimentos",
    hardSkills: {
      title: "Hard skills",
      items: [
        {
          id: "oop",
          name: "Programação orientada a objetos",
          description:
            "Organizar o código em classes e objetos, com encapsulamento, herança e polimorfismo. Aplicada no RPG em Java.",
        },
        {
          id: "sql",
          name: "Banco de dados e SQL",
          description:
            "Modelar tabelas e relacionamentos e consultar dados com SQL, usando PostgreSQL.",
        },
        {
          id: "rest-apis",
          name: "APIs REST",
          description:
            "Criar e consumir APIs HTTP com rotas, métodos e códigos de status bem definidos, em Node.js e NestJS.",
        },
        {
          id: "algorithms",
          name: "Algoritmos e estruturas de dados",
          description:
            "Escolher a estrutura de dados e o algoritmo adequados a cada problema, considerando tempo de execução e memória.",
        },
        {
          id: "agile",
          name: "Metodologias ágeis",
          description:
            "Trabalhar em ciclos curtos, com tarefas priorizadas e entregas frequentes, como no Scrum e no Kanban.",
        },
        {
          id: "testing",
          name: "Testes automatizados",
          description:
            "Escrever testes que verificam o comportamento do código a cada mudança. Este portfólio é testado com Jest e Testing Library.",
        },
        {
          id: "git",
          name: "Fluxo de trabalho com Git",
          description:
            "Versionar o código com branches, commits pequenos e pull requests. Todos os meus projetos estão no GitHub.",
        },
        {
          id: "it-support",
          name: "Suporte de TI",
          description:
            "Atender chamados N1 e configurar computadores, impressoras e contas de usuários, como no estágio na Cohapar.",
        },
        {
          id: "microsoft-365",
          name: "Microsoft 365",
          description:
            "Pacote de produtividade da Microsoft: Word, Excel, Outlook e Teams para documentos, planilhas e comunicação.",
        },
      ],
    },
    softSkills: {
      title: "Soft skills",
      items: [
        {
          id: "discipline",
          name: "Disciplina e responsabilidade",
          description:
            "Pontualidade e cumprimento de normas, reforçados no serviço militar no Exército Brasileiro (20º BIB).",
        },
        {
          id: "teamwork",
          name: "Trabalho em equipe",
          description:
            "Organização e apoio ao time, desenvolvidos no Exército e como jovem aprendiz no Bavaresco Supermercados.",
        },
        {
          id: "communication",
          name: "Comunicação",
          description:
            "Atendimento ao público como jovem aprendiz e suporte a colaboradores no estágio em TI.",
        },
        {
          id: "curiosity",
          name: "Dedicado e curioso",
          description: "Comecei a faculdade e o estágio em TI no mesmo mês, em março de 2026.",
        },
      ],
    },
  },

  journey: {
    title: "Trajetória",
    intro: "Do mais recente para o mais antigo.",
    items: [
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
    title: "Projetos e certificados",
    intro: "Projetos do curso e pessoais, todos com o código no GitHub.",
    labels: {
      tabs: "Mostrar",
      projectsTab: "Projetos",
      certificatesTab: "Certificados",
      awarded: "Premiado",
      problem: "Problema",
      role: "O que fiz",
      stack: "Feito com",
      result: "Resultado",
      code: "GitHub",
      demo: "Ver online",
      award: "Reconhecimento",
      viewCertificate: "Ver certificado",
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
        id: "batalha-pokemon",
        title: "Batalha Pokémon",
        summary:
          "Projeto final de POO na PUCPR: batalha por turnos contra a CPU, em Java com Swing e dados da PokéAPI.",
        problem:
          "O jogador monta um time de 3 Pokémon buscando pelo nome, escolhe a dificuldade da CPU e batalha por turnos até derrubar os 3 Pokémon do adversário.",
        role: "Em equipe de três, fiz o pacote gui: a interface gráfica em Swing, com a montagem do time e a tela de batalha.",
        stack: ["Java", "Swing", "POO", "PokéAPI"],
        result:
          "Tela de batalha com sprites, barras de HP e 4 ataques por Pokémon, efetividade entre fogo, água e planta e duas dificuldades de CPU.",
        image: {
          src: "/images/projects/batalha-pokemon.webp",
          alt: "Tela de batalha do jogo: Charmander do jogador contra Growlithe da CPU, com as barras de HP e os quatro ataques como botões",
          width: 1200,
          height: 644,
        },
        links: { code: "https://github.com/josem4rquez/PJBL-Batalha-Pokemon" },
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
        links: { code: "https://github.com/GabrielMenSilva/rpg" },
      },
    ],
    certificates: [
      {
        id: "melhor-apresentacao-puc-eats",
        title: "Melhor Apresentação da Etapa 1",
        issuer: "PUCPR, disciplina Experiência Criativa: Navegando pelos Sistemas de Informação",
        description: "Com o projeto Puc Eats, protótipo de delivery universitário.",
        image: {
          src: "/images/projects/puc-eats-certificado.webp",
          alt: "Certificado de Reconhecimento da PUCPR pela Melhor Apresentação da Etapa 1 com o projeto Puc Eats",
          width: 1200,
          height: 675,
        },
        href: "https://lnkd.in/p/dAYDXcTc",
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
