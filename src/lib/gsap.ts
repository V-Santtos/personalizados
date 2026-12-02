"use client";
// Registro único dos plugins GSAP do projeto.
// Importar sempre daqui: `import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap"`.
// Plugin novo? Registrar aqui — nunca dentro de componente.
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Animação só roda pra quem NÃO pediu movimento reduzido.
// Quem pediu vê o site parado e completo — por isso o conteúdo nasce visível no CSS.
// Uso: gsap.matchMedia().add(MOTION_OK, () => { gsap.from(".titulo", { y: 40, opacity: 0 }); });
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

export { gsap, ScrollTrigger, useGSAP };
