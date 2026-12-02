// Catálogo e textos do personalizador. Trocar produto, cor ou item é mexer só aqui.
export type Cor = {
  id: string;
  nome: string;
  hex: string;
  tom: string;
  sobre: string;
};

// hex = cor aplicada na foto · tom = versão legível usada em botões e textos
export const TECIDOS: Cor[] = [
  {
    id: "esmeralda",
    nome: "Esmeralda",
    hex: "#1e5040",
    tom: "#1f5240",
    sobre: "#ffffff",
  },
  {
    id: "oliva",
    nome: "Oliva",
    hex: "#6c7050",
    tom: "#565a3e",
    sobre: "#ffffff",
  },
  {
    id: "terracota",
    nome: "Terracota",
    hex: "#9a5840",
    tom: "#8a4830",
    sobre: "#ffffff",
  },
  {
    id: "vinho",
    nome: "Vinho",
    hex: "#702c38",
    tom: "#64242f",
    sobre: "#ffffff",
  },
  {
    id: "nevoa",
    nome: "Azul névoa",
    hex: "#73899a",
    tom: "#4c6273",
    sobre: "#ffffff",
  },
  {
    id: "grafite",
    nome: "Grafite",
    hex: "#45464a",
    tom: "#3a3b3f",
    sobre: "#ffffff",
  },
  {
    id: "areia",
    nome: "Areia",
    hex: "#c4b199",
    tom: "#715d45",
    sobre: "#ffffff",
  },
  {
    id: "offwhite",
    nome: "Off-white",
    hex: "#e9e1d4",
    tom: "#665548",
    sobre: "#ffffff",
  },
];

export const CORES_LACO: Cor[] = [
  {
    id: "marfim",
    nome: "Marfim",
    hex: "#ece4d6",
    tom: "#79634b",
    sobre: "#ffffff",
  },
  {
    id: "dourado",
    nome: "Dourado",
    hex: "#b8935a",
    tom: "#7d5f2f",
    sobre: "#ffffff",
  },
  {
    id: "rose",
    nome: "Rosé",
    hex: "#d0a09a",
    tom: "#8f5750",
    sobre: "#ffffff",
  },
  {
    id: "musgo",
    nome: "Musgo",
    hex: "#6f7548",
    tom: "#565a3e",
    sobre: "#ffffff",
  },
  {
    id: "cobre",
    nome: "Cobre",
    hex: "#b4603c",
    tom: "#8a4830",
    sobre: "#ffffff",
  },
  {
    id: "noite",
    nome: "Azul-noite",
    hex: "#35465c",
    tom: "#35465c",
    sobre: "#ffffff",
  },
];

export const CORES_FLOR: Cor[] = [
  {
    id: "rose",
    nome: "Rosé",
    hex: "#c98088",
    tom: "#8f4953",
    sobre: "#ffffff",
  },
  {
    id: "marfim",
    nome: "Marfim",
    hex: "#ebe0cf",
    tom: "#79634b",
    sobre: "#ffffff",
  },
  {
    id: "lavanda",
    nome: "Lavanda",
    hex: "#a095bb",
    tom: "#665a85",
    sobre: "#ffffff",
  },
  {
    id: "pessego",
    nome: "Pêssego",
    hex: "#dfa583",
    tom: "#95552f",
    sobre: "#ffffff",
  },
  {
    id: "bordo",
    nome: "Bordô",
    hex: "#84303f",
    tom: "#742736",
    sobre: "#ffffff",
  },
  {
    id: "ceu",
    nome: "Azul-céu",
    hex: "#8fa9bd",
    tom: "#496a82",
    sobre: "#ffffff",
  },
];

export const LINHAS = [
  { id: "tom", nome: "Cor do tecido", hex: "" },
  { id: "dourado", nome: "Dourado", hex: "#b08a4a" },
  { id: "grafite", nome: "Grafite", hex: "#4a4644" },
];

export const ESTILOS = [
  { id: "barra", nome: "Barra" },
  { id: "script", nome: "Entrelaçado" },
  { id: "ramos", nome: "Ramos e data" },
] as const;
export type EstiloId = (typeof ESTILOS)[number]["id"];

// "area" = posição do nicho em % da foto: x, y, largura, altura.
export type Nicho = {
  id: string;
  nome: string;
  tipo: "alto" | "largo" | "quadrado";
  area: [number, number, number, number];
};
export type Formato = {
  id: string;
  nome: string;
  detalhe: string;
  nichos: Nicho[];
};

export const FORMATOS: Formato[] = [
  {
    id: "quatro",
    nome: "Quatro nichos",
    detalhe: "Bebida, um item largo e dois menores",
    nichos: [
      {
        id: "a",
        nome: "Nicho da esquerda",
        tipo: "alto",
        area: [20.2, 54.5, 16, 33],
      },
      {
        id: "b",
        nome: "Nicho largo",
        tipo: "largo",
        area: [40, 54.2, 36, 15],
      },
      {
        id: "c",
        nome: "Nicho do meio",
        tipo: "quadrado",
        area: [39.2, 72, 17.5, 15.5],
      },
      {
        id: "d",
        nome: "Nicho da direita",
        tipo: "quadrado",
        area: [60, 72, 19, 15.5],
      },
    ],
  },
  {
    id: "tres",
    nome: "Três nichos",
    detalhe: "Bebida e dois itens largos",
    nichos: [
      {
        id: "a",
        nome: "Nicho da esquerda",
        tipo: "alto",
        area: [20.2, 54.5, 17, 33],
      },
      {
        id: "b",
        nome: "Nicho de trás",
        tipo: "largo",
        area: [40, 54.2, 36, 15],
      },
      {
        id: "c",
        nome: "Nicho da frente",
        tipo: "largo",
        area: [40, 71.5, 38, 16],
      },
    ],
  },
];

export type Item = {
  id: string;
  nome: string;
  cabe: Nicho["tipo"][];
  tingido?: boolean;
};

export const ITENS: Item[] = [
  { id: "espumante", nome: "Espumante", cabe: ["alto"] },
  { id: "whisky", nome: "Whisky", cabe: ["alto"] },
  { id: "necessaire", nome: "Nécessaire", cabe: ["largo"], tingido: true },
  {
    id: "gravata",
    nome: "Gravata",
    cabe: ["quadrado", "largo"],
    tingido: true,
  },
  { id: "caixinha", nome: "Caixinha de vidro", cabe: ["quadrado", "largo"] },
  { id: "batom", nome: "Gloss", cabe: ["quadrado", "largo"] },
];

export const LACOS = [
  { id: "gaze", nome: "Gaze desfiada", detalhe: "Laço solto sobre a tampa" },
  {
    id: "fita",
    nome: "Fita de gorgorão",
    detalhe: "Laço pequeno na lateral",
  },
];

export const FLORES = [
  { id: "frangipani", nome: "Frangipani" },
  { id: "peonia", nome: "Peônia" },
];

export const PASSOS = {
  caixa: ["Formato", "Tecido", "Recheio", "Iniciais", "Laço", "Pedido"],
  vela: ["Flor", "Cor", "Rótulo", "Pedido"],
} as const;

export const TITULO = {
  caixa: "Monte a caixa e veja pronta antes de encomendar",
  vela: "Monte a vela e veja pronta antes de encomendar",
};

export const SUBTITULO =
  "Cada escolha aparece na hora. Depois do pedido, a loja confirma os detalhes e envia a foto da primeira peça feita.";

export const AVISO_PREVIA = {
  caixa: "Prévia ilustrativa. As medidas são ajustadas aos seus itens.",
  vela: "Prévia ilustrativa. Cada flor é feita à mão e pode variar.",
};
