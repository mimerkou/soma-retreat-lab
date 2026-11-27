/* ==========================================================================
   Soma Retreat Lab · breath-orb.js (v1.0)
   The "breathing sphere": an organic WebGL form that inhales for 4s and
   exhales for 4s. Three.js is only downloaded when the section comes near
   the viewport. No WebGL / reduced motion -> CSS fallback orb.
   ========================================================================== */
const section = document.querySelector('[data-breath]');
const canvas = document.querySelector('[data-orb]');
const word = document.querySelector('[data-breath-word]');
const count = document.querySelector('[data-breath-count]');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const CYCLE = 8; // seconds: 4 in + 4 out

// Breath value 0..1 (smooth in, smooth out) and cue text. Runs with or without WebGL.
const breathAt = t => {
  const ph = (t % CYCLE) / CYCLE; // 0..1
  const inhale = ph < 0.5;
  const local = inhale ? ph * 2 : (ph - 0.5) * 2;
  const v = inhale ? 0.5 - 0.5 * Math.cos(Math.PI * local) : 0.5 + 0.5 * Math.cos(Math.PI * local);
  return { v, inhale, n: Math.min(4, Math.floor(local * 4) + 1) };
};

let visible = false;
if (section && reduce) {
  word.textContent = 'Εισπνοή, εκπνοή'; count.textContent = '4 · 4';
}
if (section && !reduce) {
  let lastInhale = null; let lastN = 0;
  const cue = () => {
    if (visible) {
      const b = breathAt(performance.now() / 1000);
      if (b.inhale !== lastInhale) { word.style.opacity = 0; setTimeout(() => { word.textContent = b.inhale ? 'Εισπνοή' : 'Εκπνοή'; word.style.opacity = 1; }, 250); lastInhale = b.inhale; }
      if (b.n !== lastN) { count.textContent = b.n; lastN = b.n; }
    }
    requestAnimationFrame(cue);
  };
  // keep CSS fallback in sync with the JS clock
  const fb = section.querySelector('.breath__fallback');
  // CSS keyframes peak at 50%; JS inhale peaks at 4s -> offset so both agree
  const delay = `-${(performance.now() / 1000 + CYCLE * 0) % CYCLE}s`;
  fb.style.animationDelay = delay;
  section.querySelector('.breath__stage').style.setProperty('--breath-delay', delay);
  cue();

  new IntersectionObserver(es => es.forEach(e => (visible = e.isIntersecting)), { threshold: 0 }).observe(section);
  const pre = new IntersectionObserver(es => {
    if (es.some(e => e.isIntersecting)) { pre.disconnect(); boot(); }
  }, { rootMargin: '800px 0px' });
  pre.observe(section);
}

function webglOK() {
  try { const c = document.createElement('canvas'); return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl'))); } catch { return false; }
}

async function boot() {
  if (!webglOK()) return;
  let THREE;
  try { THREE = await import('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js'); } catch { return; }

  const stage = canvas.parentElement;
  const small = matchMedia('(max-width: 899px)').matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 1.75));
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
  camera.position.set(0, 0, 5.2);

  const uniforms = {
    uTime: { value: 0 },
    uBreath: { value: 0 },
    uHover: { value: 0 },
    uA: { value: new THREE.Color('#b4532a') }, // henna
    uB: { value: new THREE.Color('#e9a23b') }, // saffron
    uC: { value: new THREE.Color('#0a2c36') }, // deep atlantic
    uRim: { value: new THREE.Color('#efe4d2') }, // sand
  };

  const noise = /* glsl */`
  vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
  vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
  vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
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
    vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
    vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
    p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
    vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
    return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
  }`;

  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: /* glsl */`
      uniform float uTime; uniform float uBreath; uniform float uHover;
      varying vec3 vNormal; varying vec3 vView; varying float vNoise;
      ${noise}
      float field(vec3 p){
        return snoise(p*0.85 + vec3(0.0, uTime*0.09, uTime*0.04))*0.75
             + snoise(p*1.7 - vec3(uTime*0.12))*0.18;
      }
      vec3 shape(vec3 p){
        float n = field(p);
        return p * (0.84 + 0.2*uBreath + n*(0.075 + 0.05*uBreath + 0.08*uHover));
      }
      void main(){
        vec3 p = normalize(position);
        vec3 t = normalize(cross(p, abs(p.y) < 0.99 ? vec3(0.0,1.0,0.0) : vec3(1.0,0.0,0.0)));
        vec3 b = cross(p, t);
        vec3 s0 = shape(p);
        vec3 s1 = shape(normalize(p + t*0.012));
        vec3 s2 = shape(normalize(p + b*0.012));
        vec3 n = normalize(cross(s1 - s0, s2 - s0));
        vNoise = field(p);
        vec4 mv = modelViewMatrix * vec4(s0, 1.0);
        vNormal = normalize(normalMatrix * n);
        vView = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */`
      uniform vec3 uA; uniform vec3 uB; uniform vec3 uC; uniform vec3 uRim; uniform float uBreath;
      varying vec3 vNormal; varying vec3 vView; varying float vNoise;
      void main(){
        vec3 n = normalize(vNormal);
        float fres = pow(1.0 - max(dot(n, vView), 0.0), 2.2);
        // henna body, saffron glow drifting across, atlantic only in the deepest shade
        float k = smoothstep(-1.0, 0.6, n.y*0.7 + vNoise*0.8 + n.x*0.2);
        vec3 col = mix(mix(uC, uA, 0.55), uA, k);
        col = mix(col, uB, smoothstep(0.05, 0.9, vNoise*0.9 + n.y*0.5 - n.x*0.2) * (0.55 + 0.45*uBreath));
        vec3 L = normalize(vec3(-0.4, 0.7, 0.65));
        float diff = max(dot(n, L), 0.0);
        col *= 0.72 + 0.42*diff;
        col += uRim * fres * (0.45 + 0.3*uBreath);
        float spec = pow(max(dot(reflect(-L, n), vView), 0.0), 40.0);
        col += vec3(1.0, 0.95, 0.85) * spec * 0.35;
        gl_FragColor = vec4(col, 1.0);
      }`,
  });

  const mesh = new THREE.Mesh(new THREE.IcosahedronGeometry(1, small ? 28 : 56), material);
  scene.add(mesh);

  const resize = () => {
    const w = stage.clientWidth, h = stage.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  };
  new ResizeObserver(resize).observe(stage);
  resize();

  // pointer: gentle tilt + "touch" ripples
  let px = 0, py = 0, hover = 0;
  stage.style.pointerEvents = 'auto';
  stage.addEventListener('pointermove', e => {
    const r = stage.getBoundingClientRect();
    px = ((e.clientX - r.left) / r.width) * 2 - 1; py = ((e.clientY - r.top) / r.height) * 2 - 1; hover = 1;
  });
  stage.addEventListener('pointerleave', () => { hover = 0; px = py = 0; });

  stage.classList.add('has-webgl');
  const clock = new THREE.Clock();
  const render = () => {
    requestAnimationFrame(render);
    if (!visible) return;
    const t = performance.now() / 1000;
    const b = breathAt(t);
    uniforms.uTime.value = clock.getElapsedTime();
    uniforms.uBreath.value = b.v;
    uniforms.uHover.value += (hover - uniforms.uHover.value) * 0.05;
    mesh.rotation.y += 0.0022;
    mesh.rotation.x += ((py * 0.35) - mesh.rotation.x) * 0.04;
    mesh.rotation.z += ((-px * 0.25) - mesh.rotation.z) * 0.04;
    renderer.render(scene, camera);
  };
  render();
}
