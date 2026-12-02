import Image from "next/image";
import { CamadaTingida } from "@/components/ui/CamadaTingida";
import { ITENS } from "@/content/personalizador";
import { textoLivre } from "../pedido";

// Altura de cada item em relação ao nicho, para manter a proporção entre eles.
const ESCALA: Record<string, string> = {
  espumante: "h-full",
  whisky: "h-[80%]",
  necessaire: "h-full",
  gravata: "h-[92%]",
  caixinha: "h-[98%]",
  batom: "h-[86%]",
};

export function ItemNoNicho({
  valor,
  tecido,
}: {
  valor: string;
  tecido: string;
}) {
  const livre = textoLivre(valor);
  if (livre !== undefined)
    return (
      <span className="m-auto grid h-[80%] w-[86%] place-items-center overflow-hidden rounded-etiqueta border border-dashed border-tinta/50 bg-papel/80 p-1 text-center text-[clamp(9px,1.8cqw,13px)] leading-tight text-tinta">
        {livre}
      </span>
    );
  const item = ITENS.find((i) => i.id === valor);
  if (!item) return null;
  const classe = `${ESCALA[item.id]} w-full object-contain object-bottom sombra-no-nicho`;
  const src = `/personalizador/itens/${item.id}`;
  if (item.tingido)
    return <CamadaTingida src={src} tecido={tecido} className={classe} />;
  return (
    <Image
      src={`${src}.webp`}
      alt=""
      width={560}
      height={900}
      unoptimized
      className={classe}
    />
  );
}
