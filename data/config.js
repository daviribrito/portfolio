/*
 * Configuração geral do site.
 * Edite aqui: seu usuário do GitHub, os repositórios que aparecem na aba Commits
 * e os seus links de contato.
 */
window.SITE_CONFIG = {
  nome: "Davi Brito",
  nomeCompleto: "Davi Ribeiro Brito",
  cargo: "Desenvolvedor backend",

  github: {
    usuario: "daviribrito",
    // Só os repositórios desta lista aparecem na aba Commits, nesta ordem.
    // Para esconder um projeto, basta tirá-lo da lista.
    repositorios: [
      {
        nome: "GesToque",
        resumo: "Gestão de estoque com previsão de compras por dia da semana, feriados e sazonalidade. Node.js, PostgreSQL, 2FA e app Android.",
        // Opcional: imagem de capa (16:9) e link da demo.
        capa: "assets/projetos/gestoque-capa.webp",
        capaAlt: "Capa do GesToque: tela de estoque no celular, previsão de compra e login com 2FA.",
        demo: "https://daviribrito.github.io/GesToque"
      },
      {
        nome: "PlanLifeDRB",
        resumo: "Sistema pessoal de rotina, agenda, hábitos, finanças e cofre de senhas com assistente de IA. React, TypeScript, Fastify, PostgreSQL (Supabase) com RLS e Vercel.",
        capa: "assets/projetos/planlifedrb-capa.webp",
        capaAlt: "Capa do PlanLifeDRB: tela Hoje no celular com agenda e hábitos, meta de reserva, cofre de senhas com 2FA e assistente de IA.",
        demo: "https://daviribrito.github.io/PlanLifeDRB-Demo/"
      }
    ],
    commitsPorRepositorio: 8
  },

  // Cada tópico do roadmap vira uma nota no repositório tech-notes, em
  // <pasta>/<fase>/<id>.md. A sincronização roda pela GitHub Action do tech-notes.
  techNotes: {
    repositorio: "daviribrito/tech-notes",
    branch: "main",
    pasta: "roadmap"
  },

  links: {
    github: "https://github.com/daviribrito",
    linkedin: "https://www.linkedin.com/in/daviribrito/",
    email: "mailto:d4v1.brito007@gmail.com"
  }
};
