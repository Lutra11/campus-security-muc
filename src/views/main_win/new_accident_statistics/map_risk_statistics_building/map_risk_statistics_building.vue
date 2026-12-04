<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { useStore } from 'vuex'
const store = useStore()

// mapboxgl地图
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
// mapboxgl汉化
import MapboxLanguage from '@mapbox/mapbox-gl-language';
import { configureMapbox } from '@/utils/mapbox';

const basicMapbox = ref(null) //地图容器
var map; // 地图对象

//初始化加载底图
async function init() {
    configureMapbox();
    map = new mapboxgl.Map({
        container: basicMapbox.value,
        style: 'mapbox://styles/1820796799/clmk58ojl01si01qx2m585y2l',
        center: [118.3039, 32.2743],
        zoom: 15.5,
        bearing: 20, //目标方位角
        pitch: 50,
        projection: 'globe', // 为 3D 地球
        antialias: false, //抗锯齿，通过false关闭提升性能
        boxZoom: true
    });

    map.addControl(new MapboxLanguage({ defaultLanguage: 'zh-Hans' }));

    map.on('style.load', () => {
        map.addSource('mapbox-dem', {
            'type': 'raster-dem',
            'url': 'mapbox://mapbox.mapbox-terrain-dem-v1',
            'tileSize': 512,
            'maxzoom': 14
        });
        map.setTerrain({ 'source': 'mapbox-dem', 'exaggeration': 1.5 });
    });
}

//添加滁州学院要素
async function add_chzu() {
    //挂在事件，当地图加载完毕触发
    map.on('load', () => {
        //添加校园边界
        map.addSource('chzu_border_source', {
            type: 'geojson', data: require('@/assets/geojson/campus/chzuBorder.json')
        });

        map.addLayer({
            'id': 'chzu_border',
            'type': 'line',
            'source': 'chzu_border_source',
            'layout': {},
            'paint': {
                'line-color': '#00FFFF',
                'line-width': 3,
                'line-blur': 0,
                'line-gap-width': 2,
            }
        });
        //添加校园面
        map.addSource('chzu_all', {
            type: 'geojson', data: require('@/assets/geojson/campus/chzuID.json')
        });
        //添加校园立体建筑
        map.addLayer({
            'id': 'chzu_all_building',
            'type': 'fill-extrusion',
            'source': 'chzu_all',
            'layout': {},
            'paint': {
                'fill-extrusion-color': '#FFC55C',
                "fill-extrusion-height": 10,
                'fill-extrusion-opacity': 0.7
            },
            "filter": ["==", "area_type", "建筑"]
        });

        //危险事件点弹窗
        const popup = new mapboxgl.Popup({
            closeButton: false,
            closeOnClick: false
        });

        map.on('mouseenter', 'chzu_all_building', (e) => {
            map.getCanvas().style.cursor = 'pointer';

            //获得点经纬度
            const coordinates = e.lngLat;

            while (Math.abs(e.lngLat.lng - coordinates[0]) > 180) {
                coordinates[0] += e.lngLat.lng > coordinates[0] ? 360 : -360;
            }

            const description =
                `<div>
                    <div>楼名：${e.features[0].properties.name}</div>
                    <div>近一年事故发生次数：${e.features[0].properties.近一年事故发生次数}次</div>
                    <div>事故发生总次数：${e.features[0].properties.事故发生总次数}次</div>
                </div>`

            popup.setLngLat(coordinates).setHTML(description).addTo(map);
        });

        map.on('mouseleave', 'chzu_all_building', () => {
            map.getCanvas().style.cursor = '';
            popup.remove();
        });


        map.addLayer({
            'id': 'chzu_all_groud',
            'type': 'fill',
            'source': 'chzu_all',
            'layout': {},
            'paint': {
                'fill-color': [
                    "case",
                    ["==", ["get", "area_type"], "水体"], "#89CFF0",
                    ["==", ["get", "area_type"], "操场"], "#7FFFD4",
                    "#89CFF0"
                ],
                'fill-opacity': 0.8
            },
            "filter": ["!=", "area_type", "建筑"]
        });

        //添加校园面标注
        map.addLayer({
            id: 'chzu_all_marker',
            type: 'symbol',
            source: 'chzu_all',
            minzoom: 15,
            layout: {
                'text-field': ['get', 'name'],
                'text-font': [
                    'Open Sans Bold',
                ],
                'text-size': [
                    'interpolate',
                    ['linear'],
                    ['zoom'],
                    15,
                    8,
                    18,
                    25
                ],
            },
            paint: {
                'text-color': 'white',
            },
        });

        //添加面边线
        // map.addLayer({
        //     'id': 'chzu_all_line',
        //     'type': 'line',
        //     'source': 'chzu_all',
        //     'layout': {},
        //     'paint': {
        //         'line-color': '#627BC1',
        //         'line-width': 2
        //     }
        // });
    })


}

//添加其他地图要素
async function add_feature() {
    map.on('load', () => {

    })
}



async function async_await() {
    await init();
    await add_chzu();
    await add_feature();
}


onMounted(() => {
    async_await()
});

onBeforeUnmount(() => {
    map = null;
});
</script>


<template>
    <div>
        <div ref="basicMapbox" class="map"></div>
    </div>
</template>


<style scoped lang="scss">
.map {
    position: relative;
    width: 100vw;
    height: 93vh;
}

:deep(.mapboxgl-ctrl-attrib-inner),
:deep(.mapboxgl-ctrl-logo) {
    display: none;
}
</style>
