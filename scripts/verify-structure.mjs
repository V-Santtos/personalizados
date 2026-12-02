#!/usr/bin/env node
// Checagem automática do padrão de estrutura (origem: Stack/stack-inicial/conhecimento/ESTRUTURA.md).
// Uso: `node scripts/verify-structure.mjs` na raiz do projeto — sai com código 1 se houver erro.
// Roda sozinho antes de `npm run build` via script "prebuild" no package.json.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, resolve, dirname, sep, extname } from "node:path";

const ROOT = process.cwd();
const SRC = join(ROOT, "src");

// ── Configuração ─────────────────────────────────────────────────────────────
// Mudar um limite ou liberar uma pasta nova? Registrar o motivo em docs/regras/.
const LIMITS = { component: 150, css: 200, route: 80 };
const MAX_DEPTH = 3; // pastas dentro de src/ (fora de app/) até chegar no arquivo
const ALLOWED_TOP = [
  "app",
  "components",
  "sections",
  "features",
  "content",
  "lib",
  "hooks",
  "types",
  "styles",
];
const ALLOWED_SRC_FILES = [
  "proxy.ts",
  "instrumentation.ts",
  "instrumentation-client.ts",
  "mdx-components.tsx",
];
const DOMAIN_TOP = ["sections", "features"]; // módulos que não importam uns dos outros
// ─────────────────────────────────────────────────────────────────────────────

const KEBAB = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const PASCAL_TSX = /^[A-Z][A-Za-z0-9]*\.tsx$/;
const KEBAB_TS = /^[a-z0-9]+(-[a-z0-9]+)*(\.[a-z0-9]+(-[a-z0-9]+)*)*\.tsx?$/;
const ROUTE_DIR =
  /^(\(([a-z0-9-]+)\)|\[{1,2}(\.\.\.)?[a-zA-Z0-9-]+\]{1,2}|@[a-z0-9-]+|_[a-z0-9-]+|[a-z0-9]+(-[a-z0-9]+)*)$/;
const CSS_COLOR = /#[0-9a-fA-F]{3,8}\b|\b(rgba?|hsla?|oklch|oklab|lab|lch)\(/;
const TW_ARBITRARY_COLOR = /-\[(#|rgba?\(|hsla?\(|oklch\()/;
const INLINE_COLOR =
  /\b(color|background|backgroundColor|borderColor|fill|stroke)\s*:\s*["'`](#|rgba?\(|hsla?\(|oklch\()/;
const IMPORT_SPEC =
  /(?:import|export)\s[^'"]*?from\s*["']([^"']+)["']|import\(\s*["']([^"']+)["']\s*\)/g;

const errors = [];
const rel = (p) => relative(ROOT, p).split(sep).join("/");
const fail = (path, msg) => errors.push(`${rel(path)} — ${msg}`);

function walk(dir, out = []) {
  const entries = readdirSync(dir);
  if (entries.length === 0)
    fail(dir, "pasta vazia (só criar pasta quando existir o primeiro arquivo)");
  for (const name of entries) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      out.push({ path: full, dir: true });
      walk(full, out);
    } else {
      out.push({ path: full, dir: false });
    }
  }
  return out;
}

const partsOf = (path) => relative(SRC, path).split(sep);
const lineCount = (text) => text.split(/\r?\n/).length;

function checkDir(path) {
  const parts = partsOf(path);
  const name = parts.at(-1);
  if (parts.length === 1 && !ALLOWED_TOP.includes(name)) {
    fail(
      path,
      `pasta fora do padrão em src/ (permitidas: ${ALLOWED_TOP.join(", ")})`,
    );
  }
  const ok = parts[0] === "app" ? ROUTE_DIR.test(name) : KEBAB.test(name);
  if (!ok) fail(path, "nome de pasta deve ser kebab-case");
}

function checkCss(path, text, parts) {
  const name = parts.at(-1);
  if (lineCount(text) > LIMITS.css)
    fail(
      path,
      `CSS com ${lineCount(text)} linhas (limite ${LIMITS.css}) — dividir por papel`,
    );
  const noComments = text.replace(/\/\*[\s\S]*?\*\//g, "");
  if (name === "globals.css") {
    const bad = noComments
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l && !l.startsWith("@import"));
    if (bad.length)
      fail(
        path,
        "globals.css só pode ter @import — mover regras para tokens/base/utilities/animations.css",
      );
  } else if (name !== "tokens.css" && CSS_COLOR.test(noComments)) {
    fail(
      path,
      "cor escrita direto no CSS — definir em tokens.css e usar o token",
    );
  }
}

function checkCode(path, text, parts) {
  const top = parts[0];
  const name = parts.at(-1);
  const lines = lineCount(text);

  if (top === "app") {
    if (/^(page|layout)\.tsx$/.test(name) && lines > LIMITS.route) {
      fail(
        path,
        `rota com ${lines} linhas (limite ${LIMITS.route}) — rota só monta blocos; mover conteúdo para sections/ ou features/`,
      );
    }
  } else {
    if (parts.length - 1 > MAX_DEPTH)
      fail(
        path,
        `estrutura funda demais (máx. ${MAX_DEPTH} pastas dentro de src/)`,
      );
    if (
      ["components", "sections", "features"].includes(top) &&
      lines > LIMITS.component
    ) {
      fail(
        path,
        `arquivo com ${lines} linhas (limite ${LIMITS.component}) — dividir`,
      );
    }
    const namingOk =
      extname(name) === ".tsx" && name !== "index.tsx"
        ? PASCAL_TSX.test(name)
        : KEBAB_TS.test(name);
    if (!namingOk)
      fail(
        path,
        "nome fora do padrão (componente: PascalCase.tsx · demais: kebab-case.ts)",
      );
  }

  if (
    top !== "lib" &&
    (TW_ARBITRARY_COLOR.test(text) || INLINE_COLOR.test(text))
  ) {
    fail(
      path,
      "cor escrita direto no componente — usar token do Tailwind (@theme)",
    );
  }

  if (DOMAIN_TOP.includes(top)) {
    for (const m of text.matchAll(IMPORT_SPEC)) {
      const spec = m[1] ?? m[2];
      let target;
      if (spec.startsWith("@/")) target = spec.slice(2).split("/");
      else if (spec.startsWith("."))
        target = relative(SRC, resolve(dirname(path), spec)).split(sep);
      else continue;
      if (
        DOMAIN_TOP.includes(target[0]) &&
        (target[0] !== top || target[1] !== parts[1])
      ) {
        fail(
          path,
          `importa "${spec}" — sections/features não importam umas das outras; subir o compartilhado para components/ ou lib/`,
        );
      }
    }
  }
}

try {
  statSync(SRC);
} catch {
  console.error(
    "✖ Projeto sem src/ — o padrão exige todo o código dentro de src/.",
  );
  process.exit(1);
}

const entries = walk(SRC);
for (const { path, dir } of entries) {
  if (dir) {
    checkDir(path);
    continue;
  }
  const parts = partsOf(path);
  if (parts.length === 1) {
    if (!ALLOWED_SRC_FILES.includes(parts[0]))
      fail(path, "arquivo solto em src/ — colocar na pasta do seu papel");
    continue;
  }
  const ext = extname(path);
  if (ext === ".css") checkCss(path, readFileSync(path, "utf8"), parts);
  else if (ext === ".ts" || ext === ".tsx")
    checkCode(path, readFileSync(path, "utf8"), parts);
}

if (errors.length) {
  console.error(`✖ Estrutura fora do padrão (${errors.length}):\n`);
  for (const e of errors) console.error(`  • ${e}`);
  console.error("\nPadrão completo: docs/regras/ e CLAUDE.md do projeto.");
  process.exit(1);
}
console.log(
  `✔ Estrutura no padrão (${entries.filter((e) => !e.dir).length} arquivos verificados).`,
);
