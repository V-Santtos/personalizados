import { CamadaTingida } from "@/components/ui/CamadaTingida";
import { CORES_LACO, LINHAS, TECIDOS } from "@/content/personalizador";
import { dataCurta } from "../pedido";
import type { Montagem } from "../use-montagem";
import { Monograma } from "./Monograma";
import { Nichos } from "./Nichos";

const CENA =
  "absolute inset-0 ease-tecido motion-safe:transition-[opacity,translate] motion-safe:duration-700";

export function CenaCaixa({ m }: { m: Montagem }) {
  const { caixa, casal, formato } = m;
  const tecido = TECIDOS.find((t) => t.id === caixa.tecido)!;
  const laco = CORES_LACO.find((c) => c.id === caixa.corLaco)!;
  const linha = LINHAS.find((l) => l.id === caixa.linha)!;
  const fechada = m.vista === "fechada";
  const letras = {
    a: casal.nome1.trim().charAt(0).toUpperCase(),
    b: casal.nome2.trim().charAt(0).toUpperCase(),
    data: dataCurta(casal.data),
    estilo: caixa.estilo,
  };

  return (
    <>
      <div className={`${CENA} ${fechada ? "opacity-0" : ""}`} inert={fechada}>
        <CamadaTingida
          src={`/personalizador/caixa/${caixa.formato}`}
          tecido={tecido.hex}
          className="absolute inset-0 size-full"
          rotulo={`Caixa aberta em tecido ${tecido.nome}, ${formato.nome.toLowerCase()}`}
        />
        <Monograma
          {...letras}
          linha={linha.hex || tecido.tom}
          className="absolute top-[16%] left-[33%] w-[32%]"
        />
        <Nichos m={m} tecido={tecido.hex} />
      </div>

      <div
        className={`${CENA} ${fechada ? "" : "-translate-y-[3%] opacity-0"}`}
        inert={!fechada}
      >
        <CamadaTingida
          src={`/personalizador/caixa/fechada-${caixa.laco}`}
          tecido={tecido.hex}
          destaque={laco.hex}
          className="absolute inset-0 size-full"
          rotulo={`Caixa fechada em tecido ${tecido.nome} com laço ${laco.nome}`}
        />
        {caixa.laco === "fita" && (
          <Monograma
            {...letras}
            linha={linha.id === "dourado" ? linha.hex : laco.hex}
            className="absolute top-[54%] left-[35%] w-[28%] scale-y-[0.82]"
          />
        )}
      </div>
    </>
  );
}
