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
                'line-width': 3
            }
        });

        //添加校园面
        map.addSource('chzu_all', {
            type: 'geojson', data: require('@/assets/geojson/campus/chzuID.json')
        });

        let hoveredName = null;

        map.addLayer({
            'id': 'chzu_all_lay',
            'type': 'fill',
            'source': 'chzu_all',
            'layout': {
                // 'text-field':  ['get', 'name'],
            },
            'paint': {
                'fill-color': '#7DF9FF',
                'fill-opacity': [
                    'case',
                    ['boolean', ['feature-state', 'hover'], false],
                    1,
                    0.5
                ]
            }
        });

        map.on('mousemove', 'chzu_all_lay', (e) => {
            if (e.features.length > 0) {
                if (hoveredName !== null) {
                    map.setFeatureState(
                        { source: 'chzu_all', id: hoveredName },
                        { hover: false }
                    );
                }
                hoveredName = e.features[0].id;
                map.setFeatureState(
                    { source: 'chzu_all', id: hoveredName },
                    { hover: true }
                );
            }
        });

        map.on('mouseleave', 'chzu_all_lay', () => {
            if (hoveredName !== null) {
                map.setFeatureState(
                    { source: 'chzu_all', id: hoveredName },
                    { hover: false }
                );
            }
            hoveredName = null;
        });

        //添加面边线
        map.addLayer({
            'id': 'chzu_all_line',
            'type': 'line',
            'source': 'chzu_all',
            'layout': {},
            'paint': {
                'line-color': '#627BC1',
                'line-width': 2
            }
        });
    })


}

//添加事故发生点
async function add_feature() {
    map.on('load', () => {
        map.addSource('event_points_source', {
            type: 'geojson',
            data: require('@/assets/geojson/event/event_points.json')
        });

        map.addLayer({
            'id': 'event_points',
            'type': 'circle',
            'source': 'event_points_source',
            'paint': {
                'circle-radius': [
                    'interpolate', ['linear'], ['zoom'],
                    15, 2,
                    17, 12
                ],
                'circle-stroke-width': [
                    'interpolate', ['linear'], ['zoom'],
                    15, 0,
                    17, 3
                ],
                'circle-color': [
                    'interpolate', ['linear'], ['zoom'],
                    14, ['to-color', "#E7D2CC"],
                    16, ['to-color', "#ff0000"]
                ],
                'circle-stroke-color': 'white'
            }
        });
    })
    //危险事件点弹窗
    const popup = new mapboxgl.Popup({
        closeButton: false,
        closeOnClick: false
    });

    map.on('mouseenter', 'event_points', (e) => {
        map.getCanvas().style.cursor = 'pointer';
        //获得点经纬度
        const coordinates = e.features[0].geometry.coordinates.slice();

        while (Math.abs(e.lngLat.lng - coordinates[0]) > 180) {
            coordinates[0] += e.lngLat.lng > coordinates[0] ? 360 : -360;
        }

        const description =
            `<div>
             <div>负责人：${e.features[0].properties.负责人}</div>
             <div>类型：${e.features[0].properties.类型}</div>
             <div>年份：${e.features[0].properties.年}年</div>
             <div>月份：${e.features[0].properties.月}月</div>  
             <div>小时：${e.features[0].properties.时}时</div> 
            </div>`

        popup.setLngLat(coordinates).setHTML(description).addTo(map);
    });

    map.on('mouseleave', 'event_points', () => {
        map.getCanvas().style.cursor = '';
        popup.remove();
    });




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
