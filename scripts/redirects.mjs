// Permanent (301) redirects, shared by next.config.ts (`npm run build`) and
// scripts/build-static.mjs, which writes them to out/_redirects for Cloudflare.

/** @type {{ source: string, destination: string }[]} */
export const redirects = [
  { source: "/labs", destination: "/tools" },
  { source: "/navigator", destination: "/lighthouse#suggested-path" },

  // The Brazilian Portuguese BA Playbooks were removed in Dec 2026. Each old
  // article URL goes to its English original, so shared links and Google
  // results don't land on a 404. The catch-all must stay last (Cloudflare
  // applies the first match).
  { source: "/pt-br/ba-playbooks/a-release-e-amanha-o-requisito-mudou-hoje", destination: "/ba-playbooks/release-tomorrow-requirement-changed-today" },
  { source: "/pt-br/ba-playbooks/a-story-esta-pronta-por-que-nao-conseguimos-liberar", destination: "/ba-playbooks/story-is-done-why-cant-we-release-it" },
  { source: "/pt-br/ba-playbooks/a-story-foi-arrastada-por-quatro-sprints", destination: "/ba-playbooks/story-carried-over-four-sprints" },
  { source: "/pt-br/ba-playbooks/ciclo-de-vida-da-operacao", destination: "/ba-playbooks/trade-lifecycle-playbook" },
  { source: "/pt-br/ba-playbooks/como-escrever-criterios-de-aceitacao", destination: "/ba-playbooks/acceptance-criteria-playbook" },
  { source: "/pt-br/ba-playbooks/como-escrever-sua-primeira-user-story", destination: "/ba-playbooks/first-time-writing-a-user-story" },
  { source: "/pt-br/ba-playbooks/defeito-ou-comportamento-esperado", destination: "/ba-playbooks/defect-vs-expected-behaviour" },
  { source: "/pt-br/ba-playbooks/dicas-de-jira-para-analistas-de-negocios", destination: "/ba-playbooks/jira-hacks-for-business-analysts" },
  { source: "/pt-br/ba-playbooks/dois-pms-duas-prioridades-diferentes", destination: "/ba-playbooks/two-pms-two-different-priorities" },
  { source: "/pt-br/ba-playbooks/dois-sistemas-mostram-numeros-diferentes", destination: "/ba-playbooks/two-systems-show-different-numbers" },
  { source: "/pt-br/ba-playbooks/funcionou-na-uat-por-que-falhou-em-producao", destination: "/ba-playbooks/uat-passed-production-failed" },
  { source: "/pt-br/ba-playbooks/guia-de-descoberta-de-novo-projeto", destination: "/ba-playbooks/new-project-discovery-playbook" },
  { source: "/pt-br/ba-playbooks/guia-de-levantamento-de-requisitos", destination: "/ba-playbooks/requirement-elicitation-playbook" },
  { source: "/pt-br/ba-playbooks/guia-de-rastreamento-front-to-back", destination: "/ba-playbooks/front-to-back-trade-trace-guide" },
  { source: "/pt-br/ba-playbooks/modelo-de-analise-de-impacto", destination: "/ba-playbooks/impact-analysis-template" },
  { source: "/pt-br/ba-playbooks/modelo-de-user-story-para-business-analyst", destination: "/ba-playbooks/business-analyst-user-story-template" },
  { source: "/pt-br/ba-playbooks/ninguem-consegue-reproduzir-o-problema-em-producao", destination: "/ba-playbooks/nobody-can-reproduce-the-production-issue" },
  { source: "/pt-br/ba-playbooks/o-batch-rodou-com-sucesso-por-que-os-dados-sumiram", destination: "/ba-playbooks/batch-ran-successfully-data-missing" },
  { source: "/pt-br/ba-playbooks/o-que-front-office-middle-office-e-back-office-fazem", destination: "/ba-playbooks/front-office-middle-office-back-office" },
  { source: "/pt-br/ba-playbooks/o-que-o-ba-deve-checar-antes-da-uat", destination: "/ba-playbooks/pre-uat-readiness-checklist" },
  { source: "/pt-br/ba-playbooks/o-requisito-mudou-no-meio-da-sprint", destination: "/ba-playbooks/requirement-changed-mid-sprint" },
  { source: "/pt-br/ba-playbooks/o-stakeholder-sumiu-no-meio-da-uat", destination: "/ba-playbooks/stakeholder-went-quiet-mid-uat" },
  { source: "/pt-br/ba-playbooks/primeira-vez-trabalhando-com-uma-api", destination: "/ba-playbooks/first-time-working-with-an-api" },
  { source: "/pt-br/ba-playbooks/quem-e-o-dono-do-requisito", destination: "/ba-playbooks/who-owns-the-requirement" },
  { source: "/pt-br/ba-playbooks/requisito-para-mudanca-regulatoria", destination: "/ba-playbooks/regulatory-change-requirement-playbook" },
  { source: "/pt-br/ba-playbooks/todo-mundo-quer-uma-coisa-diferente", destination: "/ba-playbooks/everyone-wants-something-different" },
  { source: "/pt-br", destination: "/ba-playbooks" },
  { source: "/pt-br/*", destination: "/ba-playbooks" },
];
