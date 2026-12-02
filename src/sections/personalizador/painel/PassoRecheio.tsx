import Image from "next/image";
import { type FormEvent } from "react";
import { CamadaTingida } from "@/components/ui/CamadaTingida";
import { ITENS, TECIDOS } from "@/content/personalizador";
import { textoLivre } from "../pedido";
import type { Montagem } from "../use-montagem";

const MINIATURA = "h-20 w-full object-contain";

export function PassoRecheio({ m }: { m: Montagem }) {
  const nicho = m.formato.nichos.find((n) => n.id === m.nichoAtivo)!;
  const valor = m.caixa.recheio[nicho.id];
  const tecido = TECIDOS.find((t) => t.id === m.caixa.tecido)!.hex;
  const livre = textoLivre(valor);

  function levarOMeu(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const campo = new FormData(evento.currentTarget).get("meu");
    const texto = String(campo ?? "").trim();
    if (texto) m.porNoNicho(`meu:${texto}`);
  }

  return (
    <div className="space-y-7">
      <div>
        <div className="mb-3 flex items-baseline justify-between gap-4">
          <h3 className="font-medium" aria-live="polite">
            {nicho.nome}
          </h3>
          {valor && (
            <button
              type="button"
              onClick={() => m.porNoNicho()}
              className="min-h-8 cursor-pointer text-sm text-tinta-suave underline decoration-risco underline-offset-4 hover:text-tinta"
            >
              Esvaziar nicho
            </button>
          )}
        </div>
        <div className="grid grid-cols-3 gap-3">
          {ITENS.filter((i) => i.cabe.includes(nicho.tipo)).map((item) => {
            const src = `/personalizador/itens/${item.id}`;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={valor === item.id}
                onClick={() => m.porNoNicho(item.id)}
                className="cursor-pointer rounded-etiqueta bg-cenario-claro/55 px-2 pt-3 pb-2 text-sm leading-tight outline-2 outline-offset-2 outline-transparent transition-colors outline-dashed hover:bg-cenario-claro focus-visible:outline-tom aria-pressed:outline-tom"
              >
                {item.tingido ? (
                  <CamadaTingida
                    src={src}
                    tecido={tecido}
                    className={MINIATURA}
                  />
                ) : (
                  <Image
                    src={`${src}.webp`}
                    alt=""
                    width={160}
                    height={160}
                    className={MINIATURA}
                  />
                )}
                <span className="mt-2 block">{item.nome}</span>
              </button>
            );
          })}
        </div>
      </div>

      <form key={`${nicho.id}${livre ?? ""}`} onSubmit={levarOMeu}>
        <label htmlFor="meu" className="block font-medium">
          Vou levar o meu
        </label>
        <p id="meu-ajuda" className="mt-0.5 text-sm text-tinta-suave">
          Diga o que é e a medida. A caixa é feita para caber.
        </p>
        <div className="mt-2 flex gap-3">
          <input
            id="meu"
            name="meu"
            maxLength={40}
            defaultValue={livre}
            aria-describedby="meu-ajuda"
            placeholder="Taça, 22 cm"
            className="min-h-11 min-w-0 flex-1 border-b border-tinta-suave bg-transparent outline-none placeholder:text-tinta-suave focus:border-b-2 focus:border-tom"
          />
          <button
            type="submit"
            className="min-h-11 cursor-pointer rounded-full border border-tom px-5 text-tom transition-colors hover:bg-tom hover:text-sobre-tom"
          >
            Colocar
          </button>
        </div>
      </form>
    </div>
  );
}
