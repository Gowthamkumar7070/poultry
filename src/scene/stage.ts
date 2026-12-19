import { graphicsProfile } from '@/animations/quality';
import * as T from 'three';
import { hen } from './hen';
import { counter } from './counter';

function shadow(group: T.Group, live: boolean) {
  const paper = document.createElement('canvas');
  paper.width = paper.height = 128;
  const ctx = paper.getContext('2d')!,
    shade = ctx.createRadialGradient(64, 64, 2, 64, 64, 64);
  shade.addColorStop(0, '#19213777');
  shade.addColorStop(0.62, '#36405744');
  shade.addColorStop(1, '#4a587500');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, 128, 128);
  const plane = new T.Mesh(
    new T.PlaneGeometry(live ? 2.85 : 5.6, live ? 1.72 : 5.1),
    new T.MeshBasicMaterial({
      map: new T.CanvasTexture(paper),
      transparent: true,
      depthWrite: false,
    }),
  );
  plane.rotation.x = -Math.PI / 2;
  group.add(plane);
}
export function mount(
  canvas: HTMLCanvasElement,
  model: string,
  reduced: boolean,
  atlas: HTMLImageElement | null,
) {
  const texture = atlas ? new T.Texture(atlas) : null;
  if (texture) {
    texture.colorSpace = T.SRGBColorSpace;
    texture.anisotropy = 8;
    texture.needsUpdate = true;
  }
  const bird = model === 'hen';
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  });
  const { compact } = graphicsProfile();
  renderer.setPixelRatio(Math.min(compact ? 1.25 : 2, devicePixelRatio));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  const scene = new T.Scene(),
    root = new T.Group();
  const camera = new T.PerspectiveCamera(31, 1, 0.1, 40);
  scene.add(root);
  const key = new T.DirectionalLight('#fff4ea', 1.74);
  key.position.set(-4, 6, 5);
  key.castShadow = true;
  const shadowSize = compact
    ? 512
    : (canvas.parentElement?.clientWidth ?? canvas.clientWidth) < 480
      ? 1024
      : 1536;
  key.shadow.mapSize.set(shadowSize, shadowSize);
  key.shadow.camera.left = -3;
  key.shadow.camera.right = 3;
  key.shadow.camera.top = 3;
  key.shadow.camera.bottom = -3;
  key.shadow.camera.near = 0.5;
  key.shadow.camera.far = 16;
  key.shadow.camera.updateProjectionMatrix();
  key.shadow.bias = -0.00035;
  key.shadow.normalBias = 0.017;
  const rim = new T.DirectionalLight('#fff8ef', 1.03);
  rim.position.set(3, 4, -4);
  scene.add(new T.HemisphereLight('#ffffff', '#d0c2b9', 1.88), key, rim);
  let yaw = bird ? -0.24 : -0.27,
    pitch = bird ? 0.105 : 0.97,
    zoom = 1,
    auto = false,
    frame = 0,
    closed = false,
    playing = !reduced;
  let time = reduced ? 5 : 0,
    feed = -10,
    last = 0;
  const flock = bird ? hen(root, texture!) : null;
  const update = flock?.animate ?? counter(root, model, texture);
  root.traverse((item) => {
    if (item instanceof T.Mesh) {
      item.castShadow = true;
      item.receiveShadow = true;
    }
  });
  const ground = new T.Mesh(
    new T.PlaneGeometry(9, 9),
    new T.ShadowMaterial({ opacity: bird ? 0.048 : 0.09, depthWrite: false }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.012;
  ground.receiveShadow = true;
  scene.add(ground);
  shadow(root, bird);
  const fingers = new Map<number, T.Vector2>();
  function draw() {
    if (!closed && !frame && !document.hidden) frame = requestAnimationFrame(render);
  }
  function render(now: number) {
    frame = 0;
    const delta = Math.min(0.045, (now - (last || now)) / 1000);
    last = now;
    if (playing) time += delta;
    if (auto && !fingers.size) yaw += 0.42 * delta;
    update(time, time - feed);
    const height = bird ? 1.22 : 0.42;
    const distance = (bird ? 5.62 : 7.08) * Math.max(1, (bird ? 1.08 : 1.03) / camera.aspect);
    const age = time - feed;
    const center = bird && age > 0 && age < 3.2 ? -0.12 * Math.min(1, age * 1.8, (3.2 - age) * 1.8) : 0;
    if (camera.zoom !== zoom) {
      camera.zoom = zoom;
      camera.updateProjectionMatrix();
    }
    camera.position.set(
      center + distance * Math.sin(yaw) * Math.cos(pitch),
      height + distance * Math.sin(pitch),
      distance * Math.cos(yaw) * Math.cos(pitch),
    );
    camera.lookAt(center, height, 0);
    renderer.render(scene, camera);
    if (auto || (playing && (bird || time < 2))) draw();
  }
  const size = new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    draw();
  });
  size.observe(canvas);
  function start(e: PointerEvent) {
    if (fingers.size >= 2) return;
    fingers.set(e.pointerId, new T.Vector2(e.clientX, e.clientY));
    canvas.setPointerCapture(e.pointerId);
  }
  function rotate(dx: number, dy: number) {
    yaw -= dx;
    pitch = T.MathUtils.clamp(pitch + dy, bird ? 0.035 : 0.37, bird ? 1.07 : 1.51);
    draw();
  }
  function move(e: PointerEvent) {
    const prev = fingers.get(e.pointerId);
    if (!prev) return;
    if (fingers.size === 2) {
      const [a, b] = fingers.values();
      const distance = a.distanceTo(b);
      prev.set(e.clientX, e.clientY);
      if (distance > 4) magnify(a.distanceTo(b) / distance);
    } else {
      rotate((e.clientX - prev.x) * 0.012, (e.clientY - prev.y) * 0.01);
      prev.set(e.clientX, e.clientY);
    }
  }
  function magnify(ratio: number) {
    zoom = T.MathUtils.clamp(zoom * ratio, 1, 2.5);
    draw();
  }
  function end(e: PointerEvent) {
    fingers.delete(e.pointerId);
  }
  canvas.addEventListener('pointerdown', start);
  canvas.addEventListener('pointermove', move);
  canvas.addEventListener('lostpointercapture', end);
  document.addEventListener('visibilitychange', draw);
  return {
    rotate,
    magnify,
    spin(value: boolean) {
      auto = value;
      draw();
    },
    play(value: boolean) {
      playing = value;
      draw();
    },
    replay() {
      playing = true;
      if (bird) feed = time;
      else time = 0;
      draw();
    },
    dispose() {
      closed = true;
      cancelAnimationFrame(frame);
      size.disconnect();
      document.removeEventListener('visibilitychange', draw);
      canvas.removeEventListener('pointerdown', start);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('lostpointercapture', end);
      const assets = new Set<T.Material | T.BufferGeometry | T.Texture>();
      scene.traverse((el) => {
        if (el instanceof T.Mesh) {
          assets.add(el.geometry);
          assets.add(el.material);
          if (el.material.map) assets.add(el.material.map);
          if (el.material.aoMap) assets.add(el.material.aoMap);
          if (el instanceof T.InstancedMesh) el.dispose();
          if (el.material.bumpMap) assets.add(el.material.bumpMap);
        }
      });
      assets.forEach((a) => a.dispose());
      flock?.skeleton.dispose();
      key.shadow.dispose();
      renderer.dispose();
    },
  };
}
