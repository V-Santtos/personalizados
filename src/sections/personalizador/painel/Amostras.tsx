type Amostra = { id: string; nome: string; hex: string };
type Props = {
  titulo: string;
  opcoes: Amostra[];
  valor: string;
  aoEscolher: (id: string) => void;
  /** tecido = retalho picotado com trama · liso = pastilha de fita, linha ou cera */
  material?: "tecido" | "liso";
};

export function Amostras(props: Props) {
  const { titulo, opcoes, valor, aoEscolher, material = "liso" } = props;
  const tecido = material === "tecido";
  return (
    <fieldset>
      <legend className="mb-3 font-medium">{titulo}</legend>
      <div
        className={`grid gap-x-3 gap-y-4 ${tecido ? "grid-cols-4" : "grid-cols-3 sm:grid-cols-6 lg:grid-cols-3 xl:grid-cols-6"}`}
      >
        {opcoes.map((opcao) => (
          <label
            key={opcao.id}
            className="group relative flex cursor-pointer flex-col items-center gap-1.5 text-center text-[13px] leading-tight"
          >
            <input
              type="radio"
              name={titulo}
              value={opcao.id}
              checked={valor === opcao.id}
              onChange={() => aoEscolher(opcao.id)}
              className="peer sr-only"
            />
            <span className="w-full rounded-etiqueta transition-transform duration-300 ease-tecido group-hover:-translate-y-0.5 peer-checked:-translate-y-1 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-tom">
              <span
                style={{ backgroundColor: opcao.hex }}
                className={`block w-full ${tecido ? "h-16 trama picote lg:h-18" : "h-11 rounded-full"}`}
              />
            </span>
            <span className="border-b-2 border-dashed border-transparent pb-0.5 text-tinta-suave peer-checked:border-tom peer-checked:font-semibold peer-checked:text-tinta">
              {opcao.nome}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
