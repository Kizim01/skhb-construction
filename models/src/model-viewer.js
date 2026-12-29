// SKHB's own 3D model viewer. Built into assets/model-viewer.js (see models/README.txt for how).
// mount(box, options) shows one .glb file inside box and returns a function that removes it.
import { WebGLRenderer, Scene, PerspectiveCamera, Color, Box3, Vector3, Spherical, MeshBasicMaterial, DoubleSide, SRGBColorSpace } from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

export function mount(box, { src, view = [0.7, 1.15, 1], onProgress, onReady, onError }) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const abort = new AbortController();
  let renderer, gone = false, frame = 0, spin = false, home = null;
  try { renderer = new WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }); }
  catch (e) { onError?.(e); return () => {}; }
  renderer.outputColorSpace = SRGBColorSpace;
  const canvas = renderer.domElement;
  canvas.tabIndex = 0;
  canvas.setAttribute('role', 'img');
  canvas.style.cssText = 'display:block;width:100%;height:100%;touch-action:none;outline-offset:-3px';
  box.append(canvas);

  const scene = new Scene();
  scene.background = new Color('#111114');
  const camera = new PerspectiveCamera(40, 1, 0.01, 100);
  const ctl = new OrbitControls(camera, canvas);
  Object.assign(ctl, { enableDamping: !calm, dampingFactor: 0.09, maxPolarAngle: Math.PI * 0.495, zoomSpeed: 1.1, rotateSpeed: 0.8, autoRotateSpeed: 0.7 });

  // Draw only when something moves, so an open model does not drain the battery
  const draw = () => {
    frame = 0;
    if (gone) return;
    const moving = ctl.update();
    renderer.render(scene, camera);
    if (moving || spin) wake();
  };
  const wake = () => { if (!frame && !gone) frame = requestAnimationFrame(draw); };
  ctl.addEventListener('change', wake);
  const stop = () => { spin = ctl.autoRotate = false; };
  canvas.addEventListener('pointerdown', stop);
  canvas.addEventListener('wheel', stop, { passive: true });

  const turn = (dTheta, dPhi, zoom) => {
    stop();
    const s = new Spherical().setFromVector3(camera.position.clone().sub(ctl.target));
    s.theta += dTheta; s.phi = Math.min(ctl.maxPolarAngle, Math.max(0.05, s.phi + dPhi));
    s.radius = Math.min(ctl.maxDistance, Math.max(ctl.minDistance, s.radius * zoom));
    camera.position.copy(ctl.target).add(new Vector3().setFromSpherical(s));
    ctl.update(); wake();
  };
  const keys = { ArrowLeft: [-0.15, 0, 1], ArrowRight: [0.15, 0, 1], ArrowUp: [0, -0.1, 1], ArrowDown: [0, 0.1, 1], '+': [0, 0, 0.85], '=': [0, 0, 0.85], '-': [0, 0, 1.18] };
  canvas.addEventListener('keydown', (e) => { const k = keys[e.key]; if (k) { e.preventDefault(); turn(...k); } });

  const fit = () => {
    const w = box.clientWidth, h = box.clientHeight;
    if (!w || !h) return;
    // Cap the pixels drawn: sharp on phones, still smooth on large tablets
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2, Math.sqrt(3e6 / (w * h))));
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    wake();
  };
  const ro = new ResizeObserver(fit);
  ro.observe(box);

  const reset = () => {
    if (!home) return;
    const { radius } = home;
    const half = Math.min(camera.fov / 2, Math.atan(Math.tan(camera.fov * Math.PI / 360) * camera.aspect) * 180 / Math.PI) * Math.PI / 180;
    const d = radius / Math.sin(half) * 0.72 * (camera.aspect < 1 ? 1 : view[2]); // upright phones need the whole width
    ctl.target.set(0, 0, 0);
    camera.position.setFromSphericalCoords(d, view[1], view[0]);
    camera.near = radius / 200; camera.far = radius * 30; camera.updateProjectionMatrix();
    ctl.minDistance = radius * 0.12; ctl.maxDistance = d * 1.8;
    ctl.update(); wake();
  };
  canvas.addEventListener('dblclick', () => { stop(); reset(); });

  (async () => {
    const res = await fetch(src, { signal: abort.signal });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const total = +res.headers.get('content-length') || 0, parts = [], reader = res.body.getReader();
    let got = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      parts.push(value); got += value.length;
      onProgress?.(total ? Math.min(1, got / total) : null, got);
    }
    const data = await new Blob(parts).arrayBuffer();
    const gltf = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(data, '');
    if (gone) return free(gltf.scene);
    // The photos already hold the real light, so show their colours exactly as they are
    gltf.scene.traverse((o) => {
      if (!o.isMesh) return;
      const old = o.material;
      if (old.map) old.map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      o.material = new MeshBasicMaterial({ map: old.map, color: old.color, vertexColors: old.vertexColors, side: DoubleSide });
      old.dispose();
    });
    const b = new Box3().setFromObject(gltf.scene), size = b.getSize(new Vector3());
    gltf.scene.position.sub(b.getCenter(new Vector3()));
    scene.add(gltf.scene);
    home = { radius: size.length() / 2 };
    fit(); reset();
    renderer.render(scene, camera);
    spin = ctl.autoRotate = !calm;
    wake();
    onReady?.();
  })().catch((e) => { if (!gone) onError?.(e); });

  const free = (root) => root.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); o.material.map?.dispose(); o.material.dispose(); } });
  return () => {
    gone = true; abort.abort(); cancelAnimationFrame(frame); ro.disconnect(); ctl.dispose();
    free(scene); renderer.dispose(); renderer.forceContextLoss(); canvas.remove();
  };
}
