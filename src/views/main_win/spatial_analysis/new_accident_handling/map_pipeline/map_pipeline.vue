<!-- <script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { useStore } from 'vuex'
const store = useStore()

// mapboxgl地图
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
// mapboxgl汉化
import MapboxLanguage from '@mapbox/mapbox-gl-language';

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
                'fill-color': '#89CFF0',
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
    })


}

async function add_feature() {
    var guard_json
    map.on('load', () => {
        //添加管线
        map.addSource('pipeline_source', {
            type: 'geojson', data: require('@/assets/geojson/facility/pipeline.json')
        });

        map.addLayer({
            'id': 'pipeline',
            'type': 'line',
            'source': 'pipeline_source',
            'layout': {
                'line-join': 'round',
                'line-cap': 'round'
            },
            'paint': {
                'line-color': [
                    'case',
                    ['boolean', ['feature-state', 'hover'], false],
                    '#69FFB4',
                    '#FF69B4'
                ],
                'line-width':
                    [
                        'interpolate', ['linear'], ['zoom'],
                        15, [
                            'case',
                            ['boolean', ['feature-state', 'hover'], false],
                            6,
                            3
                        ],
                        18, [
                            'case',
                            ['boolean', ['feature-state', 'hover'], false],
                            16,
                            12
                        ]
                    ]
            }
        });

        map.addSource('pipeline_points_source', {
            type: 'geojson', data: require('@/assets/geojson/facility/pipeline.json')
        });

        map.addLayer({
            'id': 'pipeline_points',
            'type': 'circle',
            'source': 'pipeline_points_source',
            'paint': {
                'circle-radius': [
                    'interpolate', ['linear'], ['zoom'],
                    15, [
                        'case',
                        ['boolean', ['feature-state', 'hover'], false],
                        6,
                        3
                    ],
                    18, [
                        'case',
                        ['boolean', ['feature-state', 'hover'], false],
                        10,
                        6
                    ]
                ],
                'circle-stroke-width': [
                    'interpolate', ['linear'], ['zoom'],
                    15, 0,
                    18, 1
                ],
                'circle-color': [
                    'case',
                    ['boolean', ['feature-state', 'hover'], false],
                    '#FFFF69',
                    "#69FFB4"
                ],
                'circle-stroke-color': '#69FFB4'
            }
        });

        let hoveredPipeline = null;

        map.on('mousemove', 'pipeline', (e) => {
            map.getCanvas().style.cursor = 'pointer';

            if (e.features.length > 0) {
                if (hoveredPipeline !== null) {
                    map.setFeatureState(
                        { source: 'pipeline_source', id: hoveredPipeline },
                        { hover: false }
                    );
                }
                hoveredPipeline = e.features[0].id;
                map.setFeatureState(
                    { source: 'pipeline_source', id: hoveredPipeline },
                    { hover: true }
                );
            }
        });

        map.on('mouseleave', 'pipeline', () => {
            if (hoveredPipeline !== null) {
                map.setFeatureState(
                    { source: 'pipeline_source', id: hoveredPipeline },
                    { hover: false }
                );
            }
            hoveredPipeline = null;
        });

        map.on('mouseleave', 'pipeline', () => {
            map.getCanvas().style.cursor = '';
        });


        let hoveredPipeline_points = null;

        map.on('mousemove', 'pipeline_points', (e) => {
            map.getCanvas().style.cursor = 'pointer';

            if (e.features.length > 0) {
                if (hoveredPipeline_points !== null) {
                    map.setFeatureState(
                        { source: 'pipeline_points_source', id: hoveredPipeline_points },
                        { hover: false }
                    );
                }
                hoveredPipeline_points = e.features[0].id;
                map.setFeatureState(
                    { source: 'pipeline_points_source', id: hoveredPipeline_points },
                    { hover: true }
                );
            }
        });

        map.on('mouseleave', 'pipeline_points', () => {
            if (hoveredPipeline_points !== null) {
                map.setFeatureState(
                    { source: 'pipeline_points_source', id: hoveredPipeline_points },
                    { hover: false }
                );
            }
            hoveredPipeline_points = null;
        });

        map.on('mouseleave', 'pipeline_points_source', () => {
            map.getCanvas().style.cursor = '';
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

onBeforeUnmount(() => {
    map = null;
});
</script>


<template>
    <div>
        <div ref="basicMapbox" class="map"></div>
        <div class="pipeline_control">

        </div>
    </div>
</template>


<style scoped lang="scss">
.map {
    position: relative;
    width: 100vw;
    height: 93vh;
}

.pipeline_control{

}

:deep(.mapboxgl-ctrl-attrib-inner),
:deep(.mapboxgl-ctrl-logo),
:deep(.mapboxgl-ctrl-attrib),
:deep(.mapboxgl-compact) {
    display: none;
}
</style> -->