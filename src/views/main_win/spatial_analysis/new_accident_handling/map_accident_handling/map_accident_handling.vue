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
                'line-width': 1
            }
        });

        //添加学校路网
        map.addSource('road_source', {
            type: 'geojson', data: require('@/assets/geojson/campus/road.json')
        });

        let hoveredName_line = null;
        map.addLayer({
            'id': 'road',
            'type': 'line',
            'source': 'road_source',
            'layout': {
                'line-join': 'round',
                'line-cap': 'round'
            },
            'paint': {
                'line-color': '#FF837D',
                'line-width': 1,
                'line-opacity': 1
            }
        });
    })


}

async function add_feature() {
    map.on('load', () => {
        //获得保安JSON点数据
        map.addSource('guard_points_source', {
            type: 'geojson', data: require('@/assets/geojson/personnel/guardMarker.json')
        });

        map.loadImage(
            require('@/assets/icon/保安.png'),
            (error, image) => {
                map.addImage('guard', image);

                map.addLayer({
                    'id': 'points',
                    'type': 'symbol',
                    'source': 'guard_points_source',
                    'layout': {
                        'icon-image': 'guard',
                        'icon-size': [
                            'interpolate', ['linear'], ['zoom'],
                            15, 0.01,
                            18, 0.04
                        ],
                    }
                });
            }
        );

        //添加保安巡逻数据
        // map.addSource('guard_line_source', {
        //     type: 'geojson', data: require('@/assets/geojson/personnel/guardLine.json')
        // });

        // let hoveredName_line = null;
        // map.addLayer({
        //     'id': 'guard_line_lay',
        //     'type': 'line',
        //     'source': 'guard_line_source',
        //     'layout': {
        //         'line-join': 'round',
        //         'line-cap': 'round'
        //     },
        //     'paint': {
        //         'line-color': '#B8FF7D',
        //         'line-width': [
        //             'case',
        //             ['boolean', ['feature-state', 'hover'], false],
        //             6,
        //             4
        //         ],
        //         'line-opacity': [
        //             'case',
        //             ['boolean', ['feature-state', 'hover'], false],
        //             1,
        //             0.8
        //         ]
        //     }
        // });

        map.on('mousemove', 'guard_line_lay', (e) => {
            if (e.features.length > 0) {
                if (hoveredName_line !== null) {
                    map.setFeatureState(
                        { source: 'guard_line_source', id: hoveredName_line },
                        { hover: false }
                    );
                }
                console.log(e.features[0]);
                hoveredName_line = e.features[0].id;
                map.setFeatureState(
                    { source: 'guard_line_source', id: hoveredName_line },
                    { hover: true }
                );
            }
        });

        map.on('mouseleave', 'guard_line_lay', () => {
            if (hoveredName_line !== null) {
                map.setFeatureState(
                    { source: 'guard_line_source', id: hoveredName_line },
                    { hover: false }
                );
            }
            hoveredName_line = null;
        });

        //添加现在的危险事件点
        map.addSource('now_event_points_source', {
            type: 'geojson',
            data: require('@/assets/geojson/event/now_event_points.json')
        });

        map.addLayer({
            'id': 'now_event_points',
            'type': 'circle',
            'source': 'now_event_points_source',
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
}

async function add_click_event() {
    //图层点击事件
    map.on('click', 'chzu_all_lay', (e) => {
        console.log(e.features[0].properties.name);
    });
}

async function add_label() {

}

async function async_await() {
    await init();
    await add_chzu();
    await add_feature();
    await add_click_event();
    await add_label();
}


onMounted(() => {
    async_await()
});

function fly_guard() {
    map.flyTo({
        center: [80, 36],
        zoom: 5,
        pitch: 0,
        bearing: 0,
        duration: 6000,
        essential: false
    });
}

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
