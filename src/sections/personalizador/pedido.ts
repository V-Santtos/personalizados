import {
  CORES_FLOR,
  CORES_LACO,
  ESTILOS,
  FLORES,
  ITENS,
  LACOS,
  LINHAS,
  TECIDOS,
} from "@/content/personalizador";
import type { Montagem } from "./use-montagem";

const nome = (lista: readonly { id: string; nome: string }[], id: string) =>
  lista.find((opcao) => opcao.id === id)?.nome ?? id;

export const textoLivre = (valor?: string) =>
  valor?.startsWith("meu:") ? valor.slice(4) : undefined;

export const nomeDoItem = (valor: string) =>
  textoLivre(valor) ?? nome(ITENS, valor);

export const dataCurta = (iso: string) => iso.split("-").reverse().join(".");

type Linha = { passo: number; titulo: string; valor: string };

/** Linhas do pedido; "passo" diz onde cada escolha é editada. */
export function resumo(m: Montagem): Linha[] {
  const casal = [m.casal.nome1, m.casal.nome2].filter(Boolean).join(" e ");
  const assinatura = [casal, dataCurta(m.casal.data)]
    .filter(Boolean)
    .join(", ");
  if (m.produto === "vela")
    return [
      { passo: 0, titulo: "Flor", valor: nome(FLORES, m.vela.flor) },
      { passo: 1, titulo: "Cor", valor: nome(CORES_FLOR, m.vela.cor) },
      { passo: 2, titulo: "Rótulo", valor: assinatura || "Sem rótulo" },
    ];
  const { caixa, formato } = m;
  const itens = formato.nichos
    .map((n) => caixa.recheio[n.id])
    .filter((v): v is string => Boolean(v))
    .map((v) =>
      textoLivre(v) ? `${nomeDoItem(v)} (levo o meu)` : nomeDoItem(v),
    );
  const bordado = `${nome(ESTILOS, caixa.estilo)}, linha ${nome(LINHAS, caixa.linha).toLowerCase()}`;
  const laco = `${nome(LACOS, caixa.laco)}, ${nome(CORES_LACO, caixa.corLaco).toLowerCase()}`;
  return [
    { passo: 0, titulo: "Formato", valor: formato.nome },
    { passo: 1, titulo: "Tecido", valor: nome(TECIDOS, caixa.tecido) },
    { passo: 2, titulo: "Recheio", valor: itens.join(", ") || "Vazia" },
    { passo: 3, titulo: "Iniciais", valor: assinatura || "Sem iniciais" },
    { passo: 3, titulo: "Bordado", valor: bordado },
    { passo: 4, titulo: "Laço", valor: laco },
  ];
}

// Sem número, o WhatsApp abre e deixa escolher o contato. No site real entra o da loja.
const NUMERO_LOJA = "";

export function linkWhatsApp(m: Montagem, diferente = false) {
  const peca = m.produto === "caixa" ? "uma caixa" : "uma vela";
  const texto = [
    diferente
      ? "Oi! Quero algo diferente do que está no site. Montei até aqui:"
      : `Oi! Montei ${peca} no site e quero um orçamento:`,
    "",
    ...resumo(m).map((l) => `${l.titulo}: ${l.valor}`),
    `Quantidade: ${m.quantidade}`,
  ].join("\n");
  return `https://wa.me/${NUMERO_LOJA}?text=${encodeURIComponent(texto)}`;
}
