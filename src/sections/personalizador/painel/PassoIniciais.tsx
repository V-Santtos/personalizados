import { ESTILOS, LINHAS, TECIDOS } from "@/content/personalizador";
import { Monograma } from "../palco/Monograma";
import { dataCurta } from "../pedido";
import type { Montagem } from "../use-montagem";
import { Amostras } from "./Amostras";

const CAMPO =
  "mt-1 min-h-11 w-full border-b border-tinta-suave bg-transparent outline-none focus:border-b-2 focus:border-tom";

/** Nomes e data servem à caixa e à vela; estilo e linha, só ao bordado da caixa. */
export function PassoIniciais({ m }: { m: Montagem }) {
  const { casal, caixa } = m;
  const tecido = TECIDOS.find((t) => t.id === caixa.tecido)!;
  const linhas = LINHAS.map((l) => ({ ...l, hex: l.hex || tecido.tom }));
  const linha = linhas.find((l) => l.id === caixa.linha)!.hex;

  return (
    <div className="space-y-7">
      <div className="grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
        <label>
          Primeiro nome
          <input
            className={CAMPO}
            maxLength={14}
            value={casal.nome1}
            onChange={(e) => m.setCasal({ ...casal, nome1: e.target.value })}
          />
        </label>
        <label>
          Segundo nome
          <input
            className={CAMPO}
            maxLength={14}
            value={casal.nome2}
            onChange={(e) => m.setCasal({ ...casal, nome2: e.target.value })}
          />
        </label>
        <label>
          Data
          <input
            type="date"
            className={CAMPO}
            value={casal.data}
            onChange={(e) => m.setCasal({ ...casal, data: e.target.value })}
          />
        </label>
      </div>

      {m.produto === "caixa" && (
        <>
          <fieldset>
            <legend className="mb-3 font-medium">Desenho do bordado</legend>
            <div className="grid grid-cols-3 gap-3">
              {ESTILOS.map((estilo) => (
                <label key={estilo.id} className="cursor-pointer text-center">
                  <input
                    type="radio"
                    name="estilo"
                    checked={caixa.estilo === estilo.id}
                    onChange={() => m.mudarCaixa({ estilo: estilo.id })}
                    className="peer sr-only"
                  />
                  <span className="block rounded-etiqueta bg-cenario-claro/55 p-2 outline-2 outline-offset-2 outline-transparent transition-colors outline-dashed peer-checked:outline-tom peer-focus-visible:outline-tom hover:bg-cenario-claro">
                    <Monograma
                      a={casal.nome1.trim().charAt(0).toUpperCase()}
                      b={casal.nome2.trim().charAt(0).toUpperCase()}
                      data={dataCurta(casal.data)}
                      estilo={estilo.id}
                      linha={linha}
                      className="w-full"
                    />
                  </span>
                  <span className="mt-2 block text-sm">{estilo.nome}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <Amostras
            titulo="Cor da linha"
            opcoes={linhas}
            valor={caixa.linha}
            aoEscolher={(id) => m.mudarCaixa({ linha: id })}
          />
        </>
      )}
    </div>
  );
}
