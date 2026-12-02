import { nomeDoItem } from "../pedido";
import type { Montagem } from "../use-montagem";
import { ItemNoNicho } from "./ItemNoNicho";

/** Os nichos são clicáveis na própria foto: tocar num deles escolhe onde o item entra. */
export function Nichos({ m, tecido }: { m: Montagem; tecido: string }) {
  const escolhendo = m.passos[m.passo] === "Recheio";
  return m.formato.nichos.map((nicho) => {
    const [x, y, w, h] = nicho.area;
    const valor = m.caixa.recheio[nicho.id];
    const ativo = escolhendo && m.nichoAtivo === nicho.id;
    return (
      <button
        key={nicho.id}
        type="button"
        aria-pressed={ativo}
        aria-label={`${nicho.nome}: ${valor ? nomeDoItem(valor) : "vazio"}`}
        onClick={() => {
          if (!escolhendo) m.irPara(m.passos.indexOf("Recheio"));
          m.setNichoAtivo(nicho.id);
        }}
        style={{
          left: `${x}%`,
          top: `${y}%`,
          width: `${w}%`,
          height: `${h}%`,
        }}
        className="group absolute flex cursor-pointer items-end justify-center overflow-hidden outline-none"
      >
        {valor && <ItemNoNicho valor={valor} tecido={tecido} />}
        <span
          className={`absolute inset-[3%] rounded-etiqueta border-2 border-dashed transition-colors group-focus-visible:border-tom ${ativo ? "border-tom" : "border-transparent group-hover:border-tom/50"}`}
        />
        {escolhendo && !valor && (
          <span
            className={`absolute inset-0 m-auto grid size-8 place-items-center rounded-full text-xl leading-none transition-colors ${ativo ? "bg-tom text-sobre-tom" : "bg-papel text-tinta"}`}
          >
            +
          </span>
        )}
      </button>
    );
  });
}
