<script setup >
import { onMounted, onBeforeUnmount, ref } from 'vue'
import * as echarts from 'echarts'
import * as THREE from 'three'
import { CampusMap } from '@/three-map/campusMap'
import { buildBaseScene } from '@/three-map/compat/campusScene'
import { CAMPUS_BBOX, toXY } from '@/three-map/projection'

/*
-----------------------------------------------------------------------------------------------------------------------------------------------
事故模拟 · three.js 民大丰台卫星场景
与旧版接口一致：defineExpose({ flood, viewshed, rain, snow })
淹没分析（可调水位透明水面）、剖面分析（两点采样建筑高度 + echarts）、雨/雪粒子。
-----------------------------------------------------------------------------------------------------------------------------------------------
*/

var viewer = null

var isShow_flood_buttons = ref(false)
function flood() {
    isShow_flood_buttons.value = !isShow_flood_buttons.value
}

function viewshed() {
    profileAnalysis()
}

var maxWaterHeight = ref(30)
var minWaterHeight = ref(0)
var warningWaterHeight = ref(18)
var speed = ref(2)
var waterHeight = ref(25)
var isShow_profile_echarts = ref(false)
var profile_echarts = ref(null)

var sceneObjects = new THREE.Group()
var waterMesh = null
var waterAnim = null
var rainPoints = null
var snowPoints = null
var extentPoints = []
var extentPreview = null
var profilePoints = []
var profileLine = null

async function load_cesium() {
    viewer = new CampusMap(document.getElementById('cesiumContainer_risk'))
    viewer.camera.position.set(0, 900, 700)
    viewer.controls.target.set(0, 0, 0)
    viewer.controls.update()
    await buildBaseScene(viewer)
    viewer.add(sceneObjects)
}

// ---------------------------------------------------------------- 淹没
function campusPlaneMesh(color, opacity) {
    const p0 = toXY(CAMPUS_BBOX.minLon - 0.001, CAMPUS_BBOX.maxLat + 0.001)
    const p1 = toXY(CAMPUS_BBOX.maxLon + 0.001, CAMPUS_BBOX.minLat - 0.001)
    const w = p1.x - p0.x
    const h = p0.z - p1.z
    const geo = new THREE.PlaneGeometry(w, h)
    geo.rotateX(-Math.PI / 2)
    const mat = new THREE.MeshBasicMaterial({
        color, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide,
    })
    const mesh = new THREE.Mesh(geo, mat)
    mesh.position.set((p0.x + p1.x) / 2, 0, (p0.z + p1.z) / 2)
    return mesh
}

function induationAnalysis() {
    clearWater()
    const target = parseFloat(waterHeight.value) || 25
    const sp = parseFloat(speed.value) || 2
    const start = parseFloat(minWaterHeight.value) || 0
    waterMesh = campusPlaneMesh(0x1c86ee, 0.5)
    waterMesh.position.y = start
    sceneObjects.add(waterMesh)

    waterAnim = (dt) => {
        if (!waterMesh) return
        if (waterMesh.position.y < target) {
            waterMesh.position.y = Math.min(target, waterMesh.position.y + sp * dt)
            waterHeight.value = Math.round(waterMesh.position.y)
            const warn = parseFloat(warningWaterHeight.value) || 18
            waterMesh.material.color.setHex(waterMesh.position.y >= warn ? 0xd63031 : 0x1c86ee)
        }
    }
    viewer.addUpdate(waterAnim)
}

function clearWater() {
    if (waterMesh) {
        sceneObjects.remove(waterMesh)
        waterMesh.geometry.dispose()
        waterMesh.material.dispose()
        waterMesh = null
    }
    if (waterAnim) {
        viewer.removeUpdate(waterAnim)
        waterAnim = null
    }
}

// ---------------------------------------------------------------- 绘制区域
function drawExtent() {
    const handler = (e) => {
        const hit = viewer.raycastPointer(e)
        if (!hit) return
        const p = new THREE.Vector3(hit.point.x, 1, hit.point.z)
        extentPoints.push(p)
        if (extentPreview) sceneObjects.remove(extentPreview)
        if (extentPoints.length > 1) {
            const geo = new THREE.BufferGeometry().setFromPoints([...extentPoints, extentPoints[0]])
            extentPreview = new THREE.LineLoop(geo, new THREE.LineBasicMaterial({ color: 0x00ffff }))
            sceneObjects.add(extentPreview)
        }
        const dot = new THREE.Mesh(
            new THREE.SphereGeometry(2.5, 12, 12),
            new THREE.MeshBasicMaterial({ color: 0x00ffff })
        )
        dot.position.copy(p)
        sceneObjects.add(dot)
    }
    viewer.renderer.domElement.style.cursor = 'crosshair'
    viewer.onPointerMove = (e) => handler(e)
}

function clearAllEntities() {
    extentPoints = []
    if (extentPreview) { sceneObjects.remove(extentPreview); extentPreview = null }
    clearWater()
    viewer.onPointerMove = null
    viewer.renderer.domElement.style.cursor = ''
    if (profileLine) { sceneObjects.remove(profileLine); profileLine = null }
    profilePoints = []
    viewer.onPick = null
    isShow_profile_echarts.value = false
    while (sceneObjects.children.length) {
        sceneObjects.remove(sceneObjects.children[0])
    }
    extentPoints = []
}

// ---------------------------------------------------------------- 剖面
function profileAnalysis() {
    profilePoints = []
    viewer.onPick = (obj, kind, hit) => {
        if (!hit) return
        const p = new THREE.Vector3(hit.point.x, 2, hit.point.z)
        profilePoints.push(p)
        const dot = new THREE.Mesh(
            new THREE.SphereGeometry(3, 12, 12),
            new THREE.MeshBasicMaterial({ color: 0xffe34f })
        )
        dot.position.copy(p)
        sceneObjects.add(dot)

        if (profilePoints.length === 2) {
            if (profileLine) sceneObjects.remove(profileLine)
            const geo = new THREE.BufferGeometry().setFromPoints(profilePoints)
            profileLine = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0xffe34f }))
            sceneObjects.add(profileLine)
            viewer.onPick = null
            createProfileChart()
        }
    }
}

function createProfileChart() {
    isShow_profile_echarts.value = true
    const [a, b] = profilePoints
    const total = a.distanceTo(b)
    const dir = new THREE.Vector3().subVectors(b, a).normalize()
    const steps = 60
    const series = []
    for (let i = 0; i <= steps; i++) {
        const p = new THREE.Vector3().copy(a).addScaledVector(dir, (total * i) / steps)
        let h = 0
        viewer.scene.traverse((o) => {
            if (o.isMesh && o.geometry?.type === 'ExtrudeGeometry' && o.userData?.height) {
                const box = new THREE.Box3().setFromObject(o)
                if (p.x >= box.min.x && p.x <= box.max.x && p.z >= box.min.z && p.z <= box.max.z) {
                    h = Math.max(h, o.userData.height)
                }
            }
        })
        series.push([(total * i) / steps, h])
    }

    const myChart_profile = echarts.init(profile_echarts.value)
    myChart_profile.setOption({
        grid: { left: 45, right: 15, top: 25, bottom: 25 },
        xAxis: { type: 'value', name: '距离(m)', axisLabel: { color: '#fff' }, nameTextStyle: { color: '#fff' }, splitLine: { lineStyle: { color: 'rgba(255,255,255,0.15)' } } },
        yAxis: { type: 'value', name: '高度(m)', axisLabel: { color: '#fff' }, nameTextStyle: { color: '#fff' }, splitLine: { lineStyle: { color: 'rgba(255,255,255,0.15)' } } },
        series: [{
            type: 'line', areaStyle: { opacity: 0.3 }, symbol: 'none',
            lineStyle: { color: '#5ad8a6' }, itemStyle: { color: '#5ad8a6' },
            data: series,
        }],
        backgroundColor: 'rgba(9,28,63,0.75)',
        tooltip: { trigger: 'axis', textStyle: { color: '#fff' } },
    })
}

// ---------------------------------------------------------------- 雨 / 雪
function buildParticles(count, size, color, speed) {
    const geo = new THREE.BufferGeometry()
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
        pos[i * 3] = (Math.random() - 0.5) * 1600
        pos[i * 3 + 1] = Math.random() * 500
        pos[i * 3 + 2] = (Math.random() - 0.5) * 1200
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    const mat = new THREE.PointsMaterial({ color, size, transparent: true, opacity: 0.75 })
    const points = new THREE.Points(geo, mat)
    points.visible = false
    viewer.add(points)
    const update = (dt) => {
        if (!points.visible) return
        const arr = geo.attributes.position.array
        for (let i = 1; i < arr.length; i += 3) {
            arr[i] -= speed * dt
            if (arr[i] < 0) arr[i] = 500
        }
        geo.attributes.position.needsUpdate = true
    }
    viewer.addUpdate(update)
    return points
}

var isRain = false
function rain() {
    if (!rainPoints) rainPoints = buildParticles(4000, 1.4, 0x9fc5e8, 120)
    isRain = !isRain
    rainPoints.visible = isRain
}

var isSnow = false
function snow() {
    if (!snowPoints) snowPoints = buildParticles(1500, 3, 0xffffff, 25)
    isSnow = !isSnow
    snowPoints.visible = isSnow
}

// ---------------------------------------------------------------- 生命周期
onMounted(() => {
    async function load() {
        await load_cesium()
    }
    load()
})

onBeforeUnmount(() => {
    if (viewer) {
        viewer.dispose()
        viewer = null
    }
})


defineExpose({ flood, viewshed, rain, snow })
</script>


<template>
    <div id="cesiumContainer_risk"></div>
    <div v-show="isShow_flood_buttons" class="flood_buttons">
        <button class="flood_button" @click="drawExtent">绘制区域</button>
        <button class="flood_button" @click="induationAnalysis">淹没区域</button>
        <button class="flood_button" @click="clearAllEntities">清除</button>
        <span>最大高度</span><input type="text" v-model="maxWaterHeight">
        <span>最小高度</span><input type="text" v-model="minWaterHeight">
        <span>预警高度</span><input type="text" v-model="warningWaterHeight">
        <span>淹没速度</span><input type="text" v-model="speed">
        <span>实时高度</span><input type="text" v-model="waterHeight">
    </div>
    <div v-show="isShow_profile_echarts" ref="profile_echarts" class="profile_echarts"></div>
</template>


<style scoped lang="less">
#cesiumContainer_risk {
    height: 93vh;
    width: 100%;
}

.flood_buttons {
    position: absolute;
    bottom: 2vh;
    left: 45vw;

}

.profile_echarts {
    position: absolute;
    bottom: 20vh;
    left: 45vw;
    height: 30vh;
    width: 30vw;
}
</style>
