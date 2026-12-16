import * as THREE from 'three';
import { nativity } from './nativity';
import { add, blend, camel, glow, glowTexture, mat, palm, person, seeded, sheep, skyDome, smooth, starField, type Walker, type World } from './kit';

const ROAD = 3.2;
/** Height of the sand at any spot. The road stays nearly flat. */
function ground(x: number, z: number) {
  const dunes = 0.55 * Math.sin(x * 0.17 + z * 0.11) + 0.35 * Math.sin(x * 0.33 - z * 0.21 + 1.3);
  const back = Math.max(0, -8 - z) * 0.085 * (1 + 0.5 * Math.sin(x * 0.11 + 1) + 0.25 * Math.sin(x * 0.27 + z * 0.1));
  const road = Math.exp(-(((z - ROAD) / 4) ** 2));
  return (dunes + back) * (1 - road) + 0.12 * Math.sin(x * 0.2) * road;
}

function house(w: number, h: number, d: number, dome: boolean, windows: THREE.MeshBasicMaterial, tone: string) {
  const g = new THREE.Group();
  const W = mat(tone);
  add(g, new THREE.BoxGeometry(w, h, d), W, 0, h / 2);
  add(g, new THREE.BoxGeometry(w * 1.06, 0.14, d * 1.06), mat('#c9a66e'), 0, h);
  if (dome) add(g, new THREE.SphereGeometry(w * 0.36, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), mat('#f2e3c0'), 0, h + 0.06);
  add(g, new THREE.PlaneGeometry(w * 0.2, h * 0.42), mat('#6b4630'), -w * 0.22, h * 0.21, d / 2 + 0.012);
  for (const x of [0.08, 0.32]) {
    const win = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.13, w * 0.17), windows);
    win.position.set(w * x, h * 0.64, d / 2 + 0.014);
    g.add(win);
  }
  return g;
}

function ark() {
  const g = new THREE.Group();
  const s = new THREE.Shape();
  s.moveTo(-3.4, 1.5);
  s.quadraticCurveTo(-2.7, -0.2, -1.7, -0.3);
  s.lineTo(1.7, -0.3);
  s.quadraticCurveTo(2.7, -0.2, 3.4, 1.5);
  s.closePath();
  add(g, new THREE.ExtrudeGeometry(s, { depth: 1.8, bevelEnabled: false, curveSegments: 5 }), mat('#83532f'), 0, 0, -0.9);
  add(g, new THREE.BoxGeometry(6.6, 0.16, 2), mat('#5f3a20'), 0, 1.45);
  add(g, new THREE.BoxGeometry(3.8, 1.1, 1.4), mat('#a06a3e'), 0, 2.05);
  const roof = new THREE.Shape([new THREE.Vector2(-1, 0), new THREE.Vector2(1, 0), new THREE.Vector2(0, 0.75)]);
  const r = add(g, new THREE.ExtrudeGeometry(roof, { depth: 4.3, bevelEnabled: false }), mat('#6a3f24'), -2.15, 2.58, 0);
  r.rotation.y = Math.PI / 2;
  for (const x of [-1.2, -0.4, 0.4, 1.2]) add(g, new THREE.PlaneGeometry(0.34, 0.34), mat('#3a2417'), x, 2.12, 0.71);
  return g;
}

/** The opening scene: travellers on the road to a small town, the ark resting on its mountain. Morning in light mode, a starry night in dark mode. */
export function heroWorld(): World {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1.6, 0.1, 200);
  const r = seeded(11);
  const sky = skyDome();
  scene.add(sky.mesh);
  const fog = new THREE.Fog('#fff', 30, 105);
  scene.fog = fog;

  const hemi = new THREE.HemisphereLight('#fff', '#c9a26a', 1.5);
  const key = new THREE.DirectionalLight('#fff', 2.4);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -24, right: 24, top: 18, bottom: -14, near: 1, far: 80 });
  key.shadow.bias = -0.0008;
  key.shadow.normalBias = 0.04;
  scene.add(hemi, key, key.target);

  // sand
  const land = new THREE.PlaneGeometry(190, 92, 120, 70);
  land.rotateX(-Math.PI / 2);
  land.translate(0, 0, -30);
  const lp = land.attributes.position;
  const colors = new Float32Array(lp.count * 3);
  const c = new THREE.Color();
  for (let i = 0; i < lp.count; i++) {
    const x = lp.getX(i), z = lp.getZ(i);
    const y = ground(x, z);
    lp.setY(i, y);
    const green = smooth(0.35, 0.9, Math.sin(x * 0.13 + 2) * Math.cos(z * 0.16) + r() * 0.2) * smooth(-40, -6, z) * (1 - smooth(1, 4, z));
    c.set('#e9cf98').lerp(new THREE.Color('#cf9f64'), Math.min(1, smooth(-6, -44, z) * 0.8 + r() * 0.12)).lerp(new THREE.Color('#9fb06a'), green * 0.75);
    c.toArray(colors, i * 3);
  }
  land.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  land.computeVertexNormals();
  const landMat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
  const snowy: THREE.MeshLambertMaterial[] = [landMat]; // these turn white at Christmas
  const sand = new THREE.Mesh(land, landMat);
  sand.receiveShadow = true;
  scene.add(sand);

  const rocks: string[] = [];
  // mountains, with the ark at rest on the tallest
  for (const [x, z, rad, h, col] of [[25, -46, 17, 13.5, '#b98a5e'], [43, -54, 18, 11, '#b08560'], [4, -60, 17, 9, '#c79a6c'], [-30, -58, 22, 10, '#c79a6c'], [-52, -56, 20, 13, '#b98a5e']] as const) {
    const geo = new THREE.CylinderGeometry(x === 25 ? 3.1 : 0.2, rad, h, 9, 4);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) if (p.getY(i) < h / 2 - 0.1 && p.getY(i) > -h / 2 + 0.1) p.setX(i, p.getX(i) * (1 + Math.sin(i * 12.9) * 0.09));
    geo.computeVertexNormals();
    const rock = mat(col);
    snowy.push(rock);
    rocks.push(col);
    const m = add(scene, geo, rock, x, h / 2 - 1, z);
    m.castShadow = false;
  }
  const boat = ark();
  boat.position.set(25, 12.9, -45.5);
  boat.scale.setScalar(1.15);
  boat.rotation.y = -0.25;
  scene.add(boat);

  // the town
  const windows = new THREE.MeshBasicMaterial({ color: '#5a3d2c' });
  const town = new THREE.Group();
  const tones = ['#f0dfba', '#e6cf9f', '#ecd6ab', '#dcc08d'];
  for (const [x, z, w, h, dome] of [[0, 0, 2.2, 1.9, 1], [2.5, 0.6, 1.8, 1.5, 0], [-2.3, 0.8, 1.9, 1.4, 0], [1.2, -2.2, 2, 2.9, 0], [-1.2, -2.4, 1.8, 2.5, 1], [3.6, -1.6, 1.9, 2.3, 1], [-3.6, -1.4, 1.8, 2, 0], [5.4, -0.4, 1.7, 1.4, 0], [0.2, -4.6, 2, 3.6, 0], [2.8, -4.4, 1.8, 3.1, 1], [-2.6, -4.4, 1.8, 2.8, 0]]) {
    const b = house(w, h, w * 0.9, !!dome, windows, tones[Math.floor(r() * 4)]);
    b.position.set(x, 0, z);
    b.rotation.y = (r() - 0.5) * 0.3;
    town.add(b);
  }
  town.position.set(8.5, ground(8.5, -9) - 0.25, -8);
  scene.add(town);
  const townLight = new THREE.PointLight('#ffb054', 0, 16, 1.6);
  townLight.position.set(8.5, town.position.y + 2.2, -3.5);
  scene.add(townLight);

  // palms, rocks and tents
  const palms = ([[14.5, -1, 4.6, 0.35], [16.2, -2.5, 3.6, -0.3], [2.6, -4, 3.4, 0.25], [-14.5, -3, 4.2, 0.4], [-16.3, -1.4, 3.2, -0.25], [-5.5, -11, 3.2, 0.3]] as const).map(([x, z, h, lean], i) => {
    const p = palm(h, lean);
    p.root.position.set(x, ground(x, z) - 0.1, z);
    p.root.rotation.y = i * 1.1;
    scene.add(p.root);
    return p;
  });
  for (let i = 0; i < 34; i++) {
    const x = (r() - 0.5) * 46, z = r() > 0.5 ? 5.5 + r() * 6 : -6 + r() * 6;
    const s = 0.1 + r() * 0.26;
    const k = add(scene, new THREE.DodecahedronGeometry(s, 0), mat(r() > 0.5 ? '#a9805a' : '#c19a6c'), x, ground(x, z) + s * 0.3, z);
    k.rotation.set(r() * 3, r() * 3, 0);
  }
  for (const [x, z, s, col] of [[-9.5, -4.5, 1.5, '#b4573a'], [-12.6, -6, 1.25, '#8a5a36']] as const) {
    const t = add(scene, new THREE.ConeGeometry(1.25 * s, 1.6 * s, 4), mat(col), x, ground(x, z) + 0.72 * s, z);
    t.rotation.y = Math.PI / 4 + 0.2;
    const door = add(scene, new THREE.CircleGeometry(0.42 * s, 3), windows, x + 0.17 * s, ground(x, z) + 0.36 * s, z + 0.82 * s);
    door.rotation.set(-0.52, 0.2, Math.PI / 2);
    door.castShadow = false;
  }

  // Christmas: the stable, at the edge of the town
  const stable = nativity();
  const SX = 3.9, SZ = -1.6;
  stable.root.position.set(SX, ground(SX, SZ) - 0.05, SZ);
  scene.add(stable.root);

  // the travellers
  const road: [Walker, number, number, number][] = [
    [person('#3f6e9a', '#f3ead0', { staff: true }), 0, 0, 1.15],
    [camel('#a9452f', person('#6b4a7e', '#e0b84a')), -2.9, -0.5, 1.1],
    [person('#c9702e', '#f0dcae', { beard: false }), -5.2, 0.7, 1.05],
    [person('#e0b84a', null, { beard: false }), -6.2, 0.9, 0.68],
    [camel('#3e7f7a', person('#a9452f', '#ece6d6')), -8.8, -0.5, 1.1],
    [camel('#7a2f35', person('#3e7f7a', '#f3ead0')), -12.6, -0.3, 1.1],
    [person('#5f7f3e', '#ece6d6', { staff: true }), -15.2, 0.5, 1.15],
    [sheep(1.15), -16.6, 0.9, 1.15], [sheep(), -17.7, -0.2, 1], [sheep(1.1), -18.8, 0.8, 1.1], [sheep(0.72), -19.6, 1.3, 0.72],
  ];
  for (const [w, , , s] of road) {
    w.root.scale.setScalar(s);
    scene.add(w.root);
  }

  // sun and stars
  const soft = glowTexture();
  const sun = new THREE.Mesh(new THREE.CircleGeometry(3.6, 48), new THREE.MeshBasicMaterial({ color: '#ffe7a0', fog: false, transparent: true }));
  const sunGlow = glow(soft, '#ffd98a', 30);
  const star = glow(glowTexture(true), '#fff0bd', 8);
  const starsA = starField(320, 3, 190, 62, 6, -85);
  const starsB = starField(220, 9, 190, 62, 6, -85);
  scene.add(sun, sunGlow, star, starsA, starsB);
  const beam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 3.4, 8, 24, 1, true),
    new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { o: { value: 0 } },
      vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: 'uniform float o; varying vec2 u; void main(){ gl_FragColor = vec4(1., .88, .6, o * u.y * u.y * .5); }',
    }),
  );
  scene.add(beam);

  // clouds
  const cloudMat = new THREE.MeshLambertMaterial({ color: '#fff', transparent: true, opacity: 0.9, fog: false, emissive: '#000' });
  const clouds = Array.from({ length: 6 }, (_, i) => {
    const g = new THREE.Group();
    for (let k = 0; k < 5; k++) {
      const b = new THREE.Mesh(new THREE.SphereGeometry(1.1 + r() * 1.3, 14, 10), cloudMat);
      b.position.set((k - 2) * 1.7, r() * 0.7, r());
      b.scale.y = 0.55;
      g.add(b);
    }
    g.position.set(-52 + i * 20, 9.5 + r() * 4, -64 - r() * 6);
    scene.add(g);
    return g;
  });

  // doves
  const wing = new THREE.BufferGeometry();
  const tri = new Float32Array([0.16, 0, 0, -0.16, 0, 0, -0.2, 0, 0.62]);
  wing.setAttribute('position', new THREE.BufferAttribute(tri, 3));
  wing.computeVertexNormals();
  const white = new THREE.MeshLambertMaterial({ color: '#fffaf0', side: THREE.DoubleSide, emissive: '#8f8878' });
  const doves = Array.from({ length: 7 }, (_, i) => {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.62, 6), white);
    body.rotation.z = -Math.PI / 2;
    const L = new THREE.Mesh(wing, white);
    const R = new THREE.Mesh(wing, white);
    R.scale.z = -1;
    g.add(body, L, R);
    scene.add(g);
    return { g, L, R, i };
  });

  // drifting specks: dust in the morning, fireflies at night
  const speck = new Float32Array(90 * 3);
  for (let i = 0; i < 90; i++) speck.set([(r() - 0.5) * 34, 0.4 + r() * 4.5, -4 + r() * 16], i * 3);
  const speckGeo = new THREE.BufferGeometry();
  speckGeo.setAttribute('position', new THREE.BufferAttribute(speck, 3));
  const speckMat = new THREE.PointsMaterial({ map: soft, size: 0.22, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: '#fff' });
  const specks = new THREE.Points(speckGeo, speckMat);
  scene.add(specks);

  const flakes = 620;
  const snow = new Float32Array(flakes * 3);
  const drift = Array.from({ length: flakes }, () => [(r() - 0.5) * 44, r() * 18, -16 + r() * 32, 0.5 + r() * 0.7]);
  const snowGeo = new THREE.BufferGeometry();
  snowGeo.setAttribute('position', new THREE.BufferAttribute(snow, 3));
  const snowMat = new THREE.PointsMaterial({ map: soft, size: 0.3, color: '#fff', transparent: true, opacity: 0, depthWrite: false, fog: false });
  const snowfall = new THREE.Points(snowGeo, snowMat);
  snowfall.frustumCulled = false;
  scene.add(snowfall);

  let centre = 0, lookY = 6.6, dist = 24, camY = 5.4;
  let cx = 0, cy = 0;
  let walked = 13, arriving = false;
  const ARRIVE = -0.4; // where the leader stops, just short of the stable
  return {
    scene,
    camera,
    resize(aspect) {
      const tall = aspect < 0.9;
      camera.fov = tall ? 47 : aspect < 1.3 ? 41 : 35;
      centre = tall ? 6 : aspect < 1.3 ? 3 : 0;
      lookY = tall ? 6.4 : 4.5;
      dist = tall ? 25 : 24;
      camY = tall ? 4.8 : 4.7;
    },
    update({ t, dt, night: m, xmas: x, scroll, px, py }) {
      // camera drifts with the pointer and sinks a little as you scroll away
      cx += (px * 1.5 - cx) * Math.min(1, dt * 3);
      cy += (py * 0.6 - cy) * Math.min(1, dt * 3);
      camera.position.set(centre + cx + Math.sin(t * 0.12) * 0.5, camY - cy - scroll * 1.2, dist - scroll * 5);
      camera.lookAt(centre + cx * 0.25, lookY - scroll * 2.4, 0);

      blend(sky.u.a.value, '#6fb0dd', '#0a1030', m);
      blend(sky.u.b.value, '#b9dcea', '#1c2558', m);
      blend(sky.u.c.value, '#ffe3b0', '#5a4a86', m);
      blend(fog.color, '#f6d9a8', '#443c74', m);
      blend(hemi.color, '#eaf4ff', '#6468dc', m);
      blend(hemi.groundColor, '#dcae74', '#2b2650', m);
      hemi.intensity = 1.9 - m * 0.75;
      blend(key.color, '#ffe6bd', '#8794ff', m);
      key.intensity = 2.5 - m * 1.35;
      key.position.set(-14 + m * 26, 17, 17);

      // day sinks behind the hills while the star rises
      const set = smooth(0, 0.75, m), rise = smooth(0.25, 1, m);
      sun.position.set(-1, 9.6 - set * 22, -75);
      sunGlow.position.copy(sun.position).setZ(-74);
      sunGlow.material.opacity = 0.42 * (1 - set);
      // at Christmas the star comes to rest over the stable
      const sx = 8.6 + (SX - 8.6) * x, sz = -12 + (SZ + 11.2) * x;
      star.position.set(sx, 8.1 - x * 1.15 + Math.sin(t * 0.6) * 0.08, sz);
      star.scale.setScalar((6.6 - x * 1 + Math.sin(t * 1.7) * 0.5) * (0.2 + 0.8 * rise));
      star.material.opacity = rise;
      star.material.rotation = Math.sin(t * 0.25) * 0.05;
      beam.position.set(sx, 4.1 - x * 1.15, sz);
      beam.scale.set(1 - x * 0.25, 1, 1 - x * 0.25);
      (beam.material as THREE.ShaderMaterial).uniforms.o.value = rise * (0.6 + Math.sin(t * 1.1) * 0.08);
      starsA.material.opacity = rise * (0.75 + Math.sin(t * 1.3) * 0.25);
      starsB.material.opacity = rise * (0.7 + Math.cos(t * 0.9) * 0.3);

      blend(windows.color, '#5a3d2c', '#ffcf6b', smooth(0.45, 0.9, m));
      townLight.intensity = rise * (46 + Math.sin(t * 7) * 3);
      blend(cloudMat.color, '#ffffff', '#4a4a8c', m);
      blend(cloudMat.emissive, '#b9b2a4', '#1b1d4a', m);
      cloudMat.opacity = 0.9 - m * 0.45;
      clouds.forEach((g, i) => {
        g.position.x += dt * (0.35 + i * 0.05);
        if (g.position.x > 62) g.position.x = -62;
      });

      for (const s of snowy) {
        blend(s.emissive, '#000000', '#56639c', x);
        blend(s.color, '#ffffff', '#c3cdf2', x);
      }
      for (let i = 1; i < snowy.length; i++) snowy[i].color.set(rocks[i - 1]).lerp(new THREE.Color('#c9d2f0'), x * 0.75);
      stable.update(t, x);
      boat.visible = x < 0.5; // one story at a time
      snowfall.visible = x > 0.01;
      if (snowfall.visible) {
        snowMat.opacity = 0.85 * x;
        for (let i = 0; i < flakes; i++) {
          const [a, b, c2, v] = drift[i];
          snow[i * 3] = a + Math.sin(t * 0.5 * v + i) * 0.7;
          snow[i * 3 + 1] = 17 - ((b + t * v) % 18);
          snow[i * 3 + 2] = c2;
        }
        snowGeo.attributes.position.needsUpdate = true;
      }

      // at Christmas the travellers arrive at the stable and stop; otherwise they keep walking
      if (x > 0.45 && !arriving) walked = ARRIVE - 5.5;
      arriving = x > 0.45;
      const pace = arriving ? Math.min(1, Math.max(0, (ARRIVE - walked) / 1.4)) : 1;
      walked += dt * 0.95 * pace;
      for (const [w, dx, dz, s] of road) {
        // everyone loops round together once the whole caravan has passed
        const x = ((((walked + dx + 34) % 74) + 74) % 74) - 34;
        const z = ROAD + dz;
        w.root.position.set(x, ground(x, z) - 0.02, z);
        w.step((walked * 3.1) / s + dx, smooth(0, 0.35, pace));
      }
      palms.forEach((p, i) => {
        if (i === 2) p.root.visible = x < 0.5; // makes room for the stable
        p.crown.rotation.z = Math.sin(t * 0.9 + i) * 0.06;
        p.crown.rotation.x = Math.cos(t * 0.7 + i * 2) * 0.05;
      });

      doves.forEach(({ g, L, R, i }) => {
        const a = t * 0.17 + 0.6;
        const row = Math.ceil(i / 2), side = i % 2 ? 1 : -1;
        const X = 8 + Math.cos(a - row * 0.11) * (9 + side * row * 0.6), Z = -16 + Math.sin(a - row * 0.11) * (8 + side * row * 0.6);
        g.position.set(X, 7.6 + Math.sin(t * 0.5 + i) * 0.25, Z);
        g.visible = x < 0.5; // the angels have the sky at Christmas
        g.rotation.y = -(a - row * 0.11) - Math.PI / 2;
        const flap = Math.sin(t * 7 + i * 1.1) * 0.75;
        L.rotation.x = -flap;
        R.rotation.x = flap;
      });

      specks.position.set(Math.sin(t * 0.2) * 0.8, Math.sin(t * 0.33) * 0.4, 0);
      blend(speckMat.color, '#fff2cc', '#ffd66e', m);
      speckMat.opacity = 0.3 + m * 0.35 + Math.sin(t * 2) * 0.15 * m;
    },
  };
}
