import { resumo } from "../pedido";
import type { Montagem } from "../use-montagem";

const REDONDO =
  "grid size-11 cursor-pointer place-items-center rounded-full border border-risco text-xl transition-colors hover:border-tom";

export function PassoPedido({ m }: { m: Montagem }) {
  return (
    <div className="space-y-5">
      <dl>
        {resumo(m).map((linha) => (
          <div
            key={linha.titulo}
            className="flex items-baseline gap-4 border-b border-dashed border-risco py-2"
          >
            <dt className="w-18 shrink-0 text-sm text-tinta-suave">
              {linha.titulo}
            </dt>
            <dd className="flex-1 leading-snug">{linha.valor}</dd>
            <button
              type="button"
              onClick={() => m.irPara(linha.passo)}
              aria-label={`Trocar ${linha.titulo.toLowerCase()}`}
              className="min-h-8 cursor-pointer text-sm text-tom underline decoration-risco underline-offset-4 hover:decoration-tom"
            >
              Trocar
            </button>
          </div>
        ))}
      </dl>

      <div className="flex items-center justify-between gap-4">
        <span className="font-medium">Quantidade</span>
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Diminuir"
            className={REDONDO}
            onClick={() => m.setQuantidade(Math.max(1, m.quantidade - 1))}
          >
            −
          </button>
          <output className="w-8 text-center text-lg tabular-nums">
            {m.quantidade}
          </output>
          <button
            type="button"
            aria-label="Aumentar"
            className={REDONDO}
            onClick={() => m.setQuantidade(m.quantidade + 1)}
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}
