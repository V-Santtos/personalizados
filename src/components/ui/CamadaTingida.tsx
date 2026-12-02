"use client";
import { useEffect, useRef } from "react";
import { gsap, MOTION_OK } from "@/lib/gsap";
import { carregarFontes, hexParaRgb, tingir, type RGB } from "@/lib/tint";

type Props = {
  src: string;
  tecido?: string;
  destaque?: string;
  className?: string;
  rotulo?: string;
};
type Estado = { src: string; tecido: RGB; destaque: RGB };

const NEUTRO = "#808080";

/** Foto que troca de cor em tempo real: o tingimento atravessa o tecido. */
export function CamadaTingida(props: Props) {
  const { src, tecido = NEUTRO, destaque = NEUTRO, className, rotulo } = props;
  const canvas = useRef<HTMLCanvasElement>(null);
  const atual = useRef<Estado | null>(null);

  useEffect(() => {
    const alvo: Estado = {
      src,
      tecido: hexParaRgb(tecido),
      destaque: hexParaRgb(destaque),
    };
    let ativo = true;
    let tween: gsap.core.Tween | undefined;
    let medida: ResizeObserver | undefined;

    carregarFontes(src).then((fontes) => {
      const tela = canvas.current;
      if (!ativo || !tela) return;
      const de = atual.current?.src === src ? atual.current : alvo;
      const animar = de !== alvo && window.matchMedia(MOTION_OK).matches;
      const passo = { t: animar ? 0 : 1 };
      const desenhar = () =>
        tingir(tela, fontes, {
          tecido: [de.tecido, alvo.tecido],
          destaque: [de.destaque, alvo.destaque],
          avanco: passo.t,
        });
      atual.current = alvo;
      desenhar();
      medida = new ResizeObserver(desenhar);
      medida.observe(tela);
      if (!animar) return;
      tween = gsap.to(passo, {
        t: 1,
        duration: 0.9,
        ease: "power2.inOut",
        onUpdate: desenhar,
      });
    });

    return () => {
      ativo = false;
      tween?.kill();
      medida?.disconnect();
    };
  }, [src, tecido, destaque]);

  return (
    <canvas
      ref={canvas}
      className={className}
      role={rotulo ? "img" : undefined}
      aria-label={rotulo}
      aria-hidden={rotulo ? undefined : true}
    />
  );
}
