import * as THREE from 'three';

/** Colours shared with the cartoon scenes (see lib/engine/colors.ts). */
export const mat = (color: string, extra: THREE.MeshLambertMaterialParameters = {}) => new THREE.MeshLambertMaterial({ color, flatShading: true, ...extra });

export function add(parent: THREE.Object3D, geo: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0) {
  const o = new THREE.Mesh(geo, m);
  o.position.set(x, y, z);
  o.castShadow = true;
  o.receiveShadow = true;
  parent.add(o);
  return o;
}

/** Same numbers every visit, so the composition never surprises us. */
export function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** `step` poses a walker for a phase of the stride; `k` is how big the steps are (0 = standing still). */
export type Walker = { root: THREE.Group; step: (phase: number, k?: number) => void };

/** A traveller in the style of the story characters: column robe, narrow belt, small head, one eye dot. Faces +x. */
export function person(robe: string, cloth: string | null, { staff = false, beard = true, skin = '#d9a478' } = {}): Walker {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const R = mat(robe);
  const S = mat(skin);
  add(body, new THREE.CylinderGeometry(0.2, 0.4, 1.45, 9), R, 0, 0.75);
  add(body, new THREE.CylinderGeometry(0.31, 0.325, 0.1, 9), mat('#d0a043'), 0, 0.84);
  add(body, new THREE.SphereGeometry(0.21, 12, 10), S, 0.03, 1.68);
  if (cloth) {
    const c = mat(cloth);
    add(body, new THREE.SphereGeometry(0.255, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.52), c, -0.02, 1.7);
    const drape = add(body, new THREE.CylinderGeometry(0.2, 0.26, 0.5, 8), c, -0.12, 1.5);
    drape.scale.x = 0.6;
  } else {
    add(body, new THREE.SphereGeometry(0.235, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.5), mat('#3a251a'), -0.02, 1.71);
  }
  if (beard) add(body, new THREE.SphereGeometry(0.13, 8, 6), mat('#5b3a24'), 0.12, 1.56).scale.set(0.8, 0.62, 0.95);
  for (const z of [0.09, -0.09]) add(body, new THREE.SphereGeometry(0.026, 6, 6), mat('#1e1410'), 0.225, 1.71, z);
  const arm = new THREE.Group();
  arm.position.set(0.05, 1.32, 0.24);
  add(arm, new THREE.CylinderGeometry(0.07, 0.1, 0.62, 7), R, 0, -0.3);
  add(arm, new THREE.SphereGeometry(0.075, 8, 6), S, 0, -0.64);
  body.add(arm);
  const arm2 = arm.clone();
  arm2.position.z = -0.24;
  body.add(arm2);
  if (staff) {
    const st = add(body, new THREE.CylinderGeometry(0.03, 0.035, 2.2, 6), mat('#6b4a2c'), 0.48, 1.05, 0.28);
    st.rotation.z = -0.06;
    arm.rotation.z = 0.85;
  }
  return {
    root,
    step(p, k = 1) {
      body.position.y = Math.abs(Math.sin(p)) * 0.06 * k;
      body.rotation.z = Math.sin(p) * 0.025 * k;
      if (!staff) arm.rotation.z = Math.sin(p) * 0.4 * k;
      arm2.rotation.z = -Math.sin(p) * 0.4 * k;
    },
  };
}

function legs(parent: THREE.Object3D, m: THREE.Material, xs: number[], zs: number[], top: number, r: number) {
  const out: THREE.Group[] = [];
  for (const x of xs) for (const z of zs) {
    const g = new THREE.Group();
    g.position.set(x, top, z);
    add(g, new THREE.CylinderGeometry(r, r * 0.8, top, 6), m, 0, -top / 2);
    parent.add(g);
    out.push(g);
  }
  return (p: number, amt: number) => out.forEach((g, i) => (g.rotation.z = Math.sin(p + (i % 3 === 0 ? 0 : Math.PI)) * amt));
}

export function camel(blanket: string, rider?: Walker): Walker {
  const root = new THREE.Group();
  const C = mat('#c39558');
  const body = new THREE.Group();
  root.add(body);
  const walk = legs(root, mat('#a87c46'), [-0.6, 0.62], [0.24, -0.24], 1.35, 0.1);
  add(body, new THREE.SphereGeometry(0.62, 10, 8), C, 0, 1.62).scale.set(1.55, 0.82, 0.8);
  add(body, new THREE.SphereGeometry(0.42, 8, 7), C, -0.1, 2.08).scale.set(1.1, 1, 0.8);
  const neck = add(body, new THREE.CylinderGeometry(0.15, 0.25, 1.25, 8), C, 1.18, 2.02);
  neck.rotation.z = -0.62;
  const head = new THREE.Group();
  head.position.set(1.55, 2.55, 0);
  add(head, new THREE.SphereGeometry(0.22, 9, 7), C, 0.08, 0).scale.set(1.5, 0.85, 0.8);
  for (const z of [0.13, -0.13]) {
    add(head, new THREE.ConeGeometry(0.05, 0.16, 5), C, -0.14, 0.2, z);
    add(head, new THREE.SphereGeometry(0.028, 6, 6), mat('#1e1410'), 0.16, 0.07, z * 1.28);
  }
  body.add(head);
  const tail = add(body, new THREE.CylinderGeometry(0.03, 0.05, 0.7, 5), C, -1.02, 1.45);
  tail.rotation.z = -0.35;
  add(body, new THREE.BoxGeometry(0.95, 0.5, 1.12), mat(blanket), -0.1, 1.92);
  add(body, new THREE.BoxGeometry(0.98, 0.09, 1.15), mat('#e0b84a'), -0.1, 1.72);
  if (rider) {
    rider.root.position.set(-0.1, 1.72, 0);
    rider.root.scale.setScalar(0.88);
    body.add(rider.root);
  }
  return {
    root,
    step(p, k = 1) {
      walk(p, 0.36 * k);
      body.position.y = Math.sin(p * 2) * 0.04 * k;
      body.rotation.z = Math.sin(p) * 0.018 * k;
      head.rotation.z = Math.sin(p + 0.8) * 0.09;
      tail.rotation.x = Math.sin(p * 1.3) * 0.3;
    },
  };
}

export function sheep(size = 1): Walker {
  const root = new THREE.Group();
  const W = mat('#f3ead8');
  const D = mat('#3d2c25');
  const body = new THREE.Group();
  root.add(body);
  const walk = legs(root, D, [-0.24, 0.24], [0.13, -0.13], 0.36, 0.05);
  for (const [x, y, z, r] of [[0, 0.6, 0, 0.36], [-0.26, 0.62, 0.06, 0.28], [0.22, 0.66, -0.05, 0.28], [0.02, 0.8, 0.04, 0.24]]) add(body, new THREE.IcosahedronGeometry(r, 1), W, x, y, z);
  add(body, new THREE.SphereGeometry(0.16, 8, 7), D, 0.5, 0.74).scale.set(1.25, 1, 0.85);
  root.scale.setScalar(size);
  return {
    root,
    step(p, k = 1) {
      walk(p * 1.4, 0.45 * k);
      body.position.y = Math.abs(Math.sin(p * 1.4)) * 0.05 * k;
    },
  };
}

export function palm(height: number, lean: number) {
  const g = new THREE.Group();
  const T = mat('#8a6340');
  let x = 0, y = 0;
  const n = 6;
  for (let i = 0; i < n; i++) {
    const a = lean * (i / n);
    const h = height / n;
    const seg = add(g, new THREE.CylinderGeometry(0.13 - i * 0.008, 0.18 - i * 0.012, h * 1.08, 7), T, x + (Math.sin(a) * h) / 2, y + (Math.cos(a) * h) / 2);
    seg.rotation.z = -a;
    x += Math.sin(a) * h;
    y += Math.cos(a) * h;
  }
  const crown = new THREE.Group();
  crown.position.set(x, y, 0);
  // a bent, pointed leaf
  const leaf = new THREE.PlaneGeometry(2.1, 0.5, 6, 2);
  const p = leaf.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const u = (p.getX(i) + 1.05) / 2.1;
    const side = p.getY(i);
    p.setXYZ(i, u * 2, 0.55 * Math.sin(u * 2.1) - u * u * 1.05 - Math.abs(side) * 0.5, side * Math.sin(Math.PI * Math.min(1, u * 0.86 + 0.14)) * 1.5);
  }
  leaf.computeVertexNormals();
  for (let i = 0; i < 9; i++) {
    const l = add(crown, leaf, mat(i % 2 ? '#5f9142' : '#4d7c38', { side: THREE.DoubleSide }));
    l.rotation.y = (i / 9) * Math.PI * 2;
    l.scale.setScalar(0.9 + (i % 3) * 0.12);
  }
  for (let i = 0; i < 4; i++) add(crown, new THREE.SphereGeometry(0.1, 6, 5), mat('#8f4f2a'), Math.cos(i * 1.6) * 0.16, -0.12, Math.sin(i * 1.6) * 0.16);
  g.add(crown);
  return { root: g, crown };
}

/** Soft round glow, optionally with the long rays of the Bethlehem star. */
export function glowTexture(rays = false) {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const x = c.getContext('2d')!;
  const g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(rays ? 0.06 : 0.2, 'rgba(255,255,255,.65)');
  g.addColorStop(rays ? 0.25 : 0.5, 'rgba(255,255,255,.16)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, 256, 256);
  if (rays) {
    x.globalCompositeOperation = 'lighter';
    for (const [w, h] of [[3, 122], [122, 3], [3.5, 60], [60, 3.5]]) {
      const turned = w === 3.5 || h === 3.5;
      x.save();
      x.translate(128, 128);
      if (turned) x.rotate(Math.PI / 4);
      const r = x.createRadialGradient(0, 0, 0, 0, 0, Math.max(w, h));
      r.addColorStop(0, 'rgba(255,255,255,1)');
      r.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = r;
      x.beginPath();
      x.ellipse(0, 0, w, h, 0, 0, Math.PI * 2);
      x.fill();
      x.restore();
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function glow(tex: THREE.Texture, color: string, size: number) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
  s.scale.setScalar(size);
  return s;
}

/** Sky behind everything: three colours blended top to bottom, in screen space. */
export function skyDome() {
  const u = { a: { value: new THREE.Color() }, b: { value: new THREE.Color() }, c: { value: new THREE.Color() } };
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    new THREE.ShaderMaterial({
      uniforms: u, depthTest: false, depthWrite: false, fog: false,
      vertexShader: 'varying float v; void main(){ v = position.y * .5 + .5; gl_Position = vec4(position.xy, 1., 1.); }',
      fragmentShader: 'uniform vec3 a,b,c; varying float v; void main(){ vec3 k = v > .68 ? mix(b, a, smoothstep(.68, 1., v)) : mix(c, b, smoothstep(.36, .68, v)); gl_FragColor = vec4(k, 1.); \n#include <colorspace_fragment>\n }',
    }),
  );
  m.frustumCulled = false;
  m.renderOrder = -10;
  return { mesh: m, u };
}

const A = new THREE.Color();
const B = new THREE.Color();
/** Sets `out` between a day colour and a night colour. */
export const blend = (out: THREE.Color, day: string, night: string, m: number) => out.copy(A.set(day)).lerp(B.set(night), m);

export function starField(n: number, seed: number, w: number, h: number, y0: number, z: number) {
  const r = seeded(seed);
  const pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) pos.set([(r() - 0.5) * w, y0 + r() * h, z - r() * 6], i * 3);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  return new THREE.Points(g, new THREE.PointsMaterial({ color: '#fff3d0', size: 2.4, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false, fog: false }));
}

export function disposeScene(scene: THREE.Scene) {
  scene.traverse((o) => {
    const m = o as THREE.Mesh;
    m.geometry?.dispose();
    for (const x of Array.isArray(m.material) ? m.material : m.material ? [m.material] : []) {
      (x as THREE.SpriteMaterial).map?.dispose();
      x.dispose();
    }
  });
}

/** What every 3D scene gives the canvas component. `night` runs 0 (light mode) to 1 (dark mode); `xmas` runs 0 to 1 for Christmas mode, on top of night. */
export type World = {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  resize: (aspect: number) => void;
  update: (s: { t: number; dt: number; night: number; xmas: number; scroll: number; px: number; py: number }) => void;
};
