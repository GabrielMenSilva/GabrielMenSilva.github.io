/**
 * Dados que não mudam entre idiomas: nome, contatos e arquivos.
 * Fonte: portfólio v1 e currículo (Curriculo/CurriculoGabrielMenSilva.pdf).
 */
export const PROFILE = {
  name: "Gabriel Men Silva",
  shortName: "Gabriel Men",
  email: "silvamengabriel@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/gabrielmensilva/",
    github: "https://github.com/GabrielMenSilva",
    sourceCode: "https://github.com/GabrielMenSilva",
  },
  /** Caminhos em public/ (sem basePath; use withBasePath ao renderizar). */
  resumePath: "/files/gabriel-men-silva-curriculo.pdf",
  resumeDownloadName: "Gabriel Men Silva - Curriculo.pdf",
  photo: {
    src: "/images/profile/gabriel-men-silva.webp",
    width: 560,
    height: 560,
  },
  ogPhoto: "/images/profile/gabriel-men-silva-og.jpg",
  address: {
    locality: "Curitiba",
    region: "PR",
    country: "BR",
  },
  education: {
    name: "Pontifícia Universidade Católica do Paraná (PUC-PR)",
    url: "https://www.pucpr.br/",
  },
} as const;
