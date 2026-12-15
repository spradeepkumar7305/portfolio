// Hero: one fullscreen WebGL fragment shader.
// The name is rasterised to a 2D canvas (mask), then the shader burns it in from noise,
// adds an ember glow, drifting sparks, film grain, and a cursor-driven distortion.

const VERT = `
attribute vec2 p; varying vec2 vUv;
void main(){ vUv = p*.5+.5; gl_Position = vec4(p,0.,1.); }`;

const FRAG = `
precision highp float;
varying vec2 vUv;
uniform vec2 uRes; uniform float uTime, uReveal, uMouseV;
uniform vec2 uMouse; uniform sampler2D uMask;

float hash(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){
  vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y);
}
float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*noise(p); p*=2.03; a*=.5; } return s; }

float sparks(vec2 uv,float scale,float speed,float seed){
  vec2 p = uv*scale; p.y -= uTime*speed;
  vec2 id = floor(p), f = fract(p)-.5;
  float h = hash(id+seed);
  vec2 o = (vec2(hash(id+1.7+seed),hash(id+3.1+seed))-.5)*.6;
  o.x += sin(uTime*.7+h*6.28)*.15;
  float r = length(f-o);
  return smoothstep(.07,.0,r) * step(.6,h) * (.5+.5*sin(uTime*3.+h*40.));
}

void main(){
  vec2 uv = vUv;
  vec2 asp = vec2(uRes.x/uRes.y, 1.);

  // cursor distortion
  vec2 dv = (uv-uMouse)*asp;
  float d = length(dv);
  float fall = exp(-d*d*16.)*uMouseV;
  vec2 off = normalize(dv+1e-4)*fall*.022;
  off += (vec2(fbm(uv*asp*6.+uTime*.1), fbm(uv*asp*6.+9.-uTime*.1))-.5)*.0035;

  // text mask with slight chromatic split
  float mr = texture2D(uMask, uv+off*1.5+vec2(.0012,0.)).r;
  float mg = texture2D(uMask, uv+off).r;
  float mb = texture2D(uMask, uv+off*.5-vec2(.0012,0.)).r;
  float m  = mg;

  // cheap glow: a few taps at two radii
  float glow = 0.;
  for(int i=0;i<8;i++){
    for(int r=0;r<3;r++){
      float a = float(i)*.7853 + float(r)*.31;
      float rad = .007 + float(r)*.011;
      vec2 dir = vec2(cos(a),sin(a));
      glow += texture2D(uMask, uv+dir*vec2(rad,rad*uRes.x/uRes.y)).r * (1.-float(r)*.25);
    }
  }
  glow /= 15.;

  // burn-in reveal driven by noise + left→right sweep
  float p = uReveal*1.45;
  float field = fbm(uv*asp*4.2)*.55 + uv.x*.45;
  float vis = smoothstep(field, field+.07, p);
  float edge = smoothstep(field-.02, field+.03, p) * (1.-smoothstep(field+.03, field+.16, p));

  vec3 ember = vec3(1.,.36,.12);
  vec3 hot   = vec3(1.,.72,.40);
  vec3 paper = vec3(.94,.92,.88);

  // background: warm bloom behind the type + dust
  float bloom = exp(-length((uv-vec2(.5,.52))*asp*vec2(.8,1.7))*2.6);
  float flick = .75+.25*fbm(uv*asp*3.+vec2(0.,uTime*.25));
  vec3 col = ember*bloom*.20*flick*uReveal;
  col += vec3(.012,.009,.007);

  float sp = sparks(uv*asp,16.,.35,0.)+sparks(uv*asp,30.,.22,7.)*.6;
  col += hot*sp*.9*uReveal;

  // type
  float scan = smoothstep(.05,.0,abs(fract(uTime*.1)-uv.x)) * .4;
  vec3 fill = mix(paper, hot, smoothstep(.55,.35,uv.y)*.55 + scan);
  vec3 chroma = vec3(mr,mg,mb);
  col += ember*glow*.65*vis*(.8+.2*sin(uTime*1.4));
  col = mix(col, fill*chroma, m*vis);
  col += hot*edge*m*2.2;
  col += ember*edge*glow*1.5;

  // vignette + grain
  col *= 1.-.55*pow(length((uv-.5)*vec2(1.1,1.3)),2.2);
  col += (hash(gl_FragCoord.xy+fract(uTime)*91.)-.5)*.055;

  gl_FragColor = vec4(col,1.);
}`;

function compile(gl, type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
  return s;
}

export function startHero({ canvas, text = 'PRADEEP KUMAR', reduced = false, onReady }) {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' });
  if (!gl) throw new Error('webgl unavailable');

  const prog = gl.createProgram();
  gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const U = n => gl.getUniformLocation(prog, n);
  const u = { res: U('uRes'), time: U('uTime'), reveal: U('uReveal'), mouse: U('uMouse'), mouseV: U('uMouseV'), mask: U('uMask') };

  const tex = gl.createTexture();
  const mask = document.createElement('canvas');
  const mctx = mask.getContext('2d');

  function buildMask(w, h) {
    mask.width = w; mask.height = h;
    mctx.fillStyle = '#000'; mctx.fillRect(0, 0, w, h);
    mctx.fillStyle = '#fff';
    mctx.textAlign = 'center'; mctx.textBaseline = 'alphabetic';
    const portrait = w / h < 0.95;
    const lines = portrait ? text.split(' ') : [text];
    const fam = '"Anton", Impact, "Arial Narrow", sans-serif';
    // fit the widest line into 88% of the width
    let size = 100;
    mctx.font = `${size}px ${fam}`;
    const widest = Math.max(...lines.map(l => mctx.measureText(l).width));
    size = Math.min(size * (w * 0.88) / widest, h * (portrait ? 0.24 : 0.42));
    mctx.font = `${size}px ${fam}`;
    const lh = size * 1.02;
    const cy = h * 0.46 - ((lines.length - 1) * lh) / 2 + size * 0.36;
    lines.forEach((l, i) => mctx.fillText(l, w / 2, cy + i * lh));

    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, mask);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(2, Math.round(canvas.clientWidth * dpr));
    const h = Math.max(2, Math.round(canvas.clientHeight * dpr));
    canvas.width = w; canvas.height = h;
    gl.viewport(0, 0, w, h);
    buildMask(w, h);
  }

  // pointer, smoothed
  const mouse = { x: .5, y: .5, tx: .5, ty: .5, v: 0, tv: 0 };
  const hero = canvas.parentElement;
  hero.addEventListener('pointermove', e => {
    const r = canvas.getBoundingClientRect();
    mouse.tx = (e.clientX - r.left) / r.width;
    mouse.ty = 1 - (e.clientY - r.top) / r.height;
    mouse.tv = 1;
  });
  hero.addEventListener('pointerleave', () => { mouse.tv = 0; });

  let visible = true, raf = 0, t0 = performance.now(), last = t0, reveal = reduced ? 1 : 0, readyFired = false;
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
  }).observe(canvas);

  function frame(now) {
    raf = 0;
    if (!visible) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const t = (now - t0) / 1000;
    if (!reduced) reveal = Math.min(1, Math.max(0, (t - 0.5) / 3.4));
    // ease-out so the burn decelerates into place
    const eased = 1 - Math.pow(1 - reveal, 2.4);
    const k = 1 - Math.pow(0.0008, dt);
    mouse.x += (mouse.tx - mouse.x) * k; mouse.y += (mouse.ty - mouse.y) * k; mouse.v += (mouse.tv - mouse.v) * k * .6;

    gl.uniform2f(u.res, canvas.width, canvas.height);
    gl.uniform1f(u.time, reduced ? 4 : t);
    gl.uniform1f(u.reveal, eased);
    gl.uniform2f(u.mouse, mouse.x, mouse.y);
    gl.uniform1f(u.mouseV, mouse.v);
    gl.uniform1i(u.mask, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    if (!readyFired && reveal > 0.78) { readyFired = true; onReady && onReady(); }
    if (!reduced || !readyFired) raf = requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener('resize', () => { resize(); if (!raf && visible) raf = requestAnimationFrame(frame); });
  // test hook: ?t=end skips the intro
  if (new URLSearchParams(location.search).get('t') === 'end') t0 -= 6000;
  raf = requestAnimationFrame(frame);
}
