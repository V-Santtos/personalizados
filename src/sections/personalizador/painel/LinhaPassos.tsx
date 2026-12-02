import type { Montagem } from "../use-montagem";

/** Progresso como costura: a agulha puxa a linha até o passo atual. */
export function LinhaPassos({ m }: { m: Montagem }) {
  const total = m.passos.length;
  const avanco = ((m.passo + 0.5) / total) * 100;
  return (
    <nav aria-label="Etapas da montagem">
      <ol className="flex">
        {m.passos.map((nome, i) => (
          <li key={nome} className="flex-1">
            <button
              type="button"
              aria-current={i === m.passo ? "step" : undefined}
              onClick={() => m.irPara(i)}
              className="min-h-11 w-full cursor-pointer text-[13px] text-tinta-suave transition-colors hover:text-tinta aria-[current=step]:font-semibold aria-[current=step]:text-tom sm:text-sm"
            >
              {nome}
            </button>
          </li>
        ))}
      </ol>
      <div className="relative h-4" aria-hidden>
        <span className="absolute inset-x-0 top-2 h-px pesponto text-risco" />
        <span
          style={{ width: `${avanco}%` }}
          className="absolute top-[7px] left-0 h-[3px] pesponto text-tom ease-tecido motion-safe:transition-[width] motion-safe:duration-700"
        />
        <svg
          viewBox="0 0 46 10"
          style={{ left: `${avanco}%` }}
          className="absolute top-[3.5px] h-2.5 w-11.5 text-tinta ease-tecido motion-safe:transition-[left] motion-safe:duration-700"
        >
          <path
            fill="currentColor"
            fillRule="evenodd"
            d="M0 5C0 3 3 2.6 8 2.8L46 5 8 7.200C3 7.400 0 7 0 5Zm3 0c0 .8 2 .9 6 .8V4.200C5 4.100 3 4.200 3 5Z"
          />
        </svg>
      </div>
    </nav>
  );
}
