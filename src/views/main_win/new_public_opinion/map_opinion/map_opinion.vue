<script setup>
import { onMounted, onBeforeUnmount, ref, reactive, watch } from 'vue'
import { add_chzu, init_map, destroy_map } from '@/utils/add_capmus_feature'
import cloud_pop from './cloud_pop.vue'
import { opinionColors, buildOpinionStep } from '../opinion_colors.js'
const basicMapbox = ref(null) //地图容器
const isMapReady = ref(false)
let opinionMap = null

//分区图层（fill / fill-extrusion / line，配色来自共享配置）
function add_area_layers(activeMap) {
    // 学校面图层
    activeMap.addLayer({
        'id': 'chzu_area',
        'type': 'fill',
        'source': 'chzu_area_source',
        'layout': {

        },
        'paint': {
            'fill-color': buildOpinionStep(),
            'fill-opacity': [
                'case',
                ['boolean', ['feature-state', 'hover'], false],
                1,
                0.8
            ]
        }
    });

    //添加校园立体图层
    activeMap.addLayer({
        'id': 'chzu_area_3d',
        'type': 'fill-extrusion',
        'source': 'chzu_area_source',
        'layout': {
            "visibility": "none"
        },
        'paint': {
            'fill-extrusion-color': buildOpinionStep(),
            "fill-extrusion-height": ["/", ['get', 'area_heat'], 8],
            'fill-extrusion-opacity': 0.85,
            'fill-extrusion-vertical-gradient': false,
        },
    });

    // 添加边线
    activeMap.addLayer({
        'id': 'chzu_area_line',
        'type': 'line',
        'source': 'chzu_area_source',
        'layout': {},
        'paint': {
            'line-color': opinionColors.levels[1].color,
            'line-width': 0.5,
            "line-opacity": 0.5
        }
    });
}

function add_feature(activeMap) {
    activeMap.on('load', () => {
        //添加学校分区块（兼容层自动替换为民大丰台真实分区）
        activeMap.addSource('chzu_area_source', {
            type: 'geojson', data: require('@/assets/geojson/campus/campus_area.json')
        });

        add_area_layers(activeMap)

        //添加面标注
        activeMap.addLayer({
            id: 'chzu_area_text',
            type: 'symbol',
            source: 'chzu_area_source',
            layout: {
                'text-field': ['get', 'name'], // 使用 'name' 属性作为标注文本
                'text-size': [
                    'interpolate', ['linear'], ['zoom'],
                    15, 7,
                    18, 30
                ],
                'text-keep-upright': false,
                "text-rotation-alignment": "map",

            },
            paint: {
                'text-color': 'black', // 标注文本颜色

            },
        });

        //添加鼠标悬浮面高亮
        let hoveredPolygonId = null;
        activeMap.on('mousemove', 'chzu_area', function (e) {
            if (e.features.length > 0) {
                if (hoveredPolygonId !== null) {
                    activeMap.setFeatureState(
                        { source: 'chzu_area_source', id: hoveredPolygonId },
                        { hover: false }
                    );
                }
                hoveredPolygonId = e.features[0].id;
                activeMap.setFeatureState(
                    { source: 'chzu_area_source', id: hoveredPolygonId },
                    { hover: true }
                );
            }
        });

        activeMap.on('mouseleave', 'chzu_area', function () {
            if (hoveredPolygonId !== null) {
                activeMap.setFeatureState(
                    { source: 'chzu_area_source', id: hoveredPolygonId },
                    { hover: false }
                );
            }
            hoveredPolygonId = null;
        });

        activeMap.on('click', 'chzu_area', function (e) {
            const bbox = [
                [e.point.x - 1, e.point.y - 1],
                [e.point.x + 1, e.point.y + 1]
            ];

            const selectedFeatures = activeMap.queryRenderedFeatures(bbox, {
                layers: ['chzu_area']
            });
            const selected_name = selectedFeatures[0].properties.name
            show_cloud_pop(selected_name)
        })
        isMapReady.value = true
    })

}

//自由配色：颜色变化实时重绘地图
watch(() => opinionColors.levels.map((l) => l.color).join(','), () => {
    if (!opinionMap || !isMapReady.value) return
    opinionMap.setPaintProperty('chzu_area', 'fill-color', buildOpinionStep())
    opinionMap.setPaintProperty('chzu_area_3d', 'fill-extrusion-color', buildOpinionStep())
    opinionMap.setPaintProperty('chzu_area_line', 'line-color', opinionColors.levels[1].color)
})

const isShow_cloud_pop = ref(false)
var cloud_pop_ref = ref(null)
function show_cloud_pop(name) {
    isShow_cloud_pop.value = !isShow_cloud_pop.value
    cloud_pop_ref.value.echarts_setOption(name)
}

var actived_data = reactive([true, false])
function show_2d() {
    if (!isMapReady.value || !opinionMap?.getLayer('chzu_area_3d')) return
    actived_data[0] = true
    actived_data[1] = false
    opinionMap.setLayoutProperty('chzu_area_3d', 'visibility', 'none');
}
function show_3d() {
    if (!isMapReady.value || !opinionMap?.getLayer('chzu_area_3d')) return
    actived_data[1] = true
    actived_data[0] = false
    opinionMap.setLayoutProperty('chzu_area_3d', 'visibility', 'visible');

}
onMounted(() => {
    opinionMap = init_map(basicMapbox.value)
    add_chzu()
    add_feature(opinionMap);
});


onBeforeUnmount(() => {
    isMapReady.value = false
    destroy_map(opinionMap)
    opinionMap = null
});

</script>


<template>
    <div>
        <div ref="basicMapbox" class="map"></div>
        <cloud_pop v-show="isShow_cloud_pop" @click="show_cloud_pop" ref="cloud_pop_ref"></cloud_pop>

        <div class="change_map_display_box">
            <span class="btn_fisrt" @click="show_2d" :class="{ actived: actived_data[0], disabled: !isMapReady }">舆情热度二维可视化</span>
            <span class="btn_second" @click="show_3d" :class="{ actived: actived_data[1], disabled: !isMapReady }">舆情热度三维可视化</span>
        </div>

    </div>
</template>


<style scoped lang="scss">
.map {
    position: relative;
    width: 100vw;
    height: 93vh;
}

.change_map_display_box {
    position: absolute;
    top: 1.4vh;
    left: 50%;
    transform: translateX(-50%);

    font-family: 'ziku';
    font-size: 1em;
    color: rgba(255, 255, 255, 0.719);
    line-height: 4.5vh;
    text-align: center;
    letter-spacing: 1px;
    cursor: pointer;
    transition: all 0.3s;

    .btn_fisrt {
        width: 12vw;
        height: 4.5vh;
        background: rgba(8, 35, 75, 0.7);
        display: inline-block;
        border-right:0.5px solid rgba(255, 255, 255, 0.719) ;
        border-top-left-radius: 15px;
        border-bottom-left-radius: 15px;
        &:hover {
            color: #e1e470;
            background: rgba(8, 35, 75, 0.9);
        }

        &.actived {
            color: #e1e470;
            background: rgba(8, 35, 75, 0.9);
        }
    }

    .btn_second {
        width: 12vw;
        height: 4.5vh;
        background: rgba(8, 35, 75, 0.7);
        display: inline-block;
        border-left:0.5px solid rgba(255, 255, 255, 0.719) ;
        border-top-right-radius: 15px;
        border-bottom-right-radius: 15px;
        &:hover {
            color: #e1e470;
            background: rgba(8, 35, 75, 0.9);
        }

        &.actived {
            color: #e1e470;
            background: rgba(8, 35, 75, 0.9);
        }
    }

    .disabled {
        cursor: not-allowed;
        opacity: 0.5;
        pointer-events: none;
    }
}

:deep(.mapboxgl-ctrl-attrib-inner),
:deep(.mapboxgl-ctrl-logo) {
    display: none;
}
</style>
