import type { Metadata } from "next";
import {
  Figtree,
  Marcellus,
  Pinyon_Script,
  Playfair_Display,
} from "next/font/google";
import "@/styles/globals.css";

const sans = Figtree({ subsets: ["latin"], variable: "--next-font-sans" });
const display = Marcellus({
  weight: "400",
  subsets: ["latin"],
  variable: "--next-font-display",
});
const script = Pinyon_Script({
  weight: "400",
  subsets: ["latin"],
  variable: "--next-font-script",
});
const bordado = Playfair_Display({
  subsets: ["latin"],
  variable: "--next-font-bordado",
});

const fontes = [sans, display, script, bordado]
  .map((fonte) => fonte.variable)
  .join(" ");

export const metadata: Metadata = {
  title: "Monte a sua | Artigos personalizados",
  description:
    "Escolha tecido, recheio, iniciais e laço e veja a peça antes de encomendar.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={fontes}>
      <body>{children}</body>
    </html>
  );
}
