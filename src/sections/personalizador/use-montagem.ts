"use client";
import { useState } from "react";
import { CASAL, type Inspiracao } from "@/content/inspiracoes";
import { FORMATOS, ITENS, PASSOS } from "@/content/personalizador";
import type { Caixa, Casal, Produto, Vela } from "@/types/montagem";

export type Vista = "aberta" | "fechada";

const CAIXA_INICIAL: Caixa = {
  formato: "quatro",
  tecido: "esmeralda",
  recheio: {},
  estilo: "barra",
  linha: "tom",
  laco: "gaze",
  corLaco: "marfim",
};
const VELA_INICIAL: Vela = { flor: "peonia", cor: "rose" };

/** Estado inteiro da montagem. A tela só lê daqui e chama estas ações. */
export function useMontagem() {
  const [produto, setProduto] = useState<Produto>("caixa");
  const [passo, setPasso] = useState(0);
  const [vista, setVista] = useState<Vista>("aberta");
  const [casal, setCasal] = useState<Casal>(CASAL);
  const [caixa, setCaixa] = useState<Caixa>(CAIXA_INICIAL);
  const [vela, setVela] = useState<Vela>(VELA_INICIAL);
  const [nichoAtivo, setNichoAtivo] = useState("a");
  const [quantidade, setQuantidade] = useState(8);

  const passos: readonly string[] = PASSOS[produto];
  const formato = FORMATOS.find((f) => f.id === caixa.formato)!;

  function irPara(indice: number) {
    const nome = passos[indice];
    if (!nome) return;
    setPasso(indice);
    setVista(nome === "Laço" ? "fechada" : "aberta");
  }

  function trocarProduto(novo: Produto) {
    setProduto(novo);
    setPasso(0);
    setVista("aberta");
  }

  function mudarCaixa(parte: Partial<Caixa>) {
    setCaixa((antes) => ({ ...antes, ...parte }));
  }

  function mudarVela(parte: Partial<Vela>) {
    setVela((antes) => ({ ...antes, ...parte }));
  }

  // Ao trocar o formato, só continua na caixa o que cabe no nicho novo.
  function mudarFormato(id: string) {
    const novo = FORMATOS.find((f) => f.id === id)!;
    const recheio: Caixa["recheio"] = {};
    for (const nicho of novo.nichos) {
      const valor = caixa.recheio[nicho.id];
      const item = ITENS.find((i) => i.id === valor);
      if (valor && (!item || item.cabe.includes(nicho.tipo)))
        recheio[nicho.id] = valor;
    }
    mudarCaixa({ formato: id, recheio });
    setNichoAtivo("a");
  }

  function porNoNicho(valor?: string) {
    const recheio = { ...caixa.recheio };
    if (valor) recheio[nichoAtivo] = valor;
    else delete recheio[nichoAtivo];
    mudarCaixa({ recheio });
    const vazio = formato.nichos.find((n) => !recheio[n.id]);
    if (valor && vazio) setNichoAtivo(vazio.id);
  }

  function usarInspiracao(escolhida: Inspiracao) {
    setCasal(CASAL);
    if (escolhida.produto === "caixa") setCaixa(escolhida.montagem);
    else setVela(escolhida.montagem);
    setProduto(escolhida.produto);
    setNichoAtivo("a");
    setPasso(PASSOS[escolhida.produto].length - 1);
    setVista("aberta");
  }

  return {
    produto,
    passo,
    passos,
    vista,
    casal,
    caixa,
    vela,
    formato,
    nichoAtivo,
    quantidade,
    irPara,
    trocarProduto,
    mudarCaixa,
    mudarVela,
    mudarFormato,
    porNoNicho,
    usarInspiracao,
    setVista,
    setCasal,
    setNichoAtivo,
    setQuantidade,
  };
}

export type Montagem = ReturnType<typeof useMontagem>;
