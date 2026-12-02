import {
  CORES_FLOR,
  CORES_LACO,
  FLORES,
  FORMATOS,
  LACOS,
  TECIDOS,
} from "@/content/personalizador";
import type { Montagem } from "../use-montagem";
import { Amostras } from "./Amostras";
import { Inspiracoes } from "./Inspiracoes";
import { Modelos } from "./Modelos";
import { PassoIniciais } from "./PassoIniciais";
import { PassoPedido } from "./PassoPedido";
import { PassoRecheio } from "./PassoRecheio";

export function PassoAtual({ m }: { m: Montagem }) {
  const { caixa, vela } = m;
  const tecido = TECIDOS.find((t) => t.id === caixa.tecido)!.hex;
  const laco = CORES_LACO.find((c) => c.id === caixa.corLaco)!.hex;
  const flor = CORES_FLOR.find((c) => c.id === vela.cor)!.hex;

  switch (m.passos[m.passo]) {
    case "Formato":
      return (
        <div className="space-y-8">
          <Modelos
            titulo="Como a caixa é dividida"
            opcoes={FORMATOS}
            valor={caixa.formato}
            aoEscolher={m.mudarFormato}
            foto="/personalizador/caixa/"
            tecido={tecido}
            recorte="object-[50%_88%]"
          />
          <Inspiracoes m={m} />
        </div>
      );
    case "Tecido":
      return (
        <Amostras
          titulo="Cor do linho"
          material="tecido"
          opcoes={TECIDOS}
          valor={caixa.tecido}
          aoEscolher={(id) => m.mudarCaixa({ tecido: id })}
        />
      );
    case "Recheio":
      return <PassoRecheio m={m} />;
    case "Laço":
      return (
        <div className="space-y-8">
          <Modelos
            titulo="Tipo de laço"
            opcoes={LACOS}
            valor={caixa.laco}
            aoEscolher={(id) => m.mudarCaixa({ laco: id })}
            foto="/personalizador/caixa/fechada-"
            tecido={tecido}
            destaque={laco}
            recorte="object-[50%_88%]"
          />
          <Amostras
            titulo="Cor do laço"
            opcoes={CORES_LACO}
            valor={caixa.corLaco}
            aoEscolher={(id) => m.mudarCaixa({ corLaco: id })}
          />
        </div>
      );
    case "Flor":
      return (
        <div className="space-y-8">
          <Modelos
            titulo="Flor esculpida na cera"
            opcoes={FLORES}
            valor={vela.flor}
            aoEscolher={(id) => m.mudarVela({ flor: id })}
            foto="/personalizador/vela/"
            destaque={flor}
            recorte="object-[50%_14%]"
          />
          <Inspiracoes m={m} />
        </div>
      );
    case "Cor":
      return (
        <Amostras
          titulo="Cor da flor"
          opcoes={CORES_FLOR}
          valor={vela.cor}
          aoEscolher={(id) => m.mudarVela({ cor: id })}
        />
      );
    case "Pedido":
      return <PassoPedido m={m} />;
    default:
      return <PassoIniciais m={m} />;
  }
}
