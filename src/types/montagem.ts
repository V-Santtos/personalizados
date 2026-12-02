import type { EstiloId } from "@/content/personalizador";

export type Produto = "caixa" | "vela";
export type Casal = { nome1: string; nome2: string; data: string };

// Cada nicho guarda o id de um item do catálogo ou "meu:texto livre".
export type Recheio = Record<string, string | undefined>;

export type Caixa = {
  formato: string;
  tecido: string;
  recheio: Recheio;
  estilo: EstiloId;
  linha: string;
  laco: string;
  corLaco: string;
};

export type Vela = { flor: string; cor: string };
