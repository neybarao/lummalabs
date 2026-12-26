// Estrela da Lumma feita de partículas que correm dentro da forma (WebGL2).
//
// Cada partícula segue um campo de fluxo sem divergência ("curl noise"): o fluxo é multiplicado
// pela distância até o contorno do símbolo, então perto da borda ele vira uma corrente paralela
// a ela. As partículas circulam pelos braços e nunca atravessam o contorno.
// A simulação roda na GPU (transform feedback). Fora da tela, para.

// Contorno oficial do símbolo (SVG 449×428).
const STAR_PATH =
  "M277.108 154.33L417.549 129.394C422.166 128.575 424.474 128.165 426.48 128.686C428.248 129.144 429.846 130.103 431.084 131.447C432.488 132.972 433.213 135.201 434.663 139.66L446.054 174.679C447.506 179.141 448.231 181.372 447.993 183.433C447.782 185.248 447.053 186.965 445.891 188.376C444.573 189.977 442.463 191.003 438.243 193.054L309.953 255.402L377.086 381.234C379.294 385.371 380.398 387.44 380.523 389.51C380.633 391.333 380.215 393.15 379.319 394.742C378.303 396.549 376.406 397.928 372.612 400.685L342.835 422.33C339.04 425.089 337.142 426.468 335.109 426.878C333.318 427.238 331.46 427.075 329.759 426.406C327.829 425.648 326.202 423.958 322.947 420.579L224.005 317.845L125.091 420.579C121.838 423.959 120.211 425.648 118.281 426.407C116.58 427.075 114.723 427.239 112.932 426.879C110.899 426.47 109.001 425.092 105.206 422.335L75.4014 400.683C71.6068 397.927 69.7094 396.548 68.6921 394.742C67.7957 393.149 67.3773 391.333 67.4872 389.509C67.612 387.439 68.7155 385.37 70.9225 381.231L138.026 255.402L9.78969 193.052C5.57232 191.002 3.46364 189.977 2.14627 188.376C0.985398 186.965 0.255849 185.25 0.0450242 183.435C-0.194222 181.376 0.530031 179.146 1.97854 174.685L13.3512 139.668C14.8 135.207 15.5244 132.976 16.9284 131.45C18.1656 130.105 19.7643 129.146 21.5329 128.687C23.5399 128.166 25.8491 128.576 30.4674 129.396L170.871 154.33L190.541 13.1046C191.188 8.45939 191.511 6.13679 192.627 4.38908C193.61 2.84899 195.016 1.62502 196.677 0.863819C198.562 0 200.907 0 205.597 0H242.411C247.101 0 249.447 0 251.332 0.864052C252.993 1.62546 254.4 2.84975 255.382 4.39019C256.498 6.1383 256.821 8.46139 257.467 13.1076L277.108 154.33Z";

/** Centro e raio da estrela em px CSS, a partir do tamanho do canvas. */
export type StarLayout = (w: number, h: number) => { x: number; y: number; r: number };

const GREEN = [0x50 / 255, 0xf1 / 255, 0x60 / 255];
const MAX_COUNT = 46000;
const FIELD = 128; // resolução do campo de distância
const EXTENT = 1.12; // metade do lado do campo, com raio da estrela = 1
const SWAY = 0.2; // balanço em torno do próprio eixo, em rad: o símbolo fica sempre em pé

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

const SIM_VS = `#version 300 es
precision highp float;
precision highp sampler2D;
in vec4 aState; in vec2 aHome; in vec4 aRand;
uniform sampler2D uField;
uniform float uTime, uDt;
uniform vec3 uPointer; // x, y na forma; z = força
out vec4 vState;
${NOISE}
float field(vec2 p){ return texture(uField, p / ${(EXTENT * 2).toFixed(2)} + 0.5).r; }
float psi(vec2 p){
  float x = clamp(field(p) / 0.13, 0.0, 1.0);
  float wall = mix(x * (2.0 - x), x * x * (3.0 - 2.0 * x), 0.7);
  float broad = snoise(vec3(p * 1.5, uTime * 0.09));
  float fine = snoise(vec3(p * 4.6 + 9.0, uTime * 0.17));
  return wall * (0.017 + broad * 0.017 + fine * 0.0065);
}
vec2 flow(vec2 p){
  const float e = 0.012;
  float dx = psi(p + vec2(e, 0.0)) - psi(p - vec2(e, 0.0));
  float dy = psi(p + vec2(0.0, e)) - psi(p - vec2(0.0, e));
  return vec2(dy, -dx) / (2.0 * e);
}
void main(){
  vec2 p = aState.xy;
  float life = 5.0 + aRand.x * 6.0;
  float now = uTime / life + aRand.y;
  if (floor(now) != floor(now - uDt / life)) p = aHome;
  vec2 v = flow(p);
  vec2 d = p - uPointer.xy;
  v += vec2(-d.y, d.x) * exp(-dot(d, d) / 0.05) * uPointer.z * 2.6;
  v = mix(aState.zw, v, 1.0 - exp(-uDt * 9.0));
  p += v * uDt;
  // segurança: se o passo saiu da forma, volta para dentro
  float dist = field(p);
  if (dist < 0.004) {
    const float e = 0.01;
    vec2 g = vec2(field(p + vec2(e, 0.0)) - field(p - vec2(e, 0.0)), field(p + vec2(0.0, e)) - field(p - vec2(0.0, e)));
    p += normalize(g + 1e-6) * (0.004 - dist);
  }
  vState = vec4(p, v);
}`;

const SIM_FS = `#version 300 es
precision mediump float;
void main(){}`;

const DRAW_VS = `#version 300 es
precision highp float;
precision highp sampler2D;
in vec2 aCorner; in vec4 aState; in vec4 aRand;
uniform sampler2D uField;
uniform float uTime, uRadius, uSpin, uWidth;
uniform vec2 uRes, uCenter, uTilt;
uniform vec3 uGreen;
out vec2 vUv; out vec4 vColor; out float vAspect;
vec3 place(vec2 q, float z){
  float c = cos(uSpin), s = sin(uSpin);
  vec3 p = vec3(q.x * c - q.y * s, q.x * s + q.y * c, z);
  c = cos(uTilt.y); s = sin(uTilt.y);
  p = vec3(p.x, p.y * c - p.z * s, p.y * s + p.z * c);
  c = cos(uTilt.x); s = sin(uTilt.x);
  p = vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);
  float f = 3.2 / (3.2 - p.z);
  return vec3(uCenter + vec2(p.x, -p.y) * f * uRadius, p.z);
}
void main(){
  vec2 q = aState.xy, v = aState.zw;
  float d = max(texture(uField, q / ${(EXTENT * 2).toFixed(2)} + 0.5).r, 0.0);
  // volume: o miolo é mais grosso que a borda
  float z = (aRand.z * 2.0 - 1.0) * 0.2 * sqrt(min(d / 0.2, 1.0));
  vec3 head = place(q, z), tail = place(q - v * 0.16, z);
  vec2 along = head.xy - tail.xy;
  float len = length(along);
  vec2 dir = len > 1e-3 ? along / len : vec2(1.0, 0.0);
  float near = 0.5 + head.z / 0.5;
  float w = uWidth * (0.55 + 0.9 * aRand.w * aRand.w + 0.35 * near);
  vec2 mid = (head.xy + tail.xy) * 0.5;
  vec2 sp = mid + dir * aCorner.x * (len * 0.5 + w) + vec2(-dir.y, dir.x) * aCorner.y * w;
  gl_Position = vec4(sp / uRes * 2.0 - 1.0, 0.0, 1.0);
  gl_Position.y *= -1.0;
  vUv = aCorner; vAspect = (len * 0.5 + w) / w;

  float life = 5.0 + aRand.x * 6.0;
  float ph = fract(uTime / life + aRand.y);
  float fade = smoothstep(0.0, 0.12, ph) * smoothstep(1.0, 0.8, ph);
  float speed = clamp(length(v) / 0.24, 0.0, 1.0);
  // verde no alto, branco embaixo, como no símbolo aprovado; o que corre mais, brilha mais
  float g = clamp((uCenter.y - head.y) / uRadius * 0.55 + 0.55 + (aRand.w - 0.5) * 0.35, 0.0, 1.0);
  vec3 col = mix(vec3(0.96), uGreen, smoothstep(0.15, 0.75, g));
  float a = fade * (0.22 + 0.36 * speed + 0.24 * near) * (0.35 + 0.65 * aRand.w);
  vColor = vec4(col, a);
}`;

const DRAW_FS = `#version 300 es
precision highp float;
in vec2 vUv; in vec4 vColor; in float vAspect;
out vec4 outColor;
void main(){
  vec2 p = vec2(vUv.x * vAspect, vUv.y);
  float d = length(vec2(max(abs(p.x) - (vAspect - 1.0), 0.0), p.y));
  float taper = mix(0.12, 1.0, smoothstep(-1.0, 0.7, vUv.x));
  float a = vColor.a * taper * smoothstep(1.0, 0.35, d);
  outColor = vec4(vColor.rgb * a, a);
}`;

/** Contorno com centro no centroide, Y para cima e raio máximo 1. */
function outline(): number[][] {
  const el = document.createElementNS("http://www.w3.org/2000/svg", "path");
  el.setAttribute("d", STAR_PATH);
  const total = el.getTotalLength();
  const n = 360;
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
  return raw.map(([x, y]) => [(x - cx) / max, (y - cy) / max]);
}

/** Distância com sinal até o contorno (positiva dentro). */
function distance(poly: number[][], x: number, y: number) {
  let best = Infinity, inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const ax = poly[j][0], ay = poly[j][1], bx = poly[i][0], by = poly[i][1];
    const ex = bx - ax, ey = by - ay;
    const t = Math.min(1, Math.max(0, ((x - ax) * ex + (y - ay) * ey) / (ex * ex + ey * ey || 1)));
    const dx = x - ax - ex * t, dy = y - ay - ey * t;
    best = Math.min(best, dx * dx + dy * dy);
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) inside = !inside;
  }
  return Math.sqrt(best) * (inside ? 1 : -1);
}

function program(gl: WebGL2RenderingContext, vs: string, fs: string, attribs: string[], varying?: string) {
  const prog = gl.createProgram()!;
  for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
    const sh = gl.createShader(type)!;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh) ?? "shader");
    gl.attachShader(prog, sh);
  }
  attribs.forEach((name, i) => gl.bindAttribLocation(prog, i, name));
  if (varying) gl.transformFeedbackVaryings(prog, [varying], gl.SEPARATE_ATTRIBS);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) ?? "link");
  return { prog, u: (name: string) => gl.getUniformLocation(prog, name) };
}

export class StarFlow {
  private gl: WebGL2RenderingContext;
  private sim; private draw;
  private states: WebGLBuffer[] = [];
  private simVaos: WebGLVertexArrayObject[] = [];
  private drawVaos: WebGLVertexArrayObject[] = [];
  private tf: WebGLTransformFeedback;
  private area = 0; // área da estrela com raio 1
  private cur = 0;
  private time = 20;
  private spin = 0;
  private tilt = [0, 0];
  private pointer = { x: 0, y: 0, force: 0, seen: false };
  private w = 1; private h = 1; private dpr = 1;
  private raf = 0; private last = 0;
  private visible = false;
  private still = window.matchMedia("(prefers-reduced-motion: reduce)");
  private cleanup: (() => void)[] = [];

  constructor(private canvas: HTMLCanvasElement, private layout: StarLayout) {
    const gl = canvas.getContext("webgl2", { antialias: false, alpha: true, premultipliedAlpha: true });
    if (!gl) throw new Error("WebGL2 indisponível");
    this.gl = gl;
    this.sim = program(gl, SIM_VS, SIM_FS, ["aState", "aHome", "aRand"], "vState");
    this.draw = program(gl, DRAW_VS, DRAW_FS, ["aCorner", "aState", "aRand"]);
    this.tf = gl.createTransformFeedback()!;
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
    for (let i = 0; i < 40; i++) this.step(1 / 30); // já começa em movimento, sem "arranque"
    this.render();
  }

  private setup() {
    const gl = this.gl, poly = outline();
    const field = new Float32Array(FIELD * FIELD);
    for (let j = 0; j < FIELD; j++)
      for (let i = 0; i < FIELD; i++)
        field[j * FIELD + i] = distance(poly, ((i + 0.5) / FIELD - 0.5) * 2 * EXTENT, ((j + 0.5) / FIELD - 0.5) * 2 * EXTENT);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.R16F, FIELD, FIELD, 0, gl.RED, gl.FLOAT, field);
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    this.area = (field.filter((d) => d > 0).length / field.length) * (2 * EXTENT) ** 2;

    // pontos de partida espalhados por igual dentro da forma
    const home = new Float32Array(MAX_COUNT * 2), rand = new Float32Array(MAX_COUNT * 4), state = new Float32Array(MAX_COUNT * 4);
    for (let n = 0; n < MAX_COUNT;) {
      const u = Math.random(), v = Math.random();
      if (field[Math.floor(v * FIELD) * FIELD + Math.floor(u * FIELD)] < 0.006) continue;
      home[n * 2] = state[n * 4] = (u - 0.5) * 2 * EXTENT;
      home[n * 2 + 1] = state[n * 4 + 1] = (v - 0.5) * 2 * EXTENT;
      n++;
    }
    for (let i = 0; i < rand.length; i++) rand[i] = Math.random();

    const buffer = (data: Float32Array<ArrayBuffer>, usage: number) => {
      const b = gl.createBuffer()!;
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, data, usage);
      return b;
    };
    const bHome = buffer(home, gl.STATIC_DRAW), bRand = buffer(rand, gl.STATIC_DRAW);
    const bCorner = buffer(new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    this.states = [buffer(state, gl.DYNAMIC_COPY), buffer(state, gl.DYNAMIC_COPY)];
    const vao = (list: [WebGLBuffer, number, number][]) => {
      const v = gl.createVertexArray()!;
      gl.bindVertexArray(v);
      list.forEach(([b, size, divisor], i) => {
        gl.bindBuffer(gl.ARRAY_BUFFER, b);
        gl.enableVertexAttribArray(i);
        gl.vertexAttribPointer(i, size, gl.FLOAT, false, 0, 0);
        gl.vertexAttribDivisor(i, divisor);
      });
      return v;
    };
    this.simVaos = this.states.map((s) => vao([[s, 4, 0], [bHome, 2, 0], [bRand, 4, 0]]));
    this.drawVaos = this.states.map((s) => vao([[bCorner, 2, 0], [s, 4, 1], [bRand, 4, 1]]));
    gl.bindVertexArray(null);
    gl.bindBuffer(gl.ARRAY_BUFFER, null);
  }

  private get count() {
    const { r } = this.layout(this.w, this.h);
    return Math.min(MAX_COUNT, Math.round((this.area * r * r) / 3));
  }

  private onPointer(e: PointerEvent) {
    const box = this.canvas.getBoundingClientRect();
    const { x, y, r } = this.layout(this.w, this.h);
    const px = (e.clientX - box.left - x) / r, py = -(e.clientY - box.top - y) / r;
    const c = Math.cos(-this.spin), s = Math.sin(-this.spin);
    const p = this.pointer, nx = px * c - py * s, ny = px * s + py * c;
    if (p.seen) p.force = Math.min(1, p.force + Math.hypot(nx - p.x, ny - p.y) * 1.5);
    p.x = nx; p.y = ny; p.seen = true;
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
      const dt = Math.min(0.04, Math.max(0, now - this.last) / 1000);
      this.last = now;
      this.step(dt);
      this.render();
    };
    this.raf = requestAnimationFrame(frame);
  }

  /** Avança a simulação em dt segundos. */
  step(dt: number) {
    const gl = this.gl, { prog, u } = this.sim, next = 1 - this.cur;
    this.time += dt;
    this.spin = Math.sin(this.time * 0.16) * SWAY;
    this.pointer.force *= Math.pow(0.12, dt);
    this.tilt = [Math.sin(this.time * 0.31) * 0.3, Math.cos(this.time * 0.23) * 0.2];
    gl.useProgram(prog);
    gl.uniform1f(u("uTime"), this.time);
    gl.uniform1f(u("uDt"), dt);
    gl.uniform3f(u("uPointer"), this.pointer.x, this.pointer.y, this.pointer.force);
    gl.bindVertexArray(this.simVaos[this.cur]);
    gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK, this.tf);
    gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER, 0, this.states[next]);
    gl.enable(gl.RASTERIZER_DISCARD);
    gl.beginTransformFeedback(gl.POINTS);
    gl.drawArrays(gl.POINTS, 0, MAX_COUNT);
    gl.endTransformFeedback();
    gl.disable(gl.RASTERIZER_DISCARD);
    gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER, 0, null);
    gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK, null);
    this.cur = next;
  }

  render() {
    const gl = this.gl, { prog, u } = this.draw, { x, y, r } = this.layout(this.w, this.h);
    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    gl.useProgram(prog);
    gl.uniform1f(u("uTime"), this.time);
    gl.uniform1f(u("uRadius"), r);
    gl.uniform1f(u("uSpin"), this.spin);
    gl.uniform1f(u("uWidth"), 0.72);
    gl.uniform2f(u("uRes"), this.w, this.h);
    gl.uniform2f(u("uCenter"), x, y);
    gl.uniform2f(u("uTilt"), this.tilt[0], this.tilt[1]);
    gl.uniform3f(u("uGreen"), GREEN[0], GREEN[1], GREEN[2]);
    gl.bindVertexArray(this.drawVaos[this.cur]);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, this.count);
    gl.bindVertexArray(null);
  }

  destroy() {
    cancelAnimationFrame(this.raf);
    this.cleanup.forEach((fn) => fn());
    this.gl.getExtension("WEBGL_lose_context")?.loseContext();
  }
}
