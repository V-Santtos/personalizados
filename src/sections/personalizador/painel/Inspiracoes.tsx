import Image from "next/image";
import { INSPIRACOES } from "@/content/inspiracoes";
import type { Montagem } from "../use-montagem";

export function Inspiracoes({ m }: { m: Montagem }) {
  const opcoes = INSPIRACOES.filter((i) => i.produto === m.produto);
  return (
    <div>
      <h3 className="mb-3 font-medium">Ou comece por uma pronta</h3>
      <div className="flex flex-wrap gap-x-6 gap-y-3">
        {opcoes.map((inspiracao) => (
          <button
            key={inspiracao.id}
            type="button"
            onClick={() => m.usarInspiracao(inspiracao)}
            className="group flex cursor-pointer items-center gap-3 text-left"
          >
            <Image
              src={inspiracao.foto}
              alt=""
              width={128}
              height={160}
              className="h-16 w-14 rounded-etiqueta object-cover"
            />
            <span className="border-b border-risco transition-colors group-hover:border-tom">
              {inspiracao.nome}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
