// Montagens prontas para começar. A miniatura é uma captura da própria prévia.
import type { Caixa, Casal, Vela } from "@/types/montagem";

type Base = { id: string; nome: string; foto: string };
export type Inspiracao =
  | (Base & { produto: "caixa"; montagem: Caixa })
  | (Base & { produto: "vela"; montagem: Vela });

// Casal fictício: nenhum nome das fotos da loja é usado.
export const CASAL: Casal = {
  nome1: "Helena",
  nome2: "Caio",
  data: "2027-09-18",
};

export const INSPIRACOES: Inspiracao[] = [
  {
    id: "jardim",
    nome: "Jardim",
    foto: "/personalizador/inspiracoes/previa-jardim.webp",
    produto: "caixa",
    montagem: {
      formato: "quatro",
      tecido: "esmeralda",
      recheio: { a: "espumante", b: "necessaire", c: "batom", d: "gravata" },
      estilo: "barra",
      linha: "tom",
      laco: "gaze",
      corLaco: "marfim",
    },
  },
  {
    id: "fim-de-tarde",
    nome: "Fim de tarde",
    foto: "/personalizador/inspiracoes/previa-fim-de-tarde.webp",
    produto: "caixa",
    montagem: {
      formato: "tres",
      tecido: "terracota",
      recheio: { a: "whisky", b: "necessaire", c: "caixinha" },
      estilo: "ramos",
      linha: "tom",
      laco: "fita",
      corLaco: "marfim",
    },
  },
  {
    id: "petala",
    nome: "Pétala",
    foto: "/personalizador/inspiracoes/previa-petala.webp",
    produto: "vela",
    montagem: { flor: "frangipani", cor: "rose" },
  },
];
