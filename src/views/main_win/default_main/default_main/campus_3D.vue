<script setup>
import axios from "axios";
import { onMounted, onBeforeUnmount, nextTick, reactive, ref } from "vue";
import { useStore } from "vuex";
import * as THREE from "three";
import { CampusMap } from "@/three-map/campusMap";
import { createSatelliteGround } from "@/three-map/satelliteGround";
import { createGlowWall } from "@/three-map/wallEffect";
import { makePinSprite, makeLabelSprite, makeImageSprite } from "@/three-map/sprites";
import { buildBuildings, buildAreas, buildRoads, buildBoundaryLine, ringCenter } from "@/three-map/campusFeatures";
import { buildRoadSurfaces } from "@/three-map/roadEnhance";
import { buildVegetation } from "@/three-map/vegetation";
import { buildGroundEnhance } from "@/three-map/groundEnhance";
import { applyBuildingTextures } from "@/three-map/buildingTextures";
import { buildPipes, setPipeHighlight } from "@/three-map/pipes";
import { setBuildingVisualOpacity } from "@/three-map/landmarkBuildings.mjs";
import { CAMPUS_CENTER, toXY } from "@/three-map/projection";
import { heightAt } from "@/three-map/compat/mucHeights";
import pop from "./pop.vue";
import pop_monitor from "./pop_monitor.vue";
import pop_message from "./pop_message.vue";
import pop_secure from "./pop_secure.vue";

/*
-----------------------------------------------------------------------------------------------------------------------------------------------
中央民族大学丰台校区 · three.js 卫星映射场景
说明：
  1. 底图为 Esri World Imagery 真实卫星影像（运行时按需抓取拼接），不依赖 Cesium Ion / Mapbox 账号。
  2. 建筑体块由 OSM 真实建筑足迹挤出生成，属性来自 @/assets/tilesets/muc_data.json（与旧 tilesets_data.json 同构）。
  3. 对外接口（defineExpose 方法名、unActive 事件、四个弹窗组件的插槽/事件）与旧版完全一致。
-----------------------------------------------------------------------------------------------------------------------------------------------
*/

const store = useStore();
const emit = defineEmits(["unActive"]);

//丰台校区数据（tilesets 同构 + fly_to 预设）
var muc = require("@/assets/tilesets/muc_data.json");
var tilesets = muc.tilesets;
var options = muc.fly_to_presets;

//地图要素数据
var buildingsGeo = require("@/assets/geojson/muc/muc_buildings.json");
var areasGeo = require("@/assets/geojson/muc/muc_areas.json");
var roadsGeo = require("@/assets/geojson/muc/muc_roads.json");
var borderGeo = require("@/assets/geojson/muc/muc_border.json");

//从后端获取模型数据（保留原接口：后端可返回同构数据覆盖本地配置）
async function axios_getdata() {
  return axios({
    method: "get",
    url: store.state.host + "/data/tilesets_data.json",
  }).then(function (response) {
    tilesets = response.data;
  });
}

/*
-----------------------------------------------------------------------------------------------------------------------------------------------
three.js 场景初始化=======================================================================================================================================
-----------------------------------------------------------------------------------------------------------------------------------------------
*/
var viewer = ref(null);
var buildingsMap = {}; // key -> 建筑mesh
var buildings_piping_opacity = null; //贴图完成时管线模式若已开启，需套用的透明度
var buildings_tex_ready = null; //贴图完成 promise（防止重复应用）
var buildingsGroup = null;
var areasGroup = null;
var roadsGroup = null;
var roadSurfacesGroup = null; //实体路面（环境美化）
var vegetationGroup = null; //花草植被（环境美化）
var groundEnhanceGroup = null; //校园地面整块上色（环境美化②）
var pipesGroup = null;
var boundaryLine = null;
var perimeterWall = null; //校园流光围墙
var labelsGroup = null; //三个广告牌（公告/警示/风险）
var forestGroup = null; //绿地/水体标签
var poiGroup = null; //建筑POI标签
var facilityGroup = null; //安全设备点位
var bounding_wall_mesh = null; //点击建筑的轮廓墙
var keyEnabled = false; //键盘漫游开关

async function load_cesium() {
  viewer.value = new CampusMap(document.getElementById("cesiumContainer"));
  viewer.value.setView({ lon: CAMPUS_CENTER.lon, lat: CAMPUS_CENTER.lat, height: 170 });

  //真实卫星地面
  const ground = await createSatelliteGround({ zoom: 17 });
  viewer.value.add(ground);

  //建筑挤出体
  buildingsGroup = buildBuildings(buildingsGeo);
  for (const mesh of buildingsGroup.children) {
    buildingsMap[mesh.userData.key] = mesh;
    viewer.value.registerPick(mesh, "building");
  }
  viewer.value.add(buildingsGroup);
  //建筑立面贴图（有照片用照片，无照片程序化立面；异步，不阻塞场景首帧）
  buildings_tex_ready = applyBuildingTextures(buildingsGroup)
    .then(() => {
      //若贴图完成时已处于管线模式，立即套用半透明
      if (buildings_piping_opacity != null) {
        setBuildingVisualOpacity(buildingsGroup, buildings_piping_opacity);
      }
    })
    .catch(() => { });

  //场地 / 绿地 / 水体 与 路网
  areasGroup = buildAreas(areasGeo);
  viewer.value.add(areasGroup);
  roadsGroup = buildRoads(roadsGeo);
  viewer.value.add(roadsGroup);

  //实体路面 + 植被（环境美化 2026-11-30）
  roadSurfacesGroup = buildRoadSurfaces(roadsGeo);
  viewer.value.add(roadSurfacesGroup);
  vegetationGroup = buildVegetation(areasGeo, buildingsGeo, roadsGeo);
  viewer.value.add(vegetationGroup);

  //校园地面整块上色（环境美化② 2026-11-30）
  groundEnhanceGroup = buildGroundEnhance(borderGeo, areasGeo);
  viewer.value.add(groundEnhanceGroup);

  //校园边界 + 流光围墙
  boundaryLine = buildBoundaryLine(borderGeo);
  viewer.value.add(boundaryLine);
  perimeterWall = createGlowWall(
    borderGeo.features[0].geometry.coordinates[0],
    { height: 15, color: 0x00ff00, opacity: 0.4 }
  );
  viewer.value.add(perimeterWall);

  //管线（进入管线模块时再挂载）
  pipesGroup = buildPipes(roadsGeo);

  //流光动画驱动
  viewer.value.addUpdate((dt, t) => {
    perimeterWall?.userData.update?.(t);
    bounding_wall_mesh?.userData.update?.(t);
  });
}

/*
-----------------------------------------------------------------------------------------------------------------------------------------------
点击与悬停事件=======================================================================================================================================
-----------------------------------------------------------------------------------------------------------------------------------------------
*/
var is_hide_by_clicking = false;

//设置拾取回调
function sitting_listen() {
  viewer.value.onPick = (obj, kind) => {
    if (kind == "building") {
      const key = obj.userData.key;

      //隐藏模式：点击即隐藏该建筑
      if (is_hide_by_clicking) {
        if (key != "UnwalledGround" && buildingsMap[key]) {
          buildingsMap[key].visible = false;
        }
        unActive();
        return;
      }

      //管线模式：点击管道走管线逻辑
      if (isloading_piping.value == true) {
        show_pipline_pop(tilesets[key]?.name);
        return;
      }

      //安全设备模式：不弹建筑弹窗
      if (isShow_secure) {
        return;
      }

      //移除上一个弹窗与轮廓
      isShow.value = false;
      remove_bounding_wall();
      click_picker_tileset(key);
      showPop(key);
    } else if (kind == "entity") {
      entities_click(obj);
    }
  };
  viewer.value.onHover = (mesh) => {
    hover_highlight(mesh);
  };
}

function unActive() {
  //解除点击后的样式
  emit("unActive");
  is_hide_by_clicking = false;
}

//移除建筑轮廓墙
function remove_bounding_wall() {
  if (bounding_wall_mesh) {
    viewer.value.remove(bounding_wall_mesh);
    bounding_wall_mesh.geometry.dispose();
    bounding_wall_mesh.material.dispose();
    bounding_wall_mesh = null;
  }
}

//获取到被点击的建筑，显示轮廓
function click_picker_tileset(key) {
  tileset = tilesets[key];
  if (is_hide_by_clicking == false) {
    const ring = buildingsMap[key]?.userData.ring;
    if (ring) {
      bounding_wall_mesh = createGlowWall(ring, {
        height: 12,
        color: 0x0000ff,
        opacity: 0.5,
      });
      viewer.value.add(bounding_wall_mesh);
    }
  }
}

//悬停高亮（工具栏"高亮"开关）
var ishighting = false;
var hovered_mesh = null;
//材质可能是数组（贴图后组0=屋顶/组1=立面），取全部
function matsOf(obj) {
  if (!obj || !obj.material) return [];
  return Array.isArray(obj.material) ? obj.material : [obj.material];
}
function hover_highlight(mesh) {
  if (hovered_mesh) {
    for (const m of matsOf(hovered_mesh)) m.emissive?.setHex(0x000000);
  }
  hovered_mesh = null;
  if (mesh) {
    hovered_mesh = mesh;
    for (const m of matsOf(mesh)) m.emissive?.setHex(0x33ffff);
  }
}

/*
-----------------------------------------------------------------------------------------------------------------------------------------------
弹窗=======================================================================================================================================
-----------------------------------------------------------------------------------------------------------------------------------------------
*/

//模型显示
var isShow = ref(false);
//获取到点击的模型，显示弹窗
var pop_dom = ref(null);
var tileset = {
  id: 0,
  region: "",
  name: "",
  director: "",
  start_final: "",
  gurad: "",
  notes: null,
  picture: "/pic_build/",
};

function showPop(i) {
  //判断点击的是否为监控的建筑（运动中心为丰台校区监控演示建筑）
  try {
    if (tilesets[i].name == "监控#体育馆前" || tilesets[i].name == "运动中心") {
      pop_monitor_show.value = !pop_monitor_show.value;
      if (pop_monitor_show.value == true) {
        pop_message_show.value = false;
      }
      return;
    }
  } catch (error) { }
  if (is_hide_by_clicking == false) {
    isShow.value = !isShow.value;
  }

  //修改弹窗的建筑图片
  pop_dom.value.switch_building_pic(tilesets[i].picture);
}

//三个广告牌的信息弹窗
var pop_message_show = ref(false);
var pop_monitor_show = ref(false);
var message = ref(null);
var messages = {
  message: {
    class: "warning",
    image: require("./img/hubian.webp"),
    describe: "靠 近 湖 边",
    time: "8月2日",
    submitter: "黄 敏 磊",
  },
  warning: {
    class: "warning",
    image: require("./img/hubian.webp"),
    describe: "靠 近 湖 边",
    time: "8月2日",
    submitter: "黄 敏 磊",
  },
  risk: {
    class: "warning",
    image: require("./img/hubian.webp"),
    describe: "靠 近 湖 边",
    time: "8月2日",
    submitter: "黄 敏 磊",
  },
};

function showPop_message(value) {
  message.value = messages[value];
  pop_message_show.value = !pop_message_show.value;
  if (pop_message_show.value == true) {
    pop_monitor_show.value = false;
  }
}

//监控弹窗关闭（修复旧版悬空绑定）
function showPop_monitor() {
  pop_monitor_show.value = false;
}

//安全设备弹窗关闭
function showPop_secure_pop() {
  isShow_secure_pop.value = false;
}

//entities点击事件
function entities_click(sprite) {
  try {
    const entityId = sprite.userData.entityId;
    if (entityId == "warning") {
      showPop_message("warning");
      return;
    } else if (entityId == "message") {
      showPop_message("message");
      return;
    } else if (entityId == "risk") {
      showPop_message("risk");
      return;
    }
    //安全设备弹窗设置
    const props = sprite.userData.properties;
    if (props && typeof props.type != "undefined") {
      now_securePop.type = props.type;

      if (now_securePop.type == "监控") {
        now_securePop.img = require("./img/逸夫楼东.webp");
        now_securePop.time = "10月9日";
        now_securePop.id = "m103";
        now_securePop.submitter = "李刚";
      } else if (now_securePop.type == "消防栓") {
        now_securePop.img = require("@/assets/pic/facility/消防栓.png");
        now_securePop.time = "10月1日";
        now_securePop.id = "f045";
        now_securePop.submitter = "王俞峰";
      } else if (now_securePop.type == "电梯") {
        now_securePop.img = require("@/assets/pic/facility/电梯.png");
        now_securePop.time = "10月2日";
        now_securePop.id = "l013";
        now_securePop.submitter = "赵自亮";
      } else if (now_securePop.type == "配电房") {
        now_securePop.img = require("@/assets/pic/facility/配电室.png");
        now_securePop.time = "10月4日";
        now_securePop.id = "e002";
        now_securePop.submitter = "张友德";
      }

      isShow_secure_pop.value = !isShow_secure_pop.value;
    }
  } catch (error) {
    //没有匹配到
  }
}

/*
-----------------------------------------------------------------------------------------------------------------------------------------------
安全设备子模块=======================================================================================================================================
-----------------------------------------------------------------------------------------------------------------------------------------------
*/

var isShow_secure_pop = ref(false);
var isShow_secure = false;
var now_load = false;
var now_securePop = reactive({
  img: "",
  type: "",
  time: "",
  id: "",
  submitter: "",
});

//设备点位数据（丰台校区）
const facilityFiles = {
  monitor: require("@/assets/geojson/muc/facility/monitorPoints.json"),
  fire: require("@/assets/geojson/muc/facility/fire_hydrant.json"),
  electricity: require("@/assets/geojson/muc/facility/electric_room.json"),
  elevator: require("@/assets/geojson/muc/facility/elevator_inside.json"),
  monitor_qus: require("@/assets/geojson/muc/facility/qus_facility/monitorPoints_qus.json"),
  fire_qus: require("@/assets/geojson/muc/facility/qus_facility/fire_hydrant_qus.json"),
  electricity_qus: require("@/assets/geojson/muc/facility/qus_facility/electric_room_qus.json"),
};

const FACILITY_COLORS = {
  监控: "#00E4FF",
  消防栓: "#FF4D4D",
  电梯: "#5B8CFF",
  配电房: "#FFB03A",
};

const FACILITY_TEXT = {
  监控: "监",
  消防栓: "消",
  电梯: "梯",
  配电房: "电",
};

function facility_pin(feature, is_qus) {
  const [lon, lat] = feature.geometry.coordinates;
  const type = feature.properties.type;
  const pin = makePinSprite({
    text: FACILITY_TEXT[type] || "设",
    color: is_qus ? "#FF3B30" : FACILITY_COLORS[type] || "#00E4FF",
    size: 30,
  });
  const p = toXY(lon, lat);
  // 图钉立在建筑物顶部，保证三维建筑场景中可见
  pin.position.set(p.x, heightAt(p.x, p.z) + 9, p.z);
  pin.userData = {
    pickKind: "entity",
    entityId: "facility",
    properties: feature.properties,
  };
  return pin;
}

async function load_facility_secure(is_load) {
  //is_load 点击的时候是否加载图标，now_load现在是否已经加载图标
  if (is_load == true && now_load == false) {
    now_load = true;
    isShow_secure = true;
    facilityGroup = new THREE.Group();
    for (const name in facilityFiles) {
      const is_qus = name.indexOf("qus") >= 0;
      for (const feature of facilityFiles[name].features) {
        const pin = facility_pin(feature, is_qus);
        facilityGroup.add(pin);
        viewer.value.registerPick(pin, "entity");
      }
    }
    viewer.value.add(facilityGroup);
  } else if (is_load == false && now_load == true) {
    now_load = false;
    isShow_secure = false;
    if (facilityGroup) {
      facilityGroup.children.slice().forEach((pin) => {
        viewer.value.unregisterPick(pin);
      });
      viewer.value.remove(facilityGroup);
      facilityGroup = null;
    }
  }
  return;
}

/*
-----------------------------------------------------------------------------------------------------------------------------------------------
室内子模块=======================================================================================================================================
-----------------------------------------------------------------------------------------------------------------------------------------------
*/

var isShow_cesiumIndoor = ref(false); //显示室内三维
var isShow_cesiumContainer = ref(true); //显示全局三维
var indoorViewer = null;
var isClick_two = 0;
var isShow_switch = ref(false);

//室内子模块（three.js 简化室内场景：楼体线框 + 监控/传感器点位）
function load_indoor(is_load) {
  isClick_two++;
  if (isClick_two > 1) {
    isShow_switch.value = !isShow_switch.value;
  }
  if (isShow_cesiumIndoor.value == false && is_load == true) {
    isShow_cesiumIndoor.value = true;
    isShow_cesiumContainer.value = false;
    nextTick(() => {
      if (!document.getElementById("cesiumIndoor")) return;
      indoorViewer = new CampusMap(document.getElementById("cesiumIndoor"));
      indoorViewer.scene.background = new THREE.Color(0x061225);
      indoorViewer.scene.fog = null;

      //地面网格与楼体线框
      const grid = new THREE.GridHelper(60, 30, 0x2e5f8a, 0x16324d);
      indoorViewer.add(grid);
      const box = new THREE.BoxGeometry(30, 12, 18);
      const wire = new THREE.LineSegments(
        new THREE.EdgesGeometry(box),
        new THREE.LineBasicMaterial({ color: 0x4fa3e3 })
      );
      wire.position.y = 6;
      indoorViewer.add(wire);

      //室内监控与传感器点位
      for (let i = 0; i < 8; i++) {
        const pin = makePinSprite({ text: "监", color: "#7FFFD4", size: 4 });
        pin.position.set(-12 + i * 3.2, 2, -7 + (i % 4) * 4);
        indoorViewer.add(pin);
      }
      for (let i = 0; i < 6; i++) {
        const pin = makePinSprite({ text: "感", color: "#5B8CFF", size: 3.2 });
        pin.position.set(-10 + i * 4, 1.5, 5 + (i % 3) * 4);
        indoorViewer.add(pin);
      }

      indoorViewer.camera.position.set(24, 16, 26);
      indoorViewer.controls.target.set(0, 3, 0);
      indoorViewer.controls.minDistance = 4;
      indoorViewer.controls.maxDistance = 120;
    });
  } else if (isShow_cesiumIndoor.value == true && is_load == false) {
    isShow_cesiumIndoor.value = false;
    isShow_cesiumContainer.value = true;
    isShow_switch.value = false;
    if (indoorViewer) {
      indoorViewer.dispose();
      indoorViewer = null;
    }
  }
}

/*
-----------------------------------------------------------------------------------------------------------------------------------------------
管线子模块=======================================================================================================================================
-----------------------------------------------------------------------------------------------------------------------------------------------
*/

var isloading_piping = ref(false);
//管线信息子模块
function load_piping(is_load) {
  if (isloading_piping.value == false && is_load == true) {
    //地面要素隐藏，建筑半透明
    buildings_piping_opacity = 0.12;
    areasGroup.visible = false;
    roadsGroup.visible = false;
    if (roadSurfacesGroup) roadSurfacesGroup.visible = false;
    if (vegetationGroup) vegetationGroup.visible = false;
    if (groundEnhanceGroup) groundEnhanceGroup.visible = false;
    boundaryLine.visible = false;
    perimeterWall.visible = false;
    labelsGroup.visible = false;
    if (forestGroup) forestGroup.visible = false;
    //建筑半透明（材质可能是数组：屋顶+立面）
    setBuildingVisualOpacity(buildingsGroup, 0.12);
    //显示管线
    viewer.value.add(pipesGroup);
    isloading_piping.value = true;
  } else if (isloading_piping.value == true && is_load == false) {
    //复原设置
    buildings_piping_opacity = null;
    areasGroup.visible = true;
    roadsGroup.visible = true;
    if (roadSurfacesGroup) roadSurfacesGroup.visible = true;
    if (vegetationGroup) vegetationGroup.visible = true;
    if (groundEnhanceGroup) groundEnhanceGroup.visible = true;
    boundaryLine.visible = true;
    perimeterWall.visible = true;
    labelsGroup.visible = true;
    if (forestGroup) forestGroup.visible = true;
    setBuildingVisualOpacity(buildingsGroup, null);
    viewer.value.remove(pipesGroup);
    isloading_piping.value = false;
  }
}

var isCutting = false;
function cutting() {
  if (isCutting == false) {
    isCutting = true;
    // 点击开挖，会出现消息提示框
    Message_prompts();
  } else if (isCutting == true) {
    isCutting = false;
  }
}

//点击管道事件
function show_pipline_pop(pip_type) {
  console.log("管道");
  if ("给水管道" == pip_type) {
    console.log("给水管道");
  } else if ("电信管道" == pip_type) {
    console.log("电信管道");
  } else if ("排水管道" == pip_type) {
    console.log("排水管道");
  }
}

//高亮管道
function highlight_electricity(state) {
  setPipeHighlight(pipesGroup, "Electric_pipes", state);
}
function highlight_water(state) {
  setPipeHighlight(pipesGroup, "Water_pipes", state);
}
function highlight_sewage(state) {
  setPipeHighlight(pipesGroup, "Sewage_pipes", state);
}

/*
-----------------------------------------------------------------------------------------------------------------------------------------------
广告牌 / 绿地 / POI 标签=======================================================================================================================================
-----------------------------------------------------------------------------------------------------------------------------------------------
*/

//三个广告牌位置（丰台校区内）
const labelPositions = {
  warning: {
    lon: CAMPUS_CENTER.lon + 0.0032,
    lat: CAMPUS_CENTER.lat + 0.0018,
    img: require("./img/gantanhao.png"),
    width: 56,
    height: 56,
  },
  message: {
    lon: CAMPUS_CENTER.lon - 0.0035,
    lat: CAMPUS_CENTER.lat - 0.0021,
    img: require("./img/board.png"),
    width: 56,
    height: 56,
  },
  risk: {
    lon: CAMPUS_CENTER.lon + 0.0012,
    lat: CAMPUS_CENTER.lat - 0.0028,
    img: require("./img/risk.png"),
    width: 44,
    height: 44,
  },
};

async function add_label() {
  labelsGroup = new THREE.Group();
  for (const key in labelPositions) {
    const cfg = labelPositions[key];
    const sprite = makeImageSprite(cfg.img, {
      width: cfg.width,
      height: cfg.height,
    });
    const p = toXY(cfg.lon, cfg.lat);
    sprite.position.set(p.x, heightAt(p.x, p.z) + 18, p.z);
    sprite.userData = { pickKind: "entity", entityId: key };
    labelsGroup.add(sprite);
    viewer.value.registerPick(sprite, "entity");
  }
  viewer.value.add(labelsGroup);
  return;
}

//绿地与水体标签
function add_forest_label() {
  forestGroup = new THREE.Group();
  const greens = areasGeo.features.filter(
    (f) => f.properties.area_type == "绿地" || f.properties.area_type == "水体"
  );
  for (const feature of greens) {
    const ring = feature.geometry.coordinates[0];
    const c = ringCenter(ring);
    const sprite = makeImageSprite(require("./img/树林.png"), {
      width: 40,
      height: 40,
    });
    sprite.position.set(c.x, 6, c.z);
    forestGroup.add(sprite);
  }
  viewer.value.add(forestGroup);
}

//建筑 POI 标签
var entityCollection_isEmpty = true;
function add_entities_label() {
  if (entityCollection_isEmpty) {
    entityCollection_isEmpty = false;
    poiGroup = new THREE.Group();
    for (const key in buildingsMap) {
      const ud = buildingsMap[key].userData;
      const c = ringCenter(ud.ring);
      const icon = makeImageSprite("./static/icon/jianzhu.ico", {
        width: 22,
        height: 22,
      });
      icon.position.set(c.x, ud.height + 6, c.z);
      const label = makeLabelSprite(ud.name, { height: 10 });
      label.position.set(c.x, ud.height + 16, c.z);
      poiGroup.add(icon);
      poiGroup.add(label);
    }
    viewer.value.add(poiGroup);
  } else {
    entityCollection_isEmpty = true;
    viewer.value.remove(poiGroup);
    poiGroup = null;
  }
}

/*
-----------------------------------------------------------------------------------------------------------------------------------------------
工具函数（与旧版接口一致）=======================================================================================================================================
-----------------------------------------------------------------------------------------------------------------------------------------------
*/

//跳转场景
function fly_to(selected) {
  for (const option in options) {
    if (option == selected) {
      viewer.value.flyTo(options[option]);
    }
  }
}

//根据鼠标点击隐藏建筑
function hide_by_click() {
  is_hide_by_clicking = true;
}

//隐藏东区或者西区
function hide_by_region(region) {
  for (const key in buildingsMap) {
    if (tilesets[key] && tilesets[key].region == region) {
      buildingsMap[key].visible = !buildingsMap[key].visible;
    }
  }
}

//解除所有隐藏
function de_hide() {
  for (const key in buildingsMap) {
    buildingsMap[key].visible = true;
  }
}

//调整高亮
function highting() {
  ishighting = !ishighting;
  viewer.value.hoverEnabled = ishighting;
  if (!ishighting) {
    hover_highlight(null);
  }
}

//获得相机属性
function get_camera() {
  const c = viewer.value.camera;
  const t = viewer.value.controls.target;
  console.log(
    "position",
    c.position.x,
    c.position.y,
    c.position.z,
    "target",
    t.x,
    t.y,
    t.z
  );
}

//设置阴影
function set_sun() {
  viewer.value.setSunEnabled(!viewer.value.renderer.shadowMap.enabled);
}

//设置时间
function set_time(time) {
  viewer.value.setDayTime(time);
}

//键盘漫游开关
function set_key() {
  keyEnabled = !keyEnabled;
  viewer.value.setKeyboardEnabled(keyEnabled);
}

/*
-----------------------------------------------------------------------------------------------------------------------------------------------
提示框=======================================================================================================================================
-----------------------------------------------------------------------------------------------------------------------------------------------
*/
var Message_prompts_box_show = ref(false);
const timer_Message_prompts_box = ref(null);

//加载成功提示框
function Message_prompts() {
  Message_prompts_box_show.value = true;
  if (timer_Message_prompts_box.value) {
    clearTimeout(timer_Message_prompts_box.value);
  }
  timer_Message_prompts_box.value = setTimeout(() => {
    Message_prompts_box_show.value = false;
  }, 4500);
}

var is_open = ref(true);
/*
-----------------------------------------------------------------------------------------------------------------------------------------------
生命周期=======================================================================================================================================
-----------------------------------------------------------------------------------------------------------------------------------------------
*/
onMounted(() => {
  async function load() {
    // await axios_getdata()
    await load_cesium();
    sitting_listen();
    await add_label();
    // 监控视频体积较大，默认不在首屏加载。
    add_forest_label();
  }
  load();
});

//对外部组件暴露函数（与旧版完全一致）
defineExpose({
  fly_to,
  hide_by_click,
  hide_by_region,
  showPop,
  de_hide,
  highting,
  set_sun,
  set_time,
  set_key,
  get_camera,
  load_facility_secure,
  load_indoor,
  load_piping,
  add_entities_label,
  highlight_electricity,
  highlight_sewage,
  highlight_water,
});

onBeforeUnmount(() => {
  if (timer_Message_prompts_box.value) {
    clearTimeout(timer_Message_prompts_box.value);
  }
  if (indoorViewer) {
    indoorViewer.dispose();
    indoorViewer = null;
  }
  if (viewer.value) {
    viewer.value.dispose();
    viewer.value = null;
  }
});
</script>


<template>
  <div v-show="isShow_cesiumContainer" id="cesiumContainer"></div>
  <div v-show="isShow_cesiumIndoor" id="cesiumIndoor"></div>
  <!--------------------------------------------->
  <transition name="pop_trans">
    <pop v-show="isShow" @showPop="showPop" @load_indoor="load_indoor" @click="get_camera" ref="pop_dom">
      <template v-slot:name>
        {{ tileset.name }}
      </template>
      <template v-slot:director>
        {{ tileset.director }}
      </template>
      <template v-slot:start_final>
        {{ tileset.start_final }}
      </template>
      <template v-slot:gurad>
        {{ tileset.gurad }}
      </template>
      <template v-slot:notes>
        {{ tileset.notes }}
      </template>
      <template v-slot:picture>
        <!-- {{ tileset.picture }} -->
      </template>
    </pop>
  </transition>
  <transition name="pop_mid">
    <pop_message v-if="pop_message_show" @showPop_message="showPop_message">
      <template v-slot:class>
        {{ message.class }}
      </template>
      <template v-slot:image>
        <img :src="message.image" style="width: 100%; height: 100%" />
      </template>
      <template v-slot:describe>
        {{ message.describe }}
      </template>
      <template v-slot:time>
        {{ message.time }}
      </template>
      <template v-slot:submitter>
        {{ message.submitter }}
      </template>
    </pop_message>
  </transition>
  <transition name="pop_mid">
    <pop_monitor v-if="pop_monitor_show" @showPop_monitor="showPop_monitor">
      <template v-slot:video>
        <video id="Video_pop" muted autoplay loop preload="none" style="width: 100%; height: 100%">
          <source src="./img/test.mp4" type="video/mp4" />
        </video>
      </template>
    </pop_monitor>
  </transition>
  <!--------------------------------------------->
  <!--安全设备弹窗------------------------------------------->
  <transition name="pop_mid">
    <pop_secure v-if="isShow_secure_pop" @showPop_secure_pop="showPop_secure_pop">
      <template v-slot:img>
        <img :src="now_securePop.img" style="
            width: 11vw;
            height: 12vh;
            position: relative;
            left: 1vw;
            top: 2vh;
          " />
      </template>
      <template v-slot:type>
        {{ now_securePop.type }}
      </template>
      <template v-slot:time>
        {{ now_securePop.time }}
      </template>
      <template v-slot:id>
        {{ now_securePop.id }}
      </template>
      <template v-slot:submitter>
        {{ now_securePop.submitter }}
      </template>
    </pop_secure>
  </transition>
  <video style="display: none" id="myVideo1" muted loop crossorigin preload="none">
    <source src="./img/test.mp4" type="video/mp4" style="width: 17vw; height: 19vh" />
  </video>

  <video style="display: none" id="myVideo2" muted loop crossorigin preload="none">
    <source src="./img/山下篮球场.mp4" type="video/mp4" style="width: 17vw; height: 19vh" />
  </video>

  <video style="display: none" id="myVideo3" muted loop crossorigin preload="none">
    <source src="./img/实训中心门口.mp4" type="video/mp4" style="width: 17vw; height: 19vh" />
  </video>

  <!-- 开挖分析按钮 -->
  <transition name="Tooltip_animation">
    <div class="Excavation_button_box" v-show="isloading_piping">
      <div class="Excavation_button_box_bar">开挖分析</div>
      <div class="open_box" :class="{ actived: isloading_piping }">
        <span class="Excavation_btn" @click="cutting">点击开挖</span>
        <span class="close_Excavation_btn" @click="cutting">清除效果</span>
        <!-- 文本 -->
        <div class="Description_text">
          &emsp;&emsp;开启开挖分析，在三维场景的地面中点击鼠标左键圈出开挖范围，点击鼠标右键解除状态。点击“清除效果”按钮取消开挖。
        </div>
      </div>
    </div>
  </transition>

  <!-- 消息提示框 -->
  <transition name="Tooltip_animation">
    <div class="Message_prompts_box" v-show="Message_prompts_box_show">
      <div style="position: absolute; top: 1.2vh; left: 0.8vw">
        <el-icon color="#fff" :size="25">
          <CircleCheckFilled />
        </el-icon>
        <div class="Message_prompts_title">消息</div>
        <div class="Message_prompts_text">开启开挖分析功能</div>
      </div>
    </div>
  </transition>
  <div v-if="isShow_switch" class="switch_indoor" @click="load_indoor(false)">
    <div>
      <div class="open_window_position">
        <div class="open_window_bar">--楼层选择--</div>
        <div class="open_window_box" :class="{ actived: is_open }">
          <div class="card">一楼</div>
          <div class="card">二楼</div>
          <div class="card">三楼</div>
          <div class="card">四楼</div>
          <div class="card">五楼</div>
          <div class="card">六楼</div>
        </div>
      </div>
    </div>
    <img src="./img/关闭.png" style="
        position: absolute;
        left: 55vw;
        top: 0;
        width: 60px;
        height: auto;
        cursor: pointer;
      " />
  </div>
  <div class="box_is" v-if="isShow_switch">
    <div class="title">图例</div>
    <div style="position: absolute; left: 0.5vw; top: -1vh">
      <div class="group_one">
        <img src="./img/监控.png" class="card" />
        <span class="card_text">监控设施</span>
      </div>
      <div class="group_two">
        <img src="./img/传感器.png" class="card" />
        <span class="card_text">传感器</span>
      </div>
    </div>
  </div>
</template>


<style scoped lang="less">
.switch_indoor {
  position: absolute;
  left: 20vw;
  top: 3vh;
}

#cesiumContainer {
  height: 100%;
  width: 100%;
}

#cesiumIndoor {
  height: 100%;
  width: 100%;
}

#camera {
  position: absolute;
  top: 50vh;
  width: 2vw;
  height: 14vh;

  .filed {
    width: 2vw;
    height: 2vw;
  }
}

.pop_trans {
  &-enter-active {
    transition: all 0.3s ease-out;
    transform: translateY(100%);
    opacity: 0;
  }

  &-enter-to {
    transform: translateY(0%);
    opacity: 1;
  }

  &-leave-active {
    transition: all 0.3s ease-out;
  }

  &-leave-to {
    transform: translateY(100%);
    opacity: 0;
  }
}

.pop_mid {
  &-enter-active {
    transform: translateY(-20%);
    transition: all 0.5s;
    opacity: 0;
  }

  &-enter-to {
    transform: translateY(0%);
    opacity: 1;
  }

  &-leave-active {
    transition: all 0.5s;
  }

  &-leave-to {
    transform: translateY(20%);
    opacity: 0;
  }
}

.Excavation_button_box {
  position: fixed;
  top: 8vh;
  right: 0.5vw;

  .Excavation_button_box_bar {
    width: 19vw;
    height: 4vh;
    background: rgba(15, 37, 66, 0.8);
    border-bottom: 2px solid rgba(255, 255, 255, 0.76);

    line-height: 4vh;
    font-family: "ziku";
    font-size: 1.2em;
    color: rgb(255, 255, 255);
    text-align: center;
    letter-spacing: 2px;
  }

  .open_box {
    position: relative;
    width: 19vw;
    height: 0vh;
    background: rgba(15, 37, 66, 0.5);
    overflow: hidden;

    &.actived {
      animation: decline_size 1s forwards;
    }

    @keyframes decline_size {
      from {
        height: 0vh;
      }

      to {
        height: 18vh;
      }
    }

    .Excavation_btn {
      position: absolute;
      left: 0.5vw;
      top: 1vh;
      width: 9vw;
      height: 5vh;
      background: rgba(23, 119, 197, 0.6);
      border-right: 1px solid rgba(255, 255, 255, 0.76);
      // border-top-left-radius: 2px;
      // border-bottom-left-radius: 2px;
      cursor: pointer;

      color: white;
      font-family: "ziku";
      font-size: 1em;
      letter-spacing: 1px;
      line-height: 5vh;
      text-align: center;

      &:hover {
        background: rgba(23, 119, 197, 0.8);
      }
    }

    .close_Excavation_btn {
      position: absolute;
      right: 0.5vw;
      top: 1vh;
      width: 9vw;
      height: 5vh;
      background: rgba(23, 119, 197, 0.6);
      //border-right:1px solid rgba(255, 255, 255, 0.76) ;
      // border-top-left-radius: 2px;
      // border-bottom-left-radius: 2px;
      cursor: pointer;

      color: white;
      font-family: "ziku";
      font-size: 1em;
      line-height: 5vh;
      text-align: center;

      &:hover {
        background: rgba(23, 119, 197, 0.8);
      }
    }

    .Description_text {
      position: absolute;
      left: 0.8vw;
      top: 7.5vh;
      width: 18vw;
      height: 10vh;
      background: rgba(245, 222, 179, 0);

      color: rgba(255, 255, 255, 0.945);
      font-family: "albb";
      font-weight: 600;
      font-size: 1em;
      letter-spacing: 1px;
      line-height: 1.5;
      // text-align: center;
    }
  }
}

.Message_prompts_box {
  position: fixed;
  top: 33vh;
  right: 0.5vw;
  width: 12vw;
  height: 10vh;
  background: rgba(15, 37, 66, 0.5);
  // border: 1.5px solid rgba(15, 37, 66, 0.8);
  border-radius: 20px;
  box-shadow: 0px 0px 12px rgba(0, 0, 0, 0.3);
  // overflow: hidden;

  .Message_prompts_title {
    position: absolute;
    top: 0.1vh;
    left: 2vw;
    color: rgba(255, 255, 255, 0.863);
    width: 5vw;
    font-family: "ziku";
    font-size: 1.2em;
    letter-spacing: 4px;
  }

  .Message_prompts_text {
    position: absolute;
    top: 4vh;
    left: 2vw;
    color: white;
    width: 12vw;
    font-family: "albb";
    font-weight: 700;
    font-size: 0.9em;
    letter-spacing: 2px;
  }
}

.Tooltip_animation {
  &-enter-active {
    transition: all 0.5s cubic-bezier(0.62, -0.14, 0.62, 1.25);
    opacity: 0.5;
    transform: translateX(100%);
  }

  &-enter-to {
    transform: translateX(0%);
    opacity: 1;
  }

  &-leave-active {
    transition: all 0.3s ease-out;
    opacity: 1;
  }

  &-leave-to {
    opacity: 0;
  }
}

.open_window_position {
  position: absolute;
  left: 2vw;
  top: 0vh;

  .open_window_bar {
    width: 10vw;
    height: 4vh;
    background: rgb(15, 37, 66);
    border-bottom: 2px solid rgba(255, 255, 255, 0.76);

    line-height: 4vh;
    font-family: "ziku";
    font-size: 1em;
    color: rgb(255, 255, 255);
    text-align: center;
    letter-spacing: 2px;
  }

  .open_window_box {
    position: relative;
    font-family: "ziku";
    font-size: 0.9em;
    color: rgba(255, 255, 255, 0.76);
    text-align: center;
    line-height: 3vh;
    letter-spacing: 2px;

    height: 0vh;
    overflow: hidden;

    &.actived {
      animation: decline 1.5s forwards;
    }

    @keyframes decline {
      from {
        height: 0vh;
      }

      to {
        height: 20vh;
      }
    }

    .card {
      height: 3vh;
      width: 10vw;
      background: rgba(15, 37, 66, 0.5);
      border-bottom: 1px solid rgba(255, 255, 255, 0.3);

      &:hover {
        background: rgba(15, 37, 66, 0.7);
      }
    }
  }
}

.box_is {
  position: absolute;
  bottom: 1.5vh;
  left: 70vw;
  width: 8vw;
  height: 15vh;
  background: rgba(9, 28, 63, 0.616);
  animation: animateName 2s forwards;

  .title {
    position: absolute;
    top: 0.5vh;
    width: 8vw;
    height: 3vh;
    background: rgba(255, 255, 255, 0);

    font-family: "ziku";
    font-size: 1.2em;
    color: white;
    letter-spacing: 3px;
    text-align: center;
    line-height: 3vh;
  }

  .group_one {
    position: absolute;
    top: 5vh;
    width: 12vw;
    height: 4vh;
    background: rgba(245, 222, 179, 0);

    .card {
      position: absolute;
      left: 0.5vw;
      top: 0.5vh;
      width: 2vw;
      height: auto;

      border-radius: 10px;
    }

    .card_text {
      position: absolute;
      left: 2.5vw;
      width: 4vw;
      font-family: "ziku";
      font-size: 1em;
      color: white;
      letter-spacing: 1px;
      text-align: center;
      line-height: 4vh;
    }
  }

  .group_two {
    position: absolute;
    top: 10vh;
    width: 12vw;
    height: 4vh;
    background: rgba(245, 222, 179, 0);

    .card {
      position: absolute;
      left: 0.9vw;
      top: 0.5vh;
      width: 1.2vw;
      height: auto;

      border-radius: 10px;
    }

    .card_text {
      position: absolute;
      left: 2.5vw;
      width: 4vw;
      font-family: "ziku";
      font-size: 1em;
      color: white;
      letter-spacing: 1px;
      text-align: center;
      line-height: 4vh;
    }
  }

}

@keyframes animateName {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}
</style>
