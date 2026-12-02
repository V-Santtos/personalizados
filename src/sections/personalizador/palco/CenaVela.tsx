import { useId } from "react";
import { CamadaTingida } from "@/components/ui/CamadaTingida";
import { CORES_FLOR } from "@/content/personalizador";
import { dataCurta } from "../pedido";
import type { Montagem } from "../use-montagem";

export function CenaVela({ m }: { m: Montagem }) {
  const id = useId();
  const cor = CORES_FLOR.find((c) => c.id === m.vela.cor)!;
  const { nome1, nome2, data } = m.casal;
  const nomes = [nome1.trim(), nome2.trim()].filter(Boolean).join(" e ");
  const [a, b] = [nome1, nome2].map((n) => n.trim().charAt(0).toUpperCase());
  return (
    <>
      <CamadaTingida
        src={`/personalizador/vela/${m.vela.flor}`}
        destaque={cor.hex}
        className="absolute inset-0 size-full"
        rotulo={`Vela com flores na cor ${cor.nome}`}
      />
      {/* o arco acompanha a curva do copo visto de cima */}
      <svg
        viewBox="0 0 300 190"
        className="absolute top-[53%] left-[25%] w-[48%] mix-blend-multiply"
        style={{ fill: cor.tom }}
        aria-hidden
      >
        <defs>
          <path id={`${id}n`} d="M10 112Q150 146 290 112" />
          <path id={`${id}d`} d="M10 142Q150 176 290 142" />
        </defs>
        <g className="font-bordado" fontSize="70">
          <text x={b ? 134 : 150} y="92" textAnchor={b ? "end" : "middle"}>
            {a}
          </text>
          <text x="166" y="92">
            {b}
          </text>
        </g>
        {a && b && (
          <path d="M149.3 36h1.4v22c3-4 9-1 7 4-1 3-5 6-7 8v24h-1.4V70c-2-2-6-5-7-8-2-5 4-8 7-4Z" />
        )}
        <text className="font-script" fontSize="33" textAnchor="middle">
          <textPath href={`#${id}n`} startOffset="50%">
            {nomes}
          </textPath>
        </text>
        <text
          className="font-sans"
          fontSize="13"
          letterSpacing="2"
          textAnchor="middle"
        >
          <textPath href={`#${id}d`} startOffset="50%">
            {dataCurta(data)}
          </textPath>
        </text>
      </svg>
    </>
  );
}
