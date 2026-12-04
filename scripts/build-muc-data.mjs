/**
 * 生成中央民族大学丰台校区的前端地图数据资产。
 *
 * 数据来源（scripts/muc-source/，来自 OSM，ODbL 协议）：
 *   - muc_osm.json    Overpass 下载的 bbox(116.096,39.803,116.113,39.814) 建筑/道路/场地/水体
 *   - muc_border.json Overpass 下载的校园边界 way 546731352
 *
 * 输出：
 *   - src/assets/geojson/muc/muc_border.json     校园边界
 *   - src/assets/geojson/muc/muc_buildings.json  建筑足迹（挤出建模用）
 *   - src/assets/geojson/muc/muc_roads.json      路网
 *   - src/assets/geojson/muc/muc_areas.json      场地/绿地/水体
 *   - src/assets/geojson/muc/facility/*.json     设备点位（监控/消防栓/配电房/电梯，含异常点位）
 *   - src/assets/tilesets/muc_data.json          建筑信息数据（tilesets_data 同构）+ fly_to 预设
 *
 * 用法：node scripts/build-muc-data.mjs
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const SRC = path.join(ROOT, 'scripts', 'muc-source')
const OUT_GEO = path.join(ROOT, 'src', 'assets', 'geojson', 'muc')
const OUT_FAC = path.join(OUT_GEO, 'facility')
const OUT_QUS = path.join(OUT_FAC, 'qus_facility')
const OUT_TS = path.join(ROOT, 'src', 'assets', 'tilesets')

for (const d of [OUT_GEO, OUT_FAC, OUT_QUS, OUT_TS]) fs.mkdirSync(d, { recursive: true })

const osm = JSON.parse(fs.readFileSync(path.join(SRC, 'muc_osm.json'), 'utf8'))
const borderRaw = JSON.parse(fs.readFileSync(path.join(SRC, 'muc_border.json'), 'utf8'))

// ---------- 工具 ----------
let seed = 20240601
function rand() {
  seed |= 0; seed = (seed + 0x6D2B79F5) | 0
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}
function pick(arr) { return arr[Math.floor(rand() * arr.length)] }
function centroid(ring) {
  let x = 0, y = 0
  for (const p of ring) { x += p.lon; y += p.lat }
  return { lon: x / ring.length, lat: y / ring.length }
}
function pointInRing(lon, lat, ring) {
  let inside = false
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i].lon, yi = ring[i].lat
    const xj = ring[j].lon, yj = ring[j].lat
    if (((yi > lat) !== (yj > lat)) && (lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi)) inside = !inside
  }
  return inside
}
const wayInCampus = (geom) => geom.some((p) => pointInRing(p.lon, p.lat, BORDER_RING))
const toLineRing = (geom) => geom.map((p) => [p.lon, p.lat])
const closed = (geom) => geom.length > 3 &&
  geom[0].lon === geom[geom.length - 1].lon && geom[0].lat === geom[geom.length - 1].lat

// ---------- 边界 ----------
const borderWay = borderRaw.elements[0]
const BORDER_RING = borderWay.geometry
const borderBBox = (() => {
  let minLon = Infinity, minLat = Infinity, maxLon = -Infinity, maxLat = -Infinity
  for (const p of BORDER_RING) {
    minLon = Math.min(minLon, p.lon); maxLon = Math.max(maxLon, p.lon)
    minLat = Math.min(minLat, p.lat); maxLat = Math.max(maxLat, p.lat)
  }
  return { minLon, minLat, maxLon, maxLat }
})()
const CENTER_LON = (borderBBox.minLon + borderBBox.maxLon) / 2
const CENTER_LAT = (borderBBox.minLat + borderBBox.maxLat) / 2

fs.writeFileSync(path.join(OUT_GEO, 'muc_border.json'), JSON.stringify({
  type: 'FeatureCollection',
  features: [{
    type: 'Feature',
    properties: { name: '中央民族大学丰台校区', area_type: '边界' },
    geometry: { type: 'Polygon', coordinates: [toLineRing(BORDER_RING)] }
  }]
}, null, 2))

// ---------- 建筑高度/命名 ----------
const SUFFIX = ['楼', '中心']
function buildingName(tags, idx) {
  if (tags.name) return tags.name
  if (tags.building === 'grandstand') return `看台${idx}`
  if (tags.building === 'university') return '校区设施'
  return `校区建筑${String(idx).padStart(2, '0')}`
}
function buildingLevels(name, tags) {
  if (tags['building:levels']) return parseInt(tags['building:levels'], 10)
  if (/宿舍楼/.test(name)) return 6
  if (/教学楼|实验/.test(name)) return 5
  if (/中心|医院|智慧/.test(name)) return 4
  if (/值班室|咖啡厅|警务站|锅炉|浴室/.test(name)) return 1
  if (/看台/.test(name)) return 2
  return 4
}

// ---------- 建筑 / 道路 / 场地 ----------
const buildings = []
const roads = []
const areas = []

let bIdx = 1
for (const e of osm.elements) {
  if (e.type !== 'way' || !e.tags) continue
  const t = e.tags
  if (t.building) {
    if (!closed(e.geometry) || !wayInCampus(e.geometry)) continue
    const name = buildingName(t, bIdx)
    const levels = buildingLevels(name, t)
    buildings.push({
      type: 'Feature',
      properties: {
        name,
        area_type: '建筑',
        levels,
        height: +(levels * 3.2).toFixed(1),
        region: centroid(e.geometry).lon < CENTER_LON ? '西区' : '东区',
        osmId: e.id
      },
      geometry: { type: 'Polygon', coordinates: [toLineRing(e.geometry)] },
      id: e.id
    })
    bIdx++
  } else if (t.highway) {
    if (!wayInCampus(e.geometry)) continue
    roads.push({
      type: 'Feature',
      properties: { name: t.name || '', highway: t.highway },
      geometry: { type: 'LineString', coordinates: toLineRing(e.geometry) },
      id: e.id
    })
  } else if (t.leisure || t.natural === 'water') {
    if (!closed(e.geometry) || !wayInCampus(e.geometry)) continue
    const kind = t.natural === 'water' ? '水体'
      : (t.leisure === 'park' ? '绿地' : '操场')
    areas.push({
      type: 'Feature',
      properties: { name: t.name || kind, area_type: kind, leisure: t.leisure || '' },
      geometry: { type: 'Polygon', coordinates: [toLineRing(e.geometry)] },
      id: e.id
    })
  }
}

fs.writeFileSync(path.join(OUT_GEO, 'muc_buildings.json'), JSON.stringify({ type: 'FeatureCollection', features: buildings }, null, 2))
fs.writeFileSync(path.join(OUT_GEO, 'muc_roads.json'), JSON.stringify({ type: 'FeatureCollection', features: roads }, null, 2))
fs.writeFileSync(path.join(OUT_GEO, 'muc_areas.json'), JSON.stringify({ type: 'FeatureCollection', features: areas }, null, 2))

// ---------- tilesets 同构数据（供弹窗使用） ----------
const DIRECTORS = ['李志强', '王雅静', '张建国', '刘晓梅', '陈国华', '赵文静', '孙明礼', '周淑芬', '吴建军', '郑丽娟']
const GUARDS = ['马永强', '冯国庆', '蒋守成', '沈卫东', '韩立新', '杨守正', '朱洪斌', '秦保安', '许志刚', '何国栋']
const NOTES = ['楼内设有安全巡查台账，每日两次巡检。', '重点防火单位，配置烟感报警装置。', '出入需刷卡，监控覆盖主要出入口。', '定期开展消防演练，设备年检完成。', '夜间实行封闭管理，值班人员在岗。']
function openHours(name) {
  if (/宿舍楼/.test(name)) return '6:00-23:30'
  if (/医院/.test(name)) return '8:00-17:00'
  if (/咖啡厅|浴室|商贸/.test(name)) return '10:00-21:00'
  return '7:00-22:00'
}

const tilesets = {}
buildings.forEach((f, i) => {
  const key = `b${f.id}`
  tilesets[key] = {
    id: 90000 + i,
    tileset: null,
    region: f.properties.region,
    name: f.properties.name,
    director: pick(DIRECTORS),
    start_final: openHours(f.properties.name),
    gurad: pick(GUARDS),
    notes: pick(NOTES),
    picture: './static/建筑照片/待定.jpg'
  }
})
// 与原 tilesets_data.json 特殊键保持一致
tilesets['UnwalledGround'] = { id: 0, tileset: null, region: '地面', name: '校园地面', director: '-', start_final: '-', gurad: '-', notes: '-', picture: './static/建筑照片/待定.jpg' }
tilesets['Electric_pipes'] = { id: 99001, tileset: null, region: '管道', name: '电力管线', director: '-', start_final: '-', gurad: '-', notes: '电力管网', picture: './static/建筑照片/待定.jpg' }
tilesets['Water_pipes'] = { id: 99002, tileset: null, region: '管道', name: '供水管线', director: '-', start_final: '-', gurad: '-', notes: '供水管网', picture: './static/建筑照片/待定.jpg' }
tilesets['Sewage_pipes'] = { id: 99003, tileset: null, region: '管道', name: '排污管线', director: '-', start_final: '-', gurad: '-', notes: '排污管网', picture: './static/建筑照片/待定.jpg' }

// ---------- fly_to 预设（键名与原 11 个保持一致） ----------
function centerOf(name) {
  const f = buildings.find((b) => b.properties.name === name)
  if (!f) return null
  const c = centroid(f.geometry.coordinates[0].map(([lon, lat]) => ({ lon, lat })))
  return { lon: c.lon, lat: c.lat, height: 80 }
}
function areaCenter(nameIncludes) {
  const f = areas.find((a) => (a.properties.name || '').includes(nameIncludes))
  if (!f) return null
  const c = centroid(f.geometry.coordinates[0].map(([lon, lat]) => ({ lon, lat })))
  return { lon: c.lon, lat: c.lat, height: 120 }
}
const gatePoints = buildings.filter((b) => /值班室|警务站/.test(b.properties.name))
  .map((b) => centroid(b.geometry.coordinates[0].map(([lon, lat]) => ({ lon, lat }))))
  .sort((a, b) => b.lat - a.lat)
const northGate = gatePoints[0] || { lon: CENTER_LON, lat: borderBBox.maxLat }
const southGate = gatePoints[gatePoints.length - 1] || { lon: CENTER_LON, lat: borderBBox.minLat }

const westLon = borderBBox.minLon + (borderBBox.maxLon - borderBBox.minLon) * 0.3
const eastLon = borderBBox.minLon + (borderBBox.maxLon - borderBBox.minLon) * 0.7

const fly_to_presets = {
  '前门': { lon: southGate.lon, lat: southGate.lat - 0.0008, height: 90 },
  '后门': { lon: northGate.lon, lat: northGate.lat + 0.0008, height: 90 },
  '风雨操场': centerOf('运动中心') || areaCenter('运动') || { lon: CENTER_LON, lat: CENTER_LAT, height: 120 },
  '新图书馆': centerOf('智慧中心') || centerOf('综合楼') || { lon: CENTER_LON, lat: CENTER_LAT, height: 100 },
  '东区排球场': areaCenter('排') || { lon: eastLon, lat: CENTER_LAT, height: 100 },
  '东区篮球场': areaCenter('篮') || { lon: eastLon, lat: CENTER_LAT, height: 100 },
  '西区教学楼': centerOf('明德楼') || { lon: westLon, lat: CENTER_LAT, height: 120 },
  '西区宿舍': centerOf('1号宿舍楼') || { lon: westLon, lat: CENTER_LAT, height: 120 },
  '西区操场': areaCenter('操场') || { lon: westLon, lat: CENTER_LAT, height: 150 },
  '东区俯视': { lon: eastLon, lat: CENTER_LAT, height: 700 },
  '西区俯视': { lon: westLon, lat: CENTER_LAT, height: 700 }
}

fs.writeFileSync(path.join(OUT_TS, 'muc_data.json'), JSON.stringify({
  campus: {
    name: '中央民族大学丰台校区',
    center: { lon: CENTER_LON, lat: CENTER_LAT },
    bbox: borderBBox
  },
  fly_to_presets,
  tilesets
}, null, 2))

// ---------- 设备点位（与原 facility GeoJSON 属性结构一致） ----------
function ringPoint(f, offset = 0.00002) {
  const ring = f.geometry.coordinates[0]
  const vi = Math.floor(rand() * (ring.length - 1))
  const [lon, lat] = ring[vi]
  return [lon + (rand() - 0.5) * offset, lat + (rand() - 0.5) * offset]
}
function facilityFeatures(type, count, idPrefix, namePrefix, status = '正常') {
  const feats = []
  for (let i = 0; i < count; i++) {
    const f = buildings[Math.floor(rand() * buildings.length)]
    feats.push({
      type: 'Feature',
      properties: {
        name: `${namePrefix}${String(i + 1).padStart(2, '0')}`,
        id: `${idPrefix}${String(i + 1).padStart(3, '0')}`,
        '检修时间': `2024-0${1 + Math.floor(rand() * 9)}-15`,
        '状态': status,
        '网点': '丰台校区',
        type,
        count: Math.floor(rand() * 5)
      },
      geometry: { type: 'Point', coordinates: ringPoint(f) }
    })
  }
  return { type: 'FeatureCollection', features: feats }
}

fs.writeFileSync(path.join(OUT_FAC, 'monitorPoints.json'),
  JSON.stringify(facilityFeatures('监控', 24, 'm', '监控'), null, 2))
fs.writeFileSync(path.join(OUT_FAC, 'fire_hydrant.json'),
  JSON.stringify(facilityFeatures('消防栓', 14, 'f', '消防栓'), null, 2))
fs.writeFileSync(path.join(OUT_FAC, 'electric_room.json'),
  JSON.stringify(facilityFeatures('配电房', 8, 'e', '配电房'), null, 2))
fs.writeFileSync(path.join(OUT_FAC, 'elevator_inside.json'),
  JSON.stringify(facilityFeatures('电梯', 10, 'l', '电梯'), null, 2))
fs.writeFileSync(path.join(OUT_QUS, 'monitorPoints_qus.json'),
  JSON.stringify(facilityFeatures('监控', 3, 'qm', '监控', '异常'), null, 2))
fs.writeFileSync(path.join(OUT_QUS, 'fire_hydrant_qus.json'),
  JSON.stringify(facilityFeatures('消防栓', 2, 'qf', '消防栓', '异常'), null, 2))
fs.writeFileSync(path.join(OUT_QUS, 'electric_room_qus.json'),
  JSON.stringify(facilityFeatures('配电房', 2, 'qe', '配电房', '异常'), null, 2))
fs.writeFileSync(path.join(OUT_FAC, 'icon.json'), JSON.stringify({
  type: 'FeatureCollection',
  features: [northGate, southGate].map((p, i) => ({
    type: 'Feature',
    properties: { name: i === 0 ? '北门' : '南门', type: '校门' },
    geometry: { type: 'Point', coordinates: [p.lon, p.lat] }
  }))
}, null, 2))

// ---------- 舆情/风险分区（真实覆盖民大校园范围） ----------
// 按真实建筑与场地足迹聚合为功能分区，MultiPolygon 保证范围与卫星图一致
const DISTRICT_DEFS = [
  { name: '宿舍生活区', patterns: [/宿舍楼/, /浴室/, /商贸/, /物流中心/, /警务站/, /值班室/, /咖啡厅/], heat: 901, events: 20, total: 21, year: 6 },
  { name: '教学区', patterns: [/教学楼/, /明德楼/, /日新楼/, /崇理楼/, /博文楼/, /致远楼/, /校区建筑/], heat: 367, events: 14, total: 14, year: 4 },
  { name: '体育运动区', patterns: [/运动中心/, /看台/, /体育场|操场|球场|排球|篮球|排/, /sports/], heat: 120, events: 8, total: 8, year: 2 },
  { name: '学术核心区', patterns: [/综合楼/, /智慧中心/, /学生活动中心/], heat: 245, events: 11, total: 11, year: 3 },
  { name: '医疗健康区', patterns: [/医院/, /健康驿站/], heat: 87, events: 4, total: 4, year: 1 },
  { name: '绿地水景区', patterns: [/绿地/, /水体/], heat: 24, events: 2, total: 2, year: 0 },
]

function featureMatch(f, def) {
  const name = f.properties.name || ''
  const type = f.properties.area_type || ''
  if (def.name === '绿地水景区') return type === '绿地' || type === '水体'
  if (def.name === '体育运动区') {
    if (type === '建筑') return def.patterns.some((p) => p.test(name))
    return type === '操场' || /操场|运动/.test(name)
  }
  if (type === '建筑') return def.patterns.some((p) => p.test(name))
  return false
}

const districtFeatures = []
for (const def of DISTRICT_DEFS) {
  const polys = []
  for (const src of [buildings, areas]) {
    for (const f of src) {
      if (!featureMatch(f, def)) continue
      polys.push({ type: 'Polygon', coordinates: f.geometry.coordinates })
    }
  }
  if (!polys.length) continue
  districtFeatures.push({
    type: 'Feature',
    properties: {
      OBJECTID: districtFeatures.length + 1,
      name: def.name,
      area_type: '分区',
      area_heat: def.heat,
      event_count: def.events,
      '区域': def.name,
      '事故发生总次数': def.total,
      '近一年事故发生次数': def.year,
      SHAPE_Area: polys.length * 1000,
      SHAPE_Length: 100,
    },
    geometry: { type: 'MultiPolygon', coordinates: polys.map((p) => p.coordinates) },
    id: districtFeatures.length + 1,
  })
}
fs.writeFileSync(path.join(OUT_GEO, 'muc_districts.json'), JSON.stringify({
  type: 'FeatureCollection',
  features: districtFeatures,
}, null, 2))

console.log('OK 中央民族大学丰台校区数据已生成：')
console.log(`  建筑 ${buildings.length} 栋 / 道路 ${roads.length} 条 / 场地绿地水体 ${areas.length} 处`)
console.log(`  校园中心: ${CENTER_LON.toFixed(6)}, ${CENTER_LAT.toFixed(6)}`)
console.log(`  边界范围: ${borderBBox.minLon.toFixed(6)},${borderBBox.minLat.toFixed(6)} ~ ${borderBBox.maxLon.toFixed(6)},${borderBBox.maxLat.toFixed(6)}`)
