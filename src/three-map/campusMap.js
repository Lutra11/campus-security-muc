import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { toXY } from "./projection";

/**
 * three.js 校园地图引擎。
 *
 * 负责：渲染循环、轨道相机、WASD 漫游、拾取（点击/悬停）、
 * 光照（含太阳阴影与"早晨~傍晚"时刻）、飞行动画、自适应尺寸与销毁。
 */

const DAY_TIME = {
  早晨: { sun: [-600, 250, 750], color: 0xffd2a8, sunI: 1.0, hemiI: 0.55, bg: 0x12213d },
  上午: { sun: [-800, 600, 200], color: 0xffffff, sunI: 1.0, hemiI: 0.65, bg: 0x0e1c36 },
  中午: { sun: [0, 950, 300], color: 0xffffff, sunI: 1.05, hemiI: 0.7, bg: 0x0a1830 },
  下午: { sun: [800, 550, -200], color: 0xffe8c0, sunI: 1.0, hemiI: 0.65, bg: 0x0e1c36 },
  傍晚: { sun: [650, 180, -700], color: 0xff9a5c, sunI: 0.95, hemiI: 0.5, bg: 0x1a1430 },
};

export class CampusMap {
  constructor(container) {
    this.container = container;
    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(
      container.clientWidth || 800,
      container.clientHeight || 600
    );
    this.renderer.shadowMap.enabled = false;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0a1830);
    this.scene.fog = new THREE.Fog(0x0a1830, 4000, 16000);

    this.camera = new THREE.PerspectiveCamera(45, 1, 1, 40000);
    this.camera.position.set(240, 330, 460);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.maxPolarAngle = Math.PI / 2 - 0.04;
    this.controls.minDistance = 15;
    this.controls.maxDistance = 5000;
    this.controls.target.set(0, 0, 0);

    this.hemiLight = new THREE.HemisphereLight(0x9db9ff, 0x2e3a2e, 0.7);
    this.scene.add(this.hemiLight);
    this.ambientLight = new THREE.AmbientLight(0xffffff, 0.35);
    this.scene.add(this.ambientLight);
    this.sunLight = new THREE.DirectionalLight(0xffffff, 1.0);
    this.sunLight.position.set(0, 950, 300);
    this.sunLight.castShadow = false;
    this.sunLight.shadow.mapSize.set(2048, 2048);
    const sc = this.sunLight.shadow.camera;
    sc.left = -1300;
    sc.right = 1300;
    sc.top = 1300;
    sc.bottom = -1300;
    sc.near = 10;
    sc.far = 6000;
    this.scene.add(this.sunLight);

    // 拾取
    this.pickTargets = [];
    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();
    this.onPick = null; // (object, pickKind) => void
    this.onHover = null; // (object | null) => void
    this.hoverEnabled = false;

    this._down = null;
    this._onPointerDown = (e) => {
      this._down = { x: e.clientX, y: e.clientY };
    };
    this._onPointerUp = (e) => {
      if (!this._down) return;
      const moved =
        Math.abs(e.clientX - this._down.x) + Math.abs(e.clientY - this._down.y);
      this._down = null;
      if (moved > 6) return; // 拖拽不算点击
      const hit = this._raycast(e);
      if (hit && this.onPick) {
        this.onPick(hit.object, hit.object.userData.pickKind, hit);
      }
    };
    this._onPointerMove = (e) => {
      this.onPointerMove?.(e);
      if (!this.hoverEnabled || !this.onHover) return;
      const hit = this._raycast(e, "building");
      this.onHover(hit ? hit.object : null);
    };
    const dom = this.renderer.domElement;
    dom.addEventListener("pointerdown", this._onPointerDown);
    dom.addEventListener("pointerup", this._onPointerUp);
    dom.addEventListener("pointermove", this._onPointerMove);

    // 动画
    this._updaters = new Set();
    this._tween = null;
    this._clock = new THREE.Clock();
    this._disposed = false;
    this._tick = () => {
      if (this._disposed) return;
      const dt = this._clock.getDelta();
      const t = this._clock.elapsedTime;

      if (this._tween) {
        const k = Math.min(
          1,
          (performance.now() - this._tween.start) / this._tween.duration
        );
        const e = k * k * (3 - 2 * k);
        this.camera.position.lerpVectors(this._tween.fromPos, this._tween.toPos, e);
        this.controls.target.lerpVectors(
          this._tween.fromTarget,
          this._tween.toTarget,
          e
        );
        if (k >= 1) this._tween = null;
      }

      for (const fn of this._updaters) fn(dt, t);

      this.controls.update();
      this.renderer.render(this.scene, this.camera);
      this._raf = requestAnimationFrame(this._tick);
    };
    this._raf = requestAnimationFrame(this._tick);

    this._resizeObserver = new ResizeObserver(() => this._resize());
    this._resizeObserver.observe(container);

    this._keyboard = null;
  }

  /* ---------- 场景管理 ---------- */
  add(object) {
    this.scene.add(object);
  }
  remove(object) {
    this.scene.remove(object);
  }
  addUpdate(fn) {
    this._updaters.add(fn);
  }
  removeUpdate(fn) {
    this._updaters.delete(fn);
  }
  registerPick(object, kind = "entity") {
    object.userData.pickKind = kind;
    this.pickTargets.push(object);
  }
  unregisterPick(object) {
    const i = this.pickTargets.indexOf(object);
    if (i >= 0) this.pickTargets.splice(i, 1);
  }

  /* ---------- 相机 ---------- */
  flyTo({ lon, lat, height = 150 }, duration = 1800) {
    const p = toXY(lon, lat);
    this._tween = {
      fromPos: this.camera.position.clone(),
      fromTarget: this.controls.target.clone(),
      toPos: new THREE.Vector3(p.x, height * 1.15, p.z + height * 1.35),
      toTarget: new THREE.Vector3(p.x, 0, p.z),
      start: performance.now(),
      duration,
    };
  }
  setView({ lon, lat, height = 150, dz = 1.35 }) {
    const p = toXY(lon, lat);
    this.camera.position.set(p.x, height * 1.15, p.z + height * dz);
    this.controls.target.set(p.x, 0, p.z);
    this.controls.update();
  }

  /* ---------- 光照 ---------- */
  setSunEnabled(on) {
    this.renderer.shadowMap.enabled = on;
    this.sunLight.castShadow = on;
    this.scene.traverse((o) => {
      const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
      for (const m of mats) m.needsUpdate = true;
    });
  }
  setDayTime(name) {
    const preset = DAY_TIME[name];
    if (!preset) return;
    this.sunLight.position.set(...preset.sun);
    this.sunLight.color.setHex(preset.color);
    this.sunLight.intensity = preset.sunI;
    this.hemiLight.intensity = preset.hemiI;
    this.scene.background = new THREE.Color(preset.bg);
    this.scene.fog.color.setHex(preset.bg);
  }

  /* ---------- 键盘漫游（WASD + QE） ---------- */
  setKeyboardEnabled(on) {
    if (on && !this._keyboard) {
      const keys = {};
      const onKeyDown = (e) => (keys[e.code] = true);
      const onKeyUp = (e) => (keys[e.code] = false);
      document.addEventListener("keydown", onKeyDown);
      document.addEventListener("keyup", onKeyUp);
      const forward = new THREE.Vector3();
      const right = new THREE.Vector3();
      const move = new THREE.Vector3();
      const up = new THREE.Vector3(0, 1, 0);
      const update = (dt) => {
        const h = Math.max(this.camera.position.y, 12);
        const speed = h * 0.9 * dt;
        forward.subVectors(this.controls.target, this.camera.position);
        forward.y = 0;
        if (forward.lengthSq() < 1e-6) return;
        forward.normalize();
        right.crossVectors(forward, up);
        move.set(0, 0, 0);
        if (keys.KeyW) move.add(forward);
        if (keys.KeyS) move.sub(forward);
        if (keys.KeyD) move.add(right);
        if (keys.KeyA) move.sub(right);
        if (keys.KeyE) move.y += 1;
        if (keys.KeyQ) move.y -= 1;
        if (move.lengthSq() > 0) {
          move.normalize().multiplyScalar(speed);
          this.camera.position.add(move);
          this.controls.target.add(move);
        }
      };
      this._keyboard = { onKeyDown, onKeyUp, update, keys };
      this.addUpdate(update);
    } else if (!on && this._keyboard) {
      document.removeEventListener("keydown", this._keyboard.onKeyDown);
      document.removeEventListener("keyup", this._keyboard.onKeyUp);
      this.removeUpdate(this._keyboard.update);
      this._keyboard = null;
    }
  }

  /* ---------- 拾取 ---------- */
  raycastPointer(e, kind) {
    return this._raycast(e, kind);
  }

  _raycast(e, kind) {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const targets = kind
      ? this.pickTargets.filter((o) => o.userData.pickKind === kind)
      : this.pickTargets;
    if (targets.length) {
      const hits = this.raycaster.intersectObjects(targets, false);
      if (hits.length) return hits[0];
    }
    if (!kind) {
      // 未注册拾取列表时回退到全场景射线（地面/建筑/业务图层均可命中）
      const all = this.raycaster.intersectObjects(this.scene.children, true);
      return all[0] || null;
    }
    return null;
  }

  _resize() {
    const w = this.container.clientWidth;
    const h = this.container.clientHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  dispose() {
    if (this._disposed) return;
    this._disposed = true;
    cancelAnimationFrame(this._raf);
    this._resizeObserver.disconnect();
    this.setKeyboardEnabled(false);
    const dom = this.renderer.domElement;
    dom.removeEventListener("pointerdown", this._onPointerDown);
    dom.removeEventListener("pointerup", this._onPointerUp);
    dom.removeEventListener("pointermove", this._onPointerMove);
    this.controls.dispose();
    this.scene.traverse((o) => {
      o.geometry?.dispose?.();
      const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
      for (const m of mats) {
        for (const k of Object.keys(m)) {
          if (m[k] && m[k].isTexture) m[k].dispose();
        }
        m.dispose?.();
      }
    });
    this.renderer.dispose();
    dom.remove?.();
  }
}
