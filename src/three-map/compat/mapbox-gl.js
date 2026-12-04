import * as THREE from "three";
import { CampusMap } from "../campusMap";
import { buildBaseScene } from "./campusScene";
import { evalExpr, evalColor } from "./expr";
import { remapLngLat, remapGeoJson } from "./remap";
import { toXY, toLonLat, CAMPUS_BBOX } from "../projection";
import { heightAt } from "./mucHeights";

/**
 * mapbox-gl 兼容层 —— 底层为中央民族大学丰台校区 three.js 卫星场景。
 *
 * 项目内 31 个业务地图组件通过 webpack 别名 `mapbox-gl$` 指向本模块，
 * 组件代码零改动即可从「滁州学院 Mapbox 地图」切换为「民大丰台卫星场景」。
 *
 * 实现子集：Map(on/addSource/addLayer/removeLayer/removeSource/getLayer/getSource/
 * addImage/loadImage/setFeatureState/flyTo/getCanvas/getZoom/setLayoutProperty/
 * getLayoutProperty/queryRenderedFeatures/addControl/setTerrain/off/remove)、
 * Marker、Popup；fill/line/circle/symbol/heatmap 图层；
 * get/feature-state/zoom/case/match/interpolate 表达式。
 */

// ---------------------------------------------------------------- 数据替换
// 旧校园底图数据 → 民大数据（引用对比识别，几何换成民大，业务属性按序继承）
const chzuID = require("@/assets/geojson/campus/chzuID.json");
const chzuBorder = require("@/assets/geojson/campus/chzuBorder.json");
const chzuArea = require("@/assets/geojson/campus/chzu_area.json");
const chzuRange = require("@/assets/geojson/campus/chzuRange.json");
const roadJson = require("@/assets/geojson/campus/road.json");
const campusArea = require("@/assets/geojson/campus/campus_area.json");

const mucBuildings = require("@/assets/geojson/muc/muc_buildings.json");
const mucBorder = require("@/assets/geojson/muc/muc_border.json");
const mucAreas = require("@/assets/geojson/muc/muc_areas.json");
const mucRoads = require("@/assets/geojson/muc/muc_roads.json");
const mucDistricts = require("@/assets/geojson/muc/muc_districts.json");

const SUBSTITUTIONS = new Map([
  [chzuID, { muc: mucBuildings, keys: ["name", "area_type", "levels", "height", "region"] }],
  [chzuBorder, { muc: mucBorder, keys: ["name", "area_type"] }],
  [chzuArea, { muc: mucAreas, keys: ["name", "area_type"] }],
  [chzuRange, { muc: mucBorder, keys: ["name", "area_type"] }],
  [roadJson, { muc: mucRoads, keys: ["name"] }],
  [campusArea, { muc: mucDistricts, keys: ["name", "area_type", "area_heat", "event_count"] }],
]);

function substitute(data) {
  const sub = SUBSTITUTIONS.get(data);
  if (!sub) return null;
  const srcFeatures = data.features || [];
  return {
    type: "FeatureCollection",
    features: sub.muc.features.map((f, i) => {
      const old = srcFeatures[i % srcFeatures.length] || { properties: {} };
      const props = { ...(old.properties || {}), ...(f.properties || {}) };
      return { ...f, properties: props, id: f.id ?? old.id };
    }),
  };
}

/** 任意经纬度（旧校区 / 民大）→ 民大世界坐标 */
export function normalizeLngLat(lon, lat) {
  const inMuc =
    lon > CAMPUS_BBOX.minLon - 0.01 && lon < CAMPUS_BBOX.maxLon + 0.01 &&
    lat > CAMPUS_BBOX.minLat - 0.01 && lat < CAMPUS_BBOX.maxLat + 0.01;
  const [nLon, nLat] = inMuc ? [lon, lat] : remapLngLat(lon, lat);
  return toXY(nLon, nLat);
}

// ---------------------------------------------------------------- 纹理工具
function circleTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const ctx = c.getContext("2d");
  ctx.beginPath();
  ctx.arc(32, 32, 26, 0, Math.PI * 2);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = "rgba(255,255,255,0.85)";
  ctx.stroke();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function heatTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
  g.addColorStop(0, "rgba(255,200,90,0.9)");
  g.addColorStop(0.4, "rgba(255,120,60,0.45)");
  g.addColorStop(1, "rgba(186,24,28,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

let CIRCLE_TEX = null;
let HEAT_TEX = null;

function makeFeatureCanvas(text, image, color) {
  const h = 64;
  const ctx0 = document.createElement("canvas").getContext("2d");
  ctx0.font = 'bold 26px "Microsoft YaHei", sans-serif';
  const tw = text ? Math.ceil(ctx0.measureText(text).width) + 8 : 0;
  const iconW = image ? 44 : 0;
  const w = Math.max(iconW + tw + 10, 64);
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  if (image) {
    ctx.drawImage(image, 2, 8, 48, 48);
  } else {
    ctx.beginPath();
    ctx.arc(26, 28, 20, 0, Math.PI * 2);
    ctx.fillStyle = color || "#00E4FF";
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#FFFFFF";
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(16, 42);
    ctx.lineTo(26, 60);
    ctx.lineTo(36, 42);
    ctx.closePath();
    ctx.fillStyle = color || "#00E4FF";
    ctx.fill();
  }
  if (text) {
    ctx.font = 'bold 26px "Microsoft YaHei", sans-serif';
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#FFFFFF";
    ctx.strokeStyle = "rgba(0,0,0,0.8)";
    ctx.lineWidth = 4;
    ctx.strokeText(text, iconW ? 56 : 40, 30);
    ctx.fillText(text, iconW ? 56 : 40, 30);
  }
  return c;
}

// ---------------------------------------------------------------- Popup
export class Popup {  constructor(opts = {}) {
    this.options = opts;
    this._lngLat = null;
    this._map = null;
    this._el = document.createElement("div");
    this._el.className = "mapboxgl-popup";
    this._el.style.position = "absolute";
    this._el.style.left = "0";
    this._el.style.top = "0";
    this._el.style.zIndex = "40";
    const anchor = document.createElement("div");
    anchor.className = "mapboxgl-popup-tip-anchor";
    const content = document.createElement("div");
    content.className = "mapboxgl-popup-content";
    this._content = content;
    anchor.appendChild(content);
    const tip = document.createElement("div");
    tip.className = "mapboxgl-popup-tip";
    anchor.appendChild(tip);
    this._el.appendChild(anchor);
    if (opts.closeButton) {
      const btn = document.createElement("button");
      btn.className = "mapboxgl-popup-close-button";
      btn.textContent = "×";
      btn.addEventListener("click", () => this.remove());
      content.appendChild(btn);
    }
  }
  setHTML(html) {
    this._content.innerHTML = html;
    return this;
  }
  setDOMContent(el) {
    this._content.appendChild(el);
    return this;
  }
  setLngLat(ll) {
    this._lngLat = ll;
    if (this._map) this._map._syncOverlay(this);
    return this;
  }
  addTo(map) {
    this._map = map;
    map._engine.container.appendChild(this._el);
    map._popups.add(this);
    if (this._lngLat) map._syncOverlay(this);
    return this;
  }
  remove() {
    if (this._map) {
      this._map._popups.delete(this);
      this._el.remove();
      this._map = null;
    }
    return this;
  }
  on() { return this; }
  off() { return this; }
}

// ---------------------------------------------------------------- Marker
export class Marker {
  constructor(el) {
    this._el = el || document.createElement("div");
    this._el.classList.add("mapboxgl-marker");
    this._el.style.position = "absolute";
    this._el.style.left = "0";
    this._el.style.top = "0";
    this._el.style.transform = "translate(-50%, -100%)";
    this._el.style.zIndex = "40";
    this._lngLat = null;
    this._popup = null;
    this._map = null;
  }
  setLngLat(ll) {
    this._lngLat = ll;
    if (this._map) this._map._syncOverlay(this);
    return this;
  }
  setPopup(popup) {
    this._popup = popup;
    if (this._el) {
      this._el.style.cursor = "pointer";
      this._el.addEventListener("click", (e) => {
        e.stopPropagation();
        if (!this._popup || !this._map) return;
        if (this._popup._map) {
          this._popup.remove();
        } else {
          this._popup.setLngLat(this._lngLat).addTo(this._map);
        }
      });
    }
    return this;
  }
  addTo(map) {
    this._map = map;
    map._engine.container.appendChild(this._el);
    map._markers.add(this);
    if (this._lngLat) map._syncOverlay(this);
    return this;
  }
  remove() {
    if (this._map) {
      this._map._markers.delete(this);
      this._el.remove();
      this._map = null;
    }
    return this;
  }
  on() { return this; }
}

// ---------------------------------------------------------------- Map
class MUCMap {
  constructor(opts) {
    this.style = opts.style;
    this._container =
      typeof opts.container === "string"
        ? document.getElementById(opts.container)
        : opts.container;
    this._engine = new CampusMap(this._container);
    this._engine.scene.background = new THREE.Color(0x0a1830);
    this._sources = new Map();
    this._layers = new Map();
    this._images = new Map();
    this._events = new Map();
    this._popups = new Set();
    this._markers = new Set();
    this._pickables = [];
    this._scaledSprites = [];
    this._featureMeshes = new Map(); // sourceId:featureId -> [mesh]
    this._loaded = false;
    this._hoverLayerId = null;
    this._pendingLayers = [];
    this._init(opts);
  }

  async _init(opts) {
    const engine = this._engine;
    await buildBaseScene(engine);

    // 相机
    const { center = [116.1048, 39.8086], zoom = 15.5, pitch = 45, bearing = 0 } = opts || {};
    this._placeCamera({ center, zoom, pitch, bearing });

    // 拾取与指针事件
    engine.onPick = (obj) => this._handleClick(obj);
    engine.onPointerMove = (e) => this._handlePointerMove(e);
    engine.addUpdate(() => {
      this._popups.forEach((p) => this._syncOverlay(p));
      this._markers.forEach((m) => this._syncOverlay(m));
      const dist = engine.camera.position.distanceTo(engine.controls.target);
      for (const s of this._scaledSprites) {
        const k = Math.min(3, Math.max(0.2, dist / 2600)) * s.base;
        s.sprite.scale.set(k, k, 1);
      }
    });

    this._loaded = true;
    // 先渲染已注册但未构建的图层
    for (const l of this._pendingLayers) this._buildLayer(l);
    this._pendingLayers = [];
    this._fire("load", {});
    this._fire("style.load", {});
  }

  _placeCamera({ center, zoom, pitch, bearing }) {
    const engine = this._engine;
    const target = normalizeLngLat(center[0], center[1]);
    const height = this._container.clientHeight || 900;
    const fov = (engine.camera.fov * Math.PI) / 180;
    const dist =
      (height * 156543.03 * Math.cos((CAMPUS_BBOX.minLat + CAMPUS_BBOX.maxLat) / 2 * Math.PI / 180) *
        Math.pow(2, -zoom)) / (2 * Math.tan(fov / 2));
    const pr = (pitch * Math.PI) / 180;
    const br = (bearing * Math.PI) / 180;
    const horiz = dist * Math.cos(pr);
    engine.camera.position.set(
      target.x - horiz * Math.sin(br),
      Math.max(dist * Math.sin(pr), 10),
      target.z - horiz * Math.cos(br)
    );
    engine.controls.target.set(target.x, 0, target.z);
    engine.controls.update();
  }

  // ---------------- 事件 ----------------
  on(type, layerIdOrCb, maybeCb) {
    const layerId = typeof layerIdOrCb === "string" ? layerIdOrCb : null;
    const cb = layerId ? maybeCb : layerIdOrCb;
    if (!this._events.has(type)) this._events.set(type, []);
    this._events.get(type).push({ layerId, cb });
    if (type === "load" && this._loaded) cb({ target: this });
    return this;
  }
  off(type, cb) {
    const arr = this._events.get(type);
    if (arr) this._events.set(type, arr.filter((h) => h.cb !== cb));
    return this;
  }
  once(type, cb) {
    const wrapped = (e) => { this.off(type, wrapped); cb(e); };
    return this.on(type, wrapped);
  }
  _fire(type, e) {
    const arr = this._events.get(type);
    if (!arr) return;
    for (const h of arr) {
      if (h.layerId === null || e.layerId === h.layerId) {
        try { h.cb(e); } catch (err) { console.error(err); }
      }
    }
  }

  // ---------------- 数据 ----------------
  addSource(id, def) {
    this._sources.set(id, {
      id,
      type: def.type || "geojson",
      data: def.data,
      features: [],
      states: new Map(),
      setData: (d) => this._setSourceData(id, d),
    });
    this._setSourceData(id, def.data, true);
    return this;
  }
  _setSourceData(id, data, skipRebuild) {
    const src = this._sources.get(id);
    if (!src) return;
    const sub = substitute(data);
    if (sub) data = sub;
    let features = data?.features || [];
    features = features.map((f) => ({
      ...f,
      geometry: { ...f.geometry, coordinates: remapGeoJson(f.geometry.coordinates) },
    }));
    src.data = data;
    src.features = features;
    if (!skipRebuild) {
      // 重建引用该数据源的所有图层
      for (const [lid, layer] of [...this._layers]) {
        if (layer.source === id) {
          const def = { id: lid, type: layer.type, source: layer.source, paint: { ...layer.paint }, layout: { ...layer.layout }, filter: layer.filter, maxzoom: layer.maxzoom };
          this.removeLayer(lid);
          this.addLayer(def);
        }
      }
    }
  }
  getSource(id) { return this._sources.get(id) || null; }
  removeSource(id) {
    this._sources.delete(id);
    for (const [lid, layer] of this._layers) {
      if (layer.source === id) this.removeLayer(lid);
    }
    return this;
  }

  addImage(id, image) { this._images.set(id, image); return this; }
  loadImage(url, cb) {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => cb(null, img);
    img.onerror = () => cb(new Error("load " + url));
    img.src = url;
    return this;
  }
  hasImage(id) { return this._images.has(id); }

  // ---------------- 图层 ----------------
  addLayer(layerDef) {
    const layer = {
      id: layerDef.id,
      type: layerDef.type,
      source: layerDef.source,
      paint: layerDef.paint || {},
      layout: layerDef.layout || {},
      filter: layerDef.filter,
      maxzoom: layerDef.maxzoom,
      group: null,
    };
    this._layers.set(layer.id, layer);
    if (this._loaded) this._buildLayer(layer);
    else this._pendingLayers.push(layer);
    return this;
  }
  removeLayer(id) {
    const layer = this._layers.get(id);
    if (!layer) return this;
    if (layer.group) this._engine.remove(layer.group);
    this._pickables = this._pickables.filter((o) => o.userData.layerId !== id);
    this._layers.delete(id);
    return this;
  }
  getLayer(id) { return this._layers.get(id) || null; }
  setLayoutProperty(id, key, value) {
    const layer = this._layers.get(id);
    if (!layer) return this;
    layer.layout[key] = value;
    if (layer.group) layer.group.visible = value !== "none" && layer.layout.visibility !== "none";
    return this;
  }
  getLayoutProperty(id, key) { return this._layers.get(id)?.layout?.[key]; }
  setPaintProperty(id, key, value) {
    const layer = this._layers.get(id);
    if (!layer) return this;
    layer.paint[key] = value;
    // 重建该图层使新配色/参数立即生效
    const def = {
      id: layer.id,
      type: layer.type,
      source: layer.source,
      paint: { ...layer.paint },
      layout: { ...layer.layout },
      filter: layer.filter,
      maxzoom: layer.maxzoom,
    };
    const visible = layer.group ? layer.group.visible : true;
    this.removeLayer(id);
    this.addLayer(def);
    if (this._layers.get(id)?.group) {
      this._layers.get(id).group.visible = visible;
    }
    return this;
  }

  setFeatureState(target, state) {
    const src = this._sources.get(target.source);
    if (!src) return;
    const id = target.id;
    const prev = src.states.get(id) || {};
    src.states.set(id, { ...prev, ...state });
    const meshes = this._featureMeshes.get(`${target.source}:${id}`);
    if (meshes) {
      for (const mesh of meshes) this._applyPaint(mesh);
    }
  }
  getFeatureState(target) {
    return this._sources.get(target.source)?.states.get(target.id) || {};
  }

  // ---------------- 图层构建 ----------------
  _buildLayer(layer) {
    const src = this._sources.get(layer.source);
    if (!src) return;
    const group = new THREE.Group();
    group.userData.layerId = layer.id;
    layer.group = group;

    for (const feature of src.features) {
      if (layer.filter && !this._passFilter(layer.filter, feature)) continue;
      switch (layer.type) {
        case "fill": this._buildFill(layer, feature, group); break;
        case "fill-extrusion": this._buildExtrusion(layer, feature, group); break;
        case "line": this._buildLine(layer, feature, group); break;
        case "circle": this._buildCircle(layer, feature, group); break;
        case "symbol": this._buildSymbol(layer, feature, group); break;
        case "heatmap": this._buildHeatmap(layer, feature, group); break;
        default: break;
      }
    }
    this._engine.add(group);
    if (layer.layout.visibility === "none") group.visible = false;
  }

  _passFilter(filter, feature) {
    try {
      return !!evalExpr(filter, { feature });
    } catch (e) {
      return true;
    }
  }

  _ctx(feature, sourceId) {
    const state = this._sources.get(sourceId)?.states.get(feature.id) || {};
    return { feature, state, zoom: 16.5, density: 0.5 };
  }

  _registerFeature(mesh, layer, feature) {
    mesh.userData = { feature, layerId: layer.id, sourceId: layer.source, layer };
    const key = `${layer.source}:${feature.id}`;
    if (!this._featureMeshes.has(key)) this._featureMeshes.set(key, []);
    this._featureMeshes.get(key).push(mesh);
    this._pickables.push(mesh);
  }

  _applyPaint(mesh) {
    const { feature, layerId, sourceId } = mesh.userData;
    const layer = this._layers.get(layerId);
    if (!layer || !mesh.material) return;
    const ctx = this._ctx(feature, sourceId);
    if (layer.type === "fill") {
      if (layer.paint["fill-color"]) mesh.material.color.set(evalColor(layer.paint["fill-color"], ctx));
      if (layer.paint["fill-opacity"] !== undefined) {
        mesh.material.opacity = Number(evalExpr(layer.paint["fill-opacity"], ctx)) || 0.6;
      }
    } else if (layer.type === "line") {
      if (layer.paint["line-color"]) mesh.material.color.set(evalColor(layer.paint["line-color"], ctx));
      if (layer.paint["line-opacity"] !== undefined) {
        mesh.material.opacity = Number(evalExpr(layer.paint["line-opacity"], ctx)) || 1;
      }
    }
  }

  _buildFill(layer, feature, group) {
    const ctx = this._ctx(feature, layer.source);
    const color = evalColor(layer.paint["fill-color"] || "#FFFFFF", ctx);
    const opacity = Number(evalExpr(layer.paint["fill-opacity"] ?? 0.6, ctx));
    const polys = feature.geometry.type === "Polygon"
      ? [feature.geometry.coordinates]
      : feature.geometry.type === "MultiPolygon" ? feature.geometry.coordinates : [];
    // 建筑面铺在屋顶（专题着色）；分区面抬到建筑上方保证可见；场地/绿地贴地
    const roofH = Number(feature.properties?.height) || 0;
    const isDistrict = feature.properties?.area_type === "分区";
    polys.forEach((poly, pi) => {
      const shape = new THREE.Shape();
      poly[0].forEach(([lon, lat], i) => {
        const p = toXY(lon, lat);
        if (i === 0) shape.moveTo(p.x, -p.z);
        else shape.lineTo(p.x, -p.z);
      });
      shape.closePath();
      const geometry = new THREE.ShapeGeometry(shape);
      geometry.rotateX(-Math.PI / 2);
      const material = new THREE.MeshBasicMaterial({
        color, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.y = isDistrict
        ? 26 + group.children.length * 0.01 + pi * 0.02
        : (roofH > 0 ? roofH + 0.7 : 0.6) + group.children.length * 0.01 + pi * 0.02;
      this._registerFeature(mesh, layer, feature);
      group.add(mesh);
    });
  }

  /** fill-extrusion：按表达式高度挤出三维体块（舆情/风险三维可视化） */
  _buildExtrusion(layer, feature, group) {
    const ctx = this._ctx(feature, layer.source);
    const color = evalColor(layer.paint["fill-extrusion-color"] || "#FFFFFF", ctx);
    const height = Math.max(
      2,
      Math.min(120, Number(evalExpr(layer.paint["fill-extrusion-height"] || 20, ctx)) || 20)
    );
    const opacity = Number(layer.paint["fill-extrusion-opacity"] ?? 1);
    const polys = feature.geometry.type === "Polygon"
      ? [feature.geometry.coordinates]
      : feature.geometry.type === "MultiPolygon" ? feature.geometry.coordinates : [];
    polys.forEach((poly) => {
      const shape = new THREE.Shape();
      poly[0].forEach(([lon, lat], i) => {
        const p = toXY(lon, lat);
        if (i === 0) shape.moveTo(p.x, -p.z);
        else shape.lineTo(p.x, -p.z);
      });
      shape.closePath();
      const geometry = new THREE.ExtrudeGeometry(shape, { depth: height, bevelEnabled: false });
      geometry.rotateX(-Math.PI / 2);
      const material = new THREE.MeshLambertMaterial({
        color, transparent: true, opacity, side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(geometry, material);
      this._registerFeature(mesh, layer, feature);
      group.add(mesh);
    });
  }
  _buildLine(layer, feature, group) {
    const ctx = this._ctx(feature, layer.source);
    const color = evalColor(layer.paint["line-color"] || "#FFFFFF", ctx);
    const opacity = Number(evalExpr(layer.paint["line-opacity"] ?? 1, ctx));
    let lines = [];
    if (feature.geometry.type === "LineString") {
      lines = [feature.geometry.coordinates];
    } else if (feature.geometry.type === "MultiLineString") {
      lines = feature.geometry.coordinates;
    } else if (feature.geometry.type === "Polygon") {
      // 多边形取外环作为边界线
      lines = [feature.geometry.coordinates[0]];
    } else if (feature.geometry.type === "MultiPolygon") {
      lines = feature.geometry.coordinates.map((p) => p[0]);
    }
    for (const coords of lines) {
      // 沿线按建筑高度敷设，保证巡逻线等在建筑场景中可见
      const pts = coords.map(([lon, lat]) => {
        const p = toXY(lon, lat);
        return new THREE.Vector3(p.x, heightAt(p.x, p.z) + 2.5, p.z);
      });
      if (pts.length < 2) continue;
      const geometry = new THREE.BufferGeometry().setFromPoints(pts);
      const material = new THREE.LineBasicMaterial({ color, transparent: true, opacity });
      const line = new THREE.Line(geometry, material);
      this._registerFeature(line, layer, feature);
      group.add(line);
    }
  }

  _buildCircle(layer, feature, group) {
    if (feature.geometry.type !== "Point") return;
    const [lon, lat] = feature.geometry.coordinates;
    const ctx = this._ctx(feature, layer.source);
    const color = evalColor(layer.paint["circle-color"] || "#00E4FF", ctx);
    const radiusPx = Number(evalExpr(layer.paint["circle-radius"] || 6, ctx));
    if (!CIRCLE_TEX) CIRCLE_TEX = circleTexture();
    const material = new THREE.SpriteMaterial({
      map: CIRCLE_TEX, color, transparent: true, depthWrite: false,
    });
    const sprite = new THREE.Sprite(material);
    const p = toXY(lon, lat);
    // 立在建筑物顶部
    sprite.position.set(p.x, heightAt(p.x, p.z) + 9, p.z);
    sprite.userData = { feature, layerId: layer.id, sourceId: layer.source, layer };
    this._pickables.push(sprite);
    this._scaledSprites.push({ sprite, base: radiusPx * 1.8 });
    sprite.scale.set(radiusPx * 1.8, radiusPx * 1.8, 1);
    group.add(sprite);
  }

  _buildSymbol(layer, feature, group) {
    // 面要素：取外环中心放置标签
    let lon, lat;
    if (feature.geometry.type === "Point") {
      [lon, lat] = feature.geometry.coordinates;
    } else {
      const ring =
        feature.geometry.type === "Polygon"
          ? feature.geometry.coordinates[0]
          : feature.geometry.type === "MultiPolygon"
            ? feature.geometry.coordinates[0][0]
            : null;
      if (!ring) return;
      let sx = 0, sz = 0;
      for (const c of ring) {
        sx += c[0];
        sz += c[1];
      }
      lon = sx / ring.length;
      lat = sz / ring.length;
    }
    const ctx = this._ctx(feature, layer.source);
    const iconId = layer.layout["icon-image"];
    const iconKey = typeof iconId === "string" ? iconId : evalExpr(iconId, ctx);
    const image = this._images.get(iconKey);
    let textField = layer.layout["text-field"];
    let text = "";
    if (typeof textField === "string") text = textField;
    else if (Array.isArray(textField)) text = String(evalExpr(textField, ctx) ?? "");
    const canvas = makeFeatureCanvas(text || "", image, "#00E4FF");
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    const material = new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false });
    const sprite = new THREE.Sprite(material);
    const p = toXY(lon, lat);
    // 立在建筑物顶部
    sprite.position.set(p.x, heightAt(p.x, p.z) + 14, p.z);
    const aspect = canvas.width / canvas.height;
    const base = Number(layer.layout["icon-size"] || 1) * 34;
    sprite.userData = { feature, layerId: layer.id, sourceId: layer.source, layer };
    this._pickables.push(sprite);
    this._scaledSprites.push({ sprite, base });
    sprite.scale.set(base * aspect, base, 1);
    group.add(sprite);
  }

  _buildHeatmap(layer, feature, group) {
    if (feature.geometry.type !== "Point") return;
    const [lon, lat] = feature.geometry.coordinates;
    const ctx = this._ctx(feature, layer.source);
    const weight = Number(evalExpr(layer.paint["heatmap-weight"] || 1, ctx));
    const radiusPx = Number(evalExpr(layer.paint["heatmap-radius"] || 30, ctx));
    const opacity = Number(evalExpr(layer.paint["heatmap-opacity"] ?? 0.8, ctx));
    if (!HEAT_TEX) HEAT_TEX = heatTexture();
    const material = new THREE.SpriteMaterial({
      map: HEAT_TEX, transparent: true, opacity, depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const sprite = new THREE.Sprite(material);
    const p = toXY(lon, lat);
    // 热力云悬浮在建筑物上方
    sprite.position.set(p.x, heightAt(p.x, p.z) + 6, p.z);
    const r = radiusPx * 2.2 * Math.max(0.5, Math.min(1.5, weight));
    sprite.scale.set(r, r, 1);
    group.add(sprite);
  }

  // ---------------- 交互 ----------------
  _eventPayload(obj, point) {
    const feature = obj.userData?.feature;
    const features = feature ? [feature] : [];
    const ll = point ? toLonLat(point.x, point.z) : { lon: 116.1048, lat: 39.8086 };
    return {
      features,
      lngLat: { lng: ll.lon, lat: ll.lat },
      point: { x: 0, y: 0 },
      target: this,
    };
  }

  _handleClick(obj, kind, hit) {
    if (!hit) return;
    const e = this._eventPayload(hit.object, hit.point);
    const layerId = hit.object.userData?.layerId;
    if (layerId) {
      e.layerId = layerId;
      this._fire("click", e);
    }
    const ll = toLonLat(hit.point.x, hit.point.z);
    this._fire("click", { lngLat: { lng: ll.lon, lat: ll.lat }, target: this });
  }

  _handlePointerMove(e) {
    const engine = this._engine;
    const hit = engine.raycastPointer(e);
    const nowLayer = hit?.object?.userData?.layerId ?? null;
    if (nowLayer !== this._hoverLayerId) {
      if (this._hoverLayerId) this._fire("mouseleave", { layerId: this._hoverLayerId, features: [] });
      if (nowLayer) {
        const pe = this._eventPayload(hit.object, hit.point);
        pe.layerId = nowLayer;
        this._fire("mouseenter", pe);
      }
      this._hoverLayerId = nowLayer;
    }
    if (nowLayer) {
      const pe = this._eventPayload(hit.object, hit.point);
      pe.layerId = nowLayer;
      this._fire("mousemove", pe);
      this._lastLngLat = pe.lngLat;
    }
    this._fire("mousemove", { lngLat: this._lastLngLat, originalEvent: e, target: this });
  }

  _syncOverlay(overlay) {
    if (!overlay._lngLat || !overlay._map) return;
    const engine = this._engine;
    const world = normalizeLngLat(overlay._lngLat[0] ?? overlay._lngLat.lng, overlay._lngLat[1] ?? overlay._lngLat.lat);
    const v = new THREE.Vector3(world.x, 0, world.z).project(engine.camera);
    if (v.z > 1) { overlay._el.style.display = "none"; return; }
    overlay._el.style.display = "";
    const w = engine.container.clientWidth;
    const h = engine.container.clientHeight;
    const x = (v.x * 0.5 + 0.5) * w;
    const y = (-v.y * 0.5 + 0.5) * h;
    overlay._el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -100%)`;
  }

  // ---------------- 其他 API ----------------
  getCanvas() { return this._engine.renderer.domElement; }
  getZoom() { return 15.5; }
  addControl() { return this; }
  setTerrain() { return this; }
  getBounds() { return { contains: () => true }; }
  queryRenderedFeatures(geometry, options) {
    const features = [];
    for (const [, layer] of this._layers) {
      if (layer.source && options?.layers && !options.layers.includes(layer.id)) continue;
      for (const obj of this._pickables) {
        if (obj.userData?.layerId === layer.id && obj.userData?.feature) {
          features.push(obj.userData.feature);
        }
      }
    }
    return features;
  }
  flyTo(opts) {
    const { center, zoom = 16, pitch = 50, bearing = 0, duration = 1500 } = opts;
    const height = Math.max(
      120,
      (this._container.clientHeight *
        156543.03 * Math.cos((39.8 * Math.PI) / 180) * Math.pow(2, -zoom)) /
        (2 * Math.tan(Math.PI / 8)) * 0.8
    );
    const target = normalizeLngLat(center[0], center[1]);
    const pr = (pitch * Math.PI) / 180;
    const br = (bearing * Math.PI) / 180;
    const horiz = height * Math.cos(pr) * 1.2;
    const eng = this._engine;
    eng._tween = {
      fromPos: eng.camera.position.clone(),
      fromTarget: eng.controls.target.clone(),
      toPos: new THREE.Vector3(
        target.x - horiz * Math.sin(br),
        Math.max(height * Math.sin(pr), 20),
        target.z - horiz * Math.cos(br)
      ),
      toTarget: new THREE.Vector3(target.x, 0, target.z),
      start: performance.now(),
      duration,
    };
    return this;
  }
  easeTo(opts) { return this.flyTo({ ...opts, duration: 500 }); }
  jumpTo(opts) { this._placeCamera({ zoom: opts.zoom || 15.5, ...opts }); return this; }
  remove() {
    this._popups.forEach((p) => p.remove());
    this._markers.forEach((m) => m.remove());
    this._popups.clear();
    this._markers.clear();
    this._engine.dispose();
    return this;
  }
}

export class LngLatBounds {
  constructor() { this._b = [180, 90, -180, -90]; }
  extend() { return this; }
  contains() { return true; }
  get Center() { return { lng: 116.1048, lat: 39.8086 }; }
}

export default { Map: MUCMap, Marker, Popup, LngLatBounds, accessToken: "" };
