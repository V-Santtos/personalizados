import { AVISO_PREVIA } from "@/content/personalizador";
import type { Montagem, Vista } from "../use-montagem";
import { CenaCaixa } from "./CenaCaixa";
import { CenaVela } from "./CenaVela";

const ABAS: { vista: Vista; rotulo: string }[] = [
  { vista: "aberta", rotulo: "Aberta" },
  { vista: "fechada", rotulo: "Fechada" },
];

export function Palco({ m }: { m: Montagem }) {
  return (
    <div className="sticky top-0 z-10 h-[52svh] overflow-hidden cenario lg:h-svh lg:min-h-[640px]">
      <div className="[container-type:size] absolute inset-x-0 top-0 bottom-11 grid place-items-center lg:bottom-20">
        <div className="@container relative aspect-[4/5] w-[min(100cqw,80cqh)] dissolve">
          {m.produto === "caixa" ? <CenaCaixa m={m} /> : <CenaVela m={m} />}
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-2 flex flex-col items-center gap-2 px-4 lg:bottom-5">
        {m.produto === "caixa" && (
          <div
            className="flex rounded-full bg-papel p-1"
            role="group"
            aria-label="Ver a peça"
          >
            {ABAS.map((aba) => (
              <button
                key={aba.vista}
                type="button"
                aria-pressed={m.vista === aba.vista}
                onClick={() => m.setVista(aba.vista)}
                className="min-h-9 cursor-pointer rounded-full px-4 text-sm transition-colors aria-pressed:bg-tom aria-pressed:text-sobre-tom"
              >
                {aba.rotulo}
              </button>
            ))}
          </div>
        )}
        <p className="hidden text-xs text-tinta lg:block">
          {AVISO_PREVIA[m.produto]}
        </p>
      </div>
    </div>
  );
}
