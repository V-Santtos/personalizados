"use client";
import { useEffect, useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import type { Produto } from "@/types/montagem";
import { linkWhatsApp } from "../pedido";
import type { Montagem } from "../use-montagem";
import { LinhaPassos } from "./LinhaPassos";
import { PassoAtual } from "./PassoAtual";

const PRODUTOS: { id: Produto; nome: string }[] = [
  { id: "caixa", nome: "Caixa" },
  { id: "vela", nome: "Vela" },
];
const PRINCIPAL =
  "grid min-h-12 flex-1 cursor-pointer place-items-center rounded-full bg-tom px-6 text-center font-medium text-sobre-tom transition-[background-color,filter] duration-500 hover:brightness-110";

export function Painel({ m }: { m: Montagem }) {
  const conteudo = useRef<HTMLDivElement>(null);
  const painel = useRef<HTMLDivElement>(null);
  const anterior = useRef(m.passo);
  const ultimo = m.passo === m.passos.length - 1;

  // No celular a prévia fica presa no topo: cada passo novo começa logo abaixo dela.
  useEffect(() => {
    if (anterior.current === m.passo) return;
    anterior.current = m.passo;
    if (!window.matchMedia("(min-width: 64rem)").matches)
      painel.current?.scrollIntoView({ block: "start" });
  }, [m.passo]);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from(conteudo.current, {
          x: 18,
          opacity: 0,
          duration: 0.45,
          ease: "power3.out",
          clearProps: "all",
        });
      });
    },
    { dependencies: [m.passo, m.produto], revertOnUpdate: true },
  );

  return (
    <div
      ref={painel}
      className="flex scroll-mt-[52svh] flex-col px-5 pt-5 lg:col-start-2 lg:px-12 lg:pt-0 xl:px-16"
    >
      <div
        className="mb-3 flex gap-6 border-b border-risco"
        role="group"
        aria-label="Produto"
      >
        {PRODUTOS.map((p) => (
          <button
            key={p.id}
            type="button"
            aria-pressed={m.produto === p.id}
            onClick={() => m.trocarProduto(p.id)}
            className="-mb-px min-h-11 cursor-pointer border-b-2 border-transparent font-display text-xl text-tinta-suave transition-colors hover:text-tinta aria-pressed:border-tom aria-pressed:text-tinta"
          >
            {p.nome}
          </button>
        ))}
      </div>
      <LinhaPassos m={m} />

      <div ref={conteudo} className="flex-1 pt-6 pb-8">
        <PassoAtual m={m} />
      </div>

      <div className="sticky bottom-0 z-20 -mx-5 border-t border-risco bg-papel px-5 py-3 lg:mx-0 lg:px-0 lg:py-4">
        <div className="flex items-center gap-3">
          {m.passo > 0 && (
            <button
              type="button"
              onClick={() => m.irPara(m.passo - 1)}
              className="min-h-12 cursor-pointer px-3 text-tinta-suave transition-colors hover:text-tinta"
            >
              Voltar
            </button>
          )}
          {ultimo ? (
            <a
              href={linkWhatsApp(m)}
              target="_blank"
              rel="noreferrer"
              className={PRINCIPAL}
            >
              Pedir orçamento no WhatsApp
            </a>
          ) : (
            <button
              type="button"
              onClick={() => m.irPara(m.passo + 1)}
              className={PRINCIPAL}
            >
              Continuar para {m.passos[m.passo + 1].toLowerCase()}
            </button>
          )}
        </div>
        <a
          href={linkWhatsApp(m, true)}
          target="_blank"
          rel="noreferrer"
          className="mx-auto mt-1 block w-fit py-1.5 text-sm text-tinta-suave underline decoration-risco underline-offset-4 hover:text-tinta"
        >
          Quero algo diferente
        </a>
      </div>
    </div>
  );
}
