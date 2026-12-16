import * as THREE from 'three';
import { add, blend, glow, glowTexture, mat, person, seeded, skyDome, smooth, starField, type World } from './kit';

const SEA = 3.1;
const FLOOR = -1.2;

/** The Red Sea. It opens as the visitor scrolls, and the people walk through: behind a pillar of cloud in light mode, a pillar of fire in dark mode (Exodus 13:21). */
export function seaWorld(): World {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1.6, 0.1, 200);
  const r = seeded(5);
  const sky = skyDome();
  const fog = new THREE.Fog('#fff', 26, 88);
  scene.fog = fog;
  const hemi = new THREE.HemisphereLight('#fff', '#3f7f92', 1.6);
  const key = new THREE.DirectionalLight('#fff', 2.2);
  key.position.set(-8, 16, 14);
  scene.add(sky.mesh, hemi, key);

  // sea bed
  const bed = new THREE.PlaneGeometry(40, 96, 40, 60);
  bed.rotateX(-Math.PI / 2);
  bed.translate(0, 0, -34);
  const bp = bed.attributes.position;
  for (let i = 0; i < bp.count; i++) bp.setY(i, FLOOR + (r() - 0.5) * 0.16 + smooth(5, 13, bp.getZ(i)) * 1.6);
  bed.computeVertexNormals();
  scene.add(new THREE.Mesh(bed, mat('#d9bd86')));
  for (let i = 0; i < 46; i++) {
    const s = 0.1 + r() * 0.28;
    const k = add(scene, new THREE.DodecahedronGeometry(s, 0), mat(['#a9805a', '#c98a78', '#8fa07a'][i % 3]), (r() - 0.5) * 9, FLOOR + s * 0.35, 4 - r() * 52);
    k.rotation.set(r() * 3, r() * 3, 0);
  }

  // water: columns are packed tightly near the middle, where the walls stand
  const NX = 120, NZ = 64;
  const water = new THREE.PlaneGeometry(2, 1, NX, NZ);
  const wp = water.attributes.position;
  const U = new Float32Array(wp.count), Z = new Float32Array(wp.count);
  for (let i = 0; i < wp.count; i++) {
    U[i] = wp.getX(i);
    Z[i] = 9 - (0.5 - wp.getY(i)) * 92;
  }
  const wc = new THREE.BufferAttribute(new Float32Array(wp.count * 3), 3);
  water.setAttribute('color', wc);
  const surface = new THREE.Mesh(water, new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide }));
  surface.frustumCulled = false;
  scene.add(surface);
  const deep = new THREE.Color(), shallow = new THREE.Color(), foam = new THREE.Color(), c = new THREE.Color();

  // fish that can be seen swimming in the walls
  const fishGeo = new THREE.ConeGeometry(0.16, 0.6, 5);
  fishGeo.rotateX(Math.PI / 2);
  fishGeo.scale(0.35, 1, 1);
  const fish = Array.from({ length: 16 }, (_, i) => {
    const m = new THREE.Mesh(fishGeo, mat(['#f2b84b', '#e98a5b', '#f3ead0'][i % 3], { emissive: '#4a3010' }));
    scene.add(m);
    return { m, side: i % 2 ? 1 : -1, y: 0.2 + r() * 1.9, z: r() * 44, v: 0.7 + r() * 0.9 };
  });

  // Moses on the shore, staff raised
  const moses = person('#8a5a36', '#f3ead0');
  moses.root.position.set(-3.5, 0.75, 7.6);
  moses.root.rotation.y = Math.PI / 2 - 0.35;
  moses.root.scale.setScalar(1.35);
  scene.add(moses.root);
  const raised = new THREE.Group();
  raised.position.set(0.08, 1.36, -0.2);
  add(raised, new THREE.CylinderGeometry(0.08, 0.1, 0.72, 7), mat('#8a5a36'), 0, 0.34);
  add(raised, new THREE.CylinderGeometry(0.03, 0.04, 2.3, 6), mat('#5e3f25'), 0, 0.95);
  moses.root.add(raised);
  const rock = add(scene, new THREE.DodecahedronGeometry(1.5, 0), mat('#b08a62'), -3.5, -0.35, 7.7);
  rock.scale.set(1.2, 0.8, 1);

  // the people, as instances
  const N = 64;
  const robes = ['#3f6e9a', '#a9452f', '#5f7f3e', '#d0a043', '#6b4a7e', '#c9702e', '#ece6d6', '#3e7f7a'];
  const robe = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.2, 0.4, 1.45, 8).translate(0, 0.74, 0), mat('#fff'), N);
  const head = new THREE.InstancedMesh(new THREE.SphereGeometry(0.25, 9, 8).translate(0, 1.7, 0), mat('#fff'), N);
  robe.frustumCulled = head.frustumCulled = false;
  const folk = Array.from({ length: N }, (_, i) => {
    robe.setColorAt(i, c.set(robes[i % robes.length]));
    head.setColorAt(i, c.set(['#f3ead0', '#e8d3a4', '#4a3022', '#ece6d6'][Math.floor(r() * 4)]));
    return { x: (r() - 0.5) * 4.2, z: 9 + i * 0.5 + r(), s: r() > 0.75 ? 0.6 : 0.88 + r() * 0.16 };
  });
  scene.add(robe, head);
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), S = new THREE.Vector3(), E = new THREE.Euler();

  // pillar of cloud / fire
  const pillarMat = new THREE.MeshLambertMaterial({ color: '#fff', emissive: '#8a8474', flatShading: true, fog: false });
  const pillar = Array.from({ length: 22 }, (_, i) => {
    const m = new THREE.Mesh(new THREE.IcosahedronGeometry(1.5 + r() * 0.9, 1), pillarMat);
    m.userData = { y: i * 0.95, a: r() * 6, k: 0.5 + r() * 0.5 };
    scene.add(m);
    return m;
  });
  const soft = glowTexture();
  const flames = Array.from({ length: 54 }, (_, i) => {
    const s = glow(soft, ['#ff4a12', '#ff7a1c', '#ffb638'][i % 3], 5);
    scene.add(s);
    return { s, a: r(), x: r() * 2 - 1, v: 0.16 + r() * 0.12 };
  });
  const halo = glow(soft, '#fff', 46);
  halo.position.set(0, 12, -56);
  const fire = new THREE.PointLight('#ff9a3c', 0, 70, 1.1);
  fire.position.set(0, 7, -38);
  const stars = starField(260, 21, 170, 60, 2, -84);
  scene.add(halo, fire, stars);

  // spray along the tops of the walls
  const spray = new Float32Array(160 * 3);
  const seed = Array.from({ length: 160 }, () => [r(), r(), r()]);
  const sprayGeo = new THREE.BufferGeometry();
  sprayGeo.setAttribute('position', new THREE.BufferAttribute(spray, 3));
  const sprayMat = new THREE.PointsMaterial({ map: soft, color: '#fff', size: 0.34, transparent: true, opacity: 0.7, depthWrite: false });
  const mist = new THREE.Points(sprayGeo, sprayMat);
  mist.frustumCulled = false;
  scene.add(mist);

  let cx = 0, p = 0, first = true, back = 0;
  return {
    scene,
    camera,
    resize(aspect) {
      camera.fov = aspect < 0.9 ? 56 : 42;
      back = aspect < 0.9 ? 2 : 0;
    },
    update({ t, dt, night: m, scroll, px }) {
      // `scroll` runs 0..1 while the section crosses the screen; follow it softly
      p = first ? scroll : p + (scroll - p) * Math.min(1, dt * 3.5);
      first = false;
      const open = smooth(0.1, 0.4, p);
      cx += (px * 0.9 - cx) * Math.min(1, dt * 3);
      camera.position.set(cx, 6.2 - open * 0.9, 18 + back - p * 3);
      camera.lookAt(cx * 0.3, 3.5, -8);

      blend(sky.u.a.value, '#78b4dc', '#0a1030', m);
      blend(sky.u.b.value, '#c3e0e8', '#252a60', m);
      blend(sky.u.c.value, '#ffe6b8', '#8a4a5c', m);
      blend(fog.color, '#e6dcc0', '#4a3560', m);
      hemi.intensity = 1.9 - m * 0.95;
      blend(hemi.color, '#f2f8ff', '#8a90e0', m);
      blend(key.color, '#ffedca', '#93a4ff', m);
      key.intensity = 2.1 - m * 1.2;
      blend(deep, '#2f7f9e', '#1a3f78', m);
      blend(shallow, '#4fb3c6', '#2f68a4', m);
      blend(foam, '#f4fbf6', '#b9cdf4', m);

      // the sea itself
      const gap = open * 3.3;
      for (let i = 0; i < wp.count; i++) {
        const u = U[i], z = Z[i];
        const au = Math.abs(u);
        // x spreads from the edge of the gap outwards
        const out = au ** 2.1 * 46;
        const taper = 1 + smooth(-4, 9, z) * 0.35 * open;
        const x = Math.sign(u) * (gap * taper * Math.min(1, au * 60) + out);
        const wave = Math.sin(x * 0.55 + t * 1.1) * 0.16 + Math.sin(z * 0.5 - t * 0.9 + x * 0.2) * 0.2 + Math.sin((x + z) * 1.1 + t * 1.7) * 0.07;
        const wall = smooth(0.03, 0.85, out + (1 - open) * 2);
        const heap = open * 1.5 * Math.exp(-(((out - 1.3) / 1.5) ** 2));
        const shore = smooth(7.8, 4.2, z);
        const top = SEA + wave + heap;
        const y = FLOOR - 0.3 + (top - FLOOR + 0.3) * wall * shore;
        wp.setXYZ(i, x + Math.sin(y * 1.6 + t * 1.4 + z * 0.6) * 0.14 * open * (1 - smooth(2, 5, out)), y, z);
        const lift = smooth(0.2, 0.95, wall) * smooth(0.5, 1, shore);
        c.copy(deep).lerp(shallow, 0.5 + wave * 1.6 - (1 - lift) * 0.2);
        const crest = open * Math.exp(-(((out - 1) / 0.3) ** 2)) + (1 - shore) * 0.8 + Math.max(0, wave - 0.27) * 2.2;
        c.lerp(foam, Math.min(0.92, crest));
        wc.setXYZ(i, c.r, c.g, c.b);
      }
      wp.needsUpdate = wc.needsUpdate = true;

      fish.forEach((f) => {
        const z = 2 - ((f.z + t * f.v) % 44);
        f.m.visible = open > 0.6;
        f.m.position.set(f.side * (gap * (1 + smooth(-4, 9, z) * 0.35) - 0.02 + Math.sin(t * 3 + f.z) * 0.05), f.y + Math.sin(t + f.z) * 0.2, z);
        f.m.rotation.y = Math.PI + Math.sin(t * 8 + f.z) * 0.25;
      });

      // the crossing follows the scroll, so nobody is in the gap while it is closed
      const go = smooth(0.26, 0.85, p) * 44;
      folk.forEach((f, i) => {
        const z = f.z - go;
        const ph = t * 5 + i * 1.7;
        const y = FLOOR + smooth(5, 13, z) * 1.6 + Math.abs(Math.sin(ph)) * 0.07;
        E.set(0, 0, Math.sin(ph) * 0.04);
        M.compose(V.set(f.x * (1 + smooth(6, 12, z) * 0.6) , y, z), Q.setFromEuler(E), S.setScalar(f.s));
        robe.setMatrixAt(i, M);
        head.setMatrixAt(i, M);
      });
      robe.instanceMatrix.needsUpdate = head.instanceMatrix.needsUpdate = true;
      moses.root.position.y = 0.72;
      raised.rotation.x = -0.15 - open * 0.12 + Math.sin(t * 0.8) * 0.02;

      flames.forEach(({ s, a, x, v }, i) => {
        const life = (t * v + a) % 1;
        const wide = Math.sin(Math.min(1, life * 1.6 + 0.2) * Math.PI * 0.62);
        s.position.set((x * 1.5 + Math.sin(t * 2.2 + a * 20 + life * 5) * 0.5) * wide, -1.5 + life * 21, -52 + x);
        s.scale.set(4.6 * (1.15 - life * 0.75), 7 * (1.1 - life * 0.6), 1);
        s.material.opacity = m * Math.min(1, life * 7) * (1 - life) ** 0.8 * (i % 3 ? 0.5 : 0.75);
      });
      pillar.forEach((b) => {
        const { y, a, k } = b.userData;
        const rise = (y + t * (0.35 + m * 1.6)) % 21;
        b.position.set(Math.sin(a + t * 0.5 * k + rise * 0.4) * 0.8, rise - 1, -58 + Math.cos(a + rise) * 0.7);
        b.visible = m < 0.98;
        b.scale.setScalar(1.25 * (1 - m) * (1 - Math.abs(rise / 21 - 0.45) * 0.5));
        b.rotation.y = t * 0.3 * k + a;
      });
      blend(halo.material.color, '#fff0c8', '#ff8a35', m);
      halo.material.opacity = 0.16 + m * 0.5 + Math.sin(t * 6) * 0.03 * m;
      fire.intensity = m * (300 + Math.sin(t * 9) * 24);
      stars.material.opacity = m * 0.9;

      for (let i = 0; i < seed.length; i++) {
        const [a, b, d] = seed[i];
        const life = (t * (0.35 + d * 0.4) + a) % 1;
        const z = 4 - b * 44;
        spray[i * 3] = (i % 2 ? 1 : -1) * (gap * (1 + smooth(-4, 9, z) * 0.35) + 1.1 - life * 1.1);
        spray[i * 3 + 1] = SEA + 1.4 + Math.sin(life * Math.PI) * 0.8 - life * 1.3;
        spray[i * 3 + 2] = z;
      }
      sprayGeo.attributes.position.needsUpdate = true;
      sprayMat.opacity = open * 0.65;
    },
  };
}
