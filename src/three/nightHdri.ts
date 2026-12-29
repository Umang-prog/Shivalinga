import * as THREE from 'three';

/**
 * Generates a procedural Deep-Void Night HDRI studio environment map using PMREMGenerator.
 * Produces pitch-indigo/charcoal studio surroundings with crisp overhead, warm-amber, and
 * cool-cyan/violet softbox strips for high-contrast edge separation on brushed obsidian
 * grooves and anisotropic liquid-metal contours—zero external HDR dependencies.
 */
export function createNightVoidEnvironment(
  renderer: THREE.WebGLRenderer,
  options?: {
    amberColor?: string;
    coolColor?: string;
    voidColor?: string;
  }
): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const studioScene = new THREE.Scene();
  studioScene.background = new THREE.Color(options?.voidColor ?? '#03050c');

  const disposables: Array<{ dispose: () => void }> = [];

  // Deep slate-indigo sanctuary dome (prevents pure black reflection crush)
  const domeGeo = new THREE.SphereGeometry(28, 32, 24);
  const domeMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(options?.voidColor ?? '#0d1324'),
    side: THREE.BackSide,
  });
  const dome = new THREE.Mesh(domeGeo, domeMat);
  studioScene.add(dome);
  disposables.push(domeGeo, domeMat);

  const addSoftbox = (
    w: number,
    h: number,
    colorHex: string,
    intensity: number,
    pos: [number, number, number],
    lookAt: [number, number, number] = [0, 0, 0]
  ) => {
    const geo = new THREE.PlaneGeometry(w, h);
    const col = new THREE.Color(colorHex).multiplyScalar(intensity);
    const mat = new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(pos[0], pos[1], pos[2]);
    mesh.lookAt(lookAt[0], lookAt[1], lookAt[2]);
    studioScene.add(mesh);
    disposables.push(geo, mat);
  };

  // Soft overhead crown fill (traces smooth spherical highlight across rounded Linga dome)
  addSoftbox(16, 4.0, '#eaf0ff', 2.4, [0, 11.5, 2.6]);
  // Indigo zenith ambient card
  addSoftbox(20, 8, '#26345c', 1.35, [0, 10, -4]);

  // Warm soft ivory/amber front-left key card
  addSoftbox(4.6, 12.0, options?.amberColor ?? '#ffd8a8', 2.55, [-7.8, 3.2, 5.2]);
  // Cool-blue/silver behind-right rim card for clean silhouette edge separation
  addSoftbox(3.8, 12.0, options?.coolColor ?? '#9ad0ff', 2.65, [7.8, 2.8, -4.6]);
  // Soft rear sanctum rim fill
  addSoftbox(3.0, 13.0, '#a8c4f8', 1.85, [0.4, 3.0, -10.0]);
  // Warm stone floor bounce card for lower Jaladhāri illumination
  addSoftbox(16, 5.0, '#2e241c', 1.15, [0, -8.8, 2.2]);

  const rt = pmrem.fromScene(studioScene, 0.056);
  pmrem.dispose();
  disposables.forEach((d) => d.dispose());

  return rt.texture;
}
