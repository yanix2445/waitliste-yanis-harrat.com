// The YH jelly, rendered for real: a glossy orange blob with a white icing cap,
// the mascot's own material. Calm or restless depending on `state.amp`.

import {
  NeutralToneMapping,
  BackSide,
  BoxGeometry,
  Color,
  DirectionalLight,
  IcosahedronGeometry,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Raycaster,
  Scene,
  ShaderMaterial,
  SRGBColorSpace,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";

// Ashima simplex noise (MIT), shared by the vertex and fragment stages.
const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+10.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.0-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;vec4 s1=floor(b1)*2.0+1.0;vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.5-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);m=m*m;
  return 105.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
uniform float uTime;
uniform float uAmp;
uniform float uFreq;
uniform float uIcing;
uniform vec3 uIcingColor;
uniform vec3 uPoke;
uniform float uPokeAmt;
float jelly(vec3 p){
  vec3 q=p*uFreq;
  float n=snoise(q+vec3(0.0,uTime*0.28,uTime*0.09))*0.82+snoise(q*1.9-vec3(uTime*0.15))*0.18;
  // A press pushes the surface in where the visitor clicked, then it wobbles back.
  float poke=exp(-distance(normalize(p),uPoke)*distance(normalize(p),uPoke)*5.0)*uPokeAmt;
  return n*uAmp-poke;
}
`;

const ORANGE = new Color("#ff6400");
const ICING = new Color("#fffaf5");

export function createJelly(canvas, { reducedMotion = false, onReady } = {}) {
  const small = Math.min(innerWidth, innerHeight) < 700;
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 1.75));
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = NeutralToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.outputColorSpace = SRGBColorSpace;

  const scene = new Scene();
  const camera = new PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.set(0, 0.15, 7.2);

  // A small photo studio for the reflections: a grey room and three softboxes.
  const pmrem = new PMREMGenerator(renderer);
  const studio = new Scene();
  studio.add(new Mesh(new BoxGeometry(12, 12, 12), new MeshBasicMaterial({ color: new Color(0.55, 0.53, 0.5), side: BackSide })));
  const softbox = (w, h, x, y, z, intensity, ry = 0, rx = 0) => {
    const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(intensity, intensity, intensity * 0.96) }));
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, 0);
    studio.add(m);
  };
  softbox(6, 2.2, 0, 5.5, 0, 6, 0, Math.PI / 2);
  softbox(2.4, 4.5, -5.5, 1, 2, 3.2, Math.PI / 2);
  softbox(2, 3, 5.5, 0.5, -1, 1.6, -Math.PI / 2);
  scene.environment = pmrem.fromScene(studio, 0.035).texture;

  const key = new DirectionalLight("#ffffff", 1.6);
  key.position.set(-3, 5, 4);
  const rim = new DirectionalLight("#ffb48a", 1.4);
  rim.position.set(4, 1.5, -3);
  scene.add(key, rim);

  const uniforms = {
    uTime: { value: 0 },
    uAmp: { value: 0.26 },
    uFreq: { value: 0.92 },
    uIcing: { value: 0.6 },
    uIcingColor: { value: ICING.clone().convertSRGBToLinear() },
    uPoke: { value: new Vector3(0, 0, 1) },
    uPokeAmt: { value: 0 },
  };

  const material = new MeshPhysicalMaterial({
    color: ORANGE,
    roughness: 0.12,
    metalness: 0,
    clearcoat: 1,
    clearcoatRoughness: 0.06,
    sheen: 0.3,
    sheenRoughness: 0.35,
    sheenColor: new Color("#ffd2a8"),
    transmission: small ? 0 : 0.12,
    thickness: 1.6,
    attenuationColor: new Color("#ff5200"),
    attenuationDistance: 0.5,
    ior: 1.36,
    envMapIntensity: 1.1,
  });
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", `#include <common>\n${NOISE}\nvarying vec3 vJelly;`)
      .replace(
        "#include <beginnormal_vertex>",
        `vec3 jn = normalize(normal);
        vec3 jt = normalize(cross(jn, abs(jn.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
        vec3 jb = normalize(cross(jn, jt));
        float je = 0.012;
        vec3 jp0 = position + jn * jelly(position);
        vec3 jq1 = position + jt * je; vec3 jp1 = jq1 + normalize(jq1) * jelly(jq1);
        vec3 jq2 = position + jb * je; vec3 jp2 = jq2 + normalize(jq2) * jelly(jq2);
        vec3 objectNormal = normalize(cross(jp1 - jp0, jp2 - jp0));
        if (dot(objectNormal, jn) < 0.0) objectNormal = -objectNormal;
        #ifdef USE_TANGENT
          vec3 objectTangent = vec3(tangent.xyz);
        #endif`,
      )
      .replace("#include <begin_vertex>", "vec3 transformed = position + normal * jelly(position);\nvJelly = transformed;");
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", `#include <common>\n${NOISE}\nvarying vec3 vJelly;`)
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
        vec3 jd = normalize(vJelly);
        float drip = snoise(vec3(jd.x * 3.1, 0.0, jd.z * 3.1)) * 0.16 + snoise(vec3(jd.x * 8.5, 2.0, jd.z * 8.5)) * 0.05;
        float cap = smoothstep(uIcing - 0.012, uIcing + 0.012, jd.y + drip);
        diffuseColor.rgb = mix(diffuseColor.rgb, uIcingColor, cap);`,
      )
      // The icing is creamy, not glassy.
      .replace(
        "#include <roughnessmap_fragment>",
        `#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, 0.32, cap);`,
      )
      .replace(
        "#include <transmission_fragment>",
        `#include <transmission_fragment>
        #ifdef USE_TRANSMISSION
          material.transmission *= (1.0 - cap);
        #endif`,
      );
  };

  const blob = new Mesh(new IcosahedronGeometry(1, small ? 48 : 96), material);
  scene.add(blob);

  // Contact shadow on the studio floor.
  const shadow = new Mesh(
    new PlaneGeometry(3.4, 3.4),
    new ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { uStrength: { value: 0.42 } },
      vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader:
        "uniform float uStrength; varying vec2 vUv; void main(){ float d = distance(vUv, vec2(0.5)) * 2.0; float a = pow(1.0 - smoothstep(0.0, 1.0, d), 2.2) * uStrength; gl_FragColor = vec4(0.18, 0.08, 0.03, a); }",
    }),
  );
  shadow.rotation.x = -Math.PI / 2;
  scene.add(shadow);

  // State the page drives: restlessness, where the blob sits, how big it is.
  const state = { amp: 0.26, x: 0.9, y: 0.05, scale: 1, spin: 0 };
  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
  const raycaster = new Raycaster();
  const ndc = new Vector2();
  let poke = 0;
  let paused = reducedMotion;
  let running = false;
  let frame = 0;
  let last = performance.now();
  let time = 0;
  let ready = false;

  const resize = () => {
    const w = canvas.clientWidth || innerWidth;
    const h = canvas.clientHeight || innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Portrait screens pull the camera back so the blob keeps its margins.
    camera.position.z = w / h < 0.8 ? 9.6 : 7.2;
    camera.updateProjectionMatrix();
    render();
  };

  const render = () => {
    blob.position.set(state.x, state.y, 0);
    blob.scale.setScalar(state.scale);
    blob.rotation.set(pointer.sy * 0.35, state.spin + pointer.sx * 0.5, 0);
    shadow.position.set(state.x, state.y - 1.32 * state.scale, 0);
    shadow.scale.setScalar(state.scale * (1 - state.amp * 0.4));
    uniforms.uAmp.value = state.amp;
    uniforms.uPokeAmt.value = poke;
    renderer.render(scene, camera);
    if (!ready) {
      ready = true;
      onReady?.();
    }
  };

  const loop = (now) => {
    if (!running) return;
    frame = requestAnimationFrame(loop);
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (!paused) {
      time += dt;
      state.spin += dt * 0.12;
    }
    uniforms.uTime.value = time;
    const follow = 1 - Math.exp(-dt * 3);
    pointer.sx += (pointer.x - pointer.sx) * follow;
    pointer.sy += (pointer.y - pointer.sy) * follow;
    poke *= Math.exp(-dt * 3.2);
    render();
  };

  const start = () => {
    if (running) return;
    running = true;
    last = performance.now();
    frame = requestAnimationFrame(loop);
  };
  const stop = () => {
    running = false;
    cancelAnimationFrame(frame);
  };

  const onPointerMove = (event) => {
    pointer.x = (event.clientX / innerWidth) * 2 - 1;
    pointer.y = (event.clientY / innerHeight) * 2 - 1;
  };

  // Pressing the jelly dents it where it was touched.
  const press = (event) => {
    if (paused) return false;
    ndc.set((event.clientX / innerWidth) * 2 - 1, -(event.clientY / innerHeight) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    const hit = raycaster.intersectObject(blob)[0];
    if (!hit) return false;
    const local = blob.worldToLocal(hit.point.clone()).normalize();
    uniforms.uPoke.value.copy(local);
    poke = 0.5;
    return true;
  };

  resize();
  addEventListener("resize", resize);
  addEventListener("pointermove", onPointerMove, { passive: true });

  return {
    state,
    start,
    stop,
    render,
    press,
    setPaused(value) {
      paused = value;
      render();
    },
    dispose() {
      stop();
      removeEventListener("resize", resize);
      removeEventListener("pointermove", onPointerMove);
      renderer.dispose();
      pmrem.dispose();
    },
  };
}
