<script setup>
import pop from './pop.vue'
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

        // map.addLayer({
        //     'id': 'chzu_all_lay',
        //     'type': 'fill',
        //     'source': 'chzu_all',
        //     'layout': {
        //         // 'text-field':  ['get', 'name'],
        //     },
        //     'paint': {
        //         'fill-color': '#89CFF0',
        //         'fill-opacity': [
        //             'case',
        //             ['boolean', ['feature-state', 'hover'], false],
        //             0.5,
        //             0.2
        //         ]
        //     }
        // });

        // map.on('mousemove', 'chzu_all_lay', (e) => {
        //     if (e.features.length > 0) {
        //         if (hoveredName !== null) {
        //             map.setFeatureState(
        //                 { source: 'chzu_all', id: hoveredName },
        //                 { hover: false }
        //             );
        //         }
        //         hoveredName = e.features[0].id;
        //         map.setFeatureState(
        //             { source: 'chzu_all', id: hoveredName },
        //             { hover: true }
        //         );
        //     }
        // });

        // map.on('mouseleave', 'chzu_all_lay', () => {
        //     if (hoveredName !== null) {
        //         map.setFeatureState(
        //             { source: 'chzu_all', id: hoveredName },
        //             { hover: false }
        //         );
        //     }
        //     hoveredName = null;
        // });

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

//添加其他地图要素
async function add_feature() {
    map.on('load', () => {
        map.addSource('campus_area_source', {
            'type': 'geojson',
            'data': require('@/assets/geojson/campus/campus_area.json')
        });
        
        //添加各区域面
        map.addLayer({
            'id': 'campus_area',
            'type': 'fill',
            'source': 'campus_area_source', // reference the data source
            'layout': {},
            'paint': {
                'fill-color': [
                    'interpolate',
                    ['linear'],
                    ['get', 'event_count'],
                    0,'#FFFDD0',
                    5,'#F05C79',
                    12,'#EC3257',
                    20,'#800020',
                ],
                'fill-opacity': 0.7
            }
        });

        //添加各区域面边线
        map.addLayer({
            'id': 'campus_area_outline',
            'type': 'line',
            'source': 'campus_area_source',
            'layout': {},
            'paint': {
                'line-color': '#B9E9C9',
                'line-width': 1
            }
        });

    })
}

var isShow_area_pop = ref(false)

function showPop() {
    isShow_area_pop.value = !isShow_area_pop.value
}

var event_area = ref("")
var event_count = ref(0)
var event_count_year = ref(0)

//添加区域点击事件
async function add_feature_event() {
    map.on('click', (e) => {
        const bbox = [
            [e.point.x - 1, e.point.y - 1],
            [e.point.x + 1, e.point.y + 1]
        ];
        //获取选中的要素数组
        const selectedFeatures = map.queryRenderedFeatures(bbox, {
            layers: ['chzu_area']
        });
        console.log(selectedFeatures[0]);
        event_area.value = selectedFeatures[0].properties.区域
        event_count.value = selectedFeatures[0].properties.事故发生总次数
        event_count_year.value = selectedFeatures[0].properties.近一年事故发生次数
        isShow_area_pop.value = !isShow_area_pop.value

    });
}



async function async_await() {
    await init();
    await add_chzu();
    await add_feature();
    await add_feature_event()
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
        <pop v-show="isShow_area_pop" @showPop="showPop">
            <template v-slot:event_area>
                {{ event_area }}
            </template>
            <template v-slot:event_count>
                {{ event_count }}
            </template>
            <template v-slot:event_count_year>
                {{ event_count_year }}
            </template>
        </pop>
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
