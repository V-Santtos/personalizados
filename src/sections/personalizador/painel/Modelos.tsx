import { CamadaTingida } from "@/components/ui/CamadaTingida";

type Modelo = { id: string; nome: string; detalhe?: string };
type Props = {
  titulo: string;
  opcoes: Modelo[];
  valor: string;
  aoEscolher: (id: string) => void;
  /** pasta + prefixo da foto; o id do modelo completa o caminho */
  foto: string;
  tecido?: string;
  destaque?: string;
  recorte?: string;
};

/** Escolha entre modelos. As miniaturas já aparecem nas cores escolhidas. */
export function Modelos(props: Props) {
  const { titulo, opcoes, valor, aoEscolher, foto, tecido, destaque } = props;
  return (
    <fieldset>
      <legend className="mb-3 font-medium">{titulo}</legend>
      <div className="grid grid-cols-2 gap-4">
        {opcoes.map((opcao) => (
          <label key={opcao.id} className="group cursor-pointer">
            <input
              type="radio"
              name={titulo}
              value={opcao.id}
              checked={valor === opcao.id}
              onChange={() => aoEscolher(opcao.id)}
              className="peer sr-only"
            />
            <span className="block overflow-hidden rounded-etiqueta outline-2 outline-offset-3 outline-transparent transition-[outline-color] outline-dashed group-hover:outline-risco peer-checked:outline-tom peer-focus-visible:outline-tom peer-focus-visible:outline-solid">
              <CamadaTingida
                src={`${foto}${opcao.id}`}
                tecido={tecido}
                destaque={destaque}
                className={`aspect-[4/3] w-full object-cover ${props.recorte ?? ""}`}
              />
            </span>
            <span className="mt-3 block font-medium peer-checked:text-tom">
              {opcao.nome}
            </span>
            {opcao.detalhe && (
              <span className="block text-sm leading-snug text-tinta-suave">
                {opcao.detalhe}
              </span>
            )}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
