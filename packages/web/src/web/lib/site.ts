/**
 * Conteúdo institucional da Protect Engenharia.
 * Apenas informação oficial verificada — não adicionar métricas, quantidades,
 * certificações ou números de obras/clientes/laudos.
 */

export const PHONE_DISPLAY = "+55 71 98235-7402";
export const PHONE_HREF = "tel:+5571982357402";

export const CTA_PRIMARY = {
  label: "Solicitar avaliação técnica",
  to: "/solicitar-avaliacao",
} as const;

export const CTA_SECONDARY = {
  label: "Conhecer serviços técnicos",
  to: "/servicos",
} as const;

/** Navegação principal (desktop). Parcerias sai daqui e vive no menu secundário. */
export const PRIMARY_NAV = [
  { label: "Início", to: "/" },
  { label: "Serviços", to: "/servicos", hasMenu: true },
  { label: "Pacotes Técnicos", to: "/pacotes-tecnicos" },
  { label: "Cases Técnicos", to: "/cases" },
  { label: "Sobre", to: "/sobre" },
  { label: "Contato", to: "/contato" },
] as const;

/** Painel do dropdown de Serviços — rotula a atuação técnica real da Protect. */
export const SERVICES_MENU = [
  {
    label: "Diagnóstico de infiltrações",
    hint: "Investigação da origem antes da intervenção",
    to: "/servicos",
  },
  {
    label: "Inspeção e patologias",
    hint: "Leitura técnica de fachadas, coberturas e estruturas",
    to: "/servicos",
  },
  {
    label: "Impermeabilização",
    hint: "Especificação do sistema adequado ao caso",
    to: "/servicos",
  },
  {
    label: "Documentação técnica",
    hint: "Registro, escopo e memorial de intervenção",
    to: "/servicos",
  },
  {
    label: "Intervenções e gestão de obra",
    hint: "Execução orientada por engenharia",
    to: "/servicos",
  },
] as const;

/** Menu secundário — mantém os destinos fora da navegação principal acessíveis. */
export const SECONDARY_NAV = [
  { label: "Parcerias", to: "/parcerias" },
  { label: "Painel", to: "/painel" },
] as const;

/** Trilho de credibilidade — três sinais, todos verificáveis. */
export const CREDIBILITY = [
  { primary: "Eng. Civil André Souza Amorim", secondary: "CREA-BA 3000191857" },
  {
    primary: "Salvador · Região Metropolitana",
    secondary: "Litoral Norte da Bahia",
  },
  {
    primary: "Investigação da causa",
    secondary: "antes da intervenção",
  },
] as const;

export const ROTATING_LINES = [
  "diagnostique corretamente.",
  "investigue a origem.",
  "defina a solução técnica.",
  "evite retrabalho.",
  "proteja seu patrimônio.",
] as const;

/** Destinos que existem como stub leve apenas para demonstrar a navegação. */
export const STUB_ROUTES = [
  { path: "/servicos", title: "Serviços Técnicos" },
  { path: "/solicitar-avaliacao", title: "Solicitar Avaliação Técnica" },
  { path: "/pacotes-tecnicos", title: "Pacotes Técnicos" },
  { path: "/cases", title: "Cases Técnicos" },
  { path: "/sobre", title: "Sobre" },
  { path: "/contato", title: "Contato" },
  { path: "/parcerias", title: "Parcerias" },
  { path: "/painel", title: "Painel" },
] as const;
