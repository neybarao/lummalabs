// Estrela da Lumma feita de partículas que nascem no centro e se abrem até a borda (WebGL2).
//
// Cada partícula tem um destino no contorno do símbolo. Ela sai do centro transparente, serpenteia
// pelo caminho, ganha opacidade conforme avança e desacelera ao chegar: é o acúmulo na borda que
// desenha a forma. Algumas passam um pouco do contorno antes de sumir.
// Cor única: o verde da marca, variando só a opacidade. A mistura é normal, não aditiva, para o
// verde não estourar para o branco onde muitas partículas se cruzam.

// Contorno oficial do símbolo (SVG 449×428).
const STAR_PATH =
  "M277.108 154.33L417.549 129.394C422.166 128.575 424.474 128.165 426.48 128.686C428.248 129.144 429.846 130.103 431.084 131.447C432.488 132.972 433.213 135.201 434.663 139.66L446.054 174.679C447.506 179.141 448.231 181.372 447.993 183.433C447.782 185.248 447.053 186.965 445.891 188.376C444.573 189.977 442.463 191.003 438.243 193.054L309.953 255.402L377.086 381.234C379.294 385.371 380.398 387.44 380.523 389.51C380.633 391.333 380.215 393.15 379.319 394.742C378.303 396.549 376.406 397.928 372.612 400.685L342.835 422.33C339.04 425.089 337.142 426.468 335.109 426.878C333.318 427.238 331.46 427.075 329.759 426.406C327.829 425.648 326.202 423.958 322.947 420.579L224.005 317.845L125.091 420.579C121.838 423.959 120.211 425.648 118.281 426.407C116.58 427.075 114.723 427.239 112.932 426.879C110.899 426.47 109.001 425.092 105.206 422.335L75.4014 400.683C71.6068 397.927 69.7094 396.548 68.6921 394.742C67.7957 393.149 67.3773 391.333 67.4872 389.509C67.612 387.439 68.7155 385.37 70.9225 381.231L138.026 255.402L9.78969 193.052C5.57232 191.002 3.46364 189.977 2.14627 188.376C0.985398 186.965 0.255849 185.25 0.0450242 183.435C-0.194222 181.376 0.530031 179.146 1.97854 174.685L13.3512 139.668C14.8 135.207 15.5244 132.976 16.9284 131.45C18.1656 130.105 19.7643 129.146 21.5329 128.687C23.5399 128.166 25.8491 128.576 30.4674 129.396L170.871 154.33L190.541 13.1046C191.188 8.45939 191.511 6.13679 192.627 4.38908C193.61 2.84899 195.016 1.62502 196.677 0.863819C198.562 0 200.907 0 205.597 0H242.411C247.101 0 249.447 0 251.332 0.864052C252.993 1.62546 254.4 2.84975 255.382 4.39019C256.498 6.1383 256.821 8.46139 257.467 13.1076L277.108 154.33Z";

/** Centro e raio da estrela em px CSS, a partir do tamanho do canvas. */
export type StarLayout = (w: number, h: number) => { x: number; y: number; r: number };

const GREEN = [0x50 / 255, 0xf1 / 255, 0x60 / 255];
const MAX_COUNT = 42000;
const MAX_LOOSE = 2400;
const SPIN = (3 * Math.PI) / 180; // giro contínuo, em rad por segundo

const NOISE = `vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+10.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
 const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
 vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
 vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
 vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
 i=mod289(i);
 vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
 float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
 vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
 vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
 vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
 vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
 vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
 vec3 q0=vec3(a0.xy,h.x); vec3 q1=vec3(a0.zw,h.y); vec3 q2=vec3(a1.xy,h.z); vec3 q3=vec3(a1.zw,h.w);
 vec4 nr=taylorInvSqrt(vec4(dot(q0,q0),dot(q1,q1),dot(q2,q2),dot(q3,q3)));
 q0*=nr.x; q1*=nr.y; q2*=nr.z; q3*=nr.w;
 vec4 m=max(0.5-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
 return 105.0*dot(m*m,vec4(dot(q0,x0),dot(q1,x1),dot(q2,x2),dot(q3,x3)));
}`;

const STAR_VS = `#version 300 es
precision highp float;
in vec4 aEdge; // destino no contorno (xy) e tangente ali (zw)
in vec4 aRand;
uniform float uTime, uRadius, uSpin, uDpr;
uniform vec2 uRes, uCenter, uTilt;
uniform vec3 uPointer; // px CSS; z = força
out float vAlpha;
${NOISE}
void main(){
  float life = 7.0 + aRand.x * 6.0;
  float ph = fract(uTime / life + aRand.y);
  float go = min(ph / 0.86, 1.0);
  float s = (1.0 - pow(1.0 - go, 2.1)) * (1.0 + 0.055 * aRand.z * aRand.z * aRand.z);
  vec2 p = aEdge.xy * s;
  // corrente comum a partículas vizinhas + um desvio só dela; perto da borda acalma
  float loose = s * (1.15 - s);
  vec2 q = aEdge.xy * s * 1.9;
  vec2 drift = vec2(snoise(vec3(q, uTime * 0.16)), snoise(vec3(q + 17.0, uTime * 0.16)));
  p += drift * (0.24 * max(loose, 0.0) + 0.006);
  p += aEdge.zw * sin(uTime * (0.35 + aRand.w * 0.5) + aRand.z * 6.2831) * (0.13 * max(loose, 0.0) + 0.012);

  float c = cos(uSpin), n = sin(uSpin);
  vec3 v = vec3(p.x * c - p.y * n, p.x * n + p.y * c, (aRand.w - 0.5) * 0.22 * (1.0 - s * 0.7));
  c = cos(uTilt.y); n = sin(uTilt.y);
  v = vec3(v.x, v.y * c - v.z * n, v.y * n + v.z * c);
  c = cos(uTilt.x); n = sin(uTilt.x);
  v = vec3(v.x * c + v.z * n, v.y, -v.x * n + v.z * c);
  float f = 3.2 / (3.2 - v.z);
  vec2 sp = uCenter + vec2(v.x, -v.y) * f * uRadius;
  vec2 d = sp - uPointer.xy; float reach = uRadius * 0.34;
  sp += d / (length(d) + 1.0) * exp(-dot(d, d) / (reach * reach)) * uPointer.z * reach * 0.4;

  gl_Position = vec4(sp / uRes * 2.0 - 1.0, 0.0, 1.0);
  gl_Position.y *= -1.0;
  gl_PointSize = uDpr * f * (1.1 + 1.0 * s + 1.1 * aRand.w * aRand.w);
  float shown = clamp(s, 0.0, 1.0);
  vAlpha = pow(shown, 1.35) * (1.0 - smoothstep(0.86, 1.0, ph)) * (0.55 + 0.45 * aRand.w);
}`;

// Partículas soltas em volta: derivam devagar e cintilam.
const LOOSE_VS = `#version 300 es
precision highp float;
in vec4 aEdge; in vec4 aRand;
uniform float uTime, uDpr;
uniform vec2 uRes, uTilt;
uniform vec3 uPointer;
out float vAlpha;
${NOISE}
void main(){
  float z = aRand.z * aRand.z, m = min(uRes.x, uRes.y);
  vec2 sp = fract(aRand.xy + vec2(0.0, -uTime * 0.006 * (0.3 + z))) * uRes;
  sp += vec2(snoise(vec3(aRand.xy * 3.0, uTime * 0.05 + aRand.w * 10.0)), snoise(vec3(aRand.xy * 3.0 + 11.0, uTime * 0.05 + aRand.w * 10.0))) * m * 0.03;
  sp -= uTilt * m * 0.12 * (0.2 + z);
  vec2 d = sp - uPointer.xy; float reach = m * 0.2;
  sp += d / (length(d) + 1.0) * exp(-dot(d, d) / (reach * reach)) * uPointer.z * reach * 0.4;
  gl_Position = vec4(sp / uRes * 2.0 - 1.0, 0.0, 1.0);
  gl_Position.y *= -1.0;
  gl_PointSize = 2.4 * uDpr * (0.45 + 1.1 * z);
  vAlpha = (0.12 + 0.6 * z) * (0.55 + 0.45 * sin(uTime * (0.6 + aRand.x * 1.8) + aRand.w * 6.2831));
}`;

const DOT_FS = `#version 300 es
precision mediump float;
in float vAlpha;
uniform vec3 uGreen;
out vec4 outColor;
void main(){
  float a = vAlpha * smoothstep(0.5, 0.24, length(gl_PointCoord - 0.5));
  if (a < 0.003) discard;
  outColor = vec4(uGreen * a, a);
}`;

/** Contorno com centro no centroide, Y para cima e raio máximo 1, em passos de comprimento igual. */
function outline(): { pts: number[][]; area: number } {
  const el = document.createElementNS("http://www.w3.org/2000/svg", "path");
  el.setAttribute("d", STAR_PATH);
  const total = el.getTotalLength(), n = 720;
  const raw = Array.from({ length: n }, (_, i) => {
    const p = el.getPointAtLength((i / n) * total);
    return [p.x, -p.y];
  });
  let area = 0, cx = 0, cy = 0;
  raw.forEach(([x0, y0], i) => {
    const [x1, y1] = raw[(i + 1) % n];
    const k = x0 * y1 - x1 * y0;
    area += k; cx += (x0 + x1) * k; cy += (y0 + y1) * k;
  });
  cx /= 3 * area; cy /= 3 * area;
  const max = Math.max(...raw.map(([x, y]) => Math.hypot(x - cx, y - cy)));
  return { pts: raw.map(([x, y]) => [(x - cx) / max, (y - cy) / max]), area: Math.abs(area) / 2 / max ** 2 };
}

function program(gl: WebGL2RenderingContext, vs: string, fs: string, attribs: string[]) {
  const prog = gl.createProgram()!;
  for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
    const sh = gl.createShader(type)!;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh) ?? "shader");
    gl.attachShader(prog, sh);
  }
  attribs.forEach((name, i) => gl.bindAttribLocation(prog, i, name));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) ?? "link");
  return { prog, u: (name: string) => gl.getUniformLocation(prog, name) };
}

type Program = ReturnType<typeof program>;

export class StarBurst {
  private gl: WebGL2RenderingContext;
  private star: Program; private loose: Program;
  private vao!: WebGLVertexArrayObject;
  private area = 0; // área da estrela com raio 1
  private time = 40;
  private tilt = [0, 0];
  private pointer = { x: -9999, y: -9999, force: 0, seen: false };
  private w = 1; private h = 1; private dpr = 1;
  private raf = 0; private last = 0;
  private visible = false;
  private still = window.matchMedia("(prefers-reduced-motion: reduce)");
  private cleanup: (() => void)[] = [];

  constructor(private canvas: HTMLCanvasElement, private layout: StarLayout) {
    const gl = canvas.getContext("webgl2", { antialias: false, alpha: true, premultipliedAlpha: true });
    if (!gl) throw new Error("WebGL2 indisponível");
    this.gl = gl;
    this.star = program(gl, STAR_VS, DOT_FS, ["aEdge", "aRand"]);
    this.loose = program(gl, LOOSE_VS, DOT_FS, ["aEdge", "aRand"]);
    this.setup();

    const ro = new ResizeObserver(() => this.resize());
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      this.visible = e.isIntersecting;
      this.play();
    });
    io.observe(canvas);
    const move = (e: PointerEvent) => this.onPointer(e);
    const replay = () => { this.render(); this.play(); };
    window.addEventListener("pointermove", move, { passive: true });
    this.still.addEventListener("change", replay);
    this.cleanup.push(() => ro.disconnect(), () => io.disconnect(),
      () => window.removeEventListener("pointermove", move),
      () => this.still.removeEventListener("change", replay));
    this.resize();
  }

  private setup() {
    const gl = this.gl, { pts, area } = outline(), n = pts.length;
    this.area = area;
    const edge = new Float32Array(MAX_COUNT * 4), rand = new Float32Array(MAX_COUNT * 4);
    for (let i = 0; i < MAX_COUNT; i++) {
      const u = Math.random() * n, k = Math.floor(u), t = u - k;
      const [ax, ay] = pts[k], [bx, by] = pts[(k + 1) % n];
      const len = Math.hypot(bx - ax, by - ay) || 1;
      edge.set([ax + (bx - ax) * t, ay + (by - ay) * t, (bx - ax) / len, (by - ay) / len], i * 4);
    }
    for (let i = 0; i < rand.length; i++) rand[i] = Math.random();
    this.vao = gl.createVertexArray()!;
    gl.bindVertexArray(this.vao);
    [edge, rand].forEach((data, i) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 0, 0);
    });
    gl.bindVertexArray(null);
  }

  private onPointer(e: PointerEvent) {
    const box = this.canvas.getBoundingClientRect(), p = this.pointer;
    const x = e.clientX - box.left, y = e.clientY - box.top;
    if (p.seen) p.force = Math.min(1, p.force + Math.hypot(x - p.x, y - p.y) / 400);
    p.x = x; p.y = y; p.seen = true;
  }

  private resize() {
    this.w = this.canvas.clientWidth || 1;
    this.h = this.canvas.clientHeight || 1;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.round(this.w * this.dpr);
    this.canvas.height = Math.round(this.h * this.dpr);
    this.render();
  }

  private play() {
    cancelAnimationFrame(this.raf);
    if (!this.visible || this.still.matches) return;
    this.last = performance.now();
    const frame = (now: number) => {
      this.raf = requestAnimationFrame(frame);
      this.step(Math.min(0.05, Math.max(0, now - this.last) / 1000));
      this.last = now;
      this.render();
    };
    this.raf = requestAnimationFrame(frame);
  }

  /** Avança a animação em dt segundos. */
  step(dt: number) {
    this.time += dt;
    this.pointer.force *= Math.pow(0.12, dt);
    this.tilt = [Math.sin(this.time * 0.21) * 0.16, Math.cos(this.time * 0.17) * 0.1];
  }

  render() {
    const gl = this.gl, { x, y, r } = this.layout(this.w, this.h);
    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.bindVertexArray(this.vao);
    const draw = ({ prog, u }: Program, count: number) => {
      gl.useProgram(prog);
      gl.uniform1f(u("uTime"), this.time);
      gl.uniform1f(u("uDpr"), this.dpr);
      gl.uniform2f(u("uRes"), this.w, this.h);
      gl.uniform2f(u("uTilt"), this.tilt[0], this.tilt[1]);
      gl.uniform3f(u("uPointer"), this.pointer.x, this.pointer.y, this.pointer.force);
      gl.uniform3f(u("uGreen"), GREEN[0], GREEN[1], GREEN[2]);
      gl.uniform1f(u("uRadius"), r);
      gl.uniform1f(u("uSpin"), this.time * SPIN);
      gl.uniform2f(u("uCenter"), x, y);
      gl.drawArrays(gl.POINTS, 0, count);
    };
    draw(this.loose, Math.min(MAX_LOOSE, Math.round((this.w * this.h) / 2800)));
    draw(this.star, Math.min(MAX_COUNT, Math.round((this.area * r * r) / 3)));
    gl.bindVertexArray(null);
  }

  destroy() {
    cancelAnimationFrame(this.raf);
    this.cleanup.forEach((fn) => fn());
    this.gl.getExtension("WEBGL_lose_context")?.loseContext();
  }
}
