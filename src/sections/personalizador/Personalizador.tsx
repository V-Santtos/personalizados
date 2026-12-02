"use client";
import type { CSSProperties } from "react";
import {
  CORES_FLOR,
  SUBTITULO,
  TECIDOS,
  TITULO,
} from "@/content/personalizador";
import { Palco } from "./palco/Palco";
import { Painel } from "./painel/Painel";
import { useMontagem } from "./use-montagem";

export function Personalizador() {
  const m = useMontagem();
  // A seção inteira assume a cor que a noiva escolheu.
  const cor =
    m.produto === "caixa"
      ? TECIDOS.find((t) => t.id === m.caixa.tecido)!
      : CORES_FLOR.find((c) => c.id === m.vela.cor)!;
  const tema = { "--tom": cor.tom, "--sobre-tom": cor.sobre } as CSSProperties;

  return (
    <section
      id="personalizar"
      style={tema}
      aria-labelledby="personalizar-titulo"
      className="grid bg-papel lg:grid-cols-[minmax(0,1.32fr)_minmax(440px,1fr)] lg:grid-rows-[auto_1fr]"
    >
      <header className="px-5 pt-9 pb-6 lg:col-start-2 lg:px-12 lg:pt-10 lg:pb-5 xl:px-16">
        <h2
          id="personalizar-titulo"
          className="max-w-[26ch] font-display text-[clamp(1.9rem,2.4vw,2.35rem)] leading-[1.08] text-balance"
        >
          {TITULO[m.produto]}
        </h2>
        <p className="mt-3 max-w-[52ch] leading-relaxed text-pretty text-tinta-suave">
          {SUBTITULO}
        </p>
      </header>
      <div className="contents lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:block">
        <Palco m={m} />
      </div>
      <Painel m={m} />
    </section>
  );
}
