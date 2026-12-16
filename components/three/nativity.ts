import * as THREE from 'three';
import { add, glow, glowTexture, mat, person, sheep, smooth } from './kit';

function angel(tex: THREE.Texture, size: number) {
  const root = new THREE.Group();
  const p = person('#fdf6e4', null, { beard: false, skin: '#f3cda4' });
  root.add(p.root);
  // feathered wing: three overlapping blades
  const blade = new THREE.Shape();
  blade.moveTo(0, 0);
  blade.quadraticCurveTo(0.35, 0.75, 1.25, 0.85);
  blade.quadraticCurveTo(1.05, 0.25, 0.1, -0.35);
  blade.closePath();
  const geo = new THREE.ShapeGeometry(blade, 8);
  const wm = new THREE.MeshLambertMaterial({ color: '#fffdf4', emissive: '#8f8a78', side: THREE.DoubleSide });
  const wings = [1, -1].map((s) => {
    const w = new THREE.Group();
    for (let i = 0; i < 3; i++) {
      const b = new THREE.Mesh(geo, wm);
      b.rotation.z = -i * 0.38;
      b.scale.setScalar(1 - i * 0.17);
      b.position.z = -i * 0.02;
      w.add(b);
    }
    w.position.set(0.1 * s, 1.25, -0.24);
    w.scale.x = s;
    root.add(w);
    return { w, s };
  });
  const halo = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.026, 8, 28), new THREE.MeshBasicMaterial({ color: '#ffd873' }));
  halo.rotation.x = Math.PI / 2 - 0.25;
  halo.position.y = 2.06;
  const light = glow(tex, '#ffe7a8', 4.6);
  light.position.set(0, 1.2, -0.5);
  root.add(halo, light);
  // turned towards us
  p.root.rotation.y = -Math.PI / 2;
  root.scale.setScalar(size);
  return { root, wings, light };
}

/** The birth of Jesus, as in Luke 2: a stable, a manger, Mary and Joseph, and angels over the fields. */
export function nativity() {
  const root = new THREE.Group();
  const hut = new THREE.Group();
  root.add(hut);
  const tex = glowTexture();
  const wood = mat('#7d5232'), dark = mat('#5a3a24'), straw = mat('#dcb65e'), white = mat('#f3f6ff', { emissive: '#5b6690' });

  // stable: posts, plank wall and a roof with snow on it
  for (const [x, z, h] of [[-1.9, 0.9, 2.5], [1.9, 0.9, 2.5], [-1.9, -1, 2.5], [1.9, -1, 2.5]]) add(hut, new THREE.CylinderGeometry(0.1, 0.12, h, 7), wood, x, h / 2, z);
  for (let i = 0; i < 9; i++) add(hut, new THREE.BoxGeometry(0.41, 2.3, 0.08), i % 2 ? wood : dark, -1.7 + i * 0.425, 1.15, -1.05);
  for (const s of [1, -1]) {
    const roof = add(hut, new THREE.BoxGeometry(2.55, 0.13, 2.7), dark, s * 1.1, 3, 0);
    roof.rotation.z = -s * 0.44;
    const snow = add(hut, new THREE.BoxGeometry(2.6, 0.15, 2.76), white, s * 1.1, 3.13, 0);
    snow.rotation.z = -s * 0.44;
  }
  add(hut, new THREE.BoxGeometry(4, 0.12, 0.12), wood, 0, 2.48, 0.95);
  const bed = add(hut, new THREE.CylinderGeometry(1.8, 2, 0.1, 14), straw, 0, 0.06, 0.2);
  bed.scale.z = 0.62;

  // manger and child
  const manger = new THREE.Group();
  manger.position.set(0, 0.1, 0.55);
  for (const x of [-0.36, 0.36]) for (const a of [0.5, -0.5]) add(manger, new THREE.BoxGeometry(0.07, 0.72, 0.07), dark, x, 0.3, 0).rotation.x = a;
  add(manger, new THREE.BoxGeometry(1, 0.2, 0.5), wood, 0, 0.5);
  add(manger, new THREE.BoxGeometry(0.94, 0.14, 0.44), straw, 0, 0.62);
  const child = add(manger, new THREE.SphereGeometry(0.16, 12, 9), mat('#fffaf0', { emissive: '#6a5f48' }), 0.06, 0.76);
  child.scale.set(1.9, 0.75, 0.95);
  add(manger, new THREE.SphereGeometry(0.115, 12, 10), mat('#d9a478', { emissive: '#4a3320' }), -0.3, 0.82);
  const light = glow(tex, '#ffd98a', 3.4);
  light.position.set(0, 0.8, 0.2);
  manger.add(light);
  hut.add(manger);

  const mary = person('#3f6e9a', '#eaf0f6', { beard: false });
  mary.root.position.set(-0.98, 0.08, 0.5);
  mary.root.rotation.y = -0.45;
  mary.root.scale.set(0.95, 0.78, 0.95);
  const joseph = person('#8a5a36', '#d8b98a', { staff: true });
  joseph.root.position.set(1.08, 0.08, 0.15);
  joseph.root.rotation.y = Math.PI + 0.5;
  hut.add(mary.root, joseph.root);
  for (const [x, z, s, r] of [[-2.5, 1.3, 0.95, -0.2], [2.45, 1.25, 0.8, Math.PI + 0.3]]) {
    const a = sheep(s);
    a.root.position.set(x, 0, z);
    a.root.rotation.y = r;
    hut.add(a.root);
  }
  const lamp = new THREE.PointLight('#ffc068', 0, 12, 1.5);
  lamp.position.set(0, 1.5, 1.3);
  hut.add(lamp);
  hut.scale.setScalar(1.12);

  const angels = [angel(tex, 1.15), angel(tex, 0.82), angel(tex, 0.82)];
  angels.forEach((a) => root.add(a.root));
  const spots = [[6.7, 5.5, -2.4], [9.6, 6.5, -4], [11.8, 5.6, -5]];

  return {
    root,
    /** `x` is how much Christmas there is, 0 to 1. */
    update(t: number, x: number) {
      root.visible = x > 0.01;
      if (!root.visible) return;
      const up = smooth(0.15, 0.9, x);
      hut.scale.set(1.12, 1.12 * Math.max(0.01, up), 1.12);
      lamp.intensity = up * (17 + Math.sin(t * 5) * 1.2);
      light.material.opacity = up * (0.62 + Math.sin(t * 1.5) * 0.08);
      mary.root.rotation.z = -0.07 + Math.sin(t * 0.8) * 0.015;
      angels.forEach((a, i) => {
        const [ax, ay, az] = spots[i];
        a.root.position.set(ax + Math.sin(t * 0.4 + i * 2) * 0.2, ay + Math.sin(t * 0.9 + i * 1.7) * 0.22 + (1 - up) * 8, az);
        a.root.rotation.y = -0.22 + Math.sin(t * 0.5 + i) * 0.08;
        a.light.material.opacity = up * 0.5;
        a.wings.forEach(({ w, s }) => (w.rotation.z = s * Math.sin(t * 1.9 + i) * 0.16));
      });
    },
  };
}
