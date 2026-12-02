import { useId } from "react";
import type { EstiloId } from "@/content/personalizador";

type Props = {
  a: string;
  b: string;
  data?: string;
  estilo: EstiloId;
  linha: string;
  className?: string;
};

// Um ramo: haste e folhas. O segundo é o mesmo, girado para o canto oposto.
const RAMO =
  "M0 0C3-20 10-40 26-58l1.500 1.200C13-38 5-19 2 0ZM3-14C-10-16-17-25-17-37-5-34 3-26 3-14ZM5-20C5-32 13-40 26-42 25-30 17-21 5-20ZM11-34C0-38-4-47-2-59 8-54 13-45 11-34ZM15-40C17-51 26-57 38-57 35-46 27-40 15-40ZM24-55C17-62 17-71 23-80 30-72 31-63 24-55Z";

function Letras({ a, b, estilo }: Pick<Props, "a" | "b" | "estilo">) {
  if (estilo === "script")
    return (
      <g className="font-script" fontSize="132">
        <text x={b ? 112 : 150} y="138" textAnchor="middle">
          {a}
        </text>
        <text x="186" y="168" textAnchor="middle">
          {b}
        </text>
      </g>
    );
  if (estilo === "ramos")
    return (
      <g className="font-bordado" fontSize="104">
        <text x={b ? 118 : 150} y="118" textAnchor="middle">
          {a}
        </text>
        <text x="178" y="152" textAnchor="middle">
          {b}
        </text>
        <path d={RAMO} transform="translate(66 172) rotate(-14)" />
        <path d={RAMO} transform="translate(232 58) rotate(166)" />
      </g>
    );
  return (
    <g className="font-bordado" fontSize="104">
      <text x={b ? 136 : 150} y="142" textAnchor={b ? "end" : "middle"}>
        {a}
      </text>
      {b && <rect x="148.5" y="54" width="3.4" height="104" />}
      <text x="164" y="142">
        {b}
      </text>
    </g>
  );
}

/** Iniciais bordadas: hachura de linha, relevo e sombra, tudo em SVG. */
export function Monograma(props: Props) {
  const { a, b, data, estilo, linha, className } = props;
  const id = useId();
  return (
    <svg viewBox="0 0 300 220" className={className} aria-hidden>
      <defs>
        <pattern
          id={`${id}fio`}
          width="2.6"
          height="2.6"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(38)"
        >
          <rect width="2.6" height="2.6" style={{ fill: linha }} />
          <rect width="2.6" height=".9" fill="white" opacity=".3" />
          <rect y="1.8" width="2.6" height=".8" fill="black" opacity=".24" />
        </pattern>
        <filter id={`${id}relevo`} x="-10%" y="-10%" width="120%" height="125%">
          <feDropShadow dx=".8" dy="1.5" stdDeviation="1" floodOpacity=".42" />
        </filter>
      </defs>
      <g
        fill={`url(#${id}fio)`}
        stroke={`url(#${id}fio)`}
        strokeWidth="1.4"
        filter={`url(#${id}relevo)`}
      >
        <Letras a={a} b={b} estilo={estilo} />
        {estilo === "ramos" && data && (
          <text
            x="150"
            y="204"
            textAnchor="middle"
            fontSize="23"
            letterSpacing="2"
            strokeWidth=".5"
            className="font-sans"
          >
            {data}
          </text>
        )}
      </g>
    </svg>
  );
}
