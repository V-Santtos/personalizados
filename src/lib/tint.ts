// Tinge uma foto em tempo real, sem IA.
// "resto" é a foto sem a cor-chave; "mapa" guarda, em 6 quadros, o tecido (linha 1)
// e o destaque (linha 2), cada um com máscara, luz e trama.
// Um único WebGL escondido atende todas as camadas; cada uma recebe a cópia num canvas 2D.
export type RGB = [number, number, number];
export type Tintas = {
  tecido: [RGB, RGB];
  destaque: [RGB, RGB];
  avanco: number;
};
export type Fontes = { resto: HTMLImageElement; mapa: HTMLImageElement };

const VERT = `attribute vec2 p; varying vec2 v;
void main(){ v = vec2(p.x*.5+.5, .5-p.y*.5); gl_Position = vec4(p,0.,1.); }`;

const FRAG = `precision highp float; varying vec2 v;
uniform sampler2D resto, mapa;
uniform vec3 f0, f1, a0, a1; uniform float t; uniform vec2 px;
// 3 colunas por linha: máscara, luz (volume) e trama
float q(float col, float lin){
  return texture2D(mapa, (clamp(v, px, 1.-px) + vec2(col, lin)) / vec2(3., 2.)).r;
}
vec3 tinta(vec3 c, float lin){
  float claro = smoothstep(.3, .85, dot(c, vec3(.299,.587,.114)));
  float k = 1. - .7*claro;
  // em tecido claro a sombra é quente, não cinza
  vec3 luz = pow(vec3(max(q(1., lin)*2., .01)), mix(vec3(1.), vec3(.62,.8,1.), claro));
  float d = q(2., lin)*2.5 - 1.;
  // o brilho da trama clareia sem saturar, como no tecido real
  vec3 cor = c*luz*(1. + min(d,0.)*k*.8 + max(d,0.)*k*.42) + max(d,0.)*k*.045;
  return q(0., lin) * cor;
}
void main(){
  vec4 r = texture2D(resto, v);
  float onda = v.x*.55 + (1.-v.y)*.45 + sin(v.y*9.+v.x*5.)*.03;
  float k = smoothstep(onda-.12, onda+.12, t*1.3-.13);
  vec3 c = r.rgb + tinta(mix(f0,f1,k), 0.) + tinta(mix(a0,a1,k), 1.);
  gl_FragColor = vec4(clamp(c,0.,1.)*r.a, r.a);
}`;

type Motor = {
  gl: WebGLRenderingContext;
  prog: WebGLProgram;
  tex: Map<HTMLImageElement, WebGLTexture>;
};
let motor: Motor | null = null;

function criarMotor(): Motor | null {
  const gl = document
    .createElement("canvas")
    .getContext("webgl", { premultipliedAlpha: true });
  if (!gl) return null;
  const prog = gl.createProgram();
  const fontes = [
    [gl.VERTEX_SHADER, VERT],
    [gl.FRAGMENT_SHADER, FRAG],
  ] as const;
  for (const [tipo, fonte] of fontes) {
    const sombreador = gl.createShader(tipo)!;
    gl.shaderSource(sombreador, fonte);
    gl.compileShader(sombreador);
    gl.attachShader(prog, sombreador);
  }
  gl.linkProgram(prog);
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  const triangulo = new Float32Array([-1, -1, 3, -1, -1, 3]);
  gl.bufferData(gl.ARRAY_BUFFER, triangulo, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(
    gl.getAttribLocation(prog, "p"),
    2,
    gl.FLOAT,
    false,
    0,
    0,
  );
  return { gl, prog, tex: new Map() };
}

function usarTextura({ gl, tex }: Motor, img: HTMLImageElement, vaga: number) {
  gl.activeTexture(gl.TEXTURE0 + vaga);
  const pronta = tex.get(img);
  if (pronta) return gl.bindTexture(gl.TEXTURE_2D, pronta);
  const nova = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, nova);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
  for (const eixo of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
    gl.texParameteri(gl.TEXTURE_2D, eixo, gl.CLAMP_TO_EDGE);
  for (const filtro of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER])
    gl.texParameteri(gl.TEXTURE_2D, filtro, gl.LINEAR);
  tex.set(img, nova);
}

export function tingir(
  destino: HTMLCanvasElement,
  { resto, mapa }: Fontes,
  { tecido, destaque, avanco }: Tintas,
) {
  if (!motor || motor.gl.isContextLost()) motor = criarMotor();
  const ctx = destino.getContext("2d");
  if (!motor || !ctx) return;
  const { gl, prog } = motor;
  const w = resto.naturalWidth;
  const h = resto.naturalHeight;
  if (gl.canvas.width !== w || gl.canvas.height !== h) {
    gl.canvas.width = w;
    gl.canvas.height = h;
  }
  gl.viewport(0, 0, w, h);
  usarTextura(motor, resto, 0);
  usarTextura(motor, mapa, 1);
  const u = (nome: string) => gl.getUniformLocation(prog, nome);
  gl.uniform1i(u("resto"), 0);
  gl.uniform1i(u("mapa"), 1);
  gl.uniform2f(u("px"), 1 / w, 1 / h);
  gl.uniform3fv(u("f0"), tecido[0]);
  gl.uniform3fv(u("f1"), tecido[1]);
  gl.uniform3fv(u("a0"), destaque[0]);
  gl.uniform3fv(u("a1"), destaque[1]);
  gl.uniform1f(u("t"), avanco);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  // Reduz já no tamanho da tela: deixar para o CSS cria pontos falsos na trama.
  const caber = Math.max(destino.clientWidth / w, destino.clientHeight / h);
  const escala = Math.min(1, caber * Math.min(devicePixelRatio, 2) || 1);
  const [dw, dh] = [Math.round(w * escala), Math.round(h * escala)];
  if (destino.width !== dw || destino.height !== dh) {
    destino.width = dw;
    destino.height = dh;
  }
  ctx.imageSmoothingQuality = "high";
  ctx.clearRect(0, 0, dw, dh);
  ctx.drawImage(gl.canvas, 0, 0, dw, dh);
}

// Subir o número sempre que as imagens forem refeitas: evita cache com formato antigo.
const VERSAO = 5;
const cache = new Map<string, Promise<HTMLImageElement>>();

function carregar(src: string) {
  const salva = cache.get(src);
  if (salva) return salva;
  const img = new Image();
  img.src = src;
  const pronta = img.decode().then(() => img);
  pronta.catch(() => cache.delete(src));
  cache.set(src, pronta);
  return pronta;
}

export async function carregarFontes(src: string): Promise<Fontes> {
  const [resto, mapa] = await Promise.all([
    carregar(`${src}.webp?v=${VERSAO}`),
    carregar(`${src}-mapa.webp?v=${VERSAO}`),
  ]);
  return { resto, mapa };
}

export function hexParaRgb(hex: string): RGB {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}
